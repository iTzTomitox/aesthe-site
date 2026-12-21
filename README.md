# AESTHÉ — Plastic Surgery Clinic website

Static website built from the Figma file **AESTHE Page** (desktop 1920px + mobile 390px).

**Live site:** https://itztomitox.github.io/aesthe-site/

## Pages
- `index.html` — Home
- `about.html` — About Us
- `services.html` — Our Services
- `contact.html` — Contact Us
- `liposuction.html`, `rhinoplasty.html`, `otoplasty.html`, `mammoplasty.html`, `meloplasty.html` — service pages

## Structure
- `css/styles.css` — all styles (design tokens, components, responsive breakpoints)
- `js/main.js` — mobile menu, testimonials slider, demo forms
- `assets/` — images and icons exported from Figma
- `src/` — Node generator: content lives in `src/data.mjs`, shared markup in `src/partials.mjs`

## Build
The HTML files are generated; edit `src/` and run:

```bash
node src/build.mjs
```

No dependencies needed. Open `index.html` in a browser or publish with GitHub Pages (root folder).
