"""OSM (Overpass, out geom) -> data/quartier.js : coordonnées locales en mètres, compactes."""
import json, math, sys

SRC, DST = sys.argv[1], sys.argv[2]
LAT0, LON0 = 48.8660, 2.3565          # centre ~ CNAM / Arts et Métiers
KX = 111320 * math.cos(math.radians(LAT0))
KY = 110540

def xy(p):  # x vers l'est, y vers le nord, arrondi au décimètre
    return [round((p['lon'] - LON0) * KX, 1), round((p['lat'] - LAT0) * KY, 1)]

def ring(geom):
    pts = [xy(p) for p in geom]
    if len(pts) > 1 and pts[0] == pts[-1]:
        pts.pop()
    return pts

def height(t):
    try:
        if 'height' in t:
            return round(float(t['height'].replace('m', '').strip()), 1)
        if 'building:levels' in t:
            return round(float(t['building:levels']) * 3.2 + 1.5, 1)
    except ValueError:
        pass
    return 16.0                          # gabarit haussmannien moyen

def join_rings(ways):
    """Assemble des segments de relation en anneaux fermés."""
    segs = [w[:] for w in ways if len(w) > 1]
    rings = []
    while segs:
        cur = segs.pop(0)
        changed = True
        while cur[0] != cur[-1] and changed:
            changed = False
            for i, s in enumerate(segs):
                if s[0] == cur[-1]: cur += s[1:]
                elif s[-1] == cur[-1]: cur += s[::-1][1:]
                elif s[-1] == cur[0]: cur = s + cur[1:]
                elif s[0] == cur[0]: cur = s[::-1] + cur[1:]
                else: continue
                segs.pop(i); changed = True; break
        if cur[0] == cur[-1]:
            rings.append(cur[:-1])
    return rings

ROAD_W = {'primary': 14, 'secondary': 12, 'tertiary': 10, 'residential': 8,
          'unclassified': 7, 'living_street': 6, 'pedestrian': 7, 'footway': 3}
els = json.load(open(SRC))['elements']
out = {'origin': [LAT0, LON0], 'buildings': [], 'roads': [], 'parks': [], 'boundary': [], 'names': []}
named = {}
for e in els:
    t = e.get('tags', {})
    if e['type'] == 'way' and 'building' in t and 'geometry' in e:
        out['buildings'].append([height(t), [ring(e['geometry'])]])
    elif e['type'] == 'relation' and 'building' in t:
        outer = join_rings([[xy(p) for p in m['geometry']] for m in e['members'] if m['role'] == 'outer' and 'geometry' in m])
        inner = join_rings([[xy(p) for p in m['geometry']] for m in e['members'] if m['role'] == 'inner' and 'geometry' in m])
        for o in outer:
            out['buildings'].append([height(t), [o] + inner])
    elif e['type'] == 'way' and t.get('highway') in ROAD_W and 'geometry' in e:
        out['roads'].append([ROAD_W[t['highway']], [xy(p) for p in e['geometry']]])
        n = t.get('name')
        if n and t['highway'] in ('primary', 'secondary', 'tertiary'):
            pts = [xy(p) for p in e['geometry']]
            L = sum(math.dist(a, b) for a, b in zip(pts, pts[1:]))
            if L > named.get(n, (0,))[0]:
                named[n] = (L, pts)
    elif e['type'] == 'way' and t.get('leisure') == 'park' and 'geometry' in e:
        out['parks'].append(ring(e['geometry']))
    elif e['type'] == 'relation' and t.get('boundary') == 'administrative':
        out['boundary'] = join_rings([[xy(p) for p in m['geometry']] for m in e['members'] if 'geometry' in m])
out['names'] = [[n, v[1]] for n, v in named.items()]
s = json.dumps(out, separators=(',', ':'), ensure_ascii=False)
open(DST, 'w').write('// Données © contributeurs OpenStreetMap (ODbL) — générées par tools/build_data.py\nwindow.QUARTIER=' + s + ';\n')
print(len(out['buildings']), 'bâtiments', len(out['roads']), 'voies', len(out['names']), 'noms', len(s)//1024, 'Ko', 'boundary rings', len(out['boundary']))
