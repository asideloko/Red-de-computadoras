import re, json, shutil, pathlib
SRC = pathlib.Path('/home/claude/src/networking_md')
DOCS = pathlib.Path('/home/claude/site/docs')

# mapa de archivos -> destino
fmap = {}
for i in range(1, 16):
    fmap[f'{i+3:02d}_tema_{i:02d}.md'] = f'tema-{i:02d}.md'
fmap.update({
 '19_conclusion.md':'conclusion.md','20_glosario.md':'glosario.md','21_anexos.md':'anexos.md',
 '22_acronimos.md':'acronimos.md','23_sistema_grafico.md':'sistema-grafico.md',
 '24_derechos_licencia_aviso_legal.md':'derechos.md','25_referencias_bibliograficas.md':'bibliografia.md',})

def url(fname):  # url relativa del sitio
    return fmap[fname][:-3] + '/'

# --- copiar figuras
for p in (SRC/'Pictures').iterdir():
    shutil.copy(p, DOCS/'assets/figuras'/p.name)

navline = re.compile(r'^\s*\[(?:← Anterior|Mapa de conocimientos|Siguiente →)\].*$', re.M)
def clean(text):
    lines = text.split('\n')
    # quitar línea de navegación inicial
    while lines and (not lines[0].strip() or navline.match(lines[0])):
        lines.pop(0)
    # quitar navegación final y separador
    while lines and (not lines[-1].strip() or navline.match(lines[-1]) or lines[-1].strip()=='---'):
        lines.pop()
    t = '\n'.join(lines) + '\n'
    t = t.replace('](Pictures/', '](../assets/figuras/')
    for old, new in fmap.items():
        t = t.replace(f']({old}', f']({new}')
    return t

for old, new in fmap.items():
    t = clean((SRC/old).read_text(encoding='utf-8'))
    (DOCS/new).write_text(t, encoding='utf-8')

# --- parsear mapa -> ruta
mapa = (SRC/'00_mapa_conocimientos.md').read_text(encoding='utf-8')
link = re.compile(r'\[([^\]]+)\]\(([^)#]+)#([^)]+)\)')
FIX = {'dinámicas':'Rutas dinámicas','modos':'Modos de IPsec','snooping':'IGMP snooping','colisión':'Dominios de colisión',
       'Herramientas':'Herramientas complementarias','troubleshooting':'Flujo de troubleshooting','core':'Capa de núcleo',
       'acceso':'Capa de acceso','distribución':'Capa de distribución','redundancia':'Redundancia','Core':'Core routers',
       '5':'Banda de 5 GHz','2.4':'Banda de 2.4 GHz','6 GHz':'Banda de 6 GHz'}
temas = []
cur = None
for line in mapa.split('\n'):
    m = re.match(r'## Tema (\d+) · \[([^\]]+)\]\(([^)#]+)#', line)
    if m:
        cur = {'n': int(m.group(1)), 'titulo': m.group(2), 'file': m.group(3), 'chips': []}
        temas.append(cur); continue
    if line.startswith('## '):
        cur = None; continue
    if cur and re.match(r'\s*- ', line):
        body = line.strip()[2:]
        links = link.findall(body)
        if not links: continue
        first = links[0]
        # patrón "[A](x): [b](y)..." -> solo A
        if re.match(r'\[[^\]]+\]\([^)]*\):', body):
            links = [first]
        for txt, f, a in links:
            txt = FIX.get(txt, txt[0].upper() + txt[1:])
            cur['chips'].append({'t': txt, 'u': url(f) + '#' + a, 'a': a, 'f': f})
json.dump(temas, open('/home/claude/site/temas.json','w'), ensure_ascii=False, indent=1)
for t in temas: print(t['n'], t['titulo'], len(t['chips']), [c['t'] for c in t['chips']][:12])
