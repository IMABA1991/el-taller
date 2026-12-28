// Escena isométrica del taller: el lugar (pieza, local, galpón, planta) con las máquinas, los muebles y la gente.
// Cada cosa se toca y abre su menú (ver main.js). Las imágenes están en assets/iso/.
import { MAQUINAS, PRODUCTOS, NOMBRES_FEMENINOS, MESES, SEMANAS_POR_ANIO } from './data.js';

const RUTA = 'assets/iso/';
const EXT = '.webp'; // v0.44: las imágenes van en WebP (pesan menos); los PNG originales quedan en el repositorio
// Tamaño de cada imagen (ancho, alto) en píxeles
const TAM = {
  'iso-bordado': [600, 527], 'iso-interplanetaria': [600, 552], 'iso-cajas': [385, 506], 'iso-calandra': [600, 580], 'iso-celular': [383, 571],
  'iso-corcho': [420, 559], 'iso-costura': [600, 527], 'iso-empleada': [246, 675], 'iso-empleado': [297, 669],
  'iso-gorras': [557, 659], 'iso-lelo': [219, 676], 'iso-pc': [548, 558], 'iso-plancha1m': [600, 682],
  'iso-plancha30': [557, 659], 'iso-puerta': [261, 547], 'iso-tazas': [557, 660], 'iso-vos-hombre': [217, 662],
  'iso-vos-mujer': [238, 675], 'iso-cliente-hombre': [228, 610], 'iso-cliente-mujer': [203, 607],
  'lugar-casa': [824, 679], 'lugar-chico': [808, 673], 'lugar-galpon': [837, 698], 'lugar-grande': [828, 682], 'lugar-planta': [832, 689], 'lugar-planta-grande': [832, 689],
};
const LUGARES = { casa: 'lugar-casa', chico: 'lugar-chico', grande: 'lugar-grande', galpon: 'lugar-galpon', planta: 'lugar-planta', plantaGrande: 'lugar-planta-grande' };
export const lugarDe = (e) => LUGARES[e?.local] || LUGARES.casa;

// El piso de los cinco lugares ocupa casi el mismo rombo: atrás (B), izquierda (L), derecha (R) y adelante (F).
const PISO = { B: [400, 305], L: [28, 472], R: [786, 470], F: [404, 640] };
// Un punto del piso: u va del rincón del fondo (B) hacia la derecha (R); v, del rincón hacia la izquierda (L).
function punto(u, v) {
  const { B, L, R, F } = PISO;
  const x = B[0] + u * (R[0] - B[0]) + v * (L[0] - B[0]) + u * v * (F[0] - R[0] - L[0] + B[0]);
  const y = B[1] + u * (R[1] - B[1]) + v * (L[1] - B[1]) + u * v * (F[1] - R[1] - L[1] + B[1]);
  return [x, y];
}

// Alto de cada cosa en la escena (el lugar mide unos 830 de ancho)
const ALTO = {
  tazas: 132, gorras: 132, plancha30: 132, plancha1m: 146, calandra: 140, costura: 116, bordado: 124, interplanetaria: 150,
  pc: 104, celular: 44, cajas: 70, puerta: 205, corcho: 130, persona: 128,
};
const IMG_MAQ = { tazas: 'iso-tazas', gorras: 'iso-gorras', plancha30: 'iso-plancha30', plancha1m: 'iso-plancha1m', calandra: 'iso-calandra', costura: 'iso-costura', bordado: 'iso-bordado', interplanetaria: 'iso-interplanetaria' };

function escapar(t) {
  return String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

// Una imagen apoyada en el piso: (x, y) es el punto del piso donde apoya (abajo al centro).
function pieza(nombre, x, y, alto, { clase = '', espejo = false, subir = 0 } = {}) {
  const [w0, h0] = TAM[nombre];
  const ancho = (alto * w0) / h0;
  const x0 = x - ancho / 2;
  const y0 = y - alto * 0.95 - subir;
  const t = espejo ? ` transform="translate(${(2 * x).toFixed(1)},0) scale(-1,1)"` : '';
  return { svg: `<image href="${RUTA}${nombre}${EXT}" x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${ancho.toFixed(1)}" height="${alto.toFixed(1)}"${clase ? ` class="${clase}"` : ''}${t}/>`, caja: [x0, y0, ancho, alto] };
}

function alerta(x, y) {
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})" class="esc-alerta"><circle r="15" fill="#e74c3c" stroke="#fff" stroke-width="3"/><text y="8" font-size="22" font-weight="800" text-anchor="middle" fill="#fff">!</text></g>`;
}

// Máquinas que se ven: las que tenés y las que podés comprar (en gris, con un "+").
// Para no llenar el taller, de las que no tenés se ven solo las dos próximas.
export function maquinasDeLaEscena(e, { fantasmas = true, enPais = false } = {}) {
  const proximas = Object.keys(MAQUINAS).filter((m) => !e.maquinas[m] && (!MAQUINAS[m].desdePais || enPais) && (!MAQUINAS[m].desdeEspacio || e.espacio?.fase === 'noticia')).slice(0, 2);
  return Object.keys(MAQUINAS).filter((m) => e.maquinas[m] || (fantasmas && proximas.includes(m)));
}

// Número pseudoazaroso estable (para que la gente no salte de lugar en cada pantalla)
function azar(i, k = 1) {
  const s = Math.sin((i + 1) * 12.9898 * k + 78.233) * 43758.5453;
  return s - Math.floor(s);
}

// ---------- Taller vivo (v0.44) ----------
// El clima de la semana: sale de la semilla de la partida y de la semana, así es siempre el mismo al volver a la pantalla.
// Es solo para ver: no cambia ningún número del juego.
const CLIMAS = {
  verano: { temp: [24, 36], tipos: [['sol', 0.6], ['nubes', 0.25], ['lluvia', 0.15]] },
  otoño: { temp: [12, 24], tipos: [['sol', 0.4], ['nubes', 0.35], ['lluvia', 0.25]] },
  invierno: { temp: [2, 15], tipos: [['sol', 0.35], ['nubes', 0.4], ['lluvia', 0.25]] },
  primavera: { temp: [15, 27], tipos: [['sol', 0.55], ['nubes', 0.3], ['lluvia', 0.15]] },
};
const ICONO_CLIMA = { sol: '☀️', nubes: '⛅', lluvia: '🌧️', frio: '🥶' };

function estacionDe(semana) {
  let enAnio = ((semana - 1) % SEMANAS_POR_ANIO) + 1;
  for (const m of MESES) { if (enAnio <= m.semanas) return m.estacion; enAnio -= m.semanas; }
  return 'verano';
}

// { tipo: 'sol'|'nubes'|'lluvia'|'frio', temp, icono, estacion }. dia (0 a 6) cambia un poco el clima en la semana animada.
export function climaDeLaSemana(e, dia = null) {
  const estacion = estacionDe(e.semana || 1);
  const c = CLIMAS[estacion] || CLIMAS.verano;
  const base = ((e.semilla || 7) % 9973) + (e.semana || 1) * 31 + (dia ?? 0) * 7;
  let r = azar(base, 1.7);
  let tipo = c.tipos[c.tipos.length - 1][0];
  for (const [t, p] of c.tipos) { if (r < p) { tipo = t; break; } r -= p; }
  const temp = Math.round(c.temp[0] + azar(base, 2.3) * (c.temp[1] - c.temp[0]));
  if (estacion === 'invierno' && temp <= 6 && tipo !== 'lluvia') tipo = 'frio';
  return { tipo, temp, icono: ICONO_CLIMA[tipo], estacion };
}

// La luz del momento: un velo de color sobre la escena (mañana, tarde, noche) y el clima.
// momento: 'domingo' (mañana), 'sabado' (tarde), o un número de 0 a 6 (el día, en la semana animada).
export function luzDe(clima, momento) {
  const tarde = momento === 'sabado' || momento === 5 || momento === 6;
  const manana = momento === 'domingo' || momento === 0 || momento === 1;
  let color = '#ffffff';
  let opacidad = 0;
  if (tarde) { color = '#ff9a3c'; opacidad = 0.13; }
  else if (manana) { color = '#ffe7b0'; opacidad = 0.08; }
  if (clima.tipo === 'lluvia') { color = '#5c6f8f'; opacidad = 0.2; }
  else if (clima.tipo === 'nubes') { color = '#8a97ad'; opacidad = Math.max(opacidad, 0.1); }
  else if (clima.tipo === 'frio') { color = '#6fa6e0'; opacidad = 0.14; }
  return { color, opacidad };
}

// Dónde están las cosas en la escena (en unidades del dibujo): para la semana animada (js/vivo.js).
export function posicionesEscena(e) {
  const lugar = LUGARES[e.local] || LUGARES.casa;
  const [ancho, alto] = TAM[lugar];
  return {
    ancho, alto,
    puerta: punto(0.04, 0.92), mostrador: punto(0.66, 0.3), pc: punto(0.74, 0.16), cajas: punto(0.55, 0.12),
    calle: punto(-0.08, 1.08), centro: punto(0.55, 0.6),
    punto,
  };
}

// Clientes (v0.44): dibujos propios (iso-cliente-*). Si alguno falta, se usa el empleado con otro color.
const CLIENTES = [['iso-cliente-hombre', 'hombre'], ['iso-cliente-mujer', 'mujer']].filter(([n]) => TAM[n]);
export const SPRITE_CLIENTE = {
  hombre: TAM['iso-cliente-hombre'] ? 'iso-cliente-hombre' : 'iso-empleado',
  mujer: TAM['iso-cliente-mujer'] ? 'iso-cliente-mujer' : 'iso-empleada',
  alto: ALTO.persona, tam: TAM, ruta: RUTA, ext: EXT, propios: CLIENTES.length === 2,
};

// Dónde trabaja cada uno: operarios frente a las máquinas, costureros y bordadores en sus estaciones,
// vendedores y Recursos Humanos cerca de la PC. Los demás pasean.
const MAQ_DE_PUESTO = { costurero: ['costura'], bordador: ['bordado'] };
function puestoDeTrabajo(x, maquinasTiene, i) {
  const enPC = ['vendedor', 'rrhh'].includes(x.puesto);
  if (enPC) return { cerca: 'pc', k: i };
  const lista = MAQ_DE_PUESTO[x.puesto] ? MAQ_DE_PUESTO[x.puesto].filter((m) => maquinasTiene.includes(m)) : maquinasTiene.filter((m) => !['costura', 'bordado', 'interplanetaria'].includes(m) || x.esLelo);
  if (x.puesto === 'disenador' || !lista.length) return null;
  return { cerca: lista[i % lista.length], k: Math.floor(i / lista.length) };
}

// opciones: zona elegida, alertas (Set de zonas con ❗), fantasmas (máquinas por comprar), enPais.
// v0.44: momento ('domingo' | 'sabado' | 0-6), activas (Set de máquinas con producción), clientes (cuántos esperan en la puerta), vivo (id del SVG, para animarlo).
export function escenaTaller(e, { zona = null, alertas = new Set(), fantasmas = false, enPais = false, interactiva = false, contratar = false, momento = 'domingo', activas = new Set(), clientes = 0, vivo = null } = {}) {
  const lugar = LUGARES[e.local] || LUGARES.casa;
  const [LW, LH] = TAM[lugar];
  const titulo = e.nombreTaller || (e.origen?.municipio ? `Taller · ${e.origen.municipio}` : 'Tu taller');
  const cosas = []; // { prof, svg } — se dibujan de atrás para adelante
  const zonaAttr = (id) => (interactiva ? ` data-zona="${id}" class="zona${zona === id ? ' elegida' : ''}"` : '');
  const agregar = (id, u, v, html, caja, extra = '') => {
    const marca = alertas.has(id) ? alerta(caja[0] + caja[2] * 0.5, caja[1] - 4) : '';
    cosas.push({ prof: u + v, svg: `<g${zonaAttr(id)}>${html}${extra}${marca}</g>` });
  };

  // Máquinas: en fila contra la pared izquierda (y una segunda fila si son más de 4)
  const maquinas = maquinasDeLaEscena(e, { fantasmas, enPais });
  const posMaq = {};
  maquinas.forEach((m, i) => {
    const fila = Math.floor(i / 3);
    const k = i % 3;
    const u = [0.15, 0.4, 0.63][fila] ?? 0.63;
    const v = [0.3, 0.58, 0.86][k];
    const [x, y] = punto(u, v);
    const tiene = e.maquinas[m];
    const p = pieza(IMG_MAQ[m], x, y, ALTO[m], { clase: tiene ? 'esc-maquina' : 'esc-fantasma' });
    const mas = tiene ? '' : `<g transform="translate(${x.toFixed(1)},${(p.caja[1] + p.caja[3] * 0.45).toFixed(1)})"><circle r="17" fill="#fff" stroke="#1f2a44" stroke-width="3"/><text y="9" font-size="26" font-weight="800" text-anchor="middle" fill="#1f2a44">+</text></g>`;
    // v0.44: la máquina que trabaja esta semana tiembla un poco y larga vapor
    const trabaja = tiene && activas.has(m);
    const vapor = trabaja ? [0, 1, 2].map((j) => `<circle cx="${(x - 14 + j * 14).toFixed(1)}" cy="${(p.caja[1] + 8).toFixed(1)}" r="${9 + j * 2}" fill="#fff" class="esc-vapor" style="animation-delay:${(j * 0.6 + azar(i, 9)).toFixed(2)}s"/>`).join('') : '';
    const cuerpo = trabaja ? `<g class="esc-trabaja" style="animation-delay:-${azar(i, 8).toFixed(2)}s">${p.svg}</g>` : p.svg;
    posMaq[m] = [x, y, u, v];
    agregar(m, u, v, cuerpo, p.caja, `${mas}<g data-vapor="${m}">${vapor}</g>`);
  });

  // Muebles que se tocan
  {
    const [x, y] = punto(0.74, 0.16);
    const p = pieza('iso-pc', x, y, ALTO.pc);
    agregar('pc', 0.74, 0.16, p.svg, p.caja);
  }
  {
    const [x, y] = punto(0.93, 0.2);
    const p = pieza('iso-celular', x, y, ALTO.celular, { subir: 0 });
    agregar('celular', 0.93, 0.2, p.svg, p.caja);
  }
  {
    // El corcho, colgado en la pared derecha (arriba de la PC)
    const [x, y] = punto(0.8, 0.0);
    const p = pieza('iso-corcho', x, y, ALTO.corcho, { espejo: true, subir: 140 });
    cosas.push({ prof: -1, svg: `<g${zonaAttr('corcho')}>${p.svg}${alertas.has('corcho') ? alerta(p.caja[0] + p.caja[2] * 0.8, p.caja[1] + 10) : ''}</g>` });
  }
  {
    // La puerta, en la pared izquierda, adelante
    const [x, y] = punto(0.0, 0.9);
    const p = pieza('iso-puerta', x + 6, y, ALTO.puerta);
    cosas.push({ prof: 0.5, svg: `<g${zonaAttr('puerta')}>${p.svg}${alertas.has('puerta') ? alerta(p.caja[0] + p.caja[2] * 0.7, p.caja[1] + 10) : ''}</g>` });
  }
  {
    // Cajas (v0.44): una pila que crece con el stock (de 1 a 6 cajas), en vez de una caja que se agranda
    const stock = Object.keys(PRODUCTOS).reduce((t, id) => t + (e.stock[id] || 0), 0);
    const n = stock ? Math.min(6, 1 + Math.floor(Math.log2(1 + stock / 4))) : 1;
    const lugares = [[0.55, 0.12, 0], [0.6, 0.06, 0], [0.5, 0.06, 0], [0.555, 0.09, 30], [0.61, 0.13, 0], [0.575, 0.07, 58]];
    let html = '';
    let caja = null;
    lugares.slice(0, n).forEach(([u, v, subir], j) => {
      const [x, y] = punto(u, v);
      const p = pieza('iso-cajas', x, y, 58, { clase: stock ? '' : 'esc-vacio', subir });
      html += p.svg;
      if (!caja || p.caja[1] < caja[1]) caja = p.caja;
      void j;
    });
    agregar('cajas', 0.55, 0.12, `<g data-cajas="1">${html}</g>`, caja);
  }

  // Gente: vos, Lelo y una persona por empleado, paseando por el medio del piso
  const emps = e.equipo.empleados.filter((x) => !x.esLelo);
  const lelo = e.equipo.empleados.some((x) => x.esLelo);
  const total = 1 + (lelo ? 1 : 0) + emps.length;
  const esc = total <= 8 ? 1 : total <= 20 ? 0.82 : 0.66;
  const tiene = maquinas.filter((m) => e.maquinas[m]);
  const persona = (nombre, i, id, { etiqueta = '', fijo = null, grande = 1, trabajo = null } = {}) => {
    let u = fijo ? fijo[0] : 0.4 + azar(i, 1) * 0.42;
    let v = fijo ? fijo[1] : 0.4 + azar(i, 2) * 0.55;
    // v0.44: el que tiene puesto se para frente a su máquina (o cerca de la PC) y trabaja ahí
    if (!fijo && trabajo) {
      const pm = trabajo.cerca === 'pc' ? [0, 0, 0.66, 0.24] : posMaq[trabajo.cerca];
      if (pm) {
        u = Math.min(0.97, pm[2] + 0.11 + (trabajo.k % 3) * 0.05 + azar(i, 6) * 0.03);
        v = Math.min(0.98, pm[3] + (trabajo.cerca === 'pc' ? 0.1 + (trabajo.k % 4) * 0.08 : ((trabajo.k % 3) - 1) * 0.07 + azar(i, 7) * 0.03));
      }
    }
    const [x, y] = punto(u, v);
    const p = pieza(nombre, x, y, ALTO.persona * (fijo ? Math.max(esc, 0.9) * grande : esc));
    const paso = fijo ? 0 : trabajo ? (azar(i, 3) - 0.5) * 10 : (azar(i, 3) - 0.5) * 60;
    const flecha = etiqueta ? `<path d="M${x - 9},${p.caja[1] - 22} h18 l-9,11z" fill="#f5c518" stroke="#1d2433" stroke-width="2" class="esc-latido"/>` : '';
    cosas.push({
      prof: u + v + 0.01,
      svg: `<g${zonaAttr(id)}><g class="esc-pasea" style="--dx:${paso.toFixed(0)}px;--dy:${(paso * 0.5).toFixed(0)}px;--t:${(3.5 + azar(i, 4) * 3).toFixed(1)}s;animation-delay:-${(azar(i, 5) * 4).toFixed(1)}s">${p.svg}${flecha}</g></g>`,
    });
  };
  const porPuesto = {};
  emps.forEach((x, i) => {
    const mujer = (x.genero || (NOMBRES_FEMENINOS.includes(x.nombre) ? 'mujer' : 'hombre')) === 'mujer';
    const k = (porPuesto[x.puesto] = (porPuesto[x.puesto] ?? -1) + 1);
    const faltando = x.falta || x.ausente;
    persona(mujer ? 'iso-empleada' : 'iso-empleado', i + 2, 'equipo', { trabajo: faltando ? null : puestoDeTrabajo(x, tiene, k) });
  });
  if (lelo) persona('iso-lelo', 1, 'equipo', { trabajo: enPais ? null : puestoDeTrabajo({ puesto: 'operario', esLelo: true }, tiene, 0) });
  // v0.44: clientes esperando en la puerta (el sábado, según cuántos pedidos hay)
  for (let j = 0; j < Math.min(3, clientes); j++) {
    const [u, v] = [0.1 + j * 0.07, 0.86 - j * 0.05];
    const [x, y] = punto(u, v);
    const nombre = azar(j, 11) < 0.5 ? SPRITE_CLIENTE.mujer : SPRITE_CLIENTE.hombre;
    const p = pieza(nombre, x, y, ALTO.persona * esc * 0.96, { clase: `esc-cliente c${j % 3}${SPRITE_CLIENTE.propios ? ' propio' : ''}` });
    cosas.push({ prof: u + v + 0.01, svg: `<g class="esc-pasea" style="--dx:4px;--dy:-2px;--t:${(1.6 + j * 0.4).toFixed(1)}s">${p.svg}</g>` });
  }
  // Un candidato en gris adelante, con un "+": tocándolo se abre Equipo (contratar). Está siempre que haya lugar.
  if (contratar && interactiva) {
    const [u, v] = [0.62, 0.96];
    const [x, y] = punto(u, v);
    const p = pieza('iso-empleado', x, y, ALTO.persona, { clase: 'esc-fantasma' });
    const yMas = p.caja[1] + p.caja[3] * 0.4;
    const mas = `<g transform="translate(${x.toFixed(1)},${yMas.toFixed(1)})"><circle r="17" fill="#fff" stroke="#1f2a44" stroke-width="3"/><text y="9" font-size="26" font-weight="800" text-anchor="middle" fill="#1f2a44">+</text></g>`;
    const cartel = `<text x="${x.toFixed(1)}" y="${(p.caja[1] - 8).toFixed(1)}" font-size="24" font-weight="800" text-anchor="middle" fill="#1d2433" stroke="#fff" stroke-width="6" paint-order="stroke">Contratar</text>`;
    cosas.push({ prof: u + v + 0.02, svg: `<g${zonaAttr('equipo')}>${p.svg}${mas}${cartel}</g>` });
  }
  // Vos, en la esquina de la derecha, mirando todo
  persona(e.genero === 'mujer' ? 'iso-vos-mujer' : 'iso-vos-hombre', 0, 'vos', { etiqueta: 'Vos', fijo: [0.94, 0.5], grande: 1.08 });
  const alertaGente = alertas.has('equipo') ? (() => { const [x, y] = punto(0.95, 0.95); return alerta(x, y - 150); })() : '';

  cosas.sort((a, b) => a.prof - b.prof);
  const cansado = e.cansancio >= 70 ? (() => { const [x, y] = punto(0.42, 0.36); return `<text x="${x}" y="${y - 150}" font-size="30" class="esc-zzz">💦</text>`; })() : '';

  // v0.44: la luz del momento y el clima de la semana
  const clima = climaDeLaSemana(e, typeof momento === 'number' ? momento : null);
  const luz = luzDe(clima, momento);
  const chip = `<g class="esc-clima" transform="translate(${LW - 162},12)"><rect width="150" height="52" rx="26" fill="#fff" fill-opacity=".9" stroke="#1d2433" stroke-opacity=".15"/><text x="75" y="36" font-size="30" font-weight="800" text-anchor="middle" fill="#1d2433" data-clima-texto="1">${clima.icono} ${clima.temp}°</text></g>`;
  // La lluvia cae afuera: arriba de las paredes (el cielo del dibujo)
  const cielo = `<clipPath id="cielo-${vivo || 'esc'}"><polygon points="0,0 ${LW},0 ${LW},${(LH * 0.2).toFixed(0)} ${(LW * 0.49).toFixed(0)},6 0,${(LH * 0.24).toFixed(0)}"/></clipPath>`;
  const lluvia = clima.tipo === 'lluvia' ? `${cielo}<g class="esc-lluvia" clip-path="url(#cielo-${vivo || 'esc'})" aria-hidden="true">${Array.from({ length: 26 }, (_, j) => `<line x1="${(azar(j, 12) * LW).toFixed(0)}" y1="${(-30 - azar(j, 13) * 120).toFixed(0)}" x2="${(azar(j, 12) * LW - 8).toFixed(0)}" y2="${(-2 - azar(j, 13) * 120).toFixed(0)}" style="animation-delay:-${(azar(j, 14) * 1.2).toFixed(2)}s"/>`).join('')}</g>` : '';
  const id = vivo ? ` id="${vivo}"` : '';

  return `<svg${id} class="escena iso${interactiva ? ' interactiva' : ''}" viewBox="0 0 ${LW} ${LH}" role="img" aria-label="Tu taller: ${escapar(titulo)}, con ${maquinas.filter((m) => e.maquinas[m]).length} máquinas y ${emps.length} empleados. Clima: ${clima.temp} grados" xmlns="http://www.w3.org/2000/svg">
    <image href="${RUTA}${lugar}${EXT}" x="0" y="0" width="${LW}" height="${LH}"/>
    ${cosas.map((c) => c.svg).join('')}
    ${alertaGente}${cansado}
    <rect class="esc-luz" x="0" y="0" width="${LW}" height="${LH}" fill="${luz.color}" opacity="${luz.opacidad}" pointer-events="none" style="mix-blend-mode:multiply"/>
    ${lluvia}<g class="esc-capa-viva" data-capa="1"></g>${chip}
    <g transform="translate(14,${LH - 14})"><text font-size="24" font-weight="800" fill="#1d2433" stroke="#fff" stroke-width="6" paint-order="stroke">${escapar(titulo).slice(0, 40)}</text></g>
  </svg>`;
}
