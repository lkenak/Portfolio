"""Obscurité de la carte : des voiles successifs, chacun percé du périmètre du quartier (OSM) élargi de d mètres.
Les voiles s'additionnent : l'obscurité augmente en s'éloignant du quartier, avec un fondu doux sur la frontière.
Base : périmètre + MARGE m, pour que la lumière longe la rue de bordure sans la couper au milieu.
Résultat dans data/limite.js (lu par js/app.js, qui fixe l'opacité de chaque voile).
À relancer si le périmètre change :  python3 tools/build_limite.py   (nécessite shapely)"""
import json, math, pathlib
from shapely.geometry import Polygon

MARGE = 12
FONDU = [0, 8, 17, 28, 42]          # frontière : 5 voiles rapprochés = fondu sur ~40 m
LOIN = [140, 240, 380, 560, 800]     # puis de plus en plus sombre en s'éloignant

ROOT = pathlib.Path(__file__).resolve().parent.parent
q = (ROOT / 'data/quartier.js').read_text(); Q = json.loads(q[q.index('{'):q.rindex('}') + 1])
LAT0, LON0 = Q['origin']; KX = 111320 * math.cos(math.radians(LAT0)); KY = 110540
base = Polygon(Q['boundary'][0]).buffer(MARGE, join_style=2, mitre_limit=3)
layers = []
for d in FONDU + LOIN:
    z = base.buffer(d, quad_segs=6, join_style=1 if d > 20 else 2, mitre_limit=3).simplify(1.5)
    rings = [z] if z.geom_type == 'Polygon' else list(z.geoms)
    layers.append({'d': d, 'rings': [[[round(LAT0 + y / KY, 6), round(LON0 + x / KX, 6)] for x, y in r.exterior.coords] for r in rings]})
(ROOT / 'data/limite.js').write_text('// Généré par tools/build_limite.py : voiles d\'obscurité, chacun percé du quartier élargi de d m ; anneaux [lat, lon].\nwindow.LIMITE = ' + json.dumps(layers) + ';\n')
print(len(layers), 'voiles,', sum(len(r) for l in layers for r in l['rings']), 'points')
