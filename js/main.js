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
      var t = 'Hola DMC SOFTWARE, soy ' + nombre + (empresa ? ' de ' + empresa : '') +
              '. Me interesa: ' + form.servicio.value + '. ' + texto;
      window.open('https://wa.me/573213715675?text=' + encodeURIComponent(t), '_blank', 'noopener');
      msg.hidden = false;
      msg.textContent = '✓ Mensaje listo en WhatsApp. Revísalo y envíalo.';
    });
  }
})();
