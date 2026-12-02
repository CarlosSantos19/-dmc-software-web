/* Asistente virtual de NEXXIA ORIGIN
   - Sin CHAT_ENDPOINT: modo guiado (preguntas frecuentes con botones).
   - Con CHAT_ENDPOINT (servidor en chatbot-worker/): responde con IA. */
(function () {
  'use strict';

  // Pegue aquí la dirección del servidor, terminada en /chat (ver chatbot-worker/README.md)
  var CHAT_ENDPOINT = '';

  var WA = 'https://wa.me/573213715675';
  var AI = CHAT_ENDPOINT !== '';

  var FAQ = [
    { q: '¿Qué servicios ofrecen?', l: 'Servicios', a: 'Desarrollamos software a la medida (inventarios, ventas, CRM), aplicaciones web y móviles, integraciones con facturación electrónica, pagos y WhatsApp, asistentes con IA, soporte y nube. Escribe cuál te interesa y te cuento más.' },
    { q: '¿Cuánto cuesta un proyecto?', l: 'Precios', a: 'Depende del alcance. Después de una reunión corta y gratuita te enviamos una propuesta por escrito con precio, tiempos y entregables, sin compromiso.' },
    { q: '¿Cuánto se demoran?', l: 'Tiempos', a: 'Trabajamos por etapas y entregamos versiones funcionales cada dos semanas. El tiempo total queda definido en la propuesta según lo que necesites.' },
    { q: '¿Cómo trabajan?', l: 'Cómo trabajamos', a: '1) Diagnóstico, 2) Propuesta por escrito, 3) Diseño aprobado por ti, 4) Desarrollo con entregas cada dos semanas, 5) Puesta en marcha, capacitación y soporte. Al final el código es tuyo.' },
    { q: 'Quiero hablar con alguien', l: 'Hablar con alguien', a: 'Con gusto. Escríbenos por WhatsApp al 321 371 5675 y te atiende directamente nuestro equipo.', wa: true }
  ];

  // Modo guiado: temas que el asistente reconoce en lo que escribe el visitante
  // (palabras sin tildes y en minúscula). El primero que coincide responde.
  var TOPICS = [
    { k: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches', 'saludos'], only: true,
      a: '¡Hola! Cuéntame qué necesitas para tu empresa: un sistema, una app, una página web… o pregúntame por precios y tiempos.' },
    { k: ['gracias', 'muy amable', 'perfecto', 'listo', 'genial'], only: true,
      a: '¡Con gusto! Si quieres avanzar, escríbenos por WhatsApp y te preparamos una propuesta sin costo.', wa: true },
    { k: ['precio', 'costo', 'cuesta', 'cuanto vale', 'valor', 'cotiza', 'presupuesto', 'tarifa', 'cobran'],
      a: 'El precio depende del alcance. Hacemos una reunión corta y gratuita y luego te enviamos una propuesta por escrito con precio, tiempos y entregables, sin compromiso.', wa: true },
    { k: ['demora', 'tiempo', 'cuanto tarda', 'cuando', 'plazo', 'rapido', 'semanas', 'meses'],
      a: 'Trabajamos por etapas y te mostramos versiones funcionales cada dos semanas. El tiempo total depende de lo que necesites y queda definido en la propuesta.' },
    { k: ['inventario', 'bodega', 'stock', 'existencias', 'kardex'],
      a: 'Sí, hacemos sistemas de inventario a la medida: entradas y salidas, alertas de stock mínimo, varias bodegas, reportes en Excel y conexión con ventas y facturación electrónica.', wa: true },
    { k: ['factura', 'facturacion', 'dian', 'nomina electronica'],
      a: 'Integramos tu sistema con la facturación electrónica de la DIAN para que las facturas salgan automáticamente desde tus ventas o pedidos.', wa: true },
    { k: ['app', 'aplicacion', 'movil', 'celular', 'android', 'iphone', 'ios', 'play store'],
      a: 'Desarrollamos aplicaciones móviles para Android e iOS: pedidos, domicilios, reservas, apps para vendedores o técnicos, conectadas a tu sistema y publicadas en las tiendas.', wa: true },
    { k: ['pagina', 'web', 'sitio', 'tienda', 'ecommerce', 'e-commerce', 'landing', 'vender en linea', 'online'],
      a: 'Hacemos páginas corporativas, tiendas en línea con pagos (PSE, tarjetas) y portales para clientes, rápidos, seguros y fáciles de administrar.', wa: true },
    { k: [' ia', 'inteligencia artificial', 'chatbot', 'bot', 'asistente', 'automatiz', 'gpt', 'gemini'],
      a: 'Creamos asistentes con inteligencia artificial que atienden a tus clientes 24/7, automatizan tareas repetitivas y te ayudan a analizar tus datos. ¡Como este asistente!', wa: true },
    { k: ['crm', 'clientes', 'ventas', 'cartera', 'citas', 'agenda', 'reservas', 'erp', 'sistema', 'software', 'medida', 'excel'],
      a: 'Hacemos software a la medida para tu forma de trabajar: ventas, clientes (CRM), cartera, citas o reservas y reportes. Si hoy lo llevas en Excel, lo pasamos a un sistema propio.', wa: true },
    { k: ['pago', 'pse', 'pasarela', 'whatsapp', 'integra', 'api', 'conectar'],
      a: 'Conectamos tus herramientas: pasarelas de pago como PSE, WhatsApp, correo, facturación electrónica y otros sistemas mediante APIs, para no digitar dos veces.', wa: true },
    { k: ['soporte', 'mantenimiento', 'falla', 'error', 'actualiza', 'backup', 'copia de seguridad', 'hosting', 'servidor', 'dominio', 'nube', ' red ', ' redes '],
      a: 'Damos soporte y mantenimiento con planes mensuales: corrección de errores, actualizaciones, copias de seguridad, monitoreo, hosting, dominios y servidores.', wa: true },
    { k: ['donde', 'ubica', 'direccion', 'oficina', 'bogota', 'visitar'],
      a: 'Estamos en Bogotá: Calle 6C No. 82A - 91, Kennedy. También trabajamos de forma remota con empresas de todo el país.' },
    { k: ['contacto', 'telefono', 'llamar', 'numero', 'correo', 'email', 'hablar', 'asesor', 'persona', 'humano'],
      a: 'Escríbenos por WhatsApp o llámanos al 321 371 5675, o al correo DMC@gmail.com. Te atiende directamente nuestro equipo.', wa: true },
    { k: ['proceso', 'como trabajan', 'metodologia', 'pasos', 'etapas'],
      a: '1) Diagnóstico, 2) Propuesta por escrito, 3) Diseño aprobado por ti, 4) Desarrollo con entregas cada dos semanas, 5) Puesta en marcha, capacitación y soporte. Al final el código es tuyo.' },
    { k: ['servicio', 'que hacen', 'ofrecen', 'que venden'],
      a: 'Desarrollamos software a la medida (inventarios, ventas, CRM), aplicaciones web y móviles, integraciones con facturación electrónica, pagos y WhatsApp, asistentes con IA, soporte y nube. Escribe cuál te interesa.' }
  ];

  function normalize(s) {
    return ' ' + s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[¿?¡!.,;:]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  }

  function guidedAnswer(text) {
    var t = normalize(text);
    var words = t.trim().split(' ').length;
    for (var i = 0; i < TOPICS.length; i++) {
      var topic = TOPICS[i];
      if (topic.only && words > 4) continue; // saludos/gracias solo si el mensaje es corto
      for (var j = 0; j < topic.k.length; j++) {
        if (t.indexOf(topic.k[j]) !== -1) return { a: topic.a, wa: topic.wa ? true : false };
      }
    }
    return {
      a: 'Esa pregunta la responde mejor nuestro equipo. Te dejo el mensaje listo para enviarlo por WhatsApp.',
      wa: WA + '?text=' + encodeURIComponent('Hola NEXXIA ORIGIN, ' + text)
    };
  }

  var history = [];
  var busy = false;

  /* ---------- Interfaz ---------- */
  var root = document.createElement('div');
  root.className = 'chat';
  root.innerHTML =
    '<button class="chat-launch" type="button" aria-expanded="false" aria-controls="chat-panel" aria-label="Abrir el asistente virtual">' +
      '<svg class="i" viewBox="0 0 24 24"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>' +
      '<span class="chat-launch-x" aria-hidden="true">×</span>' +
    '</button>' +
    '<section class="chat-panel" id="chat-panel" role="dialog" aria-label="Asistente virtual de NEXXIA ORIGIN" hidden>' +
      '<header class="chat-head">' +
        '<span class="chat-avatar" aria-hidden="true">IA</span>' +
        '<div><b>Asistente NEXXIA</b><small><span class="chat-dot"></span>' + (AI ? 'En línea · responde con IA' : 'En línea') + '</small></div>' +
        '<a class="chat-wa" href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '</header>' +
      '<div class="chat-log" role="log" aria-live="polite"></div>' +
      '<div class="chat-chips"></div>' +
      '<form class="chat-form"><label class="sr-only" for="chat-input">Escribe tu mensaje</label>' +
        '<input id="chat-input" autocomplete="off" maxlength="1500" placeholder="Escribe tu pregunta…">' +
        '<button type="submit" aria-label="Enviar"><svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></button></form>' +
      '<p class="chat-legal">' + (AI ? 'Respuestas generadas con IA; pueden contener errores. ' : '') +
        'No compartas datos sensibles. Tratamos tus datos según la Ley 1581 de 2012.</p>' +
    '</section>';
  document.body.appendChild(root);

  var launch = root.querySelector('.chat-launch');
  var panel = root.querySelector('.chat-panel');
  var log = root.querySelector('.chat-log');
  var chips = root.querySelector('.chat-chips');
  var form = root.querySelector('.chat-form');
  var input = root.querySelector('#chat-input');

  function scrollDown() { log.scrollTop = log.scrollHeight; }

  function addMsg(text, who, withWa) {
    var el = document.createElement('div');
    el.className = 'msg ' + (who === 'user' ? 'msg-user' : 'msg-bot');
    if (who === 'user') {
      el.textContent = text;
    } else {
      // Texto seguro: se escapa todo y solo se permite **negrita**
      var safe = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      el.innerHTML = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/^\s*[*-]\s+/gm, '• ');
    }
    if (withWa) {
      var a = document.createElement('a');
      a.href = typeof withWa === 'string' ? withWa : WA; a.target = '_blank'; a.rel = 'noopener';
      a.className = 'msg-wa'; a.textContent = 'Abrir WhatsApp';
      el.appendChild(document.createElement('br'));
      el.appendChild(a);
    }
    log.appendChild(el);
    scrollDown();
    return el;
  }

  function typing() {
    var el = document.createElement('div');
    el.className = 'msg msg-bot msg-typing';
    el.setAttribute('aria-label', 'Escribiendo');
    el.innerHTML = '<i></i><i></i><i></i>';
    log.appendChild(el);
    scrollDown();
    return el;
  }

  function renderChips() {
    chips.innerHTML = '';
    FAQ.forEach(function (f) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip-q'; b.textContent = f.l || f.q;
      b.addEventListener('click', function () { ask(f.q, f); });
      chips.appendChild(b);
    });
  }

  /* ---------- Conversación ---------- */
  function ask(text, faq) {
    if (busy) return;
    addMsg(text, 'user');

    if (!AI || (faq && faq.wa)) {
      var ans = faq ? { a: faq.a, wa: !!faq.wa } : guidedAnswer(text);
      var t = typing();
      busy = true;
      setTimeout(function () { t.remove(); addMsg(ans.a, 'bot', ans.wa); busy = false; if (input) input.focus(); }, 600);
      return;
    }
    sendToAI(text, faq);
  }

  function sendToAI(text, faq) {
    busy = true;
    history.push({ role: 'user', content: text });
    var t = typing();
    fetch(CHAT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history.slice(-20) })
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        t.remove();
        if (!res.ok || !res.d.reply) {
          var e = new Error('respuesta');
          e.userMsg = res.d && res.d.error;
          throw e;
        }
        history.push({ role: 'assistant', content: res.d.reply });
        addMsg(res.d.reply, 'bot', /whatsapp|321 371 5675/i.test(res.d.reply));
      })
      .catch(function (err) {
        t.remove();
        history.pop();
        if (faq) { addMsg(faq.a, 'bot', !!faq.wa); return; }
        if (err && err.userMsg) { addMsg(err.userMsg, 'bot', true); return; }
        // Si la IA no está disponible, responde el modo guiado
        var g = guidedAnswer(text);
        addMsg(g.a, 'bot', g.wa);
      })
      .then(function () { busy = false; if (input) input.focus(); });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = input.value.trim();
      if (!text || busy) return;
      input.value = '';
      ask(text, null);
    });
  }

  /* ---------- Abrir y cerrar ---------- */
  var greeted = false;
  function toggle(open) {
    var isOpen = open !== undefined ? open : panel.hidden;
    panel.hidden = !isOpen;
    root.classList.toggle('is-open', isOpen);
    launch.setAttribute('aria-expanded', String(isOpen));
    launch.setAttribute('aria-label', isOpen ? 'Cerrar el asistente virtual' : 'Abrir el asistente virtual');
    if (isOpen && !greeted) {
      greeted = true;
      addMsg('¡Hola! Soy el asistente de NEXXIA ORIGIN. ' +
        'Escríbeme tu pregunta o elige una opción.', 'bot');
      renderChips();
    }
    if (isOpen && input) setTimeout(function () { input.focus(); }, 50);
  }
  launch.addEventListener('click', function () { toggle(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { toggle(false); launch.focus(); } });
})();
