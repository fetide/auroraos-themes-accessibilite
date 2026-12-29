// node tests/vision.js : la correction doit mieux séparer les couleurs que chaque daltonisme confond,
// et ne jamais toucher aux gris (texte noir, blanc ou gris inchangé).
'use strict';
const { SIMULER, correction } = require('../web/accessibilite.js');
const palettes = require('../palettes.json');
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const hex = (h) => { h = h.slice(1); if (h.length === 3) h = [...h].map((x) => x + x).join(''); return [0, 2, 4].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255)); };
const mul = (m, v) => m.map((r) => Math.max(0, Math.min(1, r[0] * v[0] + r[1] * v[1] + r[2] * v[2])));
function lab([r, g, b]) { // OKLab
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
}
const ecart = (a, b) => 100 * Math.hypot(...lab(a).map((x, i) => x - lab(b)[i]));
const PAIRES = { protan: [['ok', 'danger'], ['ok', 'warn'], ['danger', 'warn']], deutan: [['ok', 'danger'], ['ok', 'warn'], ['danger', 'warn']], tritan: [['ok', 'info'], ['danger', 'warn'], ['ok', 'danger']] };
let rate = 0;
for (const v of Object.keys(SIMULER)) {
  const c = correction(v);
  for (const g of [0, 0.2, 0.5, 1]) for (const x of mul(c, [g, g, g])) if (Math.abs(x - g) > 0.002) { rate++; console.log('ÉCHEC gris', v, g, x); }
  for (const [t, p] of Object.entries(palettes)) {
    const l = PAIRES[v].map(([a, b]) => { const A = hex(p.couleurs[a]), B = hex(p.couleurs[b]); return [a, b, ecart(mul(SIMULER[v], A), mul(SIMULER[v], B)), ecart(mul(SIMULER[v], mul(c, A)), mul(SIMULER[v], mul(c, B)))]; });
    const pire = (i) => Math.min(...l.map((x) => x[i]));
    const bon = pire(3) >= pire(2) - 0.5; if (!bon) rate++;
    console.log(bon ? 'ok   ' : 'ÉCHEC', v.padEnd(7), t.padEnd(10), l.map(([a, b, x, y]) => `${a}/${b} ${x.toFixed(0)}->${y.toFixed(0)}`).join('  '));
  }
}
console.log(rate ? `${rate} échec(s)` : 'Tout est bon.'); process.exitCode = rate ? 1 : 0;
