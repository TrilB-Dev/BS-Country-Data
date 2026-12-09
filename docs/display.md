# Display Tags

Display tags convert saved codes into readable content.

```html
<p data-bscd-display-country="flag,name">GB</p>
<p data-bscd-display-currency="symbol,name">GBP</p>
<p data-bscd-display-currency="name,symbol">GBP</p>
<p data-bscd-display-currency="symbol">GBP</p>
<p data-bscd-display-language="name,flag">en_GB</p>
```

Fields are processed in the written order.

## Browser options

| Data tag | Value format | Description |
| --- | --- | --- |
| `data-bscd-display-country` | comma/semicolon-separated fields | Converts alpha-2 country codes. |
| `data-bscd-display-country-phone` | comma/semicolon-separated fields | Converts phone-code country values. |
| `data-bscd-display-currency` | comma/semicolon-separated fields | Converts ISO currency codes. |
| `data-bscd-display-language` | comma/semicolon-separated fields | Converts language locale codes. |
| `data-bscd-display-timezone` | comma/semicolon-separated fields | Converts IANA time zone names. |
| `data-bscd-display-us-state` | comma/semicolon-separated fields | Converts US state names. |
| `data-bscd-display-uk-county` | comma/semicolon-separated fields | Converts UK county names. |

## Supported display types

- `data-bscd-display-country`
- `data-bscd-display-country-phone`
- `data-bscd-display-currency`
- `data-bscd-display-language`
- `data-bscd-display-timezone` / `data-bscd-display-timezones`
- `data-bscd-display-us-state` / `data-bscd-display-us-states`
- `data-bscd-display-uk-county` / `data-bscd-display-uk-counties`

## Field breakdown

| Display type | Available fields |
| --- | --- |
| Country | `name`, `code`, `alpha2`, `callingCode`, `region`, `currency`, `currencyName`, `currencyCode`, `currencySymbol`, `flag` |
| Country phone | Country fields plus calling-code values |
| Currency | `name`, `code`, `symbol`, `union`, `flag`, `countryCode` |
| Language | `name`, `code`, `countryName`, `countryCode`, `alpha2`, `flag` |
| Timezone | `name`, `iana`, `code`, `offset`, `standardOffset`, `dstOffset` |
| US state | `name`, `code` |
| UK county | `name`, `code`, `region`, `subRegion` |

## Field order

Fields are appended in attribute order. Flags render at their written position and normal fields are separated by spaces.

```html
<p data-bscd-display-country="name,flag">GB</p>
<p data-bscd-display-country="flag,name">GB</p>
<p data-bscd-display-currency="code,symbol,name">GBP</p>
```

## JavaScript implementation

```js
const bsData = require('@trilbdev/boostrap-select-country-data');

bsData.displayElement(document.querySelector('[data-bscd-display-country]'));
bsData.displayElements(document);

const display = require('@trilbdev/boostrap-select-country-data/display');
display.displayElement(document.querySelector('[data-bscd-display-currency]'));
display.displayElements(document);
```

Flags render as `fi fi-*` spans. Normal fields are separated by spaces.
