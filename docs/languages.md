# Languages

Use `data-bscd-type="language"` or `bsData.languages()` to generate language options.

## Browser usage

```html
<select class="select-picker"
  data-live-search="true"
  data-bscd-type="language"
  data-bscd-group="true"
  data-bscd-flags="true"
  data-bscd-selected="en_GB"
>
  <option value="">Select a language</option>
</select>
```

## Browser options

| Data tag | Values | Default | Description |
| --- | --- | --- | --- |
| `data-bscd-type` | `language` | Required | Generates language options. |
| `data-bscd-group` | `true`, `false` | `false` | Groups languages by country region. |
| `data-bscd-flags` | `true`, `false` | `false` | Adds representative country flags. |
| `data-bscd-selected` | Language codes | None | Applies preset language selections. |
| `data-bscd-show-language` | JSON object | None | Controls and orders nested fields. |
| `data-bscd-include-*` | Lists | None | Includes matching language records. |
| `data-bscd-exclude-*` | Lists | None | Excludes matching language records. |

## JavaScript usage

```js
const bsData = require('@trilbdev/boostrap-select-country-data');

const languages = bsData.languages();
const groupedLanguages = bsData.languages({
  groupByRegion: true,
  includeFlags: true,
});

const britishEnglish = languages.find((item) => item.value === 'en_GB');

// Backward-compatible alias
const countryLanguages = bsData.countryLanguages();
```

## JavaScript options

| Option | Type | Description |
| --- | --- | --- |
| `groupByRegion` | boolean | Groups options by country region. |
| `includeFlags` | boolean | Adds country flag metadata. |
| `showLanguage` | object | Controls `Flag`, `Name`, and `Code` fields and order. |
| `include` | object | Includes matching language records. |
| `exclude` | object | Excludes matching language records. |

## Nested display fields

```js
const language = bsData.languages({
  showLanguage: {
    Flag: true,
    Name: true,
    Code: false,
  },
}).find((item) => item.value === 'en_GB');
```

Browser JSON form:

```html
<select class="select-picker"
  data-bscd-type="language"
  data-bscd-show-language='{"Flag":true,"Name":true,"Code":false}'
></select>
```

Available fields: `Flag`, `Name`, and `Code`. Object key order determines output order.

## Returned fields

Language options include `value`, `label`, `text`, `region`, `flag`, `country`, `countryCode`, `language`, `languageCode`, `languageName`, and currency fields.

## Filtering

```js
bsData.languages({
  include: { language: ['English', 'French'] },
  exclude: { languageCodes: ['de_DE'] },
});
```
