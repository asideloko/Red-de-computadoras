import json, html
from urllib.parse import quote
T = json.load(open('/home/claude/site/temas.json'))
etapas = [
 ('Etapa 1', 'Fundamentos', 'Temas 1–5', range(1, 6)),
 ('Etapa 2', 'Conectividad y protección', 'Temas 6–10', range(6, 11)),
 ('Etapa 3', 'Arquitectura y práctica', 'Temas 11–15', range(11, 16)),
]
by = {t['n']: t for t in T}
e = html.escape
out = []
out.append('''---
title: NETWORKING
hide:
  - navigation
  - toc
  - path
---

<div class="ruta" markdown="0">
<header class="ruta__hero">
<p class="ruta__eyebrow">SecOpsMX</p>
<h1>NETWORKING</h1>
<p class="ruta__sub">Fundamentos, arquitecturas y despliegue práctico</p>
<div class="ruta__acciones">
<a class="ruta__btn ruta__btn--primario" href="tema-01/" data-continuar>Comenzar</a>
<a class="ruta__btn" href="https://asideloko.github.io/Networking-Lab/">Laboratorios</a>
</div>
<p class="ruta__progreso" data-progreso hidden><span data-hechos>0</span> de 15 temas recorridos · <button type="button" data-reiniciar>Reiniciar ruta</button></p>
</header>

<div class="ruta__barra"><span>Ruta de aprendizaje</span><button type="button" data-expandir aria-pressed="false">Expandir ramas</button></div>

<div class="camino">''')
for etq, nombre, rango, rg in etapas:
    out.append(f'<section class="etapa"><h2 class="etapa__titulo"><span class="etapa__punto"></span>{e(etq)} · {e(nombre)} <small>{e(rango)}</small></h2><ol class="temas">')
    for n in rg:
        t = by[n]
        href = f'tema-{n:02d}/'
        chips = ''.join(f'<li><a href="{quote(c["u"], safe="/#")}">{e(c["t"])}</a></li>' for c in t['chips'])
        out.append(f'''<li class="tema" data-tema="{n}"><div class="tema__fila"><span class="nodo">{n:02d}</span><a class="tema__titulo" href="{href}">{e(t['titulo'])}</a><button type="button" class="tema__rama" aria-expanded="false" aria-label="Ramas del tema {n}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><div class="ramas" hidden><ul>{chips}</ul></div></li>''')
    out.append('</ol></section>')
out.append('''</div>
</div>
<noscript><style>.ramas[hidden]{display:block}.tema__rama{display:none}</style></noscript>
''')
open('/home/claude/site/docs/index.md','w').write('\n'.join(out))
