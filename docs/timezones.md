# Time Zones

Use `data-bscd-type="timezones"` to populate IANA time zone options.

## Browser usage

```html
<select class="select-picker"
  data-live-search="true"
  data-bscd-type="timezones"
  data-bscd-group="true"
>
  <option value="">Select a time zone</option>
</select>
```

## JavaScript usage

```js
const bsData = require('@trilbdev/boostrap-select-country-data');

const timezones = bsData.timezones({ groupByContinent: true });
const london = bsData.timezones().find((item) => item.value === 'Europe/London');
```

## Nested display fields

```js
const timezone = bsData.timezones({
  showTimezone: {
    Name: true,
    Continent: true,
    Offset: true,
  },
}).find((item) => item.value === 'Europe/London');
```

Available fields: `Name`, `Code`, `Continent`, `Offset`, and `DstOffset`.

## Browser options

| Data tag | Values | Default | Description |
| --- | --- | --- | --- |
| `data-bscd-type` | `timezones` | Required | Generates IANA time zone options. |
| `data-bscd-group` | `true`, `false` | `false` | Groups time zones by continent. |
| `data-bscd-selected` | IANA names | None | Applies preset time zone selections. |
| `data-bscd-show-timezone` | JSON object | None | Controls and orders nested fields. |
| `data-bscd-include-*` | Lists | None | Includes matching time zones. |
| `data-bscd-exclude-*` | Lists | None | Excludes matching time zones. |

Browser JSON form:

```html
<select class="select-picker"
  data-bscd-type="timezones"
  data-bscd-show-timezone='{"Name":true,"Continent":true,"Offset":true}'
></select>
```

## JavaScript options

| Option | Type | Description |
| --- | --- | --- |
| `groupByContinent` | boolean | Groups results by continent. |
| `showTimezone` | object | Controls `Name`, `Code`, `Continent`, `Offset`, and `DstOffset`. |
| `include` | object | Includes matching time zones. |
| `exclude` | object | Excludes matching time zones. |

## Returned fields

Time zone options include `value`, `label`, `text`, `continent`, `iana`, `standardOffset`, `dstOffset`, and `dstObserved`.

## Filtering

```js
bsData.timezones({
  include: { timezones: ['Europe/London', 'Europe/Paris'] },
  exclude: { continents: ['Asia'] },
});
```
