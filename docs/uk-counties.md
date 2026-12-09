# UK Counties

Use `data-bscd-type="uk-counties"` to populate UK county options.

## Browser usage

```html
<select class="select-picker"
  data-live-search="true"
  data-bscd-type="uk-counties"
  data-bscd-group="true"
  data-bscd-selected="Greater London"
>
  <option value="">Select a county</option>
</select>
```

## JavaScript usage

```js
const bsData = require('@trilbdev/boostrap-select-country-data');

const counties = bsData.ukCounties({ groupByRegion: true });
const london = bsData.ukCounties().find((item) => item.value === 'Greater London');
```

## Nested display fields

```js
const county = bsData.ukCounties({
  showCounty: {
    Name: true,
    Region: true,
  },
}).find((item) => item.value === 'Greater London');
```

Available fields: `Name`, `Code`, `Region`, and `SubRegion`.

## Browser options

| Data tag | Values | Default | Description |
| --- | --- | --- | --- |
| `data-bscd-type` | `uk-counties` | Required | Generates UK county options. |
| `data-bscd-group` | `true`, `false` | `false` | Groups counties by country or England region. |
| `data-bscd-selected` | County names | None | Applies preset county selections. |
| `data-bscd-show-county` | JSON object | None | Controls nested fields and order. |
| `data-bscd-include-*` | Lists | None | Includes matching counties. |
| `data-bscd-exclude-*` | Lists | None | Excludes matching counties. |

Browser JSON form:

```html
<select class="select-picker"
  data-bscd-type="uk-counties"
  data-bscd-show-county='{"Name":true,"Region":true}'
></select>
```

## JavaScript options

| Option | Type | Description |
| --- | --- | --- |
| `groupByRegion` | boolean | Groups counties by country or England region. |
| `showCounty` | object | Controls `Name`, `Code`, `Region`, and `SubRegion`. |
| `include` | object | Includes matching counties. |
| `exclude` | object | Excludes matching counties. |

## Returned fields

UK county options include `value`, `label`, `text`, `region`, and `subRegion` where applicable.

## Filtering

```js
bsData.ukCounties({
  include: { counties: ['Greater London', 'Greater Manchester'] },
  exclude: { counties: ['Greater London'] },
});
```
