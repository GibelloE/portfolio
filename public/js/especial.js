// La bóveda de Horus, el módulo de IA de FRIGO (el bloque `especial` de un producto).
//
// Tiene aspecto propio: no es una tapa que se corre sino una compuerta verde de dos hojas que
// se separan, con el ojo de Horus dentro de un lente y un láser que la recorre. El título va
// a la vista, como en las demás.
//
// Sale dos veces: en la página principal, justo después de su producto, con lo esencial y un
// botón que lleva al detalle; y en el detalle, primera entre las funciones, con todo.

import { h, s, dosCifras } from './dom.js';
import { icono } from './iconos.js';
import { t } from './idioma.js';
import { destape, escalonar } from './destape.js';
import { galeria } from './capturas.js';
import { crearVisual } from './visuales.js';

/** La marca: el ojo de Horus dentro del lente de una cámara. Es la misma que lleva en FRIGO. */
function marca() {
  return s(
    'svg',
    { class: 'esp-lente', viewBox: '0 0 48 48', 'aria-hidden': 'true' },
    s('circle', { class: 'esp-lente__aro', cx: 24, cy: 24, r: 21.5 }),
    // El iris no va en el centro del lente: el ojo deja lugar abajo para la lágrima y la espiral.
    s('circle', { class: 'esp-lente__halo', cx: 21.5, cy: 22.9, r: 7 }),
    s('circle', { class: 'esp-lente__iris', cx: 21.5, cy: 22.9, r: 4 }),
    // La ceja, el ojo con su línea hacia la sien, la lágrima y la espiral.
    s('path', {
      class: 'esp-lente__ojo',
      d:
        'M8.5 17.5C14 11.5 28 9.5 38.5 15.5' +
        'M9.5 23.5C14.5 17.5 26 16 33 21.5L41 22' +
        'M9.5 23.5C15 28.5 26 29.5 33 21.5' +
        'M19 28.6V37.2' +
        'M25.5 28.8C27.5 33.5 31.5 37 36 35C38.5 33.8 37.8 30.2 35 30.6C33.2 30.9 33 33 34.6 33.2',
    }),
  );
}

/**
 * @param {object} especial  el bloque `especial` del producto
 * @param {object} [opciones]
 * @param {number} [opciones.orden]   su lugar entre las tapas que la rodean
 * @param {boolean} [opciones.asoma]  se pinta por primera vez (no por un cambio de idioma)
 * @param {(tapa: ReturnType<typeof destape>) => void} [opciones.verMas]
 *        Si viene, es la de la página principal: guarda lo esencial y un botón que llama a
 *        `verMas` para ir al detalle, donde está todo. Recibe la tapa: quien la abre necesita
 *        saber si está a pantalla completa.
 */
export function tapaEspecial(especial, { orden = 0, asoma = true, verMas } = {}) {
  const resumida = Boolean(verMas);

  const etapas = h(
    'ol',
    { class: 'etapas', 'aria-label': t('especial.etapas') },
    especial.etapas.map((etapa, n) =>
      h(
        'li',
        { class: n < especial.etapaActual ? 'hecha' : null },
        h('span', { text: dosCifras(n + 1) }),
        etapa,
        n < especial.etapaActual && h('span', { class: 'oculto', text: t('especial.cumplida') }),
      ),
    ),
  );

  const texto = escalonar([
    h('p', { class: 'rotulo', text: especial.tipo }),
    // En la página principal su nombre va a la altura de los de los productos.
    h(resumida ? 'h3' : 'h4', { class: 'esp-nombre neon', text: especial.nombre }),
    h('p', { class: 'esp-lema', text: especial.lema }),
    h('p', { class: 'esp-bajada', text: especial.bajada }),
    !resumida && h('ul', { class: 'puntos' }, especial.puntos.map((punto) => h('li', { text: punto }))),
    h('p', { class: 'esp-nota', text: especial.nota }),
    h('div', { class: 'esp-estado' }, h('p', { class: 'rotulo', text: especial.estado }), etapas),
    resumida &&
      h(
        'button',
        { class: 'boton', type: 'button', on: { click: () => verMas(tapa) } },
        t('especial.verMas'),
        icono('flecha', 'flecha'),
      ),
  ]);
  // Al costado, la cámara en vivo; en el detalle, además, el panel de ejemplo.
  const lado = escalonar([crearVisual('vision'), !resumida && galeria(especial.capturas)]);

  const tapa = destape({
    // Lo que anuncia el botón de la tapa: el título entero.
    pregunta: `${especial.nombre}: ${especial.lema}`,
    // A pantalla completa el título ya va adentro, en grande: la barra pregunta, como las demás.
    titular: t('especial.titular', { nombre: especial.nombre }),
    tapaPropia: [
      h('span', { class: 'esp-hoja esp-hoja--izq', 'aria-hidden': 'true' }),
      h('span', { class: 'esp-hoja esp-hoja--der', 'aria-hidden': 'true' }),
      h(
        'span',
        { class: 'esp-centro', 'aria-hidden': 'true' },
        marca(),
        h('span', { class: 'esp-sobre', text: especial.tipo }),
        h('span', { class: 'esp-titulo neon', text: especial.nombre }),
        h('span', { class: 'esp-subtitulo', text: especial.lema }),
        h(
          'span',
          { class: 'esp-pista' },
          h('span', { class: 'solo-mouse', text: t('tapa.pistaMouse') }),
          h('span', { class: 'solo-tactil', text: t('tapa.pistaTactil') }),
        ),
      ),
      h('span', { class: 'esp-laser', 'aria-hidden': 'true' }),
    ],
    contenido: h(
      'div',
      { class: resumida ? 'esp-cuerpo esp-cuerpo--resumen' : 'esp-cuerpo' },
      h('div', { class: 'esp-texto' }, texto),
      h('div', { class: 'esp-lado' }, lado),
    ),
    // En el detalle ocupa todo el ancho de la rejilla, como las funciones con capturas.
    clase: resumida ? 'destape--especial acento-verde' : 'destape--especial destape--ancho acento-verde',
    orden,
    asoma,
  });
  return tapa;
}
