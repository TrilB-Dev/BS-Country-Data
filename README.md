# Bootstrap Select Country Data

A lightweight Bootstrap Select data helper for countries, phone codes, languages, time zones, US states, and UK counties.

This package ships with a compiled runtime bundle that embeds the data directly, so a single script can be dropped into a page without relying on a separate JSON fetch step.

## Features

- Country option data with optional flag rendering
- Country phone code options
- Language option data
- Timezone options
- US state data
- UK county data
- Optional region grouping for supported datasets
- Include/exclude filtering helpers
- Bootstrap Select friendly option objects

## Installation

```bash
npm install @trilbdev/boostrap-select-country-data
```

## Package layout

The repository now follows a cleaner structure:

- `src/` contains the source code and data files
- `build/` contains the build scripts
- `dist/` contains the generated browser bundles and CSS assets

## Quick start

### Browser usage

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-select@1.13.18/dist/css/bootstrap-select.min.css">
<link rel="stylesheet" href="./dist/css/bs-country-data.min.css">

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap-select@1.13.18/dist/js/bootstrap-select.min.js"></script>
<script src="./dist/js/bs-country-data.min.js"></script>

<select class="selectpicker" data-live-search="true" data-bscd-type="country" data-bscd-group="true" data-bscd-flags="true">
  <option value="">Select a country</option>
</select>
```

The script will populate matching selects automatically when they contain a `data-bscd-type` attribute. If you include a `data-bscd-selected` value, matching option values are marked as selected after the list is populated.

```html
<select class="selectpicker" data-bscd-type="country" data-bscd-selected="GB"></select>
```

```html
<select class="selectpicker" multiple data-bscd-type="country" data-bscd-selected="US,GB,CA"></select>
```

### Node/CommonJS usage

```js
const bsData = require('@trilbdev/boostrap-select-country-data');

const countries = bsData.countries();
const phoneCodes = bsData.countries({ includeCallingCode: true });
const languages = bsData.countryLanguages();
const timezones = bsData.timezones();
const usStates = bsData.usStates();
const ukCounties = bsData.ukCounties();
const currencies = bsData.currencies();

console.log(countries[0]);
```

## Browser data-tag examples

The `data-bscd-type` attribute chooses the dataset. Generated options are inserted without overriding an existing empty placeholder option.

### Countries

```html
<select
  class="selectpicker"
  data-live-search="true"
  data-bscd-type="country"
  data-bscd-group="true"
  data-bscd-flags="true"
  data-bscd-selected="GB"
>
  <option value="">Select a country</option>
</select>
```

```html
<select
  class="selectpicker"
  multiple
  data-actions-box="true"
  data-bscd-type="country"
  data-bscd-flags="true"
  data-bscd-selected="US,GB,CA"
>
  <option value="">Select countries</option>
</select>
```

### Country phone codes

Country names are included as Bootstrap Select search tokens, so live search can match `United Kingdom`, `United States`, or the visible calling code.

```html
<select
  class="selectpicker"
  data-live-search="true"
  data-bscd-type="country-phone"
  data-bscd-group="true"
  data-bscd-flags="true"
>
  <option value="">Select a phone code</option>
</select>
```

```html
<select
  class="selectpicker"
  multiple
  data-actions-box="true"
  data-bscd-type="country-phone"
  data-bscd-flags="true"
  data-bscd-selected="+44,+1"
>
  <option value="">Select phone codes</option>
</select>
```

### Languages

```html
<select
  class="selectpicker"
  data-live-search="true"
  data-bscd-type="language"
  data-bscd-group="true"
  data-bscd-flags="true"
>
  <option value="">Select a language</option>
</select>
```

```html
<select
  class="selectpicker"
  multiple
  data-actions-box="true"
  data-bscd-type="language"
  data-bscd-flags="true"
  data-bscd-selected="en_US,fr_FR"
>
  <option value="">Select languages</option>
</select>
```

### Time zones

```html
<select
  class="selectpicker"
  data-live-search="true"
  data-bscd-type="timezones"
  data-bscd-group="true"
>
  <option value="">Select a time zone</option>
</select>
```

```html
<select
  class="selectpicker"
  multiple
  data-bscd-type="timezones"
  data-bscd-selected="Europe/London,Europe/Paris"
>
  <option value="">Select time zones</option>
</select>
```

### US states

```html
<select
  class="selectpicker"
  data-live-search="true"
  data-bscd-type="us-states"
  data-bscd-selected="California"
>
  <option value="">Select a state</option>
</select>
```

```html
<select
  class="selectpicker"
  multiple
  data-bscd-type="us-states"
  data-bscd-selected="California,Texas,Florida"
>
  <option value="">Select states</option>
</select>
```

### UK counties

```html
<select
  class="selectpicker"
  data-live-search="true"
  data-bscd-type="uk-counties"
  data-bscd-group="true"
  data-bscd-selected="Greater London"
>
  <option value="">Select a county</option>
</select>
```

```html
<select
  class="selectpicker"
  multiple
  data-bscd-type="uk-counties"
  data-bscd-selected="Greater London,Greater Manchester"
>
  <option value="">Select counties</option>
</select>
```

### Currencies

```html
<!-- Name and ISO code: British Pound (GBP) -->
<select class="selectpicker" data-live-search="true" data-bscd-type="currency" data-bscd-selected="GBP"></select>

<!-- Symbol only: £ -->
<select class="selectpicker" data-live-search="true" data-bscd-type="currency" data-bscd-currency-symbols="true" data-bscd-selected="GBP"></select>

<!-- ISO code and symbol: GBP £ -->
<select class="selectpicker" data-live-search="true" data-bscd-type="currency" data-bscd-currency-code-symbol="true" data-bscd-selected="GBP"></select>

<!-- Flag and symbol -->
<select class="selectpicker" data-live-search="true" data-bscd-type="currency" data-bscd-currency-format="flag-symbol" data-bscd-selected="GBP"></select>

<!-- Flag, ISO code, and symbol -->
<select class="selectpicker" data-live-search="true" data-bscd-type="currency" data-bscd-currency-format="flag-code-symbol" data-bscd-selected="GBP"></select>

<!-- Currency multi-select -->
<select
  class="selectpicker"
  multiple
  data-live-search="true"
  data-bscd-type="currency"
  data-bscd-selected="USD,GBP,CAD"
></select>
```

## Supported data types

The `data-bscd-type` attribute accepts:

- `country`
- `country-phone`
- `language`
- `timezones`
- `uk-counties`
- `us-states`
- `currency`

### Grouped currencies

The `currency` data type contains one option per unique ISO currency code. Countries that share a currency, such as the Eurozone countries using `EUR` or the United States and several associated territories using `USD`, are grouped into a single currency option rather than repeated.

Each currency option includes:

- `currencyCountryCodes`: every country or territory alpha-2 code that uses the currency
- `currencyUnion`: the currency union recorded in the dataset, when applicable
- `flag`: the representative flag code used for flag-based displays
- `flagAlias`: an alternate flag code for the same representative region
- `flagAliases`: all available aliases for the representative flag

Representative flags are explicit currency-level mappings. For example:

- `EUR` uses the European Union flag (`eu`)
- `USD` uses the United States flag (`us`)
- `GBP` uses the United Kingdom flag (`gb`) with `uk` as an alias
- Shared regional currencies use an established representative country flag, such as `XCD` using `ag` and `XOF` using `sn`

Fallback currencies use the first country that provides their ISO code as the representative flag.

Currency groups accept either a union/group name or an ISO currency code. For example, `data-bscd-include-currency-groups="Eurozone"` and `data-bscd-include-currency-groups="EUR"` both match EUR. JavaScript filtering supports `include.currencyGroups: ['EUR']` and `exclude.currencyGroups: ['USD']`.

Use `showCurrencySymbols: true` or `data-bscd-currency-symbols="true"` for symbol-only currency options. Use `showCurrencyFlagCodeWithSymbol: true` or `data-bscd-currency-format="flag-code-symbol"` for a representative flag followed by `GBP £`. Use `showCurrencyCodeWithSymbol: true` or `data-bscd-currency-code-symbol="true"` for `GBP £`. Use `showCurrencyFlagWithSymbol: true`, `data-bscd-currency-format="flag-symbol"`, or `data-bscd-currency-flags="true"` for a representative country flag followed by the symbol. Option values remain ISO currency codes.

For `country-phone` selects, live search includes the country name as a search token. For example, searching for `United Kingdom` will find its phone-code option even though the visible option value is its calling code.

Country and language options include `currency`, `currencyName`, `currencyCode`, and `currencySymbol`. Phone-code options inherit these currency fields from their country.

## Flags and grouping

### `data-bscd-flags`

- Accepts: `true` or `false`
- Default: `false`
- Supported with: `country`, `country-phone`, `language`

### `data-bscd-group`

- Accepts: `true` or `false`
- Default: `false`
- Supported with: `country`, `country-phone`, `timezones`, `uk-counties`

### `data-bscd-include-*` and `data-bscd-exclude-*`

Filtering can be configured directly on a select. Values are comma, semicolon, or pipe separated.

```html
<select
  data-bscd-type="country"
  data-bscd-include-region="Europe"
  data-bscd-exclude-countries="United Kingdom"
></select>

<select
  data-bscd-type="currency"
  data-bscd-include-currencies="GBP,EUR,USD"
></select>
```

Generic `data-bscd-include` and `data-bscd-exclude` attributes infer the field from `data-bscd-type`:

```html
<select data-bscd-type="country" data-bscd-include="United States,Canada"></select>
<select data-bscd-type="us-states" data-bscd-exclude="California,Texas"></select>
```

### `data-bscd-selected`

- Accepts: a single value or a comma/space-delimited list of option values
- Example: `data-bscd-selected="US,GB"`
- Applied after the dataset is generated so the option values match the loaded data

## JavaScript API

```js
const bsData = require('@trilbdev/boostrap-select-country-data');

const countries = bsData.countries();
const groupedCountries = bsData.countries({
  groupByRegion: true,
  includeFlags: true,
});

const phoneCodes = bsData.countries({
  includeCallingCode: true,
  includeFlags: true,
});

const languages = bsData.countryLanguages({
  groupByRegion: true,
  includeFlags: true,
});

const timezones = bsData.timezones({
  groupByContinent: true,
});

const states = bsData.usStates({
  groupByRegion: true,
});

const counties = bsData.ukCounties({
  groupByRegion: true,
});

const currencies = bsData.currencies();
const eurozoneCurrencies = bsData.currencies({
  include: {
    currencyGroups: ['Eurozone'],
  },
});

const currency = bsData.currencies({
  showCurrency: {
    Flag: true,
    Symbol: true,
    Code: true,
  },
}).find((item) => item.value === 'GBP');

const language = bsData.languages({
  showLanguage: {
    Flag: true,
    Name: true,
    Code: false,
  },
}).find((item) => item.value === 'en_GB');

const country = bsData.countries({
  showCountry: {
    Flag: true,
    Name: true,
    Region: true,
    Code: false,
  },
}).find((item) => item.value === 'GB');

console.log(currency.text); // "GBP £"; the option may also render the GBP flag
console.log(language.text); // "English (UK)"; the option may also render the GB flag
console.log(country.text); // "United Kingdom Europe"; the option may also render the GB flag

const phoneCode = bsData.countries({
  includeCallingCode: true,
  showPhoneCode: {
    Flag: true,
    Code: true,
    Name: true,
  },
}).find((item) => item.value === '+44');

const timezone = bsData.timezones({
  showTimezone: {
    Name: true,
    Continent: true,
    Offset: true,
  },
}).find((item) => item.value === 'Europe/London');

const state = bsData.usStates({
  showState: {
    Name: true,
    Code: false,
  },
}).find((item) => item.value === 'California');

const county = bsData.ukCounties({
  showCounty: {
    Name: true,
    Region: true,
  },
}).find((item) => item.value === 'Greater London');
```

### Nested browser data-tag examples

```html
<select data-bscd-type="country-phone" data-bscd-show-phone-code='{"Flag":true,"Code":true,"Name":true}'></select>
<select data-bscd-type="timezones" data-bscd-show-timezone='{"Name":true,"Continent":true,"Offset":true}'></select>
<select data-bscd-type="us-states" data-bscd-show-state='{"Name":true,"Code":false}'></select>
<select data-bscd-type="uk-counties" data-bscd-show-county='{"Name":true,"Region":true}'></select>
```

The nested field names are opt-in: only fields set to `true` are rendered.

```js
console.log(phoneCode.text); // "+44 United Kingdom" or similar based on selected fields
console.log(timezone.text); // "Europe/London Europe UTC+00:00"
console.log(state.text); // "California"
console.log(county.text); // "Greater London England"

const symbolCurrencies = bsData.currencies({
  showCurrencySymbols: true,
});

const codeAndSymbolCurrencies = bsData.currencies({
  showCurrencyCodeWithSymbol: true,
});

const flagAndSymbolCurrencies = bsData.currencies({
  showCurrencyFlagWithSymbol: true,
});

const flagCodeAndSymbolCurrencies = bsData.currencies({
  showCurrencyFlagCodeWithSymbol: true,
});

// Find one country and inspect its data.
const unitedKingdom = bsData.countries().find(
  (country) => country.value === 'GB'
);

console.log(unitedKingdom);
// {
//   value: 'GB',
//   label: 'United Kingdom',
//   text: 'United Kingdom',
//   region: 'Europe',
//   flag: 'gb',
//   alpha2: 'GB',
//   currencyCode: 'GBP',
//   currencySymbol: '£'
// }

// Find and format one currency.
const britishPound = bsData.currencies({
  showCurrencyFlagCodeWithSymbol: true,
}).find((currency) => currency.value === 'GBP');

console.log(britishPound.label); // "GBP £"
console.log(britishPound.flag); // "gb"

// Find all options using a shared currency union.
const eurozone = bsData.currencies({
  include: {
    currencyGroups: ['Eurozone'],
  },
});

console.log(eurozone.map((currency) => currency.value)); // ["EUR"]
```

### Applying datasets directly

```js
const countrySelect = document.querySelector('#country');
bsData.applySelectData(countrySelect, {
  type: 'country',
  group: true,
  flags: true,
});

bsData.applySelectData(document.querySelector('#phone-codes'), {
  type: 'country-phone',
  group: true,
  flags: true,
});

bsData.applySelectData(document.querySelector('#currencies'), {
  type: 'currency',
  showCurrencyFlagCodeWithSymbol: true,
});

bsData.autoPopulateSelects(document);

// Populate one select with custom include/exclude options.
bsData.applySelectData(document.querySelector('#european-countries'), {
  type: 'country',
  group: true,
  flags: true,
  include: {
    region: ['Europe'],
  },
  exclude: {
    countries: ['United Kingdom', 'Ireland'],
  },
});

// Populate one select with Eurozone currencies and a custom display format.
bsData.applySelectData(document.querySelector('#euro-currencies'), {
  type: 'currency',
  showCurrencyFlagCodeWithSymbol: true,
  include: {
    currencyGroups: ['Eurozone'],
  },
});
```

Set `data-bscd-selected` on the select when `applySelectData()` or `autoPopulateSelects()` is used:

```html
<select id="country" data-bscd-type="country" data-bscd-selected="GB"></select>
```

### DOM display conversion

```js
const countryElement = document.querySelector('[data-bscd-display-country]');
bsData.displayElement(countryElement);

const displayElements = bsData.displayElements(document);
console.log(displayElements.length);

const displayModule = require('@trilbdev/boostrap-select-country-data/display');

displayModule.displayElement(
  document.querySelector('[data-bscd-display-currency]')
);

displayModule.displayElements(document);
```

Example elements:

```html
<p data-bscd-display-country="flag,name">GB</p>
<p data-bscd-display-currency="symbol,name">GBP</p>
<p data-bscd-display-language="name,flag">en_GB</p>
```

### Re-rendering after code changes

```js
const countryElement = document.querySelector('#saved-country');
countryElement.textContent = 'US';
countryElement.dataset.bscdDisplayed = '';
bsData.displayElement(countryElement);

const selectElement = document.querySelector('#saved-country-select');
selectElement.dataset.bscdSelected = 'DE';
bsData.applySelectData(selectElement, {
  type: 'country',
  flags: true,
  group: true,
});
```

## JavaScript filtering

```js
const europeOnly = bsData.countries({
  include: {
    region: ['Europe'],
  },
  groupByRegion: true,
});

const englishAndFrench = bsData.countryLanguages({
  include: {
    language: ['English', 'French'],
  },
  groupByRegion: true,
});

const ukCountiesWithoutLondon = bsData.ukCounties({
  groupByRegion: true,
  exclude: {
    counties: ['Greater London'],
  },
});
```

You can also combine filters by field:

```js
const usAndCanada = bsData.countries({
  include: {
    countries: ['United States', 'Canada'],
  },
});

const nonEuropeanCountries = bsData.countries({
  exclude: {
    region: ['Europe'],
  },
});
```

### Supported filter keys

The JavaScript API accepts include/exclude groups containing these keys:

- `countries` / `country`
- `regions` / `region`
- `languages` / `language`
- `timezones` / `timezone`
- `counties` / `county`
- `states` / `state`
- `alpha2`
- `phoneCodes` / `phoneCode`
- `currencies` / `currency`
- `currencyGroups` / `currencyGroup`
- `alpha2`

Currency group values can be union names or ISO currency codes:

```js
const eurozone = bsData.currencies({
  include: {
    currencyGroups: ['Eurozone', 'EUR'],
  },
});

const outsideUsd = bsData.currencies({
  exclude: {
    currencyGroups: ['USD'],
  },
});
```

Filters can be combined:

```js
const filteredCountries = bsData.countries({
  include: {
    region: ['Europe'],
  },
  exclude: {
    countries: ['United Kingdom', 'Ireland'],
  },
  groupByRegion: true,
  includeFlags: true,
});

const northAmericanCountries = bsData.countries({
  include: {
    region: ['North America'],
  },
  exclude: {
    countryCodes: ['CA', 'MX'],
  },
});

const europeanPhoneCodes = bsData.countries({
  includeCallingCode: true,
  includeFlags: true,
  include: {
    region: ['Europe'],
  },
  exclude: {
    phoneCodes: ['+44'],
  },
});

const eurozoneAndBritishCurrencies = bsData.currencies({
  include: {
    currencyGroups: ['Eurozone', 'GBP'],
  },
  showCurrencyCodeWithSymbol: true,
});

const selectedCurrencies = bsData.currencies({
  include: {
    currencies: ['GBP', 'EUR', 'USD'],
  },
  exclude: {
    currencyGroups: ['USD'],
  },
  showCurrencyCodeWithSymbol: true,
});
```

## Option fields

Country options expose fields such as `value`, `label`, `text`, `region`, `flag`, `alpha2`, `language`, `callingCode`, `currency`, `currencyName`, `currencyCode`, and `currencySymbol`.

Language options expose `languageName`, `languageCode`, `country`, `countryCode`, `region`, and the same currency fields.

Currency options expose `value`, `label`, `text`, `currency`, `currencyName`, `currencyCode`, `currencySymbol`, `currencyUnion`, `currencyGroups`, `currencyCountryCodes`, `flag`, `flagAlias`, `flagAliases`, and `currencyFormat`.

### Reading option fields

```js
const country = bsData.countries({
  includeFlags: true,
}).find((item) => item.value === 'GB');

console.log(country.name); // Country name is also available in label/text.
console.log(country.value); // "GB"
console.log(country.flag); // "gb"
console.log(country.currencyName); // "British Pound"
console.log(country.currencyCode); // "GBP"
console.log(country.currencySymbol); // "£"

const currency = bsData.currencies({
  showCurrencyFlagCodeWithSymbol: true,
}).find((item) => item.value === 'GBP');

console.log(currency.label); // "GBP £"
console.log(currency.flag); // "gb"
console.log(currency.currencyCountryCodes); // ["GB"]
console.log(currency.currencyUnion); // null

const language = bsData.countryLanguages().find(
  (item) => item.value === 'en_GB'
);

console.log(language.languageName); // "English (UK)"
console.log(language.countryName); // undefined when the dataset field uses "country"
console.log(language.country); // "United Kingdom"
console.log(language.countryCode); // "GB"
```

## Display from Saved

Display tags convert a saved code in the element text into readable data. The element keeps the original code until the page initializes, then replaces its contents with the requested fields.

```html
<p data-bscd-display-country="flag,name">GB</p>
<!-- <span class="fi fi-gb"></span> United Kingdom -->

<p data-bscd-display-currency="symbol,name">GBP</p>
<!-- £ British Pound -->

<p data-bscd-display-currency="name,symbol">GBP</p>
<!-- British Pound £ -->

<p data-bscd-display-currency="symbol">GBP</p>
<!-- £ -->

<p data-bscd-display-language="flag,name">en_GB</p>
<!-- <span class="fi fi-gb"></span> English (UK) -->
```

### Supported display types

- `data-bscd-display-country`: `name`, `code`, `alpha2`, `callingCode`, `region`, `currency`, `currencyName`, `currencyCode`, `currencySymbol`, `flag`

- `data-bscd-display-country-phone`: country fields plus phone-code values

- `data-bscd-display-currency`: `name`, `code`, `symbol`, `union`, `flag`, `countryCode`

- `data-bscd-display-language`: `name`, `code`, `countryName`, `countryCode`, `alpha2`, `flag`

- `data-bscd-display-timezone` or `data-bscd-display-timezones`: `name`, `iana`, `code`, `offset`, `standardOffset`, `dstOffset`

- `data-bscd-display-us-state` or `data-bscd-display-us-states`: `name`, `code`

- `data-bscd-display-uk-county` or `data-bscd-display-uk-counties`: `name`, `code`, `region`, `subRegion`

Fields use comma or semicolon separators. Flags render as `fi fi-*` spans. Other fields are separated by spaces in the order provided.

### JavaScript examples

```js
const bsData = require('@trilbdev/boostrap-select-country-data');

bsData.displayElement(document.querySelector('[data-bscd-display-country]'));
bsData.displayElements(document);

const display = require('@trilbdev/boostrap-select-country-data/display');
display.displayElement(document.querySelector('[data-bscd-display-currency]'));
display.displayElements(document);
```

## SCSS usage

If you are compiling styles in your own project, you can import the package SCSS directly instead of loading the generated CSS bundle:

```scss
@use "@trilbdev/boostrap-select-country-data/src/scss/bs-country-data";
```

If your bundler resolves node_modules paths differently, you can also do this:

```scss
@use "node_modules/@trilbdev/boostrap-select-country-data/src/scss/bs-country-data";
```

You can override the default Sass variables when needed:

```scss
@use "@trilbdev/boostrap-select-country-data/src/scss/bs-country-data" with (
  // Override path to flags directory
  $flag-icons-path: "./src/dist/images/flags",

  // Include only specific country flags
  $flag-icons-included-countries: ("gr", "de", "gb")
);
```

Full variable list:

```scss
$flag-icons-path: "../images/flags" !default;
$flag-icons-rect-path: "/4x3" !default;
$flag-icons-square-path: "/1x1" !default;
$flag-icons-use-square: false !default;
$flag-icons-included-countries: ("gr", "de", "gb") !default;
```

## Build output

The package builds a self-contained browser bundle and CSS output into the `dist/` directory:

- `dist/js/bs-country-data.js`
- `dist/js/bs-country-data.min.js`
- `dist/css/bs-country-data.css`
- `dist/css/bs-country-data.min.css`
- `dist/images/flags/`

The generated JS bundle embeds the country data payload so it does not require a separate JSON fetch at runtime.

## Credits

This project uses flag assets from [lipis/flag-icons](https://github.com/lipis/flag-icons), which provides the SVG flag set and CSS helpers used by this package.

## Notes

- This package is designed to work with Bootstrap 5 and the Bootstrap Select plugin.
- Flag rendering uses the `flag-icons` package and the `fi` CSS classes.
- If you need the grouped data flattened for custom rendering, use `flattenGroupedOptions()`.
