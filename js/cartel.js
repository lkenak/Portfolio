// Fiche d'un lieu, en trois temps : la photo (dans modes/photo.js), la légende factuelle, puis « Notre regard » au clic.
// L'ancien cartel d'inventaire (n° AM-2026, matériaux, « ce que le lieu affiche ») est dans ~/ProjetMap-backup-2026-12-01.tgz.

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const DATE = '6 novembre 2026';

export const photoSrc = p => p.photo || `photos/${p.id}.jpg`;

export function cartelHTML(p, i, n) {
  const num = `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
  return `
  <article class="fiche" aria-label="${esc(p.nom)}">
    <p class="f-num">${num}</p>
    <h2>${esc(p.nom)}</h2>
    <p class="f-legende">${esc(p.legende)}</p>
    <p class="f-meta">${esc(p.lieu)} · ${DATE}${p.heure ? ', ' + esc(p.heure) : ''}</p>
    <button class="f-carte">Voir le lieu sur la carte <span aria-hidden="true">↗</span></button>
    ${p.regard || window.BROUILLON ? `<button class="f-regard-btn" aria-pressed="false">Notre regard <span aria-hidden="true">↻</span></button>` : ''}
  </article>`;
}

// Dos du tirage : « Notre regard », écrit au verso de la photo comme au dos d'un vrai tirage (tampon, texte, signature).
// Partagé par la fiche PC (modes/photo.js) et le récit téléphone (story.js) ; styles .dos dans dev.html.
export function versoHTML(p, i, n) {
  const pad = k => String(k).padStart(2, '0');
  const txt = p.regard
    ? `<p class="v-txt">${esc(p.regard)}</p>`
    : `<p class="v-txt v-todo">Brouillon : notre interprétation de cette image, à écrire dans data/points.js → regard.</p>`;
  return `<div class="dos-in">
    <p class="v-stamp">N° ${pad(i + 1)} / ${pad(n)}<br>6.11.2026${p.heure ? ' · ' + esc(p.heure) : ''}</p>
    <p class="v-k">Notre regard</p>
    ${txt}
    <p class="v-sig">— ${esc(p.nom)}, ${esc(p.lieu)}</p>
  </div>`;
}
