(function () {
  'use strict';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Red de nodos animada en el hero ---------- */
  var canvas = document.getElementById('red');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var nodes = [], w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      var r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(90, (w * h) / 14000));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 });
      }
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      var max = 140;
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < max) {
            ctx.strokeStyle = 'rgba(34, 211, 238, ' + (0.18 * (1 - dist / max)).toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        ctx.fillStyle = 'rgba(96, 165, 250, 0.7)';
        ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduceMotion) requestAnimationFrame(frame);
    }

    resize();
    frame();
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(resize, 150); });
  }

  /* ---------- Consola que se escribe sola ---------- */
  var out = document.getElementById('term-out');
  if (out && !reduceMotion) {
    var lines = [
      [['dim', '$ '], ['', 'git push origin main']],
      [['dim', '→ '], ['', 'pruebas automáticas ........ '], ['ok', '48/48 ok']],
      [['dim', '→ '], ['', 'compilando frontend ........ '], ['ok', 'listo']],
      [['dim', '→ '], ['', 'migraciones de base de datos '], ['ok', 'aplicadas']],
      [['dim', '$ '], ['', 'dmc deploy '], ['key', '--entorno'], ['', ' produccion']],
      [['ok', '✔ '], ['', 'versión 1.4.0 publicada']],
      [['ok', '✔ '], ['', 'copia de seguridad creada']],
      [['dim', '# el cliente ya puede usar la nueva versión']]
    ];
    var cls = { dim: 't-dim', ok: 't-ok', key: 't-key' };
    out.textContent = '';
    var cursor = document.createElement('span');
    cursor.className = 'cursor';

    var li = 0, si = 0, ci = 0, current = null;
    function type() {
      if (li >= lines.length) {
        var p = document.createElement('span'); p.className = 't-dim'; p.textContent = '$ ';
        out.appendChild(p); out.appendChild(cursor);
        setTimeout(function () { out.textContent = ''; li = 0; si = 0; ci = 0; current = null; type(); }, 6000);
        return;
      }
      var seg = lines[li][si];
      if (!current) {
        current = document.createElement('span');
        if (cls[seg[0]]) current.className = cls[seg[0]];
        out.appendChild(current);
      }
      out.appendChild(cursor);
      current.textContent += seg[1].charAt(ci++);
      var isCommand = lines[li][0][1] === '$ ';
      if (ci >= seg[1].length) {
        ci = 0; si++; current = null;
        if (si >= lines[li].length) {
          out.insertBefore(document.createTextNode('\n'), cursor);
          si = 0; li++;
          return setTimeout(type, isCommand ? 450 : 260);
        }
      }
      setTimeout(type, isCommand ? 45 : 12);
    }
    setTimeout(type, 600);
  }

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
      msg.textContent = '> mensaje listo en WhatsApp. Revísalo y envíalo desde allí.';
    });
  }
})();
