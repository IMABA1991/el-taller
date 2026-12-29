// Pantallas de "El Taller" (versión sin diseño).
import {
  nuevaPartida, publicar, cerrarSemana, validarPublicidad, validarPlan, rechazarPedido, unidadesPedidas,
  calendario, avisoFecha, horasPorUnidad,
  comprarMaquina, pagarPrestamoA, costoPagoAnticipadoA, gastosFijosDelMes, nombreUnidades, migrarPartida, stockTotal, horasDomingo,
  fmt, puedeHacerPromo, HORAS_POR_SEMANA, PRODUCTOS, MAQUINAS, CURSOS, VENTAS, PRESTAMO, TUTORIAL, PROMO,
  PUESTOS, RASGOS, EQUIPO, CAPACITACION, CANSANCIO, mediaSueldo, cupoEquipo, empleadosContratados, chuchuDisponible,
  irALaBolsa, fuisteALaBolsa, llamarAChuchu, rechazarChuchu, publicarAnuncio, descartarAnuncio, contratar, despedir,
  costoDespido, responderAumento, darAumento, horasEmpleado, presentes, capacidadEquipo, repartirProduccion,
  productosParaEnsenar, costoCapacitacion, nombreRasgo,
  confianzaTio, prestamoDisponible, pedirPrestamo, proximaMaquina, horasDisponibles, resolverDecision, esSemanaCyber,
  alquilarLocal, dejarLocal, localActual, precioPedido, leloDeViaje,
  MAZO, LOCALES, VOLANTES, SERVICIOS, CYBER, TRAICIO,
  enProvincia, leloCompite, rumorTraicio, ofertarLicitacion, calidadLicitacion, cambiarDefensa, contratarSeguridad, despedirSeguridad,
  subirSueldoSeguridad, mediaSeguridad, responderPedidoEmpresa, tercerizarPedidoEmpresa, unidadesEmpresa, porCobrar,
  abuelaPide, responderAbuela, tercerizarVarios, tercerizarTodo, tercerizarResto, tercerizadora, factorTercerizar, elegirTercerizadora, TERCERIZADORAS, LELO_EMPLEADO,
  ponerNombreTaller, nombreDelTaller, localesDisponibles, PROVINCIA, LELO_GERENTE, DEFENSAS, SEGURIDAD, EMPRESAS, LICITACION, TERCERIZAR,
  enPais, despuesDeLaCiudad, PROVINCIAS_AR, ENCARGADO, TRANSPORTE, TOPA, MARCAS, DEFENSAS_PAIS, LELO_COMERCIAL, LICITACION_SEGUNDA, PAIS, GRANDES,
  TRAICIO_TEXTOS, elegirOrigen, nombreCiudad, pistaProvincia, abrirLocal, cambiarEncargado, asignarLelo, cambiarDefensaPais, costoDefensaPais,
  gastosLocalesDelMes, provinciasLibres, costoAbrirLocal, alquilerLocal, sueldoEncargado, ofertaPaisVigente, tomarOfertaPais, enCamino,
  costoTraslado, cumpleRequisito, puedeOfertarLicitacion, coberturaRRHH, tieneRRHH, horasCostura, elegirGenero,
  inflacionActual, clientesDeLaSemana, rechazarCliente, marcasRanking, SEMANAS_ONLINE,
  enSudamerica, enMundo, enEspacio, conFiliales, nombreZona, paisesLibres, PAISES_SA, SUDAMERICA, TRANSPORTE_INT, RIVALES_SA, repLicitacion,
} from './engine.js';
import {
  elegirTransporteInt, exclusivaHasta, nombreSocio, nivelDesbloqueado, regionesLibres, costoAperturaSucursal, probAperturaSucursal,
  puedeAbrirSucursal, abrirSucursal, costoMejoraSucursal, mejorarSucursal, costoRegional, lanzarRegional, costoPublicidadSucursal,
  cambiarPublicidadSucursal, cuentaSucursal, progresoMundo, puedeComprarSublimadora, comprarSublimadora, costoPrueba, puedeProbar,
  probarTrajes, puedeEntregar, entregarTrajesAhora, enMision, REGIONES_MUNDO, NIVELES_MUNDO, MUNDO, ESPACIO,
} from './mundo.js';
import { guardar, cargar, borrar } from './storage.js';
import {
  iniciarNube, alCambiar, estadoNube, entrarConGoogle, entrarConEmail, crearCuentaEmail, recuperarClave, navegadorDeApp, salir, bajarPartida, subirPartida,
  leerMiRanking, guardarMiRanking, borrarMiRanking, topRanking, puestoEnRanking,
  crearSala, leerSala, unirseSala, salirDeSala, publicarEnSala, escucharSala, bajarPartidaOnline, normalizarCodigo, SALA, miUid,
} from './nube.js';
import { imagen } from './arte.js';
import { sonido, sonidoDeEvento, alternarSonido, sonidoActivo, flotar, contar } from './efectos.js';
import { alternarMusica, musicaActiva, musicaPara, jingle } from './musica.js';
import { escenaTaller, maquinasDeLaEscena, lugarDe } from './escena.js';
import { animadorTaller } from './vivo.js';
import { escenaPixel, usaPixel } from './pixel.js';
import { animadorPixel, DIA_MIN, DIA_FERIA } from './semana-pixel.js';
import { tarjetaCompartir, compartirImagen, URL_JUEGO } from './compartir.js';
import { mapaPais, leyendaMapa, datosMapaSemana, animadorMapa, duracionDiaMapa, mapaSudamerica, mapaMundo } from './mapa.js';

const app = document.getElementById('app');
let partida = null;

// ---------- Textos para jugadora ----------
// Las frases que le hablan al jugador se pasan a femenino si elegiste "mujer".
// Se aplica a todo lo que aparece en pantalla (incluidos los mensajes del tío, Chuchu y los eventos).
const FRASES_FEMENINO = [
  [/\bcampeón\b/g, 'campeona'],
  [/\bCampeón\b/g, 'Campeona'],
  [/Este pibe va a llegar lejos/g, 'Esta piba va a llegar lejos'],
  [/trabajás solo\b/g, 'trabajás sola'],
  [/Producís solo\b/g, 'Producís sola'],
  [/estás muy cansado\b/g, 'estás muy cansada'],
  [/estás destruido\b/g, 'estás destruida'],
  [/Estás reventado\b/g, 'Estás reventada'],
  [/te quedaste corto\b/g, 'te quedaste corta'],
  [/(Lograste|Volviste a|Volvé a|[Aa]l|para) ser el mejor\b/g, '$1 ser la mejor'],
  [/(Otra vez|Sos|sos) el mejor\b/g, '$1 la mejor'],
  [/el dueño es feo/g, 'la dueña es fea'],
];
function aFemenino(t) {
  return FRASES_FEMENINO.reduce((x, [re, por]) => x.replace(re, por), t);
}
function adaptarTextos(raiz) {
  if (partida?.genero !== 'mujer' || !raiz) return;
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const nuevo = aFemenino(n.data);
    if (nuevo !== n.data) n.data = nuevo;
  }
  raiz.querySelectorAll?.('[title]').forEach((el) => { el.title = aFemenino(el.title); });
}
new MutationObserver((cambios) => {
  for (const c of cambios) c.addedNodes.forEach((n) => (n.nodeType === 1 ? adaptarTextos(n) : n.nodeType === 3 && partida?.genero === 'mujer' && (n.data = aFemenino(n.data))));
}).observe(app, { childList: true, subtree: true });
let plan = null; // paso 2: producción
let pub = null; // paso 1: publicidad
let aviso = null; // mensaje después de una acción (compra, pago)
let confirmarReinicio = false;
let menuAbierto = false;
let anuncioForm = { puesto: 'operario', sueldo: null };
let confirmarDespido = null;
let montoPrestamo = null; // monto que le pedís al tío (préstamo para la próxima máquina)
let ofertaLic = null; // precio por combo que ofertás en la licitación
let temporizadores = [];
let seleccionTerc = null; // pedidos marcados para tercerizar (null = sin modo selección)
let origenForm = { provincia: '', municipio: '', genero: '' }; // provincia y municipio al arrancar
let localForm = { prov: null, variante: 'junior' }; // local que pensás abrir
let cambioEnc = null; // local al que le estás cambiando el encargado
let filialForm = { prov: null, variante: 'junior' }; // filial que pensás abrir (Sudamérica)
let sucursalForm = { region: null, inversion: 'media' }; // sucursal que pensás abrir (mundo)
let plataVista = null; // para mostrar el número que salta cuando cambia la plata
const DIAS_LARGOS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

// ---------- Utilidades ----------
const plata = (n) => `${n < 0 ? '−' : ''}$${fmt(Math.abs(n))}`;

// ---------- Instalar como app (v0.44) ----------
// En Android (Chrome) el navegador avisa que se puede instalar; en iPhone se explica cómo hacerlo desde Safari.
let pedidoInstalar = null;
window.addEventListener('beforeinstallprompt', (ev) => { ev.preventDefault(); pedidoInstalar = ev; if (pantallaActual === 'inicio') pantallaInicio(); });
window.addEventListener('appinstalled', () => { pedidoInstalar = null; });
const yaInstalada = () => window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
const esIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function botonInstalar() {
  if (yaInstalada()) return '';
  if (pedidoInstalar || esIOS()) return '<button type="button" class="chico" id="instalar">📲 Instalar en el celular</button>';
  return '';
}
function conectarInstalar(alTerminar) {
  const b = document.getElementById('instalar');
  if (!b) return;
  b.onclick = async () => {
    if (pedidoInstalar) {
      pedidoInstalar.prompt();
      try { await pedidoInstalar.userChoice; } catch { /* sin respuesta */ }
      pedidoInstalar = null;
      alTerminar?.();
      return;
    }
    const aviso = document.getElementById('invitarAviso');
    if (aviso) aviso.innerHTML = 'En el iPhone: abrí el juego en <strong>Safari</strong>, tocá <strong>Compartir</strong> (el cuadrado con la flecha) y elegí <strong>Agregar a inicio</strong>.';
  };
}
const pct = (v) => `${Math.max(0, Math.min(100, v))}%`;

function planPublicidad() {
  return { horasRedes: partida?.ultimaPublicidad ?? 0, promo: false, feria: false, curso: null, capacitar: null, feriaVendedor: null, volantes: false, volantesVendedor: null, cyber: false };
}

// La producción siempre arranca en cero: lo que falta se muestra resaltado y lo carga el jugador.
function planProduccion() {
  const producir = {};
  for (const id of Object.keys(PRODUCTOS)) producir[id] = 0;
  return { producir, transporte: partida?.pais?.transporte || 'flete' };
}

function prepararPlanes() {
  pub = planPublicidad();
  plan = partida.semanaEnCurso ? planProduccion() : null;
}

function guardarPartida() {
  if (!guardar(partida)) aviso = 'No se pudo guardar la partida en este navegador.';
  programarSubida();
}

// ---------- Nube: cuenta (Google o email) ----------
// La partida se guarda siempre en el navegador; con cuenta, además se sube a la nube (como mucho cada 15 segundos,
// y enseguida al cerrar o esconder la página). Antes de subir nada se compara con lo que ya hay en la nube.
let pantallaActual = 'inicio';
let nubeLista = false; // ya se comparó la nube con este dispositivo: se puede subir
let uidSincronizado = null;
let subidaPendiente = null;
let avisoNube = '';
let conflicto = null; // { local, nube } cuando no está claro cuál seguir

function programarSubida() {
  if (!partida || (!nubeLista && !(partida.online && estadoNube().usuario))) return;
  clearTimeout(subidaPendiente);
  subidaPendiente = setTimeout(subirAhora, 15000);
}
function subirAhora() {
  clearTimeout(subidaPendiente);
  subidaPendiente = null;
  if (!partida) return;
  if (partida.online) { if (estadoNube().usuario) { subirPartida(partida).catch(() => {}); publicarEstadoOnline(); } return; }
  if (!nubeLista) return;
  subirPartida(partida).catch(() => { avisoNube = 'No se pudo subir la partida a la nube. Se reintenta en el próximo guardado.'; });
  actualizarRanking();
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && subidaPendiente) subirAhora(); });
window.addEventListener('pagehide', () => { if (subidaPendiente) subirAhora(); });

const escaparTexto = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const resumenPartida = (p) => `semana ${p.semana}${p.meta ? ` · meta: ${p.meta}` : ''} · $${Math.round(p.plata || 0).toLocaleString('es-AR')}`;
const fechaGuardado = (t) => (t ? new Date(t).toLocaleString('es-AR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'sin fecha');

async function sincronizarNube() {
  const { usuario } = estadoNube();
  if (!usuario) { nubeLista = false; uidSincronizado = null; return; }
  if (uidSincronizado === usuario.uid) return;
  uidSincronizado = usuario.uid;
  leerMiRanking().then((r) => { miRanking = r; }).catch(() => { miRanking = null; });
  let enNube = null;
  try {
    enNube = await bajarPartida();
  } catch {
    avisoNube = 'No se pudo leer la partida de la nube. Por ahora se guarda solo en este navegador.';
    uidSincronizado = null;
    return;
  }
  const actual = partida && !partida.online ? partida : null; // la partida online se sincroniza aparte
  const local = actual || cargar();
  const tLocal = local?._guardado || 0;
  const tNube = enNube?.actualizado || 0;
  if (!enNube) {
    nubeLista = true;
    if (local) subirPartida(local).catch(() => {});
  } else if (!local || tNube === tLocal) {
    // Solo hay partida en la nube (o es la misma): se trae
    if (!local) guardar(enNube.partida, { marcar: false });
    nubeLista = true;
  } else {
    const nubeMasNueva = tNube > tLocal;
    const masNuevaAvanza = nubeMasNueva ? enNube.partida.semana >= local.semana : local.semana >= enNube.partida.semana;
    if (masNuevaAvanza && !(nubeMasNueva && actual)) {
      // La más nueva también es la más avanzada: se sigue esa sin preguntar
      if (nubeMasNueva) guardar(enNube.partida, { marcar: false });
      else subirPartida(local).catch(() => {});
      nubeLista = true;
    } else {
      conflicto = { local, nube: enNube.partida };
    }
  }
  if (conflicto) pantallaConflicto();
  else if (pantallaActual === 'inicio') pantallaInicio();
}

// Dos partidas distintas (este dispositivo y la nube): elige el jugador
function pantallaConflicto() {
  pantallaActual = 'conflicto';
  const { local, nube } = conflicto;
  window.scrollTo(0, 0);
  app.innerHTML = `
    <h1>Tenés dos partidas</h1>
    <p class="suave">La de este dispositivo y la de tu cuenta no coinciden. ¿Con cuál seguís? La otra se pierde.</p>
    <div class="tarjeta"><h3>📱 En este dispositivo</h3><p>${resumenPartida(local)}</p><p class="suave">Guardada: ${fechaGuardado(local._guardado)}</p>
      <button class="boton" id="usarLocal">Seguir con esta</button></div>
    <div class="tarjeta"><h3>☁️ En tu cuenta</h3><p>${resumenPartida(nube)}</p><p class="suave">Guardada: ${fechaGuardado(nube._guardado)}</p>
      <button class="boton" id="usarNube">Seguir con esta</button></div>
  `;
  document.getElementById('usarLocal').onclick = () => {
    conflicto = null;
    nubeLista = true;
    subirPartida(local).catch(() => {});
    if (partida && !partida.online) siguientePantalla(); else pantallaInicio();
  };
  document.getElementById('usarNube').onclick = () => {
    conflicto = null;
    guardar(nube, { marcar: false });
    nubeLista = true;
    if (!partida?.online) partida = null;
    pantallaInicio();
  };
}

alCambiar(() => {
  if (estadoNube().usuario) sincronizarNube();
  else { nubeLista = false; uidSincronizado = null; miRanking = null; }
  if (pantallaActual === 'inicio' && !conflicto) pantallaInicio();
});

let formEmail = false; // se ve el formulario de email y contraseña
let emailEscrito = '';
function bloqueCuenta() {
  const { listo, usuario, fallo } = estadoNube();
  if (!listo) return '<p class="suave">☁️ Conectando con la nube…</p>';
  if (usuario) return `<div class="tarjeta cuenta"><p style="margin:0">☁️ Tu partida se guarda en tu cuenta${usuario.email ? ` (<strong>${escaparTexto(usuario.email)}</strong>)` : ''}: podés seguirla desde otro celular o la PC.</p><div class="alterna" style="margin-top:8px"><button type="button" class="chico" id="salirCuenta">Salir de la cuenta</button></div></div>`;
  const deApp = navegadorDeApp();
  const form = formEmail || deApp ? `<form class="form-email" id="formEmail" autocomplete="on">
      <label>Email <input type="email" id="emailCuenta" autocomplete="username" inputmode="email" value="${escaparTexto(emailEscrito)}" required></label>
      <label>Contraseña <input type="password" id="claveCuenta" autocomplete="current-password" minlength="6" placeholder="6 caracteres o más"></label>
      <div class="alterna"><button type="submit" class="boton" id="entrarEmail">Entrar</button><button type="button" class="boton secundario" id="crearEmail">Crear cuenta</button></div>
      <button type="button" class="chico enlace" id="olvideClave">Me olvidé la contraseña</button>
    </form>` : '<button type="button" class="chico enlace" id="mostrarEmail" style="margin-top:8px">Entrar con email y contraseña</button>';
  return `<div class="tarjeta cuenta"><p style="margin:0">Entrá con una cuenta para guardar la partida en la nube y seguirla desde otro dispositivo. Sin cuenta también se puede jugar: se guarda solo en este navegador.</p>
    ${deApp ? '<p class="suave">Desde el navegador de esta app Google no deja entrar: usá email y contraseña, o abrí el juego en Chrome o Safari.</p>' : '<button type="button" class="boton secundario" id="entrarGoogle" style="margin-top:10px">Entrar con Google</button>'}
    ${form}${fallo ? `<p class="suave">${fallo}</p>` : ''}</div>`;
}
function conectarCuenta() {
  const entrar = document.getElementById('entrarGoogle');
  if (entrar) entrar.onclick = async () => {
    entrar.disabled = true;
    entrar.textContent = 'Abriendo Google…';
    const r = await entrarConGoogle();
    if (!r.ok) { avisoNube = r.motivo; pantallaInicio(); }
  };
  const mostrar = document.getElementById('mostrarEmail');
  if (mostrar) mostrar.onclick = () => { formEmail = true; pantallaInicio(); setTimeout(() => document.getElementById('emailCuenta')?.focus(), 0); };
  const form = document.getElementById('formEmail');
  if (form) {
    const datos = () => {
      emailEscrito = document.getElementById('emailCuenta').value.trim();
      return [emailEscrito, document.getElementById('claveCuenta').value];
    };
    const usar = async (boton, texto, accion) => {
      const [e, c] = datos();
      form.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      boton.textContent = texto;
      const r = await accion(e, c);
      if (!r.ok || r.motivo) { avisoNube = r.motivo; pantallaInicio(); }
    };
    form.onsubmit = (ev) => { ev.preventDefault(); usar(document.getElementById('entrarEmail'), 'Entrando…', entrarConEmail); };
    document.getElementById('crearEmail').onclick = (ev) => usar(ev.currentTarget, 'Creando…', crearCuentaEmail);
    document.getElementById('olvideClave').onclick = (ev) => usar(ev.currentTarget, 'Enviando…', (e) => recuperarClave(e));
  }
  const salirB = document.getElementById('salirCuenta');
  if (salirB) salirB.onclick = async () => {
    if (subidaPendiente) subirAhora();
    await salir();
  };
}

// ---------- Ranking ----------
// Cada jugador con cuenta puede aparecer con un apodo. Se guarda su MEJOR marca en cada ranking (en pesos de enero
// del año 1, sin inflación). Los números los sube el juego de cada uno: las reglas de Firestore rechazan valores imposibles.
let miRanking = null;
let pestanaRanking = 'ganancia';
let etapaRapido = 'ciudad';
const RANKINGS = {
  ganancia: { titulo: 'Más ganó', campo: 'ganancia', explica: 'Ganancia de toda la partida (lo que vendiste menos lo que gastaste).' },
  facturacion: { titulo: 'Más facturó', campo: 'facturacion', explica: 'Todo lo que vendiste en la partida.' },
  rapido: { titulo: 'Más rápido', explica: 'Semanas desde el arranque hasta ganar la etapa: menos es mejor.' },
  lejos: { titulo: 'Más lejos', campo: 'lejos', explica: 'Hasta qué etapa llegaste y con cuánta reputación.' },
};
const ETAPAS_RANKING = ['Ciudad', 'Provincia', 'País', 'Sudamérica', 'Mundo', 'Misión espacial', '🚀 Ganó el juego'];
const ETAPAS_RAPIDO = { ciudad: 'Ciudad', provincia: 'Provincia', pais: 'País', sudamerica: 'Sudamérica', mundo: 'Mundo', espacio: 'Espacio' };
const PALABRAS_FEAS = ['puto', 'puta', 'mierda', 'pelotud', 'boludo', 'forro', 'concha', 'pija', 'verga', 'culo', 'trolo', 'negro de', 'mogolic', 'retrasad', 'nazi', 'hitler', 'idiota', 'imbecil', 'imbécil', 'garcha', 'choto', 'orto'];

function validarApodo(a) {
  const t = (a || '').trim().replace(/\s+/g, ' ');
  if (t.length < 3 || t.length > 20) return { ok: false, motivo: 'El apodo tiene que tener entre 3 y 20 letras.' };
  if (!/^[\p{L}\p{N} ._-]+$/u.test(t)) return { ok: false, motivo: 'Usá solo letras, números, espacios, puntos o guiones.' };
  const plano = t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  if (PALABRAS_FEAS.some((p) => plano.includes(p.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '')))) return { ok: false, motivo: 'Elegí otro apodo, ese no va.' };
  return { ok: true, apodo: t };
}

// Junta la mejor marca de antes con la de la partida actual
function mejoresMarcas(prev, e, apodo) {
  const m = marcasRanking(e);
  const max = (a, b) => Math.round(Math.max(a ?? -Infinity, b ?? -Infinity));
  const lejos = max(prev?.lejos, m.etapa * 1000 + m.rep);
  const d = {
    apodo,
    facturacion: Math.max(0, max(prev?.facturacion, m.facturacion)),
    ganancia: max(prev?.ganancia, m.ganancia),
    lejos,
    etapa: Math.floor(lejos / 1000),
    rep: lejos % 1000,
    semana: max(prev?.semana, m.semana),
    actualizado: Date.now(),
  };
  if (d.ganancia > d.facturacion) d.ganancia = d.facturacion;
  const minimos = { ciudad: 15, provincia: 40, pais: 80, sudamerica: 150, mundo: 220, espacio: 225 };
  for (const k of Object.keys(minimos)) {
    const v = [prev?.[k], m[k]].filter((x) => Number.isInteger(x) && x >= minimos[k]);
    if (v.length) d[k] = Math.min(...v);
  }
  return d;
}

let rankingEnCurso = false;
async function actualizarRanking() {
  if (!miRanking || !partida || rankingEnCurso) return;
  const nuevo = mejoresMarcas(miRanking, partida, miRanking.apodo);
  const cambia = ['facturacion', 'ganancia', 'lejos', 'semana', 'ciudad', 'provincia', 'pais', 'sudamerica', 'mundo', 'espacio'].some((k) => nuevo[k] !== miRanking[k]);
  if (!cambia) return;
  rankingEnCurso = true;
  try { await guardarMiRanking(nuevo); miRanking = nuevo; } catch { /* se reintenta en el próximo guardado */ }
  rankingEnCurso = false;
}

const plataCorta = (n) => {
  const a = Math.abs(n);
  const t = a >= 1e9 ? `${(a / 1e9).toFixed(1).replace('.', ',')} mil M` : a >= 1e6 ? `${(a / 1e6).toFixed(1).replace('.', ',')} M` : a.toLocaleString('es-AR');
  return `${n < 0 ? '−' : ''}$${t}`;
};
function valorRanking(clave, d) {
  if (clave === 'rapido') return `${d[etapaRapido]} semanas`;
  if (clave === 'lejos') return d.etapa >= 6 ? ETAPAS_RANKING[6] : `${ETAPAS_RANKING[d.etapa]} · ${d.rep}${d.etapa === 5 ? '%' : '/100'}`;
  return plataCorta(d[RANKINGS[clave].campo]);
}

async function pantallaRanking(volver, mensaje = '') {
  pantallaActual = 'ranking';
  const clave = pestanaRanking;
  const campo = clave === 'rapido' ? etapaRapido : RANKINGS[clave].campo;
  const menor = clave === 'rapido';
  const { usuario, listo } = estadoNube();
  const pintar = (lista, puesto, error = '') => {
    const tabs = Object.entries(RANKINGS).map(([k, r]) => `<button type="button" class="chico ${k === clave ? 'elegido' : ''}" data-pestana="${k}">${r.titulo}</button>`).join('');
    const subtabs = clave === 'rapido' ? `<div class="alterna" style="margin-top:6px">${Object.entries(ETAPAS_RAPIDO).map(([k, t]) => `<button type="button" class="chico ${k === etapaRapido ? 'elegido' : ''}" data-etapa="${k}">${t}</button>`).join('')}</div>` : '';
    const filas = lista === null ? '<p class="suave">Cargando…</p>'
      : !lista.length ? '<p class="suave">Todavía no hay nadie en este ranking. ¡Podés ser el primero!</p>'
      : `<ol class="ranking">${lista.map((d, i) => `<li class="${usuario && d.uid === usuario.uid ? 'yo' : ''}"><span class="puesto">${i < 3 ? ['🥇', '🥈', '🥉'][i] : `${i + 1}.`}</span><span class="apodo">${escaparTexto(d.apodo)}</span><span class="valor">${valorRanking(clave, d)}</span></li>`).join('')}</ol>`;
    let cuenta;
    if (!listo) cuenta = '<p class="suave">Conectando…</p>';
    else if (!usuario) cuenta = '<p class="suave">Para aparecer en el ranking entrá con tu cuenta (Google o email) desde la pantalla de inicio.</p>';
    else if (!miRanking) cuenta = `<p>Para aparecer, elegí un apodo (no se muestra tu nombre ni tu email):</p>
      <input type="text" id="apodo" maxlength="20" placeholder="Ej: Taller del Oeste" style="width:100%">
      <button type="button" class="boton" id="aparecer" style="margin-top:8px">Aparecer en el ranking</button>`;
    else cuenta = `<p style="margin:0">Aparecés como <strong>${escaparTexto(miRanking.apodo)}</strong>${puesto ? ` · tu puesto acá: <strong>${puesto}°</strong>` : ''}.</p>
      <div class="alterna" style="margin-top:8px"><button type="button" class="chico" id="cambiarApodo">Cambiar apodo</button><button type="button" class="chico" id="noAparecer">Dejar de aparecer</button></div>`;
    window.scrollTo(0, 0);
    app.innerHTML = `
      <h1>🏆 Ranking</h1>
      <p class="suave">Cuenta la mejor marca de cada jugador. La plata va en <strong>pesos de enero del año 1</strong> (sin la inflación), para comparar partidas cortas y largas.</p>
      ${mensaje ? `<div class="tarjeta tio"><p>${mensaje}</p></div>` : ''}
      <div class="tarjeta"><div class="alterna">${tabs}</div>${subtabs}<p class="suave" style="margin-top:8px">${RANKINGS[clave].explica}</p>${error ? `<p class="suave">${error}</p>` : filas}</div>
      <div class="tarjeta">${cuenta}</div>
      <button class="boton secundario" id="volverRanking">Volver</button>
    `;
    app.querySelectorAll('[data-pestana]').forEach((b) => { b.onclick = () => { pestanaRanking = b.dataset.pestana; pantallaRanking(volver); }; });
    app.querySelectorAll('[data-etapa]').forEach((b) => { b.onclick = () => { etapaRapido = b.dataset.etapa; pantallaRanking(volver); }; });
    document.getElementById('volverRanking').onclick = volver;
    const ap = document.getElementById('aparecer');
    if (ap) ap.onclick = async () => {
      const v = validarApodo(document.getElementById('apodo').value);
      if (!v.ok) { pantallaRanking(volver, v.motivo); return; }
      const actual = (partida && !partida.online ? partida : null) || cargar();
      const datos = actual ? mejoresMarcas(null, actual, v.apodo) : { apodo: v.apodo, facturacion: 0, ganancia: 0, lejos: 0, etapa: 0, rep: 0, semana: 1, actualizado: Date.now() };
      try { await guardarMiRanking(datos); miRanking = datos; pantallaRanking(volver, '¡Listo! Ya aparecés en el ranking.'); }
      catch { pantallaRanking(volver, 'No se pudo guardar en el ranking. Probá de nuevo en un rato.'); }
    };
    const cambiar = document.getElementById('cambiarApodo');
    if (cambiar) cambiar.onclick = async () => {
      // Se reusa el formulario del apodo, con el apodo actual cargado
      const prev = miRanking;
      miRanking = null;
      pantallaRanking(volver);
      setTimeout(() => {
        const input = document.getElementById('apodo');
        const boton = document.getElementById('aparecer');
        if (!input || !boton) return;
        input.value = prev.apodo;
        boton.textContent = 'Guardar apodo';
        boton.onclick = async () => {
          const v = validarApodo(input.value);
          if (!v.ok) { miRanking = prev; pantallaRanking(volver, v.motivo); return; }
          const datos = { ...prev, apodo: v.apodo, actualizado: Date.now() };
          try { await guardarMiRanking(datos); miRanking = datos; pantallaRanking(volver, 'Apodo cambiado.'); }
          catch { miRanking = prev; pantallaRanking(volver, 'No se pudo cambiar el apodo.'); }
        };
      }, 0);
    };
    const no = document.getElementById('noAparecer');
    if (no) no.onclick = async () => {
      try { await borrarMiRanking(); miRanking = null; pantallaRanking(volver, 'Ya no aparecés en el ranking. Podés volver cuando quieras.'); }
      catch { pantallaRanking(volver, 'No se pudo sacarte del ranking. Probá de nuevo.'); }
    };
  };
  pintar(null, null);
  if (!estadoNube().disponible) { pintar([], null, 'El ranking necesita conexión con la nube y ahora no está disponible.'); return; }
  try {
    if (usuario && miRanking) await actualizarRanking();
    const lista = await topRanking(campo, menor);
    const mio = miRanking?.[campo];
    const puesto = miRanking && mio != null ? await puestoEnRanking(campo, mio, menor).catch(() => null) : null;
    if (pantallaActual === 'ranking' && pestanaRanking === clave && (clave !== 'rapido' || etapaRapido === campo)) pintar(lista, puesto);
  } catch {
    pintar([], null, 'No se pudo cargar el ranking. Probá de nuevo en un rato.');
  }
}


// ---------- Modo online (v0.42) ----------
// Salas privadas de hasta 5 jugadores. Cada uno juega a su ritmo, todos con la misma semilla (el mismo arranque)
// y el mismo mercado (inflación y dólar). Se ve una tabla en vivo y los logros de los demás llegan como noticias.
// Gana el que gana el espacio en menos semanas de juego; si nadie lo logra en 15 años, el que llegó más lejos.
let nuevaOnline = null; // { codigo, semilla, apodo } mientras se arma la partida
let salaVista = null; // { codigo, filas, error, dejar }
let confirmarSalida = false;
const LOGROS_ONLINE = {
  mejorDeLaCiudad: 'ganó la ciudad', reconquista: 'volvió a ganar la ciudad', perdisteProvincia: 'perdió la provincia con Traicio',
  mejorDeLaProvincia: 'ganó la provincia', mejorDelPais: 'es la marca del país', perdistePais: 'perdió el país con Topa',
  mejorDeSudamerica: 'es la marca de Sudamérica', perdisteSudamerica: 'perdió Sudamérica', mejorDelMundo: 'es la mejor marca del mundo',
  mejorDelEspacio: '¡ganó el espacio! 🚀', extincion: 'provocó la extinción humana 👽', quiebra: 'fundió el taller', tope: 'llegó a los 15 años',
};

function datosOnline(e) {
  const m = marcasRanking(e);
  return {
    apodo: e.online.apodo, semana: Math.min(e.semana, 800), etapa: m.etapa, rep: Math.max(0, Math.min(100, m.rep)), lejos: m.etapa * 1000 + Math.max(0, Math.min(100, m.rep)),
    ganancia: Math.round(m.ganancia || 0), fin: e.fin || '', taller: /^tu taller/i.test(String(nombreDelTaller(e) || '')) ? '' : String(nombreDelTaller(e)).slice(0, 40),
    logros: (e.online.logros || []).slice(-30), actualizado: Date.now(),
  };
}
let publicando = false;
async function publicarEstadoOnline() {
  if (!partida?.online || publicando) return;
  publicando = true;
  try { await publicarEnSala(partida.online.sala, datosOnline(partida)); } catch { /* se reintenta en el próximo guardado */ }
  publicando = false;
}
function anotarLogroOnline(r) {
  if (!partida?.online || !r.hito || !LOGROS_ONLINE[r.hito]) return;
  (partida.online.logros ||= []).push({ s: r.semana, h: r.hito });
  guardarPartida();
  subirAhora();
}

// Orden de la sala: primero los que ganaron el espacio (menos semanas), después el que llegó más lejos
function ordenarSala(filas) {
  const gano = (f) => f.fin === 'victoria';
  return [...filas].sort((a, b) => (gano(b) - gano(a)) || (gano(a) ? a.semana - b.semana : (b.lejos - a.lejos) || (a.semana - b.semana)));
}
// ¿Ya está decidido? Si alguien ganó el espacio en la semana W, cuando todos los demás terminaron o pasaron W.
function resultadoSala(filas) {
  if (!filas.length) return null;
  const orden = ordenarSala(filas);
  const lider = orden[0];
  const terminado = (f) => Boolean(f.fin);
  if (lider.fin === 'victoria' && orden.slice(1).every((f) => terminado(f) || f.semana > lider.semana)) return { ganador: lider };
  if (orden.every(terminado)) return { ganador: lider };
  return { lider };
}
const estadoFila = (f) => ({ victoria: '🚀 ganó el espacio', extincion: '👽 extinción', quiebra: '💀 fundió', tope: '⌛ 15 años' }[f.fin] || '⏳ jugando');
function tablaSala(filas) {
  if (!filas) return '<p class="suave">Cargando la sala…</p>';
  if (!filas.length) return '<p class="suave">Todavía nadie arrancó su partida.</p>';
  const yo = miUid();
  const res = resultadoSala(filas);
  const cab = res.ganador ? `<p><strong>🏆 Ganó ${escaparTexto(res.ganador.apodo)}</strong>${res.ganador.fin === 'victoria' ? ` (espacio en ${res.ganador.semana - 1} semanas)` : ''}.</p>` : `<p class="suave">Va ganando <strong>${escaparTexto(res.lider.apodo)}</strong>.</p>`;
  return `${cab}<ol class="ranking sala">${ordenarSala(filas).map((f, i) => `<li class="${f.uid === yo ? 'yo' : ''}"><span class="puesto">${i < 3 ? ['🥇', '🥈', '🥉'][i] : `${i + 1}.`}</span><span class="apodo">${escaparTexto(f.apodo)}<br><small class="suave">${f.taller ? `${escaparTexto(f.taller)} · ` : ''}sem. ${f.semana} · ${estadoFila(f)}</small></span><span class="valor">${f.etapa >= 6 ? ETAPAS_RANKING[6] : `${ETAPAS_RANKING[f.etapa]} · ${f.rep}${f.etapa === 5 ? '%' : ''}`}<br><small class="suave">${plataCorta(f.ganancia || 0)}</small></span></li>`).join('')}</ol>
    <p class="suave">La plata es la ganancia de toda la partida, en pesos de enero del año 1 (sin inflación).</p>`;
}

// Escucha la sala: actualiza la tabla y junta como noticias los logros nuevos de los demás
function escucharSalaOnline(codigo) {
  if (salaVista?.codigo === codigo) return;
  salaVista?.dejar?.();
  salaVista = { codigo, filas: null, error: '', dejar: null };
  salaVista.dejar = escucharSala(codigo, (filas, error) => {
    if (!salaVista || salaVista.codigo !== codigo) return;
    salaVista.filas = filas;
    salaVista.error = error || '';
    if (filas && partida?.online?.sala === codigo) {
      const o = partida.online;
      o.vistos ||= {};
      for (const f of filas) {
        if (f.uid === miUid()) continue;
        for (const l of f.logros || []) {
          const id = `${f.uid}:${l.s}:${l.h}`;
          if (o.vistos[id]) continue;
          o.vistos[id] = 1;
          if (LOGROS_ONLINE[l.h]) (o.noticias ||= []).push(`${f.apodo} ${LOGROS_ONLINE[l.h]} (semana ${l.s})`);
        }
      }
    }
    if (pantallaActual === 'sala') pintarSala();
  });
}

function avisoNoticiasOnline() {
  const n = partida?.online?.noticias;
  if (!n?.length) return;
  const txt = `📰 Noticias de tu sala: ${n.slice(-5).join(' · ')}.`;
  aviso = aviso ? `${txt}<br>${aviso}` : txt;
  partida.online.noticias = [];
}

let volverSala = null;
function pantallaSala(volver) {
  pantallaActual = 'sala';
  volverSala = volver;
  confirmarSalida = false;
  if (partida?.online) escucharSalaOnline(partida.online.sala);
  pintarSala();
}
function pintarSala() {
  const e = partida;
  const codigo = e?.online?.sala;
  window.scrollTo(0, 0);
  app.innerHTML = `
    <h1>🌐 Tu sala</h1>
    <div class="tarjeta"><p>Código: <strong class="codigo-sala">${codigo}</strong></p>
      <p class="suave">Pasáselo a quien quieras invitar (hasta ${SALA.maxJugadores} jugadores). Cada uno juega a su ritmo, con el mismo arranque, la misma inflación y el mismo dólar.</p>
      <div class="alterna"><button type="button" class="chico" id="compartirSala">Compartir invitación</button></div></div>
    <div class="tarjeta">${salaVista?.error ? `<p class="suave">${salaVista.error}</p>` : tablaSala(salaVista?.filas)}
      <p class="suave">Gana el que gana el espacio en menos semanas de juego. Si nadie lo logra en 15 años (semana ${SEMANAS_ONLINE}), gana el que llegó más lejos.</p></div>
    <button class="boton" id="volverSala">Volver</button>
    <button class="boton secundario ${confirmarSalida ? 'peligro' : ''}" id="dejarSala">${confirmarSalida ? 'Tocá de nuevo: perdés tu partida online' : 'Dejar la sala'}</button>
  `;
  document.getElementById('volverSala').onclick = () => (volverSala || pantallaInicio)();
  document.getElementById('compartirSala').onclick = async () => {
    const url = `${location.origin}${location.pathname}?sala=${codigo}`;
    const texto = `¡Jugá conmigo a El Taller! Entrá con este link o con el código ${codigo} en "Jugar online".`;
    try { if (navigator.share) await navigator.share({ title: 'El Taller', text: texto, url }); else { await navigator.clipboard.writeText(`${texto} ${url}`); aviso = null; document.getElementById('compartirSala').textContent = '¡Copiado!'; } } catch { /* cancelado */ }
  };
  document.getElementById('dejarSala').onclick = async () => {
    if (!confirmarSalida) { confirmarSalida = true; pintarSala(); return; }
    salaVista?.dejar?.();
    salaVista = null;
    await salirDeSala(codigo).catch(() => {});
    borrar('online');
    partida = null;
    pantallaOnline('Dejaste la sala.');
  };
}

// Entrada al modo online: seguir la partida online, crear una sala o unirse con un código
async function pantallaOnline(mensaje = '') {
  pantallaActual = 'online';
  window.scrollTo(0, 0);
  const { listo, usuario } = estadoNube();
  const base = (cuerpo) => {
    app.innerHTML = `<h1>🌐 Jugar online</h1><p class="suave">Salas privadas de hasta ${SALA.maxJugadores} jugadores. Cada uno juega a su ritmo, con el mismo arranque y el mismo mercado; se ven en una tabla en vivo y se enteran de los logros de los demás. Dura hasta 15 años de juego.</p>
      ${mensaje ? `<div class="tarjeta tio"><p>${mensaje}</p></div>` : ''}${cuerpo}<button class="boton secundario" id="volverOnline">Volver</button>`;
    document.getElementById('volverOnline').onclick = pantallaInicio;
  };
  if (!listo) { base('<p class="suave">Conectando con la nube…</p>'); return; }
  if (!usuario) { base('<div class="tarjeta"><p>Para jugar online tenés que entrar con tu cuenta (Google o email y contraseña). Volvé al inicio y entrá desde abajo de todo.</p></div>'); return; }
  base('<p class="suave">Buscando tu partida online…</p>');
  let local = cargar('online');
  try {
    const remota = await bajarPartidaOnline();
    if (remota && (!local || (remota.actualizado || 0) > (local._guardado || 0))) { local = remota.partida; guardar(local, { marcar: false }); }
  } catch { /* sin nube: se usa la de este dispositivo */ }
  if (pantallaActual !== 'online') return;
  if (local?.online) {
    escucharSalaOnline(local.online.sala);
    base(`<div class="tarjeta"><h3>Tu partida online</h3><p>Sala <strong class="codigo-sala">${local.online.sala}</strong> · ${resumenPartida(local)}</p>
      <button class="boton" id="seguirOnline">${local.fin ? 'Ver cómo terminó' : `Continuar (semana ${local.semana})`}</button>
      <button class="boton secundario" id="verSala">Ver la sala</button></div>`);
    const entrar = () => { partida = migrarPartida(local); pantallaActual = 'juego'; prepararPlanes(); };
    document.getElementById('seguirOnline').onclick = () => { entrar(); siguientePantalla(); };
    document.getElementById('verSala').onclick = () => { entrar(); pantallaSala(() => pantallaOnline()); };
    return;
  }
  const codigoLink = normalizarCodigo(new URLSearchParams(location.search).get('sala') || '');
  base(`<div class="tarjeta"><label class="campo"><span>Tu apodo en la sala</span><input type="text" id="apodoOnline" maxlength="20" value="${escaparTexto(miRanking?.apodo || '')}" placeholder="3 a 20 letras"></label></div>
    <div class="tarjeta"><h3>Unirme a una sala</h3><label class="campo"><span>Código</span><input type="text" id="codigoOnline" maxlength="5" value="${codigoLink}" placeholder="Por ejemplo: K7M2Q" style="text-transform:uppercase"></label>
      <button class="boton" id="unirmeOnline">Unirme</button></div>
    <div class="tarjeta"><h3>Crear una sala</h3><p class="suave">Te damos un código para pasarle a tus amigos.</p><button class="boton secundario" id="crearOnline">Crear sala</button></div>`);
  const arrancar = (r) => {
    const v = validarApodo(document.getElementById('apodoOnline').value);
    nuevaOnline = { codigo: r.codigo, semilla: r.sala.semilla, tope: r.sala.tope || SEMANAS_ONLINE, apodo: v.apodo };
    pantallaActual = 'juego';
    pantallaOrigen();
  };
  const usar = async (boton, texto, accion) => {
    const v = validarApodo(document.getElementById('apodoOnline').value);
    if (!v.ok) { pantallaOnline(v.motivo); return; }
    boton.disabled = true; boton.textContent = texto;
    const r = await accion();
    if (!r.ok) { pantallaOnline(r.motivo); return; }
    arrancar(r);
  };
  document.getElementById('crearOnline').onclick = (ev) => usar(ev.currentTarget, 'Creando…', () => crearSala());
  document.getElementById('unirmeOnline').onclick = (ev) => usar(ev.currentTarget, 'Entrando…', () => unirseSala(document.getElementById('codigoOnline').value));
}

function pantallaFinOnline() {
  window.scrollTo(0, 0);
  app.innerHTML = `<h1>Pasaron 15 años ⌛</h1>
    <div class="tarjeta"><p>Se terminó tu partida online. Llegaste a la semana ${partida.semana - 1} con ${nombreDelTaller(partida)}.</p><p>En la sala gana el que ganó el espacio en menos semanas; si nadie lo logró, el que llegó más lejos.</p></div>
    <button class="boton" id="verSalaFin">Ver la sala</button>`;
  document.getElementById('verSalaFin').onclick = () => pantallaSala(() => pantallaInicio());
}

// ---------- Pantalla: inicio ----------
function pantallaInicio() {
  pantallaActual = 'inicio';
  musicaPara('ciudad');
  const guardada = cargar();
  const esperando = !estadoNube().listo;
  app.innerHTML = `
    ${imagen('logo', 'logo')}
    <h1>El Taller</h1>
    <p class="suave">Simulador de emprendedor de sublimación. De una máquina de tazas a ser el mejor de la ciudad (y algún día, del mundo).</p>
    <div class="tarjeta">
      <p>Terminaste el secundario en diciembre y no sabés qué hacer. En las fiestas tu tío, que conoce el rubro, te cuenta que la sublimación puede ser un buen negocio y te ofrece prestarte la plata para arrancar.</p>
      <p>Pero el tío es justo: <strong>le presta lo mismo a tu primo Lelo</strong>, que va a arrancar con lo mismo en tu ciudad.</p>
    </div>
    ${guardada ? `<button class="boton" id="continuar" ${esperando ? 'disabled' : ''}>Continuar partida (semana ${guardada.semana})</button>` : ''}
    <button class="boton ${guardada ? 'secundario' : ''}" id="nueva" ${esperando ? 'disabled' : ''}>Nueva partida</button>
    ${avisoNube ? `<div class="tarjeta tio"><p>${avisoNube}</p></div>` : ''}
    <button class="boton secundario" id="jugarOnline" ${esperando ? 'disabled' : ''}>🌐 Jugar online</button>
    <button class="boton secundario" id="verRanking" ${esperando ? 'disabled' : ''}>🏆 Ranking</button>
    <div class="alterna" style="justify-content:center;margin:6px 0"><button type="button" class="chico" id="musicaInicio">🎵 Música: ${musicaActiva() ? 'sí' : 'no'}</button><button type="button" class="chico" id="invitar">📤 Invitar a un amigo</button>${botonInstalar()}</div>
    <p class="suave centrado" id="invitarAviso"></p>
    ${bloqueCuenta()}
  `;
  avisoNube = '';
  conectarCuenta();
  document.getElementById('verRanking').onclick = () => pantallaRanking(() => pantallaInicio());
  document.getElementById('jugarOnline').onclick = () => pantallaOnline();
  document.getElementById('musicaInicio').onclick = () => { alternarMusica(); pantallaInicio(); };
  document.getElementById('invitar').onclick = async () => {
    const r = await compartirImagen(null, 'Estoy jugando a El Taller: arrancás con una máquina de tazas y un préstamo del tío, y tenés que ganarle a tu primo Lelo. ¿Te animás?');
    document.getElementById('invitarAviso').textContent = r;
  };
  conectarInstalar(() => pantallaInicio());
  document.getElementById('nueva').onclick = () => {
    if (guardada && !confirmarReinicio) {
      confirmarReinicio = true;
      document.getElementById('nueva').textContent = 'Tocá de nuevo para borrar la partida guardada';
      document.getElementById('nueva').classList.add('peligro');
      return;
    }
    confirmarReinicio = false;
    nuevaOnline = null;
    pantallaActual = 'juego';
    pantallaOrigen();
  };
  if (guardada) {
    document.getElementById('continuar').onclick = () => {
      pantallaActual = 'juego';
      partida = migrarPartida(guardada);
      prepararPlanes();
      siguientePantalla();
    };
  }
}

// ---------- Cómo te mostramos (hombre o mujer) ----------
function selectorGenero(elegido) {
  return `<div class="genero">${[['hombre', '🙋‍♂️', 'Hombre'], ['mujer', '🙋‍♀️', 'Mujer']].map(([v, ico, txt]) => `<label><input type="radio" name="genero" value="${v}" ${elegido === v ? 'checked' : ''}><span style="font-size:2.4rem">${ico}</span>${txt}</label>`).join('')}</div>`;
}

// Partidas guardadas de antes: se pregunta una sola vez.
function pantallaGenero() {
  window.scrollTo(0, 0);
  app.innerHTML = `
    <h1>Una cosa más</h1>
    <p class="suave">Ahora el taller te muestra trabajando, con tu equipo. ¿Cómo querés que te dibujemos?</p>
    <div class="tarjeta">${selectorGenero('')}<p class="suave" id="generoError"></p></div>
    <button class="boton" id="seguir">Seguir</button>
  `;
  document.getElementById('seguir').onclick = () => {
    const r = elegirGenero(partida, app.querySelector('input[name="genero"]:checked')?.value);
    if (!r.ok) { document.getElementById('generoError').textContent = r.motivo; return; }
    guardarPartida();
    siguientePantalla();
  };
}

// ---------- Pantalla: de dónde sos ----------
function opcionesProvincia(elegida) {
  const ids = Object.keys(PROVINCIAS_AR).sort((a, b) => PROVINCIAS_AR[a].nombre.localeCompare(PROVINCIAS_AR[b].nombre, 'es'));
  return `<option value="">Elegí tu provincia</option>${ids.map((id) => `<option value="${id}" ${elegida === id ? 'selected' : ''}>${PROVINCIAS_AR[id].nombre}</option>`).join('')}`;
}

function pantallaOrigen() {
  window.scrollTo(0, 0);
  app.innerHTML = `
    <h1>¿De dónde sos?</h1>
    <p class="suave">Ahí arranca tu taller. Cuando te toque pelear el país, tu primer local va a estar en tu provincia.</p>
    <div class="tarjeta">
      <label class="campo"><span>Provincia</span>
        <select id="origenProv">${opcionesProvincia(origenForm.provincia)}</select>
      </label>
      <label class="campo"><span>Municipio o ciudad</span>
        <input type="text" id="origenMuni" maxlength="40" placeholder="Por ejemplo: Río Cuarto" value="${origenForm.municipio}">
      </label>
      <div class="campo"><span>¿Cómo te mostramos en el taller?</span>${selectorGenero(origenForm.genero)}</div>
      <p class="suave" id="origenError"></p>
    </div>
    <button class="boton" id="seguir">Seguir</button>
    <button class="boton secundario" id="volver">Volver</button>
  `;
  document.getElementById('seguir').onclick = () => {
    origenForm = { provincia: document.getElementById('origenProv').value, municipio: document.getElementById('origenMuni').value.trim(), genero: app.querySelector('input[name="genero"]:checked')?.value || '' };
    const err = !origenForm.provincia ? 'Elegí tu provincia.' : !origenForm.municipio ? 'Escribí tu municipio o ciudad.' : !origenForm.genero ? 'Elegí cómo te mostramos.' : '';
    if (err) { document.getElementById('origenError').textContent = err; return; }
    pantallaPrestamo();
  };
  document.getElementById('volver').onclick = pantallaInicio;
}

// ---------- Pantalla: elegir préstamo ----------
function pantallaPrestamo() {
  window.scrollTo(0, 0);
  app.innerHTML = `
    <h1>El préstamo del tío</h1>
    <p>Te presta <strong>${plata(PRESTAMO.monto)}</strong>: alcanza para la máquina de tazas (${plata(MAQUINAS.tazas.precio)}) y unos ${plata(PRESTAMO.monto - MAQUINAS.tazas.precio)} de insumos. ¿Cómo se lo devolvés?</p>
    <div class="tarjeta opcion sec-finanzas">
      <h2>Opción A · Todo junto</h2>
      <ul>
        <li>${plata(PRESTAMO.A.total)} en la semana 52 (20% de interés).</li>
        <li>Si pagás antes, el interés baja (en la semana 26 serían ${plata(costoPagoAnticipadoA(26))}).</li>
        <li>Pagar todo junto te suma mucha confianza con el tío.</li>
        <li>Si no llegás, el tío se enoja mucho.</li>
      </ul>
      <button class="boton" data-opcion="A">Elegir opción A</button>
    </div>
    <div class="tarjeta opcion sec-finanzas">
      <h2>Opción B · Cuotas</h2>
      <ul>
        <li>${PRESTAMO.B.cuotas} cuotas de ${plata(PRESTAMO.B.cuota)} al cierre de cada mes (32% de interés).</li>
        <li>Más cómodo, pero más caro, y no se puede cancelar antes.</li>
        <li>El tío no te vuelve a prestar hasta que termines de pagar.</li>
      </ul>
      <button class="boton" data-opcion="B">Elegir opción B</button>
    </div>
    <button class="boton secundario" id="volver">Volver</button>
  `;
  app.querySelectorAll('[data-opcion]').forEach((b) => {
    b.onclick = () => {
      if (nuevaOnline) {
        const o = nuevaOnline;
        nuevaOnline = null;
        borrar('online');
        partida = nuevaPartida(b.dataset.opcion, o.semilla, origenForm);
        partida.online = { sala: o.codigo, tope: o.tope, semillaMercado: o.semilla, apodo: o.apodo, logros: [], vistos: {}, noticias: [] };
        escucharSalaOnline(o.codigo);
      } else {
        borrar();
        partida = nuevaPartida(b.dataset.opcion, Date.now() >>> 0, origenForm);
      }
      prepararPlanes();
      aviso = `Elegiste la opción ${b.dataset.opcion}. Compraste la máquina de tazas: te quedan ${plata(partida.plata)} para insumos.`;
      guardarPartida();
      if (partida.online) subirAhora();
      pantallaSemana();
    };
  });
  document.getElementById('volver').onclick = pantallaOrigen;
}

// ---------- Bloques comunes ----------
function bloqueEncabezado(e, extra = '') {
  const c = calendario(e.semana);
  const ciudad = e.origen ? nombreCiudad(e) : '';
  // La localidad va al lado del día ("Domingo · Publicidad · Villa María")
  const conDia = ciudad && extra.includes('paso-semana');
  if (conDia) extra = extra.replace(/<\/div>/, ` · ${ciudad}</div>`);
  const fecha = `${c.semanaDelMes}° sem. de ${c.nombreMes.toLowerCase()}${c.anio > 1 ? ` · año ${c.anio}` : ''}${ciudad && !conDia ? ` · ${ciudad}` : ''}`;
  const cab = repCabecera(e);
  return `<div class="encabezado">
      <div class="fila principal">
        <span class="plata">${plata(e.plata)}</span>
        <span class="botones-cabecera"><button class="sonido-boton ${musicaActiva() ? '' : 'apagado'}" id="musicaBoton" aria-label="${musicaActiva() ? 'Apagar la música' : 'Prender la música'}">🎵</button><button class="sonido-boton" id="sonidoBoton" aria-label="${sonidoActivo() ? 'Silenciar' : 'Activar sonido'}">${sonidoActivo() ? '🔊' : '🔇'}</button><button class="menu-boton" id="menuBoton" aria-label="Menú">⋮</button></span>
      </div>
      <div class="rep-cabecera" title="${cab.titulo}">
        <span class="rep-num">${cab.ico} <b>${Math.floor(cab.valor)}</b><small>${cab.de}</small></span>
        <span class="rep-barra"><span style="width:${pct(cab.valor)}"></span></span>
        <span class="rep-meta">${cab.texto}</span>
      </div>
      <div class="fecha">${fecha}</div>
      ${extra}
      ${menuAbierto ? `<div class="menu">
        <button id="menuInicio">Volver al inicio</button>
        ${partida?.online ? '<button id="menuSala">🌐 Tu sala</button>' : ''}
        <button id="menuRanking">🏆 Ranking</button>
        ${partida?.online ? '' : `<button id="reiniciar" class="peligro">${confirmarReinicio ? 'Tocá de nuevo para borrar la partida' : 'Empezar de nuevo'}</button>`}
      </div>` : ''}
    </div>`;
}

// Lo que se muestra arriba, al lado de la plata: la reputación de la meta actual (en el mundo, el progreso;
// en la misión espacial, la última prueba de los trajes).
function repCabecera(e) {
  if (enEspacio(e)) return { ico: '👽', valor: e.espacio?.mostrado ?? 0, de: '%', texto: e.espacio?.mostrado === null || e.espacio?.mostrado === undefined ? 'especificaciones: sin probar' : 'especificaciones (última prueba)', titulo: `Los trajes tienen que cumplir el ${ESPACIO.aprobar}% de las especificaciones` };
  if (enMundo(e)) return { ico: '🌍', valor: progresoMundo(e), de: '/100', texto: 'mundo (sucursales en 80)', titulo: 'Llegá a 80 en las 8 regiones y mantené Sudamérica en 100' };
  const lugar = { sudamerica: ['Sudamérica', 'Sudamérica'], pais: ['país', 'el país'], provincia: ['provincia', 'la provincia'] }[e.meta] || ['ciudad', 'la ciudad'];
  return { ico: '⭐', valor: e.rep, de: '/100', texto: `reputación ${lugar[0]}`, titulo: `Reputación: llegá a 100 para ser el mejor de ${lugar[1]}` };
}

// Secciones contraíbles: cada tarjeta con título lleva un +/− arriba a la derecha (se recuerda por título).
const CLAVE_CONTRAIDAS = 'el-taller-contraidas';
let contraidas = new Set();
try { contraidas = new Set(JSON.parse(localStorage.getItem(CLAVE_CONTRAIDAS) || '[]')); } catch { contraidas = new Set(); }
function claveSeccion(h2) {
  return h2.textContent.replace(/\(.*?\)|[−+]/g, '').replace(/\d+/g, '').trim().slice(0, 40);
}
function hacerContraibles() {
  app.querySelectorAll('.tarjeta').forEach((t) => {
    const h2 = t.querySelector(':scope > h2');
    if (!h2) return;
    const clave = claveSeccion(h2);
    const b = document.createElement('button');
    b.className = 'contraer';
    b.type = 'button';
    const pintar = () => {
      const cerrada = contraidas.has(clave);
      t.classList.toggle('contraida', cerrada);
      b.textContent = cerrada ? '+' : '−';
      b.setAttribute('aria-label', cerrada ? 'Mostrar sección' : 'Achicar sección');
    };
    b.onclick = () => {
      if (contraidas.has(clave)) contraidas.delete(clave); else contraidas.add(clave);
      try { localStorage.setItem(CLAVE_CONTRAIDAS, JSON.stringify([...contraidas])); } catch { /* sin guardado */ }
      pintar();
    };
    t.classList.add('contraible');
    t.prepend(b);
    pintar();
  });
}

// ---------- La escena como menú ----------
// Tocás algo del taller y abajo se ve solo lo de eso. "Ver todo en lista" muestra la pantalla entera, como antes.
const CLAVE_VISTA = 'el-taller-vista';
let vista = 'escena';
try { vista = localStorage.getItem(CLAVE_VISTA) === 'lista' ? 'lista' : 'escena'; } catch { vista = 'escena'; }
let zonaActiva = null;
let zonaDePantalla = null; // para volver a la zona por defecto cuando cambia la pantalla
const ZONAS = {
  pc: { icono: '🖥️', nombre: 'PC' },
  celular: { icono: '📱', nombre: 'Celular' },
  corcho: { icono: '📌', nombre: 'Corcho' },
  puerta: { icono: '🚪', nombre: 'Puerta' },
  cajas: { icono: '📦', nombre: 'Cajas' },
  vos: { icono: '🙋', nombre: 'Vos' },
  equipo: { icono: '👥', nombre: 'Equipo' },
};
const ORDEN_ZONAS = ['pc', 'celular', 'corcho', 'puerta', 'cajas', 'vos', 'equipo'];
const ICONO_MAQUINA = { tazas: '☕', gorras: '🧢', plancha30: '👕', plancha1x1: '🎨', calandra: '🎽', costura: '🧵', bordado: '🪡', interplanetaria: '🚀' };
const datosZona = (id) => ZONAS[id] || { icono: '⚙️', nombre: MAQUINAS[id]?.nombre || id };

// partes: [{ zona, html, alerta, arriba, soloLista, soloEscena }]; zona null = se ve siempre.
// pantalla: clave para saber si cambió (y volver a la zona por defecto).
function armarConEscena(e, partes, { pantalla, porDefecto = 'pc', fantasmas = false, maquinasPrimero = false, cabecera = '' }) {
  const conContenido = partes.filter((x) => x.zona && x.html && !x.soloLista);
  const alertas = new Set(conContenido.filter((x) => x.alerta).map((x) => x.zona));
  if (zonaDePantalla !== pantalla) {
    zonaDePantalla = pantalla;
    zonaActiva = (maquinasPrimero ? [...Object.keys(MAQUINAS), ...ORDEN_ZONAS] : [...ORDEN_ZONAS, ...Object.keys(MAQUINAS)]).find((z) => alertas.has(z)) || porDefecto;
  }
  const lista = vista === 'lista';
  const tarjetaEscena = `<div class="tarjeta">
      ${(usaPixel(e, enPais(e)) ? escenaPixel : escenaTaller)(e, { zona: lista ? null : zonaActiva, alertas: lista ? new Set() : alertas, fantasmas: fantasmas && !lista, enPais: enPais(e), interactiva: !lista, contratar: empleadosContratados(e) < cupoEquipo(e) || !e.equipo.empleados.length, ...vivoDeLaEscena(e, pantalla) })}
      <div class="vista-lista"><button type="button" class="chico" id="vistaBoton">${lista ? '🏠 Ver el taller' : '☰ Ver todo en lista'}</button></div>
    </div>`;
  const arribaHtml = partes.filter((x) => !x.zona && x.arriba).map((x) => x.html).join('');
  const arriba = arribaHtml.trim() ? `<div class="dialogo-escena">${arribaHtml}</div>` : '';
  const abajo = partes.filter((x) => !x.zona && !x.arriba).map((x) => x.html).join('');
  // v0.48: la escena ocupa toda la pantalla acostada; el menú de lo que tocás se abre encima, del lado contrario
  const armar = (izq, der) => `<div class="juego"><div class="col-escena">${izq}<div class="avisos-escena" id="avisosEscena"></div></div><div class="col-panel">${cabecera}${der}</div></div>`;
  if (lista) return armar(tarjetaEscena, `${arribaHtml}${partes.filter((x) => x.zona && !x.soloEscena).map((x) => x.html).join('')}${abajo}`);
  let ventana = '';
  if (zonaActiva) {
    const delPanel = partes.filter((x) => x.zona === zonaActiva && !x.soloLista).map((x) => x.html).join('');
    const d = datosZona(zonaActiva);
    const icono = ICONO_MAQUINA[zonaActiva] || (zonaActiva === 'vos' && e.genero === 'mujer' ? '🙋‍♀️' : d.icono);
    const nombre = MAQUINAS[zonaActiva] ? capitalizarTexto(MAQUINAS[zonaActiva].nombre) : d.nombre;
    ventana = `<div class="ventana-zona lado-der" id="ventanaZona" data-de="${zonaActiva}">
      <div class="ventana-titulo"><span>${icono} ${nombre}${!e.maquinas[zonaActiva] && MAQUINAS[zonaActiva] ? ' <small>(para comprar)</small>' : ''}</span><button type="button" class="ventana-cerrar" id="cerrarVentana" aria-label="Cerrar">✕</button></div>
      <div class="ventana-cuerpo" id="ventanaCuerpo">${arribaHtml}${delPanel || `<div class="tarjeta panel-zona"><p class="suave">Esta vez no hay nada para hacer acá.</p></div>`}</div>
    </div>`;
  }
  return armar(tarjetaEscena, `${pestanasZonas(e, conContenido, alertas)}${ventana ? '' : arriba}${ventana}${abajo}`);
}

const acostado = () => window.matchMedia('(orientation: landscape) and (min-width: 640px)').matches;

// v0.48: el menú se abre del lado contrario a lo que tocaste (acostado: izquierda/derecha)
function ubicarVentana() {
  const v = document.getElementById('ventanaZona');
  const juego = app.querySelector('.juego');
  if (!v || !juego) return;
  const obj = app.querySelector(`.col-escena [data-zona="${v.dataset.de}"]`);
  let izquierda = true;
  if (obj) { const r = obj.getBoundingClientRect(); izquierda = r.left + r.width / 2 < window.innerWidth / 2; }
  v.classList.toggle('lado-der', izquierda);
  v.classList.toggle('lado-izq', !izquierda);
  juego.classList.toggle('ventana-der', izquierda);
  juego.classList.toggle('ventana-izq', !izquierda);
  // El menú ocupa lo que queda entre la plata (arriba) y el botón (abajo)
  const enc = juego.querySelector('.col-panel > .encabezado');
  const barra = juego.querySelector('.col-panel > .barra-inferior');
  if (enc) juego.style.setProperty('--hud', `${enc.offsetHeight + 12}px`);
  if (barra) juego.style.setProperty('--barra', `${barra.offsetHeight + 12}px`);
}

// v0.47: una pestaña por cada cosa del taller que tiene algo para hacer (además de tocar el dibujo)
function pestanasZonas(e, conContenido, alertas) {
  const zonas = [...new Set(conContenido.map((x) => x.zona))];
  const orden = [...Object.keys(MAQUINAS), ...ORDEN_ZONAS];
  zonas.sort((a, b) => orden.indexOf(a) - orden.indexOf(b));
  if (zonas.length < 2) return '';
  return `<div class="pestanas">${zonas.map((z) => {
    const d = datosZona(z);
    const nombre = MAQUINAS[z] ? capitalizarTexto(MAQUINAS[z].nombre.replace(/^Máquina de /, '')) : d.nombre;
    const icono = ICONO_MAQUINA[z] || (z === 'vos' && e.genero === 'mujer' ? '🙋‍♀️' : d.icono);
    return `<button type="button" class="pestana${z === zonaActiva ? ' elegida' : ''}${alertas.has(z) ? ' alerta' : ''}${e.maquinas[z] === false || (MAQUINAS[z] && !e.maquinas[z]) ? ' por-comprar' : ''}" data-ir-zona="${z}"><i>${icono}</i>${nombre}</button>`;
  }).join('')}</div>`;
}

// v0.44: lo que hace "vivo" al taller: la hora (domingo a la mañana, sábado a la tarde), las máquinas que producen y los clientes en la puerta
function vivoDeLaEscena(e, pantalla) {
  const sabado = String(pantalla).startsWith('s') && e.semanaEnCurso;
  const activas = new Set();
  if (sabado && plan?.producir) {
    for (const [id, n] of Object.entries(plan.producir)) if (n > 0 && PRODUCTOS[id]?.maquina) activas.add(PRODUCTOS[id].maquina);
  }
  const clientes = sabado && !enPais(e) ? Math.ceil((e.semanaEnCurso.pedidos || []).filter((p) => !p.rechazado).length / 4) : 0;
  if (usaPixel(e, enPais(e))) return { momento: sabado ? 'tarde' : 'dia', activas };
  return { momento: sabado ? 'sabado' : 'domingo', activas, clientes };
}

// v0.47: en horizontal, lo que pasa en la semana aparece como un cartelito corto sobre la escena (como mucho 3 a la vez)
function avisoEnEscena(item) {
  const caja = document.getElementById('avisosEscena');
  if (!caja || !item?.texto || item.tipo === 'vacio') return;
  // En la feria ya se ve todo en la plaza y en la tabla: sin carteles encima
  if (/feria/i.test(item.texto) || document.querySelector('#tallerPixel .px-viaje, #tallerPixel .px-resultado, #tallerPixel img[src*="plaza-feria"]')) return;
  const a = document.createElement('div');
  a.className = `aviso-escena ${item.tipo || ''}`;
  a.innerHTML = item.texto.length > 90 ? `${item.texto.slice(0, 88)}…` : item.texto;
  caja.appendChild(a);
  while (caja.children.length > 3) caja.firstElementChild.remove();
  setTimeout(() => a.classList.add('se-va'), 3600);
  setTimeout(() => a.remove(), 4200);
}

function conectarEscena() {
  app.querySelectorAll('[data-zona], [data-ir-zona]').forEach((el) => {
    el.addEventListener('click', () => {
      zonaActiva = el.dataset.zona || el.dataset.irZona;
      sonido('click');
      refrescar();
      const t = document.getElementById('ventanaZona');
      if (t && !acostado()) t.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  });
  ubicarVentana();
  const cv = document.getElementById('cerrarVentana');
  if (cv) cv.onclick = () => { zonaActiva = null; sonido('click'); refrescar(); };
  const vb = document.getElementById('vistaBoton');
  if (vb) vb.onclick = () => {
    vista = vista === 'lista' ? 'escena' : 'lista';
    try { localStorage.setItem(CLAVE_VISTA, vista); } catch { /* sin guardado */ }
    refrescar();
  };
}

function conectarMenu() {
  hacerContraibles();
  document.getElementById('menuBoton').onclick = () => { menuAbierto = !menuAbierto; confirmarReinicio = false; refrescar(); };
  const sb = document.getElementById('sonidoBoton');
  if (sb) sb.onclick = () => { alternarSonido(); refrescar(); };
  const mb = document.getElementById('musicaBoton');
  if (mb) mb.onclick = () => { alternarMusica(); refrescar(); };
  // La plata que salta: si cambió desde la última vez que la viste
  const pl = app.querySelector('.encabezado .plata');
  if (partida && pl && plataVista !== null && partida.plata !== plataVista) {
    const d = partida.plata - plataVista;
    flotar(pl, `${d > 0 ? '+' : '−'}${plata(Math.abs(d))}`, d > 0 ? 'positivo' : 'negativo');
    sonido(d > 0 ? 'cobro' : 'gasto');
  }
  if (partida) plataVista = partida.plata;
  const inicio = document.getElementById('menuInicio');
  if (inicio) inicio.onclick = () => { menuAbierto = false; pantallaInicio(); };
  const ms = document.getElementById('menuSala');
  if (ms) ms.onclick = () => { menuAbierto = false; if (subidaPendiente) subirAhora(); pantallaSala(() => { pantallaActual = 'juego'; siguientePantalla(); }); };
  const rk = document.getElementById('menuRanking');
  if (rk) rk.onclick = () => { menuAbierto = false; if (subidaPendiente) subirAhora(); pantallaRanking(() => { pantallaActual = 'juego'; siguientePantalla(); }); };
  const reiniciar = document.getElementById('reiniciar');
  if (reiniciar) reiniciar.onclick = () => {
    if (!confirmarReinicio) { confirmarReinicio = true; refrescar(); return; }
    confirmarReinicio = false;
    menuAbierto = false;
    borrar();
    partida = null;
    pantallaInicio();
  };
}

const capitalizarTexto = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const listaConY = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}` : xs.join(''));

// Inflación: la del último mes, la de los últimos 12 y cuánto falta para que se actualicen precios, sueldos y alquileres
function bloqueInflacion(e) {
  const i = inflacionActual(e);
  if (!e.inflacion?.historial?.length) return '';
  const pc = (x) => `${String(Math.round(x * 10) / 10).replace('.', ',')}%`;
  const ajuste = i.mesesAlProximoAjuste === 1 ? 'a fin de este mes' : `en ${i.mesesAlProximoAjuste} meses`;
  return `<div class="stat"><div class="etiqueta">Inflación del mes pasado</div><div class="valor">${pc(i.mes)}</div><div class="detalle suave">${i.anual !== null ? `Últimos 12 meses: ${pc(i.anual)}. ` : ''}Precios, sueldos y alquileres se actualizan ${ajuste}.</div></div>`;
}

function bloqueEstado(e) {
  const c = calendario(e.semana);
  const p = e.prestamo;
  let estadoPrestamo;
  if (p.pagado) estadoPrestamo = 'Pagado ✔';
  else if (p.opcion === 'A') estadoPrestamo = p.vencido ? `Vencido: debés ${plata(p.deuda)}` : `Opción A · hoy saldás con ${plata(costoPagoAnticipadoA(e.semana, p))}`;
  else estadoPrestamo = `Opción B · ${p.cuotasPagadas + p.cuotasPerdonadas}/${p.cuotas} cuotas de ${plata(p.cuota)}${p.atrasadas ? ` · ${p.atrasadas} atrasada(s)` : ''}`;
  // Rival: Lelo en la ciudad; en la provincia, Traicio Nero (lo que publicó La Voz de Adentro)
  let rival;
  if (enSudamerica(e)) {
    rival = Object.entries(e.sud.rivales).map(([id, x]) => `<div class="stat"><div class="etiqueta con-avatar" style="align-items:center">${imagen(id, 'avatar mini')}<span>${RIVALES_SA[id].nombre}</span></div><div class="valor" style="font-size:${x.visible === null ? '.85rem' : '1.1rem'}">${x.visible === null ? 'Sin noticias todavía' : `${x.visible}/100`}</div><div class="barra"><span style="width:${pct(x.visible || 0)}"></span></div>${x.mesVisible ? `<div class="detalle suave">Según El Continental (${x.mesVisible.toLowerCase()})</div>` : ''}</div>`).join('');
  } else if (enMundo(e) || enEspacio(e)) {
    const m = e.mundo;
    rival = `<div class="stat"><div class="etiqueta">Sudamérica (tu casa matriz)</div><div class="valor">${Math.floor(e.rep)}/100</div><div class="barra"><span style="width:${pct(e.rep)}"></span></div></div>
      <div class="stat"><div class="etiqueta">Sucursales en el mundo</div><div class="valor">${m?.sucursales.length || 0}/8</div><div class="detalle suave">${nombreSocio(e)} cobró ${plata(m?.comisiones || 0)} de comisiones</div></div>`;
  } else if (enPais(e)) {
    const t = e.pais.topa;
    const valor = e.mejorDelPais ? 'Segundo' : t.visible === null ? 'Sin noticias todavía' : `${t.visible}/100`;
    rival = `<div class="stat"><div class="etiqueta con-avatar" style="align-items:center">${imagen('topa', 'avatar mini')}<span>${TOPA.nombre} (la marca de toda la vida)</span></div><div class="valor" style="font-size:${t.visible === null ? '.85rem' : '1.1rem'}">${valor}</div><div class="barra"><span style="width:${pct(e.mejorDelPais ? 0 : t.visible || 0)}"></span></div>${t.mesVisible && !e.mejorDelPais ? `<div class="detalle suave">Según InfoArg (${t.mesVisible.toLowerCase()})</div>` : ''}</div>`;
  } else if (enProvincia(e)) {
    const t = e.traicio;
    const valor = e.mejorDeLaProvincia ? 'Cerró' : t?.visible === null || t?.visible === undefined ? 'Sin noticias todavía' : `${t.visible}/100`;
    rival = `<div class="stat"><div class="etiqueta con-avatar" style="align-items:center">${imagen('judas', 'avatar mini')}<span>${TRAICIO.nombre} (${TRAICIO.empresa})</span></div><div class="valor" style="font-size:${t?.visible === null ? '.85rem' : '1.1rem'}">${valor}</div><div class="barra"><span style="width:${pct(e.mejorDeLaProvincia ? 0 : t?.visible || 0)}"></span></div>${t?.mesVisible && !e.mejorDeLaProvincia ? `<div class="detalle suave">Según La Voz de Adentro (${t.mesVisible.toLowerCase()})</div>` : ''}</div>`;
  } else {
    rival = `<div class="stat"><div class="etiqueta">Lelo (tu primo)</div><div class="valor">${Math.floor(e.primo.rep)}/100</div><div class="barra"><span style="width:${pct(e.primo.rep)}"></span></div></div>`;
  }
  return `<div class="tarjeta">
      <div class="stats">
        ${enMundo(e) || enEspacio(e) ? '' : `<div class="stat"><div class="etiqueta">Reputación (${e.sud ? 'Sudamérica: promedio de los 10 países' : enPais(e) ? 'país: promedio de tus locales' : enProvincia(e) ? 'provincia' : 'ciudad'})</div><div class="valor">${Math.floor(e.rep)}/100</div><div class="barra"><span style="width:${pct(e.rep)}"></span></div></div>`}
        ${e.sud ? `<div class="stat"><div class="etiqueta">Argentina (promedio de tus locales)</div><div class="valor">${Math.floor(e.sud.repArg)}/100</div><div class="barra"><span style="width:${pct(e.sud.repArg)}"></span></div></div>
        <div class="stat"><div class="etiqueta">Dólar exportador</div><div class="valor">${e.sud.dolar >= 1 ? '+' : '−'}${Math.abs(Math.round((e.sud.dolar - 1) * 100))}%</div><div class="detalle suave">Lo que vendés afuera vale ${e.sud.dolar >= 1 ? 'más' : 'menos'} que lo normal</div></div>` : ''}
        ${rival}
        <div class="stat"><div class="etiqueta">Experiencia</div><div class="valor">${Math.floor(e.exp)}/100</div><div class="barra"><span style="width:${pct(e.exp)}"></span></div></div>
        <div class="stat"><div class="etiqueta">Cansancio</div><div class="valor">${Math.round(e.cansancio)}/100</div><div class="barra cansancio"><span style="width:${pct(e.cansancio)}"></span></div></div>
        <div class="stat"><div class="etiqueta">Préstamo</div><div class="valor" style="font-size:.85rem">${estadoPrestamo}</div></div>
        <div class="stat"><div class="etiqueta">Confianza del tío</div><div class="valor">${confianzaTio(e)}/100</div></div>
        <div class="stat"><div class="etiqueta">Equipo · ${localActual(e).nombre.toLowerCase()}</div><div class="valor">${empleadosContratados(e)}/${cupoEquipo(e)}${e.equipo.empleados.some((x) => x.esLelo) ? ' + Lelo' : ''}</div></div>
        ${enPais(e) ? `<div class="stat"><div class="etiqueta">Locales de venta</div><div class="valor">${e.pais.locales.filter((l) => !l.ext).length}/${Object.keys(PROVINCIAS_AR).length}</div></div>${e.sud ? `<div class="stat"><div class="etiqueta">Filiales</div><div class="valor">${e.pais.locales.filter((l) => l.ext).length}/${Object.keys(PAISES_SA).length}</div></div>` : ''}<div class="stat"><div class="etiqueta">En camino</div><div class="valor">${enCamino(e)}</div></div>` : ''}
        <div class="stat"><div class="etiqueta">Sueldos por mes</div><div class="valor">${plata(e.equipo.empleados.reduce((t, x) => t + x.sueldo, 0))}</div></div>
        ${bloqueInflacion(e)}
      </div>
      <p class="suave" style="margin-top:8px">Stock: ${Object.keys(PRODUCTOS).filter((id) => e.maquinas[PRODUCTOS[id].maquina] && (!PRODUCTOS[id].soloPedido || e.stock[id])).map((id) => `${e.stock[id]} ${nombreUnidades(id, e.stock[id])}`).join(' · ')}</p>
      ${porCobrar(e) ? `<p class="suave">Por cobrar de empresas: ${plata(porCobrar(e))} (${e.cobros.map((c) => `${c.cliente} en ${c.semana - e.semana} sem.`).join(', ')}).</p>` : ''}
      ${e.retraso && Object.keys(e.retraso).some((m) => e.retraso[m] >= 1 && e.maquinas[m]) ? `<p class="suave">Todavía te estás acostumbrando a ${Object.keys(e.retraso).filter((m) => e.retraso[m] >= 1 && e.maquinas[m]).map((m) => `la ${MAQUINAS[m].nombre.toLowerCase()}`).join(' y ')}: ahí rendís menos hasta que le agarres la mano.</p>` : ''}
      <p class="suave">Gastos fijos del mes: ${plata(gastosFijosDelMes(e))}${localActual(e).alquiler ? ` (incluye ${plata(localActual(e).alquiler)} de alquiler)` : ''}${e.equipo.empleados.length ? ' más sueldos' : ''}${enPais(e) ? (() => { const g = gastosLocalesDelMes(e); return `, más los locales: ${plata(g.alquileres)} de alquileres, ${plata(g.encargados)} de encargados${g.defensas ? ` y ${plata(g.defensas)} de defensas` : ''}`; })() : ''} (se pagan en la última semana de ${c.nombreMes.toLowerCase()}${c.finDeMes ? ': ¡es esta!' : ''}).</p>
    </div>`;
}

function barraInferior(horas, costo, errores, textoBoton, idBoton) {
  const total = horasDisponibles(partida);
  const horasPct = (horas / total) * 100;
  const ayuda = partida.horasAyuda || 0;
  return `<div class="barra-inferior"><div class="contenido">
      <div class="resumen-plan"><span>Tus horas: <strong>${String(horas).replace('.', ',')}</strong> / ${total}${total !== HORAS_POR_SEMANA ? ` <span class="suave">(esta semana)</span>` : ''}${horas - ayuda > CANSANCIO.umbral ? ' <span class="faltan">te cansa</span>' : ''}</span>${costo !== null ? `<span>Gastás: <strong>${plata(costo)}</strong></span>` : ''}</div>
      <div class="barra horas ${horas > total ? 'pasado' : ''}" style="margin-bottom:8px"><span style="width:${pct(horasPct)}"></span></div>
      ${errores.length ? `<ul class="errores">${errores.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}
      <button class="boton" id="${idBoton}" ${errores.length ? 'disabled' : ''}>${textoBoton}</button>
    </div></div>`;
}

function accionCompra(r) {
  if (!r.ok) sonido('mala');
  aviso = r.ok ? r.mensaje : r.motivo;
  if (r.ok) guardarPartida();
  refrescar(true);
}

function conectarComprasYReinicio() {
  app.querySelectorAll('[data-comprar]').forEach((b) => { b.onclick = () => accionCompra(comprarMaquina(partida, b.dataset.comprar)); });
  const pagar = document.getElementById('pagarTio');
  if (pagar) pagar.onclick = () => accionCompra(pagarPrestamoA(partida));
  app.querySelectorAll('[data-monto-prestamo]').forEach((b) => {
    b.onclick = () => {
      const d = prestamoDisponible(partida);
      montoPrestamo = Math.max(10000, Math.min(d.tope, (montoPrestamo ?? d.tope) + Number(b.dataset.montoPrestamo) * 10000));
      refrescar();
    };
  });
  app.querySelectorAll('[data-pedir-prestamo]').forEach((b) => {
    b.onclick = () => {
      const d = prestamoDisponible(partida);
      const r = pedirPrestamo(partida, b.dataset.pedirPrestamo, montoPrestamo ?? d.tope);
      montoPrestamo = null;
      accionCompra(r);
    };
  });
  app.querySelectorAll('[data-local]').forEach((b) => { b.onclick = () => accionCompra(alquilarLocal(partida, b.dataset.local)); });
  const dejar = document.getElementById('dejarLocal');
  if (dejar) dejar.onclick = () => accionCompra(dejarLocal(partida));
}

function bloquePrestamoNuevo(e) {
  const d = prestamoDisponible(e);
  if (!e.prestamo.pagado) return '';
  if (!d.ok) return `<p class="suave">${d.motivo}</p>`;
  const monto = Math.min(montoPrestamo ?? d.tope, d.tope);
  const totalA = Math.round(monto * (1 + PRESTAMO.interesA));
  const cuotaB = Math.round((monto * (1 + PRESTAMO.interesB)) / PRESTAMO.B.cuotas / 100) * 100;
  return `<div class="subtitulo">Pedirle otro préstamo al tío</div>
    <p class="suave">Para la ${d.maquina.nombre.toLowerCase()} (${plata(d.maquina.precio)}). Con tu confianza (${d.confianza}/100) te presta hasta <strong>${plata(d.tope)}</strong>, el ${Math.round(d.parte * 100)}% de la máquina. Cuanto más cumplidor seas y mejor reputación tengas, más te presta.</p>
    <div class="producto">
      <div class="info"><div class="nombre">Le pedís</div><div class="detalle">hasta ${plata(d.tope)}</div></div>
      <div class="paso"><button data-monto-prestamo="-1" aria-label="Menos">−</button><span class="numero" style="min-width:86px">${plata(monto)}</span><button data-monto-prestamo="1" aria-label="Más">+</button></div>
    </div>
    <div class="alterna">
      <button class="chico" data-pedir-prestamo="A">Opción A: ${plata(totalA)} en un año</button>
      <button class="chico" data-pedir-prestamo="B">Opción B: ${PRESTAMO.B.cuotas} cuotas de ${plata(cuotaB)}</button>
    </div>`;
}

function bloqueComprasYReinicio(e) {
  const p = e.prestamo;
  const local = localActual(e);
  return `<div class="tarjeta sec-finanzas">
      <h2>Comprar y pagar</h2>
      ${Object.keys(MAQUINAS).filter((m) => !e.maquinas[m] && (!MAQUINAS[m].desdePais || enPais(e)) && !MAQUINAS[m].desdeEspacio).map((m) => `<button class="boton secundario" data-comprar="${m}">Comprar ${MAQUINAS[m].nombre.toLowerCase()} (${plata(MAQUINAS[m].precio)})</button>`).join('') || '<p class="suave">Ya tenés todas las máquinas.</p>'}
      <p class="suave">${Object.keys(MAQUINAS).filter((m) => !e.maquinas[m] && !MAQUINAS[m].desdePais && !MAQUINAS[m].desdeEspacio).length ? 'Plancha 30x30: remeras, mangas largas y buzos. Plancha 1x1 m: los mismos en full color, al doble de precio. Calandra: combos para las licitaciones de clubes.' : ''}</p>
      ${enPais(e) && (!e.maquinas.costura || !e.maquinas.bordado) ? `<p class="suave">Estación de costura: con costureros, el corte y la costura de cada combo (${Math.round(horasCostura({ exp: 0 }) * 60)} min) ya no te toca a vos, y podés entrar a licitaciones que piden corte especializado. Estación de bordado: gorras y remeras bordadas (casi el doble de precio), chombas para empresas y escudos bordados para clubes; la manejan solo los bordadores (o vos).</p>` : ''}
      ${p.opcion === 'A' && !p.pagado ? `<button class="boton secundario" id="pagarTio">Pagarle al tío ahora (${plata(p.vencido ? p.deuda : costoPagoAnticipadoA(e.semana, p))})</button>` : ''}
      ${bloquePrestamoNuevo(e)}
      <div class="subtitulo">Dónde trabajás: ${local.nombre.toLowerCase()}</div>
      <p class="suave">Entran hasta ${local.cupo} empleados${local.alquiler ? `. Pagás ${plata(local.alquiler)} de alquiler y ${plata(local.luz)} más de luz por mes` : ''}.</p>
      ${localesDisponibles(e).filter((id) => id !== 'casa' && id !== (e.local || 'casa')).map((id) => `<button class="boton secundario" data-local="${id}">Mudarte a ${LOCALES[id].desdePais ? 'una' : 'un'} ${LOCALES[id].nombre.toLowerCase()}: hasta ${LOCALES[id].cupo} empleados, ${plata(LOCALES[id].alquiler)} + ${plata(LOCALES[id].luz)} de luz por mes${LOCALES[id].localesMin ? ` (con ${LOCALES[id].localesMin} locales de venta abiertos)` : ''}</button>`).join('').replace('a una galpón', 'a un galpón')}
      ${(e.local || 'casa') !== 'casa' ? '<button class="chico" id="dejarLocal">Devolver el local y volver a tu casa</button>' : ''}
      ${!despuesDeLaCiudad(e) ? `<p class="suave">El ${LOCALES.grande.nombre.toLowerCase()} (hasta ${LOCALES.grande.cupo}) se consigue en la provincia.</p>` : !enPais(e) ? `<p class="suave">En el país vas a poder mudarte a un galpón (hasta ${LOCALES.galpon.cupo}) o a una planta industrial pequeña (hasta ${LOCALES.planta.cupo}).</p>` : ''}
    </div>`;
}

// Stock guardado, en grilla: un casillero por producto que fabricás (con su foto y cuántos tenés).
function grillaStock(e) {
  const ids = Object.keys(PRODUCTOS).filter((id) => e.maquinas[PRODUCTOS[id].maquina] || e.stock[id]);
  const total = ids.reduce((t, id) => t + (e.stock[id] || 0), 0);
  return `<div class="tarjeta panel-zona"><h3>📦 Stock guardado: ${total} ${total === 1 ? 'unidad' : 'unidades'}</h3>
    <div class="grilla-stock">${ids.map((id) => `<div class="casillero${e.stock[id] ? '' : ' vacio'}">${imagen(id, 'logo')}<b>${e.stock[id] || 0}</b><span>${PRODUCTOS[id].nombre}</span></div>`).join('')}</div>
    <p class="suave">Lo guardado se usa primero para los pedidos. Lo que sobra se vende en la feria (o lo mandás a los locales).</p>
  </div>`;
}

// Partes de "Comprar y pagar" para la escena: cada máquina, el tío (celular) y la mudanza (puerta).
function htmlMaquinaDomingo(e, m) {
  if (m === 'interplanetaria') return bloqueEspacio(e);
  const mq = MAQUINAS[m];
  const prods = Object.keys(PRODUCTOS).filter((id) => PRODUCTOS[id].maquina === m);
  const lista = prods.map((id) => PRODUCTOS[id].nombre.toLowerCase()).join(', ');
  if (e.maquinas[m]) {
    return `<div class="tarjeta panel-zona"><h3>⚙️ ${mq.nombre}</h3>
      <p class="suave">Hace: ${lista}. El sábado, cuando lleguen los pedidos, tocala para cargar cuánto producir.</p>
      ${prods.map((id) => `<div class="producto">${imagen(id)}<div class="info"><div class="nombre">${PRODUCTOS[id].nombre}</div><div class="detalle">Stock ${e.stock[id]} · ${Math.round(horasPorUnidad(e, id) * 60)} min c/u · costo ${plata(PRODUCTOS[id].costo)}</div></div></div>`).join('')}
    </div>`;
  }
  const d = prestamoDisponible(e);
  return `<div class="tarjeta panel-zona sec-finanzas"><h3>➕ ${mq.nombre}</h3>
    <p class="suave">Todavía no la tenés. Con ella podés hacer: ${lista}.</p>
    <button class="boton secundario" data-comprar="${m}">Comprar ${mq.nombre.toLowerCase()} (${plata(mq.precio)})</button>
    ${e.prestamo.pagado && d.ok && d.maquina?.nombre === mq.nombre ? '<p class="suave">¿No te alcanza? Tocá el celular y llamá al tío: te presta para esta.</p>' : ''}
  </div>`;
}

function bloqueTio(e) {
  const p = e.prestamo;
  const pagar = p.opcion === 'A' && !p.pagado ? `<button class="boton secundario" id="pagarTio">Pagarle al tío ahora (${plata(p.vencido ? p.deuda : costoPagoAnticipadoA(e.semana, p))})</button>` : '';
  const nuevo = bloquePrestamoNuevo(e);
  if (!pagar && !nuevo) return '';
  return `<div class="tarjeta sec-finanzas"><div class="con-avatar" style="align-items:center">${imagen('tio', 'avatar mini')}<h2 style="margin:0">Llamar al tío</h2></div>${pagar}${nuevo}</div>`;
}

function bloqueMudanza(e) {
  const local = localActual(e);
  return `<div class="tarjeta sec-finanzas">
      <h2>Dónde trabajás: ${local.nombre.toLowerCase()}</h2>
      <p class="suave">Entran hasta ${local.cupo} empleados${local.alquiler ? `. Pagás ${plata(local.alquiler)} de alquiler y ${plata(local.luz)} más de luz por mes` : ''}.</p>
      ${localesDisponibles(e).filter((id) => id !== 'casa' && id !== (e.local || 'casa')).map((id) => `<button class="boton secundario" data-local="${id}">Mudarte a ${LOCALES[id].desdePais ? 'una' : 'un'} ${LOCALES[id].nombre.toLowerCase()}: hasta ${LOCALES[id].cupo} empleados, ${plata(LOCALES[id].alquiler)} + ${plata(LOCALES[id].luz)} de luz por mes${LOCALES[id].localesMin ? ` (con ${LOCALES[id].localesMin} locales de venta abiertos)` : ''}</button>`).join('').replace('a una galpón', 'a un galpón')}
      ${(e.local || 'casa') !== 'casa' ? '<button class="chico" id="dejarLocal">Devolver el local y volver a tu casa</button>' : ''}
      ${!despuesDeLaCiudad(e) ? `<p class="suave">El ${LOCALES.grande.nombre.toLowerCase()} (hasta ${LOCALES.grande.cupo}) se consigue en la provincia.</p>` : !enPais(e) ? `<p class="suave">En el país vas a poder mudarte a un galpón (hasta ${LOCALES.galpon.cupo}) o a una planta industrial pequeña (hasta ${LOCALES.planta.cupo}).</p>` : ''}
    </div>`;
}

// ---------- Equipo ----------
const semEquipoPub = () => ({ capacitacion: pub.capacitar, feriaVendedor: pub.feriaVendedor });
const nombreVariante = (x) => (x.esLelo ? (partida?.leloComercial ? 'Gerente comercial' : partida?.leloGerente ? 'Gerente de operaciones' : 'Primo') : PUESTOS[x.puesto].variantes[x.variante].nombre);
const puestosVisibles = (e) => Object.keys(PUESTOS).filter((id) => (!PUESTOS[id].desdeProvincia || despuesDeLaCiudad(e)) && (!PUESTOS[id].desdePais || enPais(e)));
const textoTarea = (c) => (c.puesto === 'disenador'
  ? `no produce: baja los errores de ${PUESTOS.disenador.variantes[c.variante].maquinas.map((m) => MAQUINAS[m].nombre.toLowerCase()).join(' y ')}`
  : c.puesto === 'rrhh' ? 'no produce: atiende a 15 empleados (les baja a la mitad los rasgos malos) y te deja ver el rasgo de los candidatos'
    : `${PUESTOS[c.puesto].horas} h por semana de ${PUESTOS[c.puesto].tarea}${PUESTOS[c.puesto].estacion ? ` (solo en la ${MAQUINAS[PUESTOS[c.puesto].estacion].nombre.toLowerCase()})` : ''}`);
// "Operario · Senior", o solo "Operario" si la variante se llama igual que el puesto
const tituloPuesto = (x) => {
  const p = PUESTOS[x.puesto].nombre;
  const v = nombreVariante(x);
  if (x.esLelo && partida?.leloGerente) return v;
  return v === p ? p : x.esLelo ? `${v} · ${p.toLowerCase()}` : `${p} · ${v}`;
};
const mayuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const listaNombres = (xs) => (xs.length > 4 ? `tus ${xs.length} ${xs.every((x) => x.puesto === 'operario') ? 'operarios' : 'empleados'}`
  : xs.length > 1 ? `${xs.slice(0, -1).map((x) => x.nombre).join(', ')} y ${xs[xs.length - 1].nombre}` : xs.map((x) => x.nombre).join(''));

function lineaVendedores(e) {
  const vs = presentes(e, 'vendedor');
  if (!vs.length) return '';
  const h = vs.reduce((t, v) => t + horasEmpleado(e, v, semEquipoPub()), 0);
  return `<p class="suave" style="margin-top:8px">Además, ${listaNombres(vs)} ${vs.length > 1 ? 'suman' : 'suma'} <strong>${String(h).replace('.', ',')} h</strong> de redes esta semana.</p>`;
}

function opcionVolantesVendedor(e) {
  if (!pub.volantes) return '';
  const v = presentes(e, 'vendedor').find((x) => horasEmpleado(e, x, { capacitacion: pub.capacitar, feriaVendedor: pub.feriaVendedor }) >= VOLANTES.horas);
  if (!v) return '';
  return `<label class="interruptor">
      <span><strong>Que los reparta ${v.nombre}</strong><br><span class="suave">Te ahorrás las ${VOLANTES.horas} h; se las saca a sus horas de redes.</span></span>
      <input type="checkbox" id="volantesVendedor" data-id="${v.id}" ${pub.volantesVendedor === v.id ? 'checked' : ''}>
    </label>`;
}

function bloqueAbuela(e) {
  if (!abuelaPide(e)) return '';
  const primera = e.abuela.veces === 1;
  return `<div class="tarjeta oportunidad">
      <div class="con-avatar">${imagen('abuela')}<p><strong>${primera ? 'La abuela te pide trabajo para Lelo' : 'La abuela vuelve a la carga'}</strong></p></div>
      <p>${primera ? 'Lelo volvió de Santa Clara del Mar y no consigue trabajo. Le lloró a la abuela, y ella te pregunta si le podés dar trabajo en tu taller.' : 'Lelo sigue sin conseguir trabajo y la abuela te vuelve a preguntar si le podés hacer un lugar.'}</p>
      <p class="suave">Lelo no te ocupa un lugar en el equipo: trabaja ${LELO_EMPLEADO.horas} h por semana y cobra ${plata(LELO_EMPLEADO.sueldo)} por mes.</p>
      <div class="alterna"><button class="chico" data-abuela="si">Sí, que venga</button><button class="chico" data-abuela="no">No</button></div>
    </div>`;
}

function bloqueDecision(e) {
  const d = e.decisiones[0];
  if (!d) return '';
  const def = MAZO.decisiones[d.id];
  return `<div class="tarjeta rumor">
      <p><strong>${d.texto}</strong> ${def.pregunta}</p>
      ${Object.entries(def.opciones).map(([id, o]) => `<div class="producto">
        <div class="info"><div class="nombre">${o.texto}</div><div class="detalle">${o.detalle}${d.monto && ['tecnico', 'acepta', 'limpia'].includes(id) ? ` (${plata(d.monto)})` : ''}</div></div>
        <button class="chico" data-decision="${id}">Elegir</button>
      </div>`).join('')}
    </div>`;
}

// ---------- Provincia: Traicio, licitación y defensas ----------
function bloqueLicitacion(e) {
  const a = e.licitacion.abierta;
  if (!a || a.semana !== e.semana) return '';
  const segunda = a.tipo === 'segunda';
  if (ofertaLic === null) ofertaLic = a.oferta ?? a.precioRef;
  const puede = puedeOfertarLicitacion(e);
  const reqs = segunda ? `<div class="subtitulo">Requisitos de esta licitación</div>${a.requisitos.map((id) => `<p class="requisito ${cumpleRequisito(e, id) ? 'si' : 'no'}">${LICITACION_SEGUNDA.requisitos[id]}</p>`).join('')}
    ${a.especial ? `<p class="requisito ${LICITACION_SEGUNDA.especiales[a.especial].requiere.every((m) => e.maquinas[m]) ? 'si' : 'no'}">Pide ${LICITACION_SEGUNDA.especiales[a.especial].texto} (${LICITACION_SEGUNDA.especiales[a.especial].requiere.map((m) => MAQUINAS[m].nombre.toLowerCase()).join(' y ')}): paga más</p>` : ''}` : '';
  const grande = a.grande ? `<div class="con-avatar">${imagen(a.grande.toLowerCase())}<p><strong>Se presenta ${a.grande}</strong> (${GRANDES.find((g) => g.nombre === a.grande)?.logo}). Es una de las grandes marcas deportivas: contra ellos, hoy no hay con qué.</p></div>` : '';
  let pie;
  if (!puede.ok) pie = `<p><strong>${puede.motivo}</strong></p>`;
  else pie = `
      <div class="producto">
        <div class="info"><div class="nombre">Tu precio por combo</div><div class="detalle">${a.oferta ? `Ofertaste ${plata(a.oferta)}` : 'Todavía no ofertaste'}</div></div>
        <div class="paso"><button data-lic="-1" aria-label="Menos">−</button><span class="numero" style="min-width:86px">${plata(ofertaLic)}</span><button data-lic="1" aria-label="Más">+</button></div>
      </div>
      <div class="alterna"><button class="chico" id="ofertar">${a.oferta ? 'Cambiar oferta' : 'Presentar oferta'}</button>${a.oferta ? '<button class="chico" id="noOfertar">Retirar oferta</button>' : ''}</div>`;
  return `<div class="tarjeta sec-trabajo">
      <h2>🏟️ Licitación${segunda ? ' de segunda' : a.tipo === 'primera' ? ' de primera' : ''}: ${a.club}</h2>
      ${a.tipo === 'primera' ? `<div class="con-avatar">${imagen('niko')}${imagen('ardidos')}<p><strong>Se presentan Niko y Ardidos.</strong> Esta vez se les puede ganar: el club es argentino y te mira por tu reputación en Argentina. Si lo vestís vos, suma +${SUDAMERICA.repPrimera} en Argentina y en cada filial. Hace falta un diseñador deportivo.</p></div>` : ''}
      <p class="suave">${a.combos} combos (camiseta + short) en ${a.plazo} semanas. Precio de referencia ${plata(a.precioRef)} por combo; cada uno te cuesta ${plata(a.costo)}. Acá pesan mucho el precio que ofrecés y tu reputación; la calidad suma, pero menos (tu reputación hoy: ${Math.floor(repLicitacion(e, a))}${a.tipo === 'primera' ? ' en Argentina' : ''} · tu calidad: ${calidadLicitacion(e)}). Compiten ${a.rivales.length} taller${a.rivales.length > 1 ? 'es' : ''} más${segunda ? ', y en la segunda hay quien ofrece apenas arriba del mínimo' : ''}. El club adelanta el ${Math.round(a.sena * 100)}%${a.cobroSemanas ? ` y el resto lo paga ${a.cobroSemanas} semanas después de entregar` : ''}; lo que no entregues paga ${a.multa} veces su costo de multa.</p>
      ${grande}${reqs}${pie}
    </div>`;
}

function bloqueProvincia(e) {
  if (!despuesDeLaCiudad(e)) return '';
  let html = '';
  const rumor = rumorTraicio(e);
  if (rumor) html += `<div class="tarjeta rumor con-avatar">${imagen('traicio')}<p>${rumor} Preparate: ${e.defensas.proteccion || e.defensas.seguro || e.seguridad ? 'tus defensas ayudan.' : 'todavía no tenés ninguna defensa.'}</p></div>`;
  html += bloqueLicitacion(e);
  const c = e.licitacion.contrato;
  if (c) html += `<div class="tarjeta sec-trabajo"><p>🏟️ Contrato con <strong>${c.club}</strong>: ${c.combos} combos a ${plata(c.precio)}. Tenés ${e.stock.combo}. Vence en ${Math.max(0, c.vence - e.semana)} semana${c.vence - e.semana === 1 ? '' : 's'}: producilos el sábado.</p></div>`;
  if (enProvincia(e) && !e.mejorDeLaProvincia) {
    const seg = e.seguridad;
    html += `<div class="tarjeta sec-finanzas">
      <h2>Defensas contra ${TRAICIO.nombre}</h2>
      ${Object.entries(DEFENSAS).map(([id, d]) => `<label class="interruptor">
        <span><strong>${d.nombre}</strong> · ${plata(d.costo)} por mes<br><span class="suave">${d.detalle}</span></span>
        <input type="checkbox" data-defensa="${id}" ${e.defensas[id] ? 'checked' : ''}>
      </label>`).join('')}
      <div class="subtitulo con-avatar" style="align-items:center">${imagen('seguridad', 'avatar mini', seg?.genero || 'hombre')}<span>Persona de seguridad</span></div>
      ${seg ? `<p class="suave">Cuida el taller de noche y no ocupa lugar en el equipo. Cobra ${plata(seg.sueldo)} por mes (la media es ${plata(mediaSeguridad(e))}). Si le pagás menos que la media, ${TRAICIO.nombre} la puede comprar y deja de avisarte.</p>
        <div class="alterna"><button class="chico" id="subirSeguridad">Subirle el sueldo</button><button class="chico" id="despedirSeguridad">Despedirla</button></div>`
      : `<p class="suave">Frena algunos sabotajes y te avisa cuando ${TRAICIO.nombre} le hace una oferta a alguien de tu equipo. Lo que te dice siempre es cierto. ${plata(SEGURIDAD.sueldo)} por mes.</p>
        <button class="boton secundario" id="contratarSeguridad">Contratar persona de seguridad</button>`}
    </div>`;
  }
  return html;
}

// ---------- País: locales, encargados, Lelo, defensas y ofertas ----------
const nombreProv = (id) => nombreZona(id);
function htmlRasgosEncargado(enc) {
  if (!enc.visible) return '<div><span class="rasgo">Cómo es: lo vas a conocer trabajando</span></div>';
  if (!enc.rasgos.length) return '<div class="detalle">Ni fu ni fa: nada para destacar.</div>';
  return enc.rasgos.map((r) => { const x = ENCARGADO.rasgos[r]; return `<div><span class="rasgo ${x.bueno ? 'bueno' : 'malo'}">${x.nombre}</span> <span class="detalle">${x.efecto}</span></div>`; }).join('');
}

// Un local (o una filial) con su encargado, su reputación y sus botones.
function htmlLocal(e, l, { leloAca, puedeMoverLelo }) {
  const enc = l.encargado;
  const v = ENCARGADO.variantes[enc.variante];
  const titulo = l.ext ? (enc.genero === 'mujer' ? 'Gerenta' : 'Gerente') : (enc.genero === 'mujer' ? 'Encargada' : 'Encargado');
  const excl = l.ext ? exclusivaHasta(e, l.prov) : null;
  return `<div class="local">
      <div class="cabeza-local"><strong>${nombreProv(l.prov)}${l.origen ? ' <span class="chip">tu ciudad</span>' : ''}${leloAca(l.prov) ? ' <span class="chip">Lelo</span>' : ''}${excl ? ' <span class="chip alerta">exclusividad rival</span>' : ''}</strong><span>${Math.floor(l.rep)}/100</span></div>
      <div class="barra"><span style="width:${pct(l.rep)}"></span></div>
      <div class="detalle con-avatar">${imagen(l.ext ? 'gerente' : 'encargado', 'avatar mini', enc.genero)}<span>${titulo}: ${enc.nombre} (${v.nombre.toLowerCase()}, ${plata(enc.sueldo)} por mes) · alquiler ${plata(alquilerLocal(e, l))}</span></div>
      ${excl ? `<div class="detalle">Hasta ${excl === e.semana ? 'esta semana' : `dentro de ${excl - e.semana + 1} semanas`} vende un ${Math.round(SUDAMERICA.exclusiva.baja * 100)}% menos.</div>` : ''}
      ${htmlRasgosEncargado(enc)}
      <div class="alterna">
        ${e.leloComercial && !leloAca(l.prov) && puedeMoverLelo ? `<button class="chico" data-lelo="${l.prov}">Mandar a Lelo acá</button>` : ''}
        ${cambioEnc === l.prov ? Object.entries(ENCARGADO.variantes).map(([id, x]) => `<button class="chico" data-encargado="${l.prov}" data-variante="${id}">${x.nombre} (${plata(sueldoEncargado(e, id, Boolean(l.ext)))})</button>`).join('') + '<button class="chico" id="cancelarEnc">Cancelar</button>'
          : `<button class="chico" data-cambiar-enc="${l.prov}">Cambiar ${l.ext ? 'gerente' : 'encargado'}</button>`}
      </div>
    </div>`;
}

// Lo que dice el corcho en Sudamérica, el mundo y el espacio.
function textoEtapaAvanzada(e) {
  if (enSudamerica(e)) return `<strong>Peleás Sudamérica contra ${RIVALES_SA.niko.nombre} y ${RIVALES_SA.ardidos.nombre}.</strong> La reputación de Sudamérica es el promedio de los 10 países (Argentina y una filial por país). Las dos marcas suben despacio pero no paran, y la primera que llega a 100 se queda con el continente: El Continental te cuenta cómo vienen una vez por mes. Vestir a un club de primera suma en todos lados.`;
  if (enMundo(e)) return `<strong>Peleás el mundo.</strong> ${nombreSocio(e)} abre las sucursales (tocá la puerta). Hace falta 80 en las 8 regiones con Sudamérica en 100 al mismo tiempo: si descuidás los locales y las filiales, la matriz baja.`;
  if (enEspacio(e)) return e.espacio?.fase === 'mision' ? '<strong>Misión espacial en marcha.</strong> Todo el taller hace trajes. Probalos y corregí antes de que venza el plazo.' : '<strong>Sos la mejor marca del mundo.</strong> Pero en todos los diarios del planeta hay una sola noticia: los alienígenas.';
  return '';
}

// ---------- Sudamérica: filiales ----------
function bloqueSudamerica(e) {
  if (!conFiliales(e)) return '';
  const lel = e.pais.lelo;
  const leloAca = (prov) => e.leloComercial && lel?.local === prov;
  const puedeMoverLelo = e.leloComercial && (!lel.local || e.semana >= lel.cambio + LELO_COMERCIAL.cambioCada);
  const filiales = e.pais.locales.filter((l) => l.ext).sort((a, b) => a.rep - b.rep);
  let html = `<div class="tarjeta sec-trabajo">
      <h2>Tus filiales en Sudamérica (${filiales.length}/${Object.keys(PAISES_SA).length})</h2>
      ${mapaSudamerica(e, { seleccion: filialForm.prov })}
      <p class="suave">La reputación de Sudamérica es el promedio de los 10 países: Argentina (tus locales) y una filial por país. Un país sin filial cuenta 0. Las filiales venden como los locales, pero lo que mandás pasa la aduana, se cobra en dólares (con retenciones) y crecen más despacio: hay que hacerse conocer.${enSudamerica(e) ? ` ${RIVALES_SA.niko.nombre} y ${RIVALES_SA.ardidos.nombre} firman exclusividades con los comercios para dejarte sin dónde vender.` : ''}</p>
      ${filiales.map((l) => htmlLocal(e, l, { leloAca, puedeMoverLelo })).join('') || '<p>Todavía no abriste ninguna filial.</p>'}
    </div>`;
  const libres = paisesLibres(e).sort((a, b) => nombreProv(a).localeCompare(nombreProv(b), 'es'));
  if (libres.length) {
    if (!filialForm.prov || !libres.includes(filialForm.prov)) filialForm.prov = libres[0];
    const c = costoAbrirLocal(e, filialForm.prov);
    html += `<div class="tarjeta sec-finanzas">
      <h2>Abrir una filial</h2>
      <label class="campo"><span>País</span><select class="selector" id="paisFilial">${libres.map((id) => `<option value="${id}" ${id === filialForm.prov ? 'selected' : ''}>${nombreProv(id)}</option>`).join('')}</select></label>
      <p>${pistaProvincia(filialForm.prov)}</p>
      <p class="suave">Alquiler: ${plata(c.alquiler)} por mes. Para abrir pagás el primer mes y el armado, los trámites y el lanzamiento (${plata(c.armado)}${c.descuento ? ', a mitad de precio por la expansión inmediata' : ''}): <strong>${plata(c.total)}</strong>. El gerente cobra el doble que un encargado de local:</p>
      ${Object.entries(ENCARGADO.variantes).map(([id, x]) => `<label class="interruptor">
        <span><strong>${x.nombre}</strong> · ${plata(sueldoEncargado(e, id, true))} por mes<br><span class="suave">${id === 'senior' ? 'Rinde más y trae solo virtudes.' : id === 'junior' ? 'Rinde bien, a veces pierde algún pedido, y trae una virtud y un defecto.' : 'Barato, pero rinde menos y trae dos defectos.'}</span></span>
        <input type="radio" name="varianteFilial" value="${id}" ${filialForm.variante === id ? 'checked' : ''}>
      </label>`).join('')}
      <button class="boton secundario" id="abrirFilial">Abrir la filial de ${nombreProv(filialForm.prov)} (${plata(c.total)})</button>
    </div>`;
  }
  html += `<div class="tarjeta sec-trabajo">
      <h2>Envíos al exterior</h2>
      <p class="suave">Cómo mandás la mercadería a las filiales (se elige acá y vale para todas las semanas).</p>
      ${Object.entries(TRANSPORTE_INT).filter(([, t]) => t.nombre).map(([id, t]) => `<label class="interruptor">
        <span><strong>${t.nombre}</strong> · ${Math.round(t.parte * 100)}% de lo que mandás<br><span class="suave">${t.detalle}</span></span>
        <input type="radio" name="transporteInt" value="${id}" ${e.sud.transporte === id ? 'checked' : ''}>
      </label>`).join('')}
    </div>`;
  return html;
}

// ---------- El mundo: sucursales por región ----------
function bloqueMundo(e) {
  if (!e.mundo) return '';
  const m = e.mundo;
  const socio = nombreSocio(e);
  let html = `<div class="tarjeta sec-trabajo">
      <h2>Tus sucursales en el mundo (${m.sucursales.length}/8)</h2>
      ${mapaMundo(e, { seleccion: sucursalForm.region })}
      <p class="suave">Para ser el mejor del mundo: <strong>80 de reputación en las 8 regiones</strong> y Sudamérica (tu casa matriz) en 100 al mismo tiempo. Cada sucursal es un negocio propio: vende según su reputación y su equipamiento. Si no da abasto, pierde reputación. ${socio} se queda con el 10% de lo que gana cada una.</p>
      ${m.sucursales.map((s) => {
        const R = REGIONES_MUNDO[s.region];
        const c = cuentaSucursal(e, s);
        const mejora = costoMejoraSucursal(e, s);
        const sig = MUNDO.equipos[s.equipo + 1];
        return `<div class="local">
          <div class="cabeza-local"><strong>${R.nombre} <span class="chip">nivel ${R.nivel}</span>${s.rep >= MUNDO.ganar ? ' <span class="chip">✔ 80</span>' : ''}</strong><span>${Math.floor(s.rep)}/100</span></div>
          <div class="barra"><span style="width:${pct(s.rep)}"></span></div>
          <div class="detalle">${MUNDO.equipos[s.equipo].nombre} · atiende el ${Math.round(c.atiende * 100)}% de lo que le piden · deja ${plata(c.ganancia)} por semana${c.atiende < 0.8 ? ' · <strong>no da abasto: pierde reputación</strong>' : ''}</div>
          <div class="detalle">${s.regional ? `Ya vende ${R.producto.toLowerCase()}.` : `Producto de la región: ${R.producto.toLowerCase()} (${s.rep >= MUNDO.repRegional ? `lanzarlo cuesta ${plata(costoRegional(e, s))}` : `se lanza desde ${MUNDO.repRegional} de reputación`}).`}</div>
          <label class="interruptor"><span><strong>Publicidad local</strong> · ${plata(costoPublicidadSucursal(e, s))} por semana<br><span class="suave">La reputación crece un ${Math.round(MUNDO.publicidad.extra * 100)}% más rápido.</span></span><input type="checkbox" data-pub-suc="${s.region}" ${s.publicidad ? 'checked' : ''}></label>
          <div class="alterna">
            ${sig ? `<button class="chico" data-mejorar="${s.region}">Pasar a ${sig.nombre.toLowerCase()} (${plata(mejora)})</button>` : ''}
            ${!s.regional && s.rep >= MUNDO.repRegional ? `<button class="chico" data-regional="${s.region}">Lanzar el producto regional</button>` : ''}
          </div>
        </div>`;
      }).join('') || `<p>Todavía no hay sucursales. ${socio} está listo para viajar.</p>`}
    </div>`;
  // Abrir una sucursal
  const libres = regionesLibres(e);
  const nivel = nivelDesbloqueado(e);
  if (m.viaje) html += `<div class="tarjeta"><p>✈️ <strong>${socio} está en ${REGIONES_MUNDO[m.viaje.region].nombre}</strong> tratando de abrir la sucursal (${Math.round(m.viaje.prob * 100)}% de chances). Vuelve con la respuesta ${m.viaje.vuelve - e.semana <= 1 ? 'esta semana' : `en ${m.viaje.vuelve - e.semana} semanas`}.</p></div>`;
  else if (libres.length) {
    const posibles = libres.filter((id) => REGIONES_MUNDO[id].nivel <= nivel);
    if (!sucursalForm.region || !posibles.includes(sucursalForm.region)) sucursalForm.region = posibles[0] || null;
    const p = puedeAbrirSucursal(e, sucursalForm.region);
    html += `<div class="tarjeta sec-finanzas">
      <h2>Abrir una sucursal</h2>
      <p class="suave">${socio} viaja a la región, paga el viaje y la instalación y vuelve en ${MUNDO.semanasViaje} semanas con la respuesta. Si sale mal se pierde lo invertido y puede volver a intentar más adelante. Para abrir en un nivel hay que tener en 100 una sucursal del nivel anterior.</p>
      ${posibles.length ? `<label class="campo"><span>Región</span><select class="selector" id="regionSuc">${posibles.map((id) => `<option value="${id}" ${id === sucursalForm.region ? 'selected' : ''}>${REGIONES_MUNDO[id].nombre} (nivel ${REGIONES_MUNDO[id].nivel})</option>`).join('')}</select></label>
      <p class="suave">Nivel ${REGIONES_MUNDO[sucursalForm.region].nivel}: costos y precios x${NIVELES_MUNDO[REGIONES_MUNDO[sucursalForm.region].nivel].mult}, dificultad para vender ${NIVELES_MUNDO[REGIONES_MUNDO[sucursalForm.region].nivel].dificultad.toLowerCase()}. Producto propio: ${REGIONES_MUNDO[sucursalForm.region].producto.toLowerCase()}.</p>
      ${Object.entries(MUNDO.inversiones).map(([id, x]) => `<label class="interruptor">
        <span><strong>Inversión ${x.nombre.toLowerCase()}</strong> · ${plata(costoAperturaSucursal(e, sucursalForm.region, id))}<br><span class="suave">Arranca con ${x.rep} de reputación · ${Math.round(probAperturaSucursal(e, sucursalForm.region, id) * 100)}% de que salga bien</span></span>
        <input type="radio" name="inversion" value="${id}" ${sucursalForm.inversion === id ? 'checked' : ''}>
      </label>`).join('')}
      ${p.ok ? `<button class="boton secundario" id="abrirSucursal">Mandar a ${socio} a ${REGIONES_MUNDO[sucursalForm.region].nombre}</button>` : `<p><strong>${p.motivo}</strong></p>`}` : `<p>Para seguir abriendo, primero llevá a 100 una sucursal de nivel ${nivel}.</p>`}
      ${libres.some((id) => REGIONES_MUNDO[id].nivel > nivel) ? `<p class="suave">Todavía cerradas: ${libres.filter((id) => REGIONES_MUNDO[id].nivel > nivel).map((id) => REGIONES_MUNDO[id].nombre).join(', ')}.</p>` : ''}
    </div>`;
  }
  return html;
}

// ---------- La misión espacial ----------
function bloqueEspacio(e) {
  const x = e.espacio;
  if (!x) return '';
  if (x.fase === 'noticia') {
    const p = puedeComprarSublimadora(e);
    return `<div class="tarjeta mision">
      <h2>👽 La misión final</h2>
      <div class="con-avatar">${imagen('alien')}<p style="margin:0">Se descubrió una especie alienígena y <strong>no tiene qué ponerse</strong>. Si alguien en el planeta puede vestirlos, sos vos.</p></div>
      <p>Necesitan <strong>${x.trajes} trajes espaciales</strong> que cumplan al menos el <strong>${ESPACIO.aprobar}%</strong> de sus especificaciones, en ${ESPACIO.plazo.min} a ${ESPACIO.plazo.max} semanas. Para hacerlos hace falta la <strong>sublimadora interplanetaria</strong>: ${plata(x.precio)}.</p>
      <p class="suave">Ojo: mientras hagas trajes, todo el taller trabaja para ellos. Los locales y las filiales no reciben nada (Sudamérica pierde reputación) y las sucursales venden la mitad. Los gastos siguen. Juntá un buen colchón antes de arrancar.</p>
      ${p.ok ? '<button class="boton" id="comprarSublimadora">Comprar la sublimadora y aceptar la misión</button>' : `<p><strong>${p.motivo}</strong></p>`}
    </div>`;
  }
  if (x.fase !== 'mision') return '';
  const faltan = x.vence - e.semana;
  const pp = puedeProbar(e);
  const pe = puedeEntregar(e);
  return `<div class="tarjeta mision">
      <h2>🚀 Misión espacial</h2>
      <div class="con-avatar">${imagen('traje')}<span class="suave">Los alienígenas esperan sus trajes.</span></div>
      <p>Trajes hechos: <strong>${e.stock.traje || 0} de ${x.trajes}</strong>. Plazo: ${faltan <= 0 ? '<strong>se entregan esta semana</strong>' : `${faltan} semana${faltan === 1 ? '' : 's'}`}. Se hacen el sábado en la sublimadora (${Math.round(horasPorUnidad(e, 'traje') * 60)} min cada uno, entre vos y tus operarios).</p>
      <div class="barra"><span style="width:${pct(((e.stock.traje || 0) / x.trajes) * 100)}"></span></div>
      <p>${x.mostrado === null ? 'Todavía no probaste ningún traje: no sabés cuánto cumplen.' : `Última prueba: cumplen el <strong>${x.mostrado}%</strong> de las especificaciones (después corregiste los moldes).`} Hace falta el ${ESPACIO.aprobar}%.</p>
      ${x.pruebas.length ? `<p class="suave">Pruebas: ${x.pruebas.map((t) => `${t.resultado}%`).join(' → ')}</p>` : ''}
      <p class="suave">Cada prueba gasta un traje, ${ESPACIO.prueba.horas} h tuyas y ${plata(costoPrueba(e))}. Te dice cuánto cumplen y con eso corregís los moldes (los trajes ya hechos se retocan al entregar). Una por semana. Si al vencer el plazo no están todos o no cumplen, los alienígenas se lo van a tomar muy mal.</p>
      <div class="alterna">
        ${pp.ok ? '<button class="chico" id="probarTrajes">Probar un traje</button>' : `<span class="suave">${pp.motivo}</span>`}
        ${pe.ok && !x.entregarYa ? '<button class="chico" id="entregarTrajes">Entregar los trajes esta semana</button>' : x.entregarYa ? '<span class="chip">se entregan esta semana</span>' : ''}
      </div>
    </div>`;
}

function conectarAvanzado() {
  const pf = document.getElementById('paisFilial');
  if (pf) pf.onchange = () => { filialForm.prov = pf.value; refrescar(); };
  app.querySelectorAll('.mapa [data-pais-sa]').forEach((el) => {
    el.onclick = () => {
      if (!paisesLibres(partida).includes(el.dataset.paisSa)) return;
      filialForm.prov = el.dataset.paisSa; sonido('click'); refrescar();
      document.getElementById('paisFilial')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
  });
  app.querySelectorAll('input[name="varianteFilial"]').forEach((r) => { r.onchange = () => { filialForm.variante = r.value; refrescar(); }; });
  const af = document.getElementById('abrirFilial');
  if (af) af.onclick = () => accionCompra(abrirLocal(partida, filialForm.prov, filialForm.variante));
  app.querySelectorAll('input[name="transporteInt"]').forEach((r) => { r.onchange = () => { elegirTransporteInt(partida, r.value); guardarPartida(); refrescar(); }; });
  // Mundo
  const rs = document.getElementById('regionSuc');
  if (rs) rs.onchange = () => { sucursalForm.region = rs.value; refrescar(); };
  app.querySelectorAll('.mapa [data-region]').forEach((el) => {
    el.onclick = () => {
      if (!regionesLibres(partida).includes(el.dataset.region)) return;
      sucursalForm.region = el.dataset.region; sonido('click'); refrescar();
    };
  });
  app.querySelectorAll('input[name="inversion"]').forEach((r) => { r.onchange = () => { sucursalForm.inversion = r.value; refrescar(); }; });
  const as = document.getElementById('abrirSucursal');
  if (as) as.onclick = () => accionCompra(abrirSucursal(partida, sucursalForm.region, sucursalForm.inversion));
  app.querySelectorAll('[data-mejorar]').forEach((b) => { b.onclick = () => accionCompra(mejorarSucursal(partida, b.dataset.mejorar)); });
  app.querySelectorAll('[data-regional]').forEach((b) => { b.onclick = () => accionCompra(lanzarRegional(partida, b.dataset.regional)); });
  app.querySelectorAll('[data-pub-suc]').forEach((i) => { i.onchange = (ev) => accionCompra(cambiarPublicidadSucursal(partida, i.dataset.pubSuc, ev.target.checked)); });
  // Espacio
  const cs = document.getElementById('comprarSublimadora');
  if (cs) cs.onclick = () => accionCompra(comprarSublimadora(partida));
  const pt = document.getElementById('probarTrajes');
  if (pt) pt.onclick = () => accionCompra(probarTrajes(partida));
  const et = document.getElementById('entregarTrajes');
  if (et) et.onclick = () => accionCompra(entregarTrajesAhora(partida));
}

function bloquePais(e) {
  if (!enPais(e)) return '';
  const lel = e.pais.lelo;
  const leloAca = (prov) => e.leloComercial && lel?.local === prov;
  const puedeMoverLelo = e.leloComercial && (!lel.local || e.semana >= lel.cambio + LELO_COMERCIAL.cambioCada);
  const locales = [...e.pais.locales].filter((l) => !l.ext).sort((a, b) => (b.origen ? 1 : 0) - (a.origen ? 1 : 0) || a.rep - b.rep);
  let html = bloqueSudamerica(e) + `<div class="tarjeta sec-trabajo">
      <h2>Tus locales (${locales.length})</h2>
      ${mapaPais(e, { seleccion: localForm.prov })}
      ${leyendaMapa()}
      <p class="suave">${e.sud ? 'Argentina cuenta como uno de los 10 países: su reputación es el promedio de tus locales. Si no les mandás lo que piden, baja.' : 'Tocá una provincia sin local para ver cuánto cuesta abrir ahí. Venden ellos: juntan pedidos en la semana, el sábado producís y mandás, y llegan la semana siguiente. La reputación del país es el promedio de tus locales: un local nuevo arranca en 0. Cuantos más locales, más rápido crecen todos.'}</p>
      ${locales.map((l) => htmlLocal(e, l, { leloAca, puedeMoverLelo })).join('')}
      ${e.leloComercial && !puedeMoverLelo ? `<p class="suave">A Lelo lo podés cambiar de local una vez por mes (en ${lel.cambio + LELO_COMERCIAL.cambioCada - e.semana} semana${lel.cambio + LELO_COMERCIAL.cambioCada - e.semana === 1 ? '' : 's'}).</p>` : ''}
      ${cambioEnc ? '<p class="suave">Cambiar de encargado cuesta medio sueldo del que se va, más lo trabajado en el mes.</p>' : ''}
    </div>`;

  // Abrir un local
  const libres = provinciasLibres(e).sort((a, b) => nombreProv(a).localeCompare(nombreProv(b), 'es'));
  if (libres.length) {
    if (!localForm.prov || !libres.includes(localForm.prov)) localForm.prov = libres[0];
    const c = costoAbrirLocal(e, localForm.prov);
    html += `<div class="tarjeta sec-finanzas">
      <h2>Abrir un local</h2>
      <label class="campo"><span>Provincia</span><select class="selector" id="provLocal">${libres.map((id) => `<option value="${id}" ${id === localForm.prov ? 'selected' : ''}>${nombreProv(id)}</option>`).join('')}</select></label>
      <p>${pistaProvincia(localForm.prov)}</p>
      <p class="suave">Alquiler: ${plata(c.alquiler)} por mes. Para abrir pagás el primer mes y el armado y lanzamiento (${plata(c.armado)}${c.descuento ? ', a mitad de precio por la expansión inmediata' : ''}): <strong>${plata(c.total)}</strong>. Necesita un encargado, sí o sí:</p>
      ${Object.entries(ENCARGADO.variantes).map(([id, x]) => `<label class="interruptor">
        <span><strong>${x.nombre}</strong> · ${plata(sueldoEncargado(e, id))} por mes<br><span class="suave">${id === 'senior' ? 'Rinde más y trae solo virtudes.' : id === 'junior' ? 'Rinde bien, a veces pierde algún pedido, y trae una virtud y un defecto.' : 'Barato, pero rinde menos y trae dos defectos.'}</span></span>
        <input type="radio" name="variante" value="${id}" ${localForm.variante === id ? 'checked' : ''}>
      </label>`).join('')}
      <button class="boton secundario" id="abrirLocal">Abrir el local de ${nombreProv(localForm.prov)} (${plata(c.total)})</button>
    </div>`;
  }

  // Oferta esporádica
  const o = ofertaPaisVigente(e);
  if (o) {
    html += `<div class="tarjeta oportunidad">
      <p><strong>💡 ${o.nombre}</strong>${o.precio ? ` · ${plata(o.precio)}` : ''}</p>
      <p>${o.detalle} Está disponible hasta ${o.hasta === e.semana ? 'hoy' : 'el domingo que viene'}.</p>
      ${o.id === 'lanzamiento' ? `<select class="selector" id="ofertaLocal">${e.pais.locales.map((l) => `<option value="${l.prov}">${nombreProv(l.prov)} (${Math.floor(l.rep)})</option>`).join('')}</select>` : ''}
      <button class="chico" id="tomarOferta" style="margin-top:8px">${o.id === 'expansion' ? 'Aprovecharla' : 'Contratarla'}</button>
    </div>`;
  }

  // Defensas contra las marcas
  if (!e.mejorDelPais) {
    html += `<div class="tarjeta sec-finanzas">
      <h2>Defensas contra las marcas</h2>
      <p class="suave">${TOPA.nombre} no ataca: sube despacio y, si llega a 100, es la marca del país. Las otras cuatro atacan tus locales (cada ataque le saca un 10% de reputación a uno). Cada defensa frena la mitad del daño de su marca.</p>
      ${Object.entries(DEFENSAS_PAIS).map(([m, d]) => `<label class="interruptor">
        ${imagen(m, 'avatar mini')}<span style="flex:1"><strong>${d.nombre}</strong> · contra ${{ gambeta: 'Gambeta Sport', penalazo: 'Penalazo', remeraFeliz: 'La Remera Feliz', estampados: 'Estampados del Plata' }[m]}${d.descuento ? '' : ` · ${plata(costoDefensaPais(e, m))} por mes`}<br><span class="suave">${d.detalle}</span></span>
        <input type="checkbox" data-defensa-pais="${m}" ${e.pais.defensas[m] ? 'checked' : ''}>
      </label>`).join('')}
    </div>`;
  }
  return html;
}

function conectarPais() {
  app.querySelectorAll('[data-lelo]').forEach((b) => { b.onclick = () => accionCompra(asignarLelo(partida, b.dataset.lelo)); });
  app.querySelectorAll('[data-cambiar-enc]').forEach((b) => { b.onclick = () => { cambioEnc = b.dataset.cambiarEnc; refrescar(); }; });
  const ce = document.getElementById('cancelarEnc');
  if (ce) ce.onclick = () => { cambioEnc = null; refrescar(); };
  app.querySelectorAll('[data-encargado]').forEach((b) => { b.onclick = () => { cambioEnc = null; accionCompra(cambiarEncargado(partida, b.dataset.encargado, b.dataset.variante)); }; });
  app.querySelectorAll('.mapa [data-prov]').forEach((el) => {
    el.onclick = () => {
      const prov = el.dataset.prov;
      if (!provinciasLibres(partida).includes(prov)) return;
      localForm.prov = prov;
      sonido('click');
      refrescar();
      document.getElementById('provLocal')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
  });
  const pl = document.getElementById('provLocal');
  if (pl) pl.onchange = () => { localForm.prov = pl.value; refrescar(); };
  app.querySelectorAll('input[name="variante"]').forEach((r) => { r.onchange = () => { localForm.variante = r.value; refrescar(); }; });
  const ab = document.getElementById('abrirLocal');
  if (ab) ab.onclick = () => accionCompra(abrirLocal(partida, localForm.prov, localForm.variante));
  const to = document.getElementById('tomarOferta');
  if (to) to.onclick = () => accionCompra(tomarOfertaPais(partida, document.getElementById('ofertaLocal')?.value));
  app.querySelectorAll('[data-defensa-pais]').forEach((i) => { i.onchange = (ev) => accionCompra(cambiarDefensaPais(partida, i.dataset.defensaPais, ev.target.checked)); });
  conectarAvanzado();
}

function conectarProvincia() {
  app.querySelectorAll('[data-lic]').forEach((b) => { b.onclick = () => { ofertaLic = Math.max(30000, ofertaLic + Number(b.dataset.lic) * 5000); refrescar(); }; });
  const of = document.getElementById('ofertar');
  if (of) of.onclick = () => accionCompra(ofertarLicitacion(partida, ofertaLic));
  const no = document.getElementById('noOfertar');
  if (no) no.onclick = () => { ofertarLicitacion(partida, null); guardarPartida(); refrescar(); };
  app.querySelectorAll('[data-defensa]').forEach((i) => { i.onchange = (ev) => accionCompra(cambiarDefensa(partida, i.dataset.defensa, ev.target.checked)); });
  const cs = document.getElementById('contratarSeguridad');
  if (cs) cs.onclick = () => accionCompra(contratarSeguridad(partida));
  const ss = document.getElementById('subirSeguridad');
  if (ss) ss.onclick = () => accionCompra(subirSueldoSeguridad(partida));
  const ds = document.getElementById('despedirSeguridad');
  if (ds) ds.onclick = () => accionCompra(despedirSeguridad(partida));
}

function opcionFeriaVendedor(e) {
  if (!pub.feria) return '';
  const v = presentes(e, 'vendedor').find((x) => horasEmpleado(e, x, { capacitacion: pub.capacitar }) >= VENTAS.feria.horas);
  if (!v) return '';
  return `<label class="interruptor">
      <span><strong>Que vaya ${v.nombre} por vos</strong><br><span class="suave">Te ahorrás las ${VENTAS.feria.horas} h; se las saca a sus horas de redes. Vende según su experiencia.</span></span>
      <input type="checkbox" id="feriaVendedor" data-id="${v.id}" ${pub.feriaVendedor === v.id ? 'checked' : ''}>
    </label>`;
}

function htmlRasgo(x, ocultoTexto) {
  if (!x.rasgo) return '';
  if (!x.rasgoVisible) return `<div><span class="rasgo">${ocultoTexto}</span></div>`;
  const r = RASGOS[x.rasgo];
  return `<div><span class="rasgo ${r.bueno ? 'bueno' : 'malo'}">${nombreRasgo(x.rasgo, x.nombre)}</span> <span class="detalle">${r.efecto}</span></div>`;
}

function htmlProductosVendedor(x) {
  if (x.puesto !== 'vendedor') return '';
  const va = PUESTOS.vendedor.variantes[x.variante];
  return `<div class="detalle">Empuja ${PRODUCTOS[x.fuerte].plural} (+${Math.round(va.fuerte * 100)}%) · descuida ${PRODUCTOS[x.descuidado].plural} (−${Math.round(va.descuidado * 100)}%)${va.comision ? ` · cobra ${Math.round(va.comision * 100)}% de comisión` : ''}</div>`;
}

function htmlCandidato(c, origen, indice, extra = '') {
  return `<div class="empleado">
      <div class="cabeza">${imagen(c.puesto, 'avatar', c.genero)}<div>
        <div class="nombre">${c.nombre} <span class="chip">${tituloPuesto(c)}</span></div>
        <div class="detalle">Experiencia ${c.exp} · ${plata(c.sueldo)} por mes · ${textoTarea(c)}</div>
        ${htmlProductosVendedor(c)}
        ${htmlRasgo(c, 'Rasgo: no sabés cómo es')}
      </div></div>
      <div class="acciones"><button class="chico" data-contratar="${origen}" data-indice="${indice}">Contratar</button>${extra}</div>
    </div>`;
}

function htmlEmpleado(e, x) {
  const h = horasEmpleado(e, x, semEquipoPub());
  const tarea = x.esLelo ? (e.leloComercial ? `${e.sud ? 'director de expansión' : 'gerente comercial'}${e.pais?.lelo?.local ? ` en ${PAISES_SA[e.pais.lelo.local] ? 'la filial' : 'el local'} de ${nombreZona(e.pais.lelo.local)}` : ''}: ahí consigue un ${Math.round(LELO_COMERCIAL.clientes * 100)}% más de clientes y la reputación crece el triple` : e.leloGerente ? `gerencia: −${Math.round((1 - LELO_GERENTE.errores) * 100)}% de errores en todo el taller y te cansás desde las ${LELO_GERENTE.umbralCansancio} h` : 'producción') : ['disenador', 'rrhh'].includes(x.puesto) ? textoTarea(x) : PUESTOS[x.puesto].tarea;
  let acciones = '';
  if (x.pideAumento) {
    acciones += `<span class="detalle">Te pide un aumento a ${plata(x.pideAumento)}.</span>
      <button class="chico" data-aumento="${x.id}" data-acepta="1">Dárselo</button>
      <button class="chico" data-aumento="${x.id}" data-acepta="0">No</button>`;
  } else if (x.desganado) {
    acciones += `<span class="detalle">Está desganado (rinde menos).</span> <button class="chico" data-dar-aumento="${x.id}">Darle un aumento</button>`;
  }
  if (!x.esLelo) {
    acciones += confirmarDespido === x.id
      ? `<button class="chico peligro" data-despedir="${x.id}">Tocá de nuevo: cuesta ${plata(costoDespido(e, x))}</button>`
      : `<button class="chico" data-despedir="${x.id}">Despedir</button>`;
  }
  return `<div class="empleado">
      <div class="cabeza">${imagen(x.esLelo ? 'lelo' : x.puesto, 'avatar', x.genero)}<div>
        <div class="nombre">${x.nombre} <span class="chip">${tituloPuesto(x)}</span>${x.leal && !x.esLelo ? ' <span class="chip">de Chuchu</span>' : ''}</div>
        <div class="detalle">${tarea} · experiencia ${Math.floor(x.exp)} · ${plata(x.sueldo)} por mes${x.falta ? ' · <strong>falta esta semana</strong>' : h ? ` · ${String(h).replace('.', ',')} h esta semana` : ''}</div>
        ${htmlProductosVendedor(x)}
        ${htmlRasgo(x, 'Rasgo: lo vas a conocer trabajando')}
      </div></div>
      ${acciones ? `<div class="acciones">${acciones}</div>` : ''}
    </div>`;
}

function bloqueCapacitar(e) {
  if (!presentes(e).length) return '';
  const ensenar = productosParaEnsenar(e);
  return `<div class="subtitulo">Capacitar al equipo</div>
    <p class="suave">Si nadie los capacita en el mes, pierden ${EQUIPO.bajaExpPorMes} de experiencia (Lelo, la mitad).</p>
    <label class="interruptor">
      <span><strong>Curso para el equipo</strong><br><span class="suave">${plata(costoCapacitacion(e, 'curso'))} (${plata(CAPACITACION.curso.costoPorEmpleado)} cada uno) · les saca ${CAPACITACION.curso.horas} h esta semana · +${CAPACITACION.curso.puntos} de experiencia</span></span>
      <input type="radio" name="capacitar" value="curso" ${pub.capacitar === 'curso' ? 'checked' : ''}>
    </label>
    <label class="interruptor">
      <span><strong>Los capacitás vos</strong><br><span class="suave">${CAPACITACION.vos.horas} h tuyas · ${plata(CAPACITACION.vos.buffet)} de facturas · ${ensenar.length ? `usás ${ensenar.map((id) => `una ${PRODUCTOS[id].singular}`).join(' y ')} del stock` : 'necesitás algo en stock para enseñar'} · +${CAPACITACION.vos.puntos}, sin pasar tu nivel (${Math.floor(e.exp)})</span></span>
      <input type="radio" name="capacitar" value="vos" ${pub.capacitar === 'vos' ? 'checked' : ''}>
    </label>
    ${pub.capacitar ? '<button class="chico" id="sinCapacitar" style="margin-top:8px">No capacitar esta semana</button>' : ''}`;
}

function bloqueContratar(e) {
  const lleno = empleadosContratados(e) >= cupoEquipo(e);
  const ch = e.equipo.chuchu;
  if (lleno) return `<div class="subtitulo">Contratar</div><p class="suave">No entra nadie más en ${localActual(e).nombre.toLowerCase()} (${cupoEquipo(e)} empleados${e.equipo.empleados.some((x) => x.esLelo) ? ', más Lelo' : ''}).${(e.local || 'casa') === 'casa' ? ' Para tener más, alquilá un local (abajo, en "Comprar y pagar").' : ''}</p>`;

  // Bolsa del municipio
  let bolsa;
  if (fuisteALaBolsa(e)) {
    const cs = e.equipo.bolsa.candidatos;
    bolsa = cs.length ? cs.map((c, i) => htmlCandidato(c, 'bolsa', i)).join('') : '<p class="suave">No quedó nadie más en la bolsa esta semana.</p>';
  } else {
    bolsa = `<p class="suave">Ves todo de cada candidato, pero cobran un ${Math.round(EQUIPO.bolsa.recargo * 100)}% más que la media.</p>
      <button class="boton secundario" id="irBolsa">Ir a la bolsa (${EQUIPO.bolsa.horas} h de tu domingo)</button>`;
  }

  // Chuchu
  let chuchu;
  if (!chuchuDisponible(e)) {
    chuchu = `<p class="suave">Chuchu no está: ${ch.excusa}. Vuelve en ${ch.afueraHasta - e.semana} semana${ch.afueraHasta - e.semana > 1 ? 's' : ''}.</p>`;
  } else if (ch.candidato) {
    chuchu = `<div class="chuchu">${ch.candidato.frase}</div>${htmlCandidato(ch.candidato, 'chuchu', 0, '<button class="chico" id="chuchuNo">No, gracias</button>')}`;
  } else if (ch.llamadoSemana === e.semana) {
    chuchu = '<p class="suave">Ya hablaste con Chuchu esta semana.</p>';
  } else {
    chuchu = `<p class="suave">Siempre tiene un conocido: cobra un ${Math.round(EQUIPO.chuchu.descuento * 100)}% menos que la media y es de confianza (nunca se va), pero no sabés cómo es hasta que trabaja.</p>
      <div class="alterna">${puestosVisibles(e).map((id) => `<button class="chico" data-chuchu="${id}">Pedirle un ${PUESTOS[id].nombre.toLowerCase()}</button>`).join('')}</div>`;
  }

  // Anuncio
  const a = e.equipo.anuncio;
  let anuncio;
  if (a?.candidato) {
    anuncio = htmlCandidato(a.candidato, 'anuncio', 0, '<button class="chico" id="descartarAnuncio">Descartar</button>');
  } else if (a) {
    anuncio = `<p class="suave">Publicaste un anuncio de ${PUESTOS[a.puesto].nombre.toLowerCase()} por ${plata(a.sueldo)}: el domingo que viene se presenta alguien.</p>`;
  } else {
    const f = anuncioForm;
    const vars = PUESTOS[f.puesto].variantes;
    if (!f.sueldo) f.sueldo = mediaSueldo(e, f.puesto, Object.keys(vars)[1]);
    anuncio = `<p class="suave">Fijás vos el sueldo y el domingo que viene se presenta alguien que lo acepta. Cuanto más pagues frente a la media, mejor viene.</p>
      <div class="alterna">${puestosVisibles(e).map((id) => `<button class="chico ${f.puesto === id ? 'activo' : ''}" data-anuncio-puesto="${id}">${PUESTOS[id].nombre}</button>`).join('')}</div>
      <p class="suave">Media del mercado: ${Object.keys(vars).map((v) => `${vars[v].nombre.toLowerCase()} ${plata(mediaSueldo(e, f.puesto, v))}`).join(' · ')}</p>
      <div class="producto">
        <div class="info"><div class="nombre">Sueldo que ofrecés</div><div class="detalle">por mes</div></div>
        <div class="paso"><button data-anuncio-sueldo="-1" aria-label="Menos">−</button><span class="numero" style="min-width:86px">${plata(f.sueldo)}</span><button data-anuncio-sueldo="1" aria-label="Más">+</button></div>
      </div>
      <button class="boton secundario" id="publicarAnuncio">Publicar anuncio (${plata(EQUIPO.anuncio.costo)})</button>`;
  }

  return `<div class="subtitulo">Contratar · ${empleadosContratados(e)}/${cupoEquipo(e)}</div>
    <p class="suave">Los operarios producen por vos y los vendedores hacen ${enPais(e) ? 'publicidad de marca' : 'redes y pueden ir a la feria'}. Cada uno trabaja medio día y cobra a fin de mes.${despuesDeLaCiudad(e) ? ' Los diseñadores no producen: bajan los errores de sus máquinas (sin diseñador textil, la plancha se equivoca más; para clubes de primera hace falta el deportivo).' : ''}${enPais(e) ? ' Costureros y bordadores trabajan solo en su estación. Recursos Humanos cobra 8 veces un operario y ocupa un lugar.' : ''}${tieneRRHH(e) ? ' Con Recursos Humanos ves el rasgo de cada candidato.' : ''}</p>
    <div class="subtitulo" style="border-top:0;margin-top:4px">Bolsa de trabajo del municipio</div>${bolsa}
    <div class="subtitulo"><span class="con-avatar" style="align-items:center">${imagen('chuchu')} Llamar a Chuchu</span></div>${chuchu}
    <div class="subtitulo">Poner un anuncio</div>${anuncio}`;
}

function bloqueEquipo(e) {
  const emps = e.equipo.empleados;
  const rr = coberturaRRHH(e);
  return `<div class="tarjeta sec-equipo">
      <h2>Tu equipo</h2>
      ${emps.length ? emps.map((x) => htmlEmpleado(e, x)).join('') : '<p class="suave">Por ahora trabajás solo. Si no te dan las horas o estás muy cansado, contratá a alguien.</p>'}
      ${rr.personas ? `<p class="suave" style="margin-top:8px">Recursos Humanos llega a ${Math.min(rr.cupo, rr.empleados)} de tus ${rr.empleados} empleados${rr.sinAtender ? `: ${rr.sinAtender} ${rr.sinAtender === 1 ? 'queda' : 'quedan'} sin atender (cada mes se sortea a quiénes)` : ''}.</p>` : enPais(e) && rr.empleados > 15 ? '<p class="suave" style="margin-top:8px">Con tanta gente, Recursos Humanos ayuda: cada uno atiende a 15 empleados y les baja a la mitad los rasgos malos.</p>' : ''}
      ${bloqueCapacitar(e)}
      ${bloqueContratar(e)}
    </div>`;
}

function accionEquipo(r, arriba = true) {
  aviso = r.ok ? r.mensaje || null : r.motivo;
  if (r.ok) guardarPartida();
  refrescar(arriba && Boolean(aviso));
}

function conectarEquipo() {
  const e = partida;
  const fv = document.getElementById('feriaVendedor');
  if (fv) fv.onchange = (ev) => { pub.feriaVendedor = ev.target.checked ? fv.dataset.id : null; refrescar(); };
  app.querySelectorAll('input[name="capacitar"]').forEach((r) => { r.onchange = () => { pub.capacitar = r.value; refrescar(); }; });
  const sinCap = document.getElementById('sinCapacitar');
  if (sinCap) sinCap.onclick = () => { pub.capacitar = null; refrescar(); };
  app.querySelectorAll('[data-contratar]').forEach((b) => {
    b.onclick = () => accionEquipo(contratar(e, b.dataset.contratar, Number(b.dataset.indice)));
  });
  app.querySelectorAll('[data-despedir]').forEach((b) => {
    b.onclick = () => {
      if (confirmarDespido !== b.dataset.despedir) { confirmarDespido = b.dataset.despedir; refrescar(); return; }
      confirmarDespido = null;
      accionEquipo(despedir(e, b.dataset.despedir));
    };
  });
  app.querySelectorAll('[data-aumento]').forEach((b) => { b.onclick = () => accionEquipo(responderAumento(e, b.dataset.aumento, b.dataset.acepta === '1')); });
  app.querySelectorAll('[data-dar-aumento]').forEach((b) => { b.onclick = () => accionEquipo(darAumento(e, b.dataset.darAumento)); });
  const irBolsa = document.getElementById('irBolsa');
  if (irBolsa) irBolsa.onclick = () => { const r = irALaBolsa(e); if (r.ok) guardarPartida(); else aviso = r.motivo; refrescar(!r.ok); };
  app.querySelectorAll('[data-chuchu]').forEach((b) => {
    b.onclick = () => { const r = llamarAChuchu(e, b.dataset.chuchu); if (r.ok) guardarPartida(); else aviso = r.motivo; refrescar(!r.ok); };
  });
  const chuchuNo = document.getElementById('chuchuNo');
  if (chuchuNo) chuchuNo.onclick = () => { rechazarChuchu(e); guardarPartida(); refrescar(); };
  app.querySelectorAll('[data-anuncio-puesto]').forEach((b) => { b.onclick = () => { anuncioForm = { puesto: b.dataset.anuncioPuesto, sueldo: null }; refrescar(); }; });
  app.querySelectorAll('[data-anuncio-sueldo]').forEach((b) => {
    b.onclick = () => { anuncioForm.sueldo = Math.max(EQUIPO.anuncio.paso, anuncioForm.sueldo + Number(b.dataset.anuncioSueldo) * EQUIPO.anuncio.paso); refrescar(); };
  });
  const pubAnuncio = document.getElementById('publicarAnuncio');
  if (pubAnuncio) pubAnuncio.onclick = () => { const r = publicarAnuncio(e, anuncioForm.puesto, anuncioForm.sueldo); anuncioForm.sueldo = null; accionEquipo(r); };
  const desc = document.getElementById('descartarAnuncio');
  if (desc) desc.onclick = () => { descartarAnuncio(e); guardarPartida(); refrescar(); };
}

// Sábado: cuánto produce el equipo
function lineaOperarios(e) {
  const ops = presentes(e, 'operario');
  const faltan = e.equipo.empleados.filter((x) => x.falta);
  if (!ops.length && !faltan.length) return '';
  const cap = capacidadEquipo(e);
  return `<p class="suave">${ops.length ? `${mayuscula(listaNombres(ops))} ${ops.length > 1 ? 'tienen' : 'tiene'} <strong>${String(cap.produccion).replace('.', ',')} h</strong> para producir. Lo que no les entra lo hacés vos.` : ''}${faltan.length ? ` ${mayuscula(listaNombres(faltan))} ${faltan.length > 1 ? 'faltaron' : 'faltó'} esta semana.` : ''}</p>`;
}

function repartoTexto(e) {
  if (!presentes(e, 'operario').length) return '';
  const r = repartirProduccion(e, plan.producir);
  const delEquipo = r.operarios.reduce((t, o) => t + Object.values(o.unidades).reduce((a, b) => a + b, 0), 0);
  const tuyas = Object.values(r.vos.unidades).reduce((a, b) => a + b, 0);
  if (!delEquipo && !tuyas) return '';
  return `<p class="suave" style="margin-top:8px">De lo que cargaste, tu equipo hace <strong>${delEquipo}</strong> y vos <strong>${tuyas}</strong>.</p>`;
}

// ---------- Paso 1: publicidad en redes ----------
function pantallaPublicidad() {
  const e = partida;
  const fecha = avisoFecha(e.semana);
  const tutorial = e.semana <= 8 ? TUTORIAL[e.semana] : null;
  const v = validarPublicidad(e, pub);
  const horas = horasDomingo(e, pub);

  const maqs = maquinasDeLaEscena(e, { fantasmas: true, enPais: enPais(e) });
  const abuela = bloqueAbuela(e);
  const decision = bloqueDecision(e);
  const provincia = bloqueProvincia(e);
  const partes = [
    { arriba: true, html: aviso ? `<div class="tarjeta tio"><p>${aviso}</p></div>` : '' },
    { arriba: true, html: tutorial ? `<div class="tarjeta tio con-avatar">${imagen('tio')}<p>${tutorial}</p></div>` : '' },
    { zona: 'pc', html: decision, alerta: !!decision },
    { zona: 'pc', html: esSemanaCyber(e.semana) ? `<div class="tarjeta sec-publicidad">
      <label class="interruptor" style="border-top:0">
        <span><strong>Sumarte al CyberMonday</strong><br><span class="suave">Bajás todos los precios un ${Math.round(CYBER.descuento * 100)}% esta semana y la gente te pide mucho más de todo. Si no te sumás, no ganás nada extra.</span></span>
        <input type="checkbox" id="cyber" ${pub.cyber ? 'checked' : ''}>
      </label>
    </div>` : '', alerta: esSemanaCyber(e.semana) },
    { zona: 'pc', html: `<div class="tarjeta sec-publicidad">
      <h2>${enPais(e) ? 'Publicidad de marca' : 'Publicidad en redes'}</h2>
      <p class="suave">${enPais(e) ? `Desde el taller hacés publicidad de la marca en todo el país (vos y tus vendedores). No trae pedidos: los traen los locales. Pero con ${PAIS.marca.horasCompletas} h por semana, entre todos, los locales ganan reputación un ${Math.round(PAIS.marca.extra * 100)}% más rápido (con menos, proporcional).` : 'Publicás en Instagram y Marketplace y respondés consultas: <strong>así te llegan los pedidos</strong>. Cuantas más horas, más pedidos, hasta que el mercado se agota. Al final de la semana te vas a enterar si te quedaste corto o si te pasaste.'}</p>
      <div class="producto">
        <div class="info"><div class="nombre">Tus horas de publicidad</div><div class="detalle">El resto de las horas te quedan para producir el sábado.</div></div>
        <div class="paso">
          <button data-redes="-1" aria-label="Menos horas">−</button>
          <span class="numero">${pub.horasRedes}</span>
          <button data-redes="1" aria-label="Más horas">+</button>
        </div>
      </div>
      ${lineaVendedores(e)}
      ${enPais(e) ? '' : `<label class="interruptor">
        <span><strong>Repartir volantes</strong><br><span class="suave">${plata(VOLANTES.costo)} de imprenta · ${VOLANTES.horas} h recorriendo el barrio. Te piden más esta semana y un poco más la que viene.</span></span>
        <input type="checkbox" id="volantes" ${pub.volantes ? 'checked' : ''}>
      </label>
      ${opcionVolantesVendedor(e)}`}
    </div>` },
    { zona: 'celular', html: abuela, alerta: !!abuela },
    { zona: 'celular', html: puedeHacerPromo(e) ? `<div class="tarjeta rumor">
      <div class="con-avatar">${imagen('lelo')}<p>${e.primo.rumor}</p></div>
      <label class="interruptor">
        <span><strong>Lanzar promo de contraataque</strong><br><span class="suave">${Math.round(PROMO.descuento * 100)}% de descuento en los pedidos de esta semana · ${PROMO.horas} h. Si Lelo ataca, casi siempre lo frenás: no te saca pedidos y te llegan un ${Math.round(PROMO.extraDemanda * 100)}% más. Si era humo, regalaste el descuento. Y alguna vez la promo no prende.</span></span>
        <input type="checkbox" id="promo" ${pub.promo ? 'checked' : ''}>
      </label>
    </div>` : '', alerta: puedeHacerPromo(e) },
    { zona: 'celular', html: bloqueTio(e), soloEscena: true },
    { zona: 'corcho', html: fecha ? `<div class="tarjeta tio con-avatar">${imagen('calendario')}<p>${fecha}</p></div>` : '', alerta: !!fecha },
    { zona: 'corcho', html: bloqueEspacio(e), alerta: enMision(e) ? puedeProbar(e).ok : e.espacio?.fase === 'noticia' && puedeComprarSublimadora(e).ok },
    { zona: 'corcho', html: e.sud ? `<div class="tarjeta con-avatar">${imagen(enSudamerica(e) ? 'elContinental' : enEspacio(e) ? 'alien' : 'logo')}<p>${textoEtapaAvanzada(e)}</p></div>` : enPais(e) ? `<div class="tarjeta"><p>${e.mejorDelPais ? `<strong>${nombreDelTaller(e)} es la marca del país.</strong>` : `<strong>Peleás el país contra ${TOPA.nombre}.</strong> Tu taller ya no vende: produce y hace publicidad de marca. Venden los locales, y la reputación del país es el promedio de todos. ${TOPA.nombre} sube despacio, pero no para: InfoArg te cuenta cómo viene una vez por mes.`}</p></div>`
      : e.mejorDeLaProvincia ? `<div class="tarjeta"><p><strong>${nombreDelTaller(e)} es el mejor de la provincia.</strong></p></div>`
      : enProvincia(e) ? `<div class="tarjeta"><p><strong>Peleás la provincia contra ${TRAICIO.nombre}.</strong> ${leloDeViaje(e) ? 'Lelo anda de vacaciones por Santa Clara del Mar.' : ''} Cada venta suma menos reputación que en la ciudad, pero los pedidos de empresas y las licitaciones suman mucho.</p></div>`
      : e.reconquista ? `<div class="tarjeta"><p><strong>Perdiste la provincia.</strong> Volvé a ser el mejor de la ciudad para revancharte: Lelo te la está peleando.</p></div>` : '' },
    { zona: 'corcho', html: provincia, alerta: !!(e.licitacion?.abierta && e.licitacion.abierta.semana === e.semana && !e.licitacion.abierta.oferta) },
    { zona: 'puerta', html: bloqueMundo(e), alerta: Boolean(e.mundo && !e.mundo.viaje && enMundo(e) && puedeAbrirSucursal(e).ok && regionesLibres(e).some((id) => REGIONES_MUNDO[id].nivel <= nivelDesbloqueado(e))) },
    { zona: 'puerta', html: bloquePais(e) },
    { zona: 'puerta', html: enPais(e) ? '' : `<div class="tarjeta sec-feria">
      <div class="con-avatar" style="align-items:center">${imagen('feria', 'avatar mini')}<h2 style="margin:0">Feria del domingo</h2></div>
      <label class="interruptor" style="border-top:0">
        <span><strong>Ir a la feria</strong><br><span class="suave">Mesa ${plata(VENTAS.feria.costoMesa)} · ${VENTAS.feria.horas} h · vendés lo que te sobró de stock (${stockTotal(e) ? `tenés ${stockTotal(e)}` : 'hoy no tenés nada'}). En la feria siempre pasa algo.</span></span>
        <input type="checkbox" id="feria" ${pub.feria ? 'checked' : ''} ${stockTotal(e) ? '' : 'disabled'}>
      </label>
      ${opcionFeriaVendedor(e)}
    </div>` },
    { zona: 'puerta', html: bloqueMudanza(e), soloEscena: true },
    { zona: 'vos', html: `<div class="tarjeta panel-zona"><p style="margin:0">👥 Para contratar, despedir o capacitar, tocá a tu gente en el taller o la <strong>persona gris con el +</strong> (adelante, en el taller).</p><div class="alterna" style="margin-top:8px"><button type="button" class="chico" data-ir-zona="equipo">Ir a Equipo</button></div></div>` },
    { zona: 'vos', html: `<div class="tarjeta sec-estudio">
      <h2>Estudiar</h2>
      ${e.curso.semanasRestantes > 0
        ? `<p>Estás haciendo el curso de <strong>${CURSOS[e.curso.id].nombre.toLowerCase()}</strong>: ${CURSOS[e.curso.id].horasPorSemana} h esta semana y termina ${e.curso.semanasRestantes === 1 ? 'esta semana' : `en ${e.curso.semanasRestantes} semanas`}.</p>`
        : `<p class="suave">Un curso corto dura ${Object.values(CURSOS)[0].semanas} semanas, ${Object.values(CURSOS)[0].horasPorSemana} h por semana, y cuesta ${plata(Object.values(CURSOS)[0].costo)}. Lo aprendido se va olvidando de a poco si no te actualizás.</p>
          ${Object.entries(CURSOS).map(([id, cu]) => `<label class="interruptor">
            <span><strong>${cu.nombre}</strong><br><span class="suave">${cu.efecto.charAt(0).toUpperCase() + cu.efecto.slice(1)}. Nivel: ${e.formacion.cursos[id]}/40</span></span>
            <input type="radio" name="curso" value="${id}" ${pub.curso === id ? 'checked' : ''}>
          </label>`).join('')}
          ${pub.curso ? '<button class="chico" id="sinCurso" style="margin-top:8px">No estudiar esta semana</button>' : ''}`}
    </div>` },
    { zona: 'vos', html: bloqueEstado(e) },
    { zona: 'cajas', html: grillaStock(e), soloEscena: true },
    { zona: 'equipo', html: bloqueEquipo(e) },
    ...maqs.map((m) => ({ zona: m, html: htmlMaquinaDomingo(e, m), soloEscena: true })),
    { zona: 'vos', html: bloqueComprasYReinicio(e) },
    { html: barraInferior(horas, v.costo || null, v.errores, 'Arrancar la semana', 'publicar') },
  ];

  app.innerHTML = `
    ${armarConEscena(e, partes, { pantalla: `d${e.semana}`, porDefecto: 'pc', fantasmas: true, cabecera: bloqueEncabezado(e, '<div class="paso-semana">Domingo · Publicidad</div>') })}
  `;
  aviso = null;
  conectarMenu();
  conectarEscena();

  app.querySelectorAll('[data-redes]').forEach((b) => { b.onclick = () => { pub.horasRedes = Math.max(0, pub.horasRedes + Number(b.dataset.redes)); refrescar(); }; });
  const promo = document.getElementById('promo');
  if (promo) promo.onchange = (ev) => { pub.promo = ev.target.checked; refrescar(); };
  const cyber = document.getElementById('cyber');
  if (cyber) cyber.onchange = (ev) => { pub.cyber = ev.target.checked; refrescar(); };
  const vol = document.getElementById('volantes');
  if (vol) vol.onchange = (ev) => { pub.volantes = ev.target.checked; if (!pub.volantes) pub.volantesVendedor = null; refrescar(); };
  const vv = document.getElementById('volantesVendedor');
  if (vv) vv.onchange = (ev) => { pub.volantesVendedor = ev.target.checked ? vv.dataset.id : null; refrescar(); };
  app.querySelectorAll('[data-decision]').forEach((b) => { b.onclick = () => accionCompra(resolverDecision(partida, b.dataset.decision)); });
  app.querySelectorAll('[data-abuela]').forEach((b) => { b.onclick = () => accionCompra(responderAbuela(partida, b.dataset.abuela === 'si')); });
  conectarProvincia();
  conectarPais();
  const fer = document.getElementById('feria');
  if (fer) fer.onchange = (ev) => { pub.feria = ev.target.checked; if (!pub.feria) pub.feriaVendedor = null; refrescar(); };
  conectarEquipo();
  app.querySelectorAll('input[name="curso"]').forEach((r) => { r.onchange = () => { pub.curso = r.value; refrescar(); }; });
  const sinCurso = document.getElementById('sinCurso');
  if (sinCurso) sinCurso.onclick = () => { pub.curso = null; refrescar(); };
  conectarComprasYReinicio();
  document.getElementById('publicar').onclick = () => {
    const r = publicar(partida, pub);
    if (!r.ok) { aviso = r.errores.join(' '); refrescar(true); return; }
    ofertaLic = null;
    partida.ultimaPublicidad = pub.horasRedes;
    pub = planPublicidad();
    guardarPartida();
    plan = planProduccion();
    pantallaAnimacion(r.semana);
  };
}


// ---------- La semana de publicidad, día por día ----------
let animMapa = null; // la animación del mapa de la semana (país)
function frenarAnimacion() {
  temporizadores.forEach(clearTimeout);
  temporizadores = [];
  animMapa?.parar();
  animMapa = null;
  animTaller?.frenar();
  animTaller = null;
}
let animTaller = null; // v0.44: el taller en vivo durante la semana animada (ciudad y provincia)

function pantallaAnimacion(sem) {
  frenarAnimacion();
  window.scrollTo(0, 0);
  const e = partida;
  const c = calendario(e.semana);
  // País: de lunes a sábado sale un viaje por región y vuelven los sobres de pedidos; el domingo, descanso.
  const dm = enPais(e) && sem.transporte !== undefined ? datosMapaSemana(e, sem) : null;
  const pixel = !dm && usaPixel(e, enPais(e)); // v0.46: la ciudad en pixel art, con día y noche
  const cabeceraSemana = `<div class="encabezado">
      <div class="fila"><span class="plata">${plata(e.plata)}</span><span class="fecha">Semana ${e.semana} · ${c.nombreMes}</span></div>
      <div class="paso-semana">Publicidad en marcha · ${sem.horasRedes} h</div>
    </div>`;
  app.innerHTML = `<div class="juego semana"><div class="col-escena">
    ${dm ? `<div class="tarjeta mapa-semana"><p class="mapa-caption" id="mapaCaption"><strong>Domingo</strong><span>descanso</span></p>
      <div class="pais-doble"><div class="pd-mapa">${mapaPais(e, { conCamiones: false, clase: 'mapa-anim' })}</div><div class="pd-taller">${escenaTaller(e, { enPais: true, momento: 0, vivo: 'tallerVivo', activas: new Set(maquinasDeLaEscena(e, { fantasmas: false }).filter((m) => e.maquinas[m])) })}</div></div></div>` : pixel ? '<div class="tarjeta taller-semana px-semana" id="tallerPixel"></div>' : `<div class="tarjeta taller-semana">${escenaTaller(e, { enPais: false, momento: 0, vivo: 'tallerVivo' })}</div>`}
    <div class="avisos-escena" id="avisosEscena"></div></div><div class="col-panel">${cabeceraSemana}
    <div class="dias">${sem.dias.map((d, i) => `<span class="dia" data-dia="${i}">${d.nombre}</span>`).join('')}</div>
    <button type="button" class="chico ver-feed" id="verFeed">📋 Lo que pasó</button>
    <div class="tarjeta lista-feed"><div class="ventana-titulo"><span>📋 Lo que pasó</span><button type="button" class="ventana-cerrar" id="cerrarFeed" aria-label="Cerrar">✕</button></div><ul class="feed" id="feed"></ul></div>
    <div class="barra-inferior"><div class="contenido">
      <button class="boton secundario" id="saltar">Saltar</button>
    </div></div>
  </div></div>`;
  const feed = document.getElementById('feed');
  const juegoSem = app.querySelector('.juego.semana');
  document.getElementById('verFeed').onclick = () => juegoSem.classList.toggle('con-feed');
  document.getElementById('cerrarFeed').onclick = () => juegoSem.classList.remove('con-feed');
  const caption = document.getElementById('mapaCaption');
  if (dm) animMapa = animadorMapa(app.querySelector('.mapa-anim'), dm);
  animTaller = pixel
    ? animadorPixel(document.getElementById('tallerPixel'), e, sem, { alGuardar: () => guardar(e) })
    : animadorTaller(document.getElementById('tallerVivo'), e, { pais: !!dm });
  const textoDia = (i) => {
    const d = dm.dias[i];
    if (!d.region) return `<strong>${DIAS_LARGOS[i]}</strong><span>descanso</span>`;
    const algo = d.viaje ? (d.sobres.length ? 'viaja la mercadería y vuelven los pedidos' : 'viaja la mercadería') : d.sobres.length ? 'vuelven los pedidos' : 'sin movimiento';
    return `<strong>${DIAS_LARGOS[i]} · ${d.region.nombre}</strong><span>${algo}</span>`;
  };
  const marcarDia = (i) => app.querySelectorAll('.dia').forEach((el) => {
    const n = Number(el.dataset.dia);
    el.classList.toggle('activo', n === i);
    el.classList.toggle('pasado', n < i);
  });
  const agregar = (item, conSonido = false) => {
    if (conSonido) { sonidoDeEvento(item.tipo); animTaller?.evento(item); avisoEnEscena(item); }
    const li = document.createElement('li');
    li.className = `nuevo ${item.tipo}`;
    li.textContent = item.texto;
    feed.appendChild(li);
  };
  const textosVida = sem.dias.map((d, i) => (pixel ? animTaller?.textoDia?.(i, d.items) : null));
  const terminar = () => {
    frenarAnimacion();
    marcarDia(7);
    if (pixel) { const tp = document.getElementById('tallerPixel'); if (tp) tp.innerHTML = escenaPixel(e, { momento: 'tarde' }); }
    if (caption) caption.innerHTML = '<strong>Así quedó tu país esta semana</strong><span>colores: reputación de cada local</span>';
    feed.innerHTML = '';
    sem.dias.forEach((d, i) => {
      const titulo = document.createElement('li');
      titulo.className = 'titulo-dia';
      titulo.textContent = DIAS_LARGOS[i];
      feed.appendChild(titulo);
      const vida = textosVida[i];
      if (vida) agregar({ texto: vida, tipo: 'vida' });
      else if (!d.items.length) agregar({ texto: 'Sin novedades.', tipo: 'vacio' });
      d.items.forEach(agregar);
    });
    const barra = app.querySelector('.barra-inferior .contenido');
    barra.innerHTML = '<button class="boton" id="aProducir">Es sábado: ir a producir</button>';
    document.getElementById('aProducir').onclick = () => { window.scrollTo(0, 0); pantallaSemana(); };
  };
  let t = 300;
  sem.dias.forEach((d, i) => {
    const inicioDia = t;
    // v0.46: en pixel art cada día dura lo suficiente para ver amanecer, día, tarde y noche (y la feria el domingo)
    const durPixel = pixel ? Math.max(975 + d.items.length * 675, i === 0 && sem.feria ? DIA_FERIA : DIA_MIN) : 0;
    temporizadores.push(setTimeout(() => {
      marcarDia(i);
      if (dm) { caption.innerHTML = textoDia(i); animMapa?.dia(i); }
      animTaller?.dia(i, durPixel, d.items);
      // v0.45: en el país, el taller también se mueve: sale el envío del día y llegan los sobres de los locales
      if (dm) {
        const dd = dm.dias[i];
        if (dd.viaje) animTaller?.viaje(dd.viaje.transporte, dd.viaje.paradas.some((x) => x.problema));
        dd.sobres.forEach((_, k) => temporizadores.push(setTimeout(() => animTaller?.sobre(), 250 + k * 220)));
      }
      const titulo = document.createElement('li');
      titulo.className = 'titulo-dia';
      titulo.textContent = DIAS_LARGOS[i];
      feed.appendChild(titulo);
      const vida = animTaller?.textoDia?.(i, d.items);
      if (vida) agregar({ texto: vida, tipo: 'vida' });
      else if (!d.items.length) agregar({ texto: 'Sin novedades.', tipo: 'vacio' });
    }, t));
    t += 525;
    const pasoItems = pixel && d.items.length ? Math.max(675, (durPixel - 975) / d.items.length) : 675; // v0.47: 50% más lento
    d.items.forEach((item) => {
      temporizadores.push(setTimeout(() => agregar(item, true), t));
      t += pasoItems;
    });
    t += 450;
    if (pixel) t = Math.max(t, inicioDia + durPixel);
    if (dm) t = Math.max(t, inicioDia + duracionDiaMapa(dm.dias[i], dm.origen) + 200); // el día espera al vehículo
  });
  temporizadores.push(setTimeout(terminar, t + 400));
  document.getElementById('saltar').onclick = terminar;
}

// Elegir con quién tercerizás (v0.41): vale para todo lo que tercerices
function bloqueTercerizadoras(e) {
  const actual = tercerizadora(e);
  const botones = Object.entries(TERCERIZADORAS).map(([id, t]) => `<button type="button" class="chico ${t === actual ? 'activo' : ''}" data-tercerizadora="${id}">${t.emoji} ${t.nombre}</button>`).join('');
  const ganancia = (t) => { const f = (TERCERIZAR.min + TERCERIZAR.max) / 2 + t.ajuste; return `${Math.round((1 - Math.min(0.985, f + 0.025)) * 100)}-${Math.round((1 - Math.min(0.985, f - 0.025)) * 100)}%`; };
  return `<div class="terc-elegir" style="margin-top:10px"><p class="suave" style="margin:0 0 6px">Tercerizar: otro taller lo hace por vos, sin horas ni stock. "El resto" son los pedidos que no cubrís con tu stock y lo que vas a producir. Elegí con quién:</p>
    <div class="alterna">${botones}</div>
    <p class="suave" style="margin-top:6px"><strong>${actual.nombre}:</strong> ${actual.frase} Te queda un ${ganancia(actual)} de ganancia. Si le erra, perdés el pedido y el insumo.</p></div>`;
}

// v0.46: los pedidos como mensajes en la PC (cómo arranca cada mensaje y la cara del cliente)
const SALUDOS = ['¡Hola! ¿Me hacés {x}?', 'Buenas, quería {x}.', 'Hola, ¿tenés {x}? 🙏', '¿Me podés hacer {x}? Gracias!', 'Hola! Necesito {x} para el finde.', 'Buen día, te encargo {x}.'];
function avatarCliente(nombre) {
  const fem = /a$/i.test(String(nombre).trim().split(' ')[0]);
  return `<span class="px-av"><img src="assets/pixel/pj-cliente-${fem ? 'mujer' : 'hombre'}.png" alt=""></span>`;
}

// ---------- Paso 2: pedidos y producción ----------
function pantallaPedidos() {
  const e = partida;
  const sem = e.semanaEnCurso;
  const pedidas = unidadesPedidas(sem);
  const empresaU = unidadesEmpresa(e);
  const productos = Object.keys(PRODUCTOS).filter((id) => e.maquinas[PRODUCTOS[id].maquina] && (!PRODUCTOS[id].soloPedido || (id === 'combo' && e.licitacion?.contrato) || (id === 'traje' && enMision(e)) || e.stock[id] || empresaU[id]));
  const v = validarPlan(e, plan);
  const precio = (p) => precioPedido(p, sem);
  const costoTerc = (p) => Math.round(PRODUCTOS[p.producto].precio * p.cantidad * factorTercerizar(e, p));
  const empresa = unidadesEmpresa(e);
  const combos = e.licitacion?.contrato ? Math.max(0, e.licitacion.contrato.combos) : 0;
  const servicios = (p) => `${p.envio ? ` · 🚚 envío (+${Math.round(SERVICIOS.envio.recargo * 100)}%, ${SERVICIOS.envio.horas} h)` : ''}${p.diseno ? ` · 🎨 diseño propio (+${Math.round(SERVICIOS.diseno.recargo * 100)}%, lleva más tiempo)` : ''}`;

  const tarjetaProducir = (lista, titulo = 'Producir') => (lista.length ? `<div class="tarjeta sec-trabajo">
      <h2>${titulo}</h2>
      ${lineaOperarios(e)}
      ${lista.map((id) => {
        const pr = PRODUCTOS[id];
        const necesita = pedidas[id] + empresa[id] + (id === 'combo' ? combos : 0) + (id === 'traje' && enMision(e) ? e.espacio.trajes : 0);
        const faltan = Math.max(0, necesita - e.stock[id] - plan.producir[id]);
        return `<div class="producto">
          ${imagen(id)}
          <div class="info">
            <div class="nombre">${pr.nombre}</div>
            <div class="detalle">${id === 'traje' ? 'Para la misión' : 'Pedidos'} ${necesita}${empresa[id] || (id === 'combo' && combos) ? ` (${empresa[id] ? `${empresa[id]} de empresas` : `${combos} del club`})` : ''} · stock ${e.stock[id]} · ${faltan > 0 ? `<span class="faltan">faltan ${faltan}</span>` : necesita ? '<span class="cubierto">cubierto ✔</span>' : 'sin pedidos'}<br>${Math.round(horasPorUnidad(e, id) * 60)} min c/u · costo ${plata(pr.costo)}</div>
          </div>
          <div class="paso">
            <button data-menos="${id}" aria-label="Menos">−</button>
            <input class="numero" type="number" inputmode="numeric" min="0" step="1" data-cant="${id}" value="${plan.producir[id]}" aria-label="Cantidad de ${pr.nombre.toLowerCase()}">
            <button data-mas="${id}" aria-label="Más">+</button>
          </div>
        </div>`;
      }).join('')}
      ${lista.some((id) => faltanDe(id) > 0) ? `<button type="button" class="chico completar" data-completar="${lista.join(',')}">⚡ Producir lo que falta</button>` : ''}
      ${repartoTexto(e)}
      <p class="suave" style="margin-top:8px">Alguna puede salir mal en la prensa. Cuanta más experiencia tengas, menos errores vas a cometer: producir una de más te cubre.</p>
      <p class="suave">${enPais(e) ? 'Lo que te sobre queda en stock para la semana que viene. Pero no acumules mucho: lo guardado siempre se termina rompiendo.' : 'Lo que te sobre queda en stock para llevar a la feria del domingo. Pero no acumules mucho: lo guardado siempre se termina rompiendo.'}</p>
    </div>` : '');
  const faltanDe = (id) => Math.max(0, pedidas[id] + empresa[id] + (id === 'combo' ? combos : 0) + (id === 'traje' && enMision(e) ? e.espacio.trajes : 0) - e.stock[id] - plan.producir[id]);
  const maqs = maquinasDeLaEscena(e, { fantasmas: false });
  const empresas = bloqueEmpresas(e);
  const pixelPC = usaPixel(e, enPais(e)); // v0.46: en pixel art los pedidos se ven como mensajes en la PC
  const partes = [
    { arriba: true, html: aviso ? `<div class="tarjeta tio"><p>${aviso}</p></div>` : '' },
    { zona: 'pc', html: sem.eventos.length ? `<div class="tarjeta"><ul class="eventos">${sem.eventos.map((ev) => `<li class="${ev.tipo}">${ev.texto}</li>`).join('')}</ul></div>` : '' },
    { zona: 'pc', html: `<div class="tarjeta sec-trabajo">
      ${pixelPC ? `<div class="px-ventana"><div class="tit"><span>💬 Mensajes · Instagram y Marketplace</span><span>(${clientesDeLaSemana({ pedidos: sem.pedidos.filter((p) => !p.rechazado) }).length})</span></div><div style="padding:0 10px">` : `<h2>Pedidos de la semana (${enPais(e) ? sem.pedidos.filter((p) => !p.rechazado).length : `${clientesDeLaSemana({ pedidos: sem.pedidos.filter((p) => !p.rechazado) }).length} clientes`})</h2>`}
      ${enPais(e) ? htmlPedidosPais(e, sem, precio, costoTerc) : sem.pedidos.length ? clientesDeLaSemana(sem).map((g, gi) => {
        const activas = g.lineas.filter((p) => !p.rechazado);
        const terc = g.lineas.filter((p) => p.tercerizado);
        const rechazado = !activas.length;
        const marca = (p) => `${p.envio ? ' 🚚' : ''}${p.diseno ? ' 🎨' : ''}`;
        const items = g.lineas.map((p) => `${p.cantidad} ${nombreUnidades(p.producto, p.cantidad)}${marca(p)}`);
        const total = g.lineas.reduce((t, p) => t + precio(p), 0);
        const estado = rechazado ? ' · rechazado' : terc.length ? ` · <strong>tercerizado${terc.length < activas.length ? `: ${terc.map((p) => `${p.cantidad} ${nombreUnidades(p.producto, p.cantidad)}`).join(', ')}` : ''}</strong> (${plata(terc.reduce((t, p) => t + costoTerc(p), 0))})` : '';
        const marcado = activas.length && activas.every((p) => seleccionTerc?.has(p.id));
        return `
        <div class="pedido ${rechazado ? 'rechazado' : ''}">
          ${pixelPC ? avatarCliente(g.cliente) : ''}
          <div class="info">
            <div class="nombre">${capitalizarTexto(g.cliente)}</div>
            <div class="detalle">${pixelPC ? `${SALUDOS[gi % SALUDOS.length].replace('{x}', listaConY(items))}<br>` : `${listaConY(items)} · `}${plata(total)}${estado}</div>
          </div>
          <div class="acciones-pedido">
            ${seleccionTerc && !rechazado ? `<label class="marcar"><input type="checkbox" data-marcar-cliente="${g.id}" ${marcado ? 'checked' : ''}> ${plata(activas.reduce((t, p) => t + costoTerc(p), 0))}</label>`
              : terc.length && terc.length === activas.length ? '' : `<button class="chico" data-rechazar-cliente="${g.id}">${rechazado ? 'Aceptar' : 'Rechazar'}</button>`}
          </div>        </div>`;
      }).join('') : '<p class="suave">No llegaron pedidos. Probá con más horas de publicidad la semana que viene.</p>'}
      ${pixelPC ? '</div></div>' : ''}
      ${e.mejorDeLaCiudad && sem.pedidos.some((p) => !p.rechazado) ? (seleccionTerc
        ? `<div class="alterna" style="margin-top:8px"><button class="chico activo" id="tercConfirmar">Tercerizar marcados (${seleccionTerc.size})</button><button class="chico" id="tercCancelar">Cancelar</button></div>`
        : `<div class="alterna" style="margin-top:8px"><button class="chico" id="tercTodo">Tercerizar todo</button><button class="chico" id="tercResto">Tercerizar el resto</button><button class="chico" id="tercElegir">Elegir cuáles</button>${sem.pedidos.some((p) => p.tercerizado) ? '<button class="chico" id="tercNada">No tercerizar nada</button>' : ''}</div>`) : ''}
      ${e.mejorDeLaCiudad ? bloqueTercerizadoras(e) : ''}
      <p class="suave" style="margin-top:8px">Si no entregás un pedido aceptado perdés reputación. Si sabés que no llegás, rechazalo: perdés mucho menos.${sem.pedidos.some((p) => p.envio || p.diseno) ? ` 🚚 = envío a domicilio (+${Math.round(SERVICIOS.envio.recargo * 100)}%, ${SERVICIOS.envio.horas} h c/u) · 🎨 = trae su diseño (+${Math.round(SERVICIOS.diseno.recargo * 100)}%, lleva más tiempo).` : ''}${sem.pedidos.some((p) => p.envio || p.diseno) ? ' Los envíos los hace un operario con horas libres (si no, vos) y suman reputación; el diseño propio lo hace tu diseñador de esa máquina (si no tenés, o no le alcanzan las horas, vos).' : ''}</p>
    </div>` },
    { zona: 'cajas', html: grillaStock(e), soloEscena: true },
    { zona: 'cajas', html: bloqueTransporte(e, sem) },
    { zona: 'corcho', html: empresas, alerta: (e.pedidosEmpresa || []).some((x) => x.estado === 'oferta') },
    ...maqs.map((m) => {
      const deEsta = productos.filter((id) => PRODUCTOS[id].maquina === m);
      return { zona: m, html: tarjetaProducir(deEsta, `Producir · ${MAQUINAS[m].nombre}`), alerta: deEsta.some((id) => faltanDe(id) > 0), soloEscena: true };
    }),
    { zona: 'pc', html: tarjetaProducir(productos), soloLista: true },
    { zona: 'equipo', html: `<div class="tarjeta panel-zona"><h3>👥 Tu equipo el sábado</h3>${lineaOperarios(e) || '<p class="suave">Producís solo. El domingo podés contratar gente: tocá la persona gris con el + (adelante, en el taller).</p>'}${repartoTexto(e)}</div>`, soloEscena: true },
    { zona: 'vos', html: bloqueEstado(e) },
    { html: barraInferior(v.horas, v.costo, v.errores, 'Producir y entregar el domingo', 'terminar') },
  ];
  const conFaltantes = maqs.find((m) => productos.some((id) => PRODUCTOS[id].maquina === m && faltanDe(id) > 0));

  app.innerHTML = `
    ${armarConEscena(e, partes, { pantalla: `s${e.semana}`, porDefecto: conFaltantes || 'pc', maquinasPrimero: true, cabecera: bloqueEncabezado(e, '<div class="paso-semana">Sábado · Pedidos y producción</div>') })}
  `;
  aviso = null;
  conectarMenu();
  conectarEscena();

  app.querySelectorAll('[data-rechazar]').forEach((b) => {
    b.onclick = () => {
      const p = sem.pedidos.find((x) => x.id === b.dataset.rechazar);
      rechazarPedido(partida, p.id, !p.rechazado);
      guardarPartida();
      refrescar();
    };
  });
  app.querySelectorAll('[data-rechazar-cliente]').forEach((b) => {
    b.onclick = () => {
      const g = clientesDeLaSemana(sem).find((x) => x.id === b.dataset.rechazarCliente);
      rechazarCliente(partida, g.id, g.lineas.some((p) => !p.rechazado));
      guardarPartida();
      refrescar();
    };
  });
  app.querySelectorAll('[data-marcar-cliente]').forEach((i) => {
    i.onchange = () => {
      const g = clientesDeLaSemana(sem).find((x) => x.id === i.dataset.marcarCliente);
      for (const p of g.lineas.filter((x) => !x.rechazado)) { if (i.checked) seleccionTerc.add(p.id); else seleccionTerc.delete(p.id); }
      refrescar();
    };
  });
  const terc = (r) => { seleccionTerc = null; if (r.ok) guardarPartida(); else aviso = r.motivo; refrescar(!r.ok); };
  const bt = (id, f) => { const b = document.getElementById(id); if (b) b.onclick = f; };
  bt('tercTodo', () => terc(tercerizarTodo(partida)));
  bt('tercResto', () => terc(tercerizarResto(partida, plan.producir)));
  bt('tercNada', () => terc(tercerizarVarios(partida, [])));
  bt('tercElegir', () => { seleccionTerc = new Set(sem.pedidos.filter((p) => p.tercerizado).map((p) => p.id)); refrescar(); });
  bt('tercCancelar', () => { seleccionTerc = null; refrescar(); });
  app.querySelectorAll('[data-tercerizadora]').forEach((b) => { b.onclick = () => { elegirTercerizadora(partida, b.dataset.tercerizadora); guardarPartida(); refrescar(); }; });
  bt('tercConfirmar', () => terc(tercerizarVarios(partida, [...seleccionTerc])));
  app.querySelectorAll('[data-marcar]').forEach((i) => {
    i.onchange = () => { if (i.checked) seleccionTerc.add(i.dataset.marcar); else seleccionTerc.delete(i.dataset.marcar); refrescar(); };
  });
  app.querySelectorAll('[data-empresa]').forEach((b) => {
    b.onclick = () => {
      const [accion, id] = [b.dataset.empresa, b.dataset.id];
      const r = accion === 'aceptar' ? responderPedidoEmpresa(partida, id, true)
        : accion === 'rechazar' ? responderPedidoEmpresa(partida, id, false)
          : tercerizarPedidoEmpresa(partida, id, accion === 'tercerizar');
      if (r.ok) guardarPartida(); else aviso = r.motivo;
      refrescar(!r.ok);
    };
  });
  app.querySelectorAll('input[name="transporte"]').forEach((r) => { r.onchange = () => { plan.transporte = r.value; refrescar(); }; });
  app.querySelectorAll('[data-rechazar-local]').forEach((b) => {
    b.onclick = () => {
      const lista = sem.pedidos.filter((x) => x.local === b.dataset.rechazarLocal);
      const rechazar = !lista.every((x) => x.rechazado);
      lista.forEach((x) => rechazarPedido(partida, x.id, rechazar));
      guardarPartida();
      refrescar();
    };
  });
  app.querySelectorAll('[data-completar]').forEach((b) => {
    b.onclick = () => {
      const ids = b.dataset.completar.split(',');
      let total = 0;
      ids.forEach((id) => { const f = faltanDe(id); plan.producir[id] += f; total += f; });
      if (total) for (let k = 0; k < Math.min(5, total); k++) setTimeout(() => animarProduccion(ids[k % ids.length], true), k * 110);
      setTimeout(refrescar, total ? 650 : 0);
    };
  });
  app.querySelectorAll('[data-mas]').forEach((b) => mantenerApretado(b, b.dataset.mas, 1));
  app.querySelectorAll('[data-menos]').forEach((b) => mantenerApretado(b, b.dataset.menos, -1));
  app.querySelectorAll('[data-cant]').forEach((i) => {
    i.onfocus = () => i.select();
    i.onkeydown = (ev) => { if (ev.key === 'Enter') i.blur(); };
    i.onchange = () => { plan.producir[i.dataset.cant] = Math.max(0, Math.floor(Number(i.value) || 0)); refrescar(); };
  });
  document.getElementById('terminar').onclick = terminarSemana;
}

// País: pedidos agrupados por local, y el traslado.
function htmlPedidosPais(e, sem, precio, costoTerc) {
  if (!sem.pedidos.length) return enMision(e) ? '<p class="suave">Esta semana todo el taller trabaja para los alienígenas: no hay pedidos.</p>' : '<p class="suave">Los locales no juntaron pedidos esta semana.</p>';
  const porLocal = {};
  for (const p of sem.pedidos) (porLocal[p.local] = porLocal[p.local] || []).push(p);
  return Object.entries(porLocal).map(([prov, ps]) => {
    const l = e.pais.locales.find((x) => x.prov === prov);
    const todos = ps.every((x) => x.rechazado);
    return `<div class="grupo-local">${l?.ext ? 'Filial' : 'Local'} de ${nombreZona(prov)}${l?.origen ? ' (tu ciudad: no necesita traslado)' : l?.ext ? ' (por la aduana)' : ''} <button class="chico" data-rechazar-local="${prov}">${todos ? 'Aceptar todo' : 'Rechazar todo'}</button></div>
      ${ps.map((p) => `<div class="pedido ${p.rechazado ? 'rechazado' : ''}">
        <div class="info">
          <div class="nombre">${p.cantidad} ${nombreUnidades(p.producto, p.cantidad)}</div>
          <div class="detalle">${plata(precio(p))}${p.rechazado ? ' · rechazado' : ''}${p.tercerizado ? ` · <strong>tercerizado</strong> (${plata(costoTerc(p))})` : ''}</div>
        </div>
        <div class="acciones-pedido">
          ${seleccionTerc && !p.rechazado ? `<label class="marcar"><input type="checkbox" data-marcar="${p.id}" ${seleccionTerc.has(p.id) ? 'checked' : ''}> ${plata(costoTerc(p))}</label>`
            : p.tercerizado ? '' : `<button class="chico" data-rechazar="${p.id}">${p.rechazado ? 'Aceptar' : 'Rechazar'}</button>`}
        </div>
      </div>`).join('')}`;
  }).join('');
}

function bloqueTransporte(e, sem) {
  if (!enPais(e)) return '';
  const aMandar = sem.pedidos.filter((p) => { const l = e.pais.locales.find((x) => x.prov === p.local); return !p.rechazado && !l?.origen && !l?.ext; });
  const valor = (t) => aMandar.reduce((x, p) => x + costoTraslado(e, precioPedido(p, sem), p.local, t), 0);
  return `<div class="tarjeta sec-trabajo">
      <h2>Traslado a los locales</h2>
      ${e.sud ? `<p class="suave">A las filiales se manda con ${TRANSPORTE_INT[e.sud.transporte].nombre.toLowerCase()} (se cambia el domingo, en la puerta).</p>` : ''}
      <p class="suave">Lo que entregás hoy viaja esta semana y llega a los locales el domingo que viene. En el camino puede pasar de todo: roturas, mercadería sucia, "colaboraciones" en un control, robos... Lo que no llega cuenta como no entregado en ese local.${aMandar.length ? '' : ' Esta semana no hay nada para mandar fuera de tu ciudad.'}</p>
      ${Object.entries(TRANSPORTE).filter(([, t]) => t.nombre).map(([id, t]) => `<label class="interruptor">
        <span><strong>${t.nombre}</strong>${aMandar.length ? ` · unos ${plata(valor(id))}` : ''}<br><span class="suave">${t.detalle}</span></span>
        <input type="radio" name="transporte" value="${id}" ${plan.transporte === id ? 'checked' : ''}>
      </label>`).join('')}
    </div>`;
}

// v0.44: al sumar producción, la máquina da un golpe, larga vapor y el producto vuela a las cajas.
// Es solo para ver (y escuchar): no cambia nada del juego. Se limita para no llenar la pantalla al mantener apretado.
let ultimoGolpe = 0;
function animarProduccion(id, forzar = false) {
  const ahora = performance.now();
  if (!forzar && ahora - ultimoGolpe < 160) return;
  ultimoGolpe = ahora;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { sonido('prensa'); return; }
  const maq = PRODUCTOS[id]?.maquina;
  const zonaMaq = maq && app.querySelector(`.escena [data-zona="${maq}"]`);
  const cajas = app.querySelector('.escena [data-cajas]') || app.querySelector('.escena [data-zona="cajas"]');
  const boton = app.querySelector(`[data-mas="${id}"]`);
  const desde = (zonaMaq || boton)?.getBoundingClientRect();
  sonido('prensa');
  if (zonaMaq) {
    zonaMaq.classList.remove('prensa');
    void zonaMaq.getBoundingClientRect();
    zonaMaq.classList.add('prensa');
    setTimeout(() => zonaMaq.classList.remove('prensa'), 300);
  }
  if (!desde) return;
  const x0 = desde.left + desde.width / 2;
  const y0 = desde.top + desde.height * 0.3 + window.scrollY;
  const soplo = document.createElement('span');
  soplo.className = 'soplo';
  soplo.textContent = '💨';
  soplo.style.left = `${x0}px`;
  soplo.style.top = `${y0}px`;
  document.body.appendChild(soplo);
  setTimeout(() => soplo.remove(), 750);
  // El producto vuela hasta las cajas (o, si no se ven, sube y desaparece)
  const hasta = cajas?.getBoundingClientRect();
  const vuela = document.createElement('span');
  vuela.className = 'vuela';
  vuela.innerHTML = imagen(id, '');
  vuela.style.left = `${x0}px`;
  vuela.style.top = `${y0}px`;
  document.body.appendChild(vuela);
  const dx = hasta && hasta.width ? hasta.left + hasta.width / 2 - x0 : 0;
  const dy = hasta && hasta.width ? hasta.top + hasta.height / 2 + window.scrollY - y0 : -70;
  try {
    vuela.animate([
      { transform: 'translate(-50%, -50%) scale(.5)', opacity: 0 },
      { transform: `translate(calc(-50% + ${dx * 0.5}px), calc(-50% + ${dy * 0.5 - 60}px)) scale(1.1)`, opacity: 1, offset: 0.45 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.6)`, opacity: 0.2 },
    ], { duration: 650, easing: 'ease-in-out', fill: 'forwards' }).finished.then(() => vuela.remove(), () => vuela.remove());
  } catch { vuela.remove(); }
}

// Botón +/− que, si lo mantenés apretado, sigue sumando cada vez más rápido. La pantalla se actualiza al soltar.
function mantenerApretado(boton, id, paso) {
  const campo = app.querySelector(`[data-cant="${id}"]`);
  let timer = null;
  let veces = 0;
  const mover = () => {
    const antes = plan.producir[id];
    plan.producir[id] = Math.max(0, plan.producir[id] + paso);
    if (campo) campo.value = plan.producir[id];
    if (paso > 0 && plan.producir[id] > antes) animarProduccion(id);
  };
  const seguir = () => {
    mover();
    veces++;
    timer = setTimeout(seguir, veces < 5 ? 180 : veces < 15 ? 90 : 40);
  };
  const soltar = () => {
    if (timer === null) return;
    clearTimeout(timer);
    timer = null;
    refrescar();
  };
  boton.onpointerdown = (ev) => {
    ev.preventDefault();
    veces = 0;
    mover();
    timer = setTimeout(seguir, 400);
  };
  boton.onpointerup = soltar;
  boton.onpointerleave = soltar;
  boton.onpointercancel = soltar;
  boton.oncontextmenu = (ev) => ev.preventDefault();
  boton.onclick = (ev) => { if (ev.detail === 0) { mover(); refrescar(); } }; // con teclado
}

// Pedidos de empresas (provincia): tienen plazo de varias semanas y se cobran a 30 días.
function bloqueEmpresas(e) {
  if (!e.pedidosEmpresa?.length) return '';
  return `<div class="tarjeta sec-trabajo">
      <h2>Pedidos de empresas</h2>
      ${e.pedidosEmpresa.map((p) => {
        const faltan = Math.max(0, p.vence - e.semana);
        const items = Object.entries(p.items).map(([id, n]) => `${n} ${nombreUnidades(id, n)}`).join(', ');
        const cliente = e.empresas.clientes[p.cliente];
        let acciones;
        if (p.estado === 'oferta') acciones = `<button class="chico" data-empresa="aceptar" data-id="${p.id}">Aceptar</button><button class="chico" data-empresa="rechazar" data-id="${p.id}">Rechazar</button>`;
        else if (e.mejorDeLaCiudad) acciones = `<button class="chico ${p.tercerizar ? 'activo' : ''}" data-empresa="${p.tercerizar ? 'producir' : 'tercerizar'}" data-id="${p.id}">${p.tercerizar ? 'Tercerizado ✔ (deshacer)' : `Tercerizar (${plata(Math.round(p.precio * factorTercerizar(e, p)))})`}</button>`;
        else acciones = '';
        return `<div class="pedido">
          <div class="info">
            <div class="nombre">${p.cliente}${cliente?.fijo ? ' <span class="chip">fijo</span>' : ''}</div>
            <div class="detalle">${items} · ${plata(p.precio)}, se cobra a ${p.cobro} semanas · ${p.estado === 'oferta' ? 'te espera la respuesta' : faltan ? `vence en ${faltan} semana${faltan > 1 ? 's' : ''}` : '<span class="faltan">vence esta semana</span>'}</div>
          </div>
          <div class="acciones-pedido">${acciones}</div>
        </div>`;
      }).join('')}
      <p class="suave" style="margin-top:8px">Se entrega solo cuando tenés todo en stock (después de los pedidos de redes). Si vence y no llegaste: ${EMPRESAS.repNoEntrega} de reputación y perdés al cliente. Con ${EMPRESAS.entregasParaFijo} entregas a tiempo, el cliente se vuelve fijo.</p>
    </div>`;
}

function pantallaSemana() {
  frenarAnimacion();
  if (partida.semanaEnCurso) pantallaPedidos();
  else pantallaPublicidad();
}

function refrescar(arriba = false) {
  const y = window.scrollY;
  // v0.48: el menú abierto no vuelve arriba al tocar algo adentro
  const cuerpo = document.getElementById('ventanaCuerpo');
  const deAntes = cuerpo ? { zona: document.getElementById('ventanaZona')?.dataset.de, y: cuerpo.scrollTop } : null;
  pantallaSemana();
  window.scrollTo(0, arriba ? 0 : y);
  const nuevo = document.getElementById('ventanaCuerpo');
  if (nuevo && deAntes && !arriba && document.getElementById('ventanaZona')?.dataset.de === deAntes.zona) nuevo.scrollTop = deAntes.y;
}

function terminarSemana() {
  seleccionTerc = null;
  sonido('prensa');
  const r = cerrarSemana(partida, plan);
  if (!r.ok) { aviso = r.errores.join(' '); refrescar(true); return; }
  guardarPartida();
  anotarLogroOnline(r.resumen);
  pub = planPublicidad();
  pantallaResumen(r.resumen);
}

// ---------- Pantalla: resumen de la semana ----------
// Ícono para cada evento del resumen, según de qué habla.
function iconoEvento(ev) {
  const t = ev.texto;
  const emoji = t.match(/^\p{Extended_Pictographic}/u);
  if (emoji && /^📰 InfoArg/u.test(t)) return { ico: imagen('infoarg', 'avatar mini'), texto: t.slice(emoji[0].length).trim() };
  if (emoji && /^📰 La Voz de Adentro/u.test(t)) return { ico: imagen('vozAdentro', 'avatar mini'), texto: t.slice(emoji[0].length).trim() };
  // Ataques y anuncios de las marcas del país: el logo de la marca. Sabotajes de Traicio: Talleres Judas.
  const marca = emoji && /^(💥|📰|👂)/u.test(t) && Object.keys(MARCAS).find((m) => t.includes(MARCAS[m].nombre));
  if (marca) return { ico: imagen(marca, 'avatar mini'), texto: t.slice(emoji[0].length).trim() };
  if (emoji && /^(💥|👂)/u.test(t) && (t.includes(TRAICIO.nombre) || t.includes(TRAICIO.empresa))) return { ico: imagen('judas', 'avatar mini'), texto: t.slice(emoji[0].length).trim() };
  if (emoji) return { ico: emoji[0], texto: t.slice(emoji[0].length).trim() };
  const ico = ev.tipo === 'hito' ? '🏆' : ev.tipo === 'desastre' ? '💥' : ev.tipo === 'oportunidad' ? '✨' : ev.tipo === 'rumor' ? '👂'
    : /cuota|pagaste|sueldos|alquiler|gastos fijos/i.test(t) ? '🧾' : /te pagó|cobraste|cobraron/i.test(t) ? '💰'
      : ev.tipo === 'buena' ? '👍' : ev.tipo === 'mala' ? '👎' : '•';
  return { ico, texto: t };
}

function pantallaResumen(r) {
  window.scrollTo(0, 0);
  plataVista = r.plata;
  const neto = r.ingresos - r.gastos;
  const prioridad = { hito: 0, desastre: 1, oportunidad: 2, mala: 3, rumor: 4, buena: 5 };
  const destacados = r.eventos.filter((ev) => prioridad[ev.tipo] !== undefined).sort((a, b) => prioridad[a.tipo] - prioridad[b.tipo]).slice(0, 5);
  const resto = r.eventos.filter((ev) => !destacados.includes(ev));
  const repTxt = `${Math.floor(r.rep)}/100`;
  app.innerHTML = `
    <div class="encabezado">
      <div class="fila"><span class="plata">${plata(r.plata)}</span><span class="fecha">Resumen · semana ${r.semana} · ${r.mes}</span></div>
    </div>
    <div class="tarjeta sec-finanzas">
      <div class="res-grande">
        <div class="icono">${neto > 0 ? '💰' : neto < 0 ? '💸' : '🪙'}</div>
        <div class="monto ${neto >= 0 ? 'positivo' : 'negativo'}" id="resNeto">${plata(0)}</div>
        <div class="etiqueta">Resultado de la semana</div>
      </div>
      <div class="res-tiles">
        <div class="res-tile"><div class="etiqueta">Ingresos</div><div class="valor positivo">+${plata(r.ingresos)}</div></div>
        <div class="res-tile"><div class="etiqueta">Gastos</div><div class="valor negativo">−${plata(r.gastos)}</div></div>
        <div class="res-tile"><div class="etiqueta">⭐ ${partida?.mundo ? 'Sudamérica (matriz)' : 'Reputación'}</div><div class="valor">${repTxt} <span class="suave" style="font-size:.85rem">(${r.repDelta >= 0 ? '+' : ''}${String(r.repDelta).replace('.', ',')})</span></div><div class="barra anima"><span style="width:${pct(r.rep)}"></span></div></div>
        ${r.gananciaMes !== undefined ? `<div class="res-tile"><div class="etiqueta">📅 Resultado del mes</div><div class="valor ${r.gananciaMes >= 0 ? 'positivo' : 'negativo'}">${plata(r.gananciaMes)}</div></div>` : `<div class="res-tile"><div class="etiqueta">🏦 En la caja</div><div class="valor">${plata(r.plata)}</div></div>`}
      </div>
    </div>
    ${destacados.length ? `<div class="tarjeta">
      <h2>Lo más importante</h2>
      <ul class="destacados">${destacados.map((ev) => { const x = iconoEvento(ev); return `<li class="${ev.tipo}"><span class="ico">${x.ico}</span><span>${x.texto}</span></li>`; }).join('')}</ul>
    </div>` : ''}
    <div class="tarjeta">
      ${r.lineas.map((l) => `<p>${l}</p>`).join('')}
      ${resto.length ? `<details class="detalle-semana"><summary>Ver el resto de la semana (${resto.length})</summary>
        <ul class="eventos">${resto.map((ev) => `<li class="${ev.tipo}">${ev.texto}</li>`).join('')}</ul></details>` : ''}
    </div>
    <div class="barra-inferior"><div class="contenido">
      <button class="boton" id="seguir">${['quiebra', 'mejorDelEspacio', 'extincion'].includes(r.hito) ? 'Ver final' : ['mejorDeLaCiudad', 'mejorDeLaProvincia', 'perdisteProvincia', 'reconquista', 'mejorDelPais', 'perdistePais', 'mejorDeSudamerica', 'perdisteSudamerica', 'mejorDelMundo'].includes(r.hito) ? 'Seguir' : 'Siguiente semana'}</button>
    </div></div>
  `;
  contar(document.getElementById('resNeto'), neto, (n) => `${n >= 0 ? '+' : '−'}${plata(Math.abs(Math.round(n)))}`);
  const tipos = r.eventos.map((ev) => ev.tipo);
  setTimeout(() => {
    if (r.hito === 'mejorDelEspacio') jingle('final');
    else if (r.hito && ['quiebra', 'extincion', 'perdisteProvincia', 'perdistePais', 'perdisteSudamerica'].includes(r.hito)) jingle('perdio');
    else if (r.hito && r.hito !== 'tope') jingle('gano');
    if (!musicaActiva() && r.hito && !['quiebra', 'extincion', 'perdisteProvincia', 'perdistePais', 'perdisteSudamerica'].includes(r.hito)) sonido('logro');
    else if (tipos.includes('desastre')) sonido('desastre');
    else sonido(neto >= 0 ? 'cobro' : 'gasto');
  }, 250);
  document.getElementById('seguir').onclick = () => {
    const e = partida;
    if (r.hito === 'mejorDeLaCiudad') pantallaLogro();
    else if (r.hito === 'mejorDeLaProvincia') pantallaPaisArranque(r);
    else if (r.hito === 'mejorDelPais') pantallaHito('¡La marca del país! 🏆', [`${nombreDelTaller(e)} llegó a 100 en todo el país antes que ${TOPA.nombre}.`, ...introSudamerica(e)], 'Arrancar Sudamérica');
    else if (r.hito === 'perdisteSudamerica') pantallaHito(`${r.rivalSud || 'Una gran marca'} se quedó con Sudamérica 😖`, [`Llegó a 100 antes que vos. Cerraste las filiales (recuperaste ${plata(r.recupero || 0)}).`, `${TOPA.nombre} aprovechó para volver a pelearte el país: arranca con ${SUDAMERICA.alPerder.topa} y tus locales quedaron con ${SUDAMERICA.alPerder.repArg} como mucho. Conservás las máquinas, la plata y el equipo. Ganá otra vez el país y vas de nuevo por Sudamérica.`], 'A revancharse');
    else if (r.hito === 'mejorDeSudamerica') pantallaHito('¡La marca de Sudamérica! 🏆', [`${nombreDelTaller(e)} llegó a 100 en los 10 países antes que ${RIVALES_SA.niko.nombre} y ${RIVALES_SA.ardidos.nombre}.`,
      `Ahora, <strong>el mundo</strong>. ${e.mundo?.socio === 'chuchu' ? 'Como Lelo no está, Chuchu se ofrece de socio comercial externo ("conozco gente en todas las echtaciones del mundo")' : 'Lelo deja el taller y pasa a ser tu socio comercial externo'}: viaja a abrir una sucursal por región y se queda con el 10% de lo que gane cada una.`,
      'Hay 8 regiones en 3 niveles: Centroamérica y África primero; después Asia Sur y Europa del Este; por último Norteamérica, Europa del Oeste y Asia Norte (todo cuesta el doble o el cuádruple, y cuesta más vender). Para abrir un nivel tenés que tener en 100 una sucursal del nivel anterior.',
      'Para ser el mejor del mundo: 80 en las 8 regiones, con Sudamérica en 100 al mismo tiempo. Si descuidás los locales y las filiales, la matriz baja.'], 'Al mundo');
    else if (r.hito === 'mejorDelMundo') pantallaHito('¡La mejor marca del mundo! 🌍', [`${nombreDelTaller(e)} tiene sucursales con nombre en las 8 regiones y Sudamérica sigue siendo suya.`, 'Pero hay una noticia en todos los diarios del planeta: <strong>se descubrió una especie alienígena. Y no tiene qué ponerse.</strong>', `Necesitan ${e.espacio?.trajes} trajes espaciales. Para hacerlos hace falta la sublimadora interplanetaria (${plata(e.espacio?.precio || 0)}), la máquina más cara del juego. Cuando la compres arranca la misión (está en el corcho).`], 'Seguir');
    else if (r.hito === 'perdistePais') pantallaHito(`${TOPA.nombre} te ganó el país 😖`, [`${TOPA.nombre} llegó a 100: es la marca del país. Tuviste que vender los locales (recuperaste ${plata(r.recupero || 0)}).`, `Volvés a pelear la provincia con ${PAIS.repAlPerder} de reputación. Conservás las máquinas, la plata y el equipo.`, TRAICIO_TEXTOS.vuelta, `Arranca con ${PAIS.repTraicioVuelve} de reputación.`], 'A revancharse');
    else if (r.hito === 'perdisteProvincia') pantallaHito('Traicio te ganó la provincia 😖', [`${TRAICIO.nombre} llegó primero a 100. Perdiste el título y volvés a la ciudad con ${PROVINCIA.repAlPerder} de reputación.`, 'Conservás todo (máquinas, plata y empleados), pero el mercado vuelve a ser el de la ciudad.', `${r.textoLelo || 'Lelo volvió a abrir su taller para competirte.'} Cuando llegues otra vez a 100, se rinde.`], 'A revancharse');
    else if (r.hito === 'reconquista') pantallaHito('¡Otra vez el mejor de la ciudad! 🏆', ['Lelo se rindió otra vez: cerró el taller y se fue un mes a Santa Clara del Mar.', `Arranca la revancha por la provincia: ${TRAICIO.nombre} te espera con ${PROVINCIA.repTraicioRevancha} de reputación.`]);
    else siguientePantalla();
  };
}

// ---------- Pantallas de final y logro ----------
function pantallaLogro() {
  window.scrollTo(0, 0);
  const e = partida;
  app.innerHTML = `
    <h1>¡Sos el mejor de la ciudad! 🏆</h1>
    <div class="tarjeta">
      <p>Lelo se dio cuenta de que no tenía nada que hacer contra tu majestuosidad. Cerró el taller, vendió la máquina de tazas y con la plata <strong>se fue un mes a Santa Clara del Mar</strong>.</p>
      <p class="suave">Mientras tanto, pensá si querés sumar más gente al equipo.</p>
      <p>Lo lograste en la semana ${e.semana - 1}, con ${plata(e.plata)} en la caja y ${e.totales.vendidas} productos vendidos.</p>
    </div>
    <div class="tarjeta tio">
      <p>Ahora arranca la pelea por la <strong>provincia</strong> contra ${TRAICIO.nombre}, de ${TRAICIO.empresa}: un ex empleado de Lelo que juega sucio. El mercado es el doble, pero cada venta suma mucho menos reputación. Los pedidos de empresas y las licitaciones de clubes suman fuerte. Ya podés tercerizar pedidos.</p>
    </div>
    <div class="tarjeta">
      <h2>Bautizá tu taller</h2>
      <p class="suave">Desde ahora competís como empresa.</p>
      <input type="text" id="nombreTaller" maxlength="40" placeholder="Por ejemplo: Talleres Iván" value="${e.nombreTaller || ''}" style="width:100%;padding:10px;font-size:1rem;border-radius:10px;border:1px solid var(--borde)">
    </div>
    <button class="boton" id="seguir">Arrancar la provincia</button>
    ${botonCompartir()}
  `;
  conectarCompartir(LOGROS_TEXTO.mejorDeLaCiudad);
  document.getElementById('seguir').onclick = () => {
    const r = ponerNombreTaller(partida, document.getElementById('nombreTaller').value);
    if (!r.ok) { document.getElementById('nombreTaller').focus(); document.getElementById('nombreTaller').placeholder = r.motivo; return; }
    guardarPartida();
    siguientePantalla();
  };
}

// Ganaste la provincia: Traicio se va con humo y arranca el país. El taller pasa a ser una S.A.
function pantallaPaisArranque(r = null) {
  window.scrollTo(0, 0);
  const e = partida;
  const lelo = e.equipo.empleados.some((x) => x.esLelo);
  const sinOrigen = !e.origen;
  const base = (e.nombreTaller || '').replace(/\s*S\.A\.$/, '');
  app.innerHTML = `
    <h1>¡El mejor de la provincia! 🏆</h1>
    <div class="tarjeta"><p>${TRAICIO_TEXTOS.despedida}</p></div>
    <div class="tarjeta tio">
      <p>Ahora arranca la pelea por el <strong>país</strong> contra ${TOPA.nombre}, la marca de toda la vida. Tu taller deja de vender: <strong>venden los locales</strong>, uno por provincia, y la reputación del país es el promedio de todos. El primero es el de tu ciudad.</p>
      <p>Cada local tiene alquiler y un encargado. Lo que vendan lo producís vos el sábado y llega a cada local la semana siguiente (fuera de tu ciudad, con traslado). Gambeta Sport, Penalazo, La Remera Feliz y Estampados del Plata te van a atacar los locales; InfoArg te cuenta lo que traman.</p>
      ${lelo ? `<p>Lelo pasa a ser <strong>gerente comercial</strong> (${plata(LELO_COMERCIAL.sueldo)} por mes): lo mandás al local que quieras y ahí consigue más clientes y hace crecer la reputación al triple.</p>` : ''}
    </div>
    <div class="tarjeta">
      <h2>Tu taller pasa a ser una S.A.</h2>
      ${sinOrigen ? `<label class="campo"><span>¿De qué provincia sos?</span><select id="origenProv">${opcionesProvincia('')}</select></label>
      <label class="campo"><span>Municipio o ciudad</span><input type="text" id="origenMuni" maxlength="40" placeholder="Por ejemplo: Río Cuarto"></label>` : ''}
      <label class="campo"><span>Nombre de la empresa</span><input type="text" id="nombreTaller" maxlength="40" placeholder="Por ejemplo: Talleres Iván" value="${base}"></label>
      <p class="suave">Se va a llamar "<span id="vistaSA">${base || '…'}</span> S.A.".</p>
      <p class="suave" id="arranqueError"></p>
    </div>
    <button class="boton" id="seguir">Arrancar el país</button>
    ${r ? botonCompartir() : ''}
  `;
  if (r) conectarCompartir(LOGROS_TEXTO.mejorDeLaProvincia);
  void r;
  const input = document.getElementById('nombreTaller');
  input.oninput = () => { document.getElementById('vistaSA').textContent = input.value.trim() || '…'; };
  document.getElementById('seguir').onclick = () => {
    const err = document.getElementById('arranqueError');
    if (sinOrigen) {
      const o = elegirOrigen(partida, document.getElementById('origenProv').value, document.getElementById('origenMuni').value);
      if (!o.ok) { err.textContent = o.motivo; return; }
    }
    const res = ponerNombreTaller(partida, input.value, true);
    if (!res.ok) { err.textContent = res.motivo; input.focus(); return; }
    guardarPartida();
    siguientePantalla();
  };
}

// ---------- Compartir logros (v0.44) ----------
// Un botón que arma la imagen del logro y la comparte (o la descarga en la computadora).
function botonCompartir() {
  return '<button class="boton secundario" id="compartirLogro">📤 Compartir el logro</button><p class="suave centrado" id="compartirAviso"></p>';
}
const LOGROS_TEXTO = {
  mejorDeLaCiudad: '¡Le gané la ciudad a Lelo!', mejorDeLaProvincia: '¡El mejor taller de la provincia!', mejorDelPais: '¡La marca del país!',
  mejorDeSudamerica: '¡La marca de Sudamérica!', mejorDelMundo: '¡La mejor marca del mundo!', mejorDelEspacio: '¡El mejor taller del espacio!',
  reconquista: '¡Recuperé la ciudad!',
};
function conectarCompartir(titulo) {
  const b = document.getElementById('compartirLogro');
  if (!b) return;
  const e = partida;
  b.onclick = async () => {
    b.disabled = true;
    const aviso = document.getElementById('compartirAviso');
    if (aviso) aviso.textContent = 'Armando la imagen…';
    const c = e ? calendario(Math.max(1, e.semana - 1)) : null;
    const tituloLimpio = String(titulo).replace(/<[^>]+>/g, '').trim();
    const detalle = e ? `Semana ${Math.max(1, e.semana - 1)} (${c.nombreMes.toLowerCase()}${c.anio > 1 ? `, año ${c.anio}` : ''}) · ${e.totales?.vendidas ? `${fmt(e.totales.vendidas)} productos vendidos` : `${plata(e.plata)} en la caja`}` : '';
    try {
      const escena = e ? escenaTaller(e, { enPais: enPais(e), activas: new Set(maquinasDeLaEscena(e, { fantasmas: false }).filter((m) => e.maquinas[m])), momento: 'domingo' }) : null;
      const fondoPixel = usaPixel(e, enPais(e)) ? `assets/pixel/lugar-${e.local === 'chico' ? 'chico' : 'casa'}.png` : null;
      const blob = await tarjetaCompartir({ titulo: tituloLimpio, detalle, taller: e?.nombreTaller || '', lugar: lugarDe(e), escena, fondoPixel });
      const r = await compartirImagen(blob, `${tituloLimpio.replace(/\s*[🏆🌍]$/u, '')} en El Taller. ¿Me superás?`);
      if (aviso) aviso.textContent = r;
    } catch {
      if (aviso) aviso.textContent = 'No se pudo armar la imagen en este navegador.';
    }
    b.disabled = false;
  };
}

function pantallaHito(titulo, parrafos, boton = 'Seguir jugando') {
  window.scrollTo(0, 0);
  const festejo = /🏆|🌍|¡/.test(titulo) && !/😖/.test(titulo);
  app.innerHTML = `<h1>${titulo}</h1><div class="tarjeta">${parrafos.map((x) => `<p>${x}</p>`).join('')}</div><button class="boton" id="seguir">${boton}</button>${festejo ? botonCompartir() : ''}`;
  document.getElementById('seguir').onclick = siguientePantalla;
  if (festejo) conectarCompartir(titulo);
}

// Lo que se cuenta al arrancar Sudamérica (al ganar el país, o al continuar una partida que ya lo había ganado).
function introSudamerica(e) {
  return [
    `Ahora arranca la pelea por <strong>Sudamérica</strong> contra las grandes marcas deportivas: ${RIVALES_SA.niko.nombre} y ${RIVALES_SA.ardidos.nombre}. Argentina cuenta como uno de los 10 países; en los otros nueve abrís una <strong>filial</strong> (tocá la puerta del taller).`,
    'Lo que mandás afuera pasa la aduana y se cobra en dólares (el dólar sube y baja, y el Estado se queda con las retenciones). Las dos marcas firman exclusividades con los comercios para dejar a tus filiales sin dónde vender: podés contraofertar.',
    `Y llegan las licitaciones de <strong>clubes de primera</strong>: si vestís a uno, lo ve todo el continente.${e.equipo.empleados.some((x) => x.esLelo) && e.leloComercial ? ' Lelo pasa a ser director de expansión: lo mandás a un local o a una filial.' : ''} En la planta industrial grande entran hasta ${LOCALES.plantaGrande.cupo} personas.`,
  ];
}

// Los dos finales de la misión espacial.
function pantallaFinalEspacio(gano) {
  window.scrollTo(0, 0);
  const e = partida;
  const x = e.espacio || {};
  const f = x.final || {};
  app.innerHTML = gano ? `
    <div class="final-espacio">${imagen('alienCuerpo', 'final-img')}${imagen('traje', 'final-img')}</div>
    <h1>¡Sos ${e.genero === 'mujer' ? 'la mejor' : 'el mejor'} del espacio! 🏆</h1>
    <div class="tarjeta">
      <p>Los alienígenas desfilan por la galaxia con los trajes de ${nombreDelTaller(e)}: cumplen el ${f.calidad}% de sus especificaciones. Sos ${e.genero === 'mujer' ? 'la creadora' : 'el creador'} de la moda interplanetaria.</p>
      <p>Empezaste con una máquina de tazas y un préstamo del tío. Terminaste en la semana ${e.semana - 1}, después de ${e.totales.vendidas.toLocaleString('es-AR')} productos vendidos.</p>
      <p>En las fiestas, el tío no dice nada: levanta la copa y llora. La abuela le cuenta a todo el centro de jubilados. Lelo pide un traje "para la foto". Chuchu pregunta si en el espacio hay trenes.</p>
    </div>
    <button class="boton" id="otra">Empezar otra partida</button>${botonCompartir()}` : `
    <div class="final-espacio">👽💥🌎</div>
    <h1>Fin de la humanidad 😬</h1>
    <div class="tarjeta">
      <p>${f.hechos < x.trajes ? `Entregaste ${f.hechos} de ${x.trajes} trajes.` : `Los trajes cumplían apenas el ${f.calidad}% de las especificaciones.`} Los alienígenas se ofendieron muchísimo y se vengaron con todo el planeta.</p>
      <p>Sos responsable de la extinción humana. Lo único que quedó en pie es una taza de cerámica con tu logo.</p>
      <p class="suave">Llegaste a la semana ${e.semana - 1}. La próxima: probá más los trajes antes de entregar.</p>
    </div>
    <button class="boton" id="otra">Empezar de nuevo</button>`;
  finalConSala();
  if (gano) conectarCompartir(e.genero === 'mujer' ? '¡La mejor del espacio!' : LOGROS_TEXTO.mejorDelEspacio);
}

// En una partida online no se empieza de nuevo: se ve la sala
function finalConSala() {
  const b = document.getElementById('otra');
  if (partida?.online) { b.textContent = 'Ver la sala'; b.onclick = () => pantallaSala(() => pantallaInicio()); return; }
  b.onclick = () => { borrar(); partida = null; pantallaPrestamo(); };
}

function pantallaQuiebra() {
  window.scrollTo(0, 0);
  app.innerHTML = `
    <h1>Fundiste 😬</h1>
    <div class="tarjeta">
      <p>Tres meses seguidos en rojo y el taller cerró. Lelo, en las fiestas, no para de mirarte.</p>
      <p>Llegaste a la semana ${partida.semana - 1} con reputación ${Math.floor(partida.rep)}/100.</p>
    </div>
    <button class="boton" id="otra">Empezar de nuevo</button>
  `;
  finalConSala();
}

// Música (v0.43): un tema por etapa y tensión cuando un rival está por alcanzarte
function temaMusica(e) {
  if (!e) return ['ciudad', false];
  if (enEspacio(e)) return ['espacio', Boolean(e.espacio?.vence && e.espacio.vence - e.semana <= 3)];
  if (enMundo(e)) return ['mundo', false];
  if (e.meta === 'sudamerica') return ['sudamerica', Object.values(e.sud?.rivales || {}).some((x) => (x.visible || 0) >= 95)];
  if (e.meta === 'pais') return ['pais', (e.pais?.topa?.visible || 0) >= 95];
  if (e.meta === 'provincia') return ['provincia', (e.traicio?.visible || 0) >= 85];
  return ['ciudad', false];
}
function ponerMusica() { const [t, x] = temaMusica(partida); musicaPara(t, x); }

function siguientePantalla() {
  ponerMusica();
  if (partida.online) { escucharSalaOnline(partida.online.sala); avisoNoticiasOnline(); }
  if (partida.fin === 'tope') pantallaFinOnline();
  else if (partida.fin === 'quiebra') pantallaQuiebra();
  else if (partida.fin === 'victoria' || partida.fin === 'extincion') pantallaFinalEspacio(partida.fin === 'victoria');
  else if (partida.introSud) { delete partida.introSud; guardarPartida(); pantallaHito('¡Llegó Sudamérica! 🌎', [`${nombreDelTaller(partida)} ya es la marca del país.`, ...introSudamerica(partida)], 'Arrancar Sudamérica'); }
  else if (!partida.genero) pantallaGenero();
  else if (partida.pedirNombreSA) pantallaPaisArranque();
  else { window.scrollTo(0, 0); pantallaSemana(); }
}

// v0.44: mientras estás en el inicio, el navegador va bajando las imágenes del taller para que después aparezca de una
function precargarImagenes() {
  const g = cargar();
  const lugar = lugarDe(g);
  const maquinas = g ? Object.keys(g.maquinas || {}).filter((m) => g.maquinas[m]) : ['tazas'];
  const nombres = [lugar, 'iso-pc', 'iso-celular', 'iso-corcho', 'iso-puerta', 'iso-cajas', 'iso-empleado', 'iso-empleada', 'iso-vos-hombre', 'iso-vos-mujer', 'iso-cliente-hombre', 'iso-cliente-mujer',
    ...maquinas.map((m) => `iso-${m}`)];
  const bajar = () => nombres.forEach((n) => { const im = new Image(); im.decoding = 'async'; im.src = `assets/iso/${n}.webp`; });
  if ('requestIdleCallback' in window) requestIdleCallback(bajar, { timeout: 3000 }); else setTimeout(bajar, 1200);
}

// ---------- Arranque ----------
pantallaInicio();
iniciarNube();
// v0.44: el juego se puede instalar y abre más rápido la segunda vez (ver sw.js)
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
precargarImagenes();
avisoGirar();

// v0.47: en el celular parado, un aviso para girarlo (se juega más cómodo acostado). Se puede seguir así; aparece una vez por visita.
function avisoGirar() {
  try {
    if (sessionStorage.getItem('elTaller.girar')) return;
    const celular = window.matchMedia?.('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 700;
    if (!celular || !window.matchMedia('(orientation: portrait)').matches) return;
    const d = document.createElement('div');
    d.className = 'girar';
    d.innerHTML = '<div class="ico">📱</div><p>Girá el celular para jugar más cómodo</p><p class="suave" style="color:#dfe6ff">Así ves el taller y los menús a la vez.</p><button class="boton" type="button">Seguir así</button>';
    d.querySelector('button').onclick = () => { sessionStorage.setItem('elTaller.girar', '1'); d.remove(); };
    document.body.appendChild(d);
  } catch { /* sin aviso */ }
}
