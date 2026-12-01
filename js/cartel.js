// Fiche d'un lieu, en trois temps : la photo (dans modes/photo.js), la légende factuelle, puis « Notre regard » au clic.
// L'ancien cartel d'inventaire (n° AM-2026, matériaux, « ce que le lieu affiche ») est dans ~/ProjetMap-backup-2026-12-01.tgz.

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const DATE = '6 novembre 2026';

export const photoSrc = p => p.photo || `photos/${p.id}.jpg`;

export function cartelHTML(p, i, n) {
  const num = `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
  const regard = p.regard
    ? `<p class="f-regard-txt">${esc(p.regard)}</p>`
    : `<p class="f-regard-txt f-todo">À écrire par le groupe : notre interprétation de cette image.</p>`;
  return `
  <article class="fiche" aria-label="${esc(p.nom)}">
    <p class="f-num">${num}</p>
    <h2>${esc(p.nom)}</h2>
    <p class="f-legende">${esc(p.legende)}</p>
    <p class="f-meta">${esc(p.lieu)} · ${DATE}${p.heure ? ', ' + esc(p.heure) : ''}</p>
    <button class="f-carte">Voir le lieu sur la carte <span aria-hidden="true">↗</span></button>
    ${p.regard || window.BROUILLON ? `<button class="f-regard-btn" aria-expanded="false" aria-controls="f-regard-${i}">Notre regard <i aria-hidden="true"></i></button>
    <div class="f-regard" id="f-regard-${i}" hidden>${regard}</div>` : ''}
  </article>`;
}
