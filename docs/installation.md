# Installation

## npm

```bash
npm install @trilbdev/boostrap-select-country-data
```

## Browser usage

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-select@1.13.18/dist/css/bootstrap-select.min.css">
<link rel="stylesheet" href="./dist/css/bs-country-data.min.css">

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap-select@1.13.18/dist/js/bootstrap-select.min.js"></script>
<script src="./dist/js/bs-country-data.min.js"></script>
```

The browser bundle embeds the datasets and does not require runtime JSON fetching.

## Node/CommonJS

```js
const bsData = require('@trilbdev/boostrap-select-country-data');
```

## Display subpath

```js
const display = require('@trilbdev/boostrap-select-country-data/display');
```

## Package entry points

| Entry | Path | Use |
| --- | --- | --- |
| CommonJS | `dist/js/bs-country-data.cjs` | Node and bundlers using `require`. |
| ESM | `dist/js/bs-country-data.esm.mjs` | Bundlers and native ES modules. |
| Browser | `dist/js/bs-country-data.js` | Full browser bundle. |
| Minified browser | `dist/js/bs-country-data.min.js` | CDN and production browser usage. |
| CSS | `dist/css/bs-country-data.css` | Standard package CSS. |
| Minified CSS | `dist/css/bs-country-data.min.css` | Production CSS. |
| Sass | `src/scss/bs-country-data.scss` | Project Sass compilation. |
| Display helper | `dist/js/display.js` | Browser/CommonJS display conversion. |
| Display minified helper | `dist/js/display.min.js` | Minified browser display conversion. |
| Display types | `dist/js/display.d.ts` | Display TypeScript declarations. |
| Main types | `dist/js/index.d.ts` | Main package TypeScript declarations. |

## Package subpaths

```js
const bsData = require('@trilbdev/boostrap-select-country-data');
const display = require('@trilbdev/boostrap-select-country-data/display');
const displayMin = require('@trilbdev/boostrap-select-country-data/display/min');
```

Available subpaths:

- `.` - main package API
- `./display` - display helper
- `./display/min` - minified display helper
- `./css` - standard CSS
- `./css/min` - minified CSS
- `./scss` - source Sass entry

## Browser script paths

```html
<script src="./dist/js/bs-country-data.js"></script>
<script src="./dist/js/bs-country-data.min.js"></script>
<script src="./dist/js/display.js"></script>
<script src="./dist/js/display.min.js"></script>
```
