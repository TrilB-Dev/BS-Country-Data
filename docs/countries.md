# Countries

Use `data-bscd-type="country"` or `bsData.countries()` to generate country options.

## Browser usage

### Single select

```html
<select class="select-picker"
  data-live-search="true"
  data-bscd-type="country"
  data-bscd-group="true"
  data-bscd-flags="true"
  data-bscd-selected="GB"
>
  <option value="">Select a country</option>
</select>
```

### Multi-select

```html
<select class="select-picker"
  multiple
  data-live-search="true"
  data-actions-box="true"
  data-bscd-type="country"
  data-bscd-flags="true"
  data-bscd-selected="US,GB,CA"
>
  <option value="">Select countries</option>
</select>
```

## Browser options

| Data tag | Values | Default | Description |
| --- | --- | --- | --- |
| `data-bscd-type` | `country` | Required | Generates country options. |
| `data-bscd-group` | `true`, `false` | `false` | Groups countries by region. |
| `data-bscd-flags` | `true`, `false` | `false` | Adds flag markup to matching options. |
| `data-bscd-selected` | Country alpha-2 codes | None | Applies preset selections. |
| `data-bscd-show-country` | JSON object or comma-separated fields | None | Controls nested option fields and order. |
| `data-bscd-include-*` | Lists | None | Includes matching country records. |
| `data-bscd-exclude-*` | Lists | None | Excludes matching country records. |

## JavaScript usage

```js
const bsData = require('@trilbdev/boostrap-select-country-data');

const countries = bsData.countries();
const groupedCountries = bsData.countries({
  groupByRegion: true,
  includeFlags: true,
});

const unitedKingdom = countries.find((item) => item.value === 'GB');
```

## JavaScript options

| Option | Type | Description |
| --- | --- | --- |
| `groupByRegion` | boolean | Groups results by region. |
| `includeFlags` | boolean | Adds flag metadata and flag URLs. |
| `includeCallingCode` | boolean | Converts the country dataset to phone-code values. |
| `includeLanguage` | boolean | Preserves language metadata on options. |
| `includeAlpha2` | boolean | Preserves alpha-2 metadata. |
| `showCountry` | object | Controls and orders rendered country fields. |
| `include` | object | Includes records by supported filter keys. |
| `exclude` | object | Excludes records by supported filter keys. |

## Nested display configuration

```js
const nameFirst = bsData.countries({
  showCountry: {
    Name: true,
    Code: false,
    Flag: true,
  },
}).find((item) => item.value === 'GB');

const flagFirst = bsData.countries({
  showCountry: {
    Flag: true,
    Name: true,
    Code: false,
  },
}).find((item) => item.value === 'GB');
```

Available fields:

- `Name`: country name
- `Code`: alpha-2 country code
- `Region`: country region
- `Flag`: representative country flag

Object key order determines label order. Flags are rich markup in `label` and excluded from plain `text`.

Browser JSON form:

```html
<select class="select-picker"
  data-bscd-type="country"
  data-bscd-show-country='{"Name":true,"Region":true,"Flag":true}'
></select>
```

## Filtering

```html
<select class="select-picker"
  data-bscd-type="country"
  data-bscd-include-region="Europe"
  data-bscd-exclude-countries="United Kingdom"
></select>
```

```js
bsData.countries({
  include: { region: ['Europe'] },
  exclude: { countries: ['United Kingdom'] },
  includeFlags: true,
});
```

Supported keys include `countries`, `country`, `names`, `name`, `regions`, `region`, `alpha2`, `phoneCodes`, and `language` where applicable.

## Returned fields

Country options include `value`, `label`, `text`, `region`, `country`, `countryName`, `flag`, `flagUrl`, `alpha2`, `language`, `callingCode`, `currency`, `currencyName`, `currencyCode`, and `currencySymbol`.
