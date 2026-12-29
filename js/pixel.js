// Taller en pixel art visto desde arriba (v0.46). Las imágenes las hizo Gemini (ver docs/PROMPTS-ARCHIVO.md)
// y el juego las acomoda: la pieza de fondo, las máquinas, las cajas y la gente.
// Por ahora es la ciudad: la casa y el local chico con las máquinas de tazas y gorras.
// Con otras máquinas o lugares se sigue viendo el taller isométrico (js/escena.js) hasta que se dibujen.
import { NOMBRES_FEMENINOS } from './data.js';
import { climaDeLaSemana } from './escena.js';

const RUTA = 'assets/pixel/';
export const ANCHO = 240; // la pieza mide 240 x 202 "píxeles" del dibujo
export const ALTO = 202;

const LUGARES = { casa: 'lugar-casa', chico: 'lugar-chico' };
const MAQUINAS_PIXEL = ['tazas', 'gorras'];
// Cómo está armada cada pieza (en píxeles del dibujo de 240 x 202):
// maq: dónde va cada máquina (centro de abajo) y su ancho; zonas: rectángulos que se tocan [x, y, ancho, alto, nombre];
// cajas: dónde se apilan; pos: lugares para la gente y los efectos; vendedor/operario/otros/contratar: dónde se paran.
const LAYOUT = {
  casa: {
    maq: { tazas: [46, 108, 62], gorras: [46, 150, 62] },
    zonas: { corcho: [72, 4, 44, 30, 'Corcho'], pc: [164, 80, 38, 34, 'PC'], celular: [148, 92, 14, 14, 'Celular'], puerta: [104, 180, 34, 22, 'Puerta'] },
    cajas: { area: [0, 160, 50, 42], pilas: [[20, 194], [36, 196], [20, 180], [36, 182], [28, 168]], alerta: [40, 164], etiqueta: [28, 160] },
    pos: { vos: [112, 128], puerta: [121, 200], pc: [182, 96], centro: [110, 150], cama: [100, 152], sentado: [176, 128] },
    vendedor: [178, 132], operario: [86, 112], otros: [140, 168], contratar: [204, 182], lelo: [150, 160],
  },
  chico: {
    maq: { tazas: [46, 118, 58], gorras: [46, 162, 58] },
    zonas: { corcho: [86, 12, 30, 20, 'Cartel'], pc: [204, 70, 30, 22, 'PC'], celular: [194, 108, 18, 20, 'Celular'], puerta: [132, 152, 36, 30, 'Puerta'] },
    cajas: { area: [214, 146, 26, 30], pilas: [[226, 172], [226, 160], [214, 172], [214, 160], [220, 150]], alerta: [234, 148], etiqueta: [222, 144] },
    pos: { vos: [120, 118], puerta: [150, 182], pc: [216, 82], centro: [120, 140], cama: [110, 150], sentado: [182, 118] },
    vendedor: [180, 100], operario: [84, 120], otros: [110, 160], contratar: [100, 170], lelo: [150, 134],
  },
};
export const layoutDe = (e) => LAYOUT[e?.local] || LAYOUT.casa;
export const POS = LAYOUT.casa.pos;

// La ciudad se ve en pixel art mientras estés en la casa o el local chico y solo tengas máquinas de tazas y gorras
export function usaPixel(e, enPais = false) {
  if (!e || enPais || !LUGARES[e.local]) return false;
  return Object.keys(e.maquinas || {}).every((m) => !e.maquinas[m] || MAQUINAS_PIXEL.includes(m));
}

const pct = (v, total) => `${((v / total) * 100).toFixed(2)}%`;

// Una figura parada en (x, y) = el centro de sus pies, con un alto en píxeles del dibujo
export function figura(nombre, x, y, alto, { clase = '', zona = null, extra = '', estilo = '' } = {}) {
  const z = zona ? ` data-zona="${zona}"` : '';
  return `<span class="px-fig ${clase}"${z} style="left:${pct(x, ANCHO)};top:${pct(y, ALTO)};height:${pct(alto, ALTO)};${estilo}"><img src="${RUTA}${nombre}.png" alt="" draggable="false">${extra}</span>`;
}

function marca(x, y) {
  return `<span class="px-alerta" style="left:${pct(x, ANCHO)};top:${pct(y, ALTO)}">!</span>`;
}

function etiqueta(texto, x, y, elegida) {
  return `<span class="px-etiqueta${elegida ? ' elegida' : ''}" style="left:${pct(x, ANCHO)};top:${pct(y, ALTO)}">${texto}</span>`;
}

const sprite = (x) => {
  const mujer = (x.genero || (NOMBRES_FEMENINOS.includes(x.nombre) ? 'mujer' : 'hombre')) === 'mujer';
  return mujer ? 'pj-empleada' : 'pj-empleado';
};

// La luz según el momento: amanecer, día, tarde, noche (y el clima, si está nublado o llueve)
export function luzPixel(momento, clima) {
  const L = {
    amanecer: ['#ffbfa8', 0.45], dia: ['#ffffff', 0], tarde: ['#ff9a50', 0.5], noche: ['#3c468c', 0.78],
  }[momento] || ['#ffffff', 0];
  let [color, op] = L;
  if (momento === 'dia' && clima?.tipo === 'lluvia') { color = '#7d8aa3'; op = 0.35; }
  else if (momento === 'dia' && clima?.tipo === 'nubes') { color = '#a9b3c4'; op = 0.2; }
  return { color, op };
}

// opciones: zona (elegida), alertas (Set), fantasmas (máquinas por comprar), interactiva, contratar,
// momento ('dia' | 'tarde'...), activas (Set de máquinas que producen), vivo (id del contenedor), sinVos
export function escenaPixel(e, { zona = null, alertas = new Set(), fantasmas = false, interactiva = false, contratar = false, momento = 'dia', activas = new Set(), vivo = null, sinVos = false, clima = null } = {}) {
  const fondo = LUGARES[e.local] || LUGARES.casa;
  const L = layoutDe(e);
  const z = (id) => (interactiva ? id : null);
  let html = '';
  const etiquetas = [];
  // Máquinas: las que tenés, y en gris la próxima (si se muestran las de comprar)
  const proxima = MAQUINAS_PIXEL.find((m) => !e.maquinas[m]);
  for (const m of MAQUINAS_PIXEL) {
    const tiene = e.maquinas[m];
    if (!tiene && !(fantasmas && m === proxima)) continue;
    const [x, y, ancho] = L.maq[m];
    const alto = ancho * 0.9;
    const mas = tiene ? '' : '<span class="px-mas">+</span>';
    const vapor = tiene && activas.has(m) ? '<span class="px-vapor">💨</span>' : '';
    html += `<span class="px-maq${tiene ? '' : ' fantasma'}${activas.has(m) ? ' trabaja' : ''}${zona === m ? ' elegida' : ''}"${z(m) ? ` data-zona="${m}"` : ''} style="left:${pct(x, ANCHO)};top:${pct(y, ALTO)};width:${pct(ancho, ANCHO)}"><img src="${RUTA}maq-${m}.png" alt="" draggable="false">${mas}${vapor}</span>`;
    if (alertas.has(m)) html += marca(x + ancho / 2 - 4, y - alto + 4);
    etiquetas.push([m === 'tazas' ? 'Tazas' : 'Gorras', x, y - alto - 2, m]);
  }
  // Cajas: una pila que crece con el stock
  const stock = Object.values(e.stock || {}).reduce((t, n) => t + (n || 0), 0);
  const nCajas = stock ? Math.min(5, 1 + Math.floor(Math.log2(1 + stock / 5))) : 0;
  const C = L.cajas;
  let cajas = '';
  if (!nCajas) cajas = `<span class="px-caja vacia" style="left:${pct(C.pilas[0][0] - C.area[0], C.area[2])};top:${pct(C.pilas[0][1] - C.area[1], C.area[3])};width:${pct(16, C.area[2])}"><img src="${RUTA}caja.png" alt=""></span>`;
  C.pilas.slice(0, nCajas).forEach(([x, y]) => { cajas += `<span class="px-caja" style="left:${pct(x - C.area[0], C.area[2])};top:${pct(y - C.area[1], C.area[3])};width:${pct(17, C.area[2])}"><img src="${RUTA}caja.png" alt=""></span>`; });
  html += `<span class="px-grupo${zona === 'cajas' ? ' elegida' : ''}"${z('cajas') ? ' data-zona="cajas"' : ''} style="left:${pct(C.area[0], ANCHO)};top:${pct(C.area[1], ALTO)};width:${pct(C.area[2], ANCHO)};height:${pct(C.area[3], ALTO)}">${cajas}</span>`;
  if (alertas.has('cajas')) html += marca(...C.alerta);
  etiquetas.push(['Cajas', C.etiqueta[0], C.etiqueta[1], 'cajas']);

  // Objetos fijos de la pieza (PC, celular, corcho, puerta): un rectángulo que se toca
  for (const [id, [x, y, w, h, nombre]] of Object.entries(L.zonas)) {
    html += `<span class="px-zona${zona === id ? ' elegida' : ''}"${z(id) ? ` data-zona="${id}"` : ''} style="left:${pct(x, ANCHO)};top:${pct(y, ALTO)};width:${pct(w, ANCHO)};height:${pct(h, ALTO)}">${id === 'celular' ? '<span class="px-cel">📱</span>' : ''}</span>`;
    if (alertas.has(id)) html += marca(x + w - 2, y + 2);
    if (id !== 'celular') etiquetas.push([nombre, x + w / 2, id === 'puerta' ? y - 1 : y + h + 9, id]);
  }

  // La gente: operarios junto a las máquinas, vendedores cerca de la PC, los demás dando vueltas
  const emps = (e.equipo?.empleados || []).filter((x) => !x.falta && !x.esLelo);
  const ALTO_PJ = 24;
  let k = 0;
  emps.forEach((x, i) => {
    let px;
    if (x.puesto === 'vendedor') px = [L.vendedor[0] + (i % 2) * 16, L.vendedor[1] + (i % 3) * 6];
    else if (x.puesto === 'operario') px = [L.operario[0] + (k % 2) * 14, L.operario[1] + (k % 2) * (L.maq.gorras[1] - L.maq.tazas[1]) + Math.floor(k / 2) * 6];
    else px = [L.otros[0] + (i % 3) * 14, L.otros[1]];
    if (x.puesto === 'operario') k++;
    html += figura(sprite(x), px[0], px[1], ALTO_PJ, { zona: z('equipo'), clase: 'px-pj respira', estilo: `animation-delay:-${(i * 0.37) % 1.6}s` });
  });
  const lelo = (e.equipo?.empleados || []).some((x) => x.esLelo);
  if (lelo) html += figura('pj-lelo', L.lelo[0], L.lelo[1], ALTO_PJ, { zona: z('equipo'), clase: 'px-pj respira' });
  if (contratar && interactiva) {
    const [cx, cy] = L.contratar;
    html += figura('pj-empleado', cx, cy, ALTO_PJ, { zona: 'equipo', clase: 'px-pj fantasma', extra: '<span class="px-mas chico">+</span>' });
    etiquetas.push(['Contratar', cx, cy - 27, 'equipo']);
    if (alertas.has('equipo')) html += marca(cx + 6, cy - 26);
  } else if (alertas.has('equipo')) html += marca(L.pos.vos[0] + 18, L.pos.vos[1] - 28);
  // Vos
  if (!sinVos) {
    const [x, y] = L.pos.vos;
    const cansado = e.cansancio >= 70 ? '<span class="px-globito">💦</span>' : '';
    html += figura(e.genero === 'mujer' ? 'pj-vos-mujer' : 'pj-vos-hombre', x, y, ALTO_PJ + 1, { zona: z('vos'), clase: `px-pj px-vos respira${zona === 'vos' ? ' elegida' : ''}`, extra: `<span class="px-flecha">▼</span>${cansado}` });
    etiquetas.push(['Vos', x, y - 30, 'vos']);
  }

  const c = clima || climaDeLaSemana(e);
  const luz = luzPixel(momento, c);
  const etiq = interactiva ? etiquetas.map(([t, x, y, id]) => etiqueta(t, x, y, zona === id)).join('') : '';
  const id = vivo ? ` id="${vivo}"` : '';
  return `<div${id} class="escena px${interactiva ? ' interactiva' : ''}" role="img" aria-label="Tu taller, visto desde arriba" style="background-image:url(${RUTA}${fondo}.png);--luz-x:${pct(L.pos.pc[0], ANCHO)};--luz-y:${pct(L.pos.pc[1], ALTO)}">
    ${html}
    <span class="px-luz" style="background:${luz.color};opacity:${luz.op}"></span>
    <span class="px-noche-luz"${momento === 'noche' ? '' : ' hidden'}></span>
    <div class="px-capa" data-capa="1"></div>
    ${etiq}
    <span class="px-clima" data-clima-texto="1">${c.icono} ${c.temp}°</span>
  </div>`;
}
