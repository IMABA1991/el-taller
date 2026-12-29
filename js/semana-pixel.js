// La semana animada en el taller de pixel art (v0.46): amanece, se hace de día, de tarde y de noche,
// tu personaje hace algo distinto cada día, los pedidos llegan a la PC (con un ❗) y el domingo, si fuiste,
// se ve la feria. Es solo para ver: los números salen del motor del juego como siempre.
import { escenaPixel, figura, layoutDe, luzPixel, ANCHO, ALTO } from './pixel.js';
import { climaDeLaSemana } from './escena.js';
import { elegirActividades, actividadDeEvento } from './actividades.js';
import { PRODUCTOS } from './data.js';

const RUTA = 'assets/pixel/';
const pct = (v, t) => `${((v / t) * 100).toFixed(2)}%`;
const quieto = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Duración de cada día en la animación (ms): el día y la noche tienen que alcanzar a verse
export const DIA_MIN = 4500; // v0.47: 50% más lento, para que se vea amanecer y anochecer
export const DIA_FERIA = 18500;

export function animadorPixel(cont, e, sem, { alGuardar } = {}) {
  if (!cont) return null;
  const climas = Array.from({ length: 7 }, (_, i) => climaDeLaSemana(e, i));
  const elegidas = elegirActividades(e, sem.semana, climas);
  alGuardar?.();
  const L = layoutDe(e);
  const mujer = e.genero === 'mujer';
  const pjVos = mujer ? 'pj-vos-mujer' : 'pj-vos-hombre';
  // Los dibujos de actividades son del protagonista; si jugás con la protagonista, se usa ella con un emoji
  const dibujoVos = (pose) => {
    if (!pose) return [pjVos, ''];
    if (!mujer) return [`pj-${pose}`, ''];
    return [pjVos, { celular: '📱', salir: '🎒', dormir: '💤' }[pose] || ''];
  };
  let timers = [];
  let parado = false;
  const luego = (ms, fn) => { const t = setTimeout(() => { if (!parado) fn(); }, ms); timers.push(t); return t; };
  const lugar = (k) => (k === 'puertaAfuera' ? [L.pos.puerta[0] + 22, L.pos.puerta[1] - 2] : k === 'cajas' ? [L.cajas.pilas[0][0] + 14, L.cajas.pilas[0][1] - 4] : L.pos[k] || L.pos.vos);

  // Dibuja el taller sin vos (vos se mueve aparte, en la capa)
  const pintar = (momento = 'amanecer') => {
    cont.innerHTML = escenaPixel(e, { momento, sinVos: true, clima: climas[0], activas: new Set() });
    capa = cont.querySelector('[data-capa]');
  };
  let capa = null;
  pintar();
  const escena = () => cont.querySelector('.escena.px');

  const setMomento = (m, dia) => {
    const luz = luzPixel(m, climas[dia]);
    const el = cont.querySelector('.px-luz');
    if (el) { el.style.background = luz.color; el.style.opacity = luz.op; }
    const n = cont.querySelector('.px-noche-luz');
    if (n) n.hidden = m !== 'noche';
    const c = cont.querySelector('[data-clima-texto]');
    if (c) c.textContent = `${climas[dia].icono} ${climas[dia].temp}°`;
  };
  const rotulo = (txt) => {
    let r = cont.querySelector('.px-titulo-dia');
    if (!r) { r = document.createElement('span'); r.className = 'px-titulo-dia'; escena()?.appendChild(r); }
    r.textContent = txt;
  };

  // Personajes que se mueven (en la capa de arriba)
  const actor = (nombre, [x, y], alto = 25, emoji = '') => {
    const el = document.createElement('span');
    el.className = 'px-movil';
    el.style.cssText = `left:${pct(x, ANCHO)};top:${pct(y, ALTO)};height:${pct(alto, ALTO)}`;
    el.innerHTML = `<img src="${RUTA}${nombre}.png" alt="">${emoji ? `<span class="px-globito">${emoji}</span>` : ''}`;
    capa.appendChild(el);
    return el;
  };
  const mover = (el, [x, y], ms) => {
    if (!el) return;
    el.style.transitionDuration = quieto() ? '0ms' : `${ms}ms`;
    el.style.left = pct(x, ANCHO);
    el.style.top = pct(y, ALTO);
  };
  const globo = (texto, [x, y], ms = 1300) => {
    if (!texto) return;
    const g = document.createElement('span');
    g.className = 'px-globo';
    g.style.cssText = `left:${pct(Math.min(ANCHO - 46, Math.max(46, x)), ANCHO)};top:${pct(Math.max(30, y - 27), ALTO)}`; // que no se salga de la escena
    g.textContent = texto;
    capa.appendChild(g);
    luego(ms, () => g.remove());
  };
  const sube = (txt, [x, y], clase = 'px-sube') => {
    const s = document.createElement('span');
    s.className = clase;
    s.style.cssText = `left:${pct(x, ANCHO)};top:${pct(y, ALTO)}`;
    s.textContent = txt;
    capa.appendChild(s);
    luego(1500, () => s.remove());
  };
  const prop = (cosa, pos) => {
    if (cosa.startsWith('pj-')) return actor(cosa, pos, 16);
    const el = document.createElement('span');
    el.className = 'px-movil';
    el.style.cssText = `left:${pct(pos[0] + 10, ANCHO)};top:${pct(pos[1], ALTO)};font-size:14px;height:auto`;
    el.textContent = cosa;
    capa.appendChild(el);
    return el;
  };

  let vos = null;
  const ponerVos = (pose, pos) => {
    vos?.remove();
    const [img, emoji] = dibujoVos(pose);
    vos = actor(img, pos, pose === 'dormir' && !mujer ? 16 : 25, emoji);
    return vos;
  };

  // Un día de la semana: amanece en la bolsa de dormir, hace su actividad, se hace de noche
  const hacerDia = (i, dur, items) => {
    const act = actividadDeEvento(items) || elegidas[i - 1];
    capa.querySelectorAll('.px-movil, .px-globo').forEach((n) => n.remove());
    setMomento('amanecer', i);
    rotulo(`${['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'][i]} · 🌅`);
    ponerVos('dormir', L.pos.cama);
    const t1 = dur * 0.2;
    const t2 = dur * 0.58;
    const t3 = dur * 0.82;
    const props = [];
    let visita = null;
    luego(t1, () => {
      setMomento('dia', i);
      rotulo(`${['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'][i]} · ☀️`);
      if (!act) { ponerVos(null, L.pos.vos); return; }
      const donde = lugar(act.donde || 'vos');
      if (act.sale) {
        const v = ponerVos(act.vos, L.pos.vos);
        globo(act.globo, L.pos.vos, 1100);
        luego(700, () => mover(v, L.pos.puerta, 900));
        luego(1650, () => { v.remove(); vos = null; });
      } else {
        ponerVos(act.vos, donde);
        globo(act.globo, donde, 1300);
      }
      (act.props || []).forEach(([c, k]) => props.push(prop(c, lugar(k))));
      if (act.visita) {
        visita = actor(`pj-${act.visita.pj}`, L.pos.puerta, 25);
        luego(80, () => mover(visita, lugar(act.visita.donde), 900));
      }
      if (act.apagon) { const l = cont.querySelector('.px-luz'); if (l) { l.style.background = '#2a2f55'; l.style.opacity = 0.85; } }
    });
    luego(t2, () => {
      setMomento('tarde', i);
      rotulo(`${['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'][i]} · 🌇`);
      if (act?.globo2) globo(act.globo2, visita ? lugar(act.visita.donde) : act.sale ? L.pos.puerta : lugar(act.donde || 'vos'), 1200);
      if (visita) luego(500, () => mover(visita, L.pos.puerta, 800));
    });
    luego(t3, () => {
      setMomento('noche', i);
      rotulo(`${['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'][i]} · 🌙`);
      visita?.remove();
      props.forEach((p) => p.remove());
      if (act?.sale) {
        const v = ponerVos(null, L.pos.puerta);
        luego(60, () => mover(v, L.pos.cama, 450));
        luego(520, () => ponerVos('dormir', L.pos.cama));
      } else {
        luego(150, () => ponerVos('dormir', L.pos.cama));
      }
    });
  };

  // El domingo: si fuiste a la feria, se ve el viaje, la feria y cómo te fue
  const domingo = (dur) => {
    setMomento('dia', 0);
    rotulo('Domingo · ☀️');
    ponerVos(null, L.pos.pc);
    globo('🗓️ Planeando la semana', L.pos.pc, 1400);
    if (!sem.feria) return;
    luego(900, () => feria(dur - 900));
  };

  const feria = (dur) => {
    const f = sem.feria;
    const vendedor = f.vendedor ? (f.vendedorGenero === 'mujer' ? 'pj-empleada' : 'pj-empleado') : pjVos;
    // 1) El viaje
    cont.innerHTML = `<div class="px-viaje"><div class="txt">${f.vendedor ? `${f.vendedor} va` : 'Rumbo'} a la feria de la plaza...</div><div class="camina"><img src="${RUTA}${vendedor}.png" alt=""><img src="${RUTA}cajas-pila.png" alt="" style="height:80%"></div></div>`;
    // 2) La feria: la gente se acerca al puesto y compra
    luego(2400, () => {
      const llevado = Object.entries(f.llevado || {}).filter(([, n]) => n > 0);
      const total = llevado.reduce((t, [, n]) => t + n, 0);
      const iconos = llevado.slice(0, 4).map(([id], k) => `<img src="${RUTA}prod/${archivoProd(id)}.png" alt="" style="position:absolute;left:${43 + k * 4.5}%;top:47%;width:5%;image-rendering:pixelated">`).join('');
      cont.innerHTML = `<div class="escena px" style="aspect-ratio:240/159;background-image:url(${RUTA}plaza-feria.png)">
        ${figura(vendedor, 120, 72, 25)}${figura('mesa-feria', 120, 98, 30, { estilo: 'height:auto;width:28%' })}${iconos}
        <div class="px-capa" data-capa="1"></div><span class="px-titulo-dia">Feria · 10 a 18 h</span></div>
        <div class="px-chips"><span id="pxVendidas">✔ Vendidas 0</span><span id="pxQuedan">📦 Quedan ${total}</span></div>`;
      capa = cont.querySelector('[data-capa]');
      const ventas = f.ventas || [];
      const n = Math.min(ventas.length, 8);
      const paso = n ? Math.min(650, (dur - 2400 - 2600) / n) : 0;
      const bordes = [[-10, 150], [250, 150], [-10, 120], [250, 125], [60, 170], [180, 170], [-10, 100], [250, 100]];
      let vendidas = 0;
      for (let k = 0; k < n; k++) {
        luego(k * paso, () => {
          const desde = bordes[k % bordes.length];
          const c = actor(k % 2 ? 'pj-cliente-hombre' : 'pj-cliente-mujer', [desde[0], desde[1] * (159 / 202)], 25);
          const frente = [108 + (k % 3) * 12, 128];
          luego(40, () => mover(c, frente, 700));
          luego(780, () => {
            // Si hubo más ventas que gente dibujada, cada uno compra un poco más
            const cuantas = k === n - 1 ? ventas.length - vendidas : Math.max(1, Math.floor(ventas.length / n));
            const monto = ventas.slice(vendidas, vendidas + cuantas).reduce((t, [, m]) => t + m, 0);
            vendidas += cuantas;
            sube(`+ $${monto.toLocaleString('es-AR')}`, [frente[0], frente[1] - 30], 'px-plata');
            const v = document.getElementById('pxVendidas');
            const q = document.getElementById('pxQuedan');
            if (v) v.textContent = `✔ Vendidas ${vendidas}`;
            if (q) q.textContent = `📦 Quedan ${Math.max(0, total - vendidas)}`;
            mover(c, [desde[0] < 120 ? -20 : 260, frente[1] + 20], 800);
          });
        });
      }
      if (f.carta) luego(Math.max(0, n * paso - 200), () => globo(`${f.carta.tipo === 'mala' ? '😖' : '🍀'} ${f.carta.texto}`, [120, 112], 2600));
      // 3) Cómo te fue
      luego(Math.max(1200, n * paso + 1300), () => {
        const vendidoPor = {};
        ventas.forEach(([id]) => { vendidoPor[id] = (vendidoPor[id] || 0) + 1; });
        const filas = llevado.map(([id, nLlev]) => `<tr><td><img src="${RUTA}prod/${archivoProd(id)}.png" alt="" style="height:20px;vertical-align:middle;image-rendering:pixelated"> ${PRODUCTOS[id]?.nombre || id}</td><td style="text-align:right">${vendidoPor[id] || 0} de ${nLlev}</td></tr>`).join('');
        const neto = f.ingresos - f.gastos;
        const res = document.createElement('div');
        res.className = 'tarjeta tio px-resultado';
        res.innerHTML = `<p style="margin:0 0 4px">Ganaste en la feria: <strong style="color:${neto >= 0 ? '#1d7a2e' : '#c0392b'}">${neto >= 0 ? '+' : '−'} $${Math.abs(neto).toLocaleString('es-AR')}</strong> <span class="suave">(con la mesa descontada)</span></p><table style="width:100%;font-size:1rem">${filas}</table>`;
        cont.appendChild(res);
      });
    });
  };

  return {
    // Qué hizo tu personaje ese día (para la lista de la semana). Si pasó algo de verdad, ese evento ya está en la lista.
    textoDia(i, items) {
      if (i === 0 || actividadDeEvento(items)) return null;
      return elegidas[i - 1]?.texto || null;
    },
    dia(i, dur, items) {
      if (parado) return;
      if (i === 0) {
        if (!cont.querySelector('.escena.px') || cont.querySelector('.px-viaje')) pintar('dia');
        domingo(dur);
      } else {
        if (!cont.querySelector('.escena.px [data-capa]') || cont.querySelector('.px-resultado')) pintar('amanecer');
        hacerDia(i, dur, items);
      }
    },
    // Lo que pasa en la semana se ve en el taller: los pedidos llegan a la PC
    evento(item) {
      if (parado || !item || !capa || !cont.querySelector('.escena.px')) return;
      if (cont.querySelector('.px-viaje') || cont.querySelector('.px-chips')) return; // en la feria no
      const pc = L.pos.pc;
      if (item.tipo === 'pedido') {
        globo('📩 ¡Pedido nuevo!', [pc[0], pc[1] - 4], 1100);
        const a = document.createElement('span');
        a.className = 'px-alerta';
        a.style.cssText = `left:${pct(pc[0] + 14, ANCHO)};top:${pct(pc[1] - 14, ALTO)}`;
        a.textContent = '!';
        capa.appendChild(a);
        luego(1500, () => a.remove());
      } else if (item.tipo === 'oportunidad') {
        globo('💼 ¡Una oportunidad!', [pc[0], pc[1] - 4], 1300);
      } else if (item.tipo === 'desastre') {
        const s = escena();
        s?.classList.remove('tiembla');
        void s?.offsetWidth;
        s?.classList.add('tiembla');
      } else if ((item.texto || '').includes('❤️')) {
        for (let k = 0; k < 3; k++) luego(k * 140, () => sube('❤️', [pc[0] - 10 + k * 10, pc[1] - 20]));
      } else if (item.tipo === 'mala' && /Lelo|cancel/i.test(item.texto || '')) {
        sube('😤', [pc[0], pc[1] - 24]);
      }
    },
    frenar() {
      parado = true;
      timers.forEach(clearTimeout);
      timers = [];
    },
  };
}

// El archivo del ícono pixelado de cada producto (los mismos nombres que en assets/img)
function archivoProd(id) {
  return {
    tazaCeramica: 'taza-ceramica', tazaPlastico: 'taza-plastico', gorra: 'gorra', remera: 'remera', mangaLarga: 'manga-larga', buzo: 'buzo',
    remeraFC: 'remera-fc', mangaLargaFC: 'manga-larga-fc', buzoFC: 'buzo-fc', combo: 'combo', camisetaBarrio: 'camiseta-barrio',
    camisetaEscudo: 'camiseta-escudo', gorraBordada: 'gorra-bordada', remeraBordada: 'remera-bordada', chombaBordada: 'chomba-bordada', mantel: 'mantel', traje: 'traje',
  }[id] || 'taza-ceramica';
}
