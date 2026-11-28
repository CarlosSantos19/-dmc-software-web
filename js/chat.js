/* Asistente virtual de DMC SOFTWARE
   - Sin CHAT_ENDPOINT: modo guiado (preguntas frecuentes con botones).
   - Con CHAT_ENDPOINT (servidor en chatbot-worker/): responde con IA. */
(function () {
  'use strict';

  // Pegue aquí la dirección del servidor, terminada en /chat (ver chatbot-worker/README.md)
  var CHAT_ENDPOINT = '';

  var WA = 'https://wa.me/573213715675';
  var AI = CHAT_ENDPOINT !== '';

  var FAQ = [
    { q: '¿Qué servicios ofrecen?', a: 'Desarrollamos software a la medida (inventarios, ventas, CRM), aplicaciones web y móviles, integraciones con facturación electrónica, pagos y WhatsApp, asistentes con IA, soporte y nube. ¿Cuál te interesa?' },
    { q: '¿Cuánto cuesta un proyecto?', a: 'Depende del alcance. Después de una reunión corta y gratuita te enviamos una propuesta por escrito con precio, tiempos y entregables, sin compromiso.' },
    { q: '¿Cuánto se demoran?', a: 'Trabajamos por etapas y entregamos versiones funcionales cada dos semanas. El tiempo total queda definido en la propuesta según lo que necesites.' },
    { q: '¿Cómo trabajan?', a: '1) Diagnóstico, 2) Propuesta por escrito, 3) Diseño aprobado por ti, 4) Desarrollo con entregas cada dos semanas, 5) Puesta en marcha, capacitación y soporte. Al final el código es tuyo.' },
    { q: 'Quiero hablar con alguien', a: 'Con gusto. Escríbenos por WhatsApp al 321 371 5675 y te atiende directamente nuestro equipo.', wa: true }
  ];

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
    '<section class="chat-panel" id="chat-panel" role="dialog" aria-label="Asistente virtual de DMC" hidden>' +
      '<header class="chat-head">' +
        '<span class="chat-avatar" aria-hidden="true">IA</span>' +
        '<div><b>Asistente DMC</b><small><span class="chat-dot"></span>' + (AI ? 'En línea · responde con IA' : 'En línea') + '</small></div>' +
        '<a class="chat-wa" href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '</header>' +
      '<div class="chat-log" role="log" aria-live="polite"></div>' +
      '<div class="chat-chips"></div>' +
      (AI
        ? '<form class="chat-form"><label class="sr-only" for="chat-input">Escribe tu mensaje</label>' +
          '<input id="chat-input" autocomplete="off" maxlength="1500" placeholder="Escribe tu pregunta…">' +
          '<button type="submit" aria-label="Enviar"><svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></button></form>'
        : '') +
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
      a.href = WA; a.target = '_blank'; a.rel = 'noopener';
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
      b.type = 'button'; b.className = 'chip-q'; b.textContent = f.q;
      b.addEventListener('click', function () { ask(f.q, f); });
      chips.appendChild(b);
    });
  }

  /* ---------- Conversación ---------- */
  function ask(text, faq) {
    if (busy) return;
    addMsg(text, 'user');

    if (!AI || (faq && faq.wa)) {
      var t = typing();
      setTimeout(function () { t.remove(); addMsg(faq.a, 'bot', !!faq.wa); }, 500);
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
        addMsg((err && err.userMsg) || 'No pude responder en este momento. Escríbenos por WhatsApp y te atendemos.', 'bot', true);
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
      addMsg('¡Hola! Soy el asistente de DMC SOFTWARE. ' +
        (AI ? 'Pregúntame lo que quieras sobre nuestros servicios o elige una opción.' : 'Elige una pregunta y te respondo.'), 'bot');
      renderChips();
    }
    if (isOpen && input) setTimeout(function () { input.focus(); }, 50);
  }
  launch.addEventListener('click', function () { toggle(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { toggle(false); launch.focus(); } });
})();
