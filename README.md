# AESTHÉ — Plastic Surgery Clinic website

Static website built from the Figma file **AESTHE Page** (desktop 1920px + mobile 390px).

**Live site:** https://itztomitox.github.io/aesthe-site/

## About the site
AESTHÉ Medical is a (fictional) plastic surgery and aesthetic medicine clinic. The website presents the clinic and helps visitors take the first step toward a procedure:

- **Home** — hero with the clinic's promise ("Excellence in Plastic Surgery"), a short About Us, why choose us, the five procedures, patient testimonials, contact details with map and form, and a newsletter sign-up.
- **About Us** — the clinic's story since 2008, key figures, mission, vision and values, and the team of specialists.
- **Our Services** — overview of every procedure with duration, recovery and anesthesia, how the process works in four steps, and FAQs.
- **Service pages** — one page each for liposuction, rhinoplasty, otoplasty, mammoplasty and meloplasty (facelift): what it is, key facts, benefits, ideal candidate, the patient journey, recovery timeline and FAQs.
- **Contact Us** — email, address, phone, opening hours, map and a consultation request form.

The visual style uses warm brown and cream tones, Lora and Montserrat typography and custom illustrations, with a layout that adapts from desktop to mobile.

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
