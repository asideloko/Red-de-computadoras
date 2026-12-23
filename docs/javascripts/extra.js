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
    /* reduce-motion no congela el fondo (en muchos Windows está activo sin que el usuario lo sepa): solo lo hace más lento */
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

    /* ── esfera 3D: nube de nodos en desorden (semilla fija). Al elegir un nodo se despliega el mapa radial legible ── */
    var az = 7;
    function al3() { az = (az * 16807) % 2147483647; return az / 2147483647; }
    function dir3() { var z = al3() * 2 - 1, a = al3() * TAU, s = Math.sqrt(1 - z * z); return [s * Math.cos(a), s * Math.sin(a), z]; }
    nodes.forEach(function (n) {
      n.fx = n.x; n.fy = n.y;
      var v = [0, 0, 0];
      if (n.d === 1) v = [n.fx, n.fy, 0];
      else if (n.d > 1) {
        var q = nodes[n.p].P, ang = Math.atan2(q[1], q[0]) + (al3() - .5) * (n.d === 2 ? sec * 1.5 : .3);
        var rad = Math.min(545, Math.hypot(q[0], q[1]) + (n.d === 2 ? 75 + al3() * 190 : 40 + al3() * 170));
        v = [Math.cos(ang) * rad, Math.sin(ang) * rad, q[2] + (al3() - .5) * (n.d === 2 ? 440 : 240)];
      }
      n.P = v; n.z = 0; n.f = 1; n.pr = 1;
    });
    /* enlaces decorativos entre vecinos cercanos: dan el aspecto de red enmarañada */
    var malla = [];
    nodes.forEach(function (n) {
      if (n.d < 2) return;
      var best = null, bd = 130;
      nodes.forEach(function (m) { if (m.i > n.i && m.d > 1 && m.p !== n.i && n.p !== m.i) { var d = Math.hypot(n.P[0] - m.P[0], n.P[1] - m.P[1], n.P[2] - m.P[2]); if (d < bd) { bd = d; best = m; } } });
      if (best) malla.push([n, best]);
    });
    var giro = 0, mz = 1, pulsado = false;
    /* cada rama gira en 3D sobre el eje centro→tema: el tema no se mueve y nada se desprende de él */
    function colocar() {
      nodes.forEach(function (n) {
        var X = n.P[0], Y = n.P[1], Z = n.P[2];
        if (n.d > 1) {
          var T = temaN[n.t - 1], h = Math.hypot(T.fx, T.fy), ax = T.fx / h, ay = T.fy / h;
          var fi = giro * (n.t % 2 ? 1 : -1) + n.t, c = Math.cos(fi), s = Math.sin(fi);
          var vx = X - T.fx, vy = Y - T.fy, k = (ax * vx + ay * vy) * (1 - c);
          X = T.fx + vx * c + ay * Z * s + ax * k;
          Y = T.fy + vy * c - ax * Z * s + ay * k;
          Z = Z * c + (ax * vy - ay * vx) * s;
        }
        var f = 2200 / (2200 - Z);
        n.z = Z; n.f = 1 + (f - 1) * mz; n.pr = 1 - mz * .3 * (1 - clamp((Z + 400) / 800, 0, 1));
        n.x = n.fx + (X * f - n.fx) * mz; n.y = n.fy + (Y * f - n.fy) * mz;
      });
    }
    /* fibra curva, como una dendrita */
    function fibra(a, b) {
      var dx = b.sx - a.sx, dy = b.sy - a.sy, k = (.14 + .1 * Math.sin(b.i * 2.4 + tf * .6)) * (b.i % 2 ? 1 : -1) * mz;
      g.moveTo(a.sx, a.sy);
      g.bezierCurveTo(a.sx + dx * .33 - dy * k, a.sy + dy * .33 + dx * k, a.sx + dx * .66 + dy * k * .7, a.sy + dy * .66 - dx * k * .7, b.sx, b.sy);
    }

    /* ── estado ── */
    var W = 0, H = 0, vp = { w: 0, h: 0, ax: 0, ay: 0 };
    var cam = { cx: 0, cy: 0, rot: 0, z: .3 }, tgt = { cx: 0, cy: 0, rot: 0, z: .3 };
    var sel = null, hover = null, labels = true, tour = null, last = 0, zFoco = 0, vertical = false, sucio = true;
    var neb = temaN.map(function () { return { a: .09, t: .09 }; });
    var pcx = 0, pcy = 0, pz = 0, prot = 0;
    /* capa de fondo: canvas propio, animado de forma continua; la red va en otra capa que solo se redibuja al cambiar */
    var bgc = document.createElement('canvas'); bgc.className = 'cosmos__fondo'; bgc.setAttribute('aria-hidden', 'true');
    root.insertBefore(bgc, cv);
    var bg = bgc.getContext('2d'), bs = 1;
    var lov = document.createElement('canvas'), ll = lov.getContext('2d'); /* capa suave de la red (esfera y nebulosas por rama): canvas propio a baja resolución, lo escala el compositor del navegador */
    lov.className = 'cosmos__fondo'; lov.setAttribute('aria-hidden', 'true'); root.insertBefore(lov, cv);
    var ncv = document.createElement('canvas'), nn = ncv.getContext('2d'); /* nebulosas: manchas suaves, basta una resolución mínima */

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
      W = r.width; H = r.height;
      var px = W * H * dpr * dpr; if (px > 4.2e6) dpr *= Math.sqrt(4.2e6 / px); /* tope de píxeles: mismo coste en pantallas 4K */
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      bs = Math.min(1, 1280 / Math.max(W, H)); /* el fondo es difuso: se dibuja a menor resolución y el navegador lo escala */
      bgc.width = Math.max(2, Math.round(W * bs)); bgc.height = Math.max(2, Math.round(H * bs)); bg.setTransform(bs, 0, 0, bs, 0, 0);
      lov.width = 360; lov.height = Math.max(2, Math.round(360 * H / W)); ll.setTransform(lov.width / W, 0, 0, lov.height / H, 0, 0);
      ncv.width = 320; ncv.height = Math.max(2, Math.round(320 * H / W)); nn.setTransform(ncv.width / W, 0, 0, ncv.height / H, 0, 0);
      root.style.setProperty('--barra-h', bar.offsetHeight + 'px');
      vista(); sucio = true;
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
      var th = Math.atan2(n.fy, n.fx);
      var rot = vertical && !tour ? -Math.PI / 2 - th : -th, /* misma orientación en todos los dispositivos; el botón ⇥ la alterna */ c = Math.cos(rot), s = Math.sin(rot);
      var pts = [n];
      if (!n.ch.length) pts.push(nodes[n.p]);
      else if (tour) pts = pts.concat(n.ch);
      else (function rec(m) { m.ch.forEach(function (k) { pts.push(k); rec(k); }); })(n);
      var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      pts.forEach(function (q) {
        var rx = q.fx * c - q.fy * s, ry = q.fx * s + q.fy * c;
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
      sucio = true;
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

    /* ── sprites de brillo (se crean una vez; dibujarlos es mucho más barato que un degradado por nodo) ── */
    var GL = {};
    function glow(c) {
      var k = GL[c];
      if (!k) {
        k = document.createElement('canvas'); k.width = k.height = 64; var q = k.getContext('2d');
        var gr = q.createRadialGradient(32, 32, 0, 32, 32, 32);
        gr.addColorStop(0, 'rgba(' + c + ',1)'); gr.addColorStop(1, 'rgba(' + c + ',0)');
        q.fillStyle = gr; q.fillRect(0, 0, 64, 64); GL[c] = k;
      }
      return k;
    }
    /* dibuja un sprite centrado en (x, y) con radio r, recortado a la pantalla: el coste nunca supera el área visible, aunque r sea enorme por el zoom */
    function imgRecorte(c2, img, x, y, r, a) {
      var x0 = Math.max(0, x - r), y0 = Math.max(0, y - r), x1 = Math.min(W, x + r), y1 = Math.min(H, y + r);
      if (x1 <= x0 || y1 <= y0 || r < .5) return;
      var k = img.width / (2 * r);
      c2.globalAlpha = a; c2.drawImage(img, (x0 - (x - r)) * k, (y0 - (y - r)) * k, (x1 - x0) * k, (y1 - y0) * k, x0, y0, x1 - x0, y1 - y0); c2.globalAlpha = 1;
    }
    function brillo(x, y, r, c, a) { imgRecorte(g, glow(c), x, y, r, a); }
    /* esfera de cristal: sus degradados son proporcionales al radio, así que se pre-renderizan una vez */
    var ESF = (function () {
      var k = document.createElement('canvas'); k.width = k.height = 1024; var q = k.getContext('2d'), m = 512, gr;
      gr = q.createRadialGradient(m, m, 0, m, m, m * .995);
      gr.addColorStop(0, 'rgba(16,34,48,.45)'); gr.addColorStop(.85, 'rgba(8,14,22,.36)'); gr.addColorStop(1, 'rgba(8,12,18,.2)');
      q.fillStyle = gr; q.beginPath(); q.arc(m, m, m * .995, 0, TAU); q.fill();
      gr = q.createRadialGradient(m, m, m * .72, m, m, m);
      gr.addColorStop(0, 'rgba(190,205,200,0)'); gr.addColorStop(.7, 'rgba(195,210,205,.08)'); gr.addColorStop(.93, 'rgba(215,225,220,.22)'); gr.addColorStop(1, 'rgba(150,165,160,.05)');
      q.fillStyle = gr; q.beginPath(); q.arc(m, m, m, 0, TAU); q.fill();
      [[.64, .56, .9, '0,0,0', 0, .5], [.34, .24, .42, '230,242,255', .3, 0], [.3, .2, .12, '255,255,255', .55, 0], [.68, .9, .48, '90,200,255', .24, 0]].forEach(function (l) {
        var h = q.createRadialGradient(l[0] * 1024, l[1] * 1024, 0, l[0] * 1024, l[1] * 1024, l[2] * 1024);
        h.addColorStop(0, 'rgba(' + l[3] + ',' + l[4] + ')'); h.addColorStop(1, 'rgba(' + l[3] + ',' + l[5] + ')');
        q.fillStyle = h; q.beginPath(); q.arc(m, m, m * .995, 0, TAU); q.fill();
      });
      return k;
    })();

    /* ── texto: el recorte se calcula una vez por (fuente, ancho, texto) ── */
    var cacheT = {};
    function recortar(t, max) {
      var key = g.font + '|' + Math.round(max) + '|' + t, v = cacheT[key];
      if (v) return v;
      var s = t, w = g.measureText(s).width;
      if (w > max) { while (s.length > 3 && g.measureText(s + '…').width > max) s = s.slice(0, -1); s = s.trim() + '…'; w = g.measureText(s).width; }
      return (cacheT[key] = { s: s, w: w });
    }
    var cajas = [];
    function libre(x, y, w, h) {
      for (var k = 0; k < cajas.length; k++) { var r = cajas[k]; if (!(x + w < r[0] || x > r[0] + r[2] || y + h < r[1] || y > r[1] + r[3])) return false; }
      return true;
    }
    function rotular(n, fs, bold, forzar, lado) {
      fs = Math.round(fs);
      g.font = (bold ? '700 ' : '500 ') + fs + 'px "Chakra Petch", system-ui, sans-serif';
      var rc = recortar(n.l, 170 * fs / 11), t = rc.s, w = rc.w, opts = lado === 'sup'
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
      fs = Math.round(fs);
      var a = nodes[n.p], ang = radH ? Math.atan2(n.sy - a.sy, n.sx - a.sx) : -Math.PI / 2, izq = Math.cos(ang) < 0;
      g.font = '500 ' + fs + 'px "Chakra Petch", system-ui, sans-serif';
      var room = (izq ? n.sx : W - n.sx) - (n.sr || 4) - 16;
      var t = recortar(n.l, radH ? Math.max(120 * fs / 11, Math.min(room, 300)) : 120 * fs / 11).s;
      g.save(); g.translate(n.sx, n.sy); g.rotate(radH ? 0 : ang);
      g.textAlign = izq ? 'right' : 'left'; g.textBaseline = 'middle';
      var off = (n.sr + 7) * (izq ? -1 : 1);
      g.lineWidth = 3; g.lineJoin = 'round'; g.strokeStyle = 'rgba(3,5,10,.9)'; g.strokeText(t, off, 0);
      g.fillStyle = '#f1f5f9'; g.fillText(t, off, 0); g.restore();
    }

    /* ══ FONDO ANIMADO PERPETUO ══
       Todo se define en un campo cuadrado virtual (S) centrado en la pantalla y con semilla fija:
       PC y móvil muestran la misma composición y se mueve igual, solo cambia el recorte.
       Es una corriente continua (sin bucles visibles): nebulosas que orbitan y respiran, polvo que deriva
       y estrellas en tres capas de profundidad que fluyen y titilan. Va por tiempo real, no por frames. */
    var rnd = (function (a) { return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })(20260607);
    function mod(a, m) { return ((a % m) + m) % m; }
    function sprite(c, stops) {
      var k = document.createElement('canvas'); k.width = k.height = 64; var q = k.getContext('2d');
      var gr = q.createRadialGradient(32, 32, 0, 32, 32, 32);
      stops.forEach(function (s) { gr.addColorStop(s[0], 'rgba(' + c + ',' + s[1] + ')'); });
      q.fillStyle = gr; q.fillRect(0, 0, 64, 64); return k;
    }
    var COL = ['60,190,230', '150,110,245', '235,110,180', '70,120,240'];
    var SPN = COL.map(function (c) { return sprite(c, [[0, 1], [.35, .4], [1, 0]]); });
    var SPS = sprite('225,238,255', [[0, 1], [.22, .6], [1, 0]]);
    var nubes = [], polvo = [], estrellas = [], tf = 40;
    var i;
    for (i = 0; i < 8; i++) nubes.push({ c: i % 4, bx: (rnd() - .5) * .7, by: (rnd() - .5) * .7, ax: .05 + rnd() * .1, ay: .05 + rnd() * .1,
      w1: TAU / (70 + rnd() * 60), w2: TAU / (80 + rnd() * 70), p1: rnd() * TAU, p2: rnd() * TAU, r: .26 + rnd() * .2, a: .13 + rnd() * .1, wb: TAU / (18 + rnd() * 14), pb: rnd() * TAU });
    for (i = 0; i < 36; i++) polvo.push({ u: rnd(), v: rnd(), c: Math.floor(rnd() * 4), r: 22 + rnd() * 56, a: .05 + rnd() * .08, vel: .003 + rnd() * .005, p: rnd() * TAU, w: TAU / (14 + rnd() * 16) });
    [[70, .005, 1.2, 2.4, .35], [45, .009, 2, 3.6, .55], [25, .016, 3, 5.5, .8]].forEach(function (L) {
      for (var k = 0; k < L[0]; k++) estrellas.push({ u: rnd(), v: rnd(), vel: L[1] * (.85 + rnd() * .3), s: L[2] + rnd() * (L[3] - L[2]), a: L[4] * (.7 + rnd() * .3), p: rnd() * TAU, w: TAU / (3 + rnd() * 6) });
    });
    var DX = .86, DY = -.5; /* dirección de la corriente */
    var viaje = [];
    for (i = 0; i < 260; i++) viaje.push({ x: (rnd() - .5) * 2, y: (rnd() - .5) * 2, z: rnd() });
    var reja = []; for (i = 0; i < 4096; i++) reja.push(rnd());
    function ruido(x, y) {
      var xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi;
      function h(a, b) { return reja[(a & 63) + (b & 63) * 64]; }
      u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
      return (h(xi, yi) * (1 - u) + h(xi + 1, yi) * u) * (1 - v) + (h(xi, yi + 1) * (1 - u) + h(xi + 1, yi + 1) * u) * v;
    }
    function fbm(x, y) { var s = 0, a = .5, o; for (o = 0; o < 5; o++) { s += a * ruido(x, y); x *= 2.03; y *= 2.03; a *= .5; } return s; }
    /* rojo, naranja, amarillo, verde, cian, azul, violeta, magenta */
    var NEB = [[244, 63, 94], [249, 115, 22], [245, 190, 11], [34, 197, 94], [34, 211, 238], [59, 100, 246], [139, 92, 246], [217, 70, 239]].map(function (col, c) {
      var N = 192, k = document.createElement('canvas'); k.width = k.height = N;
      var q = k.getContext('2d'), img = q.createImageData(N, N), x, y;
      for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
        var u = x / N * 4 + c * 7.3, v = y / N * 4 + c * 3.1, w = fbm(u + 1.7 * fbm(u, v), v + 1.7 * fbm(v + 5, u));
        var borde = Math.max(0, 1 - Math.hypot(x / N - .5, y / N - .5) * 2), o4 = (y * N + x) * 4;
        img.data[o4] = col[0]; img.data[o4 + 1] = col[1]; img.data[o4 + 2] = col[2];
        img.data[o4 + 3] = 255 * clamp((w - .33) * 2.6, 0, 1) * Math.pow(borde, .8);
      }
      q.putImageData(img, 0, 0); return k;
    });
    function fondo() {
      var S = Math.max(W, H) * 1.2, ox = (W - S) / 2, oy = (H - S) / 2, cxm = W / 2, cym = H / 2, k, p, x, y, d;
      /* la cámara mueve el fondo muy poco (profundidad), sin alterar la composición */
      var px = -(cam.cx * cam.z) * .02, py = -(cam.cy * cam.z) * .02;
      nn.globalCompositeOperation = 'source-over'; nn.globalAlpha = 1; nn.fillStyle = '#03050a'; nn.fillRect(0, 0, W, H);
      nn.globalCompositeOperation = 'lighter';
      var ar = tf * TAU / 600, ca = Math.cos(ar), sa = Math.sin(ar);
      for (k = 0; k < NEB.length; k++) {
        var ang = k * TAU / NEB.length + tf * .012, dist = S * (.22 + .07 * Math.sin(tf * .07 + k * 2));
        d = S * (.72 + .06 * Math.sin(tf * .11 + k));
        nn.save(); nn.translate(cxm + Math.cos(ang) * dist * .8 + px * .5, cym + Math.sin(ang) * dist + py * .5);
        nn.rotate(tf * (k % 2 ? .022 : -.018) + k);
        nn.globalAlpha = .3 + .08 * Math.sin(tf * .17 + k * 1.7);
        nn.drawImage(NEB[k], -d / 2, -d / 2, d, d); nn.restore();
      }
      bg.globalCompositeOperation = 'source-over'; bg.globalAlpha = 1; bg.drawImage(ncv, 0, 0, W, H);
      bg.globalCompositeOperation = 'lighter';
      for (k = 0; k < polvo.length; k++) {
        p = polvo[k];
        x = mod(p.u * S - tf * p.vel * S * DX * .6 + Math.sin(tf * p.w + p.p) * S * .01, S) + ox + px;
        y = mod(p.v * S - tf * p.vel * S * DY * .6 + Math.cos(tf * p.w + p.p) * S * .01, S) + oy + py;
        d = p.r * 2; bg.globalAlpha = p.a * (.7 + .3 * Math.sin(tf * p.w * 1.3 + p.p));
        bg.drawImage(SPN[p.c], x - d / 2, y - d / 2, d, d);
      }
      for (k = 0; k < estrellas.length; k++) {
        p = estrellas[k];
        x = mod(p.u * S + tf * p.vel * S * DX, S) + ox + px * p.a; y = mod(p.v * S + tf * p.vel * S * DY, S) + oy + py * p.a;
        d = p.s * 3; bg.globalAlpha = p.a * (.6 + .4 * Math.sin(tf * p.w + p.p));
        bg.drawImage(SPS, x - d / 2, y - d / 2, d, d);
      }
      /* viaje por el espacio: las estrellas nacen al fondo y pasan junto a la cámara, sin fin */
      var M = Math.max(W, H) * .5;
      bg.strokeStyle = '#cfe0ff';
      for (k = 0; k < viaje.length; k++) {
        p = viaje[k];
        var z = mod(p.z - tf * .025, 1) + .08, z2 = z + .004, lx = p.x * M * .3, ly = p.y * M * .3;
        bg.globalAlpha = Math.min(1, (1.08 - z) * 1.3); bg.lineWidth = .4 + (1.08 - z) * 1.6; bg.lineCap = 'round';
        bg.beginPath(); bg.moveTo(cxm + lx / z2, cym + ly / z2); bg.lineTo(cxm + lx / z, cym + ly / z); bg.stroke();
      }
      bg.globalAlpha = 1; bg.globalCompositeOperation = 'source-over';
    }

    /* ══ RED (capa estática: se redibuja solo cuando cambia la cámara, la selección o el tamaño) ══ */
    function dibujar() {
      var i, n, p, cz = cam.z, a;
      g.clearRect(0, 0, W, H);
      var o = proy(0, 0), rr = DOME * cz;
      /* esfera de cristal (translúcida: deja ver el fondo); las nebulosas por rama van encima */
      ll.clearRect(0, 0, W, H);
      imgRecorte(ll, ESF, o.x, o.y, rr * 1.005, 1);
      /* nebulosas por rama */
      ll.globalCompositeOperation = 'lighter';
      imgRecorte(ll, glow('40,160,200'), o.x, o.y, 330 * cz, .2);
      temaN.forEach(function (t, k) { var q = mz > .5 ? proy(t.x, t.y) : proy(Math.cos(t.ang) * 340, Math.sin(t.ang) * 340); imgRecorte(ll, glow(t.c), q.x, q.y, 270 * cz, neb[k].a); });
      ll.globalCompositeOperation = 'source-over';
      g.lineWidth = Math.max(1, rr * .006); g.strokeStyle = 'rgba(235,245,240,.2)'; g.beginPath(); g.arc(o.x, o.y, rr, 0, TAU); g.stroke();

      for (i = 0; i < nodes.length; i++) { n = nodes[i]; p = proy(n.x, n.y); n.sx = p.x; n.sy = p.y; n.sr = 0; }

      /* ramas (aristas): las tenues se agrupan por transparencia y se trazan de una vez */
      g.lineCap = 'round';
      var cub = [[], [], [], []], res = [];
      for (i = 1; i < nodes.length; i++) {
        n = nodes[i]; a = nodes[n.p]; var ea = Math.min(n.al * n.pr, a.al * a.pr); if (ea < .04) continue;
        if (Math.max(n.sx, a.sx) < -20 || Math.min(n.sx, a.sx) > W + 20 || Math.max(n.sy, a.sy) < -20 || Math.min(n.sy, a.sy) > H + 20) continue;
        if (n.inpath || a === sel || (n.sub && !tour)) res.push(n);
        else cub[clamp(Math.round(ea * 4) - 1, 0, 3)].push(n);
      }
      if (mz > .05) {
        g.lineWidth = .6;
        temaN.forEach(function (T) {
          g.strokeStyle = 'rgba(' + T.c + ',' + .3 * mz + ')'; g.beginPath();
          malla.forEach(function (e) { if (e[0].t === T.t) { g.moveTo(e[0].sx, e[0].sy); g.lineTo(e[1].sx, e[1].sy); } });
          g.stroke();
        });
      }
      g.lineWidth = .8;
      g.globalCompositeOperation = 'lighter';
      cub.forEach(function (lst, b) {
        temaN.forEach(function (T) {
          var haz = lst.filter(function (m) { return m.t === T.t; }); if (!haz.length) return;
          g.beginPath();
          haz.forEach(function (m) {
            fibra(nodes[m.p], m);
            if (!m.ch.length && mz > .05) { /* pestaña que escapa hacia fuera */
              var ex = (m.sx - raiz.sx) * .2 * mz, ey = (m.sy - raiz.sy) * .2 * mz, w = Math.sin(m.i + tf * .8) * .6;
              g.moveTo(m.sx, m.sy); g.quadraticCurveTo(m.sx + ex * .5 - ey * w, m.sy + ey * .5 + ex * w, m.sx + ex, m.sy + ey);
            }
          });
          g.strokeStyle = 'rgba(' + T.c + ',' + .14 * (b + 1) / 4 + ')'; g.lineWidth = 3.2; g.stroke(); /* halo */
          g.strokeStyle = 'rgba(' + T.c + ',' + .8 * (b + 1) / 4 + ')'; g.lineWidth = .9; g.stroke();
        });
      });
      g.globalCompositeOperation = 'source-over';
      g.lineWidth = clamp(1.4 * Math.pow(cz, .4), 1.4, 3.4);
      res.forEach(function (m) { var pa = nodes[m.p]; g.strokeStyle = 'rgba(' + m.c + ',.95)'; g.beginPath(); fibra(pa, m); g.stroke(); });

      /* troncos centro→tema, siempre visibles, con un impulso que los recorre */
      temaN.forEach(function (T, k) {
        var q = (tf * .35 + k * .137) % 1;
        g.beginPath(); g.moveTo(raiz.sx, raiz.sy); g.lineTo(T.sx, T.sy);
        g.lineWidth = clamp(14 * cz, 4, 14); g.strokeStyle = 'rgba(' + T.c + ',' + .25 * T.al + ')'; g.stroke();
        g.lineWidth = clamp(4 * cz, 1.5, 4); g.strokeStyle = 'rgba(' + T.c + ',' + T.al + ')'; g.stroke();
        brillo(raiz.sx + (T.sx - raiz.sx) * q, raiz.sy + (T.sy - raiz.sy) * q, clamp(22 * cz, 6, 20), '255,255,255', .8 * T.al);
      });

      /* nodos: tenues primero */
      var base = [0, 9, 5.8, 4.2, 3.2], maxr = [0, 24, 17, 13, 10], zr = Math.max(1, cz / zAjuste()), sz = Math.pow(zr, .5);
      nodes.forEach(function (q) { var sb = q.ch, m = 1e9, j; for (j = 1; j < sb.length; j++) m = Math.min(m, Math.hypot(sb[j].sx - sb[j - 1].sx, sb[j].sy - sb[j - 1].sy)); q.gmin = m; });
      g.globalCompositeOperation = 'source-over';
      var orden = nodes.slice(1).sort(function (u, v) { return u.z - v.z; });
      [0, 1].forEach(function (pass) {
        for (var j = 0; j < orden.length; j++) {
          n = orden[j]; if ((n.al >= .5) !== !!pass || n.al < .03) continue;
          var r = clamp(base[n.d] * sz, 2, maxr[n.d]);
          if (n.d >= 1) r = Math.max(2, Math.min(r, nodes[n.p].gmin * .4));
          r *= n.f; n.sr = r; var av = n.al * n.pr;
          if (n.sx < -40 || n.sx > W + 40 || n.sy < -40 || n.sy > H + 40) continue;
          g.globalCompositeOperation = 'lighter'; brillo(n.sx, n.sy, r * 3.8, n.c, .55 * av); g.globalCompositeOperation = 'source-over';
          g.fillStyle = 'rgba(' + n.c + ',' + av + ')'; g.beginPath(); g.arc(n.sx, n.sy, r, 0, TAU); g.fill();
          if (n.d <= 2 || n.inpath || n.kid) { g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,' + .55 * av + ')'; g.stroke(); }
          if (n === sel || n === hover) { g.lineWidth = 1.8; g.strokeStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(n.sx, n.sy, r + 5, 0, TAU); g.stroke(); }
        }
      });
      /* nodo central */
      var rc = clamp(46 * cz, 13, 70); raiz.sr = rc;
      brillo(raiz.sx, raiz.sy, rc * 4.2, '120,230,230', .5);
      g.lineWidth = Math.max(2, rc * .13); g.strokeStyle = 'rgba(120,235,225,.75)'; g.beginPath(); g.arc(raiz.sx, raiz.sy, rc * 1.22, 0, TAU); g.stroke();
      g.fillStyle = '#f6fbff'; g.beginPath(); g.arc(raiz.sx, raiz.sy, rc, 0, TAU); g.fill();

      /* etiquetas (el tamaño de letra crece con el zoom; mismo tamaño mínimo en todos los dispositivos) */
      cajas = [];
      var zb = sel ? (zFoco || zAjuste()) : zAjuste(), zrel = cz / zb, fk = clamp(Math.pow(zrel, .4), 1, 1.9);
      var fsMin = 12;
      if (cz < zAjuste() * 1.6 && !sel) {
        if (labels) {
          g.font = '600 ' + (fsMin + 2) + 'px "Chakra Petch", system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
          temaN.forEach(function (t) { g.lineWidth = 3; g.strokeStyle = 'rgba(3,5,10,.9)'; g.strokeText(pad(t.t), t.sx, t.sy - t.sr - 9); g.fillStyle = '#f1f5f9'; g.fillText(pad(t.t), t.sx, t.sy - t.sr - 9); });
        }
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
    }

    function aMundo(x, y) {
      var u = (x - vp.ax) / cam.z, v = (y - vp.ay) / cam.z, c = Math.cos(cam.rot), s = Math.sin(cam.rot);
      return { x: cam.cx + u * c + v * s, y: cam.cy - u * s + v * c };
    }
    /* zoom anclado: el punto del mapa bajo el cursor/dedos se queda ahí mientras se acerca o aleja */
    function zoomEn(px, py, z2, ya) {
      z2 = clamp(z2, zAjuste() * .8, 40);
      var S = ya ? cam : tgt, c = Math.cos(S.rot), s = Math.sin(S.rot);
      var u = (px - vp.ax) / S.z, v = (py - vp.ay) / S.z, wx = S.cx + u * c + v * s, wy = S.cy - u * s + v * c;
      var u2 = (px - vp.ax) / z2, v2 = (py - vp.ay) / z2;
      S.cx = wx - (u2 * c + v2 * s); S.cy = wy - (-u2 * s + v2 * c); S.z = z2;
      if (ya) { tgt.cx = cam.cx; tgt.cy = cam.cy; tgt.z = cam.z; tgt.rot = cam.rot; }
    }

    /* ── bucle: el fondo avanza cada frame con el tiempo real; la red solo si algo cambió ── */
    function cuadro(ts) {
      if (!document.body.contains(cv)) return;
      var dt = Math.min(.1, (ts - last) / 1000 || .016); last = ts;
      tf += dt * (reduce ? .3 : 1);
      var k = 1 - Math.exp(-dt * 6), df = tgt.rot - cam.rot; df = Math.atan2(Math.sin(df), Math.cos(df));
      cam.rot += df * k; cam.cx += (tgt.cx - cam.cx) * k; cam.cy += (tgt.cy - cam.cy) * k; cam.z *= Math.pow(tgt.z / cam.z, k);
      if (Math.abs(df) < 2e-4 && Math.hypot(tgt.cx - cam.cx, tgt.cy - cam.cy) * cam.z < .05 && Math.abs(Math.log(tgt.z / cam.z)) < 4e-4) {
        cam.rot = tgt.rot; cam.cx = tgt.cx; cam.cy = tgt.cy; cam.z = tgt.z;
      }
      var ka = 1 - Math.exp(-dt * 7), i, n, d;
      var meta = sel || tour ? 0 : 1;
      if (mz !== meta) { mz += (meta - mz) * (1 - Math.exp(-dt * 5)); if (Math.abs(meta - mz) < .002) mz = meta; colocar(); sucio = true; }
      if (meta && !pulsado && !hover) { giro += dt * (reduce ? .025 : .09); colocar(); sucio = true; }
      for (i = 0; i < nodes.length; i++) {
        n = nodes[i]; d = n.tal - n.al;
        if (d) { if (Math.abs(d) < .004) n.al = n.tal; else n.al += d * ka; sucio = true; }
      }
      neb.forEach(function (o) { var e = o.t - o.a; if (e) { if (Math.abs(e) < .002) o.a = o.t; else o.a += e * ka * .6; sucio = true; } });
      if (cam.cx !== pcx || cam.cy !== pcy || cam.z !== pz || cam.rot !== prot) { pcx = cam.cx; pcy = cam.cy; pz = cam.z; prot = cam.rot; sucio = true; }
      if (sucio) { sucio = false; dibujar(); }
      fondo();
      requestAnimationFrame(cuadro);
    }

    /* ── interacción ── */
    function buscar(ev) {
      var r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, best = null, bd = 1e9;
      var extra = ev.pointerType === 'touch' ? 8 : 0; /* el dedo es menos preciso que el cursor */
      nodes.forEach(function (n) {
        if (n.al < .12 && n !== raiz) return;
        var d = Math.hypot(n.sx - x, n.sy - y), lim = Math.max((n.sr || 3) + 9, n.d <= 1 ? 20 : 13) + extra;
        if (d < lim && d / lim < bd) { bd = d / lim; best = n; }
      });
      return best;
    }
    var ptr = {}, np = 0, moved = 0, pd = 0, pa = 0;
    cv.addEventListener('pointerdown', function (e) {
      pulsado = true; ptr[e.pointerId] = { x: e.clientX, y: e.clientY }; np = Object.keys(ptr).length; moved = 0;
      ptr[e.pointerId].gira = e.button === 2 || e.shiftKey;
      if (np === 2) { var v = Object.keys(ptr).map(function (k2) { return ptr[k2]; }); pd = Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y); pa = Math.atan2(v[1].y - v[0].y, v[1].x - v[0].x); }
      try { cv.setPointerCapture(e.pointerId); } catch (x) {}
    });
    cv.addEventListener('pointermove', function (e) {
      var q = ptr[e.pointerId];
      if (!q) { /* solo ratón: resaltar el nodo bajo el cursor (sin mover nada) */
        var h2 = buscar(e); cv.style.cursor = h2 ? 'pointer' : 'grab';
        if (h2 !== hover) { hover = h2; sucio = true; }
        return;
      }
      var dx = e.clientX - q.x, dy = e.clientY - q.y; q.x = e.clientX; q.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      if (np >= 2) {
        var v = Object.keys(ptr).map(function (k2) { return ptr[k2]; }), d = Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y), rc = cv.getBoundingClientRect();
        if (pd) zoomEn((v[0].x + v[1].x) / 2 - rc.left, (v[0].y + v[1].y) / 2 - rc.top, cam.z * d / pd, true);
        pd = d;
        var an = Math.atan2(v[1].y - v[0].y, v[1].x - v[0].x), da = Math.atan2(Math.sin(an - pa), Math.cos(an - pa));
        cam.rot += da; tgt.rot = cam.rot; tgt.cx = cam.cx; tgt.cy = cam.cy; pa = an; parar(); return;
      }
      if (q.gira) { cam.rot += dx * .008; tgt.rot = cam.rot; tgt.cx = cam.cx; tgt.cy = cam.cy; tgt.z = cam.z; parar(); return; }
      if (moved > 6) {
        var c = Math.cos(cam.rot), s = Math.sin(cam.rot), wx = (dx * c + dy * s) / cam.z, wy = (-dx * s + dy * c) / cam.z;
        cam.cx -= wx; cam.cy -= wy; tgt.cx = cam.cx; tgt.cy = cam.cy; tgt.rot = cam.rot; tgt.z = cam.z; parar(); cv.style.cursor = 'grabbing';
      }
    });
    function soltar(e) {
      var antes = np; delete ptr[e.pointerId]; np = Object.keys(ptr).length; pulsado = np > 0; cv.style.cursor = hover ? 'pointer' : 'grab';
      if (antes === 1 && moved < 8 && !e.shiftKey && e.button !== 2) { var n = buscar(e); parar(); if (n) seleccionar(n); else if (sel) reiniciar(); }
    }
    cv.addEventListener('pointerup', soltar); cv.addEventListener('pointercancel', function (e) { delete ptr[e.pointerId]; np = Object.keys(ptr).length; pulsado = np > 0; });
    cv.addEventListener('pointerleave', function () { if (hover) { hover = null; sucio = true; } });
    cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    cv.addEventListener('wheel', function (e) {
      e.preventDefault();
      /* se normaliza la rueda: ratón (líneas o píxeles), trackpad y pellizco con Ctrl dan el mismo ritmo en todos los navegadores */
      var dy = (e.deltaY || e.deltaX) * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? H : 1);
      dy = clamp(dy, -120, 120);
      if (e.shiftKey) { tgt.rot = cam.rot + dy * .003; tgt.cx = cam.cx; tgt.cy = cam.cy; tgt.z = cam.z; return; }
      var rc = cv.getBoundingClientRect();
      zoomEn(e.clientX - rc.left, e.clientY - rc.top, tgt.z * Math.exp(-dy * (e.ctrlKey ? .01 : .0015)), false);
    }, { passive: false });
    btnRamas.addEventListener('click', function () { var ab = panel.hidden; panel.hidden = !ab; btnRamas.setAttribute('aria-expanded', ab ? 'true' : 'false'); });
    lista.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; parar(); seleccionar(temaN[+b.getAttribute('data-k')]);
      panel.hidden = true; btnRamas.setAttribute('aria-expanded', 'false');
    });
    var rotBox = document.createElement('div'); rotBox.className = 'cosmos__rot';
    [['⟲', 'Girar a la izquierda', -1], ['⟳', 'Girar a la derecha', 1], ['⇥', 'Alternar: rama en horizontal o vertical', 0]].forEach(function (d) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = d[0]; b.title = b.ariaLabel = d[1];
      b.addEventListener('click', function () {
        parar();
        if (d[2]) { tgt.rot = cam.rot + d[2] * Math.PI / 8; tgt.cx = cam.cx; tgt.cy = cam.cy; tgt.z = cam.z; }
        else if (sel) { vertical = !vertical; enfocar(sel); } else { tgt.rot = 0; }
      });
      rotBox.appendChild(b);
    });
    root.appendChild(rotBox);
    bIni.addEventListener('click', function () { parar(); reiniciar(); });
    bRec.addEventListener('click', recorrido);
    bEti.addEventListener('click', function () { labels = !labels; bEti.setAttribute('aria-pressed', labels ? 'true' : 'false'); sucio = true; });
    window.addEventListener('resize', function () {
      if (!document.body.contains(cv)) return;
      var ow = W, oh = H; medir();
      /* en móvil la barra del navegador cambia la altura al hacer scroll: no se reinicia la vista por eso */
      if (Math.abs(W - ow) > 1 || Math.abs(H - oh) > 140) enfocar(sel);
    });
    if (document.fonts) { var refrescar = function () { cacheT = {}; sucio = true; }; if (document.fonts.ready) document.fonts.ready.then(refrescar); if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', refrescar); }

    colocar(); medir(); marcar(); enfocar(null); cam.z = tgt.z; cam.rot = 0;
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
