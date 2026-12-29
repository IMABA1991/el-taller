// Lo que hace tu personaje en la semana (v0.46). Es solo para ver: no cambia ningún número del juego.
// Cada semana se sortean 6 actividades distintas (lunes a sábado) que no se hayan visto en las 2 semanas anteriores.
// Si ese día pasa algo de verdad (la merma del stock, una carta del mazo, un rumor de Lelo, Chuchu), se ve eso.
//
// Cada actividad: texto (para la lista de la semana), y cómo se ve:
//   vos: el dibujo tuyo mientras la hacés ('celular', 'salir', 'dormir' o null = parado)
//   donde: dónde te parás ('vos', 'sentado', 'centro', 'pc', 'cama')
//   sale: salís por la puerta a la mañana y volvés a la noche
//   visita: alguien que entra por la puerta a la mañana y se va a la tarde { pj, donde }
//   props: cosas en el piso [dibujo o emoji, donde]
//   globo / globo2: lo que se dice a la mañana y a la tarde
//   clima: 'sol' (solo con sol), 'lluvia' (solo con lluvia), 'seco' (sin lluvia)
export const ACTIVIDADES = [
  { id: 'celular', texto: '📱 Te quedaste con el celular mirando memes.', vos: 'celular', donde: 'sentado', globo: '📱 jajaja', globo2: '¿Ya es de noche?' },
  { id: 'trenes', texto: '🚂 Chuchu vino a jugar con los trenes.', visita: { pj: 'chuchu', donde: 'centro' }, props: [['pj-tren', 'centro']], globo: '¡Chalú! Traje la locomotora', globo2: '¡Chu chuuu!' },
  { id: 'cine', texto: '🎟️ Encontraste entradas para el cine.', vos: 'salir', sale: true, globo: '🎟️ ¡Entradas para el cine!', globo2: 'Estuvo buena la peli.' },
  { id: 'llamaChuchu', texto: '📞 Te llamó Chuchu para hablar de trenes una hora.', vos: 'celular', donde: 'sentado', globo: '📞 ¿Viste el tren nuevo?', globo2: 'Chuchu, te tengo que cortar...' },
  { id: 'correr', texto: '👟 Saliste a correr a la plaza.', vos: 'salir', sale: true, clima: 'seco', globo: '👟 ¡A correr!', globo2: 'Uf, estoy muerto.' },
  { id: 'partido', texto: '⚽ Partido de fútbol con Chuchu: volviste de noche.', vos: 'salir', sale: true, clima: 'seco', globo: '⚽ ¡Hoy hay picadito!', globo2: 'Metí dos goles.' },
  { id: 'ordenar', texto: '🧹 Ordenaste el taller.', donde: 'centro', props: [['🧹', 'vos']], globo: '🧹 Esto es un desastre', globo2: 'Ahora sí.' },
  { id: 'siesta', texto: '💤 Te tiraste una siesta larguísima.', vos: 'dormir', donde: 'cama', globo: '💤', globo2: 'Zzz...' },
  { id: 'abuela', texto: '🥟 Fuiste a visitar a la abuela y volviste con empanadas.', vos: 'salir', sale: true, globo: '🥟 Voy a lo de la abuela', globo2: 'Me dio una docena.' },
  { id: 'partidoPC', texto: '📺 Miraste un partido en la compu.', donde: 'pc', globo: '📺 ¡Dale, dale!', globo2: '¡GOOOOL!' },
  { id: 'cocinar', texto: '🍲 Te cocinaste un guiso.', donde: 'centro', props: [['🍲', 'vos']], globo: '🍲 Hoy guiso', globo2: 'Me salió bárbaro.' },
  { id: 'videos', texto: '💡 Miraste videos de sublimación y aprendiste un truco.', donde: 'pc', globo: '💡 Ah, era así...', globo2: 'Lo pruebo el sábado.' },
  { id: 'cumpleAmiga', texto: '🎁 Fuiste al cumpleaños de una amiga.', vos: 'salir', sale: true, globo: '🎁 Hoy es el cumple de Sofi', globo2: 'Qué buena fiesta.' },
  { id: 'novia', texto: '💕 Vino tu novia y se quedaron charlando toda la tarde.', visita: { pj: 'novia', donde: 'centro' }, globo: '💕 ¡Hola, amor!', globo2: 'Mañana te escribo.' },
  { id: 'novio', texto: '💕 Vino tu novio y miraron una serie.', visita: { pj: 'novio', donde: 'centro' }, globo: '💕 ¿Vemos una serie?', globo2: 'Un capítulo más...' },
  { id: 'llamaNovia', texto: '📞 Te llamó tu novia y hablaron dos horas.', vos: 'celular', donde: 'sentado', globo: '📞 ¿Cómo te fue hoy?', globo2: 'No, cortá vos.' },
  { id: 'llamaNovio', texto: '📞 Te llamó tu novio para contarte su día.', vos: 'celular', donde: 'sentado', globo: '📞 ¿Y vos qué hiciste?', globo2: 'Dale, besos.' },
  { id: 'bici', texto: '🚲 Hoy hay sol: saliste a andar en bicicleta.', vos: 'salir', sale: true, clima: 'sol', props: [['pj-bici', 'puertaAfuera']], globo: '🚲 ¡Qué lindo día!', globo2: 'Hice 20 kilómetros.' },
  { id: 'peli', texto: '🎬 Llueve: te quedaste mirando una peli en la compu.', donde: 'pc', clima: 'lluvia', globo: '🌧️ Día de peli', globo2: '🍿 Qué final...' },
  { id: 'espiarLelo', texto: '🕵️ Fuiste a ver cómo anda Lelo con su negocio.', vos: 'salir', sale: true, globo: '🕵️ A ver qué hace Lelo...', globo2: 'Lelo está durmiendo la siesta en el mostrador.' },
  { id: 'ropa', texto: '🧺 Juntaste la ropa para que te la lave tu mamá.', vos: 'salir', sale: true, props: [['🧺', 'vos']], globo: '🧺 Ma, ¿me lavás esto?', globo2: 'Volvió todo planchado.' },
  { id: 'cocinarSemana', texto: '🥡 Cocinaste para toda la semana.', donde: 'centro', props: [['🥡', 'vos']], globo: '🥡 Viandas para 7 días', globo2: 'Listo, a la heladera.' },
  { id: 'super', texto: '🛒 Fuiste al súper a comprar comida para la semana.', vos: 'salir', sale: true, globo: '🛒 Lista: fideos, yerba...', globo2: 'Me olvidé la yerba.' },
  { id: 'basura', texto: '🗑️ Sacaste la basura (por fin).', donde: 'centro', props: [['🗑️', 'vos']], globo: '🗑️ Esto ya tiene olor', globo2: 'Listo.' },
  { id: 'limpiar', texto: '🧽 Limpiaste todo el taller porque estaba sucio.', donde: 'centro', props: [['🧽', 'vos'], ['✨', 'centro']], globo: '🧽 A limpiar', globo2: '✨ Quedó brillante.' },
  { id: 'mate', texto: '🧉 Mate en la vereda con el vecino.', visita: { pj: 'vecino', donde: 'centro' }, globo: '🧉 ¿Un amargo, pibe?', globo2: 'En mis tiempos...' },
  { id: 'gato', texto: '🐱 Un gato se metió al taller y no se quiere ir.', donde: 'centro', props: [['🐱', 'centro']], globo: '🐱 ¿Y vos de dónde saliste?', globo2: 'Se quedó a dormir.' },
  { id: 'guitarra', texto: '🎸 Practicaste guitarra (y desafinaste).', donde: 'sentado', props: [['🎸', 'vos']], globo: '🎸 ♪ ♫', globo2: 'Los vecinos se quejaron.' },
  { id: 'mayorista', texto: '🍕 Fuiste al mayorista a mirar insumos y volviste con una pizza.', vos: 'salir', sale: true, globo: '🏪 Voy al mayorista', globo2: '🍕 Traje una de muzza.' },
  { id: 'facturas', texto: '🥐 Bajaste al kiosco a comprar facturas.', vos: 'salir', sale: true, globo: '🥐 Medialunas de manteca', globo2: 'Me comí tres en el camino.' },
  { id: 'asado', texto: '🍖 Asado con amigos a la noche.', vos: 'salir', sale: true, globo: '🍖 Hoy asado', globo2: '¡Un aplauso para el asador!' },
  { id: 'seleccion', texto: '🇦🇷 Juntada para ver a la Selección.', vos: 'salir', sale: true, globo: '🇦🇷 ¡Vamos Argentina!', globo2: '¡Ganamos!' },
];

// Lo que pasó de verdad ese día, si tiene una escena propia (gana sobre la actividad sorteada)
const POR_EVENTO = [
  [/gotera/i, { id: 'evGotera', vos: null, donde: 'cajas', props: [['💧', 'cajas']], globo: '💧 ¡Una gotera en las cajas!' }],
  [/se cayó|se te cayó/i, { id: 'evCaja', donde: 'cajas', props: [['💥', 'cajas']], globo: '💥 ¡Noooo!' }],
  [/cumpleaños/i, { id: 'evCumple', vos: 'salir', sale: true, globo: '🎁 Uy, el cumple... llevo una taza' }],
  [/hermanito|tu hermano/i, { id: 'evHermano', visita: { pj: 'hermano', donde: 'cajas' }, globo: '⚽ ¡Hola! ¿Jugamos?', globo2: '💥 Uy... perdón' }],
  [/tu vieja|tu mamá/i, { id: 'evMama', vos: 'celular', donde: 'sentado', visita: { pj: 'mama', donde: 'cajas' }, globo: '👜 Me llevo una tacita, ¿eh?', globo2: '📱 (no te diste cuenta)' }],
  [/perro/i, { id: 'evPerro', donde: 'centro', props: [['🐶', 'cajas']], globo: '🐶 ¡Fuera de ahí!' }],
  [/banco/i, { id: 'evBanco', vos: 'salir', sale: true, globo: '🏦 Al banco, a hacer fila', globo2: 'Dos horas de fila...' }],
  [/corte de luz/i, { id: 'evLuz', donde: 'sentado', props: [['🕯️', 'vos']], globo: '🕯️ Se cortó la luz', apagon: true }],
  [/gripe/i, { id: 'evGripe', vos: 'dormir', donde: 'cama', globo: '🤒 Achís...', globo2: 'Tecito con miel.' }],
  [/Chuchu/, { id: 'evChuchu', visita: { pj: 'chuchu', donde: 'centro' }, globo: '¡Chalú, campeón!' }],
];

export function actividadDeEvento(items) {
  for (const it of items || []) {
    const t = it.texto || '';
    if (it.tipo === 'rumor' && /Lelo|primo/i.test(t)) {
      const rumor = t.replace(/^[^\p{L}¡¿"]+/u, '').slice(0, 70);
      return { id: 'evLelo', vos: 'salir', sale: true, globo: '🕵️ A ver qué hace Lelo...', globo2: rumor };
    }
    for (const [re, a] of POR_EVENTO) if (re.test(t)) return a;
  }
  return null;
}

// Un número pseudoazaroso que sale siempre igual para la misma partida y semana
function azar(semilla) {
  let x = semilla >>> 0 || 1;
  return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 100000) / 100000; };
}

// Elige las actividades de lunes a sábado. climas: el clima de cada día (0 a 6).
// Guarda en e.vida lo elegido para que la misma semana se vea igual y no se repitan en 3 semanas.
export function elegirActividades(e, semana, climas) {
  e.vida ||= { semana: 0, ids: [], recientes: [] };
  if (e.vida.semana === semana && e.vida.ids.length === 6) return e.vida.ids.map((id) => ACTIVIDADES.find((a) => a.id === id)).map((a, i) => a || ACTIVIDADES[i]);
  const r = azar((e.semilla || 7) * 7919 + semana * 104729);
  // Novia o novio: se sortea una vez por partida (sin importar si jugás con hombre o mujer)
  const pareja = (e.semilla || 7) % 2 ? 'novia' : 'novio';
  const deLaOtra = pareja === 'novia' ? ['novio', 'llamaNovio'] : ['novia', 'llamaNovia'];
  const usadas = new Set([...e.vida.recientes, ...deLaOtra]);
  const elegidas = [];
  for (let d = 1; d <= 6; d++) {
    const c = climas[d]?.tipo;
    const sirve = (a) => !usadas.has(a.id) && !elegidas.includes(a) && (!a.clima || (a.clima === 'sol' && c === 'sol') || (a.clima === 'lluvia' && c === 'lluvia') || (a.clima === 'seco' && c !== 'lluvia'));
    let opciones = ACTIVIDADES.filter(sirve);
    if (!opciones.length) opciones = ACTIVIDADES.filter((a) => !elegidas.includes(a) && !a.clima && !deLaOtra.includes(a.id));
    elegidas.push(opciones[Math.floor(r() * opciones.length)]);
  }
  const ids = elegidas.map((a) => a.id);
  e.vida = { semana, ids, recientes: [...ids, ...e.vida.recientes.filter((x) => !ids.includes(x))].slice(0, 12) };
  return elegidas;
}
