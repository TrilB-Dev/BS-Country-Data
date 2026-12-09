# Currency

Use `data-bscd-type="currency"` to populate one option per unique ISO currency code.

## Browser usage

```html
<select class="select-picker" data-bscd-type="currency" data-bscd-selected="GBP"></select>
```

### Display formats

```html
<select 
    class="select-picker" 
    data-bscd-type="currency" 
    data-bscd-currency-symbols="true" 
    data-bscd-selected="GBP">
</select>
<select 
    class="select-picker" 
    data-bscd-type="currency" 
    data-bscd-currency-code-symbol="true" 
    data-bscd-selected="GBP">
</select>
<select 
    class="select-picker" 
    data-bscd-type="currency" 
    data-bscd-currency-format="flag-symbol" 
    data-bscd-selected="GBP">
</select>
<select 
    class="select-picker" 
    data-bscd-type="currency" 
    data-bscd-currency-format="flag-code-symbol" 
    data-bscd-selected="GBP">
</select>
```

## Browser options

| Data tag | Values | Default | Description |
| --- | --- | --- | --- |
| `data-bscd-type` | `currency` | Required | Generates unique currency options. |
| `data-bscd-selected` | ISO currency codes | None | Applies preset currency selections. |
| `data-bscd-currency-symbols` | `true`, `false` | `false` | Displays symbols only. |
| `data-bscd-currency-code-symbol` | `true`, `false` | `false` | Displays `GBP £`. |
| `data-bscd-currency-format` | `symbol`, `code-symbol`, `flag-symbol`, `flag-code-symbol`, `name-code` | `name-code` | Selects the complete currency display format. |
| `data-bscd-currency-flags` | `true`, `false` | `false` | Adds representative currency flags. |
| `data-bscd-include-currency-groups` | Union names or ISO codes | None | Includes matching currency groups. |
| `data-bscd-exclude-currency-groups` | Union names or ISO codes | None | Excludes matching currency groups. |
| `data-bscd-show-currency` | JSON object or fields | None | Controls nested fields and order. |

## JavaScript usage

```js
const bsData = require('@trilbdev/boostrap-select-country-data');

const britishPound = bsData.currencies({
  showCurrency: {
    Flag: true,
    Code: true,
    Symbol: true,
  },
}).find((item) => item.value === 'GBP');
```

Available fields: `Flag`, `Name`, `Code`, and `Symbol`. Object key order determines output order.

## JavaScript options

| Option | Type | Description |
| --- | --- | --- |
| `showCurrency` | object | Controls nested fields and insertion order. |
| `showCurrencySymbols` | boolean | Displays currency symbols only. |
| `showCurrencyCodeWithSymbol` | boolean | Displays ISO code and symbol. |
| `showCurrencyFlagWithSymbol` | boolean | Displays representative flag and symbol. |
| `showCurrencyFlagCodeWithSymbol` | boolean | Displays representative flag, ISO code, and symbol. |
| `currencyFormat` | string | Equivalent named display format. |
| `include` | object | Includes matching currencies or currency groups. |
| `exclude` | object | Excludes matching currencies or currency groups. |

## Returned fields

Currency options include `value`, `label`, `text`, `currency`, `currencyName`, `currencyCode`, `currencySymbol`, `currencyUnion`, `currencyGroups`, `currencyCountryCodes`, `flag`, `flagAlias`, `flagAliases`, and `currencyFormat`.

## Currency groups

```html
<select 
    class="select-picker" 
    data-bscd-type="currency" 
    data-bscd-include-currency-groups="Eurozone">
</select>
<select 
    class="select-picker" 
    data-bscd-type="currency" 
    data-bscd-include-currency-groups="EUR">
</select>
```

```js
bsData.currencies({
  include: { currencyGroups: ['Eurozone', 'EUR'] },
});
```
