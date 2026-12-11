// Música de fondo (v0.43): generada en código con Web Audio, sin archivos.
// Un tema por etapa (cumbia de barrio, chacarera, rock nacional, ritmo latino, lounge de aeropuerto y cumbia espacial),
// jingles al ganar o perder una etapa y un pulso de tensión cuando un rival está por alcanzarte.
// Todo es opcional: si el navegador no tiene audio, el juego sigue igual.

const CLAVE = 'el-taller-musica';
let activa = true;
try { activa = localStorage.getItem(CLAVE) !== 'no'; } catch { activa = true; }

let ctx = null;
let master = null; // volumen general de la música
let ruido = null; // buffer de ruido blanco (percusión)
let timer = null;
let pista = null; // tema que suena
let pedida = 'ciudad'; // tema que corresponde a la pantalla
let tension = false;
let paso = 0;
let compas = 0;
let vuelta = 0;
let proximo = 0;
const VOLUMEN = 1.1;

// ---------- Notas y acordes ----------
const NOTAS = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
const TIPOS = { m: [0, 3, 7], M: [0, 4, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], 5: [0, 7, 12] };
const ESCALAS = { menor: [0, 2, 3, 5, 7, 8, 10], mayor: [0, 2, 4, 5, 7, 9, 11], dorica: [0, 2, 3, 5, 7, 9, 10], armonica: [0, 2, 3, 5, 7, 8, 11] };
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const acorde = (txt) => {
  const [, raiz, tipo] = /^([A-G]#?)(.*)$/.exec(txt);
  return { raiz: NOTAS[raiz], tipo: TIPOS[tipo || 'M'] };
};

// ---------- Los temas ----------
// seg: duración de un paso. pasos: pasos por compás. acordes: 8 compases.
// bajo: [paso, grado del acorde (0 = raíz), octava]. acordes de acompañamiento en "acomp", percusión en "perc".
const TEMAS = {
  // Ciudad: cumbia de barrio, con güiro y bajo "bom-bom"
  ciudad: {
    seg: 60 / 98 / 4, pasos: 16, tonica: 57, escala: 'menor', vol: 1,
    acordes: ['Am', 'Am', 'G', 'G', 'C', 'C', 'E', 'E'],
    bajo: [[0, 0, 0], [6, 0, 0], [8, 2, 0], [14, 2, 0]], bajoOnda: 'triangle',
    acomp: { pasos: [2, 6, 10, 14], dur: 1, onda: 'square', vol: 0.018, octava: 1 },
    perc: { bombo: [0, 8], guiro: [0, 2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15], cencerro: [4, 12] },
    melodia: { pasos: [0, 3, 6, 8, 10, 12, 14], prob: 0.7, onda: 'square', vol: 0.03, octava: 1 },
  },
  // Provincia: chacarera (6/8) con bombo legüero y guitarra arpegiada
  provincia: {
    seg: 60 / 156 / 2, pasos: 12, tonica: 62, escala: 'armonica', vol: 1,
    acordes: ['Dm', 'A7', 'Dm', 'A7', 'Gm', 'Dm', 'A7', 'Dm'],
    bajo: [[0, 0, 0], [6, 2, 0]], bajoOnda: 'triangle',
    arpegio: { pasos: [0, 2, 3, 5, 6, 8, 9, 11], onda: 'triangle', vol: 0.03, octava: 1 },
    perc: { legüero: [0, 3, 5, 6, 9, 11], aro: [2, 8] },
    melodia: { pasos: [0, 2, 4, 6, 7, 8, 10], prob: 0.75, onda: 'sine', vol: 0.045, octava: 1 },
  },
  // País: rock nacional instrumental
  pais: {
    seg: 60 / 124 / 4, pasos: 16, tonica: 52, escala: 'menor', vol: 1,
    acordes: ['E5', 'E5', 'C5', 'C5', 'G5', 'G5', 'D5', 'D5'],
    bajo: [[0, 0, 0], [2, 0, 0], [4, 0, 0], [6, 0, 0], [8, 0, 0], [10, 0, 0], [12, 0, 0], [14, 0, 0]], bajoOnda: 'sawtooth',
    acomp: { pasos: [0, 8], dur: 7, onda: 'sawtooth', vol: 0.014, octava: 1 },
    perc: { bombo: [0, 6, 8], redo: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14] },
    melodia: { pasos: [0, 4, 6, 8, 12, 14], prob: 0.75, onda: 'square', vol: 0.026, octava: 2 },
  },
  // Sudamérica: ritmo latino (samba y bossa)
  sudamerica: {
    seg: 60 / 102 / 4, pasos: 16, tonica: 62, escala: 'dorica', vol: 1,
    acordes: ['Dm7', 'Dm7', 'G7', 'G7', 'Cmaj7', 'Cmaj7', 'A7', 'A7'],
    bajo: [[0, 0, 0], [6, 2, 0], [8, 0, 0], [14, 2, 0]], bajoOnda: 'triangle',
    acomp: { pasos: [0, 3, 6, 10, 13], dur: 1, onda: 'triangle', vol: 0.022, octava: 1 },
    perc: { bombo: [0, 8], shaker: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], tamborim: [3, 6, 10, 13] },
    melodia: { pasos: [0, 2, 5, 8, 10, 13], prob: 0.7, onda: 'sine', vol: 0.045, octava: 1 },
  },
  // Mundo: lounge de aeropuerto internacional
  mundo: {
    seg: 60 / 84 / 4, pasos: 16, tonica: 53, escala: 'mayor', vol: 1.15,
    acordes: ['Fmaj7', 'Fmaj7', 'Em7', 'Em7', 'Dm7', 'Dm7', 'Cmaj7', 'Cmaj7'],
    bajo: [[0, 0, 0], [10, 0, 0]], bajoOnda: 'sine',
    acomp: { pasos: [0], dur: 15, onda: 'sine', vol: 0.016, octava: 1 },
    perc: { bombo: [0, 10], aro: [8], hat: [2, 6, 10, 14] },
    melodia: { pasos: [0, 6, 8, 14], prob: 0.6, onda: 'triangle', vol: 0.04, octava: 1 },
  },
  // Espacio: cumbia espacial con sintetizadores y eco
  espacio: {
    seg: 60 / 100 / 4, pasos: 16, tonica: 57, escala: 'menor', vol: 1.15,
    acordes: ['Am', 'Am', 'F', 'F', 'C', 'C', 'G', 'G'],
    bajo: [[0, 0, 0], [6, 0, 0], [8, 2, 0], [14, 2, 0]], bajoOnda: 'sawtooth',
    arpegio: { pasos: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], onda: 'sawtooth', vol: 0.011, octava: 2 },
    perc: { bombo: [0, 8], guiro: [0, 2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15] },
    melodia: { pasos: [0, 3, 6, 8, 12], prob: 0.7, onda: 'triangle', vol: 0.04, octava: 1, eco: true },
  },
};

// Melodías: se arman una vez por tema (siempre iguales), una A y una B que se alternan (A A B A)
function azarDe(semilla) {
  let s = semilla >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function armarMelodia(t, semilla) {
  const r = azarDe(semilla);
  const esc = ESCALAS[t.escala];
  const notaDeGrado = (g) => t.tonica + 12 * t.melodia.octava + esc[((g % 7) + 7) % 7] + 12 * Math.floor(g / 7);
  let grado = 4;
  return t.acordes.map((txt, c) => {
    const ac = acorde(txt);
    const notas = [];
    const ps = t.melodia.pasos;
    ps.forEach((p, i) => {
      const fuerte = p === 0 || p === t.pasos / 2;
      if (!fuerte && r() > t.melodia.prob) return;
      if (fuerte) {
        // En los tiempos fuertes cae en una nota del acorde (la más cercana)
        let mejor = grado;
        let dist = 99;
        for (let g = grado - 3; g <= grado + 3; g++) {
          const n = notaDeGrado(g) % 12;
          const enAcorde = ac.tipo.some((x) => (ac.raiz + x) % 12 === n);
          if (enAcorde && Math.abs(g - grado) < dist) { dist = Math.abs(g - grado); mejor = g; }
        }
        grado = mejor;
      } else {
        grado += [-2, -1, -1, 1, 1, 2][Math.floor(r() * 6)];
      }
      grado = Math.max(0, Math.min(10, grado));
      const sig = ps[i + 1] ?? t.pasos;
      notas.push({ paso: p, nota: notaDeGrado(grado), dur: Math.min(4, sig - p) });
    });
    if (c === t.acordes.length - 1 && notas.length) notas[notas.length - 1].nota = t.tonica + 12 * t.melodia.octava; // cierra en la tónica
    return notas;
  });
}
const MELODIAS = {};
function melodiaDe(nombre, b) {
  const k = `${nombre}${b ? 'B' : 'A'}`;
  if (!MELODIAS[k]) MELODIAS[k] = armarMelodia(TEMAS[nombre], [...k].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 0x9e3779b1) >>> 0, 7));
  return MELODIAS[k];
}

// ---------- Instrumentos ----------
function nota(f, t, dur, onda, vol, { ataque = 0.01, filtro = 0, destino = null } = {}) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = onda;
  o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + ataque);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  let salida = g;
  if (filtro) {
    const fl = ctx.createBiquadFilter();
    fl.type = 'lowpass';
    fl.frequency.value = filtro;
    g.connect(fl);
    salida = fl;
  }
  o.connect(g);
  salida.connect(destino || master);
  o.start(t);
  o.stop(t + dur + 0.05);
}
function golpe(t, { dur = 0.05, vol = 0.05, tipo = 'highpass', frec = 6000 } = {}) {
  const s = ctx.createBufferSource();
  const g = ctx.createGain();
  const f = ctx.createBiquadFilter();
  s.buffer = ruido;
  f.type = tipo;
  f.frequency.value = frec;
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(master);
  s.start(t, Math.random() * 0.5, dur + 0.02);
}
function bombo(t, vol = 0.12, desde = 120, hasta = 45) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.frequency.setValueAtTime(desde, t);
  o.frequency.exponentialRampToValueAtTime(hasta, t + 0.15);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + 0.25);
}

const PERCUSION = {
  bombo: (t) => bombo(t),
  legüero: (t, i) => bombo(t, i === 0 ? 0.13 : 0.08, 95, 55),
  redo: (t) => golpe(t, { dur: 0.12, vol: 0.06, tipo: 'bandpass', frec: 1800 }),
  aro: (t) => golpe(t, { dur: 0.03, vol: 0.05, tipo: 'bandpass', frec: 2500 }),
  hat: (t) => golpe(t, { dur: 0.03, vol: 0.02 }),
  shaker: (t, i) => golpe(t, { dur: 0.04, vol: i % 4 === 2 ? 0.022 : 0.01, frec: 7000 }),
  guiro: (t, i) => golpe(t, { dur: i % 4 === 0 ? 0.09 : 0.035, vol: i % 4 === 0 ? 0.025 : 0.016, tipo: 'bandpass', frec: 4500 }),
  cencerro: (t) => { nota(800, t, 0.08, 'square', 0.012); nota(540, t, 0.08, 'square', 0.012); },
  tamborim: (t) => nota(900, t, 0.05, 'triangle', 0.02),
};

// ---------- Reproducción ----------
function tocarPaso(t) {
  const tema = TEMAS[pista];
  const ac = acorde(tema.acordes[compas]);
  const base = 36 + ac.raiz; // raíz del acorde en la octava del bajo (Do2 a Si2)
  const seg = tema.seg;
  // Bajo
  for (const [p, g, oct] of tema.bajo) if (p === paso) nota(hz(base + (ac.tipo[g] ?? 0) + 12 * oct), t, seg * 1.8, tema.bajoOnda, 0.07, { filtro: tema.bajoOnda === 'sawtooth' ? 500 : 0 });
  // Acompañamiento (acordes) o arpegio
  if (tema.acomp?.pasos.includes(paso)) for (const x of ac.tipo) nota(hz(base + 12 * tema.acomp.octava + x), t, seg * tema.acomp.dur + 0.04, tema.acomp.onda, tema.acomp.vol, { ataque: tema.acomp.dur > 4 ? 0.2 : 0.005, filtro: 2200 });
  if (tema.arpegio) {
    const i = tema.arpegio.pasos.indexOf(paso);
    if (i >= 0) nota(hz(base + 12 * tema.arpegio.octava + ac.tipo[i % ac.tipo.length]), t, seg * 1.5, tema.arpegio.onda, tema.arpegio.vol, { filtro: 2500 });
  }
  // Percusión
  for (const [inst, ps] of Object.entries(tema.perc)) if (ps.includes(paso)) PERCUSION[inst](t, paso);
  // Melodía (A A B A)
  const mel = melodiaDe(pista, vuelta % 4 === 2)[compas];
  for (const n of mel) {
    if (n.paso !== paso) continue;
    nota(hz(n.nota), t, seg * n.dur * 0.95, tema.melodia.onda, tema.melodia.vol * (tension ? 0.7 : 1), { filtro: 3000 });
    if (tema.melodia.eco) nota(hz(n.nota), t + seg * 3, seg * n.dur, tema.melodia.onda, tema.melodia.vol * 0.35, { filtro: 1800 });
  }
  // Tensión: un pulso grave en cada tiempo
  if (tension && paso % (tema.pasos === 12 ? 3 : 4) === 0) nota(hz(base), t, seg * 2, 'sawtooth', 0.035, { filtro: 260 });
}

function planificar() {
  if (!ctx || !pista) return;
  const tema = TEMAS[pista];
  while (proximo < ctx.currentTime + 0.3) {
    tocarPaso(proximo);
    proximo += tema.seg;
    paso += 1;
    if (paso >= tema.pasos) {
      paso = 0;
      compas += 1;
      if (compas >= tema.acordes.length) {
        compas = 0;
        vuelta += 1;
        if (pedida !== pista) { cambiarAhora(pedida); return; } // el tema cambia al terminar la vuelta
      }
    }
  }
}

function cambiarAhora(nombre) {
  pista = nombre;
  paso = 0; compas = 0; vuelta = 0;
  proximo = Math.max(proximo, ctx.currentTime + 0.05);
  if (master) master.gain.setTargetAtTime(VOLUMEN * TEMAS[nombre].vol, ctx.currentTime, 0.3);
}

function preparar() {
  if (ctx) return true;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
    ruido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = ruido.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  } catch {
    ctx = null;
    return false;
  }
}

function arrancar() {
  if (!activa || !preparar()) return;
  if (ctx.state === 'suspended') ctx.resume();
  if (!timer) {
    proximo = ctx.currentTime + 0.1;
    cambiarAhora(pedida);
    timer = setInterval(planificar, 80);
  }
}

function frenar() {
  clearInterval(timer);
  timer = null;
  pista = null;
  if (master) master.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
}

// ---------- Lo que usa el juego ----------
export const musicaActiva = () => activa;

export function alternarMusica() {
  activa = !activa;
  try { localStorage.setItem(CLAVE, activa ? 'si' : 'no'); } catch { /* sin guardado */ }
  if (activa) arrancar(); else frenar();
  return activa;
}

// Elige el tema (cambia al terminar la vuelta del que suena) y si hay tensión
export function musicaPara(nombre, conTension = false) {
  if (!TEMAS[nombre]) nombre = 'ciudad';
  pedida = nombre;
  tension = conTension;
  if (timer && !pista) cambiarAhora(nombre);
}

// Jingles: bajan la música un momento y suenan encima
const JINGLES = {
  gano: [[72, 0, 0.15], [76, 0.15, 0.15], [79, 0.3, 0.15], [84, 0.45, 0.6], [79, 0.75, 0.15], [84, 0.9, 0.9]],
  perdio: [[67, 0, 0.3], [66, 0.3, 0.3], [65, 0.6, 0.3], [64, 0.9, 1]],
  final: [[72, 0, 0.2], [72, 0.2, 0.2], [72, 0.4, 0.2], [77, 0.6, 0.6], [81, 1.2, 0.3], [79, 1.5, 0.3], [84, 1.8, 1.4]],
};
export function jingle(tipo) {
  if (!activa || !preparar() || !JINGLES[tipo]) return;
  if (ctx.state === 'suspended') ctx.resume();
  const t0 = ctx.currentTime + 0.05;
  const largo = Math.max(...JINGLES[tipo].map(([, a, d]) => a + d));
  const vol = master.gain.value || VOLUMEN;
  master.gain.cancelScheduledValues(t0);
  master.gain.setValueAtTime(vol, t0);
  master.gain.linearRampToValueAtTime(vol * 0.15, t0 + 0.1);
  // El jingle va directo a los parlantes (no se baja con la música)
  const salida = ctx.createGain();
  salida.gain.value = VOLUMEN;
  salida.connect(ctx.destination);
  for (const [m, a, d] of JINGLES[tipo]) {
    nota(hz(m), t0 + a, d, 'square', 0.035, { destino: salida });
    nota(hz(m - 12), t0 + a, d, 'triangle', 0.05, { destino: salida });
  }
  if (timer) master.gain.setTargetAtTime(VOLUMEN * (TEMAS[pista]?.vol || 1), t0 + largo, 0.4);
}

// Los navegadores no dejan sonar nada hasta que la persona toca algo: arranca con el primer toque
if (typeof document !== 'undefined') {
  const primer = () => { arrancar(); document.removeEventListener('pointerdown', primer); document.removeEventListener('keydown', primer); };
  document.addEventListener('pointerdown', primer);
  document.addEventListener('keydown', primer);
  // Con la pestaña escondida no suena (ahorra batería)
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.visibilityState === 'hidden') ctx.suspend();
    else if (activa) ctx.resume();
  });
}

// Para probar los temas sin parlantes: arma unos segundos de un tema en un audio "fuera de línea" (herramientas/musica.mjs)
export async function renderizarTema(nombre, segundos = 16, conTension = false) {
  const antes = { ctx, master, ruido, pista, paso, compas, vuelta, proximo, tension };
  const off = new OfflineAudioContext(1, Math.ceil(44100 * segundos), 44100);
  ctx = off;
  master = off.createGain();
  master.gain.value = VOLUMEN * TEMAS[nombre].vol;
  master.connect(off.createDynamicsCompressor()).connect(off.destination);
  const r = off.createBuffer(1, off.sampleRate, off.sampleRate);
  const d = r.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  ruido = r;
  pista = nombre; paso = 0; compas = 0; vuelta = 0; proximo = 0.05; tension = conTension;
  const tema = TEMAS[nombre];
  while (proximo < segundos - 0.3) {
    tocarPaso(proximo);
    proximo += tema.seg;
    paso += 1;
    if (paso >= tema.pasos) { paso = 0; compas += 1; if (compas >= tema.acordes.length) { compas = 0; vuelta += 1; } }
  }
  ({ ctx, master, ruido, pista, paso, compas, vuelta, proximo, tension } = antes);
  return (await off.startRendering()).getChannelData(0);
}
