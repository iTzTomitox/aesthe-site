// Static site generator: node src/build.mjs → writes the HTML pages to the repo root.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { moreInfoIcon } from './icons.mjs';
import {
  layout, esc, serviceCard, testimonials, contactCards, mapForm, newsletter,
  faqList, stepCards, infoCards, factRows, bullets, SERVICES, JOURNEY,
} from './partials.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const A = 'assets/';
const out = (file, html) => {
  writeFileSync(join(ROOT, file), html);
  console.log('wrote', file);
};

const WHY = [
  ['accompaniment', 'Personalized Accompaniment', 'A dedicated coordinator guides you before, during and after your procedure.'],
  ['experts', 'Certified Experts', 'Surgeons with international certifications and continuous training.'],
  ['care', 'Human and Professional Care', 'We listen, we explain and we respect your time and decisions.'],
  ['technology', 'State-of-the-art technology', 'Certified operating rooms and cutting-edge surgical protocols.'],
];

/* ---------------------------------------------------------------- Home */
out('index.html', layout({
  title: 'AESTHÉ Medical — Excellence in Plastic Surgery',
  description: 'At AESTHÉ Medical we combine art, science and the most advanced technology to help you achieve your aesthetic goals safely and with harmonious results.',
  active: 'home',
  bodyClass: 'page-home',
  body: `
<section class="home-hero" style="background-image:url(${A}bg-home.webp)">
  <div class="container home-hero__content">
    <h1 class="home-hero__title">Excellence in Plastic Surgery</h1>
    <p class="home-hero__subtitle">We transform lives with natural results</p>
    <p class="home-hero__text">At AESTHÉ Medical, we combine art, science, and the most advanced technology to help you achieve your aesthetic goals safely and with harmonious results.</p>
    <div class="btn-row">
      <a class="btn btn--primary" href="services.html">Explore Procedures</a>
      <a class="btn btn--tan" href="contact.html#form">Start Your Transformation</a>
    </div>
  </div>
  <a class="home-hero__down" href="#about" aria-label="Scroll to About Us"><img src="${A}chevron-down.svg" alt="" width="40" height="40"></a>
</section>

<section class="home-about" id="about">
  <div class="container home-about__grid">
    <img class="home-about__img rounded" src="${A}about-team.webp" alt="The AESTHÉ medical team in the clinic" loading="lazy">
    <div class="home-about__text">
      <h2 class="h2">About Us</h2>
      <p class="lead">15 years of experience</p>
      <p>Founded in 2008, AESTHÉ Medical has established itself as a leader in plastic surgery and aesthetic medicine. Our team of specialists has international certifications and over 15 years of experience. In our certified facilities, we utilize cutting-edge technology and follow state-of-the-art surgical protocols to ensure optimal results and maximum patient safety.</p>
      <a class="btn btn--outline" href="contact.html#form">Talk to a Specialist</a>
    </div>
  </div>
  <div class="container home-why">
    <div class="home-why__text">
      <h2 class="h2">Why choose us?</h2>
      <p>With over 15 years of experience and thousands of successful procedures, at AESTHÉ we specialize in personalized treatments, where aesthetics go hand in hand with safety and emotional well-being. Each procedure is guided by a highly trained multidisciplinary team committed to delivering natural and harmonious results.</p>
      <ul class="home-why__icons">
        ${WHY.map(([k, t]) => `<li>${moreInfoIcon(k)}<span>${t}</span></li>`).join('\n        ')}
      </ul>
      <a class="btn btn--outline home-why__btn" href="contact.html#form">Ready for a Change?</a>
    </div>
    <img class="home-why__img rounded" src="${A}why-image.webp" alt="Surgeon holding a breast implant in the operating room" loading="lazy">
  </div>
</section>

<section class="home-services" style="background-image:url(${A}bg-services.webp)">
  <div class="container home-services__grid">
    <h2 class="h2 home-services__title">Our Services</h2>
    <div class="home-services__cards">
      ${SERVICES.map((s) => serviceCard(s)).join('\n      ')}
    </div>
  </div>
</section>

<section class="section-reviews" id="testimonials">
  <div class="container center">
    <h2 class="h2">Real Experiences, Real Results</h2>
    <p class="lead">They trusted us. This is what they have to say.</p>
    <p class="reviews-note">Your trust is our greatest achievement. These are some of the comments that inspire us.</p>
    ${testimonials()}
  </div>
</section>

<section class="home-contact gradient">
  <div class="container home-contact__inner">
    <h2 class="h2 light">Contact Us</h2>
    ${contactCards()}
    ${mapForm()}
  </div>
</section>

${newsletter()}
`,
}));

/* ---------------------------------------------------------------- About */
const TEAM = [
  ['team-0', 'Dr. Martín Rivas', 'Plastic Surgeon — Medical Director', '20 years of experience in body contouring and breast surgery.'],
  ['team-1', 'Dr. Laura Castro', 'Facial Plastic Surgeon', 'Specialist in rhinoplasty and facial rejuvenation.'],
  ['team-2', 'Dr. Julián Pérez', 'Anesthesiologist', 'Responsible for patient safety in every operating room.'],
  ['team-3', 'Sofía Méndez', 'Patient Coordinator', 'Accompanies you through every step of your journey.'],
];

out('about.html', layout({
  title: 'About Us — AESTHÉ Medical',
  description: 'More than 15 years shaping natural beauty. Meet the AESTHÉ team, our story and the principles that guide us.',
  active: 'about',
  body: `
<section class="split-hero gradient">
  <div class="container split">
    <div class="split__text">
      <p class="eyebrow">ABOUT US</p>
      <h1 class="h1">More than 15 years shaping natural beauty</h1>
      <p class="lead">Science, art and human care in every procedure</p>
      <p class="body-16">AESTHÉ Medical was born with a simple idea: aesthetic medicine should feel safe, honest and personal. Today we are a team of certified surgeons, anesthesiologists and nurses who accompany every patient from the first consultation to the last follow-up.</p>
      <div class="btn-row">
        <a class="btn btn--primary" href="contact.html#form">Talk to a Specialist</a>
        <a class="btn btn--tan" href="services.html">Explore Our Services</a>
      </div>
    </div>
    <img class="split__img rounded" src="${A}about-team.webp" alt="The AESTHÉ medical team">
  </div>
</section>

<section class="section">
  <div class="container split">
    <img class="split__img rounded" src="${A}clinic-illustration.webp" alt="The AESTHÉ clinic building" loading="lazy">
    <div class="split__text stack-20">
      <h2 class="h2">Our Story</h2>
      <p class="lead">From a small clinic to a reference center</p>
      <p class="body-17">Founded in 2008 in Springfield, AESTHÉ started as a two-room practice led by a small group of plastic surgeons who believed results should look natural, never overdone.</p>
      <p class="body-17">Over the years we expanded our facilities, incorporated state-of-the-art surgical technology and built a multidisciplinary team. What never changed is how we work: listening first, planning together and putting patient safety above everything else.</p>
    </div>
  </div>
</section>

<section class="stats">
  <div class="container stats__row">
    <div class="stat"><p class="stat__value">15+</p><p class="stat__label">Years of experience</p></div>
    <div class="stat"><p class="stat__value">5,000+</p><p class="stat__label">Successful procedures</p></div>
    <div class="stat"><p class="stat__value">98%</p><p class="stat__label">Patient satisfaction</p></div>
    <div class="stat"><p class="stat__value">12</p><p class="stat__label">Certified specialists</p></div>
  </div>
</section>

<section class="section">
  <div class="container stack-56">
    <div class="heading"><h2 class="h2">What guides us</h2><p class="lead">The principles behind every decision we make</p></div>
    ${infoCards([
      ['Our Mission', 'To help each patient feel confident in their own skin through safe, ethical and personalized procedures with natural results.'],
      ['Our Vision', 'To be the most trusted aesthetic medicine center in the region, recognized for medical excellence and human warmth.'],
      ['Our Values', 'Safety first. Honesty in every recommendation. Respect for each body and each story. Continuous training and innovation.'],
    ])}
  </div>
</section>

<section class="section gradient">
  <div class="container stack-56">
    <h2 class="h2 light center">Why choose us?</h2>
    <div class="benefits">
      ${WHY.map(([k, t, b]) => `<div class="benefit">${moreInfoIcon(k)}<p class="benefit__title">${t}</p><p class="benefit__body">${b}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container stack-56 center-items">
    <div class="heading"><h2 class="h2">Meet our specialists</h2><p class="lead">The people who will take care of you</p></div>
    <div class="team">
      ${TEAM.map(([img, n, r, b]) => `<div class="team-card">
        <img class="team-card__avatar" src="${A}${img}.webp" alt="${esc(n)}" width="120" height="120" loading="lazy">
        <p class="team-card__name">${esc(n)}</p>
        <p class="team-card__role">${esc(r)}</p>
        <p class="team-card__bio">${esc(b)}</p>
      </div>`).join('\n      ')}
    </div>
    <a class="btn btn--tan" href="contact.html#form">Talk to a Specialist</a>
  </div>
</section>

<section class="cta">
  <div class="container cta__inner">
    <h2 class="h2 light">Ready for a change?</h2>
    <p class="lead light">Book a free first consultation and let’s design your plan together.</p>
    <a class="btn btn--tan" href="contact.html#form">I Want My Change</a>
  </div>
</section>
`,
}));

/* ---------------------------------------------------------------- Services */
out('services.html', layout({
  title: 'Our Services — AESTHÉ Medical',
  description: 'Surgical and non-invasive treatments with natural results: liposuction, rhinoplasty, otoplasty, mammoplasty and meloplasty.',
  active: 'services',
  body: `
<section class="services-hero" style="background-image:url(${A}bg-services.webp)">
  <div class="container services-hero__inner">
    <div class="services-hero__text">
      <p class="eyebrow">OUR SERVICES</p>
      <h1 class="h1">Procedures designed around you</h1>
      <p class="lead">Surgical and non-invasive treatments with natural results</p>
      <p class="body-16">Every treatment starts with a personalized evaluation. Our specialists explain the options, the risks and the expected results so you can decide with total confidence.</p>
      <div class="btn-row">
        <a class="btn btn--primary" href="contact.html#form">Book a Consultation</a>
        <a class="btn btn--tan" href="#procedures">See All Procedures</a>
      </div>
    </div>
  </div>
</section>

<section class="section gradient" id="procedures">
  <div class="container stack-56">
    <div class="heading light"><h2 class="h2">Our procedures</h2><p class="lead">Choose the treatment that fits your goals</p></div>
    <div class="svc-grid">
      ${SERVICES.map((s) => serviceCard(s)).join('\n      ')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container stack-32">
    <div class="heading heading--left"><h2 class="h2">Get to know each procedure</h2><p class="lead">What to expect, step by step</p></div>
    ${SERVICES.map((s) => `<a class="svc-detail" href="${s.slug}.html">
      <img class="svc-detail__photo" src="${A}${s.photo}.webp" alt="${esc(s.name)}" loading="lazy">
      <div class="svc-detail__info">
        <p class="svc-detail__cat">${esc(s.category)}</p>
        <h3 class="svc-detail__name">${esc(s.name)}</h3>
        <p class="body-17">${esc(s.summary)}</p>
        <p class="svc-detail__ideal">${esc(s.idealFor)}</p>
      </div>
      <div class="svc-detail__facts">${factRows(s.facts)}</div>
    </a>`).join('\n    ')}
  </div>
</section>

<section class="section section--brown">
  <div class="container stack-56">
    <div class="heading light"><h2 class="h2">How it works</h2><p class="lead">Your journey with AESTHÉ in four steps</p></div>
    ${stepCards([
      ['01', 'Consultation', 'We meet, listen to your goals and evaluate your health and anatomy.'],
      ['02', 'Personalized plan', 'You receive a detailed plan with technique, timing, costs and expected results.'],
      ['03', 'Procedure', 'Performed in certified facilities by our surgical and anesthesia team.'],
      ['04', 'Follow-up', 'Controls and support during your whole recovery, until your final result.'],
    ])}
  </div>
</section>

<section class="section section-reviews" id="testimonials">
  <div class="container center stack-32 center-items">
    <div class="heading"><h2 class="h2">Real Experiences, Real Results</h2><p class="lead">They trusted us. This is what they have to say.</p></div>
    ${testimonials()}
  </div>
</section>

<section class="section section--sand">
  <div class="container stack-24 center-items">
    <h2 class="h2 center">Frequently asked questions</h2>
    ${faqList([
      ['Is the first consultation free?', 'Yes. The first evaluation with one of our specialists has no cost and includes a personalized treatment proposal.'],
      ['Do you offer financing?', 'We work with payment plans of up to 12 installments with the main credit cards and partner banks.'],
      ['How do I prepare for surgery?', 'After your consultation you will receive a pre-operative guide with medical tests, medication instructions and recommendations for the day of the procedure.'],
      ['When will I see the final results?', 'It depends on the procedure. Some changes are visible right away, while the final result usually appears between 3 and 6 months.'],
    ])}
  </div>
</section>

<section class="cta gradient">
  <div class="container cta__inner">
    <h2 class="h2 light">Not sure which procedure is right for you?</h2>
    <p class="lead light">Our specialists will guide you. Book your free evaluation today.</p>
    <a class="btn btn--primary" href="contact.html#form">Talk to a Specialist</a>
  </div>
</section>
`,
}));

/* ---------------------------------------------------------------- Contact */
out('contact.html', layout({
  title: 'Contact Us — AESTHÉ Medical',
  description: 'Write to us, call us or visit our clinic in Springfield. We answer every message within 24 hours.',
  active: 'contact',
  body: `
<section class="contact-hero" style="background-image:linear-gradient(58.47deg, rgba(191,136,115,.88) -1.95%, rgba(123,67,41,.88) 102.34%), url(${A}contact-hero.webp)">
  <div class="container center">
    <p class="eyebrow">CONTACT US</p>
    <h1 class="h1">Let’s talk about your transformation</h1>
    <p class="lead">Write to us, call us or visit our clinic. We answer every message within 24 hours.</p>
  </div>
</section>

<section class="section">
  <div class="container stack-32 center-items">
    ${contactCards()}
    ${mapForm()}
  </div>
</section>

<section class="section section--sand">
  <div class="container hours">
    <div class="hours__list">
      <h2 class="h2">Opening hours</h2>
      <p class="lead">Consultations by appointment</p>
      <div class="hours__rows">${factRows([
        ['Monday – Friday', '9:00 – 19:00'],
        ['Saturday', '9:00 – 14:00'],
        ['Sunday', 'Closed'],
        ['Post-op patients', '24/7 phone line'],
      ])}</div>
    </div>
    <div class="visit-card">
      <h3 class="visit-card__title">Before your first visit</h3>
      ${bullets([
        'Bring a valid ID and your medical history, if you have one.',
        'List any medication, allergy or previous surgery.',
        'Write down your questions — no question is too small.',
        'Arrive 10 minutes early to complete your registration.',
        'Free parking available at 1432 W Elm Street.',
      ])}
      <a class="btn btn--primary" href="#form">Book an Appointment</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container stack-24 center-items">
    <h2 class="h2 center">Before you write to us</h2>
    ${faqList([
      ['How long does it take to get an answer?', 'We reply to emails and form messages within 24 business hours. For urgent questions, please call us.'],
      ['Can I have a virtual consultation?', 'Yes. We offer a first video consultation for patients who live outside Springfield.'],
      ['Where exactly is the clinic?', '1432 W Elm Street, Suite 105, Springfield, IL 62704 — with free parking for patients.'],
    ])}
  </div>
</section>

${newsletter()}
`,
}));

/* ---------------------------------------------------------------- Service pages */
for (const s of SERVICES) {
  const p = s.page;
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  out(`${s.slug}.html`, layout({
    title: `${s.name} — AESTHÉ Medical`,
    description: p.intro,
    active: 'services',
    body: `
<section class="split-hero gradient">
  <div class="container split">
    <div class="split__text">
      <p class="eyebrow eyebrow--pre">${esc(p.eyebrow)}</p>
      <h1 class="h1">${esc(p.title)}</h1>
      <p class="lead">${esc(p.subtitle)}</p>
      <p class="body-16">${esc(p.intro)}</p>
      <div class="btn-row">
        <a class="btn btn--primary" href="contact.html#form">Book a Consultation</a>
        <a class="btn btn--tan" href="services.html#testimonials">Read Patient Stories</a>
      </div>
    </div>
    <img class="split__img rounded" src="${A}${s.photo}.webp" alt="${esc(s.name)}">
  </div>
</section>

<section class="section">
  <div class="container overview">
    <div class="overview__text stack-20">
      <h2 class="h2">${esc(p.whatTitle)}</h2>
      ${p.what.map((t) => `<p class="body-17">${esc(t)}</p>`).join('\n      ')}
    </div>
    <div class="facts-card">
      <h3 class="facts-card__title">Key facts</h3>
      ${factRows(p.keyFacts)}
      <a class="btn btn--primary facts-card__btn" href="contact.html#form">Request a Quote</a>
    </div>
  </div>
</section>

<section class="section section--sand">
  <div class="container stack-56">
    <div class="heading"><h2 class="h2">Benefits</h2><p class="lead">Why our patients choose this procedure</p></div>
    ${infoCards(p.benefits)}
  </div>
</section>

<section class="section">
  <div class="container split">
    <img class="split__img rounded" src="${A}lipo-consult.webp" alt="Patient consultation with a specialist" loading="lazy">
    <div class="split__text stack-20">
      <h2 class="h2">Is it right for you?</h2>
      <p class="lead">You may be a good candidate if…</p>
      ${bullets(p.candidate)}
      <a class="btn btn--tan" href="contact.html#form">Book a Free Evaluation</a>
    </div>
  </div>
</section>

<section class="section section--brown">
  <div class="container stack-56">
    <h2 class="h2 light center">Your journey, step by step</h2>
    ${stepCards(JOURNEY)}
  </div>
</section>

<section class="section">
  <div class="container stack-56">
    <div class="split split--flush">
      <div class="split__text stack-20">
        <h2 class="h2">Your recovery</h2>
        <p class="lead">What to expect after ${s.name.toLowerCase()}</p>
        <p class="body-17">Every body heals at its own pace. Our team will be with you during the whole process, with scheduled check-ups and a 24/7 phone line for any question.</p>
      </div>
      <img class="split__img rounded" src="${A}lipo-recovery.webp" alt="Patient resting during recovery with a nurse" loading="lazy">
    </div>
    ${stepCards(p.timeline.map(([n, b]) => [n, '', b]), { light: true })}
  </div>
</section>

<section class="section section--sand">
  <div class="container stack-24 center-items">
    <h2 class="h2 center">Frequently asked questions</h2>
    ${faqList(p.faq)}
  </div>
</section>

<section class="section gradient">
  <div class="container stack-56">
    <h2 class="h2 light center">Explore other procedures</h2>
    <div class="svc-grid svc-grid--row">
      ${others.map((o) => serviceCard(o)).join('\n      ')}
    </div>
  </div>
</section>

<section class="cta">
  <div class="container cta__inner">
    <h2 class="h2 light">Ready to take the first step?</h2>
    <p class="lead light">Book your free evaluation for ${s.name.toLowerCase()} today.</p>
    <a class="btn btn--tan" href="contact.html#form">I Want My Change</a>
  </div>
</section>
`,
  }));
}
