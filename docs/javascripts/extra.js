/* Portada NETWORKING · mapa esférico de conocimiento
   Edita solo este bloque para conectar los dos sitios desplegados (GitHub Pages, no los repositorios).
   Ambos sitios se publican con use_directory_urls = false, así que las páginas terminan en .html. */
var CFG = {
  libro: 'https://asideloko.github.io/Fundamentos-de-Redes/',                    // portada del libro desplegado
  libroTemas: 'https://asideloko.github.io/Fundamentos-de-Redes/01-TEMAS/',      // a esto se añade tema-NN.html#sección (campo u de cada nodo)
  laboratorios: 'https://asideloko.github.io/Networking-Lab/',                   // portada de laboratorios desplegado
  rutaLaboratorio: '02-LABORATORIOS/lab-{nn}/index.html'                         // laboratorio del tema NN
};

(function () {
  'use strict';
  var TAU = Math.PI * 2, DOME = 650, RAD = [0, 175, 300, 420, 540];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rgb(h) { var n = parseInt(h.slice(1), 16); return (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255); }
  function urlLibro(u) { return CFG.libroTemas + u; }
  function urlLab(n) { return CFG.laboratorios + (CFG.rutaLaboratorio ? CFG.rutaLaboratorio.replace('{nn}', pad(n)) : ''); }

  function cosmos(root) {
    var D = JSON.parse(root.querySelector('#cosmos-data').textContent), TEMAS = D.temas;
    var cv = root.querySelector('canvas'), g = cv.getContext('2d');
    var btnRamas = root.querySelector('.cosmos__ramasbtn'), panel = root.querySelector('.cosmos__ramas'), lista = panel.querySelector('ol');
    var card = root.querySelector('.cosmos__card'), sub = root.querySelector('[data-sub]'), bar = root.querySelector('.cosmos__barra');
    var bRec = root.querySelector('[data-recorrido]'), bEti = root.querySelector('[data-etiquetas]'), bIni = root.querySelector('[data-inicio]');
    root.querySelector('[data-libro]').href = CFG.libro; root.querySelector('[data-lab]').href = CFG.laboratorios;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ── nodos y diseño radial ── */
    var nodes = D.nodos.map(function (o) {
      var c = o.t ? TEMAS[o.t - 1].color : '#ffffff';
      return { i: o.i, p: o.p, d: o.d, t: o.t, l: o.l, u: o.u, ch: [], x: 0, y: 0, al: .8, tal: .8, c: rgb(c), col: c, sx: 0, sy: 0, sr: 0, w: 1 };
    });
    var raiz = nodes[0], temaN = [];
    nodes.forEach(function (n) { if (n.p >= 0) { n.k = nodes[n.p].ch.length; nodes[n.p].ch.push(n); } });
    raiz.ch.forEach(function (t) { temaN.push(t); });
    (function pesos(n) { if (!n.ch.length) return (n.w = 1); var s = 0; n.ch.forEach(function (c) { s += pesos(c); }); return (n.w = n.d === 0 ? s : 1.6 + .55 * s); })(raiz);
    function repartir(n, a0, a1) {
      var a = (a0 + a1) / 2, r = RAD[n.d] || 540;
      n.ang = a; n.x = Math.cos(a) * r; n.y = Math.sin(a) * r;
      var cur = a0, tot = n.w;
      n.ch.forEach(function (c, k) {
        var span = (a1 - a0) * c.w / tot; repartir(c, cur, cur + span); cur += span;
        if (!c.ch.length && c.d >= 3 && k % 2) { c.x *= 1.045; c.y *= 1.045; }
      });
    }
    var sec = TAU / temaN.length;
    temaN.forEach(function (t, k) {
      var c0 = -Math.PI / 2 + k * sec;
      repartir(t, c0 - sec / 2 + sec * .07, c0 + sec / 2 - sec * .07);
    });
    var total = nodes.length - 1 - temaN.length;
    /* física: cada nodo conserva su posición base (hx, hy) y flota alrededor de ella */
    nodes.forEach(function (n, k) { n.hx = n.x; n.hy = n.y; n.ox = 0; n.oy = 0; n.vx = 0; n.vy = 0; n.f1 = .25 + Math.random() * .35; n.f2 = .2 + Math.random() * .3; n.ph = Math.random() * TAU; n.pq = Math.random() * TAU; });

    /* ── estado ── */
    var W = 0, H = 0, vp = { w: 0, h: 0, ax: 0, ay: 0 };
    var cam = { cx: 0, cy: 0, rot: 0, z: .3 }, tgt = { cx: 0, cy: 0, rot: 0, z: .3 };
    var sel = null, hover = null, labels = true, tour = null, time = 0, last = 0, zFoco = 0, forzarH = false;
    var neb = temaN.map(function () { return { a: .09, t: .09 }; });
    var estrellas = [], i;
    for (i = 0; i < 90; i++) estrellas.push({ x: Math.random(), y: Math.random(), s: .3 + Math.random() * .9, p: Math.random() * TAU });
    var destellos = [];
    for (i = 0; i < 30; i++) { var q = nodes[1 + Math.floor(Math.random() * (nodes.length - 1))]; if (q.d >= 2) destellos.push({ n: q, v: .16 + Math.random() * .22, p: Math.random() }); }

    /* ── lista de ramas ── */
    TEMAS.forEach(function (t, k) {
      var li = document.createElement('li'), b = document.createElement('button'), nb = document.createElement('b'), sp = document.createElement('span');
      b.type = 'button'; b.style.setProperty('--c', t.color); b.setAttribute('data-k', k);
      nb.textContent = pad(t.n); sp.textContent = t.titulo; b.appendChild(nb); b.appendChild(sp); li.appendChild(b); lista.appendChild(li);
    });
    var subTxt = 'Toca un nodo para explorar · ' + temaN.length + ' ramas · ' + total + ' conceptos';
    sub.textContent = subTxt;

    /* ── medidas y cámara ── */
    function medir() {
      var r = root.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      var bh = bar.offsetHeight; root.style.setProperty('--barra-h', bh + 'px');
      vista();
    }
    function vista() {
      var top = 54, bottom = H - bar.offsetHeight - 26 - (card.hidden ? 0 : card.offsetHeight + 10);
      vp.w = W; vp.h = Math.max(160, bottom - top); vp.ax = W / 2; vp.ay = top + vp.h / 2;
    }
    function zAjuste() { return Math.min(vp.w, vp.h) * .5 / (DOME + 40); }
    function enfocar(n) {
      vista();
      if (!n) { tgt.rot = 0; tgt.cx = 0; tgt.cy = 0; tgt.z = zFoco = zAjuste(); return; }
      /* se encuadra la rama completa (el nodo y todos sus descendientes); en el recorrido, el nodo y sus secciones */
      var th = Math.atan2(n.y, n.x), horiz = tour || forzarH || vp.w > vp.h * 1.1;
      var rot = horiz ? -th : -Math.PI / 2 - th, c = Math.cos(rot), s = Math.sin(rot);
      var pts = [n];
      if (!n.ch.length) pts.push(nodes[n.p]);
      else if (tour) pts = pts.concat(n.ch);
      else (function rec(m) { m.ch.forEach(function (k) { pts.push(k); rec(k); }); })(n);
      var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      pts.forEach(function (q) {
        var rx = q.x * c - q.y * s, ry = q.x * s + q.y * c;
        x0 = Math.min(x0, rx); x1 = Math.max(x1, rx); y0 = Math.min(y0, ry); y1 = Math.max(y1, ry);
      });
      var lab = tour ? Math.min(vp.w * .42, 190) : 0, mrg = 28;
      var aw = vp.w - 2 * mrg - lab, ah = vp.h - 2 * mrg;
      var z = clamp(Math.min(aw / (x1 - x0 + 30), ah / (y1 - y0 + 30)), zAjuste() * 1.25, 16);
      var rcx = (x0 + x1) / 2 + (lab / 2) / z, rcy = (y0 + y1) / 2;
      tgt.rot = rot; tgt.cx = rcx * c + rcy * s; tgt.cy = -rcx * s + rcy * c; tgt.z = z; zFoco = z;
    }
    function proy(x, y) {
      var dx = x - cam.cx, dy = y - cam.cy, c = Math.cos(cam.rot), s = Math.sin(cam.rot);
      return { x: vp.ax + (dx * c - dy * s) * cam.z, y: vp.ay + (dx * s + dy * c) * cam.z };
    }

    /* ── selección ── */
    function marcar() {
      nodes.forEach(function (n) { n.inpath = false; n.kid = false; n.sub = false; });
      for (var a = sel; a; a = a.p >= 0 ? nodes[a.p] : null) a.inpath = true;
      if (sel) { sel.ch.forEach(function (k) { k.kid = true; }); (function rec(m) { m.ch.forEach(function (k) { k.sub = true; rec(k); }); })(sel); }
      nodes.forEach(function (n) {
        var t;
        if (n === raiz) t = 1;
        else if (!sel) t = n.d <= 3 ? .86 : .6;
        else if (n.inpath || n.kid) t = 1;
        else if (n.sub) t = tour ? .08 : .9;
        else if (n.t === sel.t) t = tour ? .06 : .22;
        else t = .07;
        n.tal = t;
      });
      neb.forEach(function (o, k) { o.t = sel ? (temaN[k].t === sel.t ? .24 : .025) : .1; });
    }
    function cardPintar() {
      if (!sel) { card.hidden = true; return; }
      var T = TEMAS[sel.t - 1], ruta = [], a;
      for (a = sel; a && a.p >= 0; a = nodes[a.p]) ruta.unshift(a);
      card.style.setProperty('--c', T.color); card.textContent = '';
      var s = document.createElement('small'), st = document.createElement('strong'), ch = document.createElement('div'), ac = document.createElement('div');
      s.textContent = 'Tema ' + pad(sel.t) + (ruta.length > 2 ? ' › ' + ruta.slice(1, -1).map(function (x) { return x.l; }).join(' › ') : '');
      st.textContent = sel.l; ch.className = 'cosmos__hijos'; ac.className = 'cosmos__acc';
      var lista2 = sel.ch.length ? sel.ch : nodes[sel.p].ch.filter(function (x) { return x !== sel; });
      lista2.slice(0, 40).forEach(function (n) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = n.l; b.addEventListener('click', function () { parar(); seleccionar(n); }); ch.appendChild(b);
      });
      var l1 = document.createElement('a'); l1.className = 'prim'; l1.href = urlLibro(sel.u); l1.textContent = sel.d === 1 ? 'Leer el tema →' : 'Abrir sección →'; ac.appendChild(l1);
      var l2 = document.createElement('a'); l2.href = urlLab(sel.t); l2.textContent = 'Laboratorio ' + pad(sel.t) + ' →'; ac.appendChild(l2);
      var up = document.createElement('button'); up.type = 'button'; up.textContent = '↑ Subir';
      up.addEventListener('click', function () { parar(); var pp = nodes[sel.p]; if (pp === raiz) reiniciar(); else seleccionar(pp); }); ac.appendChild(up);
      card.appendChild(s); card.appendChild(st); if (lista2.length) card.appendChild(ch); card.appendChild(ac);
      card.hidden = false;
    }
    function seleccionar(n) {
      if (!n || n === raiz) { reiniciar(); return; }
      sel = n; marcar(); cardPintar(); enfocar(n);
      onda(n.x, n.y, 140, 150, n);
    }
    function reiniciar() { sel = null; marcar(); cardPintar(); enfocar(null); }

    /* ── recorrido ── */
    function parar() { if (tour) { clearTimeout(tour.t); tour = null; sub.textContent = subTxt; if (sel) marcar(); } bRec.classList.remove('on'); bRec.textContent = 'Recorrido'; }
    function paso() {
      if (!tour) return;
      if (tour.i >= tour.seq.length) { parar(); reiniciar(); return; }
      var t = tour.seq[tour.i++];
      seleccionar(t);
      sub.textContent = 'Recorrido · Tema ' + tour.i + ' de ' + tour.seq.length;
      tour.t = setTimeout(paso, 3400);
    }
    function recorrido() {
      if (tour) { parar(); return; }
      /* un paso por tema: la rama completa (todas sus secciones), sin entrar a las subramas */
      tour = { seq: temaN.slice(), i: 0, t: 0 }; bRec.classList.add('on'); bRec.textContent = 'Detener'; paso();
    }

    /* ── dibujo ── */
    function brillo(x, y, r, c, a) {
      var gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(' + c + ',' + a + ')'); gr.addColorStop(1, 'rgba(' + c + ',0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    }
    function recortar(t, max) {
      if (g.measureText(t).width <= max) return t;
      while (t.length > 3 && g.measureText(t + '…').width > max) t = t.slice(0, -1);
      return t.trim() + '…';
    }
    var cajas = [];
    function libre(x, y, w, h) {
      for (var k = 0; k < cajas.length; k++) { var r = cajas[k]; if (!(x + w < r[0] || x > r[0] + r[2] || y + h < r[1] || y > r[1] + r[3])) return false; }
      return true;
    }
    function rotular(n, fs, bold, forzar, lado) {
      g.font = (bold ? '700 ' : '500 ') + fs + 'px "Chakra Petch", system-ui, sans-serif';
      var t = recortar(n.l, 170 * fs / 11), w = g.measureText(t).width, opts = lado === 'sup'
        ? [[Math.max(8, n.sx - n.sr), n.sy - n.sr - 26 - fs, 'left']]
        : lado === 'der'
        ? [[n.sx + n.sr + 7, n.sy - fs / 2, 'left'], [n.sx - n.sr - 7 - w, n.sy - fs / 2, 'left']]
        : [[n.sx - w / 2, n.sy - n.sr - 8 - fs, 'center'], [n.sx - w / 2, n.sy + n.sr + 6, 'center'], [n.sx + n.sr + 7, n.sy - fs / 2, 'left']];
      for (var k = 0; k < opts.length + (forzar ? 1 : 0); k++) {
        var o = opts[Math.min(k, opts.length - 1)];
        if (k < opts.length && (!libre(o[0] - 2, o[1] - 1, w + 4, fs + 3) || o[0] < 6 || o[0] + w > W - 6)) continue;
        o = [clamp(o[0], 6, Math.max(6, W - 6 - w)), o[1], o[2]];
        cajas.push([o[0] - 2, o[1] - 1, w + 4, fs + 3]);
        g.textAlign = 'left'; g.textBaseline = 'top';
        g.lineWidth = 3; g.lineJoin = 'round'; g.strokeStyle = 'rgba(3,5,10,.9)'; g.strokeText(t, o[0], o[1]);
        g.fillStyle = bold ? n.col : '#f1f5f9'; g.fillText(t, o[0], o[1]); return;
      }
    }

    var radH = true;
    function radial(n, fs) {
      var a = nodes[n.p], ang = radH ? Math.atan2(n.sy - a.sy, n.sx - a.sx) : -Math.PI / 2, izq = Math.cos(ang) < 0;
      g.font = '500 ' + fs + 'px "Chakra Petch", system-ui, sans-serif';
      var hor0 = radH, room = (izq ? n.sx : W - n.sx) - (n.sr || 4) - 16;
      var t = recortar(n.l, hor0 ? Math.max(120 * fs / 11, Math.min(room, 300)) : 120 * fs / 11);
      var hor = radH; /* rama de lado: texto plano; rama vertical: textos paralelos, de abajo hacia arriba */
      g.save(); g.translate(n.sx, n.sy); g.rotate(hor ? 0 : ang);
      g.textAlign = izq ? 'right' : 'left'; g.textBaseline = 'middle';
      var off = (n.sr + 7) * (izq ? -1 : 1);
      g.lineWidth = 3; g.lineJoin = 'round'; g.strokeStyle = 'rgba(3,5,10,.9)'; g.strokeText(t, off, 0);
      g.fillStyle = '#f1f5f9'; g.fillText(t, off, 0); g.restore();
    }

    /* ── capa de fondo: universo observable (nebulosas, polvo con paralaje y viñeta de enfoque) ── */
    function sprite(c) {
      var k = document.createElement('canvas'); k.width = k.height = 64; var q = k.getContext('2d');
      var gr = q.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(' + c + ',1)'); gr.addColorStop(.35, 'rgba(' + c + ',.4)'); gr.addColorStop(1, 'rgba(' + c + ',0)');
      q.fillStyle = gr; q.fillRect(0, 0, 64, 64); return k;
    }
    var SPR = [sprite('150,215,240'), sprite('175,140,245'), sprite('240,140,195'), sprite('255,255,255')];
    function mod(a, m) { return ((a % m) + m) % m; }
    var polvo = [], nube = [], foco = { x: 0, y: 0, ok: false };
    for (i = 0; i < 130; i++) polvo.push({ u: Math.random(), v: Math.random(), z: Math.pow(Math.random(), 1.6), r: 8 + Math.random() * 18, c: Math.floor(Math.random() * 4), w: (Math.random() - .5) * .05, p: Math.random() * TAU });
    for (i = 0; i < 7; i++) nube.push({ u: Math.random(), v: Math.random(), z: .12 + Math.random() * .2, r: 260 + Math.random() * 300, c: i % 3, w: (Math.random() - .5) * .03, a: .16 + Math.random() * .12, p: Math.random() * TAU });
    for (i = 0; i < 12; i++) nube.push({ u: Math.random(), v: Math.random(), z: 1.25 + Math.random() * .5, r: 70 + Math.random() * 90, c: i % 3, w: (Math.random() - .5) * .08, a: .07 + Math.random() * .05, p: Math.random() * TAU, cerca: true });
    function capaFondo(cerca) {
      var cz = cam.z, zr = Math.max(1, cz / zAjuste()), c = Math.cos(cam.rot), s = Math.sin(cam.rot), m = 90;
      var Ws = W + 2 * m, Hs = H + 2 * m;
      g.globalCompositeOperation = 'lighter';
      function pintar(p, tam, alfa) {
        var zz = p.z, ang = cam.rot * (.2 + .45 * Math.min(zz, 1)) + time * p.w, ca = Math.cos(ang), sa = Math.sin(ang);
        var bx = (p.u - .5) * Ws, by = (p.v - .5) * Hs, zs = Math.pow(zr, .06 + .12 * Math.min(zz, 1.5));
        var x = bx * ca - by * sa, y = bx * sa + by * ca;
        x = x * zs - (cam.cx * c - cam.cy * s) * cz * zz * .3; y = y * zs - (cam.cx * s + cam.cy * c) * cz * zz * .3;
        /* corriente constante: deriva en una dirección y ondulación tipo remolino, más rápida cuanto más cerca */
        var vel = 5 + 15 * Math.min(zz, 1.6);
        x += time * vel * .86 + Math.sin(time * .27 + p.v * 7) * 16 * (.4 + zz);
        y -= time * vel * .5 + Math.cos(time * .23 + p.u * 7) * 16 * (.4 + zz);
        x = mod(x + Ws / 2, Ws) - m; y = mod(y + Hs / 2, Hs) - m;
        g.globalAlpha = alfa; g.drawImage(SPR[p.c], x - tam / 2, y - tam / 2, tam, tam);
      }
      if (!cerca) {
        nube.forEach(function (p) { if (!p.cerca) pintar(p, p.r * (1 + .06 * Math.sin(time * .2 + p.p)), p.a); });
        polvo.forEach(function (p) {
          var tw = .55 + .45 * Math.sin(time * (.4 + p.z) + p.p);
          pintar(p, p.r * (.5 + p.z * 1.2), (.2 + .5 * p.z) * tw);
        });
      } else nube.forEach(function (p) { if (p.cerca) pintar(p, p.r * (1 + .1 * Math.sin(time * .3 + p.p)), p.a); });
      g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    }
    function vineta(o) {
      var tx = sel ? vp.ax : clamp(o.x, W * .2, W * .8), ty = sel ? vp.ay : clamp(o.y, H * .2, H * .8);
      if (!foco.ok) { foco.x = tx; foco.y = ty; foco.ok = true; } else { foco.x += (tx - foco.x) * .06; foco.y += (ty - foco.y) * .06; }
      var R = Math.hypot(W, H) * .62, gr = g.createRadialGradient(foco.x, foco.y, R * .22, foco.x, foco.y, R);
      gr.addColorStop(0, 'rgba(3,5,10,0)'); gr.addColorStop(.55, 'rgba(3,5,10,.18)'); gr.addColorStop(1, 'rgba(3,5,10,.68)');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
    }

    function dibujar() {
      var i, n, p, cz = cam.z;
      g.fillStyle = '#03050a'; g.fillRect(0, 0, W, H);
      estrellas.forEach(function (s) {
        g.fillStyle = 'rgba(210,225,240,' + (.15 + .25 * Math.abs(Math.sin(time * .6 + s.p))) + ')';
        g.beginPath(); g.arc(s.x * W, s.y * H, s.s, 0, TAU); g.fill();
      });
      capaFondo(false);
      var o = proy(0, 0), rr = DOME * cz;
      // esfera de cristal
      var gi = g.createRadialGradient(o.x, o.y, 0, o.x, o.y, rr);
      gi.addColorStop(0, 'rgba(16,34,48,.85)'); gi.addColorStop(.85, 'rgba(8,14,22,.7)'); gi.addColorStop(1, 'rgba(8,12,18,.35)');
      g.fillStyle = gi; g.beginPath(); g.arc(o.x, o.y, rr, 0, TAU); g.fill();
      // nebulosas por rama
      g.globalCompositeOperation = 'lighter';
      brillo(o.x, o.y, 330 * cz, '40,160,200', .2);
      temaN.forEach(function (t, k) { var q = proy(Math.cos(t.ang) * 340, Math.sin(t.ang) * 340); brillo(q.x, q.y, 270 * cz, t.c, neb[k].a); });
      g.globalCompositeOperation = 'source-over';
      var gb = g.createRadialGradient(o.x, o.y, rr * .72, o.x, o.y, rr * 1.01);
      gb.addColorStop(0, 'rgba(190,205,200,0)'); gb.addColorStop(.7, 'rgba(195,210,205,.08)'); gb.addColorStop(.93, 'rgba(215,225,220,.22)'); gb.addColorStop(1, 'rgba(150,165,160,.05)');
      g.fillStyle = gb; g.beginPath(); g.arc(o.x, o.y, rr * 1.01, 0, TAU); g.fill();
      g.lineWidth = Math.max(1, rr * .006); g.strokeStyle = 'rgba(235,245,240,.2)'; g.beginPath(); g.arc(o.x, o.y, rr, 0, TAU); g.stroke();

      for (i = 0; i < nodes.length; i++) { n = nodes[i]; p = proy(n.x, n.y); n.sx = p.x; n.sy = p.y; n.sr = 0; }
      // ramas (aristas)
      g.lineCap = 'round';
      for (i = 1; i < nodes.length; i++) {
        n = nodes[i]; var a = nodes[n.p], ea = Math.min(n.al, a.al); if (ea < .04) continue;
        var hi = n.inpath || a === sel || (n.sub && !tour);
        if (hi) { g.strokeStyle = 'rgba(' + n.c + ',.95)'; g.lineWidth = clamp(1.4 * Math.pow(cz, .4), 1.4, 3.4); }
        else { g.strokeStyle = 'rgba(205,225,232,' + (.3 * ea) + ')'; g.lineWidth = .8; }
        g.beginPath(); g.moveTo(a.sx, a.sy); g.lineTo(n.sx, n.sy); g.stroke();
      }
      // destellos y pulsos
      g.globalCompositeOperation = 'lighter';
      if (!sel) destellos.forEach(function (d) {
        var t0 = (time * d.v + d.p) % 1, t1 = Math.min(1, t0 + .16), a = nodes[d.n.p];
        g.strokeStyle = 'rgba(235,255,250,.85)'; g.lineWidth = 2.4; g.beginPath();
        g.moveTo(a.sx + (d.n.sx - a.sx) * t0, a.sy + (d.n.sy - a.sy) * t0); g.lineTo(a.sx + (d.n.sx - a.sx) * t1, a.sy + (d.n.sy - a.sy) * t1); g.stroke();
      });
      else nodes.forEach(function (n2, k) {
        if (!(n2.inpath || n2.kid || (n2.sub && !tour)) || n2.p < 0) return;
        var a = nodes[n2.p], t = (time * .5 + k * .137) % 1;
        brillo(a.sx + (n2.sx - a.sx) * t, a.sy + (n2.sy - a.sy) * t, 9, n2.c, .9);
      });
      g.globalCompositeOperation = 'source-over';

      // nodos: tenues primero
      var base = [0, 9, 5.8, 4.2, 3.2], maxr = [0, 24, 17, 13, 10], zr = Math.max(1, cz / zAjuste()), sz = Math.pow(zr, .5);
      nodes.forEach(function (q) { var sb = q.ch, m = 1e9, j; for (j = 1; j < sb.length; j++) m = Math.min(m, Math.hypot(sb[j].sx - sb[j - 1].sx, sb[j].sy - sb[j - 1].sy)); q.gmin = m; });
      [0, 1].forEach(function (pass) {
        for (i = 1; i < nodes.length; i++) {
          n = nodes[i]; if ((n.al >= .5) !== !!pass || n.al < .03) continue;
          var r = clamp(base[n.d] * sz, 2, maxr[n.d]);
          if (n.d >= 1) r = Math.max(2, Math.min(r, nodes[n.p].gmin * .4));
          n.sr = r;
          if (n.d <= 2 || n.inpath || n.kid || n.sub) brillo(n.sx, n.sy, r * 3.6, n.c, .32 * n.al);
          g.fillStyle = 'rgba(' + n.c + ',' + n.al + ')'; g.beginPath(); g.arc(n.sx, n.sy, r, 0, TAU); g.fill();
          if (n.d <= 2 || n.inpath || n.kid) { g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,' + .55 * n.al + ')'; g.stroke(); }
          if (n === sel || n === hover) { g.lineWidth = 1.8; g.strokeStyle = 'rgba(255,255,255,' + (.7 + .3 * Math.sin(time * 5)) + ')'; g.beginPath(); g.arc(n.sx, n.sy, r + 5, 0, TAU); g.stroke(); }
        }
      });
      // nodo central
      var rc = clamp(46 * cz, 13, 70); raiz.sr = rc;
      brillo(raiz.sx, raiz.sy, rc * 4.2, '120,230,230', .5);
      g.lineWidth = Math.max(2, rc * .13); g.strokeStyle = 'rgba(120,235,225,.75)'; g.beginPath(); g.arc(raiz.sx, raiz.sy, rc * 1.22, 0, TAU); g.stroke();
      g.fillStyle = '#f6fbff'; g.beginPath(); g.arc(raiz.sx, raiz.sy, rc, 0, TAU); g.fill();

      // etiquetas (el tamaño de letra crece con el zoom)
      cajas = [];
      var zb = sel ? (zFoco || zAjuste()) : zAjuste(), zrel = cz / zb, fk = clamp(Math.pow(zrel, .4), 1, 1.9);
      var fsMin = W < 600 ? 12 : 11;
      if (cz < zAjuste() * 1.6 && !sel) {
        if (labels) { g.font = '600 ' + (fsMin + 2) + 'px \"Chakra Petch\", system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
          temaN.forEach(function (t) { g.lineWidth = 3; g.strokeStyle = 'rgba(3,5,10,.9)'; g.strokeText(pad(t.t), t.sx, t.sy - t.sr - 9); g.fillStyle = '#f1f5f9'; g.fillText(pad(t.t), t.sx, t.sy - t.sr - 9); }); }
      } else {
        if (sel) {
          var vx = 0, vy = 0; sel.ch.forEach(function (c) { vx += c.sx - sel.sx; vy += c.sy - sel.sy; }); radH = Math.abs(vx) >= Math.abs(vy);
          if (sel.sx > 6 && sel.sx < W - 6) rotular(sel, 14 * fk + (fsMin - 11), true, true, radH && sel.ch.length ? 'sup' : 'der');
          var a2 = nodes[sel.p]; for (var k = 0; a2 && a2.p >= 0 && k < 4; a2 = nodes[a2.p], k++) rotular(a2, fsMin * fk, false, false, 'der');
          if (labels) {
            if (sel.ch.length > 3) { var fsr = Math.min(fsMin * fk, (sel.gmin || 99) * .9); if (fsr >= 9) sel.ch.forEach(function (c) { radial(c, fsr); }); }
            else sel.ch.forEach(function (c) { rotular(c, fsMin * fk, false, false, 'arr'); });
          }
        }
        /* zoom libre: más conceptos con nombre conforme te acercas */
        if (labels && !tour) {
          var lim = sel ? 1.5 : 1, ext = [];
          for (i = 1; i < nodes.length; i++) {
            n = nodes[i];
            if (n === sel || (sel && (n.inpath || n.kid)) || n.al < .2) continue;
            if (sel && n.t !== sel.t) continue;
            if (n.sx < -20 || n.sx > W + 20 || n.sy < 40 || n.sy > H - 40) continue;
            var need = sel ? lim : [0, 1.6, 2.6, 4, 6][n.d];
            if (zrel >= need) ext.push(n);
          }
          ext.sort(function (u, v) { return u.d - v.d; });
          ext.slice(0, 160).forEach(function (m) { rotular(m, fsMin * fk, m.d === 1, false, 'arr'); });
        }
      }
      if (hover && hover !== sel) { cajas = []; rotular(hover, 12 * fk, true, true, 'arr'); }
      capaFondo(true);
      vineta(o);
    }

    /* ── física de los nodos (flotación, empuje del cursor y ondas) ── */
    var puntero = { x: 0, y: 0, vx: 0, vy: 0, t: 0 };
    function aMundo(x, y) {
      var u = (x - vp.ax) / cam.z, v = (y - vp.ay) / cam.z, c = Math.cos(cam.rot), s = Math.sin(cam.rot);
      return { x: cam.cx + u * c + v * s, y: cam.cy - u * s + v * c };
    }
    function onda(wx, wy, fuerza, radioPx, salvo) {
      var R = radioPx / cam.z;
      for (var k = 1; k < nodes.length; k++) {
        var n = nodes[k]; if (n === salvo) continue;
        var dx = n.x - wx, dy = n.y - wy, d = Math.hypot(dx, dy);
        if (d < R && d > .01) { var f = Math.pow(1 - d / R, 2) * fuerza / cam.z; n.vx += dx / d * f; n.vy += dy / d * f; }
      }
    }
    function fisica(dt) {
      if (reduce) return;
      var cz = cam.z, amp = Math.min(30, 4.5 / cz), k = 16, am = Math.exp(-dt * 2.6), i, n, a, tx, ty;
      var R = 80 / cz, wp = puntero.t > 0 ? aMundo(puntero.x, puntero.y) : null;
      if (puntero.t > 0) puntero.t -= dt;
      for (i = 1; i < nodes.length; i++) {
        n = nodes[i]; a = nodes[n.p];
        var da = n.d === 1 ? .5 : n.d === 2 ? .9 : 1.2;
        tx = Math.sin(time * n.f1 + n.ph) * amp * da + (n.p > 0 ? a.ox * .55 : 0);
        ty = Math.cos(time * n.f2 + n.pq) * amp * da + (n.p > 0 ? a.oy * .55 : 0);
        n.vx += ((tx - n.ox) * k) * dt; n.vy += ((ty - n.oy) * k) * dt;
        if (wp) {
          var dx = n.x - wp.x, dy = n.y - wp.y, d = Math.hypot(dx, dy);
          if (d < R) { var f = Math.pow(1 - d / R, 2) * dt * 30; n.vx += (puntero.vx * 10 + (d > .01 ? dx / d : 0) * 30 / cz) * f; n.vy += (puntero.vy * 10 + (d > .01 ? dy / d : 0) * 30 / cz) * f; }
        }
        n.vx *= am; n.vy *= am;
        n.ox += n.vx * dt; n.oy += n.vy * dt;
        var m = Math.hypot(n.ox, n.oy), mx = 60 / cz;
        if (m > mx) { n.ox *= mx / m; n.oy *= mx / m; }
        n.x = n.hx + n.ox; n.y = n.hy + n.oy;
      }
      puntero.vx *= .8; puntero.vy *= .8;
    }

    function cuadro(ts) {
      if (!document.body.contains(cv)) return;
      var dt = Math.min(.05, (ts - last) / 1000 || .016); last = ts; time += reduce ? 0 : dt;
      var k = Math.min(1, dt * 5.5), df = tgt.rot - cam.rot; df = Math.atan2(Math.sin(df), Math.cos(df));
      cam.rot += df * k; cam.cx += (tgt.cx - cam.cx) * k; cam.cy += (tgt.cy - cam.cy) * k; cam.z *= Math.pow(tgt.z / cam.z, k);
      var ka = Math.min(1, dt * 6);
      nodes.forEach(function (n) { n.al += (n.tal - n.al) * ka; });
      neb.forEach(function (o) { o.a += (o.t - o.a) * ka * .6; });
      fisica(dt); dibujar(); requestAnimationFrame(cuadro);
    }

    /* ── interacción ── */
    function buscar(ev) {
      var r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, best = null, bd = 1e9;
      nodes.forEach(function (n) {
        if (n.al < .12 && n !== raiz) return;
        var d = Math.hypot(n.sx - x, n.sy - y), lim = Math.max((n.sr || 3) + 9, n.d <= 1 ? 20 : 13);
        if (d < lim && d / lim < bd) { bd = d / lim; best = n; }
      });
      return best;
    }
    var ptr = {}, np = 0, moved = 0, pd = 0, pa = 0;
    cv.addEventListener('pointerdown', function (e) {
      ptr[e.pointerId] = { x: e.clientX, y: e.clientY }; np = Object.keys(ptr).length; moved = 0;
      ptr[e.pointerId].gira = e.button === 2 || e.shiftKey;
      if (np === 2) { var v = Object.keys(ptr).map(function (k2) { return ptr[k2]; }); pd = Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y); pa = Math.atan2(v[1].y - v[0].y, v[1].x - v[0].x); }
      try { cv.setPointerCapture(e.pointerId); } catch (x) {}
    });
    cv.addEventListener('pointermove', function (e) {
      var q = ptr[e.pointerId];
      if (!q) {
        hover = buscar(e); cv.style.cursor = hover ? 'pointer' : 'grab';
        var rr = cv.getBoundingClientRect(), px = e.clientX - rr.left, py = e.clientY - rr.top;
        if (puntero.t > 0) { puntero.vx = (px - puntero.x) / cam.z * .6; puntero.vy = (py - puntero.y) / cam.z * .6; var cs = Math.cos(cam.rot), sn = Math.sin(cam.rot), ux = puntero.vx, uy = puntero.vy; puntero.vx = ux * cs + uy * sn; puntero.vy = -ux * sn + uy * cs; }
        puntero.x = px; puntero.y = py; puntero.t = .25; return;
      }
      var dx = e.clientX - q.x, dy = e.clientY - q.y; q.x = e.clientX; q.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      if (np >= 2) {
        var v = Object.keys(ptr).map(function (k2) { return ptr[k2]; }), d = Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y);
        if (pd) { var f = d / pd, z2 = clamp(cam.z * f, zAjuste() * .8, 40); tgt.z = cam.z = z2; } pd = d;
        var an = Math.atan2(v[1].y - v[0].y, v[1].x - v[0].x), da = Math.atan2(Math.sin(an - pa), Math.cos(an - pa));
        cam.rot += da; tgt.rot = cam.rot; tgt.cx = cam.cx; tgt.cy = cam.cy; pa = an; parar(); return;
      }
      if (q.gira) { cam.rot += dx * .008; tgt.rot = cam.rot; tgt.cx = cam.cx; tgt.cy = cam.cy; tgt.z = cam.z; parar(); return; }
      if (moved > 6) {
        var c = Math.cos(cam.rot), s = Math.sin(cam.rot), wx = (dx * c + dy * s) / cam.z, wy = (-dx * s + dy * c) / cam.z;
        cam.cx -= wx; cam.cy -= wy; tgt.cx = cam.cx; tgt.cy = cam.cy; tgt.rot = cam.rot; parar();
      }
    });
    function soltar(e) {
      var antes = np; delete ptr[e.pointerId]; np = Object.keys(ptr).length;
      if (antes === 1 && moved < 8 && !e.shiftKey && e.button !== 2) { var n = buscar(e); parar(); if (n) seleccionar(n); else if (sel) reiniciar(); }
    }
    cv.addEventListener('pointerup', soltar); cv.addEventListener('pointercancel', function (e) { delete ptr[e.pointerId]; np = Object.keys(ptr).length; });
    cv.addEventListener('pointerleave', function () { hover = null; puntero.t = 0; });
    cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    cv.addEventListener('wheel', function (e) { e.preventDefault();
      if (e.shiftKey) { tgt.rot = cam.rot + (e.deltaY || e.deltaX) * .003; tgt.cx = cam.cx; tgt.cy = cam.cy; tgt.z = cam.z; return; }
      var z2 = clamp(cam.z * Math.exp(-e.deltaY * .0015), zAjuste() * .8, 40); tgt.z = z2; }, { passive: false });
    btnRamas.addEventListener('click', function () { var ab = panel.hidden; panel.hidden = !ab; btnRamas.setAttribute('aria-expanded', ab ? 'true' : 'false'); });
    lista.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; parar(); seleccionar(temaN[+b.getAttribute('data-k')]);
      if (window.innerWidth < 900) { panel.hidden = true; btnRamas.setAttribute('aria-expanded', 'false'); }
    });
    var rotBox = document.createElement('div'); rotBox.className = 'cosmos__rot';
    [['⟲', 'Girar a la izquierda', -1], ['⟳', 'Girar a la derecha', 1], ['⇥', 'Alternar: rama en horizontal o vertical', 0]].forEach(function (d) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = d[0]; b.title = b.ariaLabel = d[1];
      b.addEventListener('click', function () {
        parar();
        if (d[2]) { tgt.rot = cam.rot + d[2] * Math.PI / 8; tgt.cx = cam.cx; tgt.cy = cam.cy; tgt.z = cam.z; }
        else if (sel) { forzarH = !forzarH; enfocar(sel); } else { tgt.rot = 0; }
      });
      rotBox.appendChild(b);
    });
    root.appendChild(rotBox);
    bIni.addEventListener('click', function () { parar(); reiniciar(); });
    bRec.addEventListener('click', recorrido);
    bEti.addEventListener('click', function () { labels = !labels; bEti.setAttribute('aria-pressed', labels ? 'true' : 'false'); });
    window.addEventListener('resize', function () { if (!document.body.contains(cv)) return; medir(); enfocar(sel); });

    medir(); marcar(); enfocar(null); cam.z = tgt.z; cam.rot = 0;
    if (window.innerWidth >= 900) { panel.hidden = false; btnRamas.setAttribute('aria-expanded', 'true'); }
    var h = location.hash.match(/^#tema-(\d{1,2})$/);
    if (h && temaN[+h[1] - 1]) seleccionar(temaN[+h[1] - 1]);
    requestAnimationFrame(cuadro);
  }

  function iniciar() {
    var root = document.querySelector('.cosmos');
    if (root && !root.getAttribute('data-listo')) { root.setAttribute('data-listo', '1'); cosmos(root); }
  }
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(iniciar);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
