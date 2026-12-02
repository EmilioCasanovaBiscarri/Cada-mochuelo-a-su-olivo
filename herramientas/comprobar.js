/* Comprueba el repertorio (data.js) y reparte miles de partidas para ver que se cumplen las reglas.
   Uso, desde la carpeta del proyecto:  node herramientas/comprobar.js
   Ejecútelo siempre después de añadir o cambiar objetos y lugares. */
'use strict';
const fs = require('fs');
const path = require('path');
const D = require('../data.js');
const P = require('../partida.js');

const raiz = path.join(__dirname, '..');
const errores = [];
const avisos = [];
const error = (m) => errores.push(m);
const aviso = (m) => avisos.push(m);

/* ---------- Datos ---------- */
const claves = Object.keys(D.LUGARES);
const usados = new Set();

function comprobarImagen(quien, entrada) {
  if (!entrada.emoji) error(`${quien}: falta el emoji de respaldo.`);
  if (entrada.img && !fs.existsSync(path.join(raiz, entrada.img))) {
    aviso(`${quien}: no existe ${entrada.img}; se verá el emoji.`);
  }
}

for (const [k, l] of Object.entries(D.LUGARES)) {
  if (!/^[a-z0-9]+$/.test(k)) error(`Lugar «${k}»: la clave solo puede llevar letras sin tilde y números.`);
  if (!/^(el|la|los|las) /.test(l.nombre)) error(`Lugar «${k}»: el nombre debe empezar por artículo en minúscula («el», «la»…).`);
  comprobarImagen(`Lugar «${k}»`, l);
}

const clavesObjeto = new Set();
for (const o of D.OBJETOS) {
  const q = `Objeto «${o.nombre}»`;
  if (!o.clave || !/^[a-z0-9]+$/.test(o.clave)) error(`${q}: falta la clave o lleva caracteres no válidos.`);
  if (clavesObjeto.has(o.clave)) error(`${q}: la clave «${o.clave}» está repetida.`);
  clavesObjeto.add(o.clave);
  if (!/^(El|La|Los|Las) /.test(o.nombre)) error(`${q}: el nombre debe empezar por artículo con mayúscula.`);
  if (!D.LUGARES[o.lugar]) error(`${q}: el lugar «${o.lugar}» no existe.`);
  if (o.verbo !== 'va' && o.verbo !== 'van') error(`${q}: el verbo debe ser «va» o «van».`);
  if (/^(Los|Las) /.test(o.nombre) && o.verbo !== 'van') aviso(`${q}: parece plural pero lleva «${o.verbo}».`);
  for (const x of o.x || []) {
    if (!D.LUGARES[x]) error(`${q}: la exclusión «${x}» no es un lugar.`);
    if (x === o.lugar) aviso(`${q}: «${x}» es su lugar correcto; no hace falta excluirlo.`);
  }
  const falsos = P.lugaresFalsos(o, D.LUGARES);
  if (falsos.length < P.OPCIONES_FALSAS) error(`${q}: solo quedan ${falsos.length} lugares para opciones falsas.`);
  comprobarImagen(q, o);
  usados.add(o.lugar);
}
if (D.OBJETOS.length < P.OBJETOS_POR_PARTIDA) error(`Hay ${D.OBJETOS.length} objetos; hacen falta al menos ${P.OBJETOS_POR_PARTIDA}.`);
for (const k of claves) if (!usados.has(k)) aviso(`Lugar «${k}»: ningún objeto va ahí (solo saldrá como opción falsa).`);

/* ---------- Partidas ---------- */
const VECES = 20000;
for (let n = 0; n < VECES && errores.length < 20; n++) {
  const partida = P.crearPartida(D);
  if (partida.length !== P.OBJETOS_POR_PARTIDA) error(`Partida con ${partida.length} objetos.`);
  const vistos = new Set();
  for (const { objeto, opciones } of partida) {
    if (vistos.has(objeto.clave)) error(`Objeto repetido en una partida: ${objeto.nombre}.`);
    vistos.add(objeto.clave);
    if (opciones.length !== 1 + P.OPCIONES_FALSAS) error(`${objeto.nombre}: ${opciones.length} opciones.`);
    if (new Set(opciones).size !== opciones.length) error(`${objeto.nombre}: opciones repetidas.`);
    if (opciones.filter((k) => k === objeto.lugar).length !== 1) error(`${objeto.nombre}: el lugar correcto no sale una vez.`);
    for (const k of opciones) {
      if ((objeto.x || []).includes(k)) error(`${objeto.nombre}: se ofreció «${k}», que está excluido.`);
    }
  }
}

/* ---------- Textos ---------- */
const cepillo = D.OBJETOS.find((o) => o.clave === 'cepillo');
const esperado = '¡Muy bien! El cepillo de dientes va en el cuarto de baño.';
if (cepillo && P.textos.acierto(cepillo, D.LUGARES.bano, 0) !== esperado) error('La frase de acierto no es la esperada.');
const flores = D.OBJETOS.find((o) => o.clave === 'flores');
if (flores && P.textos.pregunta(flores) !== '¿Dónde van?') error('La pregunta en plural no es «¿Dónde van?».');

/* ---------- Resultado ---------- */
avisos.forEach((m) => console.log('Aviso: ' + m));
errores.forEach((m) => console.log('ERROR: ' + m));
console.log(`\n${claves.length} lugares, ${D.OBJETOS.length} objetos, ${VECES} partidas de prueba.`);
if (errores.length) { console.log(`${errores.length} errores.`); process.exit(1); }
console.log('Todo correcto.');
