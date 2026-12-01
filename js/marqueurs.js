// Marqueurs et noms de rues dessinés DANS la scène 3D (sprites), pas en HTML par-dessus :
// ils sont rendus dans la même image que la carte, donc ne peuvent pas se décaler pendant un déplacement ou un zoom.
// Taille constante à l'écran, ancrage sur la surface réelle (rue ou toit) par lancer de rayon périodique,
// clic par lancer de rayon sur les sprites, nom du lieu en info-bulle au survol.

const MONO = '"IBM Plex Mono", ui-monospace, monospace';
const DPR = Math.min(3, Math.max(2, devicePixelRatio));

export function createMarkers({ THREE, scene, camera, renderer, points, PXY, toV, streets, label, onPick }) {
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const group = new THREE.Group();
  group.renderOrder = 10;
  scene.add(group);

  // ── dessin d'une étiquette sur canvas → texture ; taille renvoyée en pixels CSS
  function canvasTex(w, h, draw) {
    const c = document.createElement('canvas');
    c.width = Math.ceil(w * DPR); c.height = Math.ceil(h * DPR);
    const g = c.getContext('2d'); g.scale(DPR, DPR);
    draw(g);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
    return t;
  }
  function fillStatut(g, statut, x, y, s, ink, minium) {
    if (statut === 'deux') {
      g.fillStyle = ink; g.beginPath(); g.moveTo(x, y); g.lineTo(x + s, y); g.lineTo(x, y + s); g.fill();
      g.fillStyle = minium; g.beginPath(); g.moveTo(x + s, y); g.lineTo(x + s, y + s); g.lineTo(x, y + s); g.fill();
    } else { g.fillStyle = statut === 'passe' ? minium : ink; g.fillRect(x, y, s, s); }
  }
  function drawLabel(p, i, on) {
    const ink = css('--ink'), paper = css('--paper'), minium = css('--minium');
    const num = String(i + 1).padStart(2, '0');
    const font = `500 11px ${MONO}`;
    const m = document.createElement('canvas').getContext('2d'); m.font = font;
    const nameW = on ? Math.ceil(m.measureText(p.nom).width) + 8 : 0;
    const pad = on ? 5 : 0;                                         // place pour le contour de sélection
    const bw = 3 + 20 + 3 + nameW, bh = 26, w = bw + pad * 2, h = bh + pad * 2;
    const tex = canvasTex(w, h, g => {
      if (on) { g.strokeStyle = ink; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, h - 3); }
      g.fillStyle = paper; g.fillRect(pad, pad, bw, bh);
      g.strokeStyle = p.statut === 'passe' ? minium : ink; g.lineWidth = 1.5; g.strokeRect(pad + 0.75, pad + 0.75, bw - 1.5, bh - 1.5);
      fillStatut(g, p.statut, pad + 3, pad + 3, 20, ink, minium);
      g.font = font; g.textBaseline = 'middle'; g.textAlign = 'center';
      g.fillStyle = p.statut === 'dure' ? paper : '#fff'; g.fillText(num, pad + 13, pad + 13.5);
      if (on) { g.textAlign = 'left'; g.fillStyle = ink; g.fillText(p.nom, pad + 29, pad + 13.5); }
    });
    return { tex, w, h, pad };
  }
  function drawDot(p) {
    const ink = css('--ink'), paper = css('--paper'), minium = css('--minium');
    return canvasTex(12, 12, g => { g.fillStyle = paper; g.fillRect(0, 0, 12, 12); fillStatut(g, p.statut, 2, 2, 8, ink, minium); });
  }
  function drawStreet(text) {
    const font = `500 9.5px ${MONO}`, t = text.toUpperCase();
    const m = document.createElement('canvas').getContext('2d'); m.font = font;
    const sp = 1.3, w = Math.ceil(m.measureText(t).width + sp * t.length) + 10, h = 16;
    const tex = canvasTex(w, h, g => {
      g.fillStyle = css('--paper'); g.fillRect(0, 0, w, h);
      g.font = font; g.fillStyle = css('--ink-2'); g.textBaseline = 'middle';
      let x = 5; for (const ch of t) { g.fillText(ch, x, h / 2 + 0.5); x += g.measureText(ch).width + sp; }
    });
    return { tex, w, h };
  }
  const spriteMat = tex => new THREE.SpriteMaterial({ map: tex, depthTest: false, depthWrite: false, transparent: true });   // taille fixe gérée dans update() : sizeAttenuation=false fausse le lancer de rayon des sprites en orthographique

  // ── objets
  const items = points.map((p, i) => {
    const lab = new THREE.Sprite(spriteMat(null)), dot = new THREE.Sprite(spriteMat(null));
    lab.renderOrder = 12; dot.renderOrder = 11;
    lab.userData.i = dot.userData.i = i;
    group.add(lab, dot);
    return { p, i, xy: PXY[i], h: 1, lab, dot, w: 0, hh: 0, pad: 0, on: false, dim: false };
  });
  const streetItems = streets.map(([name, xy]) => {
    const s = new THREE.Sprite(spriteMat(null)); s.renderOrder = 9; group.add(s);
    return { name, xy, s, w: 0, h: 0 };
  });
  function paint(it) {
    it.lab.material.map?.dispose();
    const d = drawLabel(it.p, it.i, it.on);
    it.lab.material.map = d.tex; it.lab.material.needsUpdate = true;
    it.w = d.w; it.hh = d.h; it.pad = d.pad;
  }
  function paintAll() {
    for (const it of items) {
      paint(it);
      it.dot.material.map?.dispose(); it.dot.material.map = drawDot(it.p); it.dot.material.needsUpdate = true;
    }
    for (const st of streetItems) {
      st.s.material.map?.dispose();
      const d = drawStreet(st.name); st.s.material.map = d.tex; st.s.material.needsUpdate = true; st.w = d.w; st.h = d.h;
    }
  }
  paintAll();
  document.fonts?.ready.then(paintAll);                 // redessiner une fois la police mono chargée
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paintAll);

  // ── ancrage sur la surface affichée (Google ou maquette) : quelques rayons, pas à chaque image
  const ray = new THREE.Raycaster(), down = new THREE.Vector3(0, -1, 0);
  let surface = null;
  function anchor() {
    if (!surface) return;
    surface.updateMatrixWorld(true);
    for (const it of items) {
      ray.set(toV(it.xy, 600), down);
      const hit = ray.intersectObject(surface, true).find(h => h.object.isMesh && h.point.y < 250 && h.point.y > -50);
      if (hit) it.h = hit.point.y + 0.5;
    }
  }
  const timer = setInterval(anchor, 1500);

  // ── chaque image : position et taille constante en pixels
  function update() {
    const H = renderer.domElement.clientHeight || innerHeight;
    const k = (camera.top - camera.bottom) / camera.zoom / H;      // unités monde par pixel CSS (caméra orthographique)
    for (const it of items) {
      const pos = toV(it.xy, it.h);
      it.dot.position.copy(pos); it.lab.position.copy(pos);
      it.dot.scale.set(12 * k, 12 * k, 1);
      it.lab.scale.set(it.w * k, it.hh * k, 1);
      // l'étiquette s'accroche en haut à droite du point (le contour de sélection déborde autour)
      it.lab.center.set(-(4 - it.pad) / it.w, -(4 - it.pad) / it.hh);
      const op = it.dim ? 0.18 : 1;
      it.lab.material.opacity = it.dot.material.opacity = op;
    }
    const showStreets = camera.zoom >= 0.8;
    for (const st of streetItems) {
      st.s.visible = showStreets;
      st.s.position.copy(toV(st.xy, 1));
      st.s.scale.set(st.w * k, st.h * k, 1);
    }
  }

  // ── survol et clic (un clic = pression + relâchement sans glisser)
  const tip = document.createElement('div');
  tip.className = 'map-tip'; tip.hidden = true;
  document.body.appendChild(tip);
  const ndc = new THREE.Vector2(), el = renderer.domElement;
  function pick(e) {
    const r = el.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(items.flatMap(it => [it.lab, it.dot]), false);
    return hits.length ? items[hits[0].object.userData.i] : null;
  }
  let downAt = null;
  el.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; });
  el.addEventListener('pointerup', e => {
    if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5) return;
    const it = pick(e);
    if (it) onPick(it.i);
  });
  el.addEventListener('pointermove', e => {
    if (e.buttons) { tip.hidden = true; return; }
    const it = pick(e);
    el.style.cursor = it ? 'pointer' : '';
    if (!it) { tip.hidden = true; return; }
    tip.hidden = false;
    tip.textContent = `${String(it.i + 1).padStart(2, '0')} · ${it.p.nom} — ${it.p.lieu || ""}`;
    tip.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`;
  });
  el.addEventListener('pointerleave', () => { tip.hidden = true; });

  return {
    update,
    setSurface(obj) { surface = obj; for (const it of items) it.h = 1; anchor(); },
    setActive(i) { for (const it of items) { const on = it.i === i; if (on !== it.on) { it.on = on; paint(it); } } },
    setVisible(v) { group.visible = v; },
    setDim(pred) { for (const it of items) it.dim = pred(it.p); },
    dispose() { clearInterval(timer); group.removeFromParent(); tip.remove(); },
  };
}
