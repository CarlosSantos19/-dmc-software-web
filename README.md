# DMC SOFTWARE S.A.S. — Sitio web

Sitio web corporativo de **DMC SOFTWARE S.A.S.**, empresa de desarrollo de software en Bogotá D.C.

## Estructura

```
sitio-web/
├── index.html      # Página principal
├── css/
│   └── styles.css  # Estilos (modo claro y oscuro, diseño adaptable a celular)
└── js/
    └── main.js     # Botones de copiar y formulario de contacto por WhatsApp
```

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
