# Chatbot de NEXXIA ORIGIN — servidor intermedio

Cloudflare Worker que recibe los mensajes del chat de la página web, los envía a la IA y devuelve la respuesta. La clave de la IA queda guardada como **secreto** en Cloudflare: nunca está en el código de la página.

- **Proveedor por defecto: Google Gemini** (`PROVIDER = "gemini"` en `wrangler.toml`), con varios modelos de respaldo: si uno está saturado se usa el siguiente.
- **Alternativa: Anthropic Claude** (`PROVIDER = "claude"`), con Claude Opus 5.5 y respaldo automático del lado del servidor.

Mientras este servidor no esté publicado, el chat de la página funciona en **modo guiado** (preguntas frecuentes con botones).

## Requisitos

1. Cuenta gratuita en [Cloudflare](https://dash.cloudflare.com/sign-up).
2. Clave de Gemini, creada en [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
   Se recomienda una clave **solo para NEXXIA ORIGIN**, separada de otras aplicaciones, para que no compartan cuota ni límites.
3. Node.js instalado.

## Publicar (una sola vez)

Desde esta carpeta (`chatbot-worker`):

```bash
npm install
npx wrangler login                       # abre el navegador para entrar a Cloudflare
npx wrangler secret put GEMINI_API_KEY   # pega la clave cuando la pida
npx wrangler deploy
```

Al final aparece una dirección como:

```
https://nexxia-chatbot.<su-cuenta>.workers.dev
```

## Conectar la página

En `js/chat.js`, línea `var CHAT_ENDPOINT = '';`, ponga la dirección terminada en `/chat`:

```js
var CHAT_ENDPOINT = 'https://nexxia-chatbot.<su-cuenta>.workers.dev/chat';
```

Guarde, haga commit y push. El chat pasa automáticamente a responder con IA.

## Ajustes

- **Sitios permitidos:** `ALLOWED_ORIGINS` en `wrangler.toml`. Si cambia el nombre del repositorio o usa un dominio propio, agréguelo y vuelva a ejecutar `npx wrangler deploy`.
- **Modelos de Gemini:** `GEMINI_MODELS` en `wrangler.toml`, en orden de preferencia.
- **Usar Claude:** cambie `PROVIDER = "claude"`, guarde la clave con `npx wrangler secret put ANTHROPIC_API_KEY` y publique de nuevo. El modelo se elige en `MODEL` (`claude-opus-5-5` por defecto; más económico: `claude-haiku-5-5`).
- **Qué sabe el asistente:** el texto `SYSTEM_PROMPT` en `src/index.js` (servicios, proceso, equipo, contacto y reglas). Actualícelo cuando cambie algo de la empresa.
- **Probar en local:** `npm run dev` y abra la página con `python -m http.server 8000`.

## Seguridad y costos

- Solo acepta solicitudes desde los sitios de `ALLOWED_ORIGINS`.
- Limita cada conversación a los últimos 20 mensajes de hasta 1.500 caracteres.
- Respuestas cortas (máx. ~90 palabras), en texto plano.
- Gemini tiene un nivel gratuito con límites por minuto y por día; si se superan, el chat muestra un mensaje y ofrece WhatsApp.
