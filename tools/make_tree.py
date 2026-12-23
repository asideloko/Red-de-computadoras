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

# Etiquetas breves para los encabezados de segundo nivel (h2).
# Las URL/anclas se siguen construyendo con el encabezado original.
ETIQUETAS_NIVEL_2 = {
    1: {
        '1.1 Concepto de red de computadoras': 'Concepto',
        '1.2 Evolución de las redes': 'Evolución',
        '1.3 Arquitecturas cliente-servidor y distribuidas': 'Arquitecturas',
        '1.4 Flujo de datos': 'Flujo de datos',
        '1.5 Encapsulación': 'Encapsulación',
    },
    2: {
        '2.1 El bit como unidad mínima de información': 'El bit',
        '2.2 Señales digitales y analógicas': 'Señales',
        '2.3 Codificación y modulación de señales': 'Codificación y modulación',
        '2.4 Ruido y degradación de la señal': 'Ruido y degradación',
        '2.5 Ancho de banda y capacidad de transmisión': 'Ancho de banda',
        '2.6 Medios de transmisión guiados': 'Medios guiados',
        '2.7 Medios de transmisión no guiados': 'Medios no guiados',
        '2.8 Espectro electromagnético': 'Espectro electromagnético',
        '2.9 Frecuencias de operación': 'Frecuencias',
        '2.10 Cálculo básico de tiempos de transmisión': 'Tiempos de transmisión',
    },
    3: {
        '3.1 Dispositivos finales': 'Dispositivos finales',
        '3.2 Dispositivos intermedios': 'Dispositivos intermedios',
        '3.3 Interfaces de red (NIC)': 'Interfaces de red',
        '3.4 Unidad máxima de transmisión': 'MTU',
        '3.5 Infraestructura física': 'Infraestructura física',
        '3.6 Comunicación en la red': 'Comunicación',
    },
    4: {
        '4.1 IPv4 ESTRUCTURA DE 32 BITS': 'IPv4',
        '4.2 Binario y decimal': 'Binario y decimal',
        '4.3 Subnetting y segmentación lógica': 'Subnetting',
        '4.4 CIDR y VLSM': 'CIDR y VLSM',
        '4.5 IPv6 ESTRUCTURA DE 128 BITS': 'IPv6',
        '4.6 NOTACIÓN HEXADECIMAL IPv6': 'Notación hexadecimal',
        '4.7 AUTOCONFIGURACIÓN IPv6': 'Autoconfiguración IPv6',
        '4.8 Relación redes-subredes-host': 'Redes, subredes y hosts',
    },
    5: {
        '5.1 Switching y direcciones MAC': 'Switching y MAC',
        '5.2 VLAN': 'VLAN',
        '5.3 Trunking IEEE 802.1Q': 'Trunking 802.1Q',
        '5.4 STP, rstp y mstp': 'STP, RSTP y MSTP',
        '5.5 Dominios de broadcast': 'Broadcast',
    },
    6: {
        '6.1 Principios de enrutamiento': 'Principios',
        '6.2 Rutas estáticas': 'Rutas estáticas',
        '6.3 Rutas dinámicas': 'Rutas dinámicas',
        '6.4 OSPF': 'OSPF',
        '6.5 BGP': 'BGP',
        '6.6 Tabla de enrutamiento': 'Tabla de rutas',
        '6.7 Gateway': 'Gateway',
        '6.8 Gre': 'GRE',
    },
    7: {
        '7.1 TCP y UDP': 'TCP y UDP',
        '7.2 Mss': 'MSS',
        '7.3 HTTP, HTTPS, FTP y SMTP': 'Servicios de aplicación',
        '7.4 DNS': 'DNS',
        '7.5 DHCP': 'DHCP',
        '7.6 NAT y pat': 'NAT y PAT',
        '7.7 Igmp': 'IGMP',
        '7.8 Igmp snooping': 'IGMP Snooping',
    },
    8: {
        '8.1 Principios de seguridad (tríada cia)': 'Principios de seguridad',
        '8.2 Firewalls': 'Firewalls',
        '8.3 DMZ': 'DMZ',
        '8.4 ACL': 'ACL',
        '8.5 Criptografía': 'Criptografía',
        '8.6 IPsec': 'IPsec',
        '8.7 Amenazas de red': 'Amenazas',
        '8.8 Seguridad en capas': 'Defensa en profundidad',
    },
    9: {
        '9.1 Gre en contexto VPN': 'GRE',
        '9.2 IPsec': 'IPsec',
        '9.3 SSL VPN': 'SSL VPN',
        '9.4 Openvpn': 'OpenVPN',
        '9.5 Wireguard': 'WireGuard',
        '9.6 VPN sitio a sitio': 'Sitio a sitio',
        '9.7 VPN de acceso remoto': 'Acceso remoto',
        '9.8 Comparación IPsec / SSL VPN': 'Comparación de VPN',
    },
    10: {
        '10.1 MPLS': 'MPLS',
        '10.2 SD-WAN': 'SD-WAN',
        '10.3 MPLS y SD-WAN': 'MPLS y SD-WAN',
        '10.4 Backbone de red': 'Backbone',
        '10.5 Peering': 'Peering',
        '10.6 Migración de MPLS hacia SD-WAN': 'Migración a SD-WAN',
    },
    11: {
        '11.1 Topologías de red': 'Topologías',
        '11.2 Diagramas de red': 'Diagramas',
        '11.3 Modelo jerárquico': 'Modelo jerárquico',
        '11.4 Alta disponibilidad': 'Alta disponibilidad',
        '11.5 Redundancia': 'Redundancia',
        '11.6 Segmentación corporativa': 'Segmentación',
        '11.7 DMZ': 'DMZ',
    },
    12: {
        '12.1 Cloud networking': 'Cloud networking',
        '12.2 Zero trust': 'Zero Trust',
        '12.3 ZTNA': 'ZTNA',
        '12.4 SASE': 'SASE',
        '12.5 Microsegmentación': 'Microsegmentación',
        '12.6 Modernización de redes': 'Modernización',
    },
    13: {
        '13.1 Ping, traceroute y nslookup': 'Diagnóstico de conectividad',
        '13.2 Mtr': 'MTR',
        '13.3 Wireshark': 'Wireshark',
        '13.4 Tcpdump': 'Tcpdump',
        '13.5 Iperf': 'iPerf',
        '13.6 SIEM': 'SIEM',
    },
    14: {
        '14.1 IP / IPROUTE2': 'IProute2',
        '14.2 Ss / netstat': 'Sockets y conexiones',
        '14.3 Routing en Linux': 'Enrutamiento',
        '14.4 Nftables / iptables': 'Filtrado de paquetes',
        '14.5 Diagnóstico de red en Linux': 'Diagnóstico',
        '14.6 Simulación de redes GNS3 / eve-ng': 'Simulación de redes',
    },
    15: {
        'Prerrequisitos y formato de cada etapa': 'Prerrequisitos y etapas',
        '15.1 Configuración de red básica': 'Configuración básica',
        '15.2 Subnetting aplicado — VLSM': 'Subnetting y VLSM',
        '15.3 VLAN redes locales virtuales': 'VLAN',
        '15.4 Routing entre redes': 'Enrutamiento',
        '15.5 Firewall — nftables': 'Firewall',
        '15.6 Red parcial integrada — DHCP': 'Red integrada y DHCP',
        '15.7 Red empresarial completa': 'Red empresarial',
        '15.8 Troubleshooting real': 'Resolución de problemas',
        'Validación final del laboratorio': 'Validación final',
    },
}

nodos = [{'i':0,'p':-1,'d':0,'t':0,'l':'NETWORKING','u':''}]
def etiqueta_nivel_3(txt):
    # Quita únicamente prefijos jerárquicos (p. ej. 1.2.3), nunca números técnicos internos.
    return re.sub(r'^\s*\d+(?:\.\d+)+\s+', '', suave(txt)).strip()
def recorrer(tokens, padre, t, seccion=None):
    """Convierte h2 en nivel 2 y aplana h3/h4 en nivel 3; conserva cada ancla original."""
    for tk in tokens:
        if tk['level'] > 4: continue
        txt = re.sub(r'<[^>]+>', '', tk['name']).strip()
        if not txt: continue
        nivel = tk['level']
        if nivel == 2:
            destino_padre = padre
            nid = len(nodos)
            etiqueta = ETIQUETAS_NIVEL_2.get(t, {}).get(suave(txt), suave(txt))
            nodos.append({'i':nid,'p':destino_padre,'d':2,'t':t,'l':etiqueta,'u':'tema-%02d.html#%s' % (t, tk['id'])})
            recorrer(tk['children'], nid, t, nid)
        elif nivel == 3:
            if seccion is None: continue
            nid = len(nodos)
            nodos.append({'i':nid,'p':seccion,'d':3,'t':t,'l':etiqueta_nivel_3(txt),'u':'tema-%02d.html#%s' % (t, tk['id'])})
            recorrer(tk['children'], seccion, t, seccion)
        elif nivel == 4:
            if seccion is None: continue
            nid = len(nodos)
            nodos.append({'i':nid,'p':seccion,'d':3,'t':t,'l':etiqueta_nivel_3(txt),'u':'tema-%02d.html#%s' % (t, tk['id'])})
            # No hay nivel adicional; si el parser entrega hijos, también quedan dentro de la sección.
            recorrer(tk['children'], seccion, t, seccion)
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
lista = '<p>El mapa interactivo requiere JavaScript. Puedes consultar los <a href="https://asideloko.github.io/Fundamentos-de-Redes/">15 temas del libro Fundamentos de Redes</a> y sus <a href="https://asideloko.github.io/Networking-Lab/">laboratorios prácticos</a> en los enlaces de esta página.</p>'
md = f'''---
title: Red de computadoras
description: Explora un mapa interactivo de redes de computadoras con más de 790 conceptos organizados en 15 temas, desde los fundamentos y componentes de red hasta el direccionamiento IP, los protocolos, la arquitectura, la seguridad y la implementación práctica.
hide:
  - navigation
  - toc
  - path
---

<div class="cosmos" markdown="0">
<canvas aria-label="Mapa interactivo de redes de computadoras con 15 temas y más de 790 conceptos"></canvas>
<button type="button" class="cosmos__ramasbtn" aria-expanded="false">Ramas</button>
<nav class="cosmos__enlaces"><a href="#" data-libro>Libro ↗</a><a href="#" data-lab>Laboratorios ↗</a></nav>
<div class="cosmos__ramas" hidden><ol></ol></div>
<div class="cosmos__card" hidden></div>
<div class="cosmos__barra"><div class="cosmos__tit"><strong>Red de computadoras</strong><small data-sub>Mapa interactivo de redes informáticas · 15 temas · más de 790 conceptos</small></div><div class="cosmos__botones"><button type="button" data-recorrido>Recorrido</button><button type="button" data-etiquetas aria-pressed="true">Etiquetas</button><button type="button" data-inicio>Inicio</button></div></div>
<noscript><nav class="cosmos__noscript" aria-label="Acceso alternativo">{lista}</nav></noscript>
<script type="application/json" id="cosmos-data">{js}</script>
</div>
'''
seo_links = ''.join(f'<li><a href="https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-{t["n"]:02d}.html">{t["titulo"]}</a> · <a href="https://asideloko.github.io/Networking-Lab/02-LABORATORIOS/lab-{t["n"]:02d}/index.html">Laboratorio</a></li>' for t in temas)
seo_html = """<section class="seo-content" aria-labelledby="seo-titulo">
<h1 id="seo-titulo">Red de computadoras: mapa interactivo de redes informáticas</h1>
<p>Una <strong>red de computadoras</strong> conecta dispositivos para intercambiar datos y compartir recursos mediante medios de comunicación, protocolos y servicios. Este mapa interactivo organiza conceptos fundamentales de redes informáticas en una estructura visual para explorar sus componentes, tecnologías, arquitectura, configuración, seguridad y diagnóstico.</p>
<h2>Temas de redes de computadoras</h2>
<p>El mapa reúne 15 áreas de estudio, desde la transmisión de datos y el direccionamiento IP hasta la administración de infraestructuras empresariales. Cada tema enlaza con el material de estudio y su laboratorio práctico.</p>
<ol class="seo-temas">""" + seo_links + """</ol>
<h2>Cómo utilizar el mapa</h2>
<p>Selecciona un tema o una sección para recorrer los conceptos relacionados. Consulta también <a href="https://asideloko.github.io/Fundamentos-de-Redes/">Fundamentos de Redes</a> y <a href="https://asideloko.github.io/Networking-Lab/">Networking Lab</a>.</p>
</section>"""
md += "\n" + seo_html
schema = {"@context":"https://schema.org","@type":"CollectionPage","name":"Red de computadoras: mapa interactivo de redes informáticas","description":"Mapa interactivo educativo para explorar 15 temas de redes de computadoras, desde fundamentos y transmisión de datos hasta direccionamiento IP, protocolos, seguridad y diagnóstico.","url":"https://asideloko.github.io/Red-de-computadoras/","inLanguage":"es","isPartOf":{"@type":"WebSite","name":"Red de computadoras","url":"https://asideloko.github.io/Red-de-computadoras/"},"mainEntity":{"@type":"ItemList","numberOfItems":15,"itemListElement":[{"@type":"ListItem","position":1,"name":"Fundamentos de redes y comunicación","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-01.html"},{"@type":"ListItem","position":2,"name":"Transmisión de datos y capa física","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-02.html"},{"@type":"ListItem","position":3,"name":"Componentes de una red","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-03.html"},{"@type":"ListItem","position":4,"name":"Direccionamiento IP y subredes","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-04.html"},{"@type":"ListItem","position":5,"name":"Conmutación y segmentación de red","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-05.html"},{"@type":"ListItem","position":6,"name":"Enrutamiento y conectividad de red","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-06.html"},{"@type":"ListItem","position":7,"name":"Protocolos y servicios de red","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-07.html"},{"@type":"ListItem","position":8,"name":"Seguridad en redes","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-08.html"},{"@type":"ListItem","position":9,"name":"VPN y tunelización","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-09.html"},{"@type":"ListItem","position":10,"name":"Infraestructura WAN y Core","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-10.html"},{"@type":"ListItem","position":11,"name":"Arquitectura de red empresarial","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-11.html"},{"@type":"ListItem","position":12,"name":"Arquitecturas modernas de red","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-12.html"},{"@type":"ListItem","position":13,"name":"Monitoreo y diagnóstico de redes","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-13.html"},{"@type":"ListItem","position":14,"name":"Herramientas Linux","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-14.html"},{"@type":"ListItem","position":15,"name":"Implementación práctica integral","url":"https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-15.html"}]}}
md += '\n<script type="application/ld+json">' + json.dumps(schema, ensure_ascii=False, separators=(',', ':')) + '</script>\n'
OUT.write_text(md, encoding='utf-8')
print('index.md', len(md))

DOCS = OUT.parent
(DOCS / 'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: https://asideloko.github.io/Red-de-computadoras/sitemap.xml\n', encoding='utf-8')
(DOCS / 'sitemap.xml').write_text('<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"><url><loc>https://asideloko.github.io/Red-de-computadoras/</loc></url></urlset>\n', encoding='utf-8')
