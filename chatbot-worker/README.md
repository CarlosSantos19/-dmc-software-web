# Chatbot de DMC SOFTWARE — servidor intermedio

Cloudflare Worker que recibe los mensajes del chat de la página web, los envía a Claude (Anthropic) y devuelve la respuesta. La clave de Anthropic queda guardada como **secreto** en Cloudflare: nunca está en el código de la página.

Mientras este servidor no esté publicado, el chat de la página funciona en **modo guiado** (preguntas frecuentes con botones).

## Requisitos

1. Cuenta gratuita en [Cloudflare](https://dash.cloudflare.com/sign-up).
2. Clave de API de Anthropic, creada en [console.anthropic.com](https://console.anthropic.com) → *API Keys*.
   - Configure un **límite de gasto mensual** en *Settings → Limits* (por ejemplo USD 10).
3. Node.js instalado.

## Publicar (una sola vez)

Desde esta carpeta (`chatbot-worker`):

```bash
npm install
npx wrangler login                        # abre el navegador para entrar a Cloudflare
npx wrangler secret put ANTHROPIC_API_KEY # pega la clave cuando la pida
npx wrangler deploy
```

Al final aparece una dirección como:

```
https://dmc-chatbot.<su-cuenta>.workers.dev
```

## Conectar la página

En `js/chat.js`, línea `const CHAT_ENDPOINT = "";`, ponga la dirección terminada en `/chat`:

```js
const CHAT_ENDPOINT = "https://dmc-chatbot.<su-cuenta>.workers.dev/chat";
```

Guarde, haga commit y push. El chat pasa automáticamente a responder con IA.

## Ajustes

- **Sitios permitidos:** `ALLOWED_ORIGINS` en `wrangler.toml`. Si cambia el nombre del repositorio o usa un dominio propio, agréguelo ahí y vuelva a ejecutar `npx wrangler deploy`.
- **Modelo:** `MODEL` en `wrangler.toml`. Por defecto `claude-opus-5-5`; para gastar menos, `claude-haiku-5-5`.
- **Qué sabe el asistente:** el texto `SYSTEM_PROMPT` en `src/index.js` (servicios, proceso, contacto y reglas). Actualícelo cuando cambie algo de la empresa.
- **Probar en local:** `npm run dev` y abra la página con `python -m http.server 8000`.

## Seguridad y costos

- Solo acepta solicitudes desde los sitios de `ALLOWED_ORIGINS`.
- Limita cada conversación a los últimos 20 mensajes de hasta 1.500 caracteres.
- Respuestas cortas (máx. ~90 palabras) con esfuerzo bajo, para mantener el costo por conversación en centavos.
- Con Claude Opus 5.5 está activado el **respaldo automático** (`fallbacks: "default"`): si el modelo declina una solicitud, la API la reintenta con otro modelo en la misma llamada.
