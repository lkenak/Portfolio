// Écran « Présenter » (soutenance, PC sur vidéoprojecteur) : QR code géant + adresse du site, à faire scanner par l'amphi.
// Ouverture : bouton du pupitre, touche Q, ou l'adresse dimitrijevic.fr/#qr. Fermeture : ×, Échap, Q.
// → / Espace / Entrée : enchaîne sur carnet.html?soutenance (la version courte du carnet).
// QR généré une fois (segno, correction M) pour https://dimitrijevic.fr : aucun réseau ni bibliothèque au moment de projeter.
// Pas d'import local (contrainte de tools/bundle.py).

const URL_TXT = 'dimitrijevic.fr';
const QR_N = 25;
const QR_D = 'M0 0h7v1h-7zM8 0h1v1h-1zM10 0h2v1h-2zM13 0h1v1h-1zM18 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h2v1h-2zM13 1h2v1h-2zM16 1h1v1h-1zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM11 2h1v1h-1zM13 2h3v1h-3zM18 2h1v1h-1zM20 2h3v1h-3zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM10 3h1v1h-1zM13 3h2v1h-2zM18 3h1v1h-1zM20 3h3v1h-3zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM14 4h1v1h-1zM18 4h1v1h-1zM20 4h3v1h-3zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h2v1h-2zM11 5h2v1h-2zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h7v1h-7zM9 7h3v1h-3zM14 7h2v1h-2zM0 8h1v1h-1zM2 8h1v1h-1zM6 8h2v1h-2zM10 8h2v1h-2zM16 8h1v1h-1zM19 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM1 9h5v1h-5zM7 9h1v1h-1zM9 9h1v1h-1zM15 9h2v1h-2zM18 9h2v1h-2zM21 9h1v1h-1zM23 9h2v1h-2zM0 10h2v1h-2zM5 10h2v1h-2zM10 10h3v1h-3zM14 10h2v1h-2zM17 10h1v1h-1zM19 10h4v1h-4zM24 10h1v1h-1zM2 11h2v1h-2zM7 11h2v1h-2zM11 11h2v1h-2zM14 11h1v1h-1zM17 11h1v1h-1zM19 11h1v1h-1zM21 11h1v1h-1zM0 12h2v1h-2zM4 12h4v1h-4zM9 12h2v1h-2zM14 12h1v1h-1zM16 12h1v1h-1zM18 12h2v1h-2zM24 12h1v1h-1zM7 13h1v1h-1zM10 13h1v1h-1zM13 13h1v1h-1zM15 13h2v1h-2zM18 13h2v1h-2zM23 13h2v1h-2zM0 14h2v1h-2zM3 14h1v1h-1zM5 14h2v1h-2zM9 14h3v1h-3zM15 14h2v1h-2zM21 14h2v1h-2zM24 14h1v1h-1zM3 15h1v1h-1zM9 15h1v1h-1zM15 15h1v1h-1zM17 15h1v1h-1zM19 15h3v1h-3zM0 16h3v1h-3zM5 16h2v1h-2zM8 16h5v1h-5zM15 16h6v1h-6zM23 16h1v1h-1zM8 17h3v1h-3zM12 17h1v1h-1zM15 17h2v1h-2zM20 17h1v1h-1zM24 17h1v1h-1zM0 18h7v1h-7zM8 18h1v1h-1zM12 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM24 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM9 19h1v1h-1zM11 19h2v1h-2zM15 19h2v1h-2zM20 19h1v1h-1zM23 19h2v1h-2zM0 20h1v1h-1zM2 20h3v1h-3zM6 20h1v1h-1zM12 20h1v1h-1zM15 20h6v1h-6zM24 20h1v1h-1zM0 21h1v1h-1zM2 21h3v1h-3zM6 21h1v1h-1zM14 21h1v1h-1zM17 21h1v1h-1zM20 21h1v1h-1zM22 21h2v1h-2zM0 22h1v1h-1zM2 22h3v1h-3zM6 22h1v1h-1zM8 22h1v1h-1zM11 22h2v1h-2zM14 22h1v1h-1zM16 22h2v1h-2zM19 22h3v1h-3zM23 22h2v1h-2zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM15 23h2v1h-2zM18 23h3v1h-3zM0 24h7v1h-7zM8 24h2v1h-2zM11 24h4v1h-4zM16 24h1v1h-1zM18 24h1v1h-1zM21 24h1v1h-1zM24 24h1v1h-1z';

const CSS = `
.pr { position: fixed; inset: 0; z-index: 20; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 6vw;
  padding: 6vh 7vw; background: color-mix(in srgb, var(--paper) 94%, transparent); backdrop-filter: blur(6px) grayscale(1); color: var(--ink); }
.pr[hidden] { display: none; }
.pr-txt { min-width: 0; display: flex; flex-direction: column; gap: 3.2vh; }
.pr-k { margin: 0; font: 500 clamp(11px, 1.05vw, 16px) var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--ink-3); }
.pr h2 { margin: 0; font-weight: 800; font-stretch: 70%; font-size: clamp(44px, 7.4vw, 140px); line-height: .88; text-transform: uppercase; }
.pr h2 span { display: block; color: var(--minium); }
.pr-q { margin: 0; max-width: 30ch; font-size: clamp(16px, 1.7vw, 30px); line-height: 1.3; color: var(--ink-2); text-wrap: balance; }
.pr-url { margin: 1vh 0 0; font: 500 clamp(30px, 5vw, 96px)/1 var(--mono); letter-spacing: -.02em; color: var(--ink); }
.pr-url i { font-style: normal; color: var(--minium); }
.pr-aide { margin: 1.2vh 0 0; font: 400 clamp(11px, 1vw, 16px)/1.5 var(--mono); color: var(--ink-3); }
.pr-qr { width: min(74vh, 40vw); aspect-ratio: 1; background: #fff; padding: calc(min(74vh, 40vw) * .07); box-shadow: 0 1px 0 var(--rule), 0 30px 80px #0002; box-sizing: border-box; }
.pr-qr svg { display: block; width: 100%; height: 100%; }
.pr-x { position: absolute; top: 18px; right: 18px; width: 44px; height: 44px; border: 1px solid var(--ink); background: var(--paper); color: var(--ink); font-size: 20px; cursor: pointer; }
.pr-x:focus-visible { outline: 3px solid var(--ink); outline-offset: 2px; }
.pr-txt > *, .pr-qr { animation: pr-in .7s cubic-bezier(.2, .7, .2, 1) both; }
.pr-txt > :nth-child(2) { animation-delay: .06s; } .pr-txt > :nth-child(3) { animation-delay: .12s; } .pr-txt > :nth-child(4) { animation-delay: .2s; } .pr-qr { animation-delay: .1s; }
@keyframes pr-in { from { opacity: 0; transform: translateY(14px); } }
@media (orientation: portrait) {
  .pr { grid-template-columns: 1fr; align-content: center; justify-items: center; text-align: center; gap: 5vh; }
  .pr-txt { align-items: center; } .pr-qr { width: min(80vw, 50vh); padding: calc(min(80vw, 50vh) * .07); }
}
@media (prefers-reduced-motion: reduce) { .pr-txt > *, .pr-qr { animation: none; } }
`;

export function createPresente() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const el = document.createElement('section');
  el.className = 'pr'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Essayez la carte : QR code et adresse');
  el.innerHTML = `
    <div class="pr-txt">
      <p class="pr-k">Atelier créatif · CNAM · Paris 3<sup>e</sup></p>
      <h2>Ce qui dure,<span>ce qui passe</span></h2>
      <p class="pr-q">Que raconte le quartier des Arts‑et‑Métiers aujourd'hui&nbsp;? Essayez la carte sur votre téléphone.</p>
      <div><p class="pr-url">${URL_TXT.replace('.', '<i>.</i>')}</p><p class="pr-aide">Visez le QR code avec l'appareil photo</p></div>
    </div>
    <div class="pr-qr"><svg viewBox="0 0 ${QR_N} ${QR_N}" shape-rendering="crispEdges" role="img" aria-label="QR code vers https://${URL_TXT}"><path fill="#141414" d="${QR_D}"/></svg></div>
    <button class="pr-x" aria-label="Fermer">×</button>`;
  document.body.appendChild(el);
  let back = null;
  const open = () => {
    if (!el.hidden) return;
    back = document.activeElement; el.hidden = false; document.body.dataset.presente = '1';
    if (location.hash !== '#qr') history.replaceState(null, '', '#qr');
    el.querySelector('.pr-x').focus();
  };
  const close = () => {
    if (el.hidden) return;
    el.hidden = true; delete document.body.dataset.presente;
    if (location.hash === '#qr') history.replaceState(null, '', location.pathname + location.search);
    back?.focus?.();
  };
  el.querySelector('.pr-x').onclick = close;
  // capture : Échap ferme l'écran sans déclencher le « retour au plan » de la carte
  addEventListener('keydown', e => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
    const q = e.key === 'q' || e.key === 'Q';
    if (!el.hidden) {
      if (e.key !== 'Tab') e.stopImmediatePropagation();
      if (q || e.key === 'Escape') close();
      else if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); location.href = 'carnet.html?soutenance'; }   // la suite de la soutenance
    }
    else if (q) open();
  }, true);
  addEventListener('hashchange', () => location.hash === '#qr' ? open() : close());
  if (location.hash === '#qr') open();
  return { open, close, get isOpen() { return !el.hidden; } };
}
