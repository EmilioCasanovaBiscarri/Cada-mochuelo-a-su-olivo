/* Cada mochuelo a su olivo — funcionamiento de la pantalla. */
(function () {
  'use strict';

  var D = window.MochueloDatos;
  var P = window.MochueloPartida;
  var T = P.textos;
  var TOTAL = P.OBJETOS_POR_PARTIDA;

  var $ = function (id) { return document.getElementById(id); };
  var el = {
    puntos: $('puntos'),
    inicio: $('pantalla-inicio'),
    juego: $('pantalla-juego'),
    final: $('pantalla-final'),
    plato: $('plato'),
    nombre: $('nombre-objeto'),
    pregunta: $('pregunta'),
    opciones: $('opciones'),
    mensaje: $('mensaje'),
    siguiente: $('btn-siguiente'),
    aLaPrimera: $('a-la-primera')
  };

  var partida = null;  // lista de { objeto, opciones }
  var turno = 0;       // índice del objeto en pantalla
  var fallos = 0;      // fallos con el objeto actual
  var aLaPrimera = 0;  // objetos acertados sin fallar

  /* ---------- Pantallas ---------- */
  function mostrar(pantalla, foco) {
    [el.inicio, el.juego, el.final].forEach(function (p) { p.hidden = p !== pantalla; });
    window.scrollTo(0, 0);
    if (foco) foco.focus({ preventScroll: true });
  }

  function pintarPuntos() {
    if (!partida) { el.puntos.hidden = true; return; }
    el.puntos.hidden = false;
    el.puntos.innerHTML = '';
    for (var k = 0; k < TOTAL; k++) {
      var li = document.createElement('li');
      if (k < turno) li.className = 'hecho';
      else if (k === turno) li.className = 'ahora';
      el.puntos.appendChild(li);
    }
    el.puntos.setAttribute('aria-label', 'Objeto ' + Math.min(turno + 1, TOTAL) + ' de ' + TOTAL);
  }

  /* Dibujo propio; si no existe o no carga, el emoji. */
  function imagen(entrada) {
    var emoji = document.createElement('span');
    emoji.className = 'emoji';
    emoji.setAttribute('aria-hidden', 'true');
    emoji.textContent = entrada.emoji;
    if (!entrada.img) return emoji;

    var img = document.createElement('img');
    img.className = 'dibujo';
    img.src = entrada.img;
    img.alt = '';
    img.draggable = false;
    img.addEventListener('error', function () { img.replaceWith(emoji); });
    return img;
  }

  /* ---------- Partida ---------- */
  function empezar() {
    partida = P.crearPartida(D);
    turno = 0;
    aLaPrimera = 0;
    mostrarObjeto();
  }

  function mostrarObjeto() {
    var ronda = partida[turno];
    var objeto = ronda.objeto;
    fallos = 0;
    pintarPuntos();

    el.plato.innerHTML = '';
    el.plato.appendChild(imagen(objeto));
    el.plato.classList.remove('aparece');
    void el.plato.offsetWidth; // para repetir la animación
    el.plato.classList.add('aparece');

    el.nombre.textContent = objeto.nombre;
    el.pregunta.textContent = T.pregunta(objeto);

    el.opciones.innerHTML = '';
    ronda.opciones.forEach(function (clave) {
      var lugar = D.LUGARES[clave];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opcion';
      b.dataset.clave = clave;
      b.appendChild(imagen(lugar));
      var nombre = document.createElement('span');
      nombre.className = 'opcion-nombre';
      nombre.textContent = T.nombreLugar(lugar);
      b.appendChild(nombre);
      b.addEventListener('click', function () { elegir(b); });
      el.opciones.appendChild(b);
    });

    el.mensaje.textContent = '';
    el.mensaje.className = 'mensaje';
    el.siguiente.hidden = true;
    el.siguiente.textContent = turno === TOTAL - 1 ? 'Terminar' : 'Siguiente';

    mostrar(el.juego, el.nombre);
  }

  function elegir(boton) {
    var objeto = partida[turno].objeto;

    if (boton.dataset.clave === objeto.lugar) {
      if (fallos === 0) aLaPrimera++;
      boton.classList.add('bien');
      el.opciones.querySelectorAll('.opcion').forEach(function (b) { b.disabled = true; });
      el.mensaje.className = 'mensaje bien';
      el.mensaje.textContent = T.acierto(objeto, D.LUGARES[objeto.lugar], turno);
      el.siguiente.hidden = false;
      el.siguiente.focus();
      return;
    }

    // Fallo: sin penalización; ese lugar se apaga y se puede seguir probando.
    fallos++;
    boton.classList.add('no', 'tiembla');
    boton.disabled = true;
    boton.setAttribute('aria-label', boton.textContent + ', aquí no');
    el.mensaje.className = 'mensaje';
    el.mensaje.textContent = T.fallo(fallos);
    // El botón desactivado pierde el foco: lo pasamos al primer lugar que queda.
    var queda = el.opciones.querySelector('.opcion:not(:disabled)');
    if (queda) queda.focus({ preventScroll: true });
  }

  function siguiente() {
    turno++;
    if (turno < TOTAL) mostrarObjeto();
    else terminar();
  }

  function terminar() {
    pintarPuntos();
    el.aLaPrimera.textContent = T.aLaPrimera(aLaPrimera, TOTAL);
    mostrar(el.final, $('titulo-final'));
    var logo = el.final.querySelector('.logo-grande');
    logo.classList.remove('aparece');
    void logo.offsetWidth; // para repetir la animación en cada final
    logo.classList.add('aparece');
  }

  /* ---------- Arranque ---------- */
  $('btn-empezar').addEventListener('click', empezar);
  el.siguiente.addEventListener('click', siguiente);
  $('btn-otra').addEventListener('click', empezar);

  // Solo con conexión segura (https o localhost): guarda el juego para jugar sin internet.
  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* sin modo sin conexión */ });
    });
  }
})();
