(function () {
  'use strict';

  /* ---------- Botones de copiar ---------- */
  function selectText(el) {
    var r = document.createRange(); r.selectNodeContents(el);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  document.querySelectorAll('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-copy');
      var done = function () { b.textContent = 'Copiado'; setTimeout(function () { b.textContent = 'Copiar'; }, 1600); };
      try {
        navigator.clipboard.writeText(v).then(done, function () { selectText(b.previousElementSibling); });
      } catch (e) { selectText(b.previousElementSibling); }
    });
  });

  /* ---------- Formulario: arma el mensaje y abre WhatsApp ---------- */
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
      msg.textContent = '¡Listo! Revisa el mensaje en WhatsApp y envíalo.';
    });
  }
})();
