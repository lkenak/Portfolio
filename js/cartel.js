// Fiche d'un lieu, en trois temps : la photo (dans modes/photo.js), la légende factuelle, puis « Notre regard » au clic.
// L'ancien cartel d'inventaire (n° AM-2026, matériaux, « ce que le lieu affiche ») est dans ~/ProjetMap-backup-2026-12-01.tgz.

// échappement HTML + typographie française : espaces insécables avant : ; ? ! », après «, et dans les heures (8 h 57)
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  .replace(/« /g, '« ').replace(/ ([»:;?!])/g, ' $1').replace(/(\d) h (\d)/g, '$1 h $2');
const DATE = '6 novembre 2026';
export const GROUPE = 'Alban, Antoine, Hugo, Sofiane';
// fin de la marche (PC et téléphone) : la réponse, puis ce qu'elle laisse ouvert
export const FIN_TXT = "La pierre dure parce qu'on la restaure. « J'ai faim » dure parce que personne ne répond. Sur ce site, c'est nous qui le faisons durer.";

export const photoSrc = p => p.photo || `photos/${p.id}.jpg`;

export function cartelHTML(p, i, n) {
  const num = `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
  const last = i + 1 >= n;
  return `
  <article class="fiche" aria-label="${esc(p.nom)}">
    <p class="f-num">${num}</p>
    <h2 id="fiche-titre">${esc(p.nom)}</h2>
    <p class="f-legende">${esc(p.legende)}</p>
    <p class="f-meta">${esc(p.lieu)} · ${DATE}${p.heure ? ', ' + esc(p.heure) : ''}</p>
    ${p.regard || window.BROUILLON ? `<button class="f-regard-btn" aria-pressed="false"><span class="f-r-txt">Notre regard</span> <span class="f-r-ico" aria-hidden="true">↻</span></button>` : ''}
    <div class="f-acts">
      <button class="f-carte">Voir le lieu sur la carte <span aria-hidden="true">↗</span></button>
      <button class="f-suite">${last ? 'Terminer' : 'Suivante'} <span aria-hidden="true">→</span></button>
    </div>
  </article>`;
}

// Dos du tirage : « Notre regard », écrit au verso de la photo comme au dos d'un vrai tirage (tampon, texte, « qui fait durer ? », signature).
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
    ${p.soin ? `<p class="v-soin"><b>Qui fait durer&nbsp;?</b> ${esc(p.soin)}</p>` : ''}
    <p class="v-sig">— ${GROUPE} · ${esc(p.nom)}</p>
  </div>`;
}
