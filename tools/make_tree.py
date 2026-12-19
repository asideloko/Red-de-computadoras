import re, json, pathlib, sys
from urllib.parse import quote
# uso: python tools/make_tree.py RUTA_A_LOS_MD   (carpeta con los *_tema_NN.md y 22_acronimos.md del libro)
SRC = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'networking_md')
OUT = pathlib.Path(__file__).resolve().parent.parent / 'docs' / 'index.md'
temas = json.load(open(pathlib.Path(__file__).resolve().parent / 'temas.json'))
def archivo_tema(n):
    for f in SRC.glob('*.md'):
        if re.search(r'tema_%02d\.md$' % n, f.name): return f
    raise SystemExit('No encuentro el md del tema %d en %s' % (n, SRC))
def archivo_acr():
    for f in SRC.glob('*acronimos*.md'): return f
    return None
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
for t in temas:
    n = t['n']; tid = len(nodos)
    nodos.append({'i':tid,'p':0,'d':1,'t':n,'l':t['titulo'],'u':f'tema-{n:02d}/'})
    pila = {2: tid}  # nivel de encabezado -> id de nodo
    for line in archivo_tema(n).read_text(encoding='utf-8').split('\n'):
        m = re.match(r'^(#{3,5}) (.*)$', line)
        if not m: continue
        lvl = len(m.group(1)); body = m.group(2)
        a = re.search(r'<a id="([^"]+)"></a>', body)
        txt = re.sub(r'<[^>]+>', '', body).strip()
        if not txt: continue
        # padre: nodo del nivel inmediato menor disponible
        par = None
        for k in range(lvl - 1, 1, -1):
            if k in pila: par = pila[k]; break
        if par is None: par = tid
        anc = a.group(1) if a else None
        url = f'tema-{n:02d}/' + ('#' + quote(anc) if anc else '')
        nid = len(nodos)
        nodos.append({'i':nid,'p':par,'d':nodos[par]['d'] + 1,'t':n,'l':suave(txt),'u':url})
        pila[lvl] = nid
        for k in list(pila):
            if k > lvl: del pila[k]
print('nodos', len(nodos), 'prof máx', max(x['d'] for x in nodos))
data = {'temas':[{'n':t['n'],'titulo':t['titulo'],'color':COL[t['n']]} for t in temas],
        'nodos':nodos}
js = json.dumps(data, ensure_ascii=False, separators=(',',':')).replace('</','<\\/')
lista = ''.join(f'<li>{t["n"]:02d} · {t["titulo"]}</li>' for t in temas)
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
OUT.write_text(md)
print('index.md', len(md))
