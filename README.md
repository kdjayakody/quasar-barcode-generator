# Quasar Barcode Generator by KDJ

A barcode generator built with the Quasar Framework (v1) and the [vue-barcode](https://github.com/lindell/vue-barcode) plugin.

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

### Template includes

- Sass with indented syntax
- Auto import of in-use Quasar components and directives
- Vuex, Axios, Vue I18n
- Yarn
- PWA support (`src-pwa`)
- Environment variables through `quasar-dotenv` (`.env.example` lists `API_URL` and `PUBLIC_PATH`)

### Future updates

- Barcode to image
- Barcode settings panel and more

## Tech stack

- Vue 2 + Quasar Framework v1 (`@quasar/app` v2)
- `vue-barcode`
- Vuex, Axios, Vue I18n

## Getting started

**Prerequisites:** Node.js, Yarn, and the Quasar CLI for Quasar v1 (`@quasar/cli`).

### Install the dependencies

```bash
yarn
```

### Start the app in development mode (hot-code reloading, error reporting, etc.)

```bash
quasar dev
```

### Build the app for production

```bash
quasar build
```

## License

This project is licensed under the [MIT License](LICENSE).
