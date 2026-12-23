// Composite icons from the Figma file. Each icon is a set of vector layers
// placed with percentage insets (top, right, bottom, left) inside a square box,
// flipped vertically exactly as in the design (rotate(180deg) scaleX(-1)).

const A = 'assets/';

const ICON_PARTS = {
  liposuction: [
    ['lipo-1', [0, 33.65, 0.2, 7.03]],
    ['lipo-2', [-0.01, 71.9, 94.34, 24.63]],
    ['lipo-3', [0.04, 24.61, 94.33, 71.89]],
    ['lipo-4', [0.02, 7.03, 0.99, 41.16]],
    ['lipo-5', [8.22, 70.72, 83.42, 26.17]],
    ['lipo-6', [8.22, 26.24, 83.42, 70.72]],
    ['lipo-7', [19.15, 71.5, 72.68, 24.43]],
    ['lipo-8', [19.14, 24.43, 72.68, 71.5]],
    ['lipo-9', [29.5, 74.8, 62.68, 20.12]],
    ['lipo-10', [29.5, 20.12, 62.68, 74.8]],
    ['lipo-11', [34.57, 48.63, 60.94, 48.63]],
    ['lipo-12', [76.3, 79.95, 16.06, 15.54]],
    ['lipo-13', [76.3, 15.56, 16.02, 79.88]],
    ['lipo-14', [85.74, 75.78, 6.85, 19.14]],
    ['lipo-15', [85.75, 19.14, 6.85, 75.78]],
    ['lipo-16', [89.48, 81.25, 0.99, 13.87]],
    ['lipo-17', [94.62, 71.68, 0.02, 23.83]],
    ['lipo-18', [94.64, 23.83, 0.02, 71.68]],
  ],
  rhinoplasty: [['rino-group', [0.02, 18.39, 0.02, 18.46]]],
  otoplasty: [
    ['oto-1', [0.08, 20.41, 42.77, 21.48]],
    ['oto-2', [0.22, 66.5, 96.6, 28.34]],
    ['oto-3', [2.57, 74.8, 93.52, 20.32]],
    ['oto-4', [5.77, 42.22, 90.07, 52.99]],
    ['oto-5', [10.78, 35.52, 84.74, 59.96]],
    ['oto-6', [12.36, 48.06, 12.33, 27.76]],
    ['oto-7', [16.97, 29.89, 78.26, 65.82]],
    ['oto-8', [24.2, 25.5, 70.88, 70.51]],
    ['oto-9', [41.23, 39.26, 0, 21.51]],
    ['oto-10', [49.02, 22.85, 45.92, 73.36]],
  ],
  mammoplasty: [
    ['mama-1', [14.46, 57.86, 14.45, 25.09]],
    ['mama-2', [14.45, 25.11, 14.49, 56.59]],
    ['mama-3', [44.89, 30.69, 38.5, 59.5]],
    ['mama-4', [50.22, 55.13, 14.45, 40.42]],
  ],
  meloplasty: [
    ['melo-1', [0.03, 21.8, 0, 21.68]],
    ['melo-2', [42.76, 46.56, 51.45, 50.39]],
    ['melo-3', [50.26, 43.43, 44.33, 52.17]],
  ],
  // "Why choose us" icons
  accompaniment: [
    ['amistoso-1', [9.45, 0, 9.47, 0]],
    ['amistoso-2', [31.63, 25.78, 60.64, 68.95]],
    ['amistoso-3', [41.41, 22.07, 54.01, 65.24]],
    ['amistoso-4', [31.65, 68.95, 60.66, 25.8]],
    ['amistoso-5', [41.4, 65.23, 53.94, 22.07]],
    ['amistoso-6', [60.55, 57.99, 33.13, 14.83]],
  ],
  experts: [
    ['cirujano-1', [0.02, 0.07, -0.01, 0]],
    ['cirujano-2', [11.14, 48.64, 86.14, 48.64]],
    ['cirujano-3', [36.09, 58.01, 57.82, 39.06]],
    ['cirujano-4', [36.07, 39.06, 57.83, 58.01]],
  ],
  care: [
    ['apoyo-1', [0.03, 5.11, 0, 5.08]],
    ['apoyo-2', [77.37, 26.66, 18.79, 69.53]],
    ['apoyo-3', [81.08, 14.82, 9.03, 76.46]],
  ],
  technology: [
    ['mesa-1', [6.64, 35.74, 65.32, 37.3]],
    ['mesa-2', [25.19, 48.44, 72.1, 47.32]],
    ['mesa-3', [26.18, 41.02, 71.14, 54.72]],
    ['mesa-4', [28.02, 53.35, 69.21, 42.46]],
    ['mesa-5', [29.49, 45.51, 67.78, 50.29]],
    ['mesa-6', [49.82, 5.49, 6.64, 7.23]],
    ['mesa-7', [91.41, 89.45, 6.64, 5.49]],
  ],
};

const MORE_INFO_RING = {
  accompaniment: 'ellipse1',
  experts: 'ellipse2',
  care: 'ellipse3',
  technology: 'ellipse3',
};

function parts(name) {
  return ICON_PARTS[name]
    .map(
      ([file, [t, r, b, l]]) =>
        // Explicit width/height: an <img> keeps its intrinsic size even with all four insets set,
        // which blew the small vector parts up to the full icon width.
        `<img class="vec" src="${A}${file}.svg" alt="" style="top:${t}%;left:${l}%;width:${+(100 - l - r).toFixed(2)}%;height:${+(100 - t - b).toFixed(2)}%">`
    )
    .join('');
}

// 56px circle icon used on service cards
export function serviceIcon(name) {
  return `<span class="svc-icon" aria-hidden="true"><img class="svc-icon__ring" src="${A}service-circle.svg" alt=""><span class="svc-icon__art">${parts(name)}</span></span>`;
}

// 128px ring icon used in "Why choose us"
export function moreInfoIcon(name) {
  return `<span class="info-icon" aria-hidden="true"><img class="info-icon__ring" src="${A}${MORE_INFO_RING[name]}.svg" alt=""><span class="info-icon__art">${parts(name)}</span></span>`;
}

// AESTHÉ logo mark (vector + wordmark)
export function logo(variant = 'light') {
  const file = variant === 'light' ? 'logo-header' : 'logo-footer';
  return `<span class="logo logo--${variant}"><img class="logo__mark" src="${A}${file}.svg" alt=""><span class="logo__word">AESTHÉ</span></span>`;
}
