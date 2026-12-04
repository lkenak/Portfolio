// Mise en scène « Photo + fiche », en trois temps :
//   1. la carte (en couleur) s'éteint en noir et blanc, puis la photo apparaît seule ;
//   2. la légende factuelle arrive juste après ;
//   3. « Notre regard » est écrit au dos du tirage : au clic, la photo se retourne (carte 3D).

let root = null, styled = false, timer = 0, opener = null;

const CSS = `
.ph { position: fixed; inset: 0; display: grid; grid-template-columns: minmax(0, 1fr) 380px; background: color-mix(in srgb, var(--paper) 78%, transparent); }
.ph-view { position: relative; min-width: 0; display: flex; align-items: center; justify-content: flex-end; padding: 56px 28px 96px 40px; }
.ph-frame { position: relative; max-width: 100%; max-height: 100%; min-height: 0; display: flex; perspective: 1800px; }
.ph-card { position: relative; display: flex; max-width: 100%; transform-style: preserve-3d; transition: transform .8s cubic-bezier(.3, .75, .25, 1); }
.ph-front { position: relative; display: flex; background: var(--panel); padding: 10px; box-shadow: 0 1px 0 var(--rule); backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.ph-back { position: absolute; inset: 0; transform: rotateY(180deg); backface-visibility: hidden; -webkit-backface-visibility: hidden; box-shadow: 0 24px 60px #0005; cursor: pointer; pointer-events: none; }
.ph.flip .ph-card { transform: rotateY(180deg); }
.ph.flip .ph-front { pointer-events: none; }
.ph.flip .ph-back { pointer-events: auto; }
.ph-back .v-txt { font-size: clamp(16px, 1.5vw, 21px); }
.ph-ear { position: absolute; right: 0; bottom: 0; width: 44px; height: 44px; border: 0; padding: 0; background: none; cursor: pointer; }
.ph-ear::before { content: ""; position: absolute; right: 0; bottom: 0; width: 26px; height: 26px; background: linear-gradient(to top left, #f2f0ea 50%, transparent 50%); filter: drop-shadow(-2px -2px 3px #0006); transition: width .25s, height .25s; }
.ph-ear:hover::before, .ph-ear:focus-visible::before { width: 40px; height: 40px; }
.ph-frame img { display: block; max-width: 100%; max-height: calc(100vh - 200px); object-fit: contain; }
.ph-empty { width: min(560px, 100%); aspect-ratio: 1; display: grid; place-items: center; text-align: center; font: 400 12px/1.6 var(--mono); color: var(--ink-3);
  background: repeating-linear-gradient(-45deg, transparent 0 11px, var(--rule) 11px 12px); }
.ph-side { display: flex; flex-direction: column; justify-content: center; gap: 12px; padding: 24px 28px 90px 0; overflow-y: auto; }
.ph-close { position: absolute; top: 16px; right: 16px; z-index: 2; width: 40px; height: 40px; border: 1px solid var(--ink); background: var(--paper); color: var(--ink); font-size: 18px; cursor: pointer; }
.ph-close:focus-visible { outline: 3px solid var(--ink); outline-offset: 2px; }

/* les trois temps : photo, puis légende ; le regard attend le clic */
.ph .ph-frame, .ph .ph-empty { opacity: 0; transform: translateY(6px); transition: opacity .9s ease, transform .9s ease; }
.ph .ph-side > * { opacity: 0; transition: opacity .7s ease; }
.ph.t1 .ph-frame, .ph.t1 .ph-empty { opacity: 1; transform: none; }
.ph.t2 .ph-side > * { opacity: 1; }

/* la carte s'éteint quand une fiche est ouverte */
#carte { transition: filter 1.1s ease; }
body[data-open="photo"] #carte { filter: grayscale(1) brightness(.92); }
body[data-open="photo"] .head .sub, body[data-open="photo"] #pins { visibility: hidden; }

/* agrandir la photo (téléphone surtout) */
.ph-frame img { cursor: zoom-in; }
.ph-zoom { position: fixed; inset: 0; z-index: 8; background: #0b0b0b; display: flex; align-items: center; justify-content: center; cursor: zoom-out; touch-action: pinch-zoom; }
.ph-zoom img { max-width: 100%; max-height: 100%; object-fit: contain; }
.ph-zoom span { position: absolute; left: 0; right: 0; bottom: calc(14px + env(safe-area-inset-bottom)); text-align: center; font: 500 11px var(--mono); color: #bbb; letter-spacing: .06em; text-transform: uppercase; }
.ph-hint { display: none; }

/* ── téléphone, portrait : une colonne qui défile, photo bord à bord ── */
@media (max-width: 760px) {
  .ph { display: block; overflow-y: auto; overscroll-behavior: contain; background: var(--paper); }
  .ph-view { display: block; padding: 0; background: #0b0b0b; }
  .ph-frame { justify-content: center; } .ph-front { padding: 0; box-shadow: none; background: #0b0b0b; }
  .ph-frame img { width: 100%; max-height: 64dvh; }
  .ph-empty { width: 100%; }
  .ph-side { display: block; padding: 0 0 calc(96px + env(safe-area-inset-bottom)); }
  .ph-side > * + * { margin-top: 0; }
  .ph-side .fiche { width: 100%; border-left: 0; border-right: 0; border-top: 0; }
  .ph-side .fiche { padding: 18px 16px 8px; }
  .ph-side .fiche h2 { font-size: 34px; }
  .ph-side .fiche .f-legende { font-size: 16.5px; }
  .ph-close { position: fixed; top: calc(10px + env(safe-area-inset-top)); right: 10px; width: 48px; height: 48px; font-size: 22px; }
  .ph-hint { display: block; position: absolute; left: 50%; bottom: 10px; transform: translateX(-50%); padding: 5px 10px; background: #0b0b0bcc; color: #eee;
    font: 500 10.5px var(--mono); letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; pointer-events: none; transition: opacity .6s; }
  .ph-hint.off { opacity: 0; }
  .ph .ph-frame, .ph .ph-empty { transform: none; }
  .ph.sw-l .ph-frame { animation: sw-l .35s ease; } .ph.sw-r .ph-frame { animation: sw-r .35s ease; }
  body[data-open="photo"] .desk { display: none; }
}
@keyframes sw-l { from { transform: translateX(40px); opacity: .2; } } @keyframes sw-r { from { transform: translateX(-40px); opacity: .2; } }
/* ── téléphone, paysage : photo à gauche sur toute la hauteur, texte à droite ── */
@media (max-height: 500px) and (orientation: landscape) {
  .ph { grid-template-columns: minmax(0, 1fr) min(420px, 45vw); background: var(--paper); }
  .ph-view { padding: 0; background: #0b0b0b; height: 100dvh; }
  .ph-frame { height: 100%; width: 100%; align-items: center; justify-content: center; } .ph-front { padding: 0; box-shadow: none; background: #0b0b0b; }
  .ph-frame img { max-height: 100dvh; }
  .ph-side { display: block; height: 100dvh; padding: 64px 12px calc(76px + env(safe-area-inset-bottom)); }
  .ph-side .fiche { width: 100%; }
  .ph-close { position: fixed; top: 8px; right: 12px; width: 48px; height: 48px; }
}
@media (prefers-reduced-motion: reduce) {
  .ph .ph-frame, .ph .ph-empty, .ph .ph-side > *, #carte, .ph-card { transition: none; }
}`;

let hinted = false;
function frame(p, src, verso) {
  const view = root.querySelector('.ph-view');
  view.innerHTML = `<div class="ph-frame"><div class="ph-card">
    <div class="ph-front"><img alt="${p.nom} — ${p.legende || ''}">${hinted ? '' : '<span class="ph-hint">← glisser · toucher pour agrandir →</span>'}${verso ? '<button class="ph-ear" aria-label="Retourner la photo : notre regard" title="Retourner la photo"></button>' : ''}</div>
    ${verso ? `<div class="ph-back dos" aria-hidden="true">${verso}</div>` : ''}</div></div>`;
  if (!hinted) { hinted = true; setTimeout(() => view.querySelector('.ph-hint')?.classList.add('off'), 3200); }
  const img = view.querySelector('img');
  img.onclick = () => zoom(img.src, p.nom);
  img.onerror = () => { view.querySelector('.ph-frame').outerHTML = `<div class="ph-empty"><div>${p.nom}<br>Photo introuvable : photos/${p.id}.jpg</div></div>`; };
  img.src = src;
}

// photo en plein écran : un toucher pour fermer
function zoom(src, nom) {
  const z = document.createElement('div');
  z.className = 'ph-zoom'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-label', nom);
  z.innerHTML = `<img alt="${nom}" src="${src}"><span>Toucher pour revenir · tourner le téléphone pour agrandir</span>`;
  z.onclick = () => z.remove();
  document.body.appendChild(z);
}
// glisser horizontalement sur la fiche = photo précédente / suivante
function swipe(el, ctx) {
  let x0 = 0, y0 = 0, t0 = 0;
  el.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); }, { passive: true });
  el.addEventListener('touchend', e => {
    const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5 || Date.now() - t0 > 700) return;
    el.classList.remove('sw-l', 'sw-r'); void el.offsetWidth; el.classList.add(dx < 0 ? 'sw-l' : 'sw-r');
    ctx.step(dx < 0 ? 1 : -1);
  }, { passive: true });
}

export default {
  id: 'photo',
  label: 'Photo + fiche',
  show(ctx, i) {
    if (!styled) { const st = document.createElement('style'); st.id = 'mode-photo'; st.textContent = CSS; document.head.appendChild(st); styled = true; }
    if (!root) {
      root = document.createElement('div');
      root.className = 'ph';
      root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'fiche-titre');
      root.innerHTML = `<div class="ph-view"></div><div class="ph-side"></div><button class="ph-close" aria-label="Fermer">×</button>`;
      root.querySelector('.ph-close').onclick = () => ctx.close();
      swipe(root, ctx);
    }
    const fresh = !root.isConnected;
    const suite = document.activeElement?.classList?.contains('f-suite');
    if (fresh) { opener = document.activeElement; ctx.stage.appendChild(root); }
    const p = ctx.POINTS[i];
    const side = root.querySelector('.ph-side');
    side.innerHTML = ctx.cartelHTML(p, i, ctx.POINTS.length);
    const btn = side.querySelector('.f-regard-btn');
    side.querySelector('.f-carte').onclick = () => ctx.close(false);   // la caméra est déjà sur le lieu
    side.querySelector('.f-suite').onclick = () => ctx.step(1);
    root.scrollTop = 0;
    setTimeout(() => (suite ? side.querySelector('.f-suite') : fresh ? root.querySelector('.ph-close') : null)?.focus({ preventScroll: true }), 50);
    root.classList.remove('flip');
    frame(p, ctx.photoSrc(p), btn ? ctx.versoHTML(p, i, ctx.POINTS.length) : '');
    // retourner le tirage : bouton de la fiche, coin corné de la photo, ou clic sur le dos
    const turn = on => {
      root.classList.toggle('flip', on);
      btn?.setAttribute('aria-pressed', on);
      if (btn) btn.querySelector('.f-r-txt').textContent = on ? 'La photo' : 'Notre regard';
      root.querySelector('.ph-back')?.setAttribute('aria-hidden', !on);
    };
    if (btn) {
      btn.onclick = () => turn(!root.classList.contains('flip'));
      root.querySelector('.ph-ear').onclick = e => { e.stopPropagation(); turn(true); };
      root.querySelector('.ph-back').onclick = () => turn(false);
    }
    // enchaînement : la carte passe en noir et blanc (CSS), puis la photo, puis la légende
    clearTimeout(timer);
    root.classList.remove('t1', 't2');
    const d = ctx.reduced ? 0 : fresh ? 700 : 150;
    timer = setTimeout(() => { root.classList.add('t1'); timer = setTimeout(() => root.classList.add('t2'), ctx.reduced ? 0 : 900); }, d);
    ctx.flyTo(i);
  },
  hide(ctx) { clearTimeout(timer); root?.remove(); if (opener?.isConnected) opener.focus({ preventScroll: true }); opener = null; },
};
