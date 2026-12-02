# NEXXIA ORIGIN S.A.S. — Sitio web

Sitio web corporativo de **NEXXIA ORIGIN S.A.S.**, empresa de desarrollo de software en Bogotá D.C.

## Estructura

```
sitio-web/
├── index.html      # Página principal
├── css/
│   └── styles.css  # Estilos (modo claro y oscuro, diseño adaptable a celular)
└── js/
    ├── main.js     # Banner, botones de copiar y formulario de contacto por WhatsApp
    └── chat.js     # Asistente virtual (modo guiado o con IA)
chatbot-worker/     # Servidor del chatbot con IA (Cloudflare Worker + Claude)
```

## Asistente virtual

El chat funciona en **modo guiado** (preguntas frecuentes) mientras `CHAT_ENDPOINT` en `js/chat.js` esté vacío. Para activar las respuestas con IA, publique el servidor siguiendo `chatbot-worker/README.md` y pegue su dirección en `CHAT_ENDPOINT`.

Es un sitio estático: HTML, CSS y JavaScript puro, sin dependencias ni compilación.

## Ver en local

Abrir `index.html` en el navegador, o servirlo con:

```bash
python -m http.server 8000
```

y entrar a http://localhost:8000

## Publicar con GitHub Pages

1. Subir el repositorio a GitHub.
2. En el repositorio: **Settings → Pages → Build and deployment**.
3. En *Source* elegir **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
4. El sitio queda en `https://<usuario>.github.io/<repositorio>/`.

## Pendientes

- Reemplazar los 3 proyectos de ejemplo en la sección **Proyectos realizados** (`index.html`, `id="proyectos"`).
- Actualizar el NIT en el pie de página cuando la DIAN lo asigne.

## Contacto

- WhatsApp / teléfono: 321 371 5675
- Correo: DMC@gmail.com
- Calle 6C No. 82A - 91, Arlia de Castilla, Kennedy, Bogotá D.C.

## Créditos de imágenes

Fotos del banner, usadas bajo la [Licencia de Unsplash](https://unsplash.com/license) (uso comercial gratuito, sin atribución obligatoria):

- `assets/img/banner-ia.jpg` — Ngital, "Six colleagues collaborating around a conference table with laptops" (unsplash.com/photos/RdEFWm0N84o)
- `assets/img/banner-codigo.jpg` — Alicia Christin Gerald, "Developer typing code on a laptop screen" (unsplash.com/photos/xaWYIbNIOdw)
- `assets/img/banner-apps.jpg` — Vitaly Gariev, "Young woman smiling while using her smartphone at desk" (unsplash.com/photos/FCKsQCXyWDg)

- `assets/img/proceso-celebracion.jpg` — Vitaly Gariev, "Diverse team celebrating success at office desk" (unsplash.com/photos/jPLvaZ06uy0)

Logo, íconos e ilustraciones SVG: propios de NEXXIA ORIGIN S.A.S.
