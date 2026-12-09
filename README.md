# Bootstrap Select Country Data

Bootstrap Select option data and display helpers for countries, phone codes, languages, time zones, US states, UK counties, and currencies.

## Documentation

- [Installation](docs/installation.md)
- [Countries](docs/countries.md)
- [Country phone codes](docs/country-phone.md)
- [Currency](docs/currency.md)
- [Languages](docs/languages.md)
- [Time zones](docs/timezones.md)
- [US states](docs/us-states.md)
- [UK counties](docs/uk-counties.md)
- [Display](docs/display.md)
- [Build and package](docs/build-and-package.md)

## Quick start

### Browser

```html
<link rel="stylesheet" href="./dist/css/bs-country-data.min.css">
<script src="./dist/js/bs-country-data.min.js"></script>

<select class="select-picker" data-bscd-type="country" data-bscd-selected="GB">
  <option value="">Select a country</option>
</select>
```

### Node/CommonJS

```js
const bsData = require('@trilbdev/boostrap-select-country-data');

const countries = bsData.countries();
const currencies = bsData.currencies();
```

## Demo

Open [docs/demo/index.html](docs/demo/index.html) for interactive examples.

## Credits

Flag assets are provided by [lipis/flag-icons](https://github.com/lipis/flag-icons).
