// Genera js/mapa-mundo-datos.js: Sudamérica por país y el mundo por regiones del juego.
// Datos: Natural Earth (dominio público) vía el paquete world-atlas. Uso:
//   (en una carpeta con world-atlas, topojson-client y d3-geo instalados) node herramientas/mapas-mundo.mjs <carpeta node_modules> <salida>
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const [nm, salida] = process.argv.slice(2);
const req = createRequire(path.join(nm, 'x.js'));
const topo = req('topojson-client');
const d3 = await import(path.join(nm, 'd3-geo/dist/d3-geo.mjs'));

const SA = { '032': 'argentina', '068': 'bolivia', '076': 'brasil', '152': 'chile', '170': 'colombia', '218': 'ecuador', '600': 'paraguay', '604': 'peru', '858': 'uruguay', '862': 'venezuela', '328': null, '740': null, '254': null, '238': 'argentina' };
const NORTE = ['840', '124', '304'];

function region(id, lon, lat) {
  if (id === '010') return null; // Antártida
  if (id in SA) return 'sudamerica';
  if (NORTE.includes(id)) return 'norteamerica';
  if (lon > -125 && lon < -55 && lat > 5 && lat < 33) return 'centroamerica';
  if (id === '643') return 'asiaNorte'; // Rusia
  if (lon > 110 && lat < -10) return null; // Oceanía
  if (lat > 34 && lon > -30 && lon < 45) return lon < 16 ? 'europaOeste' : 'europaEste';
  if (lat < 37 && lon > -20 && lon < 52 && !(lon > 34 && lat > 12)) return lat >= 8 ? 'africaNorte' : 'africaSur';
  if (lon > 25) return lat >= 35 ? 'asiaNorte' : 'asiaSur';
  return null;
}

function armar(geo, proj, w, h, claveDe, decimales = 1) {
  const p = d3.geoPath(proj);
  // Redondea y saca los puntos repetidos (a este tamaño, un píxel alcanza)
  const f = (s) => s.replace(/\d+\.\d+/g, (n) => Number(n).toFixed(decimales)).replace(/L([-\d.]+,[-\d.]+)(?=(L\1)+)/g, '').replace(/(L[-\d.]+,[-\d.]+)\1+/g, '$1');
  const paths = {};
  const centros = {};
  const areas = {};
  for (const ft of geo.features) {
    const c = d3.geoCentroid(ft);
    const k = claveDe(ft.id, c[0], c[1]);
    if (!k) continue;
    const d = p(ft);
    if (!d) continue;
    paths[k] = (paths[k] || '') + f(d);
    const a = p.area(ft);
    if (!areas[k] || a > areas[k]) { areas[k] = a; centros[k] = p.centroid(ft).map((x) => Math.round(x * 10) / 10); }
  }
  return { w, h, paths, centros };
}

const w50 = JSON.parse(fs.readFileSync(path.join(nm, 'world-atlas/countries-50m.json')));
const w110 = JSON.parse(fs.readFileSync(path.join(nm, 'world-atlas/countries-110m.json')));
const g50 = topo.feature(w50, w50.objects.countries);
const g110 = topo.feature(w110, w110.objects.countries);

// Sudamérica: un país por clave (Argentina incluye Malvinas)
const saGeo = { type: 'FeatureCollection', features: g50.features.filter((f) => SA[f.id]) };
const projSA = d3.geoMercator().fitSize([300, 400], saGeo);
const sa = armar(saGeo, projSA, 300, 400, (id) => SA[id], 0);
// Mundo: regiones del juego (Oceanía y Antártida quedan fuera, en gris)
const todo = { type: 'FeatureCollection', features: g110.features.filter((f) => f.id !== '010') };
const projM = d3.geoNaturalEarth1().fitSize([600, 300], todo);
const mundo = armar(todo, projM, 600, 300, (id, lon, lat) => region(id, lon, lat) || 'resto', 0);
fs.writeFileSync(salida, `// Mapas de Sudamérica (por país) y del mundo (por región del juego). Natural Earth, dominio público.\n// Generado con herramientas/mapas-mundo.mjs; no editar a mano.\nexport const MAPA_SA = ${JSON.stringify(sa)};\nexport const MAPA_MUNDO = ${JSON.stringify(mundo)};\n`);
console.log('SA', Object.keys(sa.paths), 'mundo', Object.keys(mundo.paths), fs.statSync(salida).size);
