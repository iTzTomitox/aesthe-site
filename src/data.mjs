// Content taken from the Figma design (AESTHE Page).

export const SERVICES = [
  {
    slug: 'liposuction',
    name: 'Liposuction',
    short: 'Sculpt your silhouette by removing localized fat that resists diet and exercise.',
    photo: 'photo-lipo',
    category: '01 — Body contouring',
    summary:
      'Removes localized fat deposits that do not respond to diet or exercise, sculpting areas like the abdomen, flanks, thighs and arms. We use tumescent and ultrasound-assisted techniques for smoother, more precise results.',
    idealFor: 'Ideal for: adults close to their ideal weight with localized fat and good skin elasticity.',
    facts: [['Duration', '1 – 3 hours'], ['Recovery', '2 – 3 weeks'], ['Anesthesia', 'General or sedation']],
    page: {
      eyebrow: 'OUR SERVICES  /  BODY CONTOURING',
      title: 'Liposuction: sculpt your natural silhouette',
      subtitle: 'Remove localized fat and define your contour',
      intro:
        'Liposuction eliminates fat deposits that do not respond to diet or exercise. Using tumescent and ultrasound-assisted techniques, we remove fat through tiny incisions and sculpt the area for a smooth, harmonious result.',
      whatTitle: 'What is liposuction?',
      what: [
        'It is not a weight-loss method: it is a contouring procedure designed to refine specific areas such as the abdomen, flanks, back, thighs, arms and chin.',
        'Fat cells removed do not come back, so results are long lasting when you maintain a stable weight and healthy habits.',
      ],
      keyFacts: [
        ['Duration', '1 – 3 hours'],
        ['Anesthesia', 'General or sedation'],
        ['Hospital stay', 'Same day or 1 night'],
        ['Back to work', '5 – 7 days'],
        ['Final result', '3 – 6 months'],
      ],
      benefits: [
        ['Defined contour', 'Refines areas that resist diet and exercise.'],
        ['Tiny scars', 'Incisions of only a few millimeters, placed in hidden areas.'],
        ['Long-lasting results', 'Removed fat cells do not grow back.'],
        ['Combinable', 'Can be combined with abdominoplasty or fat grafting.'],
      ],
      candidate: [
        'You are close to your ideal weight (BMI under 30).',
        'You have localized fat in specific areas.',
        'Your skin has good elasticity.',
        'You are a non-smoker or can stop smoking before surgery.',
      ],
      timeline: [
        ['Days 1–3', 'Rest at home, compression garment and light walks.'],
        ['Week 1', 'Return to office work and daily activities.'],
        ['Weeks 3–4', 'Light exercise and lymphatic drainage sessions.'],
        ['Months 3–6', 'Swelling disappears and the final contour is visible.'],
      ],
      faq: [
        ['Will I lose weight with liposuction?', 'Not significantly. It improves shape and proportions, not weight. The scale may change only a few kilos.'],
        ['Is the result permanent?', 'Removed fat cells do not return, but remaining ones can grow if you gain weight.'],
        ['How long do I wear the compression garment?', 'Usually 4 to 6 weeks, following your surgeon’s instructions.'],
      ],
    },
  },
  {
    slug: 'rhinoplasty',
    name: 'Rhinoplasty',
    short: 'Harmonize your face and breathe better with a nose designed for you.',
    photo: 'photo-rhino',
    category: '02 — Facial surgery',
    summary:
      'Reshapes the nose to improve facial harmony and, when needed, breathing function. Each plan is designed with 3D simulation so you can visualize the result before surgery.',
    idealFor: 'Ideal for: patients over 17 who want to correct shape, size or breathing issues.',
    facts: [['Duration', '2 – 3 hours'], ['Recovery', '2 weeks (swelling up to 6 months)'], ['Anesthesia', 'General']],
    page: {
      eyebrow: 'OUR SERVICES  /  FACIAL SURGERY',
      title: 'Rhinoplasty: a nose in harmony with your face',
      subtitle: 'Improve shape, proportion and breathing',
      intro:
        'Rhinoplasty reshapes the nose to achieve balance with the rest of your features. When needed, we also correct the septum to improve breathing. Every plan starts with a 3D simulation so you can preview the result.',
      whatTitle: 'What is rhinoplasty?',
      what: [
        'We can reduce or increase size, refine the tip, correct a hump, narrow the nostrils or straighten a deviated nose.',
        'The open or closed technique is chosen according to your anatomy, always looking for a natural result that preserves your identity.',
      ],
      keyFacts: [
        ['Duration', '2 – 3 hours'],
        ['Anesthesia', 'General'],
        ['Hospital stay', 'Same day'],
        ['Back to work', '10 – 14 days'],
        ['Final result', '6 – 12 months'],
      ],
      benefits: [
        ['Facial harmony', 'A nose proportioned to your features and profile.'],
        ['Better breathing', 'Functional correction of septum and turbinates.'],
        ['3D preview', 'Visualize the expected result before surgery.'],
        ['Natural result', 'No “operated” look, just a better version of you.'],
      ],
      candidate: [
        'You are over 17 and your facial growth is complete.',
        'You want to change the shape or size of your nose.',
        'You have breathing difficulties due to a deviated septum.',
        'You have realistic expectations about the result.',
      ],
      timeline: [
        ['Week 1', 'Splint and rest; mild swelling around the eyes.'],
        ['Weeks 2–3', 'Bruising fades; back to work and social life.'],
        ['Month 3', 'Most swelling is gone and the shape is defined.'],
        ['Months 6–12', 'The tip settles and the final result appears.'],
      ],
      faq: [
        ['Will it hurt?', 'Discomfort is mild and controlled with regular painkillers. The most annoying part is nasal congestion during the first days.'],
        ['Are there visible scars?', 'With the closed technique there are none. With the open one, a tiny scar under the tip that is barely visible.'],
        ['Can I wear glasses?', 'Not for about 4–6 weeks, so the nasal bones can heal properly.'],
      ],
    },
  },
  {
    slug: 'otoplasty',
    name: 'Otoplasty',
    short: 'Correct prominent ears with a natural result and a hidden scar.',
    photo: 'photo-oto',
    category: '03 — Facial surgery',
    summary:
      'Corrects prominent or asymmetric ears by reshaping the cartilage, achieving a natural position close to the head with an almost invisible scar behind the ear.',
    idealFor: 'Ideal for: children from 6 years old and adults who feel uncomfortable with their ears.',
    facts: [['Duration', '1 – 2 hours'], ['Recovery', '1 week'], ['Anesthesia', 'Local or general']],
    page: {
      eyebrow: 'OUR SERVICES  /  FACIAL SURGERY',
      title: 'Otoplasty: ears that feel like yours',
      subtitle: 'Correct prominent or asymmetric ears',
      intro:
        'Otoplasty reshapes the ear cartilage to bring prominent ears closer to the head and correct asymmetries. The incision is placed behind the ear, so the scar is practically invisible.',
      whatTitle: 'What is otoplasty?',
      what: [
        'It is one of the most satisfying procedures for children and adults, as it has an immediate impact on self-confidence.',
        'It can be performed from 6 years old, when the ear has reached almost its adult size.',
      ],
      keyFacts: [
        ['Duration', '1 – 2 hours'],
        ['Anesthesia', 'Local or general'],
        ['Hospital stay', 'Same day'],
        ['Back to school/work', '5 – 7 days'],
        ['Final result', '1 – 3 months'],
      ],
      benefits: [
        ['Immediate change', 'The new position is visible as soon as the bandage is removed.'],
        ['Hidden scar', 'Placed in the natural fold behind the ear.'],
        ['For all ages', 'Safe for children from 6 years old and adults.'],
        ['Quick recovery', 'Back to daily life in about one week.'],
      ],
      candidate: [
        'Your ears stick out or are asymmetric.',
        'Your child is 6 or older and is bothered by their ears.',
        'You are in good general health.',
        'You want a natural, permanent correction.',
      ],
      timeline: [
        ['Days 1–3', 'Head bandage and rest.'],
        ['Week 1', 'Bandage is replaced by a sports headband.'],
        ['Weeks 2–4', 'Wear the headband at night; avoid contact sports.'],
        ['Months 1–3', 'Swelling resolves and the final shape is stable.'],
      ],
      faq: [
        ['Is otoplasty permanent?', 'Yes. Once the cartilage heals in its new position, the result is permanent.'],
        ['Does it affect hearing?', 'No. The procedure only works on the external ear, not on the hearing system.'],
        ['How old should my child be?', 'From 6 years old, when the ear is almost fully developed.'],
      ],
    },
  },
  {
    slug: 'mammoplasty',
    name: 'Mammoplasty',
    short: 'Augmentation, reduction or lift for a balanced, natural silhouette.',
    photo: 'photo-mammo',
    category: '04 — Breast surgery',
    summary:
      'Includes breast augmentation, reduction and lift. We work with certified implants and techniques that respect your proportions to achieve a balanced, natural silhouette.',
    idealFor: 'Ideal for: women who want to change volume, shape or symmetry of their breasts.',
    facts: [['Duration', '2 – 3 hours'], ['Recovery', '1 – 2 weeks'], ['Anesthesia', 'General']],
    page: {
      eyebrow: 'OUR SERVICES  /  BREAST SURGERY',
      title: 'Mammoplasty: a silhouette in balance',
      subtitle: 'Augmentation, reduction or lift tailored to you',
      intro:
        'Mammoplasty includes breast augmentation, reduction and lift. We work with certified implants and techniques that respect your proportions, always aiming for a balanced, natural silhouette.',
      whatTitle: 'What is mammoplasty?',
      what: [
        'Augmentation adds volume with implants or your own fat. Reduction relieves back and neck pain caused by large breasts. A lift restores firmness and position after pregnancy or weight loss.',
        'We will choose the technique, implant type and size together, using 3D simulation and sizers during your consultation.',
      ],
      keyFacts: [
        ['Duration', '2 – 3 hours'],
        ['Anesthesia', 'General'],
        ['Hospital stay', 'Same day or 1 night'],
        ['Back to work', '7 – 10 days'],
        ['Final result', '3 – 6 months'],
      ],
      benefits: [
        ['Personalized plan', 'Volume and shape chosen according to your body.'],
        ['Certified implants', 'Top brands with long-term warranty.'],
        ['Comfort and wellbeing', 'Reduction relieves back and neck pain.'],
        ['Confidence', 'Feel comfortable with your clothes and your body.'],
      ],
      candidate: [
        'You want to change the volume, shape or symmetry of your breasts.',
        'Your breasts lost firmness after pregnancy or weight loss.',
        'Large breasts cause you physical discomfort.',
        'You have a stable weight and good general health.',
      ],
      timeline: [
        ['Days 1–3', 'Rest, surgical bra and pain control.'],
        ['Week 1', 'Back to light activities and office work.'],
        ['Weeks 4–6', 'Return to exercise gradually, avoiding chest workouts.'],
        ['Months 3–6', 'Implants settle and the final shape is visible.'],
      ],
      faq: [
        ['Do implants need to be replaced?', 'Modern implants do not have an expiration date, but we recommend periodic check-ups.'],
        ['Can I breastfeed after surgery?', 'In most cases yes. We will discuss the best technique if you plan to breastfeed.'],
        ['Will the scars be visible?', 'They are placed in hidden areas and fade significantly within the first year.'],
      ],
    },
  },
  {
    slug: 'meloplasty',
    name: 'Meloplasty',
    short: 'Reduce sagging and wrinkles for a rested, younger look.',
    photo: 'photo-melo',
    category: '05 — Facial rejuvenation',
    summary:
      'Also known as facelift. Repositions deep tissues of the face and neck to reduce sagging and wrinkles, giving a rested and younger look without changing your expression.',
    idealFor: 'Ideal for: patients with visible signs of aging on the face and neck.',
    facts: [['Duration', '3 – 4 hours'], ['Recovery', '2 – 3 weeks'], ['Anesthesia', 'General']],
    page: {
      eyebrow: 'OUR SERVICES  /  FACIAL REJUVENATION',
      title: 'Meloplasty: a rested, younger look',
      subtitle: 'Facelift that respects your expression',
      intro:
        'Meloplasty, also known as facelift, repositions the deep tissues of the face and neck to reduce sagging and deep wrinkles. The result is a refreshed, natural look — you, years younger, without a “pulled” effect.',
      whatTitle: 'What is meloplasty?',
      what: [
        'We work on the deep muscular layer (SMAS), which allows a more natural and long-lasting result than skin-only techniques.',
        'It can be combined with eyelid surgery, fat grafting or neck lift for a complete rejuvenation.',
      ],
      keyFacts: [
        ['Duration', '3 – 4 hours'],
        ['Anesthesia', 'General'],
        ['Hospital stay', '1 night'],
        ['Back to social life', '2 – 3 weeks'],
        ['Final result', '6 months'],
      ],
      benefits: [
        ['Natural rejuvenation', 'Years younger without changing your expression.'],
        ['Defined jawline', 'Improves jowls and neck contour.'],
        ['Long-lasting', 'Results last around 8 to 10 years.'],
        ['Hidden scars', 'Placed around the ear and in the hairline.'],
      ],
      candidate: [
        'You have sagging in the cheeks, jawline or neck.',
        'Non-surgical treatments are no longer enough.',
        'You are in good health and do not smoke.',
        'You want a natural, not exaggerated, result.',
      ],
      timeline: [
        ['Days 1–3', 'Rest with head elevated and cold compresses.'],
        ['Week 1', 'Stitches are removed; bruising decreases.'],
        ['Weeks 2–3', 'Back to social activities with light makeup.'],
        ['Months 3–6', 'Tissues settle and the final result is visible.'],
      ],
      faq: [
        ['How long do results last?', 'Around 8 to 10 years, although you will always look younger than if you had not had surgery.'],
        ['Will I look “pulled”?', 'No. Working on deep layers avoids the tight look and keeps your natural expression.'],
        ['At what age is it recommended?', 'Usually from 45 years old, depending on skin quality and degree of sagging.'],
      ],
    },
  },
];

export const JOURNEY = [
  ['01', 'Consultation', 'Evaluation, 3D simulation and answers to all your questions.'],
  ['02', 'Pre-op', 'Medical tests, plan approval and preparation guide.'],
  ['03', 'Surgery day', 'Certified operating room, anesthesiologist and dedicated team.'],
  ['04', 'Follow-up', 'Scheduled check-ups until your final result.'],
];

export const TESTIMONIALS = [
  {
    name: 'María S.',
    avatar: 'avatar-1',
    text: '"I always dreamed of looking in the mirror and feeling confident. The surgery was more than just a cosmetic change: it helped me gain confidence. The team was very caring and supported me every step of the way."',
  },
  {
    name: 'Luciana P.',
    avatar: 'avatar-0',
    text: '"The result was subtle and harmonious, just what I wanted. They explained everything to me from day one, and I felt incredibly cared for. Today I feel more comfortable in my body."',
  },
  {
    name: 'Ana L.',
    avatar: 'avatar-2',
    text: '"I decided to get a facelift, and it was the best choice. I regained my freshness without losing my essence. My friends didn\'t notice I had surgery; they just told me I looked better."',
  },
  {
    // Fourth slide exactly as it is in the Figma file (placeholder content).
    name: '4',
    avatar: 'avatar-3',
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to",
  },
];
