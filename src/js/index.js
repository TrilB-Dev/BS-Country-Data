/**
 * @typedef {Object} SelectOption
 * @property {string} value
 * @property {string} label
 * @property {string} text
 */

/**
 * @typedef {Object} CountryRecord
 * @property {string} name
 * @property {{ 'alpha-2': string, language?: string|{name?:string,code?:string,value?:string,label?:string}, calling?: string }} codes
 * @property {string} [flag]
 * @property {string} [region]
 */

/**
 * @typedef {Object} TimezoneRecord
 * @property {string} iana
 * @property {string|null} standard_offset
 * @property {string|null} dst_offset
 * @property {boolean} dst_observed
 */

/**
 * @typedef {Object.<string, Array<any>>} GroupedOptions
 */

((root, factory) => {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BsCountryData = factory();
  }
})(typeof self !== 'undefined' ? self : this, () => {
  const embeddedData = typeof __BSCountryDataEmbeddedData !== 'undefined' ? __BSCountryDataEmbeddedData : null;
  let countriesData = [];
  let timezonesData = [];
  let ukCountiesData = [];
  let usStatesData = [];

  try {
    if (embeddedData) {
      countriesData = embeddedData.countries || [];
      timezonesData = embeddedData.timezones || [];
      ukCountiesData = embeddedData.ukCounties || [];
      usStatesData = embeddedData.usStates || [];
    }
  } catch (error) {
    countriesData = [];
    timezonesData = [];
    ukCountiesData = [];
    usStatesData = [];
  }

  const defaultFlagBase = 'https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/7.5.0/flags/4x3';

  const currencyFlagOverrides = {
    EUR: 'eu',
    USD: 'us',
    GBP: 'gb',
    CAD: 'ca',
    AUD: 'au',
    JPY: 'jp',
    CHF: 'ch',
    CNY: 'cn',
    INR: 'in',
    XCD: 'ag',
    XOF: 'sn',
    XAF: 'cm',
  };

  const currencyFlagAliases = {
    gb: ['gb', 'uk'],
    eu: ['eu'],
  };

  const ensureData = () => {
    if (data.countries.length || data.timezones.length || data.usStates.length || data.ukCounties.length) {
      return data;
    }

    const globalData = typeof root !== 'undefined' && root.BsCountryDataData ? root.BsCountryDataData : null;
    if (globalData) {
      data.countries = globalData.countries || [];
      data.timezones = globalData.timezones || [];
      data.usStates = globalData.usStates || [];
      data.ukCounties = globalData.ukCounties || [];
      return data;
    }

    return data;
  };

  const data = {
    countries: countriesData,
    timezones: timezonesData,
    usStates: usStatesData,
    ukCounties: ukCountiesData,
  };

  const normalizeFlagCode = (flag) => String(flag || '').trim().toLowerCase();

  const getFlagUrl = (flag) => {
    const code = normalizeFlagCode(flag);
    if (!code) return null;
    return `${defaultFlagBase}/${code}.svg`;
  };

  const toSelectOption = (value, label, extra = {}) => ({
    value,
    label,
    text: label,
    ...extra,
  });

  const flattenGroupedOptions = (value) => {
    if (Array.isArray(value)) {
      return value;
    }

    if (!value || typeof value !== 'object') {
      return [];
    }

    return Object.values(value).reduce((all, group) => {
      if (Array.isArray(group)) {
        all.push(...group);
        return all;
      }

      if (group && typeof group === 'object') {
        all.push(...Object.values(group));
      }

      return all;
    }, []);
  };

  const normalizeFilterList = (value) => {
    if (value === null || value === undefined) {
      return [];
    }

    if (Array.isArray(value)) {
      return value.flatMap((item) => normalizeFilterList(item));
    }

    if (typeof value === 'object') {
      return Object.values(value).flatMap((item) => normalizeFilterList(item));
    }

    return [String(value).trim()].filter(Boolean);
  };

  const normalizeFilterText = (value) => String(value ?? '').trim().toLowerCase();

  const collectStringValues = (value) => {
    if (value === null || value === undefined) {
      return [];
    }

    if (Array.isArray(value)) {
      return value.flatMap((entry) => collectStringValues(entry));
    }

    if (typeof value === 'object') {
      return Object.values(value).flatMap((entry) => collectStringValues(entry));
    }

    return [String(value)];
  };

  const matchesFilterSelection = (item, filterGroup) => {
    const entries = Object.entries(filterGroup || {}).filter(([key]) => key !== 'action');
    if (!entries.length) {
      return false;
    }

    return entries.some(([key, values]) => {
      const selectedValues = normalizeFilterList(values).map(normalizeFilterText).filter(Boolean);
      if (!selectedValues.length) {
        return false;
      }

      const candidates = [];
      const selectorKey = String(key || '').trim().toLowerCase();

      switch (selectorKey) {
        case 'countries':
        case 'country':
        case 'names':
        case 'name':
          candidates.push(...collectStringValues(item.label), ...collectStringValues(item.text), ...collectStringValues(item.value), ...collectStringValues(item.name), ...collectStringValues(item.country));
          break;
        case 'alpha2':
        case 'alpha-2':
        case 'countrycode':
        case 'countrycodes':
          candidates.push(...collectStringValues(item.alpha2), ...collectStringValues(item.countryCode), ...collectStringValues(item.value));
          break;
        case 'regions':
        case 'region':
        case 'continents':
        case 'continent':
          candidates.push(...collectStringValues(item.region), ...collectStringValues(item.continent), ...collectStringValues(item.subRegion));
          break;
        case 'language':
        case 'languages':
        case 'languagecodes':
        case 'languagecode':
          candidates.push(...collectStringValues(item.language), ...collectStringValues(item.languageCode), ...collectStringValues(item.languageName), ...collectStringValues(item.country));
          break;
        case 'phonecodes':
        case 'phonecode':
        case 'callingcodes':
        case 'callingcode':
          candidates.push(...collectStringValues(item.callingCode), ...collectStringValues(item.phoneCode), ...collectStringValues(item.code));
          break;
        case 'timezones':
        case 'timezone':
        case 'iana':
          candidates.push(...collectStringValues(item.iana), ...collectStringValues(item.timezone), ...collectStringValues(item.value));
          break;
        case 'counties':
        case 'county':
          candidates.push(...collectStringValues(item.label), ...collectStringValues(item.text), ...collectStringValues(item.value), ...collectStringValues(item.region), ...collectStringValues(item.subRegion));
          break;
        case 'states':
        case 'state':
          candidates.push(...collectStringValues(item.label), ...collectStringValues(item.text), ...collectStringValues(item.value));
          break;
        case 'currencies':
        case 'currency':
          candidates.push(...collectStringValues(item.currencyName), ...collectStringValues(item.currencyCode), ...collectStringValues(item.currencySymbol), ...collectStringValues(item.label), ...collectStringValues(item.text), ...collectStringValues(item.value));
          break;
        case 'currencygroups':
        case 'currencygroup':
        case 'currencyunions':
        case 'currencyunion':
        case 'unions':
        case 'union':
          candidates.push(
            ...collectStringValues(item.currencyUnion),
            ...collectStringValues(item.currencyGroups),
            ...collectStringValues(item.currencyName),
            ...collectStringValues(item.currencyCode),
            ...collectStringValues(item.currencySymbol),
            ...collectStringValues(item.value),
            ...collectStringValues(item.union)
          );
          break;
        default:
          candidates.push(...collectStringValues(item.label), ...collectStringValues(item.text), ...collectStringValues(item.value), ...collectStringValues(item.region), ...collectStringValues(item.continent), ...collectStringValues(item.alpha2), ...collectStringValues(item.languageCode), ...collectStringValues(item.callingCode), ...collectStringValues(item.iana));
      }

      const normalizedCandidates = [...new Set(candidates.map(normalizeFilterText).filter(Boolean))];
      const isCurrencyGroupSelector = ['currencygroups', 'currencygroup', 'currencyunions', 'currencyunion', 'unions', 'union'].includes(selectorKey);

      if (isCurrencyGroupSelector) {
        return selectedValues.some((selected) =>
          normalizedCandidates.some((candidate) => candidate === selected)
        );
      }

      return selectedValues.some((selected) =>
        normalizedCandidates.some((candidate) => candidate === selected || candidate.includes(selected) || selected.includes(candidate))
      );
    });
  }

  const applyFilterGroup = (items, group) => {
    if (!group || typeof group !== 'object') {
      return items;
    }

    return items.filter((item) => matchesFilterSelection(item, group));
  };

  const buildFilterGroup = (action) => ({
    countries: (values) => ({ action, countries: values }),
    country: (values) => ({ action, countries: values }),
    names: (values) => ({ action, names: values }),
    alpha2: (values) => ({ action, alpha2: values }),
    alpha2Codes: (values) => ({ action, alpha2: values }),
    regions: (values) => ({ action, regions: values }),
    region: (values) => ({ action, regions: values }),
    language: (values) => ({ action, languages: values }),
    languages: (values) => ({ action, languages: values }),
    languageCodes: (values) => ({ action, languageCodes: values }),
    phoneCodes: (values) => ({ action, phoneCodes: values }),
    phoneCode: (values) => ({ action, phoneCodes: values }),
    timezones: (values) => ({ action, timezones: values }),
    timezone: (values) => ({ action, timezones: values }),
    counties: (values) => ({ action, counties: values }),
    county: (values) => ({ action, counties: values }),
    states: (values) => ({ action, states: values }),
    state: (values) => ({ action, states: values }),
    currencies: (values) => ({ action, currencies: values }),
    currency: (values) => ({ action, currencies: values }),
    currencyGroups: (values) => ({ action, currencyGroups: values }),
    currencyGroup: (values) => ({ action, currencyGroups: values }),
    currencyUnions: (values) => ({ action, currencyGroups: values }),
    currencyUnion: (values) => ({ action, currencyGroups: values }),
  });

  const include = buildFilterGroup('include');
  const exclude = buildFilterGroup('exclude');

  const normalizeFilterConfig = (config = {}) => {
    const includeGroup = config.include || config.includes || {};
    const excludeGroup = config.exclude || config.excludes || {};

    return {
      include: includeGroup && typeof includeGroup === 'object' ? includeGroup : {},
      exclude: excludeGroup && typeof excludeGroup === 'object' ? excludeGroup : {},
    };
  };

  const applySelectionFilters = (items, config = {}) => {
    const { include: includeGroup, exclude: excludeGroup } = normalizeFilterConfig(config);

    let filtered = items;

    if (Object.keys(includeGroup).length) {
      filtered = applyFilterGroup(filtered, includeGroup);
    }

    if (Object.keys(excludeGroup).length) {
      filtered = filtered.filter((item) => !matchesFilterSelection(item, excludeGroup));
    }

    return filtered;
  };

  const normalizeDisplayConfig = (configured, defaults = {}) => {
    if (!configured || typeof configured !== 'object') {
      return { ...defaults };
    }

    const normalized = {};
    Object.entries(configured).forEach(([key, value]) => {
      normalized[String(key).trim().toLowerCase()] = Boolean(value);
    });

    return normalized;
  };

  const buildDisplayLabel = (parts) => parts
    .map((part) => String(part || '').trim())
    .filter(Boolean)
    .join(' ');

  const buildOrderedDisplay = (config, values) => {
    if (!config || typeof config !== 'object') {
      return { label: '', text: '' };
    }

    const labelParts = [];
    const textParts = [];

    Object.entries(config).forEach(([key, enabled]) => {
      if (!enabled) return;

      const normalizedKey = String(key).trim().toLowerCase();
      const value = values[normalizedKey];
      if (!value) return;

      if (normalizedKey === 'flag') {
        labelParts.push(`<span class="fi fi-${value}"></span>`);
      } else {
        labelParts.push(value);
        textParts.push(value);
      }
    });

    return {
      label: buildDisplayLabel(labelParts),
      text: buildDisplayLabel(textParts),
    };
  };

  const buildCountryData = (options = {}) => {
    const {
      groupByRegion = false,
      includeFlags = false,
      includeCallingCode = false,
      includeLanguage = false,
      includeAlpha2 = false,
    } = options;

    const showCountry = normalizeDisplayConfig(options.showCountry, {
      flag: Boolean(includeFlags),
      name: true,
      region: false,
      code: false,
    });

    const dataset = ensureData();
    let items = dataset.countries.map((country) => {
      const flagCode = normalizeFlagCode(country.flag);
      const alpha2 = country.codes && country.codes['alpha-2'] ? country.codes['alpha-2'] : null;
      const callingCode = country.codes && country.codes.calling ? String(country.codes.calling) : null;
      const currency = country.currency && typeof country.currency === 'object' ? country.currency : null;
      const option = toSelectOption(
        country.codes && country.codes['alpha-2'] ? country.codes['alpha-2'] : country.name,
        country.name,
        {
          region: country.region || null,
          country: country.name,
          countryName: country.name,
          currency,
          currencyName: currency && currency.name ? currency.name : null,
          currencyCode: currency && currency.code ? currency.code : null,
          currencySymbol: currency && currency.symbol ? currency.symbol : null,
          flag: flagCode || null,
          flagUrl: includeFlags && flagCode ? getFlagUrl(flagCode) : null,
          alpha2,
          language: country.codes && country.codes.language ? country.codes.language : null,
          callingCode,
        }
      );

      if (includeCallingCode) {
        const showPhoneCode = normalizeDisplayConfig(options.showPhoneCode, {
          flag: Boolean(includeFlags),
          code: true,
          name: false,
          countrycode: false,
          region: false,
        });

        option.value = callingCode || option.value;
        option.label = callingCode || option.label;
        option.text = callingCode || option.text;
        option.callingCode = callingCode;

        if (options.showPhoneCode) {
          const display = buildOrderedDisplay(showPhoneCode, {
            flag: flagCode,
            name: country.name,
            code: callingCode,
            countrycode: alpha2,
            region: country.region,
          });
          option.label = display.label;
          option.text = display.text;
          option.displayFlag = showPhoneCode.flag && flagCode ? flagCode : null;
        }
      }

      if (options.showCountry) {
        const display = buildOrderedDisplay(showCountry, {
          flag: flagCode,
          name: country.name,
          region: country.region,
          code: alpha2,
        });
        option.label = display.label;
        option.text = display.text;
        option.displayFlag = showCountry.flag && flagCode ? flagCode : null;
      }

      if (includeAlpha2) option.alpha2 = option.alpha2;
      if (includeLanguage) option.language = option.language;
      if (includeCallingCode) option.callingCode = option.callingCode;
      if (!includeFlags) option.flagUrl = null;

      return option;
    });

    items = applySelectionFilters(items, options);

    if (!groupByRegion) {
      return items;
    }

    return items.reduce((groups, item) => {
      const region = item.region || 'Other';
      if (!groups[region]) groups[region] = [];
      groups[region].push(item);
      return groups;
    }, {});
  }

  const resolveLanguageEntries = (languageValue, fallbackCountryName, fallbackCountryCode) => {
    if (!languageValue && languageValue !== '') {
      return [{ name: fallbackCountryName, code: fallbackCountryCode || fallbackCountryName }];
    }

    if (typeof languageValue === 'string') {
      return [{ name: languageValue, code: languageValue }];
    }

    if (Array.isArray(languageValue)) {
      return languageValue
        .map((entry) => ({ name: entry && entry.name ? entry.name : String(entry || ''), code: entry && (entry.code || entry.value) ? (entry.code || entry.value) : null }))
        .filter((entry) => entry.name && entry.name.trim());
    }

    if (languageValue && typeof languageValue === 'object') {
      if (languageValue.name || languageValue.code || languageValue.value) {
        return [{
          name: languageValue.name || languageValue.label || fallbackCountryName,
          code: languageValue.code || languageValue.value || fallbackCountryCode || languageValue.name || fallbackCountryName,
        }].filter((entry) => entry.name && entry.name.trim());
      }

      return Object.values(languageValue)
        .flatMap((entry) => resolveLanguageEntries(entry, fallbackCountryName, fallbackCountryCode))
        .filter((entry) => entry.name && entry.name.trim());
    }

    return [{ name: fallbackCountryName, code: fallbackCountryCode || fallbackCountryName }];
  };

  const buildCountryLanguageData = (options = {}) => {
    const { groupByRegion = false, includeFlags = false } = options;
    const showLanguage = normalizeDisplayConfig(options.showLanguage, {
      flag: Boolean(includeFlags),
      name: true,
      code: false,
    });
    const dataset = ensureData();

    let items = dataset.countries.flatMap((country) => {
      const alpha2 = country.codes && country.codes['alpha-2'] ? country.codes['alpha-2'] : null;
      const language = country.codes && country.codes.language ? country.codes.language : { name: country.name, code: alpha2 };
      const languageEntries = resolveLanguageEntries(language, country.name, alpha2);
      const flagCode = normalizeFlagCode(country.flag);
      const currency = country.currency && typeof country.currency === 'object' ? country.currency : null;

      return languageEntries.map((entry) => {
        const languageName = String(entry.name || country.name);
        const languageCode = String(entry.code || alpha2 || languageName);

        const option = toSelectOption(languageCode, languageName, {
          region: country.region || null,
          flag: flagCode || null,
          flagUrl: includeFlags && flagCode ? getFlagUrl(flagCode) : null,
          country: country.name,
          countryCode: alpha2,
          currency,
          currencyName: currency && currency.name ? currency.name : null,
          currencyCode: currency && currency.code ? currency.code : null,
          currencySymbol: currency && currency.symbol ? currency.symbol : null,
          language: languageName,
          languageCode,
          languageName,
        });

        if (options.showLanguage) {
          const display = buildOrderedDisplay(showLanguage, {
            flag: flagCode,
            name: languageName,
            code: languageCode,
          });
          option.label = display.label;
          option.text = display.text;
          option.displayFlag = showLanguage.flag && flagCode ? flagCode : null;
        }

        return option;
      });
    });

    items = applySelectionFilters(items, options);

    if (!groupByRegion) {
      return items;
    }

    return items.reduce((groups, item) => {
      const region = item.region || 'Other';
      if (!groups[region]) groups[region] = [];
      groups[region].push(item);
      return groups;
    }, {});
  }

  const parseTimezoneOffsetMinutes = (value) => {
    if (value === null || value === undefined || value === '') {
      return Number.MAX_SAFE_INTEGER;
    }

    const offsetText = String(value).trim();
    const match = offsetText.match(/^UTC([+-])(\d{1,2})(?::?(\d{2}))?$/i);

    if (!match) {
      return Number.MAX_SAFE_INTEGER;
    }

    const sign = match[1] === '-' ? -1 : 1;
    const hours = Number(match[2]) || 0;
    const minutes = Number(match[3]) || 0;
    return sign * (hours * 60 + minutes);
  };

  const sortTimezoneItems = (items) => [...items].sort((left, right) => {
    const leftOffset = parseTimezoneOffsetMinutes(left.standardOffset || left.offset || left.text || left.value);
    const rightOffset = parseTimezoneOffsetMinutes(right.standardOffset || right.offset || right.text || right.value);

    if (leftOffset !== rightOffset) {
      return leftOffset - rightOffset;
    }

    return String(left.label || left.text || left.value).localeCompare(String(right.label || right.text || right.value));
  });

  const buildTimezoneData = (options = {}) => {
    const { groupByContinent = false } = options;
    const showTimezone = normalizeDisplayConfig(options.showTimezone, {
      name: true,
      code: false,
      continent: false,
      offset: false,
      dstoffset: false,
    });
    const dataset = ensureData();

    let items = Object.entries(dataset.timezones).flatMap(([continent, zones]) =>
      (zones || []).map((zone) => {
        const option = toSelectOption(zone.iana, `${zone.iana} (${zone.standard_offset || 'UTC'})`, {
          continent,
          iana: zone.iana,
          standardOffset: zone.standard_offset,
          dstOffset: zone.dst_offset,
          dstObserved: Boolean(zone.dst_observed),
        });

        if (options.showTimezone) {
          const display = buildOrderedDisplay(showTimezone, {
            name: zone.iana,
            code: zone.iana,
            continent,
            offset: zone.standard_offset || 'UTC',
            dstoffset: zone.dst_offset,
          });
          option.label = display.label;
          option.text = display.text;
        }

        return option;
      })
    );

    items = applySelectionFilters(items, options);

    if (!groupByContinent) {
      return sortTimezoneItems(items);
    }

    const grouped = items.reduce((groups, item) => {
      const continent = item.continent || 'Other';
      if (!groups[continent]) groups[continent] = [];
      groups[continent].push(item);
      return groups;
    }, {});

    Object.keys(grouped).forEach((continent) => {
      grouped[continent] = sortTimezoneItems(grouped[continent]);
    });

    return grouped;
  }

  const buildCurrencyData = (options = {}) => {
    const showCurrency = normalizeDisplayConfig(options.showCurrency, {
      flag: false,
      symbol: false,
      code: false,
      name: true,
    });
    const showSymbolsOnly = Boolean(options.showCurrencySymbols || options.symbolsOnly || options.includeCurrencySymbols || (options.showCurrency && showCurrency.symbol && !showCurrency.name && !showCurrency.code));
    const showCodeWithSymbol = Boolean(options.showCurrencyCodeWithSymbol || options.codeWithSymbol);
    const showFlagWithSymbol = Boolean(options.showCurrencyFlagWithSymbol || options.flagWithSymbol);
    const showFlagCodeWithSymbol = Boolean(options.showCurrencyFlagCodeWithSymbol || options.flagCodeWithSymbol);
    const currencyFormat = String(options.currencyFormat || '').trim().toLowerCase();
    const dataset = ensureData();
    const currencies = new Map();

    dataset.countries.forEach((country) => {
      const currency = country.currency && typeof country.currency === 'object' ? country.currency : null;
      if (!currency) return;

      const code = String(currency.code || '').trim();
      const name = String(currency.name || '').trim();
      const symbol = String(currency.symbol || '').trim();
      if (!code && !name) return;

      const key = code || name;
      const countryCode = country.codes && country.codes['alpha-2'] ? normalizeFlagCode(country.codes['alpha-2']) : null;
      if (!currencies.has(key)) {
        const format = showFlagCodeWithSymbol || currencyFormat === 'flag-code-symbol'
          ? 'flag-code-symbol'
          : showFlagWithSymbol || currencyFormat === 'flag-symbol'
          ? 'flag-symbol'
          : showCodeWithSymbol || currencyFormat === 'code-symbol'
            ? 'code-symbol'
            : showSymbolsOnly || currencyFormat === 'symbol'
              ? 'symbol'
              : 'name-code';
        const label = format === 'symbol'
          ? (symbol || code || name)
          : format === 'flag-code-symbol'
            ? (code && symbol ? `${code} ${symbol}` : code || symbol || name)
          : format === 'code-symbol'
            ? (code && symbol ? `${code} ${symbol}` : code || symbol || name)
            : format === 'flag-symbol'
              ? (symbol || code || name)
              : (name && code ? `${name} (${code})` : name || code);
        const representativeFlag = currencyFlagOverrides[code] || countryCode;
        let nestedFormat = 'name-code';

        if (options.showCurrency) {
          if (showCurrency.flag && showCurrency.code && showCurrency.symbol) {
            nestedFormat = 'flag-code-symbol';
          } else if (showCurrency.flag && showCurrency.symbol) {
            nestedFormat = 'flag-symbol';
          } else if (showCurrency.code && showCurrency.symbol) {
            nestedFormat = 'code-symbol';
          } else if (showCurrency.symbol) {
            nestedFormat = 'symbol';
          }
        }

        const effectiveFormat = options.showCurrency ? nestedFormat : format;

        let nestedLabel = label;
        let nestedText = label;
        if (options.showCurrency) {
          const display = buildOrderedDisplay(showCurrency, {
            flag: representativeFlag,
            name,
            code,
            symbol,
          });
          nestedLabel = display.label;
          nestedText = display.text;
        }

        const flagAliases = currencyFlagAliases[representativeFlag] || (representativeFlag ? [representativeFlag] : []);
        currencies.set(key, toSelectOption(code || name, nestedLabel, {
          text: nestedText,
          currency,
          currencyName: name || null,
          currencyCode: code || null,
          currencySymbol: symbol || null,
          currencyUnion: currency.union || null,
          currencyGroups: currency.union ? [currency.union] : [],
          currencyFormat: effectiveFormat,
          currencyCountryCodes: countryCode ? [countryCode] : [],
          flag: representativeFlag,
          flagAlias: representativeFlag === 'gb' ? 'uk' : representativeFlag,
          flagAliases,
          displayFlag: showCurrency.flag && representativeFlag ? representativeFlag : null,
          displayText: nestedText,
        }));
      } else {
        const existing = currencies.get(key);
        if (countryCode && !existing.currencyCountryCodes.includes(countryCode)) {
          existing.currencyCountryCodes.push(countryCode);
        }
        if (currency.union && !existing.currencyUnion) {
          existing.currencyUnion = currency.union;
          existing.currencyGroups = [currency.union];
        }
      }
    });

    let items = Array.from(currencies.values()).sort((left, right) =>
      String(left.label).localeCompare(String(right.label))
    );

    items = applySelectionFilters(items, options);
    return items;
  }

  const buildUsStatesData = (options = {}) => {
    const { groupByRegion = false } = options;
    const showState = normalizeDisplayConfig(options.showState, {
      name: true,
      code: false,
    });
    const dataset = ensureData();

    let items = dataset.usStates.map((state) => {
      const option = toSelectOption(state, state, { label: state });

      if (options.showState) {
        const display = buildOrderedDisplay(showState, {
          name: state,
          code: state,
        });
        option.label = display.label;
        option.text = display.text;
      }

      return option;
    });

    items = applySelectionFilters(items, options);

    if (!groupByRegion) {
      return items;
    }

    return { 'US States': items };
  };

  const buildUkCountyData = (options = {}) => {
    const { groupByRegion = false } = options;
    const showCounty = normalizeDisplayConfig(options.showCounty, {
      name: true,
      code: false,
      region: false,
      subregion: false,
    });
    const dataset = ensureData();
    const flatItems = [];
    const groupedItems = {};

    Object.entries(dataset.ukCounties).forEach(([countryName, counties]) => {
      if (Array.isArray(counties)) {
        const countryItems = counties.map((county) => {
          const option = toSelectOption(county, county, { region: countryName });
          if (options.showCounty) {
            const display = buildOrderedDisplay(showCounty, {
              name: county,
              code: county,
              region: countryName,
              subregion: '',
            });
            const displayLabel = display.label;
            option.label = display.label;
            option.text = display.text;
          }
          return option;
        });

        if (groupByRegion) {
          groupedItems[countryName] = countryItems;
        }

        flatItems.push(...countryItems);
        return;
      }

      if (countryName === 'England' && counties && typeof counties === 'object') {
        const englandRegions = counties.Region && typeof counties.Region === 'object' ? counties.Region : counties;
        const englandGroups = {};

        Object.entries(englandRegions).forEach(([regionName, regionCounties]) => {
          const items = Array.isArray(regionCounties) ? regionCounties : flattenGroupedOptions(regionCounties);
          const regionItems = items.map((county) => {
            const option = toSelectOption(county, county, { region: countryName, subRegion: regionName });
            if (options.showCounty) {
              const display = buildOrderedDisplay(showCounty, {
                name: county,
                code: county,
                region: countryName,
                subregion: regionName,
              });
              option.label = display.label;
              option.text = display.text;
            }
            return option;
          });

          englandGroups[regionName] = regionItems;
          flatItems.push(...regionItems);
        });

        if (groupByRegion) {
          groupedItems[countryName] = englandGroups;
        }
        return;
      }

      const countryItems = (counties || []).map((county) => {
        const option = toSelectOption(county, county, { region: countryName });
        if (options.showCounty) {
          const display = buildOrderedDisplay(showCounty, {
            name: county,
            code: county,
            region: countryName,
          });
          option.label = display.label;
          option.text = display.text;
        }
        return option;
      });

      if (groupByRegion) {
        groupedItems[countryName] = countryItems;
      }

      flatItems.push(...countryItems);
    });

    const filteredItems = applySelectionFilters(flatItems, options);

    if (!groupByRegion) {
      return filteredItems;
    }

    if (!Object.keys(groupedItems).length) {
      return filteredItems.reduce((groups, item) => {
        const region = item.region || 'Other';
        if (!groups[region]) groups[region] = [];
        groups[region].push(item);
        return groups;
      }, {});
    }

    return groupedItems;
  }

  const normalizeType = (type) => String(type || '').trim().toLowerCase();

  const parseBoolean = (value, fallback = false) => {
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') {
      const normalized = value.trim().toLowerCase();
      if (['1', 'true', 'yes', 'on'].includes(normalized)) return true;
      if (['0', 'false', 'no', 'off', ''].includes(normalized)) return false;
    }
    return fallback;
  };

  const resolveDataSet = (type, options = {}) => {
    const normalizedType = normalizeType(type);

    switch (normalizedType) {
      case 'country':
        return buildCountryData({
          groupByRegion: Boolean(options.groupByRegion),
          showCountry: options.showCountry,
          includeFlags: Boolean(options.includeFlags),
          include: options.include,
          exclude: options.exclude,
        });
      case 'country-phone':
        return buildCountryData({
          groupByRegion: Boolean(options.groupByRegion),
          includeFlags: Boolean(options.includeFlags),
          includeCallingCode: true,
          showPhoneCode: options.showPhoneCode,
          include: options.include,
          exclude: options.exclude,
        });
      case 'currency':
        return buildCurrencyData({
          ...options,
          showCurrencySymbols: Boolean(options.showCurrencySymbols),
          showCurrencyCodeWithSymbol: Boolean(options.showCurrencyCodeWithSymbol),
          showCurrencyFlagWithSymbol: Boolean(options.showCurrencyFlagWithSymbol),
          showCurrencyFlagCodeWithSymbol: Boolean(options.showCurrencyFlagCodeWithSymbol),
          currencyFormat: options.currencyFormat,
        });
      case 'language':
        return buildCountryLanguageData({
          groupByRegion: Boolean(options.groupByRegion),
          showLanguage: options.showLanguage,
          includeFlags: Boolean(options.includeFlags),
          include: options.include,
          exclude: options.exclude,
        });
      case 'timezones':
        return buildTimezoneData({
          groupByContinent: Boolean(options.groupByContinent),
          include: options.include,
          exclude: options.exclude,
          showTimezone: options.showTimezone,
        });
      case 'uk-counties':
        return buildUkCountyData({
          groupByRegion: Boolean(options.groupByRegion),
          include: options.include,
          exclude: options.exclude,
          showCounty: options.showCounty,
        });
      case 'us-states':
        return buildUsStatesData({
          groupByRegion: Boolean(options.groupByRegion),
          include: options.include,
          exclude: options.exclude,
          showState: options.showState,
        });
      default:
        return [];
    }
  }

  const ensureSelectpickerInstance = (selectElement) => {
    if (typeof window === 'undefined' || !window.Selectpicker || typeof window.Selectpicker.getOrCreateInstance !== 'function') {
      return null;
    }

    const hasSelectpickerClass = !!(selectElement && selectElement.classList && selectElement.classList.contains('selectpicker'));
    const hasBootstrapSelectWrapper = !!(selectElement && selectElement.parentElement && selectElement.parentElement.classList && selectElement.parentElement.classList.contains('bootstrap-select'));

    if (!hasSelectpickerClass && !hasBootstrapSelectWrapper) {
      return null;
    }

    try {
      return window.Selectpicker.getOrCreateInstance(selectElement);
    } catch (error) {
      return null;
    }
  };

  const splitFilterAttributeValues = (value) => String(value || '')
    .split(/[,;|]/)
    .map((item) => item.trim())
    .filter(Boolean);

  const getDataFilterConfig = (selectElement, type) => {
    if (!selectElement || !selectElement.getAttribute) {
      return {};
    }

    const include = {};
    const exclude = {};
    const fieldAttributes = {
      countries: ['countries', 'country', 'names', 'name'],
      regions: ['regions', 'region'],
      alpha2: ['alpha2', 'alpha-2', 'country-codes', 'countrycode', 'countrycodes'],
      languages: ['languages', 'language', 'language-codes', 'languagecodes', 'languagecode'],
      phoneCodes: ['phone-codes', 'phonecodes', 'phonecode', 'phone-code', 'calling-codes', 'callingcodes'],
      timezones: ['timezones', 'timezone', 'iana'],
      counties: ['counties', 'county'],
      states: ['states', 'state'],
      currencies: ['currencies', 'currency', 'currency-codes', 'currencycodes'],
      currencyGroups: ['currency-groups', 'currencygroups', 'currency-group', 'currencygroup', 'currency-unions', 'currencyunions', 'currency-union', 'currencyunion', 'unions', 'union'],
    };

    const inferField = () => {
      switch (normalizeType(type)) {
        case 'country':
          return 'countries';
        case 'country-phone':
          return 'phoneCodes';
        case 'language':
          return 'languages';
        case 'timezones':
          return 'timezones';
        case 'uk-counties':
          return 'counties';
        case 'us-states':
          return 'states';
        case 'currency':
          return 'currencies';
        default:
          return null;
      }
    };

    Object.entries(fieldAttributes).forEach(([field, aliases]) => {
      aliases.forEach((alias) => {
        const includeValue = selectElement.getAttribute(`data-bscd-include-${alias}`);
        const excludeValue = selectElement.getAttribute(`data-bscd-exclude-${alias}`);

        if (includeValue !== null) {
          include[field] = splitFilterAttributeValues(includeValue);
        }
        if (excludeValue !== null) {
          exclude[field] = splitFilterAttributeValues(excludeValue);
        }
      });
    });

    ['include', 'includes', 'exclude', 'excludes'].forEach((attributeName) => {
      const value = selectElement.getAttribute(`data-bscd-${attributeName}`);
      if (value === null) return;

      const field = inferField();
      if (!field) return;

      const target = attributeName === 'exclude' || attributeName === 'excludes' ? exclude : include;
      target[field] = splitFilterAttributeValues(value);
    });

    return {
      include,
      exclude,
    };
  };

  const getNestedDisplayConfig = (selectElement, type) => {
    if (!selectElement || !selectElement.getAttribute) return null;

    const attributeName = type === 'country-phone'
      ? 'phone-code'
      : type === 'language'
        ? 'language'
        : type === 'currency'
          ? 'currency'
          : type === 'timezones'
            ? 'timezone'
            : type === 'us-states'
              ? 'state'
              : type === 'uk-counties'
                ? 'county'
                : type;

    const value = selectElement.getAttribute(`data-bscd-show-${attributeName}`);
    if (value === null) return null;

    try {
      const parsed = JSON.parse(value);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (error) {
      const fields = String(value).split(/[,;|]/).map((field) => field.trim().toLowerCase()).filter(Boolean);
      if (!fields.length) return null;

      return fields.reduce((config, field) => {
        config[field] = true;
        return config;
      }, {});
    }
  };

  const getSelectedOptionValues = (selectElement) => {
    if (!selectElement || !selectElement.getAttribute) {
      return [];
    }

    const value = selectElement.getAttribute('data-bscd-selected');
    if (value === null || value === undefined) {
      return [];
    }

    return String(value)
      .split(/[\s,]+/)
      .map((item) => String(item).trim())
      .filter(Boolean);
  };

  const applySelectData = (selectElement, options = {}) => {
    if (!selectElement || !selectElement.tagName || selectElement.tagName.toLowerCase() !== 'select') {
      return selectElement;
    }

    const type = selectElement.getAttribute('data-bscd-type') || options.type || 'country';
    const shouldGroup = parseBoolean(
      selectElement.getAttribute('data-bscd-group') ?? selectElement.getAttribute('data-bscd-grouping') ?? options.group,
      false
    );
    const shouldShowFlags = parseBoolean(
      selectElement.getAttribute('data-bscd-flags') ?? selectElement.getAttribute('data-bscd-flag') ?? options.flags,
      false
    );
    const shouldShowCurrencySymbols = parseBoolean(
      selectElement.getAttribute('data-bscd-currency-symbols') ?? selectElement.getAttribute('data-bscd-currency-symbol-only') ?? options.showCurrencySymbols,
      false
    );
    const currencyFormat = selectElement.getAttribute('data-bscd-currency-format') || options.currencyFormat || null;
    const showCodeWithSymbol = parseBoolean(
      selectElement.getAttribute('data-bscd-currency-code-symbol') ?? options.showCurrencyCodeWithSymbol,
      false
    );
    const showFlagWithSymbol = parseBoolean(
      selectElement.getAttribute('data-bscd-currency-flags') ?? selectElement.getAttribute('data-bscd-currency-flag-symbol') ?? options.showCurrencyFlagWithSymbol,
      false
    );
    const showFlagCodeWithSymbol = parseBoolean(
      selectElement.getAttribute('data-bscd-currency-flag-code-symbol') ?? options.showCurrencyFlagCodeWithSymbol,
      false
    );

    const filterConfig = getDataFilterConfig(selectElement, type);
    const nestedDisplay = getNestedDisplayConfig(selectElement, type);

    const dataset = resolveDataSet(type, {
      groupByRegion: shouldGroup,
      groupByContinent: shouldGroup,
      includeFlags: shouldShowFlags,
      showCurrencySymbols: shouldShowCurrencySymbols,
      showCurrencyCodeWithSymbol: showCodeWithSymbol,
      showCurrencyFlagWithSymbol: showFlagWithSymbol,
      showCurrencyFlagCodeWithSymbol: showFlagCodeWithSymbol,
      currencyFormat,
      include: filterConfig.include,
      exclude: filterConfig.exclude,
      showCountry: type === 'country' ? (nestedDisplay || options.showCountry) : options.showCountry,
      showPhoneCode: type === 'country-phone' ? (nestedDisplay || options.showPhoneCode) : options.showPhoneCode,
      showLanguage: type === 'language' ? (nestedDisplay || options.showLanguage) : options.showLanguage,
      showCurrency: type === 'currency' ? (nestedDisplay || options.showCurrency) : options.showCurrency,
      showTimezone: type === 'timezones' ? (nestedDisplay || options.showTimezone) : options.showTimezone,
      showState: type === 'us-states' ? (nestedDisplay || options.showState) : options.showState,
      showCounty: type === 'uk-counties' ? (nestedDisplay || options.showCounty) : options.showCounty,
    });

    const preservePlaceholder = selectElement.querySelector('option[value=""]');
    selectElement.innerHTML = '';

    if (preservePlaceholder) {
      selectElement.appendChild(preservePlaceholder.cloneNode(true));
    }

    const appendGroup = (parentNode, groupName, items) => {
      const optGroup = document.createElement('optgroup');
      optGroup.label = groupName;

      if (Array.isArray(items)) {
        items.forEach((item) => {
          const option = document.createElement('option');
          option.value = item.value;
          option.textContent = item.displayText || item.text || item.label || item.value;
          option.setAttribute('data-bscd-region', item.region || '');
          if (item.countryName || item.country) {
            option.setAttribute('data-tokens', String(item.countryName || item.country));
          }
          if (item.currencyName || item.currencyCode || item.currencySymbol) {
            option.setAttribute('data-tokens', [item.currencyName, item.currencyCode, item.currencySymbol].filter(Boolean).join(' '));
          }
          if (item.displayFlag) {
            option.setAttribute('data-content', `<span class="fi fi-${item.displayFlag}"></span> ${option.textContent.replace(/^<[^>]+>\s*/, '')}`);
          } else if ((item.currencyFormat === 'flag-symbol' || item.currencyFormat === 'flag-code-symbol') && item.flag) {
            option.setAttribute('data-content', `<span class="fi fi-${item.flag}"></span> ${option.textContent}`);
          }
          if (shouldShowFlags && item.flag) {
            option.setAttribute('data-content', `<span class="fi fi-${item.flag}"></span> ${option.textContent}`);
          }
          optGroup.appendChild(option);
        });
        parentNode.appendChild(optGroup);
        return;
      }

      if (items && typeof items === 'object') {
        Object.entries(items).forEach(([childGroupName, childItems]) => {
          appendGroup(optGroup, childGroupName, childItems);
        });
        parentNode.appendChild(optGroup);
      }
    };

    if (dataset && typeof dataset === 'object' && !Array.isArray(dataset)) {
      Object.entries(dataset).forEach(([groupName, items]) => {
        if (groupName === 'England' && items && typeof items === 'object' && !Array.isArray(items)) {
          Object.entries(items).forEach(([regionName, regionItems]) => {
            appendGroup(selectElement, regionName, regionItems);
          });
          return;
        }

        appendGroup(selectElement, groupName, items);
      });
    } else {
      (dataset || []).forEach((item) => {
        const option = document.createElement('option');
        option.value = item.value;
        option.textContent = item.displayText || item.text || item.label || item.value;
        if (item.countryName || item.country) {
          option.setAttribute('data-tokens', String(item.countryName || item.country));
        }
        if (item.currencyName || item.currencyCode || item.currencySymbol) {
          option.setAttribute('data-tokens', [item.currencyName, item.currencyCode, item.currencySymbol].filter(Boolean).join(' '));
        }
        if (item.displayFlag) {
          option.setAttribute('data-content', `<span class="fi fi-${item.displayFlag}"></span> ${option.textContent}`);
        } else if (item.currencyFormat === 'flag-symbol' && item.flag) {
          option.setAttribute('data-content', `<span class="fi fi-${item.flag}"></span> ${option.textContent}`);
        }
        if (shouldShowFlags && item.flag) {
          option.setAttribute('data-content', `<span class="fi fi-${item.flag}"></span> ${option.textContent}`);
        }
        selectElement.appendChild(option);
      });
    }

    const selectedValues = getSelectedOptionValues(selectElement);
    const optionsNodeList = Array.from(selectElement.querySelectorAll('option'));
    const targetValue = !selectElement.multiple && selectedValues.length ? selectedValues[0] : null;

    optionsNodeList.forEach((optionNode) => {
      const shouldSelect = selectElement.multiple
        ? selectedValues.includes(optionNode.value)
        : optionNode.value === targetValue;
      optionNode.selected = shouldSelect;
    });

    if (targetValue) {
      selectElement.value = targetValue;
    }

    const instance = ensureSelectpickerInstance(selectElement) || (typeof window !== 'undefined' && window.Selectpicker && typeof window.Selectpicker.getOrCreateInstance === 'function'
      ? window.Selectpicker.getOrCreateInstance(selectElement, {
          liveSearch: selectElement.getAttribute('data-live-search') === 'true',
          actionsBox: selectElement.hasAttribute('multiple') && selectElement.getAttribute('data-actions-box') === 'true',
          selectedTextFormat: selectElement.getAttribute('data-selected-text-format') || 'values',
          showTick: selectElement.classList.contains('show-tick'),
        })
      : null);

    if (instance) {
      if (typeof instance.val === 'function') {
        if (targetValue) {
          instance.val(targetValue);
        } else if (selectElement.multiple) {
          instance.val(selectedValues);
        }
      }
      if (typeof instance.refresh === 'function') {
        instance.refresh();
      }
    }

    return selectElement;
  }

  const autoPopulateSelects = (root = (typeof document !== 'undefined' ? document : null)) => {
    if (typeof document === 'undefined' && (!root || !root.querySelectorAll)) {
      return [];
    }

    const selects = Array.from(root.querySelectorAll('select[data-bscd-type]'));
    selects.forEach((element) => {
      const hasSelectpickerClass = !!(element.classList && element.classList.contains('selectpicker'));
      const hasBootstrapSelectWrapper = !!(element.parentElement && element.parentElement.classList && element.parentElement.classList.contains('bootstrap-select'));

      if (element.dataset && element.dataset.bscdInitialized === 'true' && !hasSelectpickerClass && !hasBootstrapSelectWrapper) {
        return;
      }

      applySelectData(element);

      if (element.dataset) {
        element.dataset.bscdInitialized = 'true';
      }
    });
    return selects;
  };

  const normalizeDisplayCode = (value) => String(value || '').trim().toLowerCase();

  const flattenCountryData = () => ensureData().countries;

  const findCountryRecord = (value) => {
    const normalized = String(value || '').trim().toLowerCase();
    if (!normalized) return null;

    return flattenCountryData().find((country) => {
      const alpha2 = country.codes && country.codes['alpha-2'] ? String(country.codes['alpha-2']).trim().toLowerCase() : '';
      return alpha2 === normalized || String(country.name || '').trim().toLowerCase() === normalized;
    }) || null;
  };

  const findLanguageRecord = (value) => {
    const normalized = String(value || '').trim().toLowerCase();
    if (!normalized) return null;

    for (const country of flattenCountryData()) {
      const entries = resolveLanguageEntries(
        country.codes && country.codes.language,
        country.name,
        country.codes && country.codes['alpha-2']
      );

      const entry = entries.find((language) =>
        String(language.code || '').trim().toLowerCase() === normalized ||
        String(language.name || '').trim().toLowerCase() === normalized
      );

      if (entry) {
        return {
          name: entry.name,
          code: entry.code,
          countryName: country.name,
          countryCode: country.codes && country.codes['alpha-2'] ? country.codes['alpha-2'] : null,
          flag: normalizeFlagCode(country.flag),
        };
      }
    }

    return null;
  };

  const findCurrencyRecord = (value) => {
    const normalized = String(value || '').trim().toLowerCase();
    if (!normalized) return null;

    return buildCurrencyData().find((currency) =>
      String(currency.currencyCode || '').trim().toLowerCase() === normalized ||
      String(currency.currencyName || '').trim().toLowerCase() === normalized
    ) || null;
  };

  const findTimezoneRecord = (value) => {
    const normalized = String(value || '').trim().toLowerCase();
    return Object.values(ensureData().timezones).flatMap((zones) => zones || []).find((timezone) =>
      String(timezone.iana || '').trim().toLowerCase() === normalized
    ) || null;
  };

  const findStateRecord = (value) => {
    const normalized = String(value || '').trim().toLowerCase();
    return ensureData().usStates.find((state) => String(state).trim().toLowerCase() === normalized) || null;
  };

  const findCountyRecord = (value) => {
    const normalized = String(value || '').trim().toLowerCase();
    const matches = buildUkCountyData();
    return matches.find((county) => String(county.value || county.name || county.label || '').trim().toLowerCase() === normalized) || null;
  };

  const createDisplayFlag = (flagCode) => {
    const normalized = normalizeDisplayCode(flagCode);
    if (!normalized || typeof document === 'undefined') return null;

    const flag = document.createElement('span');
    flag.className = `fi fi-${normalized}`;
    flag.setAttribute('aria-hidden', 'true');
    return flag;
  };

  const addDisplayText = (element, text) => {
    const normalized = String(text || '').trim();
    if (!normalized) return;

    if (element.childNodes.length) {
      element.appendChild(document.createTextNode(' '));
    }
    element.appendChild(document.createTextNode(normalized));
  };

  const addDisplayField = (element, field, type, record, value) => {
    const normalizedField = String(field || '').trim().toLowerCase();

    if (normalizedField === 'flag') {
      const flagCode = type === 'country'
        ? record.flag
        : type === 'language'
          ? record.flag
          : type === 'currency'
            ? record.flag
            : null;
      const flag = createDisplayFlag(flagCode);
      if (flag) {
        if (element.childNodes.length) {
          element.appendChild(document.createTextNode(' '));
        }
        element.appendChild(flag);
      }
      return;
    }

    const fieldValues = {
      country: {
        name: record.name,
        code: record.codes && record.codes['alpha-2'],
        alpha2: record.codes && record.codes['alpha-2'],
        callingcode: record.codes && record.codes.calling,
        calling: record.codes && record.codes.calling,
        region: record.region,
        currency: record.currency && record.currency.name,
        currencyname: record.currency && record.currency.name,
        currencycode: record.currency && record.currency.code,
        currencysymbol: record.currency && record.currency.symbol,
      },
      language: {
        name: record.name,
        code: record.code,
        countryname: record.countryName,
        countrycode: record.countryCode,
        alpha2: record.countryCode,
      },
      currency: {
        name: record.currencyName,
        code: record.currencyCode,
        symbol: record.currencySymbol,
        union: record.currencyUnion,
        countrycode: record.flag,
      },
      timezone: {
        name: record.iana,
        code: record.iana,
        iana: record.iana,
        offset: record.standard_offset,
        standardoffset: record.standard_offset,
        dstoffset: record.dst_offset,
      },
      state: {
        name: record,
        code: record,
      },
      county: {
        name: record.value,
        code: record.value,
        region: record.region,
        subregion: record.subRegion,
      },
    };

    addDisplayText(element, fieldValues[type] && fieldValues[type][normalizedField]);
  };

  const displayElement = (element) => {
    if (!element || typeof element.getAttribute !== 'function') return element;

    const value = String(element.textContent || '').trim();
    const displayTypes = ['country', 'country-phone', 'language', 'currency', 'timezone', 'timezones', 'us-state', 'us-states', 'uk-county', 'uk-counties'];

    for (const type of displayTypes) {
      const configuredFields = element.getAttribute(`data-bscd-display-${type}`);
      if (configuredFields === null) continue;

      const fields = String(configuredFields).split(/[;,]/).map((field) => field.trim()).filter(Boolean);
      let record = null;

      if (type === 'country' || type === 'country-phone') {
        record = findCountryRecord(value);
      } else if (type === 'language') {
        record = findLanguageRecord(value);
      } else if (type === 'currency') {
        record = findCurrencyRecord(value);
      } else if (type === 'timezone' || type === 'timezones') {
        record = findTimezoneRecord(value);
      } else if (type === 'us-state' || type === 'us-states') {
        record = findStateRecord(value);
      } else if (type === 'uk-county' || type === 'uk-counties') {
        record = findCountyRecord(value);
      }

      if (!record) return element;

      const normalizedType = type === 'country-phone' ? 'country' : type === 'timezones' ? 'timezone' : type === 'us-state' || type === 'us-states' ? 'state' : type === 'uk-county' || type === 'uk-counties' ? 'county' : type;
      element.replaceChildren();

      fields.forEach((field) => {
        addDisplayField(element, field, normalizedType, record, value);
      });

      element.dataset.bscdDisplayed = 'true';
      break;
    }

    return element;
  };

  const displayElements = (rootElement = (typeof document !== 'undefined' ? document : null)) => {
    if (!rootElement || typeof rootElement.querySelectorAll !== 'function') return [];

    const elements = Array.from(rootElement.querySelectorAll('[data-bscd-display-country], [data-bscd-display-country-phone], [data-bscd-display-language], [data-bscd-display-currency], [data-bscd-display-timezone], [data-bscd-display-timezones], [data-bscd-display-us-state], [data-bscd-display-us-states], [data-bscd-display-uk-county], [data-bscd-display-uk-counties]'));
    elements.forEach((element) => {
      if (element.dataset && element.dataset.bscdDisplayed === 'true') return;
      displayElement(element);
    });
    return elements;
  };

  const api = {
    countries: buildCountryData,
    languages: buildCountryLanguageData,
    currencies: buildCurrencyData,
    countryLanguages: buildCountryLanguageData,
    timezones: buildTimezoneData,
    usStates: buildUsStatesData,
    ukCounties: buildUkCountyData,
    getFlagUrl,
    flattenGroupedOptions,
    applySelectData,
    autoPopulateSelects,
    include,
    exclude,
    data,
    display: displayElement,
    displayElement,
    displayElements,
  };

  if (typeof window !== 'undefined') {
    window.BsCountryData = api;

    const initializeDisplaysAndSelects = () => {
      autoPopulateSelects(document);
      displayElements(document);
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initializeDisplaysAndSelects, { once: true });
    } else {
      initializeDisplaysAndSelects();
    }
  }

  return api;
});
