# Logo de «Cada mochuelo a su olivo»

Variante elegida: **Aceituna · E (Primer plano)**. Es un mochuelo con forma de aceituna, con rabito y hoja, sobre fondo crema.

## Archivos

| Archivo | Uso |
|---|---|
| `logo.svg` | Original vectorial, cuadrado y a sangre (sin esquinas redondeadas) |
| `logo-redondeado.svg` | Igual, con esquinas redondeadas, para mostrarlo dentro de la propia web |
| `logo-maskable.svg` | Mochuelo entero dentro de la zona segura, para iconos «maskable» |
| `logo-1024.png` | PNG grande con esquinas redondeadas (cabecera, redes, tienda) |
| `icon-192.png`, `icon-512.png` | Iconos de la PWA (`purpose: "any"`) |
| `icon-maskable-192.png`, `icon-maskable-512.png` | Iconos de la PWA (`purpose: "maskable"`) |
| `apple-touch-icon.png` | 180×180, icono para la pantalla de inicio en iPhone/iPad |
| `favicon.svg`, `favicon.ico`, `favicon-32.png`, `favicon-16.png` | Favicons |

## Colores

- Fondo crema: `#f3ecd9` (úsalo como `background_color`)
- Verde aceituna (cuerpo): `#6f7f3a` (úsalo como `theme_color`)
- Verde hoja: `#4d5e2c`
- Ojos: `#f2c14e`. Discos faciales: `#dfe5c0`. Pico: `#c98a2e`. Rabito: `#5a4632`

## Instrucciones para Claude Code

Copia los archivos a la carpeta de iconos del proyecto (por ejemplo `icons/`) y:

1. En el `<head>` de `index.html`:

```html
<link rel="icon" href="icons/favicon.svg" type="image/svg+xml">
<link rel="icon" href="icons/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="theme-color" content="#6f7f3a">
```

2. En `manifest.webmanifest`:

```json
"icons": [
  { "src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
  { "src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
  { "src": "icons/icon-maskable-192.png", "sizes": "192x192", "type": "image/png", "purpose": "maskable" },
  { "src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
],
"theme_color": "#6f7f3a",
"background_color": "#f3ecd9"
```

3. Si el service worker guarda archivos en caché, añade los iconos a esa lista y sube la versión de la caché.
4. Para mostrar el logo dentro del juego (portada, cabecera), usa `logo-redondeado.svg`.
