# Cada mochuelo a su olivo

**Jugar:** https://cada-mochuelo.github.io/

Juego de estimulación cognitiva para personas con Alzheimer, demencia o deterioro cognitivo leve. Hermano de «Dicho y hecho», «Garbanzo negro», «Que ni pintado» y «Capicúa».

Se trata de poner cada cosa en su sitio. En cada partida salen cinco objetos al azar. De cada uno se ve el dibujo en grande y su nombre, y debajo hay **tres lugares posibles**. Solo uno es el correcto.

- **Acierto:** el lugar se marca en verde y se repite la frase completa («¡Muy bien! El cepillo de dientes va en el cuarto de baño.»).
- **Fallo:** sin penalización. Ese lugar tiembla un poco, se apaga y dice «aquí no». Siempre se acaba acertando.
- Al final se dice cuántos objetos se acertaron a la primera.
- No hay reloj, ni puntuación competitiva, ni sonidos.

Detalles técnicos:

- HTML, CSS y JavaScript sin frameworks ni compilación.
- PWA instalable y que funciona sin conexión.
- Sin cuentas, anuncios ni analíticas. No guarda nada en el dispositivo.

## Archivos

```
index.html               Las tres pantallas: inicio, objeto y final
styles.css               Aspecto (colores, modo oscuro, móvil)
data.js                  El repertorio: lugares y objetos  ← aquí se amplía el juego
partida.js               Reglas y textos: elegir objetos, opciones falsas, frases
app.js                   Funcionamiento de la pantalla: tocar, aciertos, fallos, final
img/objetos/<clave>.svg  Un dibujo por objeto
img/lugares/<clave>.svg  Un dibujo por lugar
fonts/                   Atkinson Hyperlegible (licencia SIL OFL, incluida)
icons/                   Logo, favicons, iconos de la app (ver icons/LEEME.md) y og-image.png (vista previa al compartir)
manifest.webmanifest     Datos de la app instalable
sw.js                    Service worker: lo guarda todo para jugar sin conexión
herramientas/comprobar.js  Revisa data.js y reparte miles de partidas para comprobar las reglas
herramientas/og-image.html Plantilla de icons/og-image.png (instrucciones dentro)
```

## Añadir objetos y lugares

Todo se hace en `data.js`.

### Un lugar nuevo

Añada una línea a `LUGARES`:

```js
armario: { nombre: 'el armario', emoji: '🚪', img: 'img/lugares/armario.svg' },
```

- La **clave** (`armario`) va sin tildes ni espacios.
- El **nombre** lleva artículo y va en minúscula, tal como se dice en la frase: «… va en **el armario**».
- El **emoji** se ve si falta el dibujo o no carga. Si aún no tiene dibujo, ponga `img: null`.

### Un objeto nuevo

Añada una línea a `OBJETOS`:

```js
{ clave: 'abrigo', nombre: 'El abrigo', lugar: 'armario', verbo: 'va', x: ['cesto'], emoji: '🧥', img: 'img/objetos/abrigo.svg' },
```

- **nombre:** con artículo y mayúscula inicial.
- **lugar:** la clave del lugar correcto. Tiene que existir en `LUGARES`.
- **verbo:** `'va'`, o `'van'` si es plural («Las monedas van en el monedero»). También decide si se pregunta «¿Dónde va?» o «¿Dónde van?».
- **x (exclusiones):** los lugares que **también serían válidos** para este objeto. Nunca saldrán como opción falsa. Por ejemplo, al huevo nunca se le ofrece el nido. Piénselo con cada objeto nuevo y también con los que ya hay: si añade «el armario», quizá alguna prenda ya existente deba excluirlo.

### Después de cambiar `data.js`

1. Compruébelo:
   ```sh
   node herramientas/comprobar.js
   ```
   Avisa de claves que no existen, verbos mal puestos, dibujos que faltan, etc.
2. Suba la versión de la caché en `sw.js` (por ejemplo, de `'v1'` a `'v2'`). Los dibujos nuevos se guardan solos para el modo sin conexión: no hace falta apuntarlos en `sw.js`.

### Dibujos

Son SVG de 120 × 120 de estilo plano, sin texto y con la paleta del logo:

- **Objetos:** el objeto solo, con fondo transparente. Se ve sobre el «plato» claro, también en modo oscuro.
- **Lugares:** una pequeña escena dentro de un cuadrado redondeado con fondo propio. Para que todos tengan el mismo marco, copie la estructura de cualquiera de ellos (`<clipPath>` con `rx="22"`).

Colores más usados: oliva `#6f7f3a`, hoja `#4d5e2c`, verde claro `#dfe5c0`, oro `#f2c14e`, ocre `#c98a2e`, madera `#9a7650`, marrón `#5a4632`, terracota `#b8613f`, azul `#7fa3b5` y `#4f7385`, azul claro `#cddbe1`, gris `#a59d8c` y `#6b6559`, crema `#fffaf0` y `#e9dfc6`.

## Ajustes

Al principio de `partida.js`:

| Constante | Por defecto | Qué hace |
|---|---|---|
| `OBJETOS_POR_PARTIDA` | `5` | Objetos por partida. Si lo cambia, cambie también «cinco» en `index.html` (texto de inicio y final). |
| `OPCIONES_FALSAS` | `2` | Lugares incorrectos que acompañan al correcto. |
| `ELOGIOS` | | Frases de acierto, que se alternan por turno. |

## Probarlo en el ordenador

El service worker necesita un servidor (no funciona abriendo el archivo con doble clic). Desde la carpeta del proyecto:

```sh
python3 -m http.server 8000
```

y abra `http://localhost:8000`.

## Publicarlo en GitHub Pages

El juego se publica desde el repositorio [`cada-mochuelo/cada-mochuelo.github.io`](https://github.com/cada-mochuelo/cada-mochuelo.github.io). Como el repositorio se llama igual que la organización seguida de `.github.io`, GitHub lo sirve en la raíz: **https://cada-mochuelo.github.io/**

1. Suba los cambios a GitHub (rama `main`).
2. Configuración (ya hecha): **Settings → Pages → Build and deployment**, origen «Deploy from a branch», rama `main` y carpeta `/ (root)`.
3. En uno o dos minutos estará publicado.

Para que los dispositivos que ya tienen la app instalada descarguen la versión nueva, cambie `VERSION` en `sw.js`.

## Accesibilidad

- Tipografía Atkinson Hyperlegible, guardada en el propio juego. Cuerpo mínimo de 19 px y nombres de objeto de 32 a 42 px.
- Lugares en botones grandes (`<button>` reales), de al menos 84 px de alto. En el móvil van uno debajo de otro.
- Foco visible en oro. Los mensajes se anuncian solos (`aria-live`).
- Modo oscuro automático. Respeta la opción del sistema «reducir movimiento».
- Trato de usted en todos los textos.

## Créditos

Ver [CREDITOS.md](CREDITOS.md).
