# Country Card

![Angular](https://img.shields.io/badge/Angular-23446c?style=flat-square) ![Material](https://img.shields.io/badge/Material-08776e?style=flat-square) ![Bun](https://img.shields.io/badge/Bun-75409a?style=flat-square)

Browse countries by region, narrow the list by name and open a card for population, capital and border details.

![Country Card preview](preview.png)

## Quick start

```sh
bun install --frozen-lockfile
bun run start
```

Open [localhost:4200](http://localhost:4200). Names and regions come from the [local dataset](src/app/utils/country.data.ts). Flag images need an internet connection.

Run `bun run build` to generate the browser and server bundles.

The build prerenders the directory. Serve the SSR bundle with `bun run serve:ssr:CountryCard` for direct access to country detail URLs, including three-letter country codes.
