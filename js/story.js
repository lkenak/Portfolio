// Téléphone (direction A, choisie le 2026-12-01) : le récit, une photo par écran, comme des stories.
//   recto : photo + n°, titre, légende ; toucher à droite / à gauche (ou glisser) = suivante / précédente
//   verso : « Notre regard », le texte du groupe en grand, sans cadre
//   entre deux photos : la carte reprend l'écran, la caméra vole au lieu suivant, un grand numéro s'affiche
//   × ou « Plan » : retour à la carte libre (le bouton retour du téléphone fait pareil)
// Portrait : photo en haut, bandeau papier en bas. Paysage : photo carrée à gauche sur toute la hauteur, texte à droite.
// Pas d'import local (contrainte de tools/bundle.py) : tout passe par ctx.

const CSS = `
.st { position: fixed; inset: 0; z-index: 7; display: flex; flex-direction: column; background: #0b0b0b; transition: opacity .35s ease; }
.st[hidden] { display: none; }
.st.out { opacity: 0; pointer-events: none; }
.st-photo { position: relative; flex: 1; min-height: 0; overflow: hidden; }
.st-photo img { width: 100%; height: 100%; object-fit: cover; display: block; transition: opacity .4s ease; }
.st-photo img.load { opacity: 0; }
.st-tap { position: absolute; top: 0; bottom: 0; width: 34%; border: 0; background: none; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.st-prev { left: 0; } .st-next { right: 0; }
.st-full { position: absolute; right: 10px; bottom: 10px; width: 44px; height: 44px; border: 0; background: #0b0b0bb3; color: #fff; font: 500 18px var(--mono); cursor: pointer; }
.st-hint { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); padding: 8px 12px; background: #0b0b0bcc; color: #fff; font: 500 11px var(--mono); letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; pointer-events: none; transition: opacity .6s; }
.st-hint.off { opacity: 0; }
.st-prog { position: absolute; z-index: 2; top: calc(10px + env(safe-area-inset-top)); left: 12px; right: 64px; display: flex; gap: 4px; pointer-events: none; }
.st-prog i { flex: 1; height: 3px; background: #ffffff59; }
.st-prog i.vu { background: #fff; } .st-prog i.cur { background: var(--minium); }
.st-x { position: absolute; z-index: 2; top: calc(env(safe-area-inset-top)); right: 4px; width: 52px; height: 52px; border: 0; background: none; color: #fff; font: 400 28px/1 var(--sans); cursor: pointer; text-shadow: 0 1px 6px #0009; }
.st-band { position: relative; background: var(--paper); color: var(--ink); padding: 14px 16px calc(14px + env(safe-area-inset-bottom)); display: flex; flex-direction: column; }
.st-k { font: 500 11px/1.4 var(--mono); letter-spacing: .06em; text-transform: uppercase; color: var(--ink-3); }
.st-band h2 { margin: 4px 0 6px; font-weight: 780; font-stretch: 72%; font-size: 40px; line-height: .94; text-transform: uppercase; text-wrap: balance; }
.st-band p { margin: 0; font-size: 16px; line-height: 1.42; }
.st-acts { display: flex; gap: 8px; margin-top: 14px; }
.st-acts button { min-height: 52px; border: 1px solid var(--ink); background: none; color: var(--ink); cursor: pointer; font: 500 12px var(--mono); letter-spacing: .06em; text-transform: uppercase; padding: 0 14px; }
.st-acts .pri { flex: 1; background: var(--ink); color: var(--paper); }
.st-acts .sec { min-width: 84px; }
.st-verso .st-k { color: var(--minium); }
.st-verso .st-txt { margin-top: 14px; font-size: 22px; line-height: 1.34; font-stretch: 104%; }
.st-verso .st-txt.todo { font: 400 13px/1.5 var(--mono); color: var(--ink-3); border: 1px dashed var(--rule); padding: 10px; }
.st-verso .st-acts { margin-top: auto; padding-top: 18px; }
.st-legende-sm { margin-top: 18px !important; font-size: 13px !important; color: var(--ink-3); }
/* verso, portrait : la page entière devient papier */
.st.verso { background: var(--paper); }
.st.verso .st-photo { display: none; }
.st.verso .st-band { flex: 1; padding-top: calc(48px + env(safe-area-inset-top)); overflow-y: auto; }
.st.verso .st-prog i { background: #14141426; } .st.verso .st-prog i.vu { background: var(--ink); } .st.verso .st-prog i.cur { background: var(--minium); }
.st.verso .st-x { color: var(--ink); text-shadow: none; }
/* fin de la marche */
.st.fin { background: var(--paper); }
.st.fin .st-photo { display: none; }
.st.fin .st-band { flex: 1; justify-content: center; }
.st.fin .st-band h2 { font-size: 48px; }
.st.fin .st-x { color: var(--ink); text-shadow: none; }
.st.fin .st-prog i { background: var(--ink); }
/* vol entre deux photos : grand numéro sur la carte */
.st-vol { position: fixed; inset: 0; z-index: 6; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; color: #fff; text-shadow: 0 4px 30px #000a; transition: opacity .4s ease; }
.st-vol[hidden] { display: none; }
.st-vol b { font-weight: 800; font-stretch: 70%; font-size: min(46vw, 70vh); line-height: .9; animation: st-grow 2.4s ease-out both; }
.st-vol span { font: 500 12px var(--mono); letter-spacing: .08em; text-transform: uppercase; background: #0b0b0b99; padding: 6px 10px; }
@keyframes st-grow { from { transform: scale(.82); opacity: 0; } 20% { opacity: 1; } to { transform: scale(1); } }
/* photo entière */
.st-zoom { position: fixed; inset: 0; z-index: 9; background: #0b0b0b; display: flex; align-items: center; justify-content: center; }
.st-zoom img { max-width: 100%; max-height: 100%; object-fit: contain; }
.st-zoom span { position: absolute; left: 0; right: 0; bottom: calc(16px + env(safe-area-inset-bottom)); text-align: center; font: 500 11px var(--mono); color: #bbb; letter-spacing: .06em; text-transform: uppercase; }

/* ── paysage : photo carrée à gauche, colonne de texte à droite ── */
@media (orientation: landscape) {
  .st { flex-direction: row; }
  .st-photo { flex: 0 0 min(100dvh, 58vw); }
  .st-photo img { object-fit: contain; }
  .st-band { flex: 1; min-width: 0; overflow-y: auto; padding: calc(30px + env(safe-area-inset-top)) calc(16px + env(safe-area-inset-right)) 12px 18px; }
  .st-band h2 { font-size: 34px; }
  .st-band p { font-size: 15px; }
  .st-acts { margin-top: auto; padding-top: 12px; }
  .st-acts button { min-height: 46px; }
  .st-prog { left: calc(min(100dvh, 58vw) + 18px); right: 60px; top: 14px; }
  .st-prog i { background: #14141426; } .st-prog i.vu { background: var(--ink); } .st-prog i.cur { background: var(--minium); }
  .st-x { color: var(--ink); text-shadow: none; top: 0; }
  .st.verso .st-photo { display: block; }
  .st.verso .st-band { padding-top: 30px; }
  .st-verso .st-txt { font-size: 19px; }
  .st.fin .st-photo { display: none; }
  .st.fin .st-prog { left: 18px; }
}
@media (prefers-reduced-motion: reduce) { .st, .st-photo img, .st-vol { transition: none; } .st-vol b { animation: none; } }
`;

const pad = n => String(n).padStart(2, '0');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export function createStory(ctx) {
  const { POINTS } = ctx, N = POINTS.length;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const el = document.createElement('div');
  el.className = 'st'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Récit photographique');
  el.innerHTML = `
    <div class="st-prog" aria-hidden="true">${'<i></i>'.repeat(N)}</div>
    <button class="st-x" aria-label="Fermer, voir le plan">×</button>
    <div class="st-photo">
      <img alt="">
      <button class="st-tap st-prev" aria-label="Photo précédente"></button>
      <button class="st-tap st-next" aria-label="Photo suivante"></button>
      <button class="st-full" aria-label="Voir la photo entière">⤢</button>
    </div>
    <div class="st-band"></div>`;
  const vol = document.createElement('div');
  vol.className = 'st-vol'; vol.hidden = true; vol.setAttribute('aria-live', 'polite');
  document.body.append(vol, el);
  const $ = s => el.querySelector(s), img = $('.st-photo img'), band = $('.st-band');

  let i = -1, face = 'recto', busy = false, pushed = false, hinted = false, token = 0;
  const isOpen = () => !el.hidden;

  function progress() {
    el.querySelectorAll('.st-prog i').forEach((b, k) => { b.className = face === 'fin' || k < i ? 'vu' : k === i ? 'cur' : ''; });
  }
  function render() {
    el.classList.toggle('verso', face === 'verso');
    el.classList.toggle('fin', face === 'fin');
    progress();
    if (face === 'fin') {
      band.innerHTML = `<div class="st-k">Fin de la marche · ${N} photos</div>
        <h2>Et vous, qu'avez-vous vu&nbsp;?</h2>
        <p>Ce qui dure, ce qui passe : le quartier change pendant qu'on le regarde. Explorez le plan, ou refaites la marche.</p>
        <div class="st-acts"><button class="pri" data-a="plan">Explorer le plan</button><button class="sec" data-a="debut">Revoir</button></div>`;
      return;
    }
    const p = POINTS[i];
    const meta = `${pad(i + 1)} / ${pad(N)} · ${esc(p.lieu)}${p.heure ? ' · ' + esc(p.heure) : ''}`;
    const regardOk = !!p.regard || ctx.brouillon;
    if (face === 'verso') {
      band.innerHTML = `<div class="st-verso" style="display:flex;flex-direction:column;flex:1">
        <div class="st-k">Notre regard · ${pad(i + 1)} ${esc(p.nom)}</div>
        ${p.regard ? `<p class="st-txt">${esc(p.regard)}</p>` : `<p class="st-txt todo">Brouillon (visible seulement en local) : notre interprétation de cette image, à écrire dans data/points.js → regard.</p>`}
        <p class="st-legende-sm">${esc(p.legende)}</p>
        <div class="st-acts"><button class="sec" data-a="recto">↺ La photo</button><button class="pri" data-a="next">${i + 1 < N ? 'Suivante →' : 'Terminer'}</button></div></div>`;
      return;
    }
    band.innerHTML = `<div class="st-k">${meta}</div>
      <h2>${esc(p.nom)}</h2>
      <p>${esc(p.legende)}</p>
      <div class="st-acts">${regardOk ? '<button class="pri" data-a="verso">Notre regard</button>' : `<button class="pri" data-a="next">${i + 1 < N ? 'Suivante →' : 'Terminer'}</button>`}<button class="sec" data-a="plan">Plan</button></div>`;
  }
  function photo() {
    const p = POINTS[i];
    img.classList.add('load');
    img.onload = () => img.classList.remove('load');
    img.alt = `${p.nom} — ${p.legende}`;
    img.style.objectPosition = p.cadrage || 'center';
    img.src = ctx.photoSrc(p);
    if (!hinted) {
      hinted = true;
      const h = document.createElement('div'); h.className = 'st-hint'; h.textContent = '← toucher les bords →';
      $('.st-photo').appendChild(h); setTimeout(() => h.classList.add('off'), 2600); setTimeout(() => h.remove(), 3400);
    }
  }
  function show(k, f = 'recto') {
    i = k; face = f;
    if (face !== 'fin') { photo(); ctx.setCurrent(i); }
    render();
    el.hidden = false; el.classList.remove('out'); ctx.onOpen();
    push();
    band.scrollTop = 0;
  }
  function push() { if (!pushed) { history.pushState({ story: 1 }, ''); pushed = true; } }
  // vol jusqu'au lieu k, la carte en plein écran, puis la photo
  async function flyTo(k) {
    busy = true; push(); ctx.onOpen();
    const my = ++token;
    el.classList.add('out');
    vol.innerHTML = `<b>${pad(k + 1)}</b><span>Vers ${esc(POINTS[k].nom)}</span>`;
    vol.hidden = false;
    ctx.setCurrent(k);
    await Promise.all([ctx.flyToPoint(k, 2200), new Promise(r => setTimeout(r, ctx.reduced ? 0 : 1600))]);
    if (my !== token) return;   // fermé pendant le vol
    vol.hidden = true; busy = false;
    show(k);
  }
  function next() {
    if (busy) return;
    if (face === 'fin') return;
    if (i + 1 >= N) return show(i, 'fin');
    flyTo(i + 1);
  }
  function prev() {
    if (busy) return;
    if (face === 'fin') return show(N - 1);
    if (face === 'verso') return show(i);
    if (i > 0) { ctx.flyToPoint(i - 1, 0); show(i - 1); }
  }
  function hide() {   // vers le plan ; la caméra est déjà sur le lieu
    token++; el.hidden = true; vol.hidden = true; busy = false;
    ctx.onClose(face === 'fin' ? -1 : i);
  }
  function close() { if (pushed) history.back(); else hide(); }   // passe par popstate pour garder l'historique propre
  addEventListener('popstate', () => { if (pushed) { pushed = false; if (isOpen() || busy) hide(); } });

  // gestes et boutons
  $('.st-next').onclick = next;
  $('.st-prev').onclick = prev;
  $('.st-x').onclick = close;
  $('.st-full').onclick = () => {
    const z = document.createElement('div'); z.className = 'st-zoom'; z.setAttribute('role', 'dialog');
    z.innerHTML = `<img alt="${esc(POINTS[i].nom)}" src="${img.src}"><span>Toucher pour revenir</span>`;
    z.onclick = () => z.remove(); document.body.appendChild(z);
  };
  band.addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'verso') show(i, 'verso');
    else if (a === 'recto') show(i);
    else if (a === 'next') next();
    else if (a === 'plan') close();
    else if (a === 'debut') { ctx.flyToPoint(0, 0); show(0); }
  });
  let x0 = 0, y0 = 0;
  el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) dx < 0 ? next() : prev();
  }, { passive: true });
  addEventListener('keydown', e => {
    if (!isOpen()) return;
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'Escape') close();
  });

  return {
    start() { flyTo(0); },
    open(k) { flyTo(k); },
    resume(k) { show(k); },
    get open_() { return isOpen(); },
    get index() { return i; },
    get busy() { return busy; },
  };
}
