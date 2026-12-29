/* Choix du thème et de l'opacité des fenêtres, gardés dans le navigateur. Licence MIT.
 *   AuroraThemes.choisir({ theme: 'nuit' });
 *   AuroraThemes.choisir({ opacite: 40 });   // de 15 à 100 %
 * À charger dans <head>, pour que le thème soit en place avant le premier affichage. */
'use strict';
(() => {
  const CLE = 'auroraos-themes';
  const THEMES = ['violet', 'nuit', 'aube', 'emeraude', 'contraste'];
  const DEFAUT = { theme: 'violet', opacite: 58 };

  function propre(v) {
    const o = v && typeof v === 'object' ? v : {};
    const n = Math.round(Number(o.opacite));
    return {
      theme: THEMES.includes(o.theme) ? o.theme : DEFAUT.theme,
      opacite: o.opacite != null && Number.isFinite(n) ? Math.max(15, Math.min(100, n)) : DEFAUT.opacite,
    };
  }
  function lire() {
    try { return propre(JSON.parse(localStorage.getItem(CLE) || 'null')); } catch { return propre(null); }
  }
  function appliquer(a) {
    const r = document.documentElement;
    r.dataset.theme = a.theme;
    // Le contraste élevé reste toujours opaque : la lisibilité passe avant l'effet.
    r.style.setProperty('--opacite', a.theme === 'contraste' ? '100%' : `${a.opacite}%`);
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
  window.AuroraThemes = { THEMES, lire: () => ({ ...actuel }), choisir };
})();
