# Zozo Flowers — Independent Website Demonstration Concept

This repository is an independent website demonstration concept prepared by Albert Funwi's website development agency for demonstration purposes only. It is **not** an existing, official, or approved website for Zozo Flowers.

The static site is configured for GitHub Pages at:

`https://chungongf.github.io/zozo-flowers-demo/`

## Local development

```bash
npm ci
npm run dev
```

Because `basePath` is `/zozo-flowers-demo`, the local dev URL is:

`http://localhost:3000/zozo-flowers-demo/`

## Static export

```bash
npm run build
```

The export is written to `out/`. GitHub Pages deployment is defined in `.github/workflows/deploy-pages.yml`.

## Notes

- Sample prices and sample studio hours are placeholders to be confirmed by the owner.
- Floral photography is royalty-free demonstration imagery stored locally in `public/images/`.
- Inquiry forms are simulated in the browser and do not send data to Zozo Flowers.
