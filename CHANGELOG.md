# Changelog

## 1.1.1

### Added
- Split the documentation into focused pages for installation, countries, country phone codes, currencies, languages, time zones, US states, UK counties, display tags, and the build/package pipeline.
- Added complete browser data-tag and JavaScript implementation examples to each dataset documentation page.
- Added package build and publishing documentation covering CJS, ESM, browser bundles, declarations, CSS, Sass, display subpaths, and npm release validation.
- Added currency data to country and language option objects through `currency`, `currencyName`, `currencyCode`, and `currencySymbol` fields.
- Added a new `currency` data type that provides one option for each unique ISO currency code.
- Added currency display modes for symbols, ISO codes, names, representative flags, and combinations of those fields.
- Added grouped-currency support for unions and ISO currency codes, including Eurozone, West African, Central African, and Eastern Caribbean currency groups.
- Added nested `showCountry`, `showPhoneCode`, `showLanguage`, `showCurrency`, `showTimezone`, `showState`, and `showCounty` display configurations.
- Added ordered nested field rendering so object or JSON key order determines the generated option label order.
- Added `data-bscd-display-*` tags for rendering saved country, currency, language, timezone, state, county, and phone-code values inside text elements.
- Added `displayElement()` and `displayElements()` browser APIs plus a dedicated `@trilbdev/boostrap-select-country-data/display` export.
- Added browser-side include and exclude filtering through `data-bscd-include-*`, `data-bscd-exclude-*`, `data-bscd-include`, and `data-bscd-exclude` attributes.
- Added browser filtering for currency unions and ISO currency codes.
- Added `languages` as an intuitive alias for `countryLanguages()`.
- Added country-name search tokens for phone-code options.
- Added live JavaScript example cards for country, currency, language, phone-code, timezone, state, county, filtering, and display output in the demo.

### Changed
- Reworked the build pipeline to clean `dist/` before each build and generate browser, CJS, ESM, CSS, declaration, display, and flag assets from `src/`.
- Added explicit package entry points for CommonJS, ESM, browser, CSS, Sass, display helpers, and display minified helpers.
- Added minified `display.js` and `display.cjs` outputs while keeping the display declarations in `dist/js/`.
- Updated package exports and publish metadata so runtime consumers use generated `dist/` artifacts without requiring `src/` files.
- Currency flag rendering now uses representative currency-level flags: EUR uses `eu`, USD uses `us`, and GBP uses `gb` with `uk` as an alias.
- Currency and other nested display options preserve the requested field order rather than using a fixed field order.
- README documentation now includes browser data-tag examples and JavaScript/CommonJS examples for every supported dataset and display mode.
- Demo cards now include currency formats, currency groups, nested display configurations, and filtering examples.

### Compatibility
- Existing flat currency display options and `countryLanguages()` remain supported alongside the new nested display API.

### Validation
- Verified CJS, ESM, display subpath, and display-minified subpath exports.
- Verified npm publish contents and confirmed source JavaScript/JSON runtime files are not needed by published consumers.
- Verified package tests with `npm test`.
- Rebuilt browser JavaScript and CSS bundles with `npm run build`.
- Verified nested display output and browser markup for countries, currencies, languages, phone codes, timezones, states, and counties.

## 1.0.5

### Added
- Support for setting selected values via the `data-bscd-selected` attribute for both single and multi-select inputs.
- Improved selectpicker initialization so preset values are applied after the plugin is initialized.
- Updated the demo page to showcase the default selected-value behavior.

### Fixed
- Corrected package metadata and publish script consistency for the npm release workflow.
- Included the MIT license file in the published npm package contents.
- Added missing project licensing files for a complete package release.

## 1.0.4

### Changed
- Refined the country selection UI and improved bootstrap-select integration.
- Updated the demo behavior and selection logic for more consistent picker interactions.

## 1.0.3

### Changed
- Cleaned up the npm publishing configuration and aligned the package metadata for release consistency.
- Simplified workflow and publish script configuration for easier package release management.

## 1.0.2

### Changed
- Consolidated the project to the `src/` + `build/` + `dist/` structure and updated the packaging metadata to match.
- Removed the legacy runtime JSON fallback so the generated browser bundle is fully self-contained.
- Embedded the JSON dataset directly into the distributed bundle for simpler browser usage.
- Updated the demo build flow and refreshed generated assets in `dist/` and `docs/demo/assets`.
- Reworked the README and Copilot instructions to reflect the current architecture and build behavior.
- Added credit to the upstream `lipis/flag-icons` project for the flag assets.

### Validation
- Verified with `npm run build`.
- Confirmed the built bundle remains self-contained without copying source JSON files into `dist`.
