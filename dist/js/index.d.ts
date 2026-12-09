export type SelectOption = {
  value: string;
  label: string;
  text: string;
  [key: string]: unknown;
};

export type Currency = {
  name: string;
  code: string;
  symbol: string;
  union?: string | null;
};

export type Country = {
  name: string;
  codes: {
    'alpha-2': string;
    language?: string;
    calling?: string;
  };
  flag?: string;
  region?: string;
  currency?: Currency;
};

export type TimezoneEntry = {
  iana: string;
  standard_offset: string | null;
  dst_offset: string | null;
  dst_observed: boolean;
};

export type GroupedOptions<T> = Record<string, T[]>;

export type ShowCountry = {
  Flag?: boolean;
  Name?: boolean;
  Region?: boolean;
  Code?: boolean;
  flag?: boolean;
  name?: boolean;
  region?: boolean;
  code?: boolean;
};

export type ShowLanguage = {
  Flag?: boolean;
  Name?: boolean;
  Code?: boolean;
  flag?: boolean;
  name?: boolean;
  code?: boolean;
};

export type ShowPhoneCode = {
  Flag?: boolean;
  Code?: boolean;
  Name?: boolean;
  CountryCode?: boolean;
  Region?: boolean;
  flag?: boolean;
  code?: boolean;
  name?: boolean;
  countrycode?: boolean;
  region?: boolean;
};

export type ShowTimezone = {
  Name?: boolean;
  Code?: boolean;
  Continent?: boolean;
  Offset?: boolean;
  DstOffset?: boolean;
  name?: boolean;
  code?: boolean;
  continent?: boolean;
  offset?: boolean;
  dstoffset?: boolean;
};

export type ShowState = {
  Name?: boolean;
  Code?: boolean;
  name?: boolean;
  code?: boolean;
};

export type ShowCounty = {
  Name?: boolean;
  Code?: boolean;
  Region?: boolean;
  SubRegion?: boolean;
  name?: boolean;
  code?: boolean;
  region?: boolean;
  subregion?: boolean;
};

export type ShowCurrency = {
  Flag?: boolean;
  Name?: boolean;
  Code?: boolean;
  Symbol?: boolean;
  flag?: boolean;
  name?: boolean;
  code?: boolean;
  symbol?: boolean;
};

export function countries(options?: {
  groupByRegion?: boolean;
  includeFlags?: boolean;
  includeCallingCode?: boolean;
  showPhoneCode?: ShowPhoneCode;
  includeLanguage?: boolean;
  includeAlpha2?: boolean;
  showCountry?: ShowCountry;
}): SelectOption[] | GroupedOptions<SelectOption>;

export function currencies(options?: {
  showCurrencySymbols?: boolean;
  symbolsOnly?: boolean;
  includeCurrencySymbols?: boolean;
  currencyCountryCodes?: string[];
  currencyFlag?: string;
  currencyFlagAlias?: string;
  currencyFlagAliases?: string[];
  showCurrencyCodeWithSymbol?: boolean;
  codeWithSymbol?: boolean;
  showCurrencyFlagWithSymbol?: boolean;
  flagWithSymbol?: boolean;
  showCurrencyFlagCodeWithSymbol?: boolean;
  flagCodeWithSymbol?: boolean;
  currencyCountryCodes?: string[];
  currencyFlag?: string;
  currencyFlagAlias?: string;
  currencyFlagAliases?: string[];
  currencyFormat?: 'symbol' | 'flag-symbol' | 'flag-code-symbol' | 'code-symbol' | 'name-code';
  include?: object;
  exclude?: object;
  currencyUnion?: string | null;
  currencyGroups?: string[];
  showCurrency?: ShowCurrency;
}): SelectOption[];

export function languages(options?: {
  groupByRegion?: boolean;
  includeFlags?: boolean;
  showLanguage?: ShowLanguage;
}): SelectOption[] | GroupedOptions<SelectOption>;

export function countryLanguages(options?: {
  groupByRegion?: boolean;
  includeFlags?: boolean;
  showLanguage?: ShowLanguage;
}): SelectOption[] | GroupedOptions<SelectOption>;

export function timezones(options?: {
  groupByContinent?: boolean;
  showTimezone?: ShowTimezone;
}): SelectOption[] | GroupedOptions<SelectOption>;

export function usStates(options?: {
  groupByRegion?: boolean;
  showState?: ShowState;
}): SelectOption[] | GroupedOptions<SelectOption>;

export function ukCounties(options?: {
  groupByRegion?: boolean;
  showCounty?: ShowCounty;
}): SelectOption[] | GroupedOptions<SelectOption>;

export function getFlagUrl(flag: string): string | null;

export function displayElement(element: HTMLElement): HTMLElement;

export function displayElements(root?: ParentNode): HTMLElement[];

export const display: typeof displayElement;

export const data: {
  countries: Country[];
  timezones: Record<string, TimezoneEntry[]>;
  usStates: string[];
  ukCounties: Record<string, string[] | Record<string, string[]>>;
};
