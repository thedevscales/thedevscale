// Computes WCAG 2.1 contrast ratios for all foreground/background token pairs.
function parseHex(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return [r, g, b];
}

function blendOver(fgRgb, alpha, bgRgb) {
  return fgRgb.map((c, i) => c * alpha + bgRgb[i] * (1 - alpha));
}

function luminance([r, g, b]) {
  const [lr, lg, lb] = [r, g, b].map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4),
  );
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

function contrastRatio(fg, bg) {
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const bgWhite = parseHex('#ffffff');
const bgSurface = parseHex('#f3f5f8');
const bgTealTint = parseHex('#eef5f7');
const bgNavy = parseHex('#0a0a2e');
const bgTeal = parseHex('#004a63');

const pairs = [
  ['--color-text (#0a0a2e) on --color-bg (#ffffff)', parseHex('#0a0a2e'), bgWhite],
  ['--color-text (#0a0a2e) on --color-surface (#f3f5f8)', parseHex('#0a0a2e'), bgSurface],
  ['--color-text-secondary (#2b3445) on --color-bg (#ffffff)', parseHex('#2b3445'), bgWhite],
  ['--color-text-secondary (#2b3445) on --color-surface (#f3f5f8)', parseHex('#2b3445'), bgSurface],
  ['--color-text-muted (#4a5568) on --color-bg (#ffffff)', parseHex('#4a5568'), bgWhite],
  ['--color-text-muted (#4a5568) on --color-surface (#f3f5f8)', parseHex('#4a5568'), bgSurface],
  ['--color-teal (#004a63) on --color-bg (#ffffff)', parseHex('#004a63'), bgWhite],
  ['--color-teal (#004a63) on --color-surface (#f3f5f8)', parseHex('#004a63'), bgSurface],
  ['--color-teal (#004a63) on --color-teal-tint (#eef5f7)', parseHex('#004a63'), bgTealTint],
  ['--color-text-inverse (#ffffff) on --color-teal (#004a63)', parseHex('#ffffff'), bgTeal],
  ['--color-text-inverse (#ffffff) on --color-navy (#0a0a2e)', parseHex('#ffffff'), bgNavy],
  [
    '--color-text-inverse-body (rgba 255,255,255,0.88) on --color-navy (#0a0a2e)',
    blendOver(parseHex('#ffffff'), 0.88, bgNavy),
    bgNavy,
  ],
];

for (const [label, fg, bg] of pairs) {
  const ratio = contrastRatio(fg, bg);
  const level = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'FAIL';
  console.log(`${label}: ${ratio.toFixed(2)}:1 (${level})`);
}
