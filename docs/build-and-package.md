# Build and Package

## Source and generated files

- `src/js/` contains JavaScript source and declarations.
- `src/json/` contains canonical datasets.
- `src/scss/` contains Sass sources.
- `build/` contains build automation.
- `dist/` contains generated package assets.
- `docs/` contains documentation and demo files.

## Build

```bash
npm run clean
npm run build
```

## Generated JavaScript

- `dist/js/bs-country-data.js`
- `dist/js/bs-country-data.min.js`
- `dist/js/bs-country-data.cjs`
- `dist/js/bs-country-data.esm.mjs`
- `dist/js/display.js`
- `dist/js/display.min.js`
- `dist/js/display.cjs`
- `dist/js/display.min.cjs`
- `dist/js/display.esm.mjs`

## Generated declarations

- `dist/js/index.d.ts`
- `dist/js/display.d.ts`

## Validation

```bash
npm test
npm run build
npm pack --dry-run
```

## Release sequence

1. Update the package version.
2. Update `CHANGELOG.md`.
3. Run tests.
4. Run the build.
5. Inspect npm package contents.
6. Commit and create a semantic tag.
7. Push the branch and tag.
8. Create the GitHub release.
9. Publish the npm package.
