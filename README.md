# Quasar Barcode Generator by KDJ

A barcode generator built with the Quasar Framework (v1) and the [vue-barcode](https://github.com/lindell/vue-barcode) plugin.

**Live demo:** [https://kdjayakody.github.io/quasar-barcode-generator/](https://kdjayakody.github.io/quasar-barcode-generator/)

When I was developing an asset management using Quasar Framework, I got a requirment from my client to generate Barcodes. However, when I was searching on google for quasar Barcode Readers, Generator and more, I could only found out a reader which was developer by Mr. Patrick. Finally, I tried to make it using vue-barcode plugin and It was not hard as I thought. With the ease of Quasar Framework, nothing will be impossible anymore.

Tutorial: [How to generate barcode using Quasar](https://kdjguru.com/how-to-generate-barcode-using-quasar/)

## Features

- Type an item code and see the barcode rendered live on a canvas.
- Barcode settings panel:
  - Line colour and background colour, with colour pickers
  - Font size
  - Bar width
  - Height
  - Margin
- **Download Now** button to save the barcode as a PNG image. If the button does not work, right-click the barcode and save the image.

## Tech stack

- Vue 2 + Quasar Framework v1 (`@quasar/app` v2)
- `vue-barcode`
- Vuex, Axios, Vue I18n

## Prerequisites

- **Node.js 22 LTS** (Node 18+ is supported; this repo pins 22 in `.nvmrc` and GitHub Actions)
- **Yarn 1.x** (Classic)

Quasar v1 uses Webpack 4. The `yarn dev` and `yarn build` scripts enable `--openssl-legacy-provider` automatically on Node 17+.

## Getting started

### Install the dependencies

```bash
yarn
```

### Start the app in development mode (hot-code reloading, error reporting, etc.)

```bash
yarn dev
```

The development server opens at [http://localhost:8080](http://localhost:8080).

### Build the app for production

```bash
yarn build
```

The production SPA is written to `dist/spa`.

To preview the production build locally with the same `/quasar-barcode-generator/` public path used on GitHub Pages:

```bash
mkdir -p /tmp/gh-pages-preview
ln -sfn "$(pwd)/dist/spa" /tmp/gh-pages-preview/quasar-barcode-generator
npx --yes serve /tmp/gh-pages-preview
```

Then open `http://localhost:3000/quasar-barcode-generator/`.

## GitHub Pages

Pushes to `main` build the SPA and deploy `dist/spa` with GitHub Actions (`.github/workflows/deploy-pages.yml`).

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** if it is not already enabled. The workflow also requests Pages enablement on deploy.

The production build uses hash router mode and `publicPath: '/quasar-barcode-generator/'` so assets load correctly on project Pages.

## License

This project is licensed under the [MIT License](LICENSE).
