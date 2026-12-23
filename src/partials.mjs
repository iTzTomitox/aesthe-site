import { logo, serviceIcon } from './icons.mjs';
import { SERVICES, TESTIMONIALS, JOURNEY } from './data.mjs';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// Version the stylesheet and script by content so browsers fetch the new file after each change.
const ver = (file) =>
  createHash('sha1').update(readFileSync(new URL(`../${file}`, import.meta.url))).digest('hex').slice(0, 8);
const CSS_V = ver('css/styles.css');
const JS_V = ver('js/main.js');

const A = 'assets/';

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const NAV = [
  ['home', 'index.html', 'Home'],
  ['about', 'about.html', 'About Us'],
  ['services', 'services.html', 'Our Services'],
  ['contact', 'contact.html', 'Contact Us'],
];

export function header(active) {
  const links = NAV.map(
    ([key, href, label]) =>
      `<a href="${href}"${key === active ? ' class="is-active" aria-current="page"' : ''}>${label}</a>`
  ).join('');
  const sub = SERVICES.map((s) => `<a href="${s.slug}.html">${s.name}</a>`).join('');
  return `
<header class="topbar">
  <div class="topbar__inner">
    <a class="topbar__logo" href="index.html" aria-label="AESTHÉ — Home">${logo('light')}</a>
    <nav class="topbar__nav" aria-label="Main">${links}</nav>
    <a class="btn btn--light topbar__cta" href="contact.html#form">I Want My Change</a>
    <button class="topbar__burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" hidden>
  <div class="mobile-menu__top">
    <a class="mobile-menu__brand" href="index.html">AESTHÉ</a>
    <button class="mobile-menu__close" type="button" aria-label="Close menu">&times;</button>
  </div>
  <nav class="mobile-menu__nav" aria-label="Mobile">
    <a href="index.html">Home</a>
    <a href="about.html">About Us</a>
    <a href="services.html">Our Services</a>
    <div class="mobile-menu__sub">${sub}</div>
    <a href="contact.html">Contact Us</a>
  </nav>
  <a class="btn btn--tan mobile-menu__cta" href="contact.html#form">I Want My Change</a>
</div>`;
}

export function footer() {
  return `
<footer class="footer">
  <div class="footer__top container">
    <a class="footer__logo" href="index.html" aria-label="AESTHÉ — Home">${logo('dark')}</a>
    <span class="footer__brand-mobile">AESTHÉ</span>
    <address class="footer__address">1432 W Elm Street, Suite 105<br>Springfield, IL 62704</address>
  </div>
  <div class="footer__mid container">
    <nav class="footer__nav" aria-label="Footer">
      <a href="index.html">Home</a><a href="about.html">About Us</a><a href="services.html">Our Services</a><a href="contact.html">Contact Us</a>
    </nav>
    <div class="footer__social">
      <a href="https://portfolio-tomas-beron.vercel.app" target="_blank" rel="noopener" aria-label="Instagram"><img src="${A}instagram.svg" alt="" width="32" height="32"></a>
      <a href="https://portfolio-tomas-beron.vercel.app" target="_blank" rel="noopener" aria-label="LinkedIn"><img src="${A}linkedin.svg" alt="" width="32" height="32"></a>
      <a href="https://portfolio-tomas-beron.vercel.app" target="_blank" rel="noopener" aria-label="Facebook"><img src="${A}facebook.svg" alt="" width="32" height="32"></a>
      <a href="https://portfolio-tomas-beron.vercel.app" target="_blank" rel="noopener" aria-label="Twitter"><img src="${A}twitter.svg" alt="" width="32" height="32"></a>
    </div>
  </div>
  <div class="footer__line"></div>
  <div class="footer__bottom container">
    <div class="footer__legal"><a href="https://portfolio-tomas-beron.vercel.app" target="_blank" rel="noopener">Terms Of Use</a><a href="https://portfolio-tomas-beron.vercel.app" target="_blank" rel="noopener">Privacy Policy</a></div>
    <p class="footer__copy">Copyright © 2026 AESTHÉ. All Rights Reserved</p>
  </div>
  <div class="footer__credit container">
    <p>Concept project: AESTHÉ is a fictional clinic. Website designed and built by <a href="https://portfolio-tomas-beron.vercel.app" target="_blank" rel="noopener">Tomas Beron</a>.</p>
  </div>
</footer>`;
}

export function layout({ title, description, active, body, bodyClass = '' }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Lora:ital@0;1&family=Montserrat:wght@400&family=Open+Sans:ital@0;1&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/styles.css?v=${CSS_V}">
</head>
<body class="${bodyClass}">
${header(active)}
<main>
${body}
</main>
${footer()}
<script src="js/main.js?v=${JS_V}" defer></script>
</body>
</html>
`;
}

export function serviceCard(s) {
  return `<a class="svc-card" href="${s.slug}.html">
  ${serviceIcon(s.slug)}
  <h3 class="svc-card__name">${s.name}</h3>
  <p class="svc-card__text">${esc(s.short)}</p>
  <span class="btn btn--outline btn--sm">Discover your best version</span>
</a>`;
}

export function testimonials() {
  const cards = TESTIMONIALS.map(
    (t) => `<article class="review">
    <div class="review__user"><img src="${A}${t.avatar}.png" alt="" width="50" height="50"><span class="review__name">${esc(t.name)}</span></div>
    <p class="review__text">${esc(t.text)}</p>
    <img class="review__stars" src="${A}stars.svg" alt="5 out of 5 stars" width="152" height="24">
  </article>`
  ).join('\n  ');
  return `<div class="slider" data-slider>
  <div class="slider__track">
  ${cards}
  </div>
  <div class="slider__controls">
    <button class="slider__arrow slider__arrow--prev" type="button" aria-label="Previous testimonial"><img src="${A}chevron-small.svg" alt=""></button>
    <a class="btn btn--outline slider__more" href="services.html#testimonials">View More</a>
    <button class="slider__arrow slider__arrow--next" type="button" aria-label="Next testimonial"><img src="${A}chevron-small.svg" alt=""></button>
  </div>
</div>`;
}

export function contactCards() {
  return `<div class="contact-cards">
  <a class="contact-card" href="mailto:contact@aestheclinic.com">
    <span class="contact-card__icon"><img src="${A}icon-email.svg" alt="" style="inset:16.67% 8.33%"></span>
    <span class="contact-card__title">Send an Email</span>
    <span class="contact-card__text">contact@aestheclinic.com</span>
  </a>
  <a class="contact-card" href="https://maps.google.com/?q=1432+W+Elm+Street+Suite+105+Springfield+IL+62704" target="_blank" rel="noopener">
    <span class="contact-card__icon"><img src="${A}icon-building.svg" alt="" style="inset:4.17% 12.5%"></span>
    <span class="contact-card__title">Find Us</span>
    <span class="contact-card__text">1432 W Elm Street, Suite 105<br>Springfield, IL 62704</span>
  </a>
  <a class="contact-card" href="tel:+12175550148">
    <span class="contact-card__icon"><img src="${A}icon-phone.svg" alt="" style="inset:12.5%"></span>
    <span class="contact-card__title">Call Us</span>
    <span class="contact-card__text">+1 (217) 555-0148</span>
  </a>
</div>`;
}

export function mapForm() {
  return `<div class="map-form" id="form">
  <img class="map-form__map" src="${A}map.png" alt="Map showing the clinic location at 1432 W Elm Street" loading="lazy">
  <form class="map-form__form" data-form>
    <h3 class="map-form__title">Start Your Transformation</h3>
    <label class="field"><span class="sr-only">Full Name</span><input name="name" type="text" placeholder="Full Name" required autocomplete="name"></label>
    <label class="field"><span class="sr-only">Email Address</span><input name="email" type="email" placeholder="Email Address" required autocomplete="email"></label>
    <label class="field"><span class="sr-only">Phone Number</span><input name="phone" type="tel" placeholder="Phone Number" autocomplete="tel"></label>
    <label class="field"><span class="sr-only">Message</span><textarea name="message" rows="1" placeholder="Message"></textarea></label>
    <button class="btn btn--primary map-form__send" type="submit">Send</button>
    <p class="form-status" role="status" aria-live="polite"></p>
  </form>
</div>`;
}

export function newsletter() {
  return `<section class="newsletter">
  <div class="newsletter__inner container">
    <h2 class="newsletter__title">Want to stay up to date? Subscribe to <span>Our Newsletter.</span></h2>
    <p class="newsletter__text">Access the best of the world of aesthetics, without leaving your home. Straight to your inbox.</p>
    <form class="subscribe" data-form>
      <label class="sr-only" for="nl-email">Email</label>
      <input id="nl-email" type="email" name="email" placeholder="Email*" required autocomplete="email">
      <button class="btn btn--primary" type="submit">Subscribe</button>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>`;
}

export function faqList(items) {
  return `<div class="faq">
  ${items
    .map(
      ([q, a], i) => `<details class="faq__item"${i === 0 ? ' open' : ''}>
    <summary><span>${esc(q)}</span><span class="faq__dash" aria-hidden="true"></span></summary>
    <p>${esc(a)}</p>
  </details>`
    )
    .join('\n  ')}
</div>`;
}

export function stepCards(steps, { light = false } = {}) {
  return `<div class="steps">
  ${steps
    .map(
      ([n, t, b]) => `<div class="step${light ? ' step--white' : ''}">
    <p class="step__num">${esc(n)}</p>${t ? `
    <p class="step__title">${esc(t)}</p>` : ''}
    <p class="step__body">${esc(b)}</p>
  </div>`
    )
    .join('\n  ')}
</div>`;
}

export function infoCards(cards) {
  return `<div class="info-cards">
  ${cards
    .map(
      ([t, b]) => `<div class="info-card">
    <span class="info-card__accent"></span>
    <h3 class="info-card__title">${esc(t)}</h3>
    <p class="info-card__body">${esc(b)}</p>
  </div>`
    )
    .join('\n  ')}
</div>`;
}

export function factRows(rows) {
  return rows
    .map(([k, v]) => `<div class="fact-row"><span>${esc(k)}</span><span>${esc(v)}</span></div>`)
    .join('');
}

export function bullets(items) {
  return `<ul class="bullets">${items.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`;
}

export { JOURNEY, SERVICES };
