# Country Phone Codes

Use `data-bscd-type="country-phone"` to populate calling-code options.

## Browser usage

```html
<select class="select-picker"
  data-live-search="true"
  data-bscd-type="country-phone"
  data-bscd-group="true"
  data-bscd-flags="true"
>
  <option value="">Select a phone code</option>
</select>
```

Country names are included as live-search tokens, so searching for `United Kingdom` finds `+44`.

## Browser options

| Data tag | Values | Default | Description |
| --- | --- | --- | --- |
| `data-bscd-type` | `country-phone` | Required | Generates calling-code options. |
| `data-bscd-group` | `true`, `false` | `false` | Groups phone codes by country region. |
| `data-bscd-flags` | `true`, `false` | `false` | Adds country flag markup. |
| `data-bscd-selected` | Calling codes | None | Applies preset phone selections. |
| `data-bscd-show-phone-code` | JSON object or fields | None | Controls and orders nested fields. |
| `data-bscd-include-*` | Lists | None | Includes matching phone-code records. |
| `data-bscd-exclude-*` | Lists | None | Excludes matching phone-code records. |

## JavaScript usage

```js
const bsData = require('@trilbdev/boostrap-select-country-data');

const phoneCodes = bsData.countries({
  includeCallingCode: true,
  includeFlags: true,
});

const unitedKingdom = phoneCodes.find((item) => item.value === '+44');
```

## Nested display fields

```js
const phoneCode = bsData.countries({
  includeCallingCode: true,
  showPhoneCode: {
    Flag: true,
    Code: true,
    Name: true,
  },
}).find((item) => item.value === '+44');
```

Available fields: `Flag`, `Code`, `Name`, `CountryCode`, and `Region`. Object key order determines output order.

## JavaScript options

| Option | Type | Description |
| --- | --- | --- |
| `includeCallingCode` | boolean | Uses the calling code as the option value and text. |
| `includeFlags` | boolean | Adds flag metadata and flag URLs. |
| `showPhoneCode` | object | Controls and orders phone-code fields. |
| `groupByRegion` | boolean | Groups phone codes by country region. |
| `include` | object | Includes matching country records. |
| `exclude` | object | Excludes matching country records. |

Browser JSON form:

```html
<select class="select-picker"
  data-bscd-type="country-phone"
  data-bscd-show-phone-code='{"Name":true,"Code":true,"Flag":true}'
></select>
```

## Returned fields

Phone-code options include `value`, `label`, `text`, `region`, `country`, `countryName`, `countryCode`, `flag`, `callingCode`, `currencyCode`, `currencyName`, and `currencySymbol`.
