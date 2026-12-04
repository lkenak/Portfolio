// Téléphone (direction A, choisie le 2026-12-01) : le récit, une photo par écran, comme des stories.
//   recto : photo + n°, titre, légende ; toucher à droite / à gauche (ou glisser) = suivante / précédente
//   verso : la photo se retourne (carte 3D) et « Notre regard » est écrit au dos du tirage ; toucher le dos = la retourner
//   entre deux photos : la carte reprend l'écran, la caméra vole au lieu suivant, un grand numéro s'affiche
//   × ou « Plan » : retour à la carte libre (le bouton retour du téléphone fait pareil)
// Portrait : photo en haut, bandeau papier en bas. Paysage : photo carrée à gauche sur toute la hauteur, texte à droite.
// Pas d'import local (contrainte de tools/bundle.py) : tout passe par ctx.

const CSS = `
.st { position: fixed; inset: 0; z-index: 7; display: flex; flex-direction: column; background: #0b0b0b; transition: opacity .35s ease; }
.st[hidden] { display: none; }
.st.out { opacity: 0; pointer-events: none; }
.st-photo { position: relative; flex: 1; min-height: 0; overflow: hidden; perspective: 1600px; }
.st-card { position: absolute; inset: 0; transform-style: preserve-3d; transition: transform .75s cubic-bezier(.3, .75, .25, 1); }
.st-front, .st-back { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.st-back { transform: rotateY(180deg); box-shadow: 0 18px 50px #000c; pointer-events: none; cursor: pointer; }
.st-back .dos-in { padding-top: calc(34px + env(safe-area-inset-top)); }
.st.verso .st-card { transform: rotateY(180deg) scale(.93); }
.st.verso .st-front { pointer-events: none; }
.st.verso .st-back { pointer-events: auto; }
.st-ear { position: absolute; left: 0; bottom: 0; z-index: 1; width: 52px; height: 52px; border: 0; padding: 0; cursor: pointer; background: none; }
.st-ear::before { content: ""; position: absolute; left: 0; bottom: 0; width: 34px; height: 34px; background: linear-gradient(to top right, #f2f0ea 50%, transparent 50%); filter: drop-shadow(2px -2px 3px #0008); transition: width .25s, height .25s; }
.st-ear:active::before { width: 40px; height: 40px; }
.st-leg-v { display: none; }
.st-photo img { width: 100%; height: 100%; object-fit: contain; object-position: 50% 100%; display: block; transition: opacity .4s ease; }   /* la photo entière : le cadre carré est celui des photographes */
.st-photo img.load { opacity: 0; }
.st-tap { position: absolute; top: 0; bottom: 0; width: 34%; border: 0; background: none; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.st-prev { left: 0; } .st-next { right: 0; }
.st-full { position: absolute; right: 10px; bottom: 10px; width: 44px; height: 44px; border: 0; background: #0b0b0bb3; color: #fff; font: 500 18px var(--mono); cursor: pointer; }
.st-hint { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); padding: 8px 12px; background: #0b0b0bcc; color: #fff; font: 500 11px var(--mono); letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; pointer-events: none; transition: opacity .6s; }
.st-hint.off { opacity: 0; }
/* progression = la ligne du temps de la marche (9 h 57 → 13 h 37) : chaque photo à son heure, on voit les grappes et le blanc de midi */
.st-prog { position: absolute; z-index: 2; top: calc(14px + env(safe-area-inset-top)); left: 18px; right: 72px; height: 26px; pointer-events: none; }
.st-prog s { position: absolute; left: 0; right: 0; top: 5px; height: 2px; background: #ffffff59; }
.st-prog s.f { right: auto; width: 0; background: #fff; transition: width .6s ease; }
.st-prog i { position: absolute; top: 0; width: 2px; height: 12px; margin-left: -1px; background: #ffffff80; }
.st-prog i.vu { background: #fff; } .st-prog i.cur { z-index: 1; top: -3px; width: 4px; height: 18px; margin-left: -2px; background: var(--minium); }
.st-prog em { position: absolute; top: 14px; font: 500 9.5px var(--mono); font-style: normal; letter-spacing: .04em; color: #ffffffb3; white-space: nowrap; }
.st-prog em.b { right: 0; }
.st.verso .st-prog em { opacity: 0; }
.st-x { position: absolute; z-index: 3; top: calc(6px + env(safe-area-inset-top)); right: 8px; width: 48px; height: 48px; border: 0; background: #0b0b0bcc; color: #fff; font: 400 26px/1 var(--sans); cursor: pointer; }
.st-band { position: relative; background: var(--paper); color: var(--ink); padding: 14px 16px calc(14px + env(safe-area-inset-bottom)); display: flex; flex-direction: column; }
.st-k { font: 500 11px/1.4 var(--mono); letter-spacing: .06em; text-transform: uppercase; color: var(--ink-3); }
.st-band h2 { margin: 4px 0 6px; font-weight: 780; font-stretch: 72%; font-size: 40px; line-height: .94; text-transform: uppercase; text-wrap: balance; }
.st-band p { margin: 0; font-size: 16px; line-height: 1.42; }
.st-acts { display: flex; gap: 8px; margin-top: 14px; }
.st-acts button { min-height: 52px; border: 1px solid var(--ink); background: none; color: var(--ink); cursor: pointer; font: 500 12px var(--mono); letter-spacing: .06em; text-transform: uppercase; padding: 0 14px; }
.st-acts .pri { flex: 1; background: var(--ink); color: var(--paper); }
.st-acts .sec { min-width: 84px; }
.st-verso .st-k { color: var(--minium); }
/* fin de la marche */
.st.fin { background: var(--paper); }
.st.fin .st-photo { display: none; }
.st.fin .st-band { flex: 1; justify-content: center; }
.st.fin .st-band h2 { font-size: 48px; }
.st-carnet { margin-top: 18px; min-height: 52px; display: flex; align-items: center; justify-content: center; gap: 8px; background: var(--ink); color: var(--paper); font: 500 12px var(--mono); letter-spacing: .06em; text-transform: uppercase; text-decoration: none; }
.st-carnet + .st-acts { margin-top: 8px; } .st-carnet + .st-acts button { flex: 1; }
.st.fin .st-x { background: var(--ink); color: var(--paper); }
.st.fin .st-prog s { background: var(--rule); } .st.fin .st-prog s.f { background: var(--ink); }
.st.fin .st-prog i { background: var(--ink); } .st.fin .st-prog em { color: var(--ink-3); }
@media (orientation: portrait) { .st-full { display: none; } }   /* en portrait, la photo est déjà entière, bord à bord */
/* vol entre deux photos : grand numéro sur la carte */
.st-vol { position: fixed; inset: 0; z-index: 6; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; color: #fff; text-shadow: 0 4px 30px #000a; transition: opacity .4s ease; }
.st-vol[hidden] { display: none; }
.st-vol b { font-weight: 800; font-stretch: 70%; font-size: min(26vw, 40vh); line-height: .9; font-variant-numeric: tabular-nums; white-space: nowrap; }
.st-vol span { margin-top: 10px; font: 500 12px var(--mono); letter-spacing: .08em; text-transform: uppercase; background: #0b0b0b99; padding: 6px 10px; }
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
  .st-prog s { background: var(--rule); } .st-prog s.f { background: var(--ink); }
  .st-prog i { background: var(--rule); } .st-prog i.vu { background: var(--ink); } .st-prog i.cur { background: var(--minium); }
  .st-prog em { display: none; }
  .st-photo img { object-position: 50% 50%; }
  .st-x { background: var(--ink); color: var(--paper); top: 6px; }
  .st-back .dos-in { padding-top: clamp(18px, 4vmin, 34px); }
  .st-leg-v { display: block; color: var(--ink-3); }
  .st.fin .st-photo { display: none; }
  .st.fin .st-prog { left: 18px; }
}
@media (prefers-reduced-motion: reduce) { .st, .st-photo img, .st-vol, .st-card { transition: none; } }
`;

const pad = n => String(n).padStart(2, '0');

export function createStory(ctx) {
  const { POINTS, esc } = ctx, N = POINTS.length;
  // position de chaque photo sur la ligne du temps de la marche
  const T = POINTS.map(p => ctx.minutes(p.heure)), t0 = T[0], t1 = T[N - 1];
  const at = k => (t1 > t0 && T[k] != null) ? ((T[k] - t0) / (t1 - t0)) * 100 : (k / (N - 1)) * 100;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const el = document.createElement('div');
  el.className = 'st'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Récit photographique');
  el.innerHTML = `
    <div class="st-prog" aria-hidden="true"><s></s><s class="f"></s>${POINTS.map((p, k) => `<i style="left:${at(k).toFixed(2)}%"></i>`).join('')}<em>${esc(POINTS[0].heure)}</em><em class="b">${esc(POINTS[N - 1].heure)}</em></div>
    <button class="st-x" aria-label="Fermer, voir le plan">×</button>
    <div class="st-photo"><div class="st-card">
      <div class="st-front">
        <img alt="">
        <button class="st-tap st-prev" aria-label="Photo précédente"></button>
        <button class="st-tap st-next" aria-label="Photo suivante"></button>
        <button class="st-full" aria-label="Voir la photo en grand">⤢</button>
        <button class="st-ear" aria-label="Retourner la photo : notre regard"></button>
      </div>
      <div class="st-back dos" aria-hidden="true"></div>
    </div></div>
    <div class="st-band"></div>`;
  const vol = document.createElement('div');
  vol.className = 'st-vol'; vol.hidden = true; vol.setAttribute('aria-live', 'polite');
  document.body.append(vol, el);
  const $ = s => el.querySelector(s), img = $('.st-photo img'), band = $('.st-band'), back = $('.st-back'), ear = $('.st-ear');

  let i = -1, face = 'recto', busy = false, pushed = false, hinted = false, token = 0;
  const isOpen = () => !el.hidden;

  function progress() {
    el.querySelectorAll('.st-prog i').forEach((b, k) => { b.className = face === 'fin' || k < i ? 'vu' : k === i ? 'cur' : ''; });
    el.querySelector('.st-prog .f').style.width = (face === 'fin' ? 100 : at(Math.max(0, i))) + '%';
  }
  function render() {
    el.classList.toggle('verso', face === 'verso');
    el.classList.toggle('fin', face === 'fin');
    progress();
    if (face === 'fin') {
      band.innerHTML = `<div class="st-k">Fin de la marche · ${N} photos · ${esc(POINTS[0].heure)} → ${esc(POINTS[N - 1].heure)}</div>
        <h2>Ici, rien ne dure tout seul.</h2>
        <p>${esc(ctx.FIN_TXT)}</p>
        <a class="st-carnet" href="carnet.html">Notre carnet de route <span aria-hidden="true">→</span></a>
        <div class="st-acts"><button data-a="plan">Explorer le plan</button><button data-a="debut">Revoir</button></div>`;
      return;
    }
    const p = POINTS[i];
    const meta = `${pad(i + 1)} / ${pad(N)} · ${esc(p.lieu)}${p.heure ? ' · ' + esc(p.heure) : ''}`;
    const regardOk = !!p.regard || ctx.brouillon;
    ear.hidden = !regardOk;
    back.setAttribute('aria-hidden', face !== 'verso');
    if (back.dataset.i != i) { back.innerHTML = regardOk ? ctx.versoHTML(p, i, N) : ''; back.dataset.i = i; back.scrollTop = 0; }
    if (face === 'verso') {
      band.innerHTML = `<div class="st-k" style="color:var(--minium)">Notre regard · ${pad(i + 1)} / ${pad(N)}</div>
        <h2>${esc(p.nom)}</h2>
        <p class="st-leg-v">${esc(p.legende)}</p>
        <div class="st-acts"><button class="sec" data-a="recto">↺ La photo</button><button class="pri" data-a="next">${i + 1 < N ? 'Suivante →' : 'Terminer'}</button></div>`;
      return;
    }
    band.innerHTML = `<div class="st-k">${meta}</div>
      <h2>${esc(p.nom)}</h2>
      <p>${esc(p.legende)}</p>
      <div class="st-acts">${regardOk ? '<button class="pri" data-a="verso">↻ Notre regard</button>' : `<button class="pri" data-a="next">${i + 1 < N ? 'Suivante →' : 'Terminer'}</button>`}<button class="sec" data-a="plan">Plan</button></div>`;
  }
  function photo() {
    const p = POINTS[i];
    img.classList.add('load');
    img.onload = () => img.classList.remove('load');
    img.alt = `${p.nom} — ${p.legende}`;
    img.style.objectPosition = p.cadrage || '';
    img.src = ctx.photoSrc(p);
    if (!hinted) {
      hinted = true;
      const h = document.createElement('div'); h.className = 'st-hint'; h.textContent = '← toucher les bords →';
      $('.st-front').appendChild(h); setTimeout(() => h.classList.add('off'), 2600); setTimeout(() => h.remove(), 3400);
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
  function flip(f) { face = f; render(); }   // recto ⇄ verso : la carte tourne, la photo ne se recharge pas
  function push() { if (!pushed) { history.pushState({ story: 1 }, ''); pushed = true; } }
  // vol jusqu'au lieu k, la carte en plein écran, puis la photo
  // le vol est l'horloge de la marche : il dure selon l'écart réel entre les deux photos (1 min ≈ 1,6 s, 1 h 37 ≈ 6 s),
  // et l'heure défile de la photo précédente à la suivante. Sans carte (ou mouvement réduit) : pas de vol, la photo suivante.
  async function flyTo(k) {
    if (!ctx.hasMap() || ctx.reduced) { ctx.setCurrent(k); push(); return show(k); }
    busy = true; push(); ctx.onOpen();
    const my = ++token;
    el.classList.add('out');
    const a = T[k - 1] ?? T[k], b = T[k] ?? a, d = Math.max(0, b - a);
    const ms = Math.round(Math.min(6000, 1400 + 900 * Math.log2(1 + d)));
    const dt = ctx.plusTard(k);
    vol.innerHTML = `<b></b><span>Vers ${pad(k + 1)} · ${esc(POINTS[k].nom)}${dt ? ' · ' + esc(dt) : ''}</span>`;
    const clock = vol.querySelector('b'), hm = m => `${Math.floor(m / 60)} h ${pad(m % 60)}`;
    clock.textContent = hm(a);
    vol.hidden = false;
    ctx.setCurrent(k);
    const t0 = performance.now();
    const tick = now => { if (my !== token || vol.hidden) return; const f = Math.min(1, (now - t0) / (ms * .85)); clock.textContent = hm(Math.round(a + d * f)); if (f < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    await Promise.all([ctx.flyToPoint(k, ms), new Promise(r => setTimeout(r, ms))]);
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
    if (face === 'verso') return flip('recto');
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
  ear.onclick = () => flip('verso');
  back.onclick = () => { if (face === 'verso') flip('recto'); };
  $('.st-full').onclick = () => {
    const z = document.createElement('div'); z.className = 'st-zoom'; z.setAttribute('role', 'dialog');
    z.innerHTML = `<img alt="${esc(POINTS[i].nom)}" src="${img.src}"><span>Toucher pour revenir</span>`;
    z.onclick = () => z.remove(); document.body.appendChild(z);
  };
  band.addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'verso') flip('verso');
    else if (a === 'recto') flip('recto');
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
