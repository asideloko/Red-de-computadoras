(function () {
  'use strict';
  var KEY = 'networking:visitados', TAU = Math.PI * 2;
  function leer() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function guardar(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  function registrar() {
    var m = location.pathname.match(/tema-(\d{2})\/?(?:index\.html)?$/);
    if (!m) return;
    var n = parseInt(m[1], 10), a = leer();
    if (a.indexOf(n) < 0) { a.push(n); guardar(a); }
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rgb(hex) { var n = parseInt(hex.slice(1), 16); return (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255); }

  function cosmos(root) {
    var data = JSON.parse(root.querySelector('#cosmos-data').textContent), TEMAS = data.temas;
    var cv = root.querySelector('canvas'), g = cv.getContext('2d');
    var side = root.querySelector('.cosmos__ramas'), lista = side.querySelector('ol');
    var card = root.querySelector('.cosmos__card'), sub = root.querySelector('[data-sub]'), bar = root.querySelector('.cosmos__barra');
    var bRec = root.querySelector('[data-recorrido]'), bEti = root.querySelector('[data-etiquetas]'), bIni = root.querySelector('[data-inicio]');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var W = 0, H = 0, freeW = 0, freeH = 0, sceneX = 0, sceneY = 0, sx = 0, sy = 0;
    var view = -1, labels = true, abierto = true, visited = leer();
    var yaw = 0, pitch = 0, tyaw = 0, tpitch = 0, pressed = false, moved = 0, downX = 0, downY = 0, time = 0, last = 0;
    var rootNode = { kind: 'root', x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0, a: 1, r: 17, color: '#a78bfa', label: 'NETWORKING', n: 0 };
    var nodes = [rootNode], ghosts = [], links = [], sel = null, hover = null, tour = null, glowRGB = [91, 24, 204], glowT = [91, 24, 204];
    var stars = [];
    for (var i = 0; i < 150; i++) stars.push({ x: Math.random(), y: Math.random(), s: .4 + Math.random() * 1.2, p: Math.random() * TAU, d: .3 + Math.random() });

    /* ── barra lateral ── */
    TEMAS.forEach(function (t) {
      var li = document.createElement('li'), b = document.createElement('button'), d = document.createElement('i'), nb = document.createElement('b'), sp = document.createElement('span');
      b.type = 'button'; b.style.setProperty('--c', t.color); b.setAttribute('data-n', t.n);
      nb.textContent = pad(t.n); sp.textContent = t.titulo; b.appendChild(d); b.appendChild(nb); b.appendChild(sp); li.appendChild(b); lista.appendChild(li);
    });
    function marcarLista() {
      lista.querySelectorAll('button').forEach(function (b) {
        var n = +b.getAttribute('data-n');
        b.classList.toggle('activo', n === view);
        b.classList.toggle('visto', visited.indexOf(n) >= 0);
      });
    }

    /* ── geometría ── */
    function medir() {
      var hh = (document.querySelector('.md-header') || { offsetHeight: 48 }).offsetHeight;
      root.style.height = Math.max(360, window.innerHeight - hh) + 'px';
      var r = root.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      var sw = abierto ? side.offsetWidth + 14 : 0, bh = bar.offsetHeight;
      root.style.setProperty('--barra-h', bh + 'px');
      freeW = W - sw - 10; freeH = H - bh - 44;
      sceneX = sw + freeW / 2; sceneY = 18 + freeH / 2;
      if (!sx) { sx = sceneX; sy = sceneY; }
    }
    function objetivos(v) {
      var pts = [], i;
      if (v === 0) {
        var ax = freeW * .44, ay = freeH * .45;
        for (i = 0; i < 15; i++) {
          var t = i / 14, a = -Math.PI / 2 + t * Math.PI * 3.3, rr = .27 + .73 * t;
          pts.push({ x: Math.cos(a) * rr * ax, y: Math.sin(a) * rr * ay, z: Math.sin(i * 1.7) * 70 });
        }
        return { root: { x: 0, y: 0, z: 0 }, pts: pts };
      }
      var m = TEMAS[v - 1].chips.length, top = -freeH / 2, y0 = top + freeH * .2, y1 = top + freeH * .94, gap = (y1 - y0) / (m + 1), ax2 = Math.min(freeW * (m > 12 ? .3 : .22), 120);
      for (i = 0; i < m; i++) pts.push({ x: (i % 2 ? 1 : -1) * ax2 * (.85 + .15 * Math.sin(i * 2.1)), y: y0 + gap * (i + .5), z: (i % 2 ? 45 : -45) + Math.sin(i * 1.3) * 30 });
      pts.push({ x: 0, y: y1, z: 0 });
      return { root: { x: 0, y: top + freeH * .07, z: 0 }, pts: pts };
    }
    function reajustar() {
      var T = objetivos(view);
      rootNode.tx = T.root.x; rootNode.ty = T.root.y; rootNode.tz = T.root.z;
      for (var i = 0; i < T.pts.length; i++) { var n = nodes[i + 1]; if (n) { n.tx = T.pts[i].x; n.ty = T.pts[i].y; n.tz = T.pts[i].z; } }
    }

    /* ── vistas ── */
    function setView(v, keep) {
      if (!keep) stopTour();
      sel = null; hideCard();
      for (var i = 1; i < nodes.length; i++) ghosts.push(nodes[i]);
      view = v;
      var T = objetivos(v), list = [], t = v ? TEMAS[v - 1] : null;
      rootNode.label = v ? t.titulo : 'NETWORKING'; rootNode.n = v; rootNode.color = v ? t.color : '#a78bfa'; rootNode.r = v ? 20 : 17;
      rootNode.tx = T.root.x; rootNode.ty = T.root.y; rootNode.tz = T.root.z;
      glowT = (rgb(rootNode.color)).split(',').map(Number);
      links = [];
      if (v === 0) {
        TEMAS.forEach(function (tm, k) { list.push({ kind: 'tema', n: tm.n, label: tm.titulo, num: pad(tm.n), color: tm.color, r: 7 }); });
        for (i = 0; i < 15; i++) links.push([i === 0 ? 0 : i, i + 1, .35]);
      } else {
        t.chips.forEach(function (c) { list.push({ kind: 'c', n: v, label: c.t, url: c.u, color: t.color, r: 8 }); });
        list.push({ kind: 'end', n: v, label: 'Leer el tema completo', url: 'tema-' + pad(v) + '/', color: t.color, r: 12 });
        var m = t.chips.length, e = m + 1;
        for (i = 1; i <= m; i++) { links.push([0, i, .16]); if (i < m) links.push([i, i + 1, .55]); if (i + 2 <= m) links.push([i, i + 2, .4]); }
        links.push([m, e, .6]); links.push([0, e, .2]);
      }
      list.forEach(function (n, i) { n.x = rootNode.x; n.y = rootNode.y; n.z = 0; n.a = 0; n.born = time + i * .035; n.tx = T.pts[i].x; n.ty = T.pts[i].y; n.tz = T.pts[i].z; });
      nodes = [rootNode].concat(list);
      sub.textContent = v ? 'Tema ' + pad(v) + ' · ' + t.chips.length + ' conceptos' : 'Recorrido lineal 3D · 15 ramas';
      marcarLista();
      var b = lista.querySelector('.activo'); if (b && b.scrollIntoView) b.scrollIntoView({ block: 'nearest' });
    }

    /* ── tarjeta ── */
    function hideCard() { card.hidden = true; }
    function showCard(n) {
      var t = TEMAS[(n.n || view) - 1], kick, title = n.label, url, txt;
      if (n.kind === 'root') { kick = 'Tema ' + pad(n.n); url = 'tema-' + pad(n.n) + '/'; txt = 'Abrir tema →'; }
      else if (n.kind === 'end') { kick = 'Tema ' + pad(n.n) + ' · destino'; url = n.url; txt = 'Leer el tema →'; }
      else { kick = 'Tema ' + pad(n.n) + ' · concepto'; url = n.url; txt = 'Abrir sección →'; }
      card.style.setProperty('--c', t.color); card.textContent = '';
      var s = document.createElement('small'), st = document.createElement('strong'), a = document.createElement('a');
      s.textContent = kick; st.textContent = title; a.textContent = txt; a.href = new URL(url, document.baseURI).href;
      card.appendChild(s); card.appendChild(st); card.appendChild(a); card.hidden = false;
    }
    function select(n) { sel = n; showCard(n); }

    /* ── recorrido ── */
    function stopTour() { if (tour) { clearTimeout(tour.t); tour = null; } bRec.classList.remove('on'); bRec.textContent = 'Recorrido'; }
    function paso() {
      if (!tour) return;
      if (tour.k === -1) { setView(tour.b, true); tour.k = 0; tour.t = setTimeout(paso, 1500); return; }
      var chips = TEMAS[tour.b - 1].chips;
      if (tour.k < chips.length) { select(nodes[tour.k + 1]); tour.k++; tour.t = setTimeout(paso, 1300); return; }
      if (tour.b < 15) { tour.b++; tour.k = -1; paso(); } else { stopTour(); setView(0); }
    }
    function iniciarTour() {
      if (tour) { stopTour(); return; }
      tour = { b: 1, k: -1, t: 0 }; bRec.classList.add('on'); bRec.textContent = 'Detener'; paso();
    }

    /* ── proyección ── */
    function proy(n) {
      var cy = Math.cos(yaw), sy2 = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      var x1 = n.x * cy + n.z * sy2, z1 = -n.x * sy2 + n.z * cy, y1 = n.y * cp - z1 * sp, z2 = n.y * sp + z1 * cp, s = 760 / (760 + z2);
      return { x: sx + x1 * s, y: sy + y1 * s, s: s, z: z2 };
    }
    function glow(x, y, r, c, a) {
      var gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(' + c + ',' + a + ')'); gr.addColorStop(1, 'rgba(' + c + ',0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    }
    function ajustar(txt, max) {
      if (g.measureText(txt).width <= max) return txt;
      while (txt.length > 3 && g.measureText(txt + '…').width > max) txt = txt.slice(0, -1);
      return txt.trim() + '…';
    }
    function lineas(txt, max) {
      var w = txt.split(' '), l = [], cur = '';
      w.forEach(function (p) { var t = cur ? cur + ' ' + p : p; if (g.measureText(t).width > max && cur) { l.push(cur); cur = p; } else cur = t; });
      if (cur) l.push(cur); return l.slice(0, 2);
    }
    function texto(txt, x, y, color, alpha) {
      g.lineWidth = 3; g.strokeStyle = 'rgba(7,4,15,' + (.85 * alpha) + ')'; g.strokeText(txt, x, y);
      g.fillStyle = color; g.globalAlpha = alpha; g.fillText(txt, x, y); g.globalAlpha = 1;
    }

    /* ── dibujo ── */
    function dibujar() {
      var i, n, p, bg = g.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#07040f'); bg.addColorStop(.5, '#14072f'); bg.addColorStop(1, '#07040f');
      g.fillStyle = bg; g.fillRect(0, 0, W, H);
      glow(sx, sy, Math.max(W, H) * .75, '91,24,204', .5);
      glow(sx, sy, Math.max(W, H) * .5, glowRGB.map(Math.round).join(','), view ? .16 : .08);
      stars.forEach(function (s) {
        var a = .35 + .55 * Math.abs(Math.sin(time * .8 * s.d + s.p));
        g.fillStyle = 'rgba(230,225,255,' + a * .8 + ')'; g.beginPath(); g.arc(((s.x * W + yaw * 40 * s.d) % W + W) % W, s.y * H + pitch * 30 * s.d, s.s, 0, TAU); g.fill();
      });
      var all = nodes.concat(ghosts);
      all.forEach(function (n) { n.p = proy(n); });
      var c = rgb(rootNode.color);
      // cono translúcido
      if (view && nodes.length > 3) {
        var izq = [], der = [], endN = nodes[nodes.length - 1];
        for (i = 1; i < nodes.length - 1; i++) (nodes[i].tx < 0 ? izq : der).push(nodes[i]);
        var pts = [rootNode].concat(izq, [endN], der.reverse()), ar = Math.min(1, endN.a);
        var gr = g.createLinearGradient(0, rootNode.p.y, 0, endN.p.y);
        gr.addColorStop(0, 'rgba(' + c + ',' + .26 * ar + ')'); gr.addColorStop(1, 'rgba(' + c + ',' + .04 * ar + ')');
        g.fillStyle = gr; g.beginPath();
        pts.forEach(function (q, k) { if (k) g.lineTo(q.p.x, q.p.y); else g.moveTo(q.p.x, q.p.y); });
        g.closePath(); g.fill();
      }
      // enlaces
      g.lineCap = 'round';
      links.forEach(function (l) {
        var A = nodes[l[0]], B = nodes[l[1]]; if (!A || !B) return;
        var a = Math.min(A.a, B.a) * l[2]; if (a <= .01) return;
        g.strokeStyle = 'rgba(' + (view ? c : '167,139,250') + ',' + a + ')'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(A.p.x, A.p.y); g.lineTo(B.p.x, B.p.y); g.stroke();
      });
      // nodos (lejos → cerca)
      all.slice().sort(function (a, b) { return b.p.z - a.p.z; }).forEach(function (n) {
        var a = Math.max(0, n.a); if (a <= .01) return;
        var q = n.p, r = n.r * q.s * clamp(freeW / 330, .8, 1.25), col = rgb(n.color), vis = n.kind === 'tema' && visited.indexOf(n.n) >= 0 || n.kind === 'root' && view && visited.indexOf(view) >= 0;
        glow(q.x, q.y, r * (n.kind === 'root' ? 7 : 5), col, (n.kind === 'root' ? .55 : .4) * a);
        if (n.kind === 'root') {
          g.lineWidth = 1.2; g.strokeStyle = 'rgba(' + col + ',.5)'; g.beginPath(); g.arc(q.x, q.y, r * (1.9 + .08 * Math.sin(time * 2)), 0, TAU); g.stroke();
          g.strokeStyle = 'rgba(' + col + ',.22)'; g.beginPath(); g.arc(q.x, q.y, r * 2.7, 0, TAU); g.stroke();
        }
        if (n.kind === 'end') { g.lineWidth = 1.4; g.strokeStyle = 'rgba(' + col + ',.7)'; g.beginPath(); g.arc(q.x, q.y, r * 1.8, 0, TAU); g.stroke(); }
        if (n === sel || n === hover) { g.lineWidth = 1.6; g.strokeStyle = 'rgba(255,255,255,' + (.6 + .3 * Math.sin(time * 5)) + ')'; g.beginPath(); g.arc(q.x, q.y, r * 2.3, 0, TAU); g.stroke(); }
        g.fillStyle = 'rgba(238,244,255,' + a + ')'; g.beginPath(); g.arc(q.x, q.y, r, 0, TAU); g.fill();
        if (vis) { g.lineWidth = 2.2; g.strokeStyle = 'rgba(' + col + ',' + a + ')'; g.stroke(); }
        n.pr = r;
      });
      // etiquetas
      g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
      all.forEach(function (n) {
        var a = Math.max(0, n.a); if (a <= .3 || n.dead) return;
        var q = n.p, r = n.pr || 8, show = labels || n === sel || n === hover;
        if (n.kind === 'root') {
          if (!view) { g.font = '600 ' + clamp(freeW / 24, 11, 15) + 'px "Chakra Petch", system-ui, sans-serif'; texto('NETWORKING', q.x, q.y + r * 3.1 + 6, '#e9e2ff', a); return; }
          var fs = clamp(freeW / (n.label.length * .62), 17, 27); g.font = '700 ' + fs + 'px "Chakra Petch", system-ui, sans-serif';
          lineas(n.label, freeW * .92).forEach(function (t, k) { texto(t, q.x, q.y + r * 2.9 + fs + k * (fs + 3), n.color, a); });
          return;
        }
        if (!show) return;
        if (!view) {
          var wide = freeW >= 540;
          g.font = '600 ' + (wide ? 12 : 10) + 'px "Chakra Petch", system-ui, sans-serif';
          var tx = (wide || n === sel || n === hover) ? n.num + ' · ' + n.label : n.num;
          texto(ajustar(tx, 190), q.x, q.y + r + 15, n === sel || n === hover ? '#fff' : '#dcd3f7', a); return;
        }
        var gap = freeH / (TEMAS[view - 1].chips.length + 2), f = clamp(gap * .5, 10, 13.5);
        g.font = (n.kind === 'end' ? '700 ' : '500 ') + f + 'px "Chakra Petch", system-ui, sans-serif';
        var colr = n.kind === 'end' ? n.color : '#fff', mw = Math.min(freeW * .5, 190);
        if (gap >= 32) lineas(n.label, mw).forEach(function (t, k) { texto(t, q.x, q.y + r + f + 3 + k * (f + 2), colr, a); });
        else { g.font = (n.kind === 'end' ? '700 ' : '500 ') + Math.min(f, 10.5) + 'px "Chakra Petch", system-ui, sans-serif'; texto(ajustar(n.label, freeW * .5), q.x, q.y + r + f + 1, colr, a); }
      });
    }

    function frame(ts) {
      if (!document.body.contains(cv)) return;
      var dt = Math.min(.05, (ts - last) / 1000 || .016); last = ts; time += dt;
      var k = Math.min(1, dt * 7), sw = reduce ? 0 : 1;
      if (!pressed) { tyaw *= Math.pow(.35, dt); tpitch *= Math.pow(.35, dt); }
      yaw += (tyaw + Math.sin(time * .35) * .07 * sw - yaw) * Math.min(1, dt * 6);
      pitch += (tpitch + Math.sin(time * .27) * .03 * sw - pitch) * Math.min(1, dt * 6);
      sx += (sceneX - sx) * k; sy += (sceneY - sy) * k;
      for (var i = 0; i < 3; i++) glowRGB[i] += (glowT[i] - glowRGB[i]) * Math.min(1, dt * 4);
      nodes.forEach(function (n) {
        n.x += (n.tx - n.x) * k; n.y += (n.ty - n.y) * k; n.z += (n.tz - n.z) * k;
        if (n.kind !== 'root' && time >= n.born) n.a = Math.min(1, n.a + dt * 3);
      });
      ghosts.forEach(function (n) { n.a -= dt * 5; n.dead = true; n.x += (rootNode.x - n.x) * k * .5; n.y += (rootNode.y - n.y) * k * .5; });
      ghosts = ghosts.filter(function (n) { return n.a > 0; });
      dibujar(); requestAnimationFrame(frame);
    }

    /* ── interacción ── */
    function buscar(ev) {
      var r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, best = null, bd = 1e9;
      nodes.forEach(function (n) {
        if (!n.p || n.a < .6) return;
        var d = Math.hypot(n.p.x - x, n.p.y - y), lim = Math.max((n.pr || 8) + 16, 22);
        if (d < lim && d < bd) { bd = d; best = n; }
      });
      return best;
    }
    cv.addEventListener('pointerdown', function (e) { pressed = true; moved = 0; downX = e.clientX; downY = e.clientY; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
    cv.addEventListener('pointermove', function (e) {
      if (pressed) {
        var dx = e.clientX - downX, dy = e.clientY - downY; moved = Math.max(moved, Math.hypot(dx, dy));
        tyaw = clamp(tyaw + (e.movementX || 0) * .006, -.8, .8); tpitch = clamp(tpitch - (e.movementY || 0) * .004, -.4, .4);
      } else { hover = buscar(e); cv.style.cursor = hover ? 'pointer' : 'default'; }
    });
    cv.addEventListener('pointerup', function (e) {
      pressed = false; if (moved > 8) return;
      var n = buscar(e); stopTour();
      if (!n) { sel = null; hideCard(); return; }
      if (n.kind === 'tema') { setView(n.n); return; }
      select(n);
    });
    cv.addEventListener('pointerleave', function () { hover = null; });
    lista.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setView(+b.getAttribute('data-n')); });
    bIni.addEventListener('click', function () { setView(0); });
    bRec.addEventListener('click', iniciarTour);
    bEti.addEventListener('click', function () { labels = !labels; bEti.setAttribute('aria-pressed', labels ? 'true' : 'false'); });
    function lado(v) { abierto = v; root.classList.toggle('cerrado', !v); setTimeout(function () { medir(); reajustar(); }, 260); medir(); reajustar(); }
    root.querySelector('.cosmos__cerrar').addEventListener('click', function () { lado(false); });
    root.querySelector('.cosmos__abrir').addEventListener('click', function () { lado(true); });
    window.addEventListener('resize', function () { if (!document.body.contains(cv)) return; medir(); reajustar(); });

    window.scrollTo(0, 0); medir();
    var h = location.hash.match(/^#tema-(\d{1,2})$/), v0 = h ? +h[1] : 0;
    setView(v0 >= 1 && v0 <= 15 ? v0 : 0);
    requestAnimationFrame(frame);
  }

  function iniciar() {
    registrar();
    var root = document.querySelector('.cosmos');
    if (root && !root.getAttribute('data-listo')) { root.setAttribute('data-listo', '1'); cosmos(root); }
  }
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(iniciar);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
