// Etapas finales de "El Taller": Sudamérica, el mundo y la misión espacial (v0.40).
// Lógica pura, como engine.js (que la llama en cada semana y en cada cierre de mes).
import {
  PAISES_SA, SUDAMERICA, RIVALES_SA, LELO_SUD, EL_CONTINENTAL, REGIONES_MUNDO, NIVELES_MUNDO, MUNDO, ESPACIO,
  TOPA, MAZO,
} from './data.js';
import {
  _azar as azar, _entre as entre, _enteroEntre as enteroEntre, _limitar as limitar, _redondear as redondear,
  subirSueldosDeEtapa, recalcularRepPais, moverRepLocal, baseMazo, plata$, planearAtaque, nombreZona,
  nombreDelTaller, alquilerProvincia, formacionTotal, presentes, expEn, azarMercado, calendario,
} from './engine.js';

// ---------- Ayudas ----------
const enSud = (e) => e.meta === 'sudamerica';
const enMundoOEspacio = (e) => e.meta === 'mundo' || e.meta === 'espacio';
const ix = (e) => e.indices || { costos: 1, precios: 1 };
const redondeoMil = (n) => Math.round(n / 1000) * 1000;
const redondeoMillon = (n) => (n >= 10_000_000 ? Math.round(n / 1_000_000) * 1_000_000 : redondeoMil(n));
const gastar = (e, m) => { e.plata -= m; e.finanzas.mesActual -= m; };
const pctTxt = (x) => `${Math.round(x * 100)}%`;

export function enMision(e) {
  return e.meta === 'espacio' && e.espacio?.fase === 'mision';
}

// Reputación que cuenta para el ranking "Más lejos" en cada etapa.
export function repDeEtapa(e) {
  if (e.fin === 'victoria') return 100;
  if (e.meta === 'espacio') return e.espacio?.mostrado ?? 0;
  if (e.meta === 'mundo') return progresoMundo(e);
  return e.rep || 0;
}

// =====================================================================
// ---------- Sudamérica ----------
// =====================================================================
export function iniciarSudamerica(e, evento) {
  e.meta = 'sudamerica';
  subirSueldosDeEtapa(e, 'sudamerica', evento);
  e.sud = {
    inicio: e.semana,
    repArg: 100,
    transporte: 'contenedor',
    dolar: 1,
    rivales: Object.fromEntries(Object.keys(RIVALES_SA).map((id) => [id, { rep: 0, visible: null, mesVisible: null, aviso99: false, aviso2: false, extra: 0 }])),
    exclusiva: { proxima: e.semana + enteroEntre(e, 6, 9), bloqueos: {} },
    primeras: 0,
  };
  avanzarRivales(e, () => {});
  // Topa y las cuatro marcas quedaron atrás: las defensas del país se dan de baja solas
  if (e.pais) {
    for (const m of Object.keys(e.pais.defensas || {})) e.pais.defensas[m] = false;
    e.pais.ataque = null;
  }
  const lelo = e.equipo.empleados.find((x) => x.esLelo);
  if (lelo && e.leloComercial) lelo.sueldo = redondeoMil(LELO_SUD.sueldo * e.equipo.mercado);
  e.licitacion.proximaPrimera = e.semana + enteroEntre(e, 3, 6);
  recalcularRepPais(e);
  evento?.(`🌎 Arranca la pelea por Sudamérica contra ${RIVALES_SA.niko.nombre} y ${RIVALES_SA.ardidos.nombre}. Argentina ya es tuya: ahora abrís una filial por país. Las defensas contra las marcas del país se dieron de baja (ya no atacan).`, 'hito');
}

// Lo que vendés afuera se cobra en dólares: vale según el dólar y el Estado se queda con las retenciones.
export function ventasExterior(e, ingreso, r) {
  const d = e.sud?.dolar || 1;
  const bruto = ingreso * d;
  const ret = Math.round(bruto * SUDAMERICA.retenciones);
  if (r) r.retenciones = (r.retenciones || 0) + ret;
  return Math.round(bruto - ret);
}

// Una filial con exclusividad de Niko o Ardidos vende menos
export function factorExclusiva(e, l) {
  const hasta = e.sud?.exclusiva?.bloqueos?.[l.prov];
  return hasta && e.semana <= hasta ? 1 - SUDAMERICA.exclusiva.baja : 1;
}
export function exclusivaHasta(e, prov) {
  const hasta = e.sud?.exclusiva?.bloqueos?.[prov];
  return hasta && e.semana <= hasta ? hasta : null;
}

export function elegirTransporteInt(e, id) {
  if (!e.sud) return { ok: false, motivo: 'Todavía no tenés filiales.' };
  if (!['avionCarga', 'contenedor', 'camionero'].includes(id)) return { ok: false, motivo: 'Ese transporte no existe.' };
  e.sud.transporte = id;
  return { ok: true };
}

function semanasEnSud(e) {
  return e.semana - e.sud.inicio + 1;
}

// Niko y Ardidos suben como Topa (con su propio ritmo). Las licitaciones de primera que te ganan les suman.
function avanzarRivales(e, evento) {
  const s = semanasEnSud(e);
  for (const [id, x] of Object.entries(e.sud.rivales)) {
    const R = RIVALES_SA[id];
    let objetivo;
    if (s >= R.llega100) objetivo = 100;
    else if (s >= R.llega99) objetivo = 99;
    else objetivo = Math.min(98.9, (99 * s) / R.llega99 + R.ruido * (azar(e) * 2 - 1) + (x.extra || 0));
    x.rep = redondear(Math.max(x.rep, objetivo), 1);
    if (x.rep >= 99 && !x.aviso99) {
      x.aviso99 = true;
      x.visible = 99;
      evento(`📰 El Continental, en tapa: "${R.nombre} tiene 99 puntos: en dos meses sería la marca de Sudamérica."`, 'desastre');
    } else if (x.aviso99 && !x.aviso2 && s >= R.llega99 + 4) {
      x.aviso2 = true;
      evento(`📰 El Continental: "A ${R.nombre} le falta un mes para quedarse con Sudamérica."`, 'desastre');
    }
  }
}

function planearExclusiva(e, evento) {
  const ex = e.sud.exclusiva;
  ex.proxima = e.semana + enteroEntre(e, SUDAMERICA.exclusiva.cada.min, SUDAMERICA.exclusiva.cada.max);
  const filiales = e.pais.locales.filter((l) => l.ext && l.rep > 0 && !exclusivaHasta(e, l.prov));
  if (!filiales.length) return;
  // Van por las filiales que más venden
  const l = filiales.sort((a, b) => b.rep - a.rep)[Math.floor(azar(e) * Math.min(3, filiales.length))];
  const ids = Object.keys(RIVALES_SA);
  const rival = ids[Math.floor(azar(e) * ids.length)];
  const monto = Math.max(100000, redondeoMil(baseMazo(e) * SUDAMERICA.exclusiva.parte));
  const texto = `📰 El Continental: "${RIVALES_SA[rival].nombre} firmó exclusividad con los comercios de ${nombreZona(l.prov)}." Tu filial de ahí se queda sin dónde vender.`;
  e.decisiones.push({ id: 'exclusiva', texto, monto, prov: l.prov, rival });
  evento(`${texto} Lo decidís el domingo.`, 'desastre');
}

function semanaSudamerica(e, r, evento) {
  avanzarRivales(e, evento);
  if (e.semana >= e.sud.exclusiva.proxima) planearExclusiva(e, evento);
}

// El Continental: una vez por mes, cómo vienen Niko y Ardidos, el dólar y algún chisme.
function elContinental(e, c, evento) {
  const partes = [];
  if (enSud(e)) {
    for (const [id, x] of Object.entries(e.sud.rivales)) {
      x.visible = Math.round(Math.min(x.rep, 99));
      x.mesVisible = c.nombreMes;
      partes.push(`${RIVALES_SA[id].nombre} ${x.visible}`);
    }
  }
  const chisme = EL_CONTINENTAL[Math.floor(azar(e) * EL_CONTINENTAL.length)];
  evento(`📰 El Continental${partes.length ? `: "Así va la pelea por Sudamérica: ${partes.join(', ')}."` : ':'} ${textoDolar(e)} Además: ${chisme}`, 'info');
}

// El dólar exportador: se mueve todos los meses; a veces hay devaluación (lo de afuera vale más) y
// después el atraso cambiario lo va comiendo.
// Online: el dólar es el mismo para toda la sala. Se recalcula la serie desde el primer mes del juego.
function dolarDeLaSala(e) {
  const D = SUDAMERICA.dolar;
  const c = calendario(e.semana);
  const mes = (c.anio - 1) * 12 + c.mes;
  let d = 1;
  for (let n = 0; n <= mes; n++) {
    d *= 1 - D.ruido + 2 * D.ruido * azarMercado(e, 'dolar', n);
    if (azarMercado(e, 'devaluacion', n) < D.probDevaluacion) d *= D.devaluacion.min + (D.devaluacion.max - D.devaluacion.min) * azarMercado(e, 'salto', n);
    else d += (1 - d) * D.vuelta;
    d = limitar(d, D.min, D.max);
  }
  return { d: redondear(d, 3), devaluacion: azarMercado(e, 'devaluacion', mes) < D.probDevaluacion };
}

function moverDolar(e) {
  const D = SUDAMERICA.dolar;
  const s = e.sud;
  if (e.online) {
    const antes = s.dolar;
    const x = dolarDeLaSala(e);
    s.dolar = x.d;
    s.dolarCambio = { antes, devaluacion: x.devaluacion };
    return;
  }
  const antes = s.dolar;
  let d = s.dolar * entre(e, 1 - D.ruido, 1 + D.ruido);
  let devaluacion = false;
  if (azar(e) < D.probDevaluacion) { d *= entre(e, D.devaluacion.min, D.devaluacion.max); devaluacion = true; } else d += (1 - d) * D.vuelta;
  s.dolar = redondear(limitar(d, D.min, D.max), 3);
  s.dolarCambio = { antes, devaluacion };
}
function textoDolar(e) {
  const s = e.sud;
  if (!s?.dolarCambio) return '';
  const pct = Math.round((s.dolar - 1) * 100);
  const dice = s.dolarCambio.devaluacion ? 'Devaluación: el dólar pegó un salto.' : s.dolar > s.dolarCambio.antes ? 'El dólar subió un poco.' : 'El dólar se planchó.';
  return `${dice} Lo que vendés afuera hoy vale ${pct === 0 ? 'lo normal' : `un ${Math.abs(pct)}% ${pct > 0 ? 'más' : 'menos'} que lo normal`}.`;
}

function perderSudamerica(e, r, evento, rivalId) {
  const R = RIVALES_SA[rivalId];
  let recupero = 0;
  for (const l of e.pais.locales.filter((x) => x.ext)) recupero += Math.round((l.armado || alquilerProvincia(l.prov)) * SUDAMERICA.alPerder.ventaFilial);
  e.plata += recupero; r.ingresos += recupero;
  e.pais.locales = e.pais.locales.filter((x) => !x.ext);
  e.pais.envios = e.pais.envios.filter((x) => !x.ext);
  for (const l of e.pais.locales) l.rep = Math.min(l.rep, SUDAMERICA.alPerder.repArg);
  e.sud = null;
  e.meta = 'pais';
  e.mejorDelPais = false;
  // Topa vuelve con 60: su curva sigue desde ahí
  const s60 = Math.round((SUDAMERICA.alPerder.topa * TOPA.llega99) / 99);
  e.pais.inicio = e.semana - s60;
  e.pais.topa = { rep: SUDAMERICA.alPerder.topa, visible: SUDAMERICA.alPerder.topa, mesVisible: null, aviso99: false, aviso2: false };
  planearAtaque(e);
  e.licitacion.proximaPrimera = null;
  if (e.licitacion.abierta?.tipo === 'primera') e.licitacion.abierta = null;
  e.decisiones = e.decisiones.filter((d) => d.id !== 'exclusiva');
  recalcularRepPais(e);
  r.hito = 'perdisteSudamerica';
  r.recupero = recupero;
  r.rivalSud = R.nombre;
  evento(`${R.nombre} llegó a 100: es la marca de Sudamérica. Cerraste las filiales (recuperaste ${plata$(recupero)}).`, 'hito');
  evento(`🐊 ${TOPA.nombre} aprovechó el lío y te vuelve a pelear el país: arranca con ${SUDAMERICA.alPerder.topa}. Tus locales quedaron con ${SUDAMERICA.alPerder.repArg} como mucho.`, 'desastre');
}

function ganarSudamerica(e, r, evento) {
  e.mejorDeSudamerica = true;
  for (const l of e.pais.locales) l.rep = 100;
  recalcularRepPais(e);
  e.decisiones = e.decisiones.filter((d) => d.id !== 'exclusiva');
  r.hito = 'mejorDeSudamerica';
  evento(`¡${nombreDelTaller(e)} es la marca de Sudamérica! ${RIVALES_SA.niko.nombre} y ${RIVALES_SA.ardidos.nombre} se vuelven a pelear en Europa.`, 'hito');
  iniciarMundo(e, evento);
}

// =====================================================================
// ---------- El mundo ----------
// =====================================================================
function iniciarMundo(e, evento) {
  e.meta = 'mundo';
  const lelo = e.equipo.empleados.find((x) => x.esLelo);
  const socio = lelo ? 'lelo' : 'chuchu';
  if (lelo) {
    // Lelo deja el equipo: pasa a ser socio comercial externo (cobra comisión en vez de sueldo)
    e.equipo.empleados = e.equipo.empleados.filter((x) => !x.esLelo);
    e.leloComercial = false;
  }
  e.mundo = {
    inicio: e.semana, sucursales: [], viaje: null, esperaHasta: null, socio,
    eventoProximo: e.semana + enteroEntre(e, MUNDO.eventos.cada.min, MUNDO.eventos.cada.max), comisiones: 0,
  };
  evento?.(socio === 'lelo'
    ? '🌍 Lelo deja el taller y pasa a ser tu socio comercial externo: él viaja a abrir las sucursales en el mundo y se queda con el 10% de lo que gane cada una.'
    : '🌍 Como Lelo no está, Chuchu se ofrece de socio: "Conozco gente en todas las echtaciones del mundo." Viaja a abrir las sucursales y se queda con el 10% de lo que gane cada una.', 'hito');
}

export const nombreSocio = (e) => (e.mundo?.socio === 'chuchu' ? 'Chuchu' : 'Lelo');

const Dsem = (e, nivel) => MUNDO.demanda * NIVELES_MUNDO[nivel].mult * ix(e).precios; // demanda máxima por semana
const Dcos = (e, nivel) => MUNDO.demanda * NIVELES_MUNDO[nivel].mult * ix(e).costos; // para gastos e inversiones

export function nivelDesbloqueado(e) {
  const s = e.mundo?.sucursales || [];
  let nivel = 1;
  for (const n of [1, 2]) if (s.some((x) => REGIONES_MUNDO[x.region].nivel === n && x.rep >= 100)) nivel = n + 1; else break;
  return nivel;
}

export function regionesLibres(e) {
  const abiertas = new Set((e.mundo?.sucursales || []).map((x) => x.region));
  return Object.keys(REGIONES_MUNDO).filter((id) => !abiertas.has(id));
}

export function costoAperturaSucursal(e, region, inversion) {
  const n = REGIONES_MUNDO[region].nivel;
  return redondeoMillon(MUNDO.viaje * NIVELES_MUNDO[n].mult * MUNDO.inversiones[inversion].costo * ix(e).costos);
}

// Probabilidad de que la apertura salga bien: la del nivel, la inversión y lo que sabés (formación y experiencia).
export function probAperturaSucursal(e, region, inversion) {
  const n = REGIONES_MUNDO[region].nivel;
  const saber = Math.min(0.1, formacionTotal(e) / 1000) + Math.min(0.1, (e.exp || 0) / 1000);
  return limitar(NIVELES_MUNDO[n].prob + MUNDO.inversiones[inversion].prob + saber, 0.05, 0.95);
}

export function puedeAbrirSucursal(e, region) {
  if (!e.mundo || e.meta !== 'mundo') return { ok: false, motivo: 'Las sucursales se abren cuando peleás el mundo.' };
  if (e.semanaEnCurso) return { ok: false, motivo: 'Se decide el domingo.' };
  if (e.mundo.viaje) return { ok: false, motivo: `${nombreSocio(e)} está de viaje: hasta que vuelva no puede abrir otra.` };
  if (e.mundo.esperaHasta && e.semana < e.mundo.esperaHasta) return { ok: false, motivo: `${nombreSocio(e)} se está reponiendo del último viaje: vuelve a salir en ${e.mundo.esperaHasta - e.semana} semana(s).` };
  if (region && !REGIONES_MUNDO[region]) return { ok: false, motivo: 'Esa región no existe.' };
  if (region && !regionesLibres(e).includes(region)) return { ok: false, motivo: 'Ya tenés una sucursal ahí.' };
  if (region && REGIONES_MUNDO[region].nivel > nivelDesbloqueado(e)) return { ok: false, motivo: `Para abrir ahí primero tenés que tener en 100 una sucursal de nivel ${REGIONES_MUNDO[region].nivel - 1}.` };
  return { ok: true };
}

export function abrirSucursal(e, region, inversion = 'media') {
  const p = puedeAbrirSucursal(e, region);
  if (!p.ok) return p;
  if (!MUNDO.inversiones[inversion]) return { ok: false, motivo: 'Elegí la inversión.' };
  const costo = costoAperturaSucursal(e, region, inversion);
  if (e.plata < costo) return { ok: false, motivo: `Abrir ahí cuesta ${plata$(costo)} y tenés ${plata$(e.plata)}.` };
  gastar(e, costo);
  const prob = probAperturaSucursal(e, region, inversion);
  e.mundo.viaje = { region, inversion, costo, prob, vuelve: e.semana + MUNDO.semanasViaje };
  return { ok: true, mensaje: `${nombreSocio(e)} sale para ${REGIONES_MUNDO[region].nombre} con ${plata$(costo)} para el viaje y la instalación. En ${MUNDO.semanasViaje} semanas vuelve con la respuesta.` };
}

function resolverViaje(e, evento) {
  const v = e.mundo.viaje;
  e.mundo.viaje = null;
  const R = REGIONES_MUNDO[v.region];
  if (azar(e) < v.prob) {
    const rep = MUNDO.inversiones[v.inversion].rep;
    e.mundo.sucursales.push({ region: v.region, rep, equipo: 0, regional: false, publicidad: false, abierta: e.semana, vendido: 0, ultima: null, efectos: {} });
    evento(`🌍 ¡${nombreSocio(e)} abrió la sucursal de ${R.nombre}! Arranca con ${rep} de reputación y un taller básico. Ahí se puede vender ${R.producto.toLowerCase()}.`, 'hito');
  } else {
    e.mundo.esperaHasta = e.semana + MUNDO.esperaSiFalla;
    const excusas = [
      `no consiguió los permisos en ${R.nombre}`,
      `en ${R.nombre} lo estafó un socio local`,
      `en ${R.nombre} nadie entendía lo que quería vender`,
      `perdió el pasaporte en ${R.nombre} y tuvo que volver`,
    ];
    evento(`😓 ${nombreSocio(e)} volvió con las manos vacías: ${excusas[Math.floor(azar(e) * excusas.length)]}. Se perdieron los ${plata$(v.costo)}. Se puede intentar de nuevo en ${MUNDO.esperaSiFalla} semanas.`, 'desastre');
  }
}

export function costoMejoraSucursal(e, s) {
  const sig = MUNDO.equipos[s.equipo + 1];
  if (!sig) return null;
  return redondeoMillon(Dcos(e, REGIONES_MUNDO[s.region].nivel) * sig.costo);
}
export function mejorarSucursal(e, region) {
  const s = e.mundo?.sucursales.find((x) => x.region === region);
  if (!s) return { ok: false, motivo: 'No tenés sucursal ahí.' };
  if (e.semanaEnCurso) return { ok: false, motivo: 'Se decide el domingo.' };
  const costo = costoMejoraSucursal(e, s);
  if (costo === null) return { ok: false, motivo: 'Ya tiene el mejor equipamiento.' };
  if (e.plata < costo) return { ok: false, motivo: `Cuesta ${plata$(costo)} y tenés ${plata$(e.plata)}.` };
  gastar(e, costo);
  s.equipo++;
  return { ok: true, mensaje: `La sucursal de ${REGIONES_MUNDO[region].nombre} pasa a ${MUNDO.equipos[s.equipo].nombre.toLowerCase()} (${plata$(costo)}): ahora puede vender más.` };
}

export function costoRegional(e, s) {
  return redondeoMillon(Dcos(e, REGIONES_MUNDO[s.region].nivel) * MUNDO.costoRegional);
}
export function lanzarRegional(e, region) {
  const s = e.mundo?.sucursales.find((x) => x.region === region);
  if (!s) return { ok: false, motivo: 'No tenés sucursal ahí.' };
  if (e.semanaEnCurso) return { ok: false, motivo: 'Se decide el domingo.' };
  if (s.regional) return { ok: false, motivo: 'Ya lo lanzaste.' };
  if (s.rep < MUNDO.repRegional) return { ok: false, motivo: `Primero la sucursal tiene que llegar a ${MUNDO.repRegional} de reputación.` };
  const costo = costoRegional(e, s);
  if (e.plata < costo) return { ok: false, motivo: `Cuesta ${plata$(costo)} y tenés ${plata$(e.plata)}.` };
  gastar(e, costo);
  s.regional = true;
  return { ok: true, mensaje: `Lanzaste ${REGIONES_MUNDO[region].producto.toLowerCase()} en ${REGIONES_MUNDO[region].nombre} (${plata$(costo)}): se vende más y deja más margen.` };
}

export function costoPublicidadSucursal(e, s) {
  return redondeoMil(Dcos(e, REGIONES_MUNDO[s.region].nivel) * MUNDO.publicidad.costo);
}
export function cambiarPublicidadSucursal(e, region, activa) {
  const s = e.mundo?.sucursales.find((x) => x.region === region);
  if (!s) return { ok: false, motivo: 'No tenés sucursal ahí.' };
  s.publicidad = Boolean(activa);
  return { ok: true, mensaje: activa ? `Publicidad local en ${REGIONES_MUNDO[region].nombre}: ${plata$(costoPublicidadSucursal(e, s))} por semana.` : `Sacaste la publicidad local de ${REGIONES_MUNDO[region].nombre}.` };
}

// Lo que pasa en una sucursal en una semana (sin azar: sirve también para mostrar).
export function cuentaSucursal(e, s) {
  const n = REGIONES_MUNDO[s.region].nivel;
  const N = NIVELES_MUNDO[n];
  const D = Dsem(e, n);
  const ef = s.efectos || {};
  const activo = (k) => ef[k] && e.semana <= ef[k];
  const demanda = D * (MUNDO.repMinima + (1 - MUNDO.repMinima) * (s.rep / 100)) * (s.regional ? 1 + MUNDO.extraRegional : 1) * (activo('torneo') ? 1.5 : 1);
  let capacidad = D * MUNDO.equipos[s.equipo].capacidad;
  if (activo('aduana')) capacidad *= 0.7;
  if (activo('puerto')) capacidad *= 0.5;
  if (enMision(e)) capacidad *= ESPACIO.sucursalesEnMision;
  const ventas = Math.min(demanda, capacidad);
  const atiende = demanda ? ventas / demanda : 1;
  const dolar = e.sud?.dolar || 1;
  const facturacion = ventas * dolar;
  const margen = s.regional ? MUNDO.margenRegional : MUNDO.margen;
  const gastos = Dcos(e, n) * MUNDO.equipos[s.equipo].gastos + (s.publicidad ? costoPublicidadSucursal(e, s) : 0);
  const ganancia = facturacion * margen - gastos;
  const comision = Math.max(0, ganancia) * MUNDO.comisionSocio;
  let dRep = MUNDO.repSemanal * N.crece * (s.publicidad ? 1 + MUNDO.publicidad.extra : 1) * atiende;
  if (atiende < 0.8) dRep -= (0.8 - atiende) * MUNDO.caidaPorFaltante;
  return { demanda, capacidad, ventas, atiende, facturacion: Math.round(facturacion), costoVentas: Math.round(facturacion * (1 - margen)), gastos: Math.round(gastos), ganancia: Math.round(ganancia - comision), comision: Math.round(comision), dRep };
}

function semanaMundo(e, r, evento) {
  const m = e.mundo;
  if (m.viaje && e.semana >= m.viaje.vuelve - 1) resolverViaje(e, evento);
  let fact = 0;
  let gan = 0;
  let com = 0;
  for (const s of m.sucursales) {
    const c = cuentaSucursal(e, s);
    e.plata += c.ganancia;
    r.ingresos += c.facturacion;
    r.gastos += c.facturacion - c.ganancia;
    fact += c.facturacion; gan += c.ganancia; com += c.comision;
    s.vendido += c.facturacion;
    s.rep = limitar(redondear(s.rep + c.dRep, 2), 0, 100);
    s.ultima = { atiende: redondear(c.atiende, 2), ganancia: c.ganancia };
    if (c.atiende < 0.8 && !enMision(e)) evento(`🌍 La sucursal de ${REGIONES_MUNDO[s.region].nombre} no da abasto: atiende el ${pctTxt(c.atiende)} de lo que le piden y pierde reputación. Mejorale el equipamiento.`, 'mala');
  }
  m.comisiones += com;
  if (m.sucursales.length) r.lineas.push(`Las sucursales del mundo vendieron ${plata$(fact)} y dejaron ${plata$(gan)}${com ? ` (ya descontado el 10% de ${nombreSocio(e)}: ${plata$(com)})` : ''}.`);
  if (!enMision(e) && m.sucursales.length && e.semana >= m.eventoProximo) eventoMundo(e, evento);
}

function eventoMundo(e, evento) {
  const m = e.mundo;
  m.eventoProximo = e.semana + enteroEntre(e, MUNDO.eventos.cada.min, MUNDO.eventos.cada.max);
  const s = m.sucursales[Math.floor(azar(e) * m.sucursales.length)];
  const ev = MUNDO.eventos.lista[Math.floor(azar(e) * MUNDO.eventos.lista.length)];
  const R = REGIONES_MUNDO[s.region];
  const monto = redondeoMillon(Dcos(e, R.nivel) * ev.costo);
  const texto = `${ev.texto.replace('{region}', R.nombre)} Cuesta ${plata$(monto)}.`;
  e.decisiones.push({ id: ev.id, texto, monto, region: s.region });
  evento(`🌍 ${texto} Lo decidís el domingo.`, 'oportunidad');
}

// Progreso del mundo: cada región cuenta hasta 80 (lo que hace falta para ganar).
export function progresoMundo(e) {
  const regiones = Object.keys(REGIONES_MUNDO);
  const s = e.mundo?.sucursales || [];
  return Math.round(regiones.reduce((t, id) => t + Math.min(1, (s.find((x) => x.region === id)?.rep || 0) / MUNDO.ganar), 0) / regiones.length * 100);
}

function ganarMundo(e, r, evento) {
  e.mejorDelMundo = true;
  r.hito = 'mejorDelMundo';
  evento(`¡${nombreDelTaller(e)} es la mejor marca del mundo! Tenés sucursales con nombre en las ocho regiones y Sudamérica sigue siendo tuya.`, 'hito');
  iniciarEspacio(e, evento);
}

// =====================================================================
// ---------- El espacio: la misión final secreta ----------
// =====================================================================
function iniciarEspacio(e, evento) {
  e.meta = 'espacio';
  const meses = e.finanzas.meses.slice(-3);
  const semanal = meses.length ? meses.reduce((a, b) => a + b, 0) / meses.length / 4.33 : 0;
  const precio = redondeoMillon(Math.max(ESPACIO.precioMaquina.minimo * ix(e).costos, semanal * ESPACIO.precioMaquina.semanasGanancia));
  e.espacio = { fase: 'noticia', precio, trajes: ESPACIO.trajes, vence: null, calidad: null, mostrado: null, pruebas: [], probadoSemana: null };
  evento('👽 Noticia urgente en todos los diarios del planeta: se descubrió una especie alienígena. Y no tiene qué ponerse.', 'hito');
}

export function puedeComprarSublimadora(e) {
  if (e.meta !== 'espacio' || e.espacio?.fase !== 'noticia') return { ok: false, motivo: 'Todavía no.' };
  if (e.semanaEnCurso) return { ok: false, motivo: 'Se compra el domingo.' };
  if (e.plata < e.espacio.precio) return { ok: false, motivo: `Cuesta ${plata$(e.espacio.precio)} y tenés ${plata$(e.plata)}.` };
  return { ok: true };
}

// Comprar la sublimadora interplanetaria arranca la misión: hay un plazo para entregar todos los trajes.
export function comprarSublimadora(e) {
  const p = puedeComprarSublimadora(e);
  if (!p.ok) return p;
  gastar(e, e.espacio.precio);
  e.maquinas.interplanetaria = true;
  // Máquina nueva: todos arrancan con la mitad de su experiencia en ella
  e.retraso = e.retraso || {};
  e.retraso.interplanetaria = redondear(e.exp / 2, 1);
  for (const emp of e.equipo.empleados) { emp.retraso = emp.retraso || {}; emp.retraso.interplanetaria = redondear(emp.exp / 2, 1); }
  const x = e.espacio;
  x.fase = 'mision';
  x.vence = e.semana + enteroEntre(e, ESPACIO.plazo.min, ESPACIO.plazo.max);
  const disenadores = presentes(e, 'disenador').length ? 5 : 0;
  x.calidad = redondear(40 + formacionTotal(e) / 10 + expEn(e, 'calandra') / 10 + disenadores + entre(e, 0, 8), 1);
  return { ok: true, mensaje: `Compraste la sublimadora interplanetaria (${plata$(x.precio)}). Los alienígenas necesitan ${x.trajes} trajes espaciales en ${x.vence - e.semana} semanas. Mientras tanto, todo el taller trabaja para ellos.` };
}

export function costoPrueba(e) {
  return redondeoMillon((e.espacio?.precio || 0) * ESPACIO.prueba.parte);
}

export function puedeProbar(e) {
  const x = e.espacio;
  if (!enMision(e)) return { ok: false, motivo: 'No hay misión en marcha.' };
  if (e.semanaEnCurso) return { ok: false, motivo: 'Se prueba el domingo.' };
  if (x.probadoSemana === e.semana) return { ok: false, motivo: 'Ya probaste esta semana.' };
  if (!e.stock.traje) return { ok: false, motivo: 'Para probar necesitás al menos un traje hecho.' };
  if (e.plata < costoPrueba(e)) return { ok: false, motivo: `Cada prueba cuesta ${plata$(costoPrueba(e))} y tenés ${plata$(e.plata)}.` };
  return { ok: true };
}

// Probar un traje: se gasta uno, cuesta horas y plata, y te dice qué parte de las especificaciones cumple.
// Con eso corregís los moldes (y los trajes ya hechos se retocan al entregar).
export function probarTrajes(e) {
  const p = puedeProbar(e);
  if (!p.ok) return p;
  const x = e.espacio;
  const costo = costoPrueba(e);
  gastar(e, costo);
  e.horasPerdidas += ESPACIO.prueba.horas;
  e.stock.traje--;
  x.probadoSemana = e.semana;
  x.mostrado = Math.round(x.calidad);
  x.pruebas.push({ semana: e.semana, resultado: x.mostrado });
  x.calidad = redondear(x.calidad + (100 - x.calidad) * entre(e, ESPACIO.prueba.mejora.min, ESPACIO.prueba.mejora.max), 1);
  const voluntario = ['un voluntario de tentáculos largos', 'una alienígena de tres brazos', 'el embajador alienígena (que no se quería sacar el casco)', 'un alienígena muy chiquito', 'una alienígena que brillaba en la oscuridad'][x.pruebas.length % 5];
  return { ok: true, mensaje: `Le probaste un traje a ${voluntario} (${plata$(costo)} y ${ESPACIO.prueba.horas} h): cumple el ${x.mostrado}% de las especificaciones. Con lo que aprendiste corregís los moldes.` };
}

export function puedeEntregar(e) {
  if (!enMision(e)) return { ok: false, motivo: 'No hay misión en marcha.' };
  if (e.semanaEnCurso) return { ok: false, motivo: 'Se entrega el domingo.' };
  if ((e.stock.traje || 0) < e.espacio.trajes) return { ok: false, motivo: `Faltan trajes: tenés ${e.stock.traje || 0} de ${e.espacio.trajes}.` };
  return { ok: true };
}

// Entregar antes del plazo (el domingo). Al vencer, se entrega solo.
export function entregarTrajesAhora(e) {
  const p = puedeEntregar(e);
  if (!p.ok) return p;
  e.espacio.entregarYa = true;
  return { ok: true, mensaje: 'Listo: los trajes se entregan al cerrar esta semana.' };
}

function entregarTrajes(e, r, evento) {
  const x = e.espacio;
  const hechos = e.stock.traje || 0;
  const aprueba = hechos >= x.trajes && x.calidad >= ESPACIO.aprobar;
  x.fase = 'fin';
  x.final = { hechos, calidad: Math.round(x.calidad) };
  x.mostrado = Math.round(x.calidad);
  e.stock.traje = 0;
  if (aprueba) {
    e.fin = 'victoria';
    r.hito = 'mejorDelEspacio';
    evento(`🚀 Entregaste los ${x.trajes} trajes: cumplen el ${Math.round(x.calidad)}% de las especificaciones. Los alienígenas desfilan por la galaxia con tu marca. ¡Sos el mejor del espacio!`, 'hito');
  } else {
    e.fin = 'extincion';
    r.hito = 'extincion';
    const porque = hechos < x.trajes ? `Entregaste ${hechos} de ${x.trajes} trajes` : `Los trajes cumplen apenas el ${Math.round(x.calidad)}% de las especificaciones`;
    evento(`👽 ${porque}. Los alienígenas se ofendieron muchísimo.`, 'desastre');
  }
}

function semanaEspacio(e, r, evento) {
  if (!enMision(e)) return;
  // Mientras todo el taller hace trajes, Sudamérica no recibe nada: la matriz pierde reputación
  for (const l of e.pais?.locales || []) moverRepLocal(e, l, -ESPACIO.caidaMatriz);
  const x = e.espacio;
  const faltan = x.vence - e.semana;
  if (faltan > 0 && faltan <= 2) evento(`👽 Los alienígenas te recuerdan que faltan ${faltan} semana${faltan === 1 ? '' : 's'}. Tenés ${e.stock.traje || 0} de ${x.trajes} trajes${x.mostrado !== null ? ` y la última prueba dio ${x.mostrado}%` : ' y todavía no probaste ninguno'}.`, 'rumor');
}

// =====================================================================
// ---------- Ganchos que llama engine.js ----------
// =====================================================================
export function semanaAvanzada(e, r, evento) {
  if (!e.sud) return;
  if (enSud(e)) semanaSudamerica(e, r, evento);
  if (enMundoOEspacio(e) && e.mundo) semanaMundo(e, r, evento);
  if (e.meta === 'espacio') semanaEspacio(e, r, evento);
  if (r.retenciones) r.lineas.push(`Retenciones por lo que vendiste afuera: ${plata$(r.retenciones)}.`);
}

export function cierreDeMesAvanzado(e, c, r, evento) {
  if (!e.sud) return;
  moverDolar(e);
  elContinental(e, c, evento);
}

export function metasAvanzadas(e, r, evento) {
  if (enSud(e)) {
    if (e.rep >= SUDAMERICA.ganar) { ganarSudamerica(e, r, evento); return; }
    const ganador = Object.entries(e.sud.rivales).filter(([, x]) => x.rep >= 100).map(([id]) => id)[0];
    if (ganador) perderSudamerica(e, r, evento, ganador);
    return;
  }
  if (e.meta === 'mundo') {
    const s = e.mundo.sucursales;
    const todas = Object.keys(REGIONES_MUNDO).every((id) => (s.find((x) => x.region === id)?.rep || 0) >= MUNDO.ganar);
    if (todas && e.rep >= SUDAMERICA.ganar) ganarMundo(e, r, evento);
    return;
  }
  if (enMision(e) && (e.semana >= e.espacio.vence || e.espacio.entregarYa)) entregarTrajes(e, r, evento);
}

// Decisiones de estas etapas. Devuelve undefined si la decisión no es de acá, null si la opción no existe.
export function resolverDecisionAvanzada(e, d, opcion) {
  const def = MAZO.decisiones[d.id];
  if (d.id === 'exclusiva') {
    if (!def.opciones[opcion]) return null;
    const R = RIVALES_SA[d.rival];
    if (!e.sud) return 'Eso ya no corre.';
    if (opcion === 'contraoferta') { gastar(e, d.monto); return `Le ganaste de mano a ${R.nombre}: pagaste ${plata$(d.monto)} y los comercios de ${nombreZona(d.prov)} siguen con vos.`; }
    e.sud.exclusiva.bloqueos[d.prov] = e.semana + SUDAMERICA.exclusiva.semanas - 1;
    return `Lo dejaste pasar: durante ${SUDAMERICA.exclusiva.semanas} semanas la filial de ${nombreZona(d.prov)} vende un ${Math.round(SUDAMERICA.exclusiva.baja * 100)}% menos.`;
  }
  if (!MUNDO.eventos.lista.some((x) => x.id === d.id)) return undefined;
  if (!def.opciones[opcion]) return null;
  const s = e.mundo?.sucursales.find((x) => x.region === d.region);
  if (!s) return 'Eso ya no corre.';
  const R = REGIONES_MUNDO[s.region];
  const paga = opcion === 'paga';
  if (paga) gastar(e, d.monto);
  const mover = (x) => { s.rep = limitar(redondear(s.rep + x, 2), 0, 100); };
  const efecto = (k, semanas) => { (s.efectos ||= {})[k] = e.semana + semanas - 1; };
  switch (`${d.id}.${opcion}`) {
    case 'feriaInt.paga': mover(5); return `Pusiste el stand en ${R.nombre} (${plata$(d.monto)}): +5 de reputación en esa sucursal.`;
    case 'puerto.paga': return `Mandaste todo por avión (${plata$(d.monto)}): en ${R.nombre} ni se enteraron de la huelga.`;
    case 'puerto.no': efecto('puerto', 2); return `Esperaste: durante 2 semanas la sucursal de ${R.nombre} vende la mitad.`;
    case 'influencer.paga': mover(4); return `La influencer mostró tu ropa en ${R.nombre} (${plata$(d.monto)}): +4 de reputación.`;
    case 'influencer.no': mover(1); return `No le pagaste, pero igual se le vio tu marca: +1 en ${R.nombre}.`;
    case 'copias.paga': return `Los abogados cerraron a los copiones de ${R.nombre} (${plata$(d.monto)}).`;
    case 'copias.no': mover(-6); return `Las copias truchas se vendieron como pan: −6 de reputación en ${R.nombre}.`;
    case 'aduana.paga': return `Hiciste todos los trámites nuevos en ${R.nombre} (${plata$(d.monto)}) y seguís igual.`;
    case 'aduana.no': efecto('aduana', 4); return `Aguantaste: durante 4 semanas la sucursal de ${R.nombre} produce un 30% menos.`;
    case 'torneo.paga': mover(6); efecto('torneo', 2); return `Hiciste las camisetas oficiales del torneo en ${R.nombre} (${plata$(d.monto)}): +6 de reputación y 2 semanas vendiendo un 50% más.`;
    case 'feriaInt.no': case 'torneo.no': return 'Lo dejaste pasar.';
    default: return null;
  }
}

export { PAISES_SA, REGIONES_MUNDO, NIVELES_MUNDO, MUNDO, ESPACIO, RIVALES_SA, SUDAMERICA };
