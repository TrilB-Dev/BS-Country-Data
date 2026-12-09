# US States

Use `data-bscd-type="us-states"` to populate US state options.

## Browser usage

```html
<select class="select-picker"
  data-live-search="true"
  data-bscd-type="us-states"
  data-bscd-selected="California"
>
  <option value="">Select a state</option>
</select>
```

## JavaScript usage

```js
const bsData = require('@trilbdev/boostrap-select-country-data');

const states = bsData.usStates();
const california = states.find((item) => item.value === 'California');
```

## Nested display fields

```js
const state = bsData.usStates({
  showState: {
    Name: true,
    Code: false,
  },
}).find((item) => item.value === 'California');
```

Available fields: `Name` and `Code`.

## Browser options

| Data tag | Values | Default | Description |
| --- | --- | --- | --- |
| `data-bscd-type` | `us-states` | Required | Generates US state options. |
| `data-bscd-selected` | State names | None | Applies preset state selections. |
| `data-bscd-show-state` | JSON object | None | Controls nested fields and order. |
| `data-bscd-include-*` | Lists | None | Includes matching states. |
| `data-bscd-exclude-*` | Lists | None | Excludes matching states. |

Browser JSON form:

```html
<select class="select-picker"
  data-bscd-type="us-states"
  data-bscd-show-state='{"Name":true,"Code":false}'
></select>
```

## JavaScript options

| Option | Type | Description |
| --- | --- | --- |
| `groupByRegion` | boolean | Adds a `US States` grouped option set. |
| `showState` | object | Controls `Name` and `Code`. |
| `include` | object | Includes matching states. |
| `exclude` | object | Excludes matching states. |

## Returned fields

US state options use `value`, `label`, and `text`; both `name` and `code` resolve to the state name for nested display fields.

## Filtering

```js
bsData.usStates({
  include: { states: ['California', 'Texas', 'Florida'] },
  exclude: { states: ['Alaska'] },
});
```
