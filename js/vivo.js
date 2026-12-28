// Taller vivo en la semana animada (v0.44): mientras pasan los días, en el taller entran clientes con sus pedidos,
// los que se van con Lelo salen enojados, los "me gusta" suben desde la PC, los desastres sacuden todo
// y la luz cambia de la mañana a la tarde. Es solo para ver: no cambia ningún número del juego.
import { posicionesEscena, SPRITE_CLIENTE, climaDeLaSemana, luzDe } from './escena.js';

const NS = 'http://www.w3.org/2000/svg';
const quieto = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function el(tag, attrs = {}, texto = null) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (texto !== null) n.textContent = texto;
  return n;
}

// Mueve un nodo SVG por una lista de puntos [x, y] (en unidades del dibujo), relativos a "origen" (donde se dibujó).
function caminar(nodo, puntos, ms, origen = puntos[0]) {
  if (quieto()) return Promise.resolve();
  const [x0, y0] = origen;
  const frames = puntos.map(([x, y], i) => ({ transform: `translate(${(x - x0).toFixed(1)}px, ${(y - y0).toFixed(1)}px)`, offset: i / (puntos.length - 1) }));
  try {
    const a = nodo.animate(frames, { duration: ms, easing: 'linear', fill: 'forwards' });
    return a.finished.catch(() => {});
  } catch {
    return Promise.resolve();
  }
}

// Vehículos del traslado (país): el avión no entra al taller; lo lleva un flete hasta el aeropuerto.
const VEHICULOS = { flete: ['mapa-camion', 400, 248], amigo: ['mapa-auto', 400, 208], avion: ['mapa-camion', 400, 248] };

// pais: en el país el taller no vende al público, así que no entran clientes: llegan sobres de los locales y salen los envíos.
export function animadorTaller(svg, e, { pais = false } = {}) {
  if (!svg) return null;
  const capa = svg.querySelector('[data-capa]');
  const luzRect = svg.querySelector('.esc-luz');
  const climaTexto = svg.querySelector('[data-clima-texto]');
  const pos = posicionesEscena(e);
  const alto = SPRITE_CLIENTE.alto * 0.95;
  let vivos = 0;
  let parado = false;

  const cliente = (enojado = false) => {
    if (parado || vivos >= 5) return;
    vivos++;
    const mujer = Math.random() < 0.5;
    const nombre = mujer ? SPRITE_CLIENTE.mujer : SPRITE_CLIENTE.hombre;
    const [w0, h0] = SPRITE_CLIENTE.tam[nombre];
    const ancho = (alto * w0) / h0;
    const [xs, ys] = enojado ? pos.mostrador : pos.calle;
    const g = el('g');
    const img = el('image', { href: `${SPRITE_CLIENTE.ruta}${nombre}${SPRITE_CLIENTE.ext}`, x: (xs - ancho / 2).toFixed(1), y: (ys - alto).toFixed(1), width: ancho.toFixed(1), height: alto.toFixed(1), class: `esc-cliente c${Math.floor(Math.random() * 3)}${SPRITE_CLIENTE.propios ? ' propio' : ''}` });
    g.appendChild(img);
    capa.appendChild(g);
    const ida = [pos.calle, pos.puerta, pos.centro, pos.mostrador];
    const vuelta = [...ida].reverse();
    const fin = () => { g.remove(); vivos--; };
    const darVuelta = () => img.setAttribute('transform', `translate(${(2 * xs).toFixed(1)},0) scale(-1,1)`); // mira para el otro lado al irse
    if (enojado) {
      g.appendChild(el('text', { x: xs, y: (ys - alto - 8).toFixed(1), 'font-size': 34, 'text-anchor': 'middle', class: 'vivo-globo' }, '😤'));
      darVuelta();
      caminar(g, vuelta, 2200, pos.mostrador).then(fin);
      return;
    }
    caminar(g, ida, 1900, pos.calle).then(() => {
      if (parado) return;
      const sobre = el('text', { x: pos.mostrador[0], y: (pos.mostrador[1] - alto - 6).toFixed(1), 'font-size': 30, 'text-anchor': 'middle', class: 'vivo-sube' }, '📩');
      capa.appendChild(sobre);
      setTimeout(() => sobre.remove(), 1500);
      setTimeout(() => { darVuelta(); caminar(g, vuelta, 1700, pos.calle).then(fin); }, 500); // se va por donde vino
    });
  };

  const subir = (x, y, texto, tam = 30) => {
    if (parado) return;
    const t = el('text', { x: x.toFixed(1), y: y.toFixed(1), 'font-size': tam, 'text-anchor': 'middle', class: 'vivo-sube' }, texto);
    capa.appendChild(t);
    setTimeout(() => t.remove(), 1500);
  };

  const flash = (color) => {
    if (quieto()) return;
    const r = el('rect', { x: 0, y: 0, width: pos.ancho, height: pos.alto, fill: color, class: 'vivo-flash', 'pointer-events': 'none' });
    capa.appendChild(r);
    setTimeout(() => r.remove(), 700);
  };

  // País: el vehículo del traslado estaciona adelante (en la vereda, abajo a la izquierda), se carga y sale.
  const viaje = (transporte = 'flete', aviso = false) => {
    if (parado || quieto()) return;
    const [nombre, w0, h0] = VEHICULOS[transporte] || VEHICULOS.flete;
    const ancho = 170;
    const alto = (ancho * h0) / w0;
    const [xp, yp] = [118, pos.alto - 34]; // dónde estaciona (el centro de abajo)
    const g = el('g');
    g.appendChild(el('image', { href: `assets/img/${nombre}.webp`, x: (xp - ancho / 2).toFixed(1), y: (yp - alto).toFixed(1), width: ancho, height: alto.toFixed(1) }));
    if (transporte === 'avion') g.appendChild(el('text', { x: xp + 40, y: (yp - alto - 6).toFixed(1), 'font-size': 30, 'text-anchor': 'middle' }, '✈️'));
    capa.appendChild(g);
    caminar(g, [[-260, yp], [xp, yp]], 700, [xp, yp]).then(() => {
      if (parado) return;
      // Las cajas vuelan del depósito al vehículo
      const [xc, yc] = pos.cajas;
      for (let k = 0; k < 3; k++) {
        setTimeout(() => {
          if (parado) return;
          const c = el('text', { x: xc, y: yc - 60, 'font-size': 34, 'text-anchor': 'middle' }, '📦');
          capa.appendChild(c);
          caminar(c, [[xc, yc - 60], [(xc + xp) / 2, Math.min(yc, yp) - 160], [xp, yp - alto / 2]], 520, [xc, yc - 60]).then(() => c.remove());
        }, k * 170);
      }
      setTimeout(() => {
        if (parado) return;
        if (aviso) subir(xp, yp - alto - 10, '⚠️', 30);
        caminar(g, [[xp, yp], [-300, yp]], 750, [xp, yp]).then(() => g.remove());
      }, 3 * 170 + 520);
    });
  };

  // País: un sobre con los pedidos de un local entra por la izquierda y vuela a la PC
  const sobre = () => {
    if (parado || quieto()) return;
    const [px, py] = pos.pc;
    const s = el('image', { href: 'assets/img/mapa-sobre.webp', x: -20, y: pos.alto * 0.42, width: 44, height: 31 });
    capa.appendChild(s);
    caminar(s, [[0, pos.alto * 0.42], [pos.ancho * 0.35, pos.alto * 0.18], [px - 22, py - 120]], 1000, [0, pos.alto * 0.42]).then(() => {
      s.remove();
      subir(px, py - 110, '📩', 28);
    });
  };

  return {
    viaje,
    sobre,
    // Arranca un día: cambia la luz (y a veces el clima) de mañana a tarde
    dia(i) {
      if (parado) return;
      const clima = climaDeLaSemana(e, i);
      const luz = luzDe(clima, i);
      if (luzRect) { luzRect.setAttribute('fill', luz.color); luzRect.setAttribute('opacity', luz.opacidad); }
      if (climaTexto) climaTexto.textContent = `${clima.icono} ${clima.temp}°`;
    },
    // Cada cosa que pasa en la semana se ve en el taller
    evento(item) {
      if (parado || !item) return;
      const t = item.texto || '';
      const [px, py] = pos.pc;
      if (item.tipo === 'pedido' && pais) {
        // En el país los pedidos llegan como sobres (ver sobre()); acá no entra nadie
      } else if (item.tipo === 'pedido') {
        const n = Math.min(3, Math.max(1, Math.round((t.match(/\d+/g) || []).length / 2)));
        for (let k = 0; k < n; k++) setTimeout(() => cliente(false), k * 350);
      } else if (/Lelo|cancel/i.test(t) && item.tipo === 'mala') {
        cliente(true);
      } else if (t.includes('❤️')) {
        for (let k = 0; k < 4; k++) setTimeout(() => subir(px - 30 + Math.random() * 60, py - 90, '❤️', 24 + Math.random() * 10), k * 140);
      } else if (t.includes('🦗')) {
        subir(px, py - 90, '🦗', 32);
      } else if (item.tipo === 'desastre') {
        svg.classList.remove('tiembla');
        void svg.getBBox?.();
        svg.classList.add('tiembla');
        flash('#e74c3c');
        setTimeout(() => svg.classList.remove('tiembla'), 500);
      } else if (item.tipo === 'oportunidad') {
        flash('#f5c518');
        subir(pos.centro[0], pos.centro[1] - 140, '✨', 40);
      } else if (item.tipo === 'buena') {
        subir(pos.centro[0], pos.centro[1] - 140, '👍', 34);
      } else if (item.tipo === 'mala') {
        subir(pos.centro[0], pos.centro[1] - 140, '😬', 34);
      } else if (item.tipo === 'hito') {
        flash('#f5c518');
        for (let k = 0; k < 6; k++) setTimeout(() => subir(pos.ancho * (0.2 + Math.random() * 0.6), pos.alto * 0.5, '🎉', 34), k * 120);
      }
    },
    frenar() {
      parado = true;
      capa?.replaceChildren();
    },
  };
}
