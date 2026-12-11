// Simulación de las etapas finales: un "buen jugador" (tests/bot.js) juega toda la partida, desde la ciudad
// hasta el espacio. Lo que se busca:
//   - Sudamérica se gana en unos 2 años (Niko llega a 100 a los 2 años y medio): al menos 7 de cada 10;
//   - el mundo lleva entre 1,5 y 3 años;
//   - la misión espacial se gana casi siempre si se prueba bien (y nadie quiebra).
// Uso: node tests/final.js   (N=12 por defecto)
import { nuevaPartida, enPais } from '../js/engine.js';
import { semanaBuenJugador, PROVS } from './bot.js';
import { progresoMundo } from '../js/mundo.js';

function jugar(semilla, semanasMax = 1100) {
  const e = nuevaPartida('A', semilla, { provincia: PROVS[semilla % PROVS.length], municipio: 'Prueba' });
  const reg = { hitos: {}, trayecto: [], final: null };
  for (let s = 1; s <= semanasMax && !e.fin; s++) {
    if (s > 450 && !e.sud) break; // no llegó a Sudamérica: no aporta a esta prueba
    const res = semanaBuenJugador(e, true);
    if (!res.ok) throw new Error(`Semana ${e.semana}: ${res.errores.join(' ')}`);
    const h = res.resumen.hito;
    if (h && !reg.hitos[h]) reg.hitos[h] = res.resumen.semana;
    if (Number.isNaN(e.plata) || Number.isNaN(e.rep)) throw new Error(`NaN en la semana ${e.semana}`);
    if (e.sud && s % 26 === 0) reg.trayecto.push([e.semana, e.meta.slice(0, 3), Math.round(e.rep), e.meta === 'mundo' ? progresoMundo(e) : '', Math.round(e.plata / 1e6)]);
  }
  reg.fin = e.fin || null;
  reg.semana = e.semana;
  reg.meta = e.meta;
  reg.e = e;
  return reg;
}

const prom = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);
const mediana = (xs) => { const o = [...xs].sort((a, b) => a - b); return o.length ? (o[(o.length - 1) >> 1] + o[o.length >> 1]) / 2 : NaN; };
const N = Number(process.env.N || 12);
let fallas = 0;
const chequear = (c, t) => { console.log(`${c ? 'OK  ' : 'FALLA'} ${t}`); if (!c) fallas++; };
const ps = Array.from({ length: N }, (_, i) => jugar(Number(process.env.SEMILLA || 5000) + i));
const dur = (a, b) => ps.filter((p) => p.hitos[a] && p.hitos[b]).map((p) => p.hitos[b] - p.hitos[a]);
const llegaSud = ps.filter((p) => p.hitos.mejorDelPais);
const ganaSud = llegaSud.filter((p) => p.hitos.mejorDeSudamerica);
const pierdeSud = llegaSud.filter((p) => p.hitos.perdisteSudamerica);
const ganaMundo = ps.filter((p) => p.hitos.mejorDelMundo);
const victoria = ps.filter((p) => p.fin === 'victoria');
console.log(`Llegan a Sudamérica: ${llegaSud.length}/${N}. La ganan (alguna vez): ${ganaSud.length}. La pierden alguna vez: ${pierdeSud.length}.`);
console.log(`Semanas en Sudamérica (de primera): ${prom(dur('mejorDelPais', 'mejorDeSudamerica')).toFixed(0)} ${JSON.stringify(dur('mejorDelPais', 'mejorDeSudamerica'))}`);
console.log(`Ganan el mundo: ${ganaMundo.length}. Semanas en el mundo: ${prom(dur('mejorDeSudamerica', 'mejorDelMundo')).toFixed(0)} ${JSON.stringify(dur('mejorDeSudamerica', 'mejorDelMundo'))}`);
console.log(`Final: victoria ${victoria.length}, extinción ${ps.filter((p) => p.fin === 'extincion').length}, quiebra ${ps.filter((p) => p.fin === 'quiebra').length}, sin terminar ${ps.filter((p) => !p.fin).length}. Semana final promedio: ${prom(victoria.map((p) => p.semana)).toFixed(0)}.`);
console.log('Ejemplo (semana, etapa, reputación, progreso del mundo, plata en M):', JSON.stringify(ps[0].trayecto));
for (const p of ps.filter((x) => !x.fin).slice(0, 2)) console.log('Sin terminar:', p.meta, JSON.stringify(p.trayecto.slice(-4)));
chequear(llegaSud.every((p) => p.fin !== 'quiebra'), 'Nadie quiebra desde Sudamérica');
chequear(ganaSud.length / Math.max(1, llegaSud.length) >= 0.7, 'Al menos 7 de cada 10 ganan Sudamérica');
const ds = mediana(dur('mejorDelPais', 'mejorDeSudamerica'));
chequear(ds >= 80 && ds <= 125, `Sudamérica lleva unos 2 años (mediana ${ds}: 80-125 semanas)`);
const dm = mediana(dur('mejorDeSudamerica', 'mejorDelMundo'));
chequear(dm >= 78 && dm <= 180, `El mundo lleva entre 1,5 y 3,5 años (mediana ${dm}: 78-180 semanas)`);
chequear(victoria.length >= ganaMundo.length * 0.8, 'La misión espacial sale bien si se prueba bien');
console.log(fallas ? `\n${fallas} chequeo(s) fallaron.` : '\nTodos los chequeos pasaron.');
process.exit(fallas ? 1 : 0);
