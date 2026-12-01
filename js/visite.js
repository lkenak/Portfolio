// Visite guidée : d'un lieu au suivant à hauteur de rue, en hyperlapse Street View, puis la photo du lieu prend l'écran.
// · itinéraire = plus court chemin sur le réseau de rues OSM, échantillonné tous les 8 m, puis traduit en panoramas
//   Street View de la voiture Google (identifiants mémorisés sans limite : autorisé par Google)
// · lecture : chaque panorama est une sphère posée à sa vraie position ; la caméra avance de l'une à l'autre en fondu
// · les tuiles du trajet suivant sont chargées pendant qu'on lit la fiche ; repasser par une rue dans l'heure ne coûte rien
// · secours là où Street View ne passe pas : vol rasant dans les tuiles 3D

const RUE = {
  step: 8,          // pas d'échantillonnage de l'itinéraire (m)
  radius: 10,       // rayon de recherche d'un panorama autour de chaque point (m)
  minGap: 5,        // écart minimal entre deux panoramas retenus (m)
  speed: 48,        // vitesse de croisière (m/s) : l'hyperlapse
  R: 14,            // rayon des sphères : distance moyenne des façades (m)
  zMove: 2,         // niveau de détail en mouvement (2 048 px de large)
  zStop: 3,         // niveau de détail à l'arrêt (4 096 px)
  ahead: 4,         // panoramas préparés en avance pendant la lecture
};
const H = 30, LOOK = 55, STOP = 32;   // vol rasant de secours
// l'horloge des images (rAF) peut précéder performance.now() : une progression ne doit jamais sortir de [0, 1]
const clamp01 = x => Math.min(1, Math.max(0, x));

const CSS = `
.visite-bar { position: fixed; left: 50%; bottom: 20px; transform: translateX(-50%); z-index: 8; display: flex; align-items: stretch; background: var(--panel); border: 1px solid var(--ink); max-width: calc(100vw - 32px); }
.visite-bar[hidden] { display: none; }
.visite-bar .v-lbl { display: flex; flex-direction: column; justify-content: center; padding: 6px 14px; min-width: 0; font: 500 11px/1.35 var(--mono); text-transform: uppercase; letter-spacing: .06em; color: var(--ink-2); }
.visite-bar .v-lbl b { font: 760 17px/1.05 var(--sans); font-stretch: 74%; letter-spacing: 0; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.visite-bar .v-lbl small { font-size: 10px; color: var(--ink-3); text-transform: none; letter-spacing: .02em; }
.visite-bar .v-lbl small:empty { display: none; }
.visite-bar button { border: 0; border-left: 1px solid var(--ink); background: none; color: var(--ink); padding: 0 14px; min-height: 48px; font: 500 11px var(--mono); text-transform: uppercase; letter-spacing: .05em; cursor: pointer; white-space: nowrap; }
.visite-bar button:hover { background: var(--minium-soft); }
.visite-bar button.primary { background: var(--ink); color: var(--paper); }
.visite-bar button[hidden] { display: none; }
.visite-bar button:focus-visible { outline: 3px solid var(--minium); outline-offset: -3px; }
.visite-bar .v-prog { position: absolute; left: 0; right: 0; bottom: -1px; height: 3px; pointer-events: none; }
.visite-bar .v-prog i { display: block; height: 100%; background: var(--minium); width: 0; }
.visite-flash { position: fixed; inset: 0; z-index: 3; background: var(--paper); pointer-events: none; opacity: 0; transition: opacity .45s; }
.visite-flash.on { opacity: 1; transition: none; }
body.visite .tour, body.visite .desk, body.visite .head .sub { display: none; }
body.visite .ph { animation: v-arrive .6s cubic-bezier(.2,.7,.2,1) both; }
body.visite .ph-close { display: none; }
@keyframes v-arrive { from { opacity: 0; transform: scale(1.04); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { body.visite .ph { animation: none; } }
@media (max-width: 760px) { .visite-bar { left: 16px; right: 16px; transform: none; bottom: 16px; } .visite-bar .v-lbl b { font-size: 14px; } .visite-bar button { padding: 0 10px; } }`;

export function createTour({ THREE, renderer, roads, PXY, POINTS, toV, toLatLng, toXY, reduced, getLayer, getSV, detail, hooks }) {
  // ═══ réseau de rues → graphe, plus court chemin ═══
  const nodes = new Map();
  const node = ([x, y]) => {
    const k = Math.round(x * 2) + ',' + Math.round(y * 2);
    if (!nodes.has(k)) nodes.set(k, { x, y, adj: [] });
    return nodes.get(k);
  };
  for (const [, pts] of roads) for (let i = 0; i < pts.length - 1; i++) {
    const a = node(pts[i]), b = node(pts[i + 1]), d = Math.hypot(a.x - b.x, a.y - b.y);
    a.adj.push([b, d]); b.adj.push([a, d]);
  }
  const all = [...nodes.values()];
  const nearest = ([x, y]) => all.reduce((m, n) => { const d = (n.x - x) ** 2 + (n.y - y) ** 2; return d < m.d ? { n, d } : m; }, { n: null, d: Infinity }).n;
  function route(a, b) {
    const dist = new Map([[a, 0]]), prev = new Map(), heap = [[0, a]];
    const push = e => { heap.push(e); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
    while (heap.length) {
      const [d, n] = pop();
      if (n === b) break;
      if (d > dist.get(n)) continue;
      for (const [m, w] of n.adj) { const nd = d + w; if (nd < (dist.get(m) ?? Infinity)) { dist.set(m, nd); prev.set(m, n); push([nd, m]); } }
    }
    const path = [];
    for (let n = b; n; n = prev.get(n)) { path.unshift([n.x, n.y]); if (n === a) break; }
    return path[0] && path[0][0] === a.x && path[0][1] === a.y ? path : [[a.x, a.y], [b.x, b.y]];
  }
  // échantillonne une polyligne tous les `step` mètres
  function sample(pts, step) {
    const out = [pts[0]];
    let need = step;
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1], L = Math.hypot(bx - ax, by - ay);
      let d = need;
      while (d <= L) { out.push([ax + (bx - ax) * d / L, ay + (by - ay) * d / L]); d += step; }
      need = d - L;
    }
    if (Math.hypot(out.at(-1)[0] - pts.at(-1)[0], out.at(-1)[1] - pts.at(-1)[1]) > 1) out.push(pts.at(-1));
    return out;
  }
  const pool = async (items, n, fn) => { let i = 0; await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; await fn(items[k], k); } })); };

  // ═══ Street View : panorama d'arrivée de chaque lieu, et panoramas d'un trajet ═══
  async function arrivalPano(k) {
    const sv = getSV(); if (!sv) return null;
    const key = `sv-arr:v4:${POINTS[k].id}`, cached = sv.store.get(key);
    if (cached !== null) return cached || null;
    const [x, y] = PXY[k], locs = [[x, y], ...[0, 1, 2, 3, 4, 5, 6, 7].map(a => [x + 22 * Math.cos(a * Math.PI / 4), y + 22 * Math.sin(a * Math.PI / 4)])];
    const ids = [...new Set((await sv.panoIds(locs.map(toLatLng), 30)).filter(Boolean))];
    let best = null, bd = Infinity;
    for (const id of ids) {
      const m = await sv.metadata(id);
      if (!sv.official(m)) continue;
      const [px, py] = toXY(m), d = Math.hypot(px - x, py - y);
      if (d < bd) { bd = d; best = id; }
    }
    sv.store.set(key, best || '');
    return best;
  }
  const legCache = new Map();
  function streetLeg(i, j, progress) {
    const k = i + '>' + j;
    if (!legCache.has(k)) legCache.set(k, buildLeg(i, j).catch(e => { legCache.delete(k); console.warn('visite :', e); return null; }));
    const p = legCache.get(k);
    if (progress) { const onP = legProgress.get(k); legProgress.set(k, f => { onP?.(f); progress(f); }); }
    return p;
  }
  const legProgress = new Map();
  async function buildLeg(i, j) {
    const sv = getSV(); if (!sv) return null;
    const lk = i + '>' + j, progress = f => legProgress.get(lk)?.(f);
    const key = `sv-leg:v4:${POINTS[i].id}>${POINTS[j].id}`;
    let ids = sv.store.get(key);
    const [a, b] = await Promise.all([arrivalPano(i), arrivalPano(j)]);
    if (!ids) {
      const line = sample(route(nearest(PXY[i]), nearest(PXY[j])), RUE.step);
      const found = await sv.panoIds(line.map(toLatLng), RUE.radius);
      const uniq = [...new Set(found.filter(Boolean))];
      const metas = [];
      await pool(uniq, 6, async id => { const m = await sv.metadata(id); if (sv.official(m)) metas.push(m); });
      // position de chaque panorama le long de l'itinéraire (abscisse projetée) et écart latéral
      const proj = m => {
        const [x, y] = toXY(m); let best = { s: 0, off: Infinity }, acc = 0;
        for (let n = 0; n < line.length - 1; n++) {
          const [ax, ay] = line[n], [bx, by] = line[n + 1], dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1;
          const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L2));
          const off = Math.hypot(ax + t * dx - x, ay + t * dy - y);
          if (off < best.off) best = { s: acc + t * Math.sqrt(L2), off };
          acc += Math.sqrt(L2);
        }
        return best;
      };
      const ma = a ? await sv.metadata(a) : null, mb = b ? await sv.metadata(b) : null;
      const sA = ma ? proj(ma).s : -Infinity, sB = mb ? proj(mb).s : Infinity;
      // on ne garde que ce qui est strictement entre le départ et l'arrivée, sur la chaussée suivie (pas une rue voisine)
      const mid = metas.map(m => ({ m, ...proj(m) }))
        .filter(o => o.off < 9 && o.s > sA + RUE.minGap && o.s < sB - RUE.minGap && o.m.panoId !== a && o.m.panoId !== b)
        .sort((p, q) => p.s - q.s);
      ids = a ? [a] : [];
      let lastS = sA;
      for (const o of mid) { if (o.s - lastS < RUE.minGap) continue; ids.push(o.m.panoId); lastS = o.s; }
      if (b) ids.push(b);
      sv.store.set(key, ids);
    }
    if (ids.length < 2) return null;
    // tuiles de tout le trajet au niveau « mouvement », puis le panorama d'arrivée en haute définition
    let done = 0;
    const total = ids.length + 1, lost = new Set();
    await pool(ids, 4, async id => { try { await sv.prefetch(id, RUE.zMove); } catch { lost.add(id); } progress(++done / total); });
    ids = ids.filter(id => !lost.has(id));             // panoramas indisponibles : on les saute
    if (ids.length < 2) return null;
    await sv.prefetch(ids.at(-1), RUE.zStop).catch(() => {}); progress(1);
    const metas = await Promise.all(ids.map(id => sv.metadata(id)));
    const pos = metas.map(m => toV(toXY(m), 0));
    const cum = [0];
    for (let n = 1; n < pos.length; n++) cum.push(cum[n - 1] + pos[n].distanceTo(pos[n - 1]));
    const L = cum.at(-1);
    const curve = new THREE.CatmullRomCurve3(pos.map(p => p.clone()), false, 'centripetal', 0.5);
    return { i, j, ids, metas, pos, cum, L, curve, T: reduced ? 0 : Math.min(8, Math.max(2.5, L / RUE.speed + 1.2)) };
  }

  // ═══ scène Street View : des sphères texturées, posées à la position réelle de chaque panorama ═══
  const svScene = new THREE.Scene();
  svScene.background = new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue('--paper').trim() || '#e6e5e1');
  const sphereGeo = new THREE.SphereGeometry(RUE.R, 96, 48).scale(-1, 1, 1);
  const spheres = new Map();         // id → { mesh, z, loading, meta }
  function sphere(id, z) {
    const sv = getSV();
    let s = spheres.get(id);
    if (s && (s.z >= z || s.loading >= z)) return s;
    if (!s) {
      s = { mesh: new THREE.Mesh(sphereGeo, new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false })), z: 0, loading: 0 };
      s.mesh.visible = false;
      svScene.add(s.mesh);
      spheres.set(id, s);
    }
    s.loading = z;
    sv.panorama(id, z).then(({ canvas, meta }) => {
      if (spheres.get(id) !== s) return;
      const t = new THREE.CanvasTexture(canvas);
      t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
      s.mesh.material.map?.dispose();
      s.mesh.material.map = t; s.mesh.material.needsUpdate = true;
      // le centre de l'image regarde vers meta.heading (0 = nord, sens horaire) ; à rotation nulle il regarde l'ouest
      s.mesh.rotation.y = THREE.MathUtils.degToRad(270 - meta.heading);
      s.mesh.position.copy(toV(toXY(meta), 0));
      s.z = Math.max(s.z, z); s.loading = 0; s.meta = meta;
    }).catch(() => { s.loading = 0; });
    return s;
  }
  const ready = id => (spheres.get(id)?.z || 0) > 0;
  function dropSpheres(keep) {
    for (const [id, s] of spheres) if (!keep.has(id)) { s.mesh.material.map?.dispose(); s.mesh.material.dispose(); svScene.remove(s.mesh); spheres.delete(id); }
  }

  // ═══ caméra ═══
  const cam = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.1, 6000);
  cam.rotation.order = 'YXZ';
  const resize = () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
  addEventListener('resize', resize);
  const yawTo = (from, to) => Math.atan2(-(to.x - from.x), -(to.z - from.z));
  const angleLerp = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

  // ═══ interface ═══
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const flash = document.createElement('div'); flash.className = 'visite-flash'; document.body.appendChild(flash);
  const bar = document.createElement('div');
  bar.className = 'visite-bar'; bar.hidden = true; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Visite guidée');
  bar.innerHTML = `<div class="v-lbl" aria-live="polite"><span></span><b></b><small></small></div>
    <button data-a="pause">Pause</button><button data-a="next" class="primary">Lieu suivant →</button><button data-a="quit" aria-label="Quitter la visite">Quitter ×</button>
    <div class="v-prog"><i></i></div>`;
  document.body.appendChild(bar);
  const lbl = bar.querySelector('.v-lbl span'), title = bar.querySelector('.v-lbl b'), small = bar.querySelector('.v-lbl small'), prog = bar.querySelector('.v-prog i');
  const btn = a => bar.querySelector(`[data-a="${a}"]`);
  const num = i => String(i + 1).padStart(2, '0');
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const quand = d => { const [y, m] = String(d || '').split('-'); return m ? `${MOIS[+m - 1]} ${y}` : (y || ''); };
  // la date de prise de vue compte : d'un panorama à l'autre, la rue n'a pas le même âge
  const credit = m => m ? `Street View · ${quand(m.date)} · © Google` : '';
  function setBar(kind, o = {}) {
    bar.hidden = false;
    btn('pause').hidden = kind !== 'vol';
    btn('pause').textContent = paused ? 'Reprendre' : 'Pause';
    btn('next').hidden = kind === 'vol' || kind === 'charge';
    small.textContent = o.small || '';
    if (kind === 'vol') { lbl.textContent = `${num(o.i)} → ${num(o.j)} · ${Math.round(o.L)} m`; title.textContent = POINTS[o.j].nom; }
    if (kind === 'charge') { lbl.textContent = `Chargement des rues · ${num(o.i)} → ${num(o.j)}`; title.textContent = POINTS[o.j].nom; }
    if (kind === 'lieu') {
      lbl.textContent = `Lieu ${num(cur)} / ${POINTS.length}`; title.textContent = POINTS[cur].nom;
      btn('next').textContent = cur === POINTS.length - 1 ? 'Terminer' : `Vers ${num(cur + 1)} →`;
    }
    if (kind === 'fin') { lbl.textContent = 'Fin de la visite'; title.textContent = `${POINTS.length} lieux parcourus`; btn('next').textContent = 'Revoir'; }
  }
  const setProg = f => { prog.style.width = (f * 100).toFixed(1) + '%'; };

  // ═══ machine à états ═══
  let state = 'idle', phase = 'air', cur = 0, anim = null, paused = false, pauseAt = 0, shift = 0, savedDetail = null, token = 0;
  const api = { get active() { return state !== 'idle'; }, camera: cam, get scene() { return phase === 'rue' ? svScene : null; } };
  const enterStreet = () => { phase = 'rue'; document.body.classList.add('rue'); getLayer()?.removeCamera(cam); };
  const enterAir = () => { phase = 'air'; document.body.classList.remove('rue'); getLayer()?.addCamera(cam); };
  const doFlash = () => { flash.classList.add('on'); requestAnimationFrame(() => requestAnimationFrame(() => flash.classList.remove('on'))); };

  // arrêt sur un lieu : panorama d'arrivée en haute définition, on se tourne vers le lieu, puis la fiche
  async function arriveStreet(j, id, yaw0) {
    const sv = getSV(), meta = await sv.metadata(id);
    const s = sphere(id, RUE.zStop);
    const pos = toV(toXY(meta), 0);
    for (const [k, o] of spheres) o.mesh.visible = k === id;
    s.mesh.material.opacity = 1; s.mesh.renderOrder = 1;
    cam.position.copy(pos);
    const yaw1 = yawTo(pos, toV(PXY[j], 0)), t0 = performance.now() - shift;
    // déjà cadré en fin de trajet : seul le premier arrêt (après la descente) pivote vraiment
    const diff = Math.abs(Math.atan2(Math.sin(yaw1 - (yaw0 ?? yaw1)), Math.cos(yaw1 - (yaw0 ?? yaw1))));
    const ms = reduced ? 0 : Math.min(1100, 120 + diff * 700);
    small.textContent = credit(meta);
    anim = now => {
      s.mesh.visible = s.z > 0;
      if (!s.z) for (const [k, o] of spheres) if (k !== id && o.z) o.mesh.visible = o.mesh.material.opacity > 0.5;
      const t = ms ? clamp01((now - t0) / ms) : 1, e = 1 - (1 - t) ** 3;
      cam.rotation.set(-0.03, angleLerp(yaw0 ?? yaw1, yaw1, e), 0);
      cam.fov = 70; cam.updateProjectionMatrix();
      if (t >= 1) { anim = null; setTimeout(() => arrive(j), reduced ? 0 : 350); }
    };
  }
  function arrive(j) {
    if (state === 'idle') return;
    state = 'lieu'; cur = j; anim = null;
    hooks.onArrive(j);
    setBar('lieu', { small: small.textContent });
    // préparation du trajet suivant pendant la lecture de la fiche
    if (j < POINTS.length - 1) streetLeg(j, j + 1);
  }

  // hyperlapse d'un panorama au suivant
  function playStreet(l) {
    enterStreet();
    state = 'vol'; cur = l.j; paused = false;
    setBar('vol', l); setProg(0);
    dropSpheres(new Set(l.ids));
    let k = 0, stalled = 0, lastNow = null, yaw = null;
    const waited = {};
    const t0 = performance.now() - shift;
    const place = toV(PXY[l.j], 0), endPos = l.pos.at(-1), yawEnd = yawTo(endPos, place);
    const look = new THREE.Vector3();
    anim = now => {
      for (const id of l.ids.slice(k, k + RUE.ahead)) sphere(id, RUE.zMove);
      const skip = now === Infinity;
      // tenir le rythme : si le panorama suivant n'est pas prêt, on attend sans avancer
      // (au plus 1,5 s par panorama : un panorama qui ne vient pas est traversé sans lui)
      const nextId = l.ids[Math.min(k + 1, l.ids.length - 1)];
      if (lastNow != null && !skip && !ready(nextId) && (waited[nextId] = (waited[nextId] || 0) + now - lastNow) < 1500) stalled += now - lastNow;
      const dt = lastNow == null || skip ? 1 / 60 : Math.min(0.1, (now - lastNow) / 1000);
      lastNow = now;
      const t = l.T && !skip ? clamp01((now - t0 - stalled) / (l.T * 1000)) : 1;
      const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      const d = e * l.L, u = l.L ? d / l.L : 1;
      while (k < l.ids.length - 2 && l.cum[k + 1] <= d) k++;
      const seg = (l.cum[k + 1] - l.cum[k]) || 1, f = Math.min(1, Math.max(0, (d - l.cum[k]) / seg));
      l.curve.getPointAt(Math.min(1, u), cam.position);
      // regard : 25 m devant sur la courbe ; sur les 35 derniers mètres il pivote vers le lieu,
      // pour arriver déjà cadré (plus de rotation après l'arrêt)
      l.curve.getPointAt(Math.min(1, u + 25 / (l.L || 1)), look);
      const ahead = look.distanceToSquared(cam.position) > 1 ? yawTo(cam.position, look) : yaw ?? yawEnd;
      const w = THREE.MathUtils.smoothstep(l.L - d, 35, 4);
      const target = angleLerp(ahead, yawTo(cam.position.distanceToSquared(place) > 4 ? cam.position : endPos, place), 1 - w);
      const want = angleLerp(target, yawEnd, w * w);
      yaw = yaw == null || skip ? want : angleLerp(yaw, want, 1 - Math.exp(-dt * 7));     // amorti indépendant de la cadence
      if (t >= 1) yaw = yawEnd;
      const speed = t < 0.5 ? 12 * t * t : 12 * (1 - t) ** 2;
      cam.rotation.set(-0.04, yaw, 0);
      cam.fov = 70 + 14 * speed / 3; cam.updateProjectionMatrix();
      // fondu : le panorama courant, et le suivant qui monte à mesure qu'on s'en approche
      for (const [, sp] of spheres) sp.mesh.visible = false;
      const A = spheres.get(l.ids[k]), B = spheres.get(l.ids[k + 1]);
      if (A?.z) { A.mesh.visible = true; A.mesh.renderOrder = 1; A.mesh.material.opacity = 1; }
      if (B?.z) { B.mesh.visible = true; B.mesh.renderOrder = 2; B.mesh.material.opacity = THREE.MathUtils.smoothstep(f, 0.2, 0.85); }
      small.textContent = credit(A?.meta);
      setProg(t);
      if (t >= 1) arriveStreet(l.j, l.ids.at(-1), yaw);
    };
  }

  // ═══ secours aérien (tuiles 3D) : vol rasant au-dessus des toits ═══
  const airLegs = new Map();
  function airLeg(i, j) {
    const key = i + '>' + j;
    if (airLegs.has(key)) return airLegs.get(key);
    const raw = route(nearest(PXY[i]), nearest(PXY[j]));
    const pts = [raw[0]];
    for (const p of raw.slice(1)) if (Math.hypot(p[0] - pts.at(-1)[0], p[1] - pts.at(-1)[1]) >= 12) pts.push(p);
    if (pts.length < 2) pts.push(raw.at(-1));
    const curve = new THREE.CatmullRomCurve3(pts.map(p => toV(p, 0)), false, 'centripetal');
    const L = curve.getLength();
    const l = { i, j, curve, L, uEnd: Math.max(0.2, 1 - STOP / L), T: reduced ? 0 : Math.min(7.5, Math.max(3, 2.2 + L / 150)) };
    airLegs.set(key, l);
    return l;
  }
  const _p = new THREE.Vector3(), _t = new THREE.Vector3(), _place = new THREE.Vector3();
  function airPose(l, u, c) {
    l.curve.getPointAt(Math.min(1, u), _p); _p.y = H;
    l.curve.getPointAt(Math.min(1, u + LOOK / l.L), _t); _t.y = H - 14;
    _place.copy(toV(PXY[l.j], 6));
    _t.lerp(_place, THREE.MathUtils.smoothstep(u, l.uEnd * 0.7, l.uEnd));
    c.position.copy(_p); c.lookAt(_t);
  }
  function playAir(l) {
    enterAir();
    state = 'vol'; cur = l.j; paused = false;
    setBar('vol', l); setProg(0);
    const t0 = performance.now() - shift;
    anim = now => {
      const t = l.T ? clamp01((now - t0) / (l.T * 1000)) : 1;
      const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, speed = t < 0.5 ? 12 * t * t : 12 * (1 - t) ** 2;
      cam.fov = 52 + 22 * speed / 3; cam.updateProjectionMatrix();
      airPose(l, e * l.uEnd, cam);
      setProg(t);
      if (t >= 1) arrive(l.j);
    };
  }

  // ═══ enchaînements ═══
  async function goTo(i, j) {
    const my = ++token;
    hooks.onLeave();
    state = 'vol'; anim = null; paused = false;
    setBar('charge', { i, j }); setProg(0);
    const l = getSV() ? await streetLeg(i, j, setProg) : null;
    if (my !== token || state === 'idle') return;
    if (l) playStreet(l); else playAir(airLeg(i, j));
  }
  function descend() {
    // de très haut au-dessus du quartier jusqu'au-dessus du premier lieu, puis on bascule dans la rue
    enterAir();
    const l = airLeg(POINTS.length - 1, 0);
    const end = new THREE.PerspectiveCamera(); airPose(l, l.uEnd, end);
    const endPos = end.position.clone(), endLook = toV(PXY[0], 0);
    const startPos = toV(PXY[0], 650).add(new THREE.Vector3(220, 0, 420)), ctrl = endPos.clone().setY(380);
    const T = reduced ? 0 : 3400, t0 = performance.now() - shift, my = ++token;
    state = 'vol'; cur = 0;
    setBar('vol', { i: POINTS.length - 1, j: 0, L: 0 }); lbl.textContent = 'Visite guidée · départ'; setProg(0);
    const first = getSV() ? arrivalPano(0).then(id => { if (id) sphere(id, RUE.zStop); return id; }).catch(() => null) : Promise.resolve(null);
    anim = now => {
      const t = T ? clamp01((now - t0) / T) : 1, e = 1 - (1 - t) ** 3;
      cam.position.set(0, 0, 0).addScaledVector(startPos, (1 - e) ** 2).addScaledVector(ctrl, 2 * (1 - e) * e).addScaledVector(endPos, e * e);
      cam.fov = 52; cam.updateProjectionMatrix();
      cam.lookAt(endLook);
      setProg(t);
      if (t >= 1) {
        anim = null;
        first.then(async id => {
          if (my !== token || state === 'idle') return;
          if (!id) return arrive(0);
          // attendre le panorama d'arrivée, puis plonger dans la rue
          while (!ready(id) && state !== 'idle' && my === token) await new Promise(r => setTimeout(r, 100));
          if (state === 'idle' || my !== token) return;
          doFlash(); enterStreet();
          arriveStreet(0, id);              // on entre dans la rue déjà face au lieu
        });
      }
    };
  }

  api.start = () => {
    if (state !== 'idle') return;
    doFlash();
    if (savedDetail == null) { savedDetail = detail.value; detail.value = 2; }
    getLayer()?.addCamera(cam);
    document.body.classList.add('visite');
    hooks.onStart();
    resize();
    descend();
  };
  api.next = () => {
    if (state === 'lieu') { if (cur < POINTS.length - 1) goTo(cur, cur + 1); else { hooks.onLeave(); state = 'fin'; setBar('fin'); } }
    else if (state === 'fin') { state = 'idle'; api.start(); }
    else if (state === 'vol' && anim) anim(Infinity);
  };
  api.pause = () => {
    if (state !== 'vol' || !anim) return;
    paused = !paused;
    if (paused) pauseAt = performance.now(); else shift += performance.now() - pauseAt;
    btn('pause').textContent = paused ? 'Reprendre' : 'Pause';
  };
  api.quit = () => {
    if (state === 'idle') return;
    token++;
    doFlash();
    hooks.onLeave();
    getLayer()?.removeCamera(cam);
    if (savedDetail != null) { detail.value = savedDetail; savedDetail = null; }
    state = 'idle'; phase = 'air'; anim = null; paused = false; bar.hidden = true;
    document.body.classList.remove('visite', 'rue');
    dropSpheres(new Set());
    hooks.onEnd(cur);
  };
  api.update = now => { if (anim && !paused) anim(now - shift); };

  bar.addEventListener('click', e => {
    const a = e.target.closest('button')?.dataset.a;
    if (a === 'next') api.next(); if (a === 'pause') api.pause(); if (a === 'quit') api.quit();
  });
  return api;
}
