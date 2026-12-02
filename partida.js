/* Cada mochuelo a su olivo — reglas y textos de una partida (sin nada de pantalla).
   Se usa en el navegador (window.MochueloPartida) y en node (herramientas/comprobar.js). */
(function (raiz) {
  'use strict';

  var OBJETOS_POR_PARTIDA = 5;
  var OPCIONES_FALSAS = 2;
  var ELOGIOS = ['¡Muy bien!', '¡Eso es!', '¡Perfecto!', '¡Así es!', '¡Estupendo!'];

  /* Copia barajada (Fisher-Yates). «azar» permite fijar la semilla en las pruebas. */
  function barajar(lista, azar) {
    azar = azar || Math.random;
    var a = lista.slice();
    for (var k = a.length - 1; k > 0; k--) {
      var j = Math.floor(azar() * (k + 1));
      var t = a[k]; a[k] = a[j]; a[j] = t;
    }
    return a;
  }

  /* Lugares que pueden salir como opción falsa para un objeto:
     todos menos el correcto y los que también valdrían (lista «x»). */
  function lugaresFalsos(objeto, lugares) {
    var excluidos = (objeto.x || []).concat(objeto.lugar);
    return Object.keys(lugares).filter(function (k) { return excluidos.indexOf(k) === -1; });
  }

  /* Elige los objetos de una partida, sin repetir, cada uno con sus tres opciones barajadas. */
  function crearPartida(datos, azar) {
    return barajar(datos.OBJETOS, azar).slice(0, OBJETOS_POR_PARTIDA).map(function (objeto) {
      var falsas = barajar(lugaresFalsos(objeto, datos.LUGARES), azar).slice(0, OPCIONES_FALSAS);
      return { objeto: objeto, opciones: barajar([objeto.lugar].concat(falsas), azar) };
    });
  }

  function mayuscula(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function verbo(objeto) { return objeto.verbo || 'va'; }

  var textos = {
    pregunta: function (objeto) { return '¿Dónde ' + verbo(objeto) + '?'; },
    /* «¡Muy bien! El cepillo de dientes va en el cuarto de baño.» Los elogios se alternan por turno. */
    acierto: function (objeto, lugar, turno) {
      return ELOGIOS[turno % ELOGIOS.length] + ' ' + objeto.nombre + ' ' + verbo(objeto) + ' en ' + lugar.nombre + '.';
    },
    fallo: function (fallos) {
      return fallos === 1 ? 'Casi. Pruebe con otro sitio.' : 'Ya solo queda uno. ¡Ánimo!';
    },
    aLaPrimera: function (aciertos, total) {
      return aciertos === total ? 'Y todas a la primera.' : aciertos + ' de ' + total + ' a la primera.';
    },
    nombreLugar: function (lugar) { return mayuscula(lugar.nombre); }
  };

  var api = {
    OBJETOS_POR_PARTIDA: OBJETOS_POR_PARTIDA,
    OPCIONES_FALSAS: OPCIONES_FALSAS,
    ELOGIOS: ELOGIOS,
    barajar: barajar,
    lugaresFalsos: lugaresFalsos,
    crearPartida: crearPartida,
    textos: textos
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.MochueloPartida = api;
})(this);
