// Street View via la Map Tiles API (même clé que les tuiles 3D) : session, recherche de panoramas, métadonnées,
// tuiles, et assemblage en image équirectangulaire.
// Mise en cache conforme aux règles Google :
//   · identifiants de panorama : stockage sans limite autorisé → localStorage (itinéraires déjà calculés)
//   · métadonnées et tuiles : en mémoire, 1 h au plus (Cache-Control: private, max-age=3600) → réutilisées sans frais
//   · jeton de session : réutilisé jusqu'à son expiration

const API = 'https://tile.googleapis.com/v1';
const HOUR = 3600e3;
const TILE = 512;

export function createStreetView({ key, conso }) {
  const store = {
    get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  let session = null, pending = null;
  async function token() {
    if (session && session.exp > Date.now() + HOUR) return session.token;
    const s = store.get('sv-session');
    if (s && s.k === key.slice(-6) && s.exp > Date.now() + HOUR) { session = s; return s.token; }
    pending ??= fetch(`${API}/createSession?key=${key}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mapType: 'streetview', language: 'fr-FR', region: 'FR' }),
    }).then(async r => {
      if (!r.ok) throw new Error(`Street View indisponible (${r.status})`);
      const d = await r.json();
      session = { token: d.session, exp: +d.expiry * 1000, k: key.slice(-6) };
      store.set('sv-session', session);
      return session.token;
    }).finally(() => { pending = null; });
    return pending;
  }
  const qs = async () => `session=${await token()}&key=${key}`;

  // ── identifiants de panorama pour une liste de points (par lots de 100) ; '' = rien à proximité
  async function panoIds(locations, radius) {
    const out = [];
    for (let i = 0; i < locations.length; i += 100) {
      const r = await fetch(`${API}/streetview/panoIds?${await qs()}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locations: locations.slice(i, i + 100), radius }),
      });
      conso.count('svMeta');
      const d = await r.json();
      out.push(...(d.panoIds || locations.slice(i, i + 100).map(() => '')));
    }
    return out;
  }

  // ── métadonnées (position, cap du centre de l'image, date, droits), en mémoire 1 h
  const meta = new Map();
  async function metadata(id) {
    const m = meta.get(id);
    if (m && Date.now() - m.t < HOUR) return m.d;
    const r = await fetch(`${API}/streetview/metadata?${await qs()}&panoId=${id}`);
    conso.count('svMeta');
    const d = await r.json();
    meta.set(id, { t: Date.now(), d });
    return d;
  }
  // panorama de la voiture Google (pas une photo d'intérieur ou de particulier)
  // les panoramas de la voiture Google portent aussi « From the Owner » : c'est le photographe qui les distingue
  const official = d => /photo by:\s*google\b/i.test(d.copyright || '') && d.imageWidth >= 13000 && !String(d.panoId).startsWith('CAoS');

  // ── tuiles, en mémoire 1 h : une tuile déjà vue n'est ni retéléchargée ni facturée
  const tiles = new Map();
  async function tile(id, z, x, y, quiet = false) {
    const k = `${id}/${z}/${x}/${y}`, m = tiles.get(k);
    if (m && Date.now() - m.t < HOUR) { if (!quiet) conso.count('svReuse'); return m.p; }
    const p = (async () => {
      const r = await fetch(`${API}/streetview/tiles/${z}/${x}/${y}?${await qs()}&panoId=${id}`);
      if (!r.ok) throw new Error(`tuile ${r.status}`);
      return r.blob();
    })();
    conso.count('sv');
    tiles.set(k, { t: Date.now(), p });
    p.catch(() => tiles.delete(k));
    return p;
  }
  // nombre de niveaux : la largeur pleine résolution vaut 512 × 2^zmax
  const zmax = d => Math.ceil(Math.log2(d.imageWidth / TILE));
  function grid(d, z) {
    const s = 2 ** (zmax(d) - z), W = Math.ceil(d.imageWidth / s), H = Math.ceil(d.imageHeight / s);
    return { W, H, cols: Math.ceil(W / TILE), rows: Math.ceil(H / TILE) };
  }
  // télécharge (ou réutilise) toutes les tuiles d'un panorama à un niveau donné
  async function prefetch(id, z) {
    const d = await metadata(id), g = grid(d, z), jobs = [];
    for (let y = 0; y < g.rows; y++) for (let x = 0; x < g.cols; x++) jobs.push(tile(id, z, x, y));
    const res = await Promise.allSettled(jobs);
    const failed = res.filter(r => r.status === 'rejected').length;
    if (failed === res.length) throw new Error(`panorama ${id} indisponible`);
    return d;
  }
  // assemble l'image équirectangulaire dans un canvas
  async function panorama(id, z) {
    const d = await prefetch(id, z), g = grid(d, z);
    const c = document.createElement('canvas'); c.width = g.W; c.height = g.H;
    const ctx = c.getContext('2d');
    const imgs = [];
    for (let y = 0; y < g.rows; y++) for (let x = 0; x < g.cols; x++) imgs.push(tile(id, z, x, y, true).then(createImageBitmap).then(b => { ctx.drawImage(b, x * TILE, y * TILE); b.close(); }));
    await Promise.allSettled(imgs);          // une tuile manquante laisse une zone vide, pas un panorama perdu
    return { canvas: c, meta: d };
  }

  // purge : rien n'est gardé plus d'une heure
  setInterval(() => {
    const now = Date.now();
    for (const [k, v] of tiles) if (now - v.t > HOUR) tiles.delete(k);
    for (const [k, v] of meta) if (now - v.t > HOUR) meta.delete(k);
  }, 300e3);

  return { panoIds, metadata, official, prefetch, panorama, store };
}
