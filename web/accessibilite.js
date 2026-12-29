/* Aides à la vision des couleurs et à la lecture, à poser par-dessus n'importe quel thème. Licence MIT.
 *   AuroraAcces.choisir({ vision: 'deutan' });        // aucun, protan, deutan, tritan
 *   AuroraAcces.choisir({ intensite: 70 });           // force de la correction, de 0 à 100 %
 *   AuroraAcces.choisir({ police: 'opendyslexic' });  // standard, opendyslexic
 *   AuroraAcces.choisir({ espacement: 'large' });     // normal, large, tres-large
 * Les couleurs qu'une personne daltonienne confond sont décalées vers celles qu'elle distingue.
 * Simulation : Machado, Oliveira et Fernandes (2009), sévérité 1. Calculs en RVB linéaire. */
'use strict';
(() => {
  const SIMULER = {
    protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
    deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
    tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]],
  };
  // Où reporter ce qui se perd : vers le vert et le bleu, ou vers le rouge et le vert pour tritan.
  const REPORTER = {
    protan: [[0, 0, 0], [0.7, 1, 0], [0.7, 0, 1]],
    deutan: [[0, 0, 0], [0.7, 1, 0], [0.7, 0, 1]],
    tritan: [[1, 0, 0.7], [0, 1, 0.7], [0, 0, 0]],
  };
  const VISIONS = ['aucun', 'protan', 'deutan', 'tritan'];
  const POLICES = ['standard', 'opendyslexic'];
  const ESPACEMENTS = ['normal', 'large', 'tres-large'];

  /** Matrice 3 x 3 de correction : identité + force x report x (identité - simulation). */
  function correction(vision, force = 1) {
    const s = SIMULER[vision], r = REPORTER[vision];
    return [0, 1, 2].map((i) => [0, 1, 2].map((j) => {
      let v = i === j ? 1 : 0;
      for (let k = 0; k < 3; k++) v += force * r[i][k] * ((k === j ? 1 : 0) - s[k][j]);
      return v;
    }));
  }
  if (typeof module !== 'undefined') module.exports = { SIMULER, correction };
  if (typeof document === 'undefined') return;

  const CLE = 'auroraos-acces';
  const dans = (liste, v) => (liste.includes(v) ? v : liste[0]);
  function propre(v) {
    const o = v && typeof v === 'object' ? v : {};
    const n = Math.round(Number(o.intensite));
    return {
      vision: dans(VISIONS, o.vision), police: dans(POLICES, o.police), espacement: dans(ESPACEMENTS, o.espacement),
      intensite: o.intensite != null && Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : 100,
    };
  }
  function lire() {
    try { return propre(JSON.parse(localStorage.getItem(CLE) || 'null')); } catch { return propre(null); }
  }
  function filtre(a) {
    const NS = 'http://www.w3.org/2000/svg';
    let m = document.getElementById('aurora-matrice');
    if (!m) {
      const svg = document.createElementNS(NS, 'svg'), f = document.createElementNS(NS, 'filter');
      svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('width', '0'); svg.setAttribute('height', '0');
      svg.style.position = 'absolute';
      f.id = 'aurora-vision'; f.setAttribute('color-interpolation-filters', 'linearRGB');
      m = document.createElementNS(NS, 'feColorMatrix'); m.id = 'aurora-matrice'; m.setAttribute('type', 'matrix');
      f.append(m); svg.append(f); document.body.append(svg);
    }
    const l = correction(a.vision, a.intensite / 100).map((r) => `${r.map((x) => x.toFixed(5)).join(' ')} 0 0`);
    m.setAttribute('values', `${l.join('  ')}  0 0 0 1 0`);
  }
  function appliquer(a) {
    const r = document.documentElement;
    r.dataset.police = a.police; r.dataset.espacement = a.espacement;
    const actif = a.vision !== 'aucun' && a.intensite > 0;
    if (!document.body) { document.addEventListener('DOMContentLoaded', () => appliquer(actuel), { once: true }); return; }
    if (actif) filtre(a);
    r.style.filter = actif ? 'url(#aurora-vision)' : '';
  }
  let actuel = lire();
  function choisir(v) {
    actuel = propre({ ...actuel, ...v });
    try { localStorage.setItem(CLE, JSON.stringify(actuel)); } catch { /* stockage indisponible */ }
    appliquer(actuel);
    return { ...actuel };
  }
  window.addEventListener('storage', (e) => { if (e.key === CLE) appliquer(actuel = lire()); });
  appliquer(actuel);
  window.AuroraAcces = { VISIONS, POLICES, ESPACEMENTS, lire: () => ({ ...actuel }), choisir };
})();
