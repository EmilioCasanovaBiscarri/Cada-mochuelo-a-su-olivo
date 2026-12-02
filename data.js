/* Cada mochuelo a su olivo — repertorio de lugares y objetos.

   Para ampliar el juego basta con tocar este archivo (y, si se quiere, añadir dibujos).
   Lea el apartado «Añadir objetos y lugares» del README.md.

   LUGARES: clave → datos del lugar
     nombre  con artículo y en minúscula, tal como se dice en la frase: «va en el buzón»
     emoji   respaldo si no hay dibujo o no se puede cargar
     img     dibujo propio (img/lugares/<clave>.svg); pon null si aún no existe

   OBJETOS: lista
     clave   identificador corto, sin espacios ni tildes (para el nombre del dibujo)
     nombre  con artículo y mayúscula inicial: «El cepillo de dientes»
     lugar   clave del lugar correcto
     verbo   «va» o «van» (plural): decide también «¿Dónde va?» / «¿Dónde van?»
     x       claves de lugares que TAMBIÉN valdrían para este objeto: nunca se ofrecen como opción falsa
     emoji, img   como en los lugares (img/objetos/<clave>.svg)
*/
(function (raiz) {
  'use strict';

  var LUGARES = {
    bano:         { nombre: 'el cuarto de baño',       emoji: '🛁', img: 'img/lugares/bano.svg' },
    buzon:        { nombre: 'el buzón',                emoji: '📫', img: 'img/lugares/buzon.svg' },
    jarron:       { nombre: 'el jarrón',               emoji: '🏺', img: 'img/lugares/jarron.svg' },
    herramientas: { nombre: 'la caja de herramientas', emoji: '🧰', img: 'img/lugares/herramientas.svg' },
    estanteria:   { nombre: 'la estantería',           emoji: '📚', img: 'img/lugares/estanteria.svg' },
    aparcamiento: { nombre: 'el aparcamiento',         emoji: '🅿️', img: 'img/lugares/aparcamiento.svg' },
    sarten:       { nombre: 'la sartén',               emoji: '🍳', img: 'img/lugares/sarten.svg' },
    monedero:     { nombre: 'el monedero',             emoji: '👛', img: 'img/lugares/monedero.svg' },
    puerta:       { nombre: 'la puerta',               emoji: '🚪', img: 'img/lugares/puerta.svg' },
    mar:          { nombre: 'el mar',                  emoji: '🌊', img: 'img/lugares/mar.svg' },
    aeropuerto:   { nombre: 'el aeropuerto',           emoji: '🛫', img: 'img/lugares/aeropuerto.svg' },
    nido:         { nombre: 'el nido',                 emoji: '🪺', img: 'img/lugares/nido.svg' },
    cesto:        { nombre: 'el cesto de la ropa',     emoji: '🧺', img: 'img/lugares/cesto.svg' },
    papelera:     { nombre: 'la papelera',             emoji: '🗑️', img: 'img/lugares/papelera.svg' },
    congelador:   { nombre: 'el congelador',           emoji: '🧊', img: 'img/lugares/congelador.svg' },
    estacion:     { nombre: 'la estación',             emoji: '🚉', img: 'img/lugares/estacion.svg' },
    fregadero:    { nombre: 'el fregadero',            emoji: '🚰', img: 'img/lugares/fregadero.svg' },
    mano:         { nombre: 'la mano',                 emoji: '✋', img: 'img/lugares/mano.svg' },
    maceta:       { nombre: 'la maceta',               emoji: '🪴', img: 'img/lugares/maceta.svg' },
    pared:        { nombre: 'la pared',                emoji: '🧱', img: 'img/lugares/pared.svg' },
    aguja:        { nombre: 'la aguja',                emoji: '🪡', img: 'img/lugares/aguja.svg' },
    campo:        { nombre: 'el campo',                emoji: '🌾', img: 'img/lugares/campo.svg' }
  };

  var OBJETOS = [
    { clave: 'cepillo',   nombre: 'El cepillo de dientes', lugar: 'bano',         verbo: 'va',  x: [],                          emoji: '🪥', img: 'img/objetos/cepillo.svg' },
    { clave: 'carta',     nombre: 'La carta',              lugar: 'buzon',        verbo: 'va',  x: ['papelera'],                emoji: '✉️', img: 'img/objetos/carta.svg' },
    { clave: 'flores',    nombre: 'Las flores',            lugar: 'jarron',       verbo: 'van', x: ['maceta', 'campo'],         emoji: '💐', img: 'img/objetos/flores.svg' },
    { clave: 'martillo',  nombre: 'El martillo',           lugar: 'herramientas', verbo: 'va',  x: [],                          emoji: '🔨', img: 'img/objetos/martillo.svg' },
    { clave: 'libro',     nombre: 'El libro',              lugar: 'estanteria',   verbo: 'va',  x: [],                          emoji: '📕', img: 'img/objetos/libro.svg' },
    { clave: 'coche',     nombre: 'El coche',              lugar: 'aparcamiento', verbo: 'va',  x: [],                          emoji: '🚗', img: 'img/objetos/coche.svg' },
    { clave: 'huevo',     nombre: 'El huevo',              lugar: 'sarten',       verbo: 'va',  x: ['nido'],                    emoji: '🥚', img: 'img/objetos/huevo.svg' },
    { clave: 'monedas',   nombre: 'Las monedas',           lugar: 'monedero',     verbo: 'van', x: ['mano'],                    emoji: '🪙', img: 'img/objetos/monedas.svg' },
    { clave: 'llave',     nombre: 'La llave',              lugar: 'puerta',       verbo: 'va',  x: ['monedero', 'mano'],        emoji: '🔑', img: 'img/objetos/llave.svg' },
    { clave: 'barco',     nombre: 'El barco',              lugar: 'mar',          verbo: 'va',  x: [],                          emoji: '⛵', img: 'img/objetos/barco.svg' },
    { clave: 'avion',     nombre: 'El avión',              lugar: 'aeropuerto',   verbo: 'va',  x: [],                          emoji: '✈️', img: 'img/objetos/avion.svg' },
    { clave: 'pajaro',    nombre: 'El pájaro',             lugar: 'nido',         verbo: 'va',  x: ['campo'],                   emoji: '🐦', img: 'img/objetos/pajaro.svg' },
    { clave: 'camisa',    nombre: 'La camisa sucia',       lugar: 'cesto',        verbo: 'va',  x: [],                          emoji: '👕', img: 'img/objetos/camisa.svg' },
    { clave: 'periodico', nombre: 'El periódico viejo',    lugar: 'papelera',     verbo: 'va',  x: ['buzon', 'estanteria'],     emoji: '📰', img: 'img/objetos/periodico.svg' },
    { clave: 'helado',    nombre: 'El helado',             lugar: 'congelador',   verbo: 'va',  x: [],                          emoji: '🍦', img: 'img/objetos/helado.svg' },
    { clave: 'tren',      nombre: 'El tren',               lugar: 'estacion',     verbo: 'va',  x: [],                          emoji: '🚆', img: 'img/objetos/tren.svg' },
    { clave: 'plato',     nombre: 'El plato sucio',        lugar: 'fregadero',    verbo: 'va',  x: [],                          emoji: '🍽️', img: 'img/objetos/plato.svg' },
    { clave: 'anillo',    nombre: 'El anillo',             lugar: 'mano',         verbo: 'va',  x: ['monedero'],                emoji: '💍', img: 'img/objetos/anillo.svg' },
    { clave: 'planta',    nombre: 'La planta',             lugar: 'maceta',       verbo: 'va',  x: ['campo', 'jarron'],         emoji: '🌱', img: 'img/objetos/planta.svg' },
    { clave: 'cuadro',    nombre: 'El cuadro',             lugar: 'pared',        verbo: 'va',  x: [],                          emoji: '🖼️', img: 'img/objetos/cuadro.svg' },
    { clave: 'hilo',      nombre: 'El hilo',               lugar: 'aguja',        verbo: 'va',  x: [],                          emoji: '🧵', img: 'img/objetos/hilo.svg' },
    { clave: 'vaca',      nombre: 'La vaca',               lugar: 'campo',        verbo: 'va',  x: [],                          emoji: '🐄', img: 'img/objetos/vaca.svg' }
  ];

  var datos = { LUGARES: LUGARES, OBJETOS: OBJETOS };
  if (typeof module !== 'undefined' && module.exports) module.exports = datos;
  else raiz.MochueloDatos = datos;
})(this);
