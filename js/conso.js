// Compteur indicatif, par mois et propre à ce navigateur : nombre de chargements de la carte Google 3D
// (Maps JavaScript API, facturée au chargement de carte). Le total réel et le tarif sont dans la console Google Cloud.
// L'ancien compteur (sessions 3D Tiles + tuiles Street View) est dans ~/ProjetMap-backup-2026-12-01.tgz.

const KEY = 'gmapsConso3';

export function createConso(panelEl) {
  const month = new Date().toISOString().slice(0, 7);
  let c = { month, map3d: 0 };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s?.month === month) c = { ...c, ...s }; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {} };
  function render() {
    if (!panelEl) return;
    panelEl.innerHTML = `
      <div class="cz-row"><span>Cartes 3D chargées</span><span></span><b>${c.map3d.toLocaleString('fr-FR')}</b></div>
      <div class="cz-note">Mois ${month}, ce navigateur seulement. Total réel et tarif : console Google Cloud → Google Maps Platform → Métriques.</div>`;
  }
  render();
  return { count: (k, n = 1) => { c[k] = (c[k] || 0) + n; save(); render(); }, get: () => ({ ...c }) };
}
