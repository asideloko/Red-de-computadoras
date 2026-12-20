import re, json, pathlib, sys
import markdown
from urllib.parse import quote
# uso: python tools/make_tree.py RUTA_AL_REPO_FUNDAMENTOS   (carpeta del repo Fundamentos-de-Redes, la que contiene docs/)
# Lee docs/01-TEMAS/tema-NN.md y calcula los anclajes (#id) exactamente como los genera el sitio desplegado.
ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '../Fundamentos-de-Redes')
SRC = ROOT / 'docs' / '01-TEMAS'
ACR_MD = ROOT / 'docs' / '02-REFERENCIA' / 'acronimos.md'
MD_EXT = ['toc', 'attr_list', 'md_in_html', 'admonition', 'footnotes', 'def_list', 'pymdownx.superfences']
OUT = pathlib.Path(__file__).resolve().parent.parent / 'docs' / 'index.md'
temas = json.load(open(pathlib.Path(__file__).resolve().parent / 'temas.json'))
def archivo_tema(n):
    f = SRC / ('tema-%02d.md' % n)
    if not f.exists(): raise SystemExit('No encuentro %s' % f)
    return f
def archivo_acr():
    return ACR_MD if ACR_MD.exists() else None
COL = {1:'#a855f7',2:'#ec4899',3:'#22d3ee',4:'#3b82f6',5:'#8b5cf6',6:'#10b981',7:'#14b8a6',8:'#f43f5e',
       9:'#f97316',10:'#f59e0b',11:'#84cc16',12:'#d946ef',13:'#0ea5e9',14:'#6366f1',15:'#22c55e'}
# acrónimos del glosario para conservar mayúsculas
ACR = set()
for l in (archivo_acr().read_text(encoding='utf-8').split('\n') if archivo_acr() else []):
    c = [x.strip() for x in l.split('|')]
    if len(c) > 3 and re.fullmatch(r'[A-Za-z0-9/+.\-]{2,12}', c[2]) and c[2].upper() == c[2]:
        ACR.add(c[2])
ACR |= {'IP','IPv4','IPv6','LAN','WAN','VLAN','VPN','DNS','DHCP','NAT','MTU','NIC','OSI','TCP','UDP','QoS','VoIP','IoT','WLAN','MAN','PAN','SD-WAN','SDN','BGP','OSPF','VRRP','STP','ARP','ICMP','SSH','TLS','IPsec','MPLS','VXLAN','DMZ','IDS','IPS','DWDM','PoE','HTTP','HTTPS','FTP','SMTP','SNMP','NTP','TTL','CIDR','VLSM','ACL','MAC','CRC','USB','SSID','Wi-Fi','LED','API','Linux','RFC','IEEE','ISP','CDN','VM','NFV'}
ACRU = {a.upper(): a for a in ACR}

def suave(t):
    t = re.sub(r'\s+', ' ', t).strip()
    letras = [c for c in t if c.isalpha()]
    if not letras or not all(c.isupper() for c in letras): return t
    out = []
    for w in t.split(' '):
        core = re.sub(r'^\W+|\W+$', '', w)
        if core.upper() in ACRU: out.append(w.replace(core, ACRU[core.upper()]))
        elif re.search(r'\d', w): out.append(w)
        else: out.append(w.lower())
    s = ' '.join(out)
    for i, ch in enumerate(s):
        if ch.isalpha(): s = s[:i] + ch.upper() + s[i+1:]; break
    return s

nodos = [{'i':0,'p':-1,'d':0,'t':0,'l':'NETWORKING','u':''}]
def recorrer(tokens, padre, t):
    """cada encabezado h2–h4 del tema es un nodo; 'u' = tema-NN.html#id (relativo a .../01-TEMAS/)"""
    for tk in tokens:
        if tk['level'] > 4: continue
        txt = re.sub(r'<[^>]+>', '', tk['name']).strip()
        if not txt: continue
        nid = len(nodos)
        nodos.append({'i':nid,'p':padre,'d':nodos[padre]['d'] + 1,'t':t,'l':suave(txt),'u':'tema-%02d.html#%s' % (t, tk['id'])})
        recorrer(tk['children'], nid, t)
for t in temas:
    n = t['n']; tid = len(nodos)
    nodos.append({'i':tid,'p':0,'d':1,'t':n,'l':t['titulo'],'u':'tema-%02d.html' % n})
    md = markdown.Markdown(extensions=MD_EXT)
    md.convert(archivo_tema(n).read_text(encoding='utf-8'))
    # el h1 del tema es el nodo del tema; sus hijos son los h2…
    h1 = md.toc_tokens[0]
    recorrer(h1['children'], tid, n)
print('nodos', len(nodos), 'prof máx', max(x['d'] for x in nodos))
data = {'temas':[{'n':t['n'],'titulo':t['titulo'],'color':COL[t['n']]} for t in temas],
        'nodos':nodos}
js = json.dumps(data, ensure_ascii=False, separators=(',',':')).replace('</','<\\/')
lista = ''.join(f'<li><a href="https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-{t["n"]:02d}.html">{t["n"]:02d} · {t["titulo"]}</a> · <a href="https://asideloko.github.io/Networking-Lab/02-LABORATORIOS/lab-{t["n"]:02d}/index.html">Laboratorio</a></li>' for t in temas)
md = f'''---
title: NETWORKING
hide:
  - navigation
  - toc
  - path
---

<div class="cosmos" markdown="0">
<canvas aria-label="Mapa de conocimiento de NETWORKING"></canvas>
<button type="button" class="cosmos__ramasbtn" aria-expanded="false">Ramas</button>
<nav class="cosmos__enlaces"><a href="#" data-libro>Libro ↗</a><a href="#" data-lab>Laboratorios ↗</a></nav>
<div class="cosmos__ramas" hidden><ol></ol></div>
<div class="cosmos__card" hidden></div>
<div class="cosmos__barra"><div class="cosmos__tit"><strong>NETWORKING</strong><small data-sub>Toca un nodo para explorar</small></div><div class="cosmos__botones"><button type="button" data-recorrido>Recorrido</button><button type="button" data-etiquetas aria-pressed="true">Etiquetas</button><button type="button" data-inicio>Inicio</button></div></div>
<noscript><nav class="cosmos__noscript"><ol>{lista}</ol></nav></noscript>
<script type="application/json" id="cosmos-data">{js}</script>
</div>
'''
OUT.write_text(md, encoding='utf-8')
print('index.md', len(md))
