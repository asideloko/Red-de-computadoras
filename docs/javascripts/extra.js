(function () {
  var KEY = 'networking:visitados';
  function leer() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function guardar(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }

  function registrar() {
    var m = location.pathname.match(/tema-(\d{2})\/?(?:index\.html)?$/);
    if (!m) return;
    var n = parseInt(m[1], 10), a = leer();
    if (a.indexOf(n) < 0) { a.push(n); guardar(a); }
  }

  function pintar() {
    var ruta = document.querySelector('.ruta');
    if (!ruta) return;
    var vistos = leer(), siguiente = 0;
    ruta.querySelectorAll('.tema').forEach(function (li) {
      var n = parseInt(li.getAttribute('data-tema'), 10);
      var hecho = vistos.indexOf(n) >= 0;
      li.classList.toggle('hecho', hecho);
      li.classList.remove('siguiente');
      if (!hecho && !siguiente) siguiente = n;
    });
    var btn = ruta.querySelector('[data-continuar]');
    var prog = ruta.querySelector('[data-progreso]');
    var hechos = vistos.filter(function (n) { return n >= 1 && n <= 15; }).length;
    if (hechos > 0) {
      prog.hidden = false;
      prog.querySelector('[data-hechos]').textContent = hechos;
      if (siguiente) {
        var li = ruta.querySelector('.tema[data-tema="' + siguiente + '"]');
        li.classList.add('siguiente');
        btn.textContent = 'Continuar · Tema ' + siguiente;
        btn.setAttribute('href', li.querySelector('.tema__titulo').getAttribute('href'));
      } else {
        btn.textContent = 'Repasar desde el inicio';
      }
    } else {
      prog.hidden = true;
      btn.textContent = 'Comenzar';
      btn.setAttribute('href', 'tema-01/');
    }
  }

  function alternar(li, abrir) {
    var b = li.querySelector('.tema__rama'), p = li.querySelector('.ramas');
    if (abrir === undefined) abrir = p.hidden;
    p.hidden = !abrir;
    b.setAttribute('aria-expanded', abrir ? 'true' : 'false');
  }

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    var rama = t.closest && t.closest('.tema__rama');
    if (rama) { alternar(rama.closest('.tema')); return; }
    var exp = t.closest && t.closest('[data-expandir]');
    if (exp) {
      var abrir = exp.getAttribute('aria-pressed') !== 'true';
      document.querySelectorAll('.ruta .tema').forEach(function (li) { alternar(li, abrir); });
      exp.setAttribute('aria-pressed', abrir ? 'true' : 'false');
      exp.textContent = abrir ? 'Contraer ramas' : 'Expandir ramas';
      return;
    }
    if (t.closest && t.closest('[data-reiniciar]')) { guardar([]); pintar(); }
  });

  function iniciar() { registrar(); pintar(); }
  if (window.document$ && window.document$.subscribe) { window.document$.subscribe(iniciar); }
  else if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', iniciar); }
  else { iniciar(); }
})();
