# Brasa & Aroma - Sitio web profesional multipágina

Sitio web estático para una cafetería/restaurante, desarrollado solo con HTML, CSS y JavaScript vanilla.

## Nota de autoría y automatización

Este proyecto fue creado casi en su totalidad mediante un flujo de desarrollo asistido por IA automatizada usando OpenClaw. La IA generó la estructura base, el diseño visual, los estilos responsive, la lógica JavaScript, los datos del menú, la navegación multipágina y las interacciones como filtros y modales.

El resultado debe entenderse como una implementación frontend profesional generada con asistencia automatizada, sujeta a revisión humana antes de usarse en producción, especialmente para validar contenido comercial, imágenes, accesibilidad, SEO, rendimiento y conexión con servicios reales.

## Uso de imágenes, ubicaciones y contenido de demostración

Las imágenes utilizadas en la página provienen de fuentes públicas de libre uso para fines demostrativos, principalmente Unsplash. Antes de usar el sitio en producción, se recomienda validar las condiciones vigentes de licencia, atribución y uso comercial de cada imagen o reemplazarlas por material propio del negocio.

Las localidades, direcciones, nombres de contacto, teléfonos, correos y datos comerciales mostrados dentro del sitio son información ficticia o referencial creada para la demostración. No corresponden necesariamente a una ubicación real ni a datos operativos de una empresa.

## Características

- Sitio multipágina, no single-page.
- Diseño moderno, cálido y responsive.
- Estructura profesional por carpetas y responsabilidades.
- Páginas independientes de inicio, menú, nosotros, eventos, ubicación y reservas.
- Menú renderizado desde datos centralizados en JavaScript.
- Filtros interactivos por categoría en la página de menú.
- Modal de detalle para productos del menú.
- Navegación responsive con menú móvil.
- Animaciones suaves con Intersection Observer.
- Formulario de reserva con validación básica.
- SEO básico y metadatos por página.

## Páginas

- `index.html` - Inicio y resumen comercial.
- `menu.html` - Carta completa con filtros y modal de detalle por producto.
- `nosotros.html` - Historia, filosofía, valores y testimonios.
- `eventos.html` - Servicios para eventos privados y corporativos.
- `ubicacion.html` - Dirección, horarios y contacto directo.
- `reservas.html` - Formulario de reserva/contacto.

## Estructura

```text
.
├── index.html
├── menu.html
├── nosotros.html
├── eventos.html
├── ubicacion.html
├── reservas.html
├── styles.css              # wrapper de compatibilidad
├── script.js               # wrapper de compatibilidad
├── css/
│   ├── main.css
│   ├── abstracts/
│   │   └── variables.css
│   ├── base/
│   │   ├── reset.css
│   │   └── typography.css
│   ├── components/
│   │   ├── buttons.css
│   │   ├── cards.css
│   │   ├── forms.css
│   │   └── modal.css
│   ├── layout/
│   │   ├── header.css
│   │   └── footer.css
│   └── pages/
│       └── home.css
└── js/
    ├── main.js
    ├── data/
    │   └── siteData.js
    └── modules/
        ├── animations.js
        ├── dom.js
        ├── forms.js
        ├── menu.js
        ├── navigation.js
        ├── productModal.js
        └── render.js
```

## Cómo ejecutar

Recomendado con servidor local porque el sitio usa JavaScript modules:

```powershell
python -m http.server 5500
```

Luego abre:

```text
http://localhost:5500
```

> Nota: el sitio usa fuentes e imágenes externas desde Google Fonts y Unsplash. Para una versión 100% offline, reemplaza esas URLs por archivos locales en `assets/`.

## Validaciones sugeridas

- Revisar todas las páginas en desktop y móvil.
- Probar filtros y modales del menú.
- Validar accesibilidad básica de navegación, foco y teclado.
- Ejecutar `node --check` sobre los archivos JavaScript.
- Revisar `git diff --check` antes de commitear.
