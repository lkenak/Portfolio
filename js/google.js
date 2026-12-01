// Fond photoréaliste Google (Map Tiles API, 3D Tiles), recentré sur le repère de la carte.
// Le quartier est chargé finement, l'extérieur au minimum et passé dans l'ombre.
// Les tuiles se froissent avec le curseur Temps et suivent le filtre Dure / Passe, comme la maquette alu :
// on recalcule dans le shader la même proximité aux lieux que prox() côté JS.
import { TilesRenderer } from '3d-tiles-renderer';
import { GoogleCloudAuthPlugin, ReorientationPlugin, GLTFExtensionsPlugin, LoadRegionPlugin, SphereRegion } from '3d-tiles-renderer/plugins';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

// opts : { THREE, renderer, camera, key, origin:[lat,lon], boundary, points:[{xy, statut}], waves, crumple, filter, detail, outside, onFail, onReady }
const LIEUX_ECLAIRES = false;  // false = seul le périmètre officiel du quartier est éclairé

export function createGoogleLayer(o) {
  const { THREE } = o;
  const root = new THREE.Group();           // le plugin oriente tiles.group ; on ne tourne que ce parent
  root.rotation.y = Math.PI;                // tuiles : +Z nord, +X ouest → carte : -Z nord, +X est

  // ── masque du quartier, vu de dessus (1 dedans, 0 dehors, bord adouci)
  const MB = { minX: -900, maxX: 1100, minY: -800, maxY: 900 };
  const mask = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 512;
    const g = c.getContext('2d'), W = MB.maxX - MB.minX, H = MB.maxY - MB.minY;
    g.fillStyle = '#000'; g.fillRect(0, 0, 512, 512);
    g.filter = 'blur(6px)'; g.fillStyle = '#fff'; g.beginPath();
    o.boundary.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo']((x - MB.minX) / W * 512, (MB.maxY - y) / H * 512));
    g.closePath(); g.fill();
    // test : un cercle de lumière autour de chaque lieu, pour que ceux hors périmètre (01, 10) soient éclairés aussi
    if (LIEUX_ECLAIRES) for (const { xy } of o.points) {
      g.beginPath(); g.arc((xy[0] - MB.minX) / W * 512, (MB.maxY - xy[1]) / H * 512, 75 / W * 512, 0, Math.PI * 2); g.fill();
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace;
    return t;
  })();

  // lieux : (x, z, retient « dure », retient « passe »)
  const pts = o.points.map(({ xy, statut }) => new THREE.Vector4(xy[0], -xy[1], statut !== 'passe' ? 1 : 0, statut !== 'dure' ? 1 : 0));
  const N = pts.length, NW = o.waves.length;
  const uniforms = { uMask: { value: mask }, uOut: o.outside, uK: o.crumple, uW: { value: o.waves }, uPts: { value: pts }, uF: o.filter };

  const patch = mat => {
    mat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, uniforms);
      sh.vertexShader = `uniform float uK; uniform vec4 uW[${NW}]; uniform vec4 uPts[${N}]; uniform vec2 uF; varying vec3 vMW; varying float vDim;\n` +
        sh.vertexShader.replace('#include <project_vertex>', `
          vec4 wpos = modelMatrix * vec4(transformed, 1.0);
          float pd = 0.0, pp = 0.0;
          for (int i = 0; i < ${N}; i++) {
            vec2 d = wpos.xz - uPts[i].xy;
            float w = exp(-dot(d, d) / ${(95 * 95).toFixed(1)});
            pd = max(pd, w * uPts[i].z); pp = max(pp, w * uPts[i].w);
          }
          float h = 0.0;
          for (int i = 0; i < ${NW}; i++) h += uW[i].w * (1.0 - abs(sin(wpos.x * uW[i].x + wpos.z * uW[i].y + uW[i].z)));
          wpos.y += h * uK * max(0.12, 1.0 + 1.1 * pp - 0.85 * pd);
          vMW = wpos.xyz;
          vDim = (uF.x + uF.y) > 0.0 ? 1.0 - max(uF.x * pd, uF.y * pp) : 0.0;
          vec4 mvPosition = viewMatrix * wpos;
          gl_Position = projectionMatrix * mvPosition;`);
      sh.fragmentShader = `uniform sampler2D uMask; uniform float uOut; uniform float uK; varying vec3 vMW; varying float vDim;\n` +
        sh.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>
          vec2 muv = vec2((vMW.x - ${MB.minX.toFixed(1)}) / ${(MB.maxX - MB.minX).toFixed(1)}, (-vMW.z - ${MB.minY.toFixed(1)}) / ${(MB.maxY - MB.minY).toFixed(1)});
          float inQ = (muv.x < 0.0 || muv.y < 0.0 || muv.x > 1.0 || muv.y > 1.0) ? 0.0 : texture2D(uMask, muv).r;
          // froissé : les facettes accrochent une lumière rasante, comme une feuille d'alu
          vec3 n = normalize(cross(dFdx(vMW), dFdy(vMW)));
          float facet = 0.62 + 0.55 * max(dot(n, normalize(vec3(-0.5, 0.8, 0.3))), 0.0);
          gl_FragColor.rgb *= mix(1.0, facet, clamp(uK * 2.5, 0.0, 1.0));
          float lum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(lum) * 0.32, max((1.0 - inQ) * uOut, vDim * 0.8));`);
    };
    mat.customProgramCacheKey = () => 'quartier-google';
    mat.needsUpdate = true;
  };

  const tiles = new TilesRenderer();
  tiles.registerPlugin(new GoogleCloudAuthPlugin({ apiToken: o.key, autoRefreshToken: true }));
  tiles.registerPlugin(new GLTFExtensionsPlugin({ dracoLoader: new DRACOLoader().setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/') }));
  // pas de TilesFadePlugin : il remplace onBeforeCompile des matériaux et annule l'assombrissement hors quartier
  tiles.registerPlugin(new ReorientationPlugin({ lat: o.origin[0] * Math.PI / 180, lon: o.origin[1] * Math.PI / 180, height: 80 }));
  // chargement ciblé : rien au-delà de ~1,1 km, détail forcé dans le quartier, le plus grossier possible autour
  const QC = new THREE.Vector3(85, 0, -40);
  const maskR = new SphereRegion({ mask: true, sphere: new THREE.Sphere(new THREE.Vector3(), 1100) });
  const detailR = new SphereRegion({ errorTarget: o.detail.value, sphere: new THREE.Sphere(new THREE.Vector3(), 600) });
  const regions = new LoadRegionPlugin();
  tiles.registerPlugin(regions);
  regions.addRegion(maskR); regions.addRegion(detailR);
  tiles.addEventListener('load-model', ({ scene }) => scene.traverse(m => { if (m.isMesh) patch(m.material); }));
  tiles.addEventListener('load-error', e => { if (tiles.stats.loaded === 0) o.onFail?.(e.error?.message || 'chargement refusé'); });
  tiles.setCamera(o.camera);
  root.add(tiles.group);

  // sol des tuiles calé sur y = 0, une fois que des tuiles fines sont là
  const ray = new THREE.Raycaster();
  let grounded = false, readyFired = false;
  // caméras qui pilotent le chargement : la vue de la carte, plus celles de la visite (vol, préchargement)
  const cams = new Set([o.camera]);
  function update() {
    for (const c of cams) tiles.setResolutionFromRenderer(c, o.renderer);
    tiles.errorTarget = 40;
    root.updateMatrixWorld(true);
    const c = tiles.group.worldToLocal(QC.clone());
    maskR.sphere.center.copy(c); detailR.sphere.center.copy(c);
    detailR.errorTarget = o.detail.value;
    tiles.update();
    if (!grounded && tiles.stats.visible > 20) {
      ray.set(new THREE.Vector3(QC.x, 2000, QC.z), new THREE.Vector3(0, -1, 0));
      const hit = ray.intersectObject(tiles.group, true).find(h => h.object.isMesh && Math.abs(h.point.y) < 300);
      if (hit) { root.position.y -= hit.point.y; grounded = true; }
    }
    if (!readyFired && tiles.stats.loaded > 0) { readyFired = true; o.onReady?.(); }
  }
  const attributions = () => {
    const a = tiles.getAttributions?.() || [];
    return { text: a.filter(x => x.type === 'string').map(x => x.value).join(' · '), logo: a.find(x => x.type === 'image')?.value };
  };
  const addCamera = c => { if (!cams.has(c)) { cams.add(c); tiles.setCamera(c); } };
  const removeCamera = c => { if (c !== o.camera && cams.delete(c)) tiles.deleteCamera(c); };
  return { root, update, attributions, addCamera, removeCamera, dispose: () => { tiles.dispose(); root.removeFromParent(); } };
}
