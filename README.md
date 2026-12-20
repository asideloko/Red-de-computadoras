# Red de computadoras

Mapa de conocimientos de **NETWORKING**: una ruta visual e interactiva por los 15 temas del libro y sus conceptos.

**Sitio:** https://asideloko.github.io/Red-de-computadoras/

- [Libro](https://asideloko.github.io/Fundamentos-de-Redes/)
- [Laboratorios](https://asideloko.github.io/Networking-Lab/)

## Enlaces entre los tres sitios

Cada nodo del mapa abre el sitio **desplegado** (GitHub Pages), nunca el repositorio. Los dos sitios destino usan `use_directory_urls = false`, por lo que las páginas terminan en `.html`:

- Libro: `https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/tema-NN.html#ancla-de-la-sección`
- Laboratorio del tema: `https://asideloko.github.io/Networking-Lab/02-LABORATORIOS/lab-NN/index.html`

Si cambias encabezados en el libro, regenera `docs/index.md`:

```
python tools/make_tree.py RUTA/Fundamentos-de-Redes
```
