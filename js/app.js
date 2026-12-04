// Carte du quartier : Google 3D Maps (Maps JavaScript API, Map3DElement), depuis le 2026-12-01.
// Pourquoi : la Map Tiles API refuse les tuiles 3D aux comptes facturés en Europe (règles EEA du 8 juillet 2025).
// L'ancienne carte three.js + 3D Tiles (google.js, marqueurs.js, visite.js, streetview.js) reste dans js/ pour l'historique,
// mais n'est plus chargée. Le passage par la Maps JavaScript API est l'alternative indiquée par Google.
import { cartelHTML, versoHTML, photoSrc, esc, FIN_TXT } from './cartel.js';
import photo from './modes/photo.js';
import { createConso } from './conso.js';
import { createStory } from './story.js';
import { createPresente } from './presente.js';

const POINTS = window.POINTS;
const MODES = [photo];
if (window.PHOTOS) for (const p of POINTS) { const src = photoSrc(p); if (window.PHOTOS[src]) p.photo = window.PHOTOS[src]; }

const $ = id => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const pad = n => String(n).padStart(2, '0');
// le temps de la marche : « 10 h 47 » → minutes ; écart réel entre deux photos, dit pendant le vol (« 2 min plus tard », « 1 h 37 plus tard »)
const minutes = h => { const m = /(\d+)\s*h\s*(\d+)/.exec(h || ''); return m ? +m[1] * 60 + +m[2] : null; };
const plusTard = k => {
  const a = minutes(POINTS[k - 1]?.heure), b = minutes(POINTS[k]?.heure);
  if (a == null || b == null) return '';
  const d = b - a;
  return d < 60 ? `${d} min plus tard` : `${Math.floor(d / 60)} h ${pad(d % 60)} plus tard`;
};
// pupitre (visite, QR, clé, consommation API) : outil de présentation, caché du public ; ?pupitre ou file:// l'affiche
const pupitre = /pupitre/.test(location.search) || location.protocol === 'file:';
if (pupitre) document.body.dataset.pupitre = '1';

// ── caméras
// quartier : boîte englobante du périmètre éclairé (data/limite.js), sinon des lieux
const QB = (() => {
  const r = window.LIMITE?.[0]?.rings.flat() || POINTS.map(p => [p.lat, p.lon]);
  const la = r.map(p => p[0]), lo = r.map(p => p[1]);
  return { south: Math.min(...la), north: Math.max(...la), west: Math.min(...lo), east: Math.max(...lo) };
})();
let portrait = innerHeight > innerWidth;
const phone = matchMedia('(max-width: 760px), (max-height: 500px)').matches;   // mêmes seuils que le CSS
// arrivée : vue choisie par le groupe (2026-12-01, écran 16:9) : centre 48.866013 / 2.356285, range 1019, tilt 42, nord en haut.
// Écran moins large : on recule d'autant. En portrait : quartier tourné de 90° pour que sa longueur (est-ouest) tienne en hauteur.
// Téléphone : plus plongeante (tilt 25), les tirages se chevauchent moins et le plan se lit mieux.
// Recalculée quand on tourne le téléphone.
// Téléphone : centre à mi-chemin entre le quartier et nos 7 photos (toutes dans sa moitié nord-ouest).
const PC = POINTS.reduce((a, p) => ({ lat: a.lat + p.lat / POINTS.length, lng: a.lng + p.lon / POINTS.length }), { lat: 0, lng: 0 });
const MID = { lat: ((QB.south + QB.north) / 2 + PC.lat) / 2, lng: ((QB.west + QB.east) / 2 + PC.lng) / 2, altitude: 40 };   // 40 m : le sol
const homeCam = () => portrait
  ? { center: phone ? MID : { lat: (QB.south + QB.north) / 2, lng: (QB.west + QB.east) / 2, altitude: 0 }, range: phone ? 2000 : 2350, tilt: phone ? 25 : 42, heading: 90 }
  : phone   // téléphone en paysage : le quartier entier dans 390 px de haut
  ? { center: { ...MID, lat: PC.lat - 0.0003 }, range: 1500, tilt: 25, heading: 0 }
  : { center: { lat: 48.866013, lng: 2.356285, altitude: 0 }, range: innerWidth / innerHeight < 1.4 ? 1265 : 1019, tilt: 42, heading: 0 };
let HOME = homeCam();
// zone où l'on peut se déplacer (une fois zoomé) : le quartier + ~170 m. On ne peut pas reculer au-delà de la vue d'arrivée (maxAltitude).
const ZONE = { south: QB.south - 0.0015, north: QB.north + 0.0015, west: QB.west - 0.0023, east: QB.east + 0.0023 };
let MAX_RANGE = HOME.range * 1.1;
// altitude 40 : le sol du 3e est à ~35 m ; viser le niveau de la mer remontait le lieu vers le haut de l'écran
const AT = (p, heading) => ({ center: { lat: p.lat, lng: p.lon, altitude: 40 }, range: 260, tilt: 64, heading });
const bearing = (a, b) => {
  const r = Math.PI / 180, y = Math.sin((b.lon - a.lon) * r) * Math.cos(b.lat * r);
  const x = Math.cos(a.lat * r) * Math.sin(b.lat * r) - Math.sin(a.lat * r) * Math.cos(b.lat * r) * Math.cos((b.lon - a.lon) * r);
  return (Math.atan2(y, x) / r + 360) % 360;
};

// ── chargement de la Maps JavaScript API (chargeur officiel de Google), clé gardée dans le navigateur
function loadGoogle(key) {
  (g=>{var h,a,k,p="The Google Maps JavaScript API",c="google",l="importLibrary",q="__ib__",m=document,b=window;b=b[c]||(b[c]={});var d=b.maps||(b.maps={}),r=new Set,e=new URLSearchParams,u=()=>h||(h=new Promise(async(f,n)=>{await (a=m.createElement("script"));e.set("libraries",[...r]+"");for(k in g)e.set(k.replace(/[A-Z]/g,t=>"_"+t[0].toLowerCase()),g[k]);e.set("callback",c+".maps."+q);a.src=`https://maps.${c}apis.com/maps/api/js?`+e;d[q]=f;a.onerror=()=>h=n(Error(p+" could not load."));a.nonce=m.querySelector("script[nonce]")?.nonce||"";m.head.append(a)}));d[l]?console.warn(p+" only loads once. Ignoring:",g):d[l]=(f,...n)=>r.add(f)&&u().then(()=>d[l](f,...n))})({ key, v: 'beta', language: 'fr', region: 'FR' });
}
function fail(msg) {
  document.body.dataset.fail = '1';
  if (!pupitre) { $('panne').hidden = false; return; }   // public : un mot, et les photos restent accessibles (le récit marche sans carte)
  hideIntro();
  document.querySelector('.desk').classList.remove('collapsed'); $('deskToggle').setAttribute('aria-expanded', true);
  $('fondNote').textContent = msg; $('keyRow').hidden = false;
}
window.gm_authFailure = () => fail('Clé refusée par Google. Vérifier la clé et que « Maps JavaScript API » est activée.');

// obscurité hors quartier : chaque nappe ajoute un peu de noir (5 nappes de fondu sur la frontière, puis 5 en s'éloignant)
const FONDU = 0.17;   // opacité de chaque nappe du fondu : 5 nappes ≈ 60 % de noir à 90 m du quartier
const LOIN = 0.12;    // opacité de chaque nappe lointaine : ≈ 80 % de noir au-delà de 800 m
const H_VOILE = 35;   // hauteur (m) des nappes, juste au-dessus des toits
let map = null, markers = [], flying = null, Marker = null;
const conso = createConso($('conso'));

async function startMap() {
  const key = store.get('gmapsKey') || window.GMAPS_KEY;   // clé saisie dans ce navigateur, sinon celle du serveur (config.js)
  if (!key) return fail('Clé Google Maps requise pour afficher la carte.');
  loadGoogle(key);
  try {
    const { Map3DElement, Marker3DInteractiveElement, Polygon3DElement } = await google.maps.importLibrary('maps3d');
    map = new Map3DElement({
      ...HOME, mode: 'SATELLITE', defaultUIHidden: true,
      minTilt: 0, maxTilt: 70, maxAltitude: Math.round(MAX_RANGE + 200),
    });
    map.addEventListener('gmp-error', () => fail('Google 3D indisponible. Vérifier la clé et la facturation.'));
    $('carte').append(map);
    // garde-fou : le centre de la vue reste dans ZONE, et on ne recule pas au-delà de MAX_RANGE
    let clampQueued = false;
    const clamp = () => {
      clampQueued = false;
      if (flying) return;
      const c = map.center; if (!c) return;
      // liberté proportionnelle au zoom : presque aucune à la vue d'arrivée, toute la ZONE quand on est descendu près des toits
      const t = Math.min(1, Math.max(0, (MAX_RANGE - (map.range || MAX_RANGE)) / (MAX_RANGE - 350)));
      const H = HOME.center, hLat = 0.0004 + t * ((ZONE.north - ZONE.south) / 2 - 0.0004), hLng = 0.0006 + t * ((ZONE.east - ZONE.west) / 2 - 0.0006);
      const lat = Math.min(H.lat + hLat, Math.max(H.lat - hLat, c.lat)), lng = Math.min(H.lng + hLng, Math.max(H.lng - hLng, c.lng));
      if (lat !== c.lat || lng !== c.lng) map.center = { lat, lng, altitude: c.altitude || 0 };
      if (map.range > MAX_RANGE) map.range = MAX_RANGE;
    };
    const queue = () => { if (!clampQueued) { clampQueued = true; requestAnimationFrame(clamp); } };
    map.addEventListener('gmp-centerchange', queue);
    map.addEventListener('gmp-rangechange', queue);
    // obscurité : des nappes sombres empilées juste au-dessus des toits, chacune percée du quartier élargi de d m
    // (data/limite.js). Rapprochées sur la frontière = fondu ; espacées ensuite = de plus en plus sombre en s'éloignant.
    // Pas de parois (extruded: false) : rien ne coupe la vue au bord du quartier.
    (window.LIMITE || []).forEach(({ d, rings }, k) => {
      const h = H_VOILE + k * 1.5;   // altitudes légèrement décalées : évite le scintillement entre nappes superposées
      map.append(new Polygon3DElement({
        altitudeMode: 'RELATIVE_TO_GROUND', extruded: false, strokeWidth: 0,
        fillColor: `rgba(10, 10, 10, ${d <= 50 ? FONDU : LOIN})`,
        outerCoordinates: [[48.80, 2.24], [48.80, 2.47], [48.93, 2.47], [48.93, 2.24]].map(([lat, lng]) => ({ lat, lng, altitude: h })),
        innerCoordinates: rings.map(r => r.map(([lat, lng]) => ({ lat, lng, altitude: h }))),
      }));
    });
    conso.count('map3d');
    Marker = Marker3DInteractiveElement;
    markers = POINTS.map(() => null);
    paintMarkers();
    $('keyRow').hidden = true; $('fondNote').textContent = ''; delete document.body.dataset.fail;
    document.body.dataset.fond = 'google';
  } catch (e) {
    fail(`Google indisponible (${e.message}).`);
  }
}
// repères : la photo en petit tirage, posée de travers sur la carte, avec son numéro sur une étiquette noire.
// Le lieu ouvert : cadre minium, plus grand. (Jusqu'au 3 déc., l'étiquette triait les photos en « dure » / « passe » / « deux » :
// retiré le 4 déc., le tri imposait une lecture avant même la légende.)
// Vignettes : photos/v/<id>.jpg (160 px) en ligne ; la photo embarquée en hors-ligne (file://).
// Dessinés dans un canvas (polices du site comprises), puis passés à Google en <img> dans un <template>.
const thumbs = new Map();
const loadImg = src => thumbs.get(src) || (thumbs.set(src, new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; })), thumbs.get(src));
async function vignette(p, i, on) {
  await document.fonts?.ready;
  const im = await loadImg(p.photo || `photos/v/${p.id}.jpg`);
  const K = 2, S = on ? 58 : 44, B = on ? 4 : 3, W = S + 2 * B + 16, H = S + 2 * B + 22;   // en px CSS
  const c = document.createElement('canvas'); c.width = W * K; c.height = H * K;
  const g = c.getContext('2d'); g.scale(K, K);
  g.translate(W / 2, (S + 2 * B) / 2 + 6);
  g.rotate((((i * 37) % 9) - 4) * Math.PI / 180);   // de travers, toujours pareil pour un même lieu
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 7; g.shadowOffsetY = 3;
  g.fillStyle = on ? '#d23a16' : '#f2f1ee';
  g.fillRect(-S / 2 - B, -S / 2 - B, S + 2 * B, S + 2 * B);
  g.shadowColor = 'transparent';
  if (im) { const k = Math.min(im.width, im.height); g.drawImage(im, (im.width - k) / 2, (im.height - k) / 2, k, k, -S / 2, -S / 2, S, S); }
  const n = String(i + 1).padStart(2, '0'), tw = on ? 30 : 24, th = on ? 20 : 16;
  const tx = -S / 2 - B - 4, ty = S / 2 + B - th / 2;
  g.fillStyle = on ? '#d23a16' : '#141414';
  g.fillRect(tx, ty, tw, th);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `800 ${on ? 14 : 11.5}px Archivo, "Arial Narrow", sans-serif`;
  g.fillText(n, tx + tw / 2, ty + th / 2 + 0.5);
  // léger : au-delà de ~200 Ko d'image, Map3D plante (« Maximum call stack size exceeded »). WebP si le navigateur sait l'encoder.
  const webp = c.toDataURL('image/webp', 0.86);
  return { src: webp.startsWith('data:image/webp') ? webp : c.toDataURL('image/png'), W, H };
}
// Google ne relit pas l'image d'un repère déjà posé (et le retirer/remettre le fait planter) :
// à chaque changement d'état, on pose un repère neuf et on retire l'ancien.
const markState = [];
async function paintMarkers() {
  if (!Marker) return;
  await Promise.all(POINTS.map(async (p, i) => {
    const on = i === current;
    if (markState[i] === on) return;
    markState[i] = on;
    const v = await vignette(p, i, on);
    if (markState[i] !== on) return;
    const m = new Marker({
      position: { lat: p.lat, lng: p.lon, altitude: 22 }, altitudeMode: 'RELATIVE_TO_GROUND', extruded: true,
      title: `${pad(i + 1)} · ${p.nom} — ${p.lieu}`, drawsWhenOccluded: true, sizePreserved: true, collisionBehavior: 'REQUIRED',
      zIndex: on ? 10 : 1,
    });
    // un <svg> aux dimensions CSS voulues (Google affiche un <img> à sa taille en pixels, trop grand) ; l'image dedans est en 2x
    const svg = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${v.W}" height="${v.H}" viewBox="0 0 ${v.W} ${v.H}"><image width="${v.W}" height="${v.H}" href="${v.src}" xlink:href="${v.src}"/></svg>`, 'image/svg+xml').documentElement;
    const t = document.createElement('template'); t.content.append(svg); m.append(t);
    m.addEventListener('gmp-click', () => phone ? (story.busy || story.open(i)) : tour.active ? null : open(i));
    map.append(m);
    markers[i]?.remove();
    markers[i] = m;
  }));
}

// vol de caméra ; la promesse se résout à l'arrivée (ou si un autre vol le remplace)
function flyTo(cam, ms = 1600) {
  if (!map) return Promise.resolve();
  flying?.();
  if (reduced) ms = 0;
  return new Promise(done => {
    let t;
    const end = () => { clearTimeout(t); map.removeEventListener('gmp-animationend', end); if (flying === end) flying = null; done(); };
    flying = end;
    map.addEventListener('gmp-animationend', end);
    t = setTimeout(end, ms + 1500);
    if (ms === 0) { Object.assign(map, cam); end(); } else map.flyCameraTo({ endCamera: cam, durationMillis: ms });
  });
}

// ── ouverture d'un lieu : délègue à la mise en scène
const pinsEl = $('pins');
POINTS.forEach((p, i) => {
  const b = document.createElement('button');
  b.className = 'sr-only'; b.textContent = `${i + 1}. ${p.nom} — ${p.lieu}`; b.onclick = () => phone ? story.open(i) : open(i);
  pinsEl.appendChild(b);
});
let current = -1, mode = MODES[0];
// bouton central de la barre : « Visite guidée » au repos, n° du lieu quand une fiche est ouverte,
// « Revoir la photo » quand on a fermé la fiche pour voir le lieu sur la carte
function setCount(txt) {
  const c = $('count'), open = !!document.body.dataset.open;
  c.classList.remove('go', 'revoir');
  $('home').hidden = open || (current < 0 && !tour.active);   // ⌂ : revenir à la vue d'ensemble (ou quitter la visite)
  $('prev').disabled = tour.active ? tour.i <= 0 : current <= 0;   // ← ne fait rien sur la photo 01 ni à l'accueil
  if (phone) {   // téléphone : un seul bouton, commencer ou reprendre le récit
    c.textContent = current >= 0 ? `Reprendre · ${pad(current + 1)} ${POINTS[current].nom}` : `Commencer · ${POINTS.length} photos`;
    return c.classList.add('go');
  }
  if (txt) c.textContent = txt;
  else if (open) c.textContent = `${tour.active ? 'Visite · ' : ''}${pad(current + 1)} / ${pad(POINTS.length)} · ${POINTS[current].nom}`;
  else if (current >= 0) { c.textContent = `Revoir la photo ${pad(current + 1)}`; c.classList.add('revoir'); }
  else { c.textContent = `▶ Visite guidée · ${POINTS.length} photos`; c.classList.add('go'); }
}
function open(i) {
  if (i < 0) return;
  if (i >= POINTS.length) return fin();
  fermeFin();
  current = i;
  const p = POINTS[current];
  paintMarkers();
  document.body.dataset.open = mode.id;
  setCount();
  mode.show(ctx, current);
}
// fin du parcours (PC) : la même fin que sur téléphone, au lieu de reboucler sur la photo 01
let finEl = null;
function fermeFin() { finEl?.remove(); finEl = null; delete document.body.dataset.fin; }
function fin() {
  if (tour.active) { tour.active = false; delete document.body.dataset.tour; $('next').setAttribute('aria-label', 'Lieu suivant'); }
  close(false); current = -1; paintMarkers(); flyTo(HOME, 1800); setCount();
  document.body.dataset.fin = '1';
  finEl = document.createElement('section');
  finEl.className = 'pc-fin'; finEl.setAttribute('role', 'dialog'); finEl.setAttribute('aria-labelledby', 'pcfin-t');
  finEl.innerHTML = `<p class="k">Fin de la marche · ${POINTS.length} photos · 6 nov. 2026, ${esc(POINTS[0].heure)} → ${esc(POINTS.at(-1).heure)}</p>
    <h2 id="pcfin-t">Ici, rien ne dure tout seul.</h2>
    <p>${esc(FIN_TXT)}</p>
    <div class="acts"><button class="pri" data-a="plan">Explorer le plan</button><button data-a="debut">Revoir depuis le début</button><a href="carnet.html">Lire notre carnet de route →</a></div>`;
  finEl.addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'plan') fermeFin();
    if (a === 'debut') { fermeFin(); open(0); }
  });
  $('stage').appendChild(finEl);
  finEl.querySelector('.pri').focus();
}
function close(home = true) {
  if (!document.body.dataset.open) return;
  mode.hide(ctx);
  delete document.body.dataset.open;
  if (home && !tour.active) { current = -1; paintMarkers(); flyTo(HOME, 1400); }
  setCount();
}

// ── visite guidée : survol d'un lieu à l'autre, en couleur ; la fiche (noir et blanc) s'ouvre à l'arrivée
const tour = {
  active: false, i: -1, busy: false,
  async go(i) {
    if (i >= POINTS.length) return fin();
    this.busy = true; this.i = i;
    close(false);
    current = i; paintMarkers();
    setCount(`Vers ${pad(i + 1)} · ${POINTS[i].nom}${i ? ' · ' + plusTard(i) : ''}`);
    const from = POINTS[i - 1];
    const heading = from ? bearing(from, POINTS[i]) : HOME.heading;
    await flyTo(AT(POINTS[i], heading), i === 0 ? 4200 : 3600);
    if (!this.active || this.i !== i) return;
    this.busy = false;
    open(i);
    $('next').setAttribute('aria-label', i + 1 < POINTS.length ? `Vers ${pad(i + 2)}` : 'Terminer la visite');
  },
  start() { hideIntro(); fermeFin(); this.active = true; document.body.dataset.tour = '1'; this.go(0); },
  next() { if (!this.busy) this.go(this.i + 1); },
  quit() {
    this.active = false; delete document.body.dataset.tour; $('next').setAttribute('aria-label', 'Lieu suivant');
    close(false); current = -1; paintMarkers(); flyTo(HOME, 1800); setCount();
  },
};
$('visite').onclick = () => tour.start();
const presente = createPresente();
$('presente').onclick = () => presente.open();

addEventListener('keydown', e => {
  if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
  if (tour.active) {
    if (e.key === 'Escape') tour.quit();
    if (e.key === 'ArrowRight' || e.key === 'Enter') tour.next();
    return;
  }
  if (e.key === 'Escape') finEl ? fermeFin() : document.body.dataset.open ? close() : goHome();
  if ((e.key === 'c' || e.key === 'C') && !e.ctrlKey && !e.metaKey && !e.altKey) location.href = 'carnet.html';
  if (e.key === 'ArrowRight') open(current + 1);
  if (e.key === 'ArrowLeft' && current > 0) open(current - 1);
});
const step = d => d > 0
  ? (tour.active ? tour.next() : open(current + 1))
  : (tour.active ? (tour.i > 0 && !tour.busy && tour.go(tour.i - 1)) : current > 0 && open(current - 1));
function goHome() {
  if (tour.active) return tour.quit();
  close(false); current = -1; paintMarkers(); flyTo(HOME, 1400); setCount();
}
$('home').onclick = goHome;
$('recentre').onclick = () => flyTo(HOME, 1200);   // la caméra seulement : le lieu en cours reste « à reprendre »
$('next').onclick = () => step(1);
$('prev').onclick = () => step(-1);
$('count').onclick = () => {
  if (phone) return story.busy || (current >= 0 ? story.resume(current) : story.start());
  if (document.body.dataset.open || tour.busy) return;
  if (current >= 0) open(current); else tour.start();
};

// ── accueil mobile : la question, puis « Commencer la visite » ou « Explorer la carte »
function hideIntro() { $('intro').hidden = true; delete document.body.dataset.intro; }
if (phone) { $('intro').hidden = false; document.body.dataset.intro = '1'; }
$('introGo').onclick = () => phone ? story.start() : tour.start();
$('introFree').onclick = hideIntro;

// ── pupitre
$('keyRow').onsubmit = e => {
  e.preventDefault();
  const k = $('gkey').value.trim();
  if (!k) return;
  store.set('gmapsKey', k);
  location.reload();   // le chargeur Google ne se charge qu'une fois par page
};
{
  const desk = document.querySelector('.desk'), t = $('deskToggle');
  const set = c => { desk.classList.toggle('collapsed', c); t.setAttribute('aria-expanded', !c); store.set('deskCollapsed', c ? '1' : ''); };
  t.onclick = () => set(!desk.classList.contains('collapsed'));
  // replié si l'utilisateur l'a laissé replié, et d'office en portrait (sinon il cache le quartier) — sauf si la clé manque
  if ((store.get('deskCollapsed') || portrait) && store.get('gmapsKey')) set(true);
}

// ── contexte partagé avec la mise en scène
const ctx = {
  POINTS, reduced, css, phone, stage: $('stage'), close, open, step, get current() { return current; },
  cartelHTML, versoHTML, photoSrc, esc,
  // pendant la visite, la caméra est déjà sur le lieu ; sinon on y descend
  flyTo: i => tour.active ? Promise.resolve() : flyTo(AT(POINTS[i], map?.heading ?? HOME.heading), 1500),
};
window.__ctx = ctx; window.__tour = tour;

// ── téléphone : le récit (js/story.js) remplace la fiche et la visite
// brouillon : en local (file://) ou avec ?brouillon, les « Notre regard » encore vides restent visibles pour le groupe ;
// en ligne, un regard vide n'affiche pas de bouton.
const brouillon = location.protocol === 'file:' || /brouillon/.test(location.search);
window.BROUILLON = brouillon;
const story = createStory({
  POINTS, photoSrc, versoHTML, reduced, brouillon, esc, plusTard, minutes, FIN_TXT, hasMap: () => !!map,
  setCurrent(k) { current = k; paintMarkers(); },
  flyToPoint(k, ms) {
    const from = POINTS[k - 1];
    return flyTo(AT(POINTS[k], from ? bearing(from, POINTS[k]) : HOME.heading), ms);
  },
  onOpen() { hideIntro(); document.body.dataset.story = '1'; },
  onClose(k) {
    delete document.body.dataset.story;
    current = k; paintMarkers(); setCount();
    if (k < 0) flyTo(HOME, 1400);
  },
});
window.__story = story;
// on tourne le téléphone : nouvelle vue d'arrivée (et on y retourne si on n'est sur aucun lieu)
addEventListener('resize', () => {
  const p = innerHeight > innerWidth;
  if (p === portrait) return;
  portrait = p; HOME = homeCam(); MAX_RANGE = HOME.range * 1.1;
  if (map) map.maxAltitude = Math.round(MAX_RANGE + 200);
  if (current < 0) flyTo(HOME, 600);
});

setCount();
startMap().then(() => {
  window.__ready = true;
  // lien direct vers une photo : ?photo=vert-bois (accroche de la soutenance)
  const k = POINTS.findIndex(p => p.id === new URLSearchParams(location.search).get('photo'));
  if (k >= 0) phone ? story.resume(k) : open(k);
});
