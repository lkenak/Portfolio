"""dev.html + js/ → index.html autonome, qui s'ouvre par double-clic (file://).
Les navigateurs refusent les modules JS locaux en file:// : on les embarque dans un seul <script type="module">.
À relancer après chaque modification de dev.html ou de js/ :  python3 tools/bundle.py"""
import re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
LOCAL = re.compile(r"^import\s+(.+?)\s+from\s+'\./([^']+)';\n", re.M)

PKG = re.compile(r"^import\s+.+?\s+from\s+'[^.][^']*';\n", re.M)
hoisted = []

def wrap(name, path):
    src = (ROOT / 'js' / path).read_text(encoding='utf-8')
    for imp in PKG.findall(src):
        if imp not in hoisted: hoisted.append(imp)
    src = PKG.sub('', src)
    named = re.findall(r'^export (?:const|function) (\w+)', src, re.M)
    src = re.sub(r'^export (const|function) ', r'\1 ', src, flags=re.M)
    src = re.sub(r'^export default ', 'return ', src, flags=re.M)
    if named:
        src += '\nreturn { %s };\n' % ', '.join(named)
    return f'// ── js/{path}\nconst {name} = await (async () => {{\n{src}\n}})();\n'

app = (ROOT / 'js/app.js').read_text(encoding='utf-8')
mods, binds = [], []
for spec, path in LOCAL.findall(app):
    name = '__' + re.sub(r'\W', '_', path[:-3])
    if name not in [m[0] for m in mods]:
        mods.append((name, path))
    binds.append(f'const {spec} = {name};' if spec.startswith('{') else f'const {spec} = {name};')
app = LOCAL.sub('', app)
lines = app.split('\n')
last_import = max((i for i, l in enumerate(lines) if l.startswith('import ')), default=-1)
wrapped = ''.join(wrap(n, p) for n, p in mods)
body = '\n'.join(lines[:last_import + 1]) + '\n' + ''.join(h for h in hoisted if h not in app) + wrapped + '\n'.join(binds) + '\n' + '\n'.join(lines[last_import + 1:])

html = (ROOT / 'dev.html').read_text(encoding='utf-8')
tag = '<script type="module" src="js/app.js"></script>'
assert tag in html
html = html.replace(tag, '<script type="module">\n// Fichier généré par tools/bundle.py — modifier dev.html et js/, pas ce fichier.\n' + body + '</script>')
# En ligne (index.html) : les photos restent des fichiers (photos/<id>.jpg, vignettes photos/v/<id>.jpg) : page légère,
# chargée en quelques secondes même en 4G d'amphi (avant le 4 déc., 7,5 Mo de photos embarquées bloquaient la page).
(ROOT / 'index.html').write_text(html, encoding='utf-8', newline='\n')
print('index.html', len(html.encode()) // 1024, 'Ko,', len(mods), 'modules embarqués')
# Hors ligne (index-horsligne.html, plan B sur clé USB, non servi) : photos embarquées,
# car en file:// le canvas refuse les images locales (origine « null »).
import base64, json
photos = {f'photos/{f.name}': 'data:image/jpeg;base64,' + base64.b64encode(f.read_bytes()).decode() for f in sorted((ROOT / 'photos').glob('*.jpg'))}
off = html.replace('<script src="data/points.js"></script>', '<script src="data/points.js"></script>\n<script>window.PHOTOS = ' + json.dumps(photos) + ';</script>')
(ROOT / 'index-horsligne.html').write_text(off, encoding='utf-8', newline='\n')
print('index-horsligne.html', len(off.encode()) // 1024, 'Ko')
