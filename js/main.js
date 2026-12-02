(function () {
  'use strict';

  /* Luz sutil que sigue el cursor en las celdas de servicios */
  document.querySelectorAll('.card').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--x', (e.clientX - r.left) + 'px');
      el.style.setProperty('--y', (e.clientY - r.top) + 'px');
    });
  });

  /* Banner rotativo */
  var slider = document.getElementById('slider');
  if (slider) {
    var slides = slider.querySelectorAll('.slide');
    var dots = slider.querySelectorAll('.dots-nav button');
    var DUR = 6000, current = 0, timer = null;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    slider.style.setProperty('--dur', DUR + 'ms');
    if (reduce) slider.classList.add('no-auto');

    function show(n) {
      current = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
      dots.forEach(function (d, i) {
        d.setAttribute('aria-selected', i === current ? 'true' : 'false');
        var bar = d.querySelector('span'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
      });
    }
    function start() { if (reduce) return; stop(); timer = setInterval(function () { show(current + 1); }, DUR); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    dots.forEach(function (d, i) { d.addEventListener('click', function () { show(i); start(); }); });
    slider.querySelectorAll('.arrow').forEach(function (b) {
      b.addEventListener('click', function () { show(current + Number(b.getAttribute('data-dir'))); start(); });
    });
    slider.addEventListener('mouseenter', function () { slider.classList.add('is-paused'); stop(); });
    slider.addEventListener('mouseleave', function () { slider.classList.remove('is-paused'); show(current); start(); });
    slider.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { show(current + 1); start(); }
      if (e.key === 'ArrowLeft') { show(current - 1); start(); }
    });
    var x0 = null;
    slider.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { show(current + (dx < 0 ? 1 : -1)); start(); }
      x0 = null;
    });
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    start();
  }

  /* Copiar teléfono y correo */
  function selectText(el) {
    var r = document.createRange(); r.selectNodeContents(el);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  document.querySelectorAll('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-copy'), val = b.previousElementSibling;
      var done = function () { b.classList.add('done'); setTimeout(function () { b.classList.remove('done'); }, 1500); };
      try {
        navigator.clipboard.writeText(v).then(done, function () { selectText(val); });
      } catch (e) { selectText(val); }
    });
  });

  /* Formulario: arma el mensaje y abre WhatsApp */
  var form = document.getElementById('cotizar');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = document.getElementById('form-msg');
      var nombre = form.nombre.value.trim(), texto = form.mensaje.value.trim(), empresa = form.empresa.value.trim();
      if (!nombre || !texto) {
        msg.hidden = false;
        msg.textContent = 'Escribe tu nombre y una breve descripción del proyecto.';
        return;
      }
      var t = 'Hola NEXXIA ORIGIN, soy ' + nombre + (empresa ? ' de ' + empresa : '') +
              '. Me interesa: ' + form.servicio.value + '. ' + texto;
      window.open('https://wa.me/573213715675?text=' + encodeURIComponent(t), '_blank', 'noopener');
      msg.hidden = false;
      msg.textContent = '✓ Mensaje listo en WhatsApp. Revísalo y envíalo.';
    });
  }
})();
