// Datos del juego "El Taller" — valores tomados del documento de reglas (v0.8).
// Todo lo que se quiera balancear se cambia acá, sin tocar el motor.

export const HORAS_POR_SEMANA = 40;
// El cansancio empieza a subir desde acá (por hora de más) y baja si trabajás menos.
export const CANSANCIO = { umbral: 25, sube: 1.2, baja: 1.5 };
export const SEMANAS_POR_ANIO = 52;

// Meses con patrón 4-4-5 (52 semanas). Los pagos se hacen al cierre de cada mes.
export const MESES = [
  { nombre: 'Enero', semanas: 4, estacion: 'verano' },
  { nombre: 'Febrero', semanas: 4, estacion: 'verano' },
  { nombre: 'Marzo', semanas: 5, estacion: 'otoño' },
  { nombre: 'Abril', semanas: 4, estacion: 'otoño' },
  { nombre: 'Mayo', semanas: 4, estacion: 'otoño' },
  { nombre: 'Junio', semanas: 5, estacion: 'invierno' },
  { nombre: 'Julio', semanas: 4, estacion: 'invierno' },
  { nombre: 'Agosto', semanas: 4, estacion: 'invierno' },
  { nombre: 'Septiembre', semanas: 5, estacion: 'primavera' },
  { nombre: 'Octubre', semanas: 4, estacion: 'primavera' },
  { nombre: 'Noviembre', semanas: 4, estacion: 'primavera' },
  { nombre: 'Diciembre', semanas: 5, estacion: 'verano' },
];

export const MAQUINAS = {
  tazas: { nombre: 'Máquina de tazas', precio: 150000, luzExtra: 0 },
  gorras: { nombre: 'Máquina de gorras', precio: 200000, luzExtra: 5000 },
  plancha30: { nombre: 'Plancha 30x30', precio: 1000000, luzExtra: 10000 },
  plancha1m: { nombre: 'Plancha 1x1 m', precio: 10000000, luzExtra: 20000 },
  calandra: { nombre: 'Calandra', precio: 25000000, luzExtra: 40000 },
  // Estaciones del país (más caras que la calandra a propósito).
  costura: { nombre: 'Estación de costura', precio: 80000000, luzExtra: 30000, desdePais: true },
  bordado: { nombre: 'Estación de bordado', precio: 150000000, luzExtra: 40000, desdePais: true },
  // Misión final (v0.40): solo aparece con la noticia de los alienígenas. El precio real se fija ese día
  // (lo que ganás en unos meses); este es solo de referencia.
  interplanetaria: { nombre: 'Sublimadora interplanetaria', precio: 5000000000, luzExtra: 500000, desdeEspacio: true },
};

// sens = cuánto aprovecha el producto el multiplicador de reputación (1 alta, 0.7 media, 0.4 baja).
export const PRODUCTOS = {
  tazaCeramica: {
    nombre: 'Taza de cerámica', corto: 'Taza cerámica', singular: 'taza de cerámica', plural: 'tazas de cerámica', maquina: 'tazas',
    precio: 8000, costo: 4000, horas: 1, base: 5, sens: 1,
    temporada: { verano: 0.7, invierno: 1.5 },
  },
  tazaPlastico: {
    nombre: 'Taza de plástico', corto: 'Taza plástico', singular: 'taza de plástico', plural: 'tazas de plástico', maquina: 'tazas',
    precio: 5000, costo: 3000, horas: 0.5, base: 3, sens: 0.4,
    temporada: {},
  },
  gorra: {
    nombre: 'Gorra', corto: 'Gorra', singular: 'gorra', plural: 'gorras', maquina: 'gorras',
    precio: 10000, costo: 2000, horas: 1.6, base: 3, sens: 0.7,
    temporada: { verano: 1.6, invierno: 0.5 },
  },
  remera: {
    nombre: 'Remera', corto: 'Remera', singular: 'remera', plural: 'remeras', maquina: 'plancha30',
    precio: 15000, costo: 5000, horas: 1.6, base: 5, sens: 1,
    temporada: { verano: 1.5, invierno: 0.6 },
  },
  mangaLarga: {
    nombre: 'Manga larga', corto: 'Manga larga', singular: 'manga larga', plural: 'mangas largas', maquina: 'plancha30',
    precio: 20000, costo: 6000, horas: 2.25, base: 2, sens: 0.7,
    temporada: { otoño: 1.3, primavera: 1.3 },
  },
  buzo: {
    nombre: 'Buzo', corto: 'Buzo', singular: 'buzo', plural: 'buzos', maquina: 'plancha30',
    precio: 50000, costo: 10000, horas: 2, base: 1, sens: 1,
    temporada: { invierno: 2, verano: 0.3 },
  },
  // Full color (plancha 1x1 m): el doble de precio, el mismo costo, 30 min más y el 30% de la demanda.
  remeraFC: {
    nombre: 'Remera full color', corto: 'Remera FC', singular: 'remera full color', plural: 'remeras full color', maquina: 'plancha1m',
    precio: 30000, costo: 5000, horas: 2.1, base: 1.5, sens: 1,
    temporada: { verano: 1.5, invierno: 0.6 },
  },
  mangaLargaFC: {
    nombre: 'Manga larga full color', corto: 'Manga larga FC', singular: 'manga larga full color', plural: 'mangas largas full color', maquina: 'plancha1m',
    precio: 40000, costo: 6000, horas: 2.75, base: 0.6, sens: 0.7,
    temporada: { otoño: 1.3, primavera: 1.3 },
  },
  buzoFC: {
    nombre: 'Buzo full color', corto: 'Buzo FC', singular: 'buzo full color', plural: 'buzos full color', maquina: 'plancha1m',
    precio: 100000, costo: 10000, horas: 2.5, base: 0.3, sens: 1,
    temporada: { invierno: 2, verano: 0.3 },
  },
  // Combo de club (camiseta + short): solo por licitación. 1 h de calandra + 30 min de costura.
  combo: {
    nombre: 'Combo de club', corto: 'Combo', singular: 'combo', plural: 'combos', maquina: 'calandra',
    precio: 90000, costo: 30000, horas: 1.5, base: 0, sens: 0, soloPedido: true,
    temporada: {},
  },
  // ---------- País ----------
  // Camiseta para clubes de barrio (con la plancha, antes de tener la calandra): solo por pedido.
  camisetaBarrio: {
    nombre: 'Camiseta de club de barrio', corto: 'Camiseta barrio', singular: 'camiseta de club de barrio', plural: 'camisetas de club de barrio', maquina: 'plancha30',
    precio: 28000, costo: 6000, horas: 1.6, base: 0, sens: 0, soloPedido: true,
    temporada: {},
  },
  // Mantel full color para salones de eventos (plancha 1x1 m): solo por pedido.
  // Misión espacial: no se vende, se entrega a los alienígenas.
  traje: {
    nombre: 'Traje espacial', corto: 'Traje espacial', singular: 'traje espacial', plural: 'trajes espaciales', maquina: 'interplanetaria',
    precio: 0, costo: 60000, horas: 8, base: 0, sens: 0, soloPedido: true, especial: true,
    temporada: {},
  },
  mantel: {
    nombre: 'Mantel full color', corto: 'Mantel', singular: 'mantel full color', plural: 'manteles full color', maquina: 'plancha1m',
    precio: 40000, costo: 12000, horas: 2, base: 0, sens: 0, soloPedido: true,
    temporada: {},
  },
  // Bordados (estación de bordado): multiplican el precio del producto común.
  gorraBordada: {
    nombre: 'Gorra bordada', corto: 'Gorra bordada', singular: 'gorra bordada', plural: 'gorras bordadas', maquina: 'bordado',
    precio: 18000, costo: 3500, horas: 1.6, base: 1.2, sens: 0.7,
    temporada: { verano: 1.6, invierno: 0.5 },
  },
  remeraBordada: {
    nombre: 'Remera bordada', corto: 'Remera bordada', singular: 'remera bordada', plural: 'remeras bordadas', maquina: 'bordado',
    precio: 30000, costo: 7000, horas: 1.8, base: 1.5, sens: 1,
    temporada: { verano: 1.5, invierno: 0.6 },
  },
  chombaBordada: {
    nombre: 'Chomba bordada', corto: 'Chomba', singular: 'chomba bordada', plural: 'chombas bordadas', maquina: 'bordado',
    precio: 30000, costo: 8000, horas: 1.5, base: 0, sens: 0, soloPedido: true,
    temporada: {},
  },
  camisetaEscudo: {
    nombre: 'Camiseta con escudo bordado', corto: 'Camiseta escudo', singular: 'camiseta con escudo bordado', plural: 'camisetas con escudo bordado', maquina: 'bordado',
    precio: 36400, costo: 8000, horas: 1.8, base: 0, sens: 0, soloPedido: true,
    temporada: {},
  },
};

// Fechas especiales. Los turnos van de domingo a domingo: el pico es el turno que termina el día
// de la fecha (mes 0-11, semana del mes 1-based). Se anuncian 3 semanas antes y la demanda extra
// sube de forma exponencial: 1/8, 1/4, 1/2 y todo el efecto en el pico. Después vuelve a lo normal.
// "todo" afecta a todos los productos. El CyberMonday no tiene rampa: solo rinde en su semana
// y solo si te sumás bajando los precios.
export const FECHAS_ESPECIALES = [
  { mes: 1, semana: 2, nombre: 'San Valentín', efecto: { tazaCeramica: 2 } },
  { mes: 2, semana: 2, nombre: 'el Día de la Mujer', efecto: { tazaCeramica: 1.5 } },
  { mes: 2, semana: 4, nombre: 'el inicio de clases', efecto: { buzo: 2, buzoFC: 2 } },
  { mes: 3, semana: 2, nombre: 'Pascuas', efecto: { tazaCeramica: 1.5, tazaPlastico: 1.5 } },
  { mes: 4, semana: 4, nombre: 'el 25 de Mayo', efecto: { tazaCeramica: 1.5, tazaPlastico: 1.5, gorra: 1.5 } },
  { mes: 5, semana: 3, nombre: 'el Día del Padre', efecto: { tazaCeramica: 2, tazaPlastico: 2, gorra: 1.5 } },
  { mes: 6, semana: 3, nombre: 'el Día del Amigo', efecto: { tazaCeramica: 2, tazaPlastico: 2 } },
  { mes: 7, semana: 3, nombre: 'el Día del Niño', efecto: { tazaPlastico: 2 } },
  { mes: 8, semana: 3, nombre: 'el Día del Estudiante', efecto: { remera: 1.5, buzo: 1.5, remeraFC: 1.5, buzoFC: 1.5 } },
  { mes: 9, semana: 3, nombre: 'el Día de la Madre', efecto: { tazaCeramica: 2, tazaPlastico: 2 } },
  { mes: 10, semana: 1, nombre: 'el CyberMonday', efecto: { todo: 1.5 }, cyber: true },
  { mes: 11, semana: 4, nombre: 'Navidad', efecto: { tazaCeramica: 2, tazaPlastico: 2, remera: 2, remeraFC: 2 } },
];
export const CYBER = { descuento: 0.15 };
export const RAMPA_FECHA = { 3: 1 / 8, 2: 1 / 4, 1: 1 / 2, 0: 1 }; // semanas que faltan → parte del efecto

export const PRESTAMO = {
  monto: 200000,
  A: { total: 240000, interes: 40000, semanaVence: 52 },
  B: { cuota: 22000, cuotas: 12, mesPerdonado: 1 }, // mes 1 = febrero (0-based)
  // Préstamos siguientes (para la próxima máquina): mismos términos que el primero.
  interesA: 0.2, interesB: 0.32,
  tope: { min: 0.25, max: 0.75 }, // parte del precio de la próxima máquina, según la confianza
};

// Confianza del tío (0 a 100) = historial de pago (hasta 50) + reputación (hasta 50).
export const CONFIANZA = {
  historialInicial: 25,
  pagoATiempo: 10, // opción A pagada al vencer
  adelantoPorSemanas: 2, // +1 por cada 2 semanas de adelanto…
  maxPagoAnticipado: 25, // …hasta +25 en total
  cuotaATiempo: 1,
  atraso: -10,
  vencido: -25,
  porMeta: 25, // por cada meta ganada
  repDivisor: 4,
  repMala: 20, // con reputación debajo de esto, resta…
  restaRepMala: -10,
};

// Orden de las máquinas (las que todavía no están en el juego aparecen solo como aviso).
export const ORDEN_MAQUINAS = ['tazas', 'gorras', 'plancha30', 'plancha1m', 'calandra', 'costura', 'bordado'];
export const MAQUINAS_FUTURAS = {};

// Dónde trabajás: en tu casa entran 2 empleados; para más, alquilás un local.
// Alquileres (v0.27): mucho más caros que antes. Suben con la inflación cada 3 meses.
export const LOCALES = {
  casa: { nombre: 'Tu casa', alquiler: 0, luz: 0, cupo: 2 },
  chico: { nombre: 'Local chico', alquiler: 200000, luz: 15000, cupo: 5 },
  grande: { nombre: 'Local grande', alquiler: 600000, luz: 40000, cupo: 12, desdeProvincia: true },
  galpon: { nombre: 'Galpón', alquiler: 2500000, luz: 100000, cupo: 25, desdePais: true },
  planta: { nombre: 'Planta industrial pequeña', alquiler: 6000000, luz: 250000, cupo: 50, desdePais: true, localesMin: 8 },
  plantaGrande: { nombre: 'Planta industrial grande', alquiler: 14000000, luz: 600000, cupo: 100, desdeSudamerica: true },
};

// Inflación (v0.27): entre 30 y 40% por año, distinta cada mes (enero a diciembre, en %).
// Los costos (insumos, máquinas, luz, cursos...) suben todos los meses; los precios de venta, los sueldos
// y los alquileres se actualizan cada 3 meses (van atrasados: en los meses de mucha inflación perdés margen).
export const INFLACION = {
  perfil: [3.5, 2.5, 3, 4, 2, 1, 0.5, 0.5, 0.5, 2.5, 3.5, 4.5],
  ruido: 0.6, // ± puntos al azar cada mes
  minimoMes: 0.2,
  anualMin: 30,
  anualMax: 40,
  desdeSemana: 9, // arranca después del tutorial
  ajusteCadaMeses: 3,
};
// Sueldos por etapa: en la provincia se paga un 50% más que en la ciudad, y en el país 2,5 veces lo de la ciudad.
export const SUELDOS_ETAPA = { provincia: 1.5, pais: 2.5, sudamerica: 3.5 };

// Volantería: imprimís volantes y alguien los reparte por el barrio.
export const VOLANTES = { costo: 5000, horas: 6, extra: 0.15, extraSiguiente: 0.07 };

// Servicios especiales que piden algunos clientes.
export const SERVICIOS = {
  envio: { prob: 0.15, recargo: 0.1, rep: 0.5, horas: 1 }, // 1 h por envío, de un empleado si hay
  // +50% del tiempo de esas unidades: lo hace el diseñador de esa máquina (con sus horas) o, si no hay, vos.
  diseno: { prob: 0.1, recargo: 0.2, tiempoExtra: 0.5 },
};

export const GASTOS_FIJOS = { luz: 12000, internet: 10000, publicidad: 8000 };

export const VENTAS = {
  horasPorVentaRedes: 0.5, // horas de publicidad (publicar y responder) por cada producto que te piden
  feria: { horas: 8, costoMesa: 10000, min: 5, max: 8 },
  reputacionMercadoLibre: 50, // desde acá Mercado Libre suma demanda
  extraMercadoLibre: 0.25,
};

export const REPUTACION = {
  porVenta: 0.2, // ~5 ventas = 1 pedido bien entregado (+1)
  porPedidoNoEntregado: -0.5, // por unidad
  porPedidoRechazado: -0.1, // por unidad: avisar a tiempo que no llegás cuesta poco
  porPedidoMalHecho: -1.25,
  meta: 100,
};

export const PRIMO = {
  nombre: 'Lelo',
  comportamientos: [
    { id: 'tranquilo', prob: 0.5, saca: 0.05, texto: 'Lelo anda tranquilo esta semana.' },
    { id: 'ofertas', prob: 0.3, saca: 0.15 },
    { id: 'agresivo', prob: 0.2, saca: 0.25 },
  ],
  // Ofertas chicas (sin rumor previo). "pista" es lo que te cuenta el cliente cuando cancela.
  ofertas: [
    { texto: 'Lelo sacó un 2x1 en tazas. Algunos clientes se fueron con él.', pista: 'Lelo le hizo 2x1' },
    { texto: 'Lelo publicó "envío gratis en el barrio" y te sacó algunos pedidos.', pista: 'Lelo se la lleva gratis a la casa' },
    { texto: 'Lelo regaló un llavero con cada compra. Algunos clientes picaron.', pista: 'Lelo le regalaba un llavero' },
  ],
  // Diez jugadas agresivas: cada una tiene su rumor (una semana antes), su texto cuando pasa
  // y la pista que te da el cliente que cancela.
  jugadas: [
    { rumor: 'dicen que Lelo está imprimiendo volantes con precios de remate.', ataque: 'Lelo repartió volantes con precios de remate por todo el barrio.', pista: 'vio un volante de Lelo con precios de remate', volantes: true },
    { rumor: 'Lelo anda anunciando "un sorteo bomba" en Instagram.', ataque: 'Lelo hizo un sorteo en Instagram: "seguime y compartí". Medio barrio lo compartió.', pista: 'entró al sorteo de Lelo y ya que estaba le compró' },
    { rumor: 'te contaron que Lelo prepara un 2x1 relámpago.', ataque: 'Lelo lanzó un 2x1 relámpago de 48 horas.', pista: 'agarró el 2x1 relámpago de Lelo' },
    { rumor: 'Lelo consiguió que lo entrevisten en la radio del barrio.', ataque: 'Lelo salió en la radio del barrio contando "su emprendimiento".', pista: 'escuchó a Lelo en la radio' },
    { rumor: 'Lelo está hablando con unos influencers amigos.', ataque: 'Tres influencers amigos de Lelo lo recomendaron en sus historias.', pista: 'lo vio recomendado por una influencer' },
    { rumor: 'Lelo está armando combos con regalo incluido.', ataque: 'Lelo sacó combos "taza + llavero + bombón" a precio de taza sola.', pista: 'Lelo le daba taza, llavero y bombón al mismo precio' },
    { rumor: 'tu tía dice que Lelo anda hablando mal de tus tazas.', ataque: 'Lelo le dijo a tus clientes que tus tazas se despintan en el lavavajillas.', pista: 'le dijeron que tus tazas se despintan' },
    { rumor: 'Lelo anda prometiendo entregas en 24 horas.', ataque: 'Lelo promete "pedido hoy, taza mañana" y la gente le cree.', pista: 'Lelo se la entregaba al otro día' },
    { rumor: 'te parece que Lelo te está copiando los diseños...', ataque: 'Lelo copió tus diseños más vendidos y los ofrece más baratos.', pista: 'Lelo tenía "el mismo diseño, pero más barato"' },
    { rumor: 'Lelo averiguó cuánto sale una mesa en la feria.', ataque: 'Lelo puso un puesto en la feria justo al lado del tuyo, con precios más bajos.', pista: 'pasó por el puesto de Lelo en la feria' },
  ],
  // Lelo tranquilo igual te saca algún cliente suelto.
  pistasTranquilo: ['Lelo le hizo precio', 'es amigo de Lelo', 'Lelo se lo ofreció primero', 'la mamá de Lelo le insistió'],
  // Si la promo falla, el cliente igual se va.
  pistaPromoFallida: 'hiciste la promo, pero igual se fue a lo de Lelo',
  // Con muchas cancelaciones en un día, se agrupan.
  agruparDesde: 3,
  repMax: 70,
  // Rumor una semana antes: siempre aparece si Lelo prepara una jugada agresiva,
  // y a veces aparece aunque no la haga (falsa alarma). Así puede o no ejecutarse (~60%).
  rumor: { probFalsaAlarma: 0.15 },
};

// Defensa ante un rumor: promo de contraataque en redes.
// El costo es el descuento (escala solo con el tamaño del taller). Si Lelo ataca, conviene;
// si era falsa alarma, regalaste el descuento.
export const CLIENTES = [
  'Marta', 'Don Rubén', 'la profe de Lengua', 'el kiosco de la esquina', 'Sofi', 'la peluquería del barrio',
  'Nacho', 'la abuela Chela', 'un grupo de egresados', 'la veterinaria', 'Caro', 'el club del barrio',
  'Juanma', 'la panadería', 'Vicky', 'el gimnasio', 'Tobías', 'la escuelita de fútbol',
  'Lucho', 'la farmacia', 'Romi', 'el taller mecánico', 'Fede', 'la verdulería',
  'Agus', 'la academia de danza', 'Mica', 'el bar de la esquina', 'Pato', 'la librería',
];
// Pedidos por cliente (v0.28): cada cliente puede pedir varias cosas. Con muchos pedidos se juntan
// en 10 a 20 clientes por semana (la cantidad total de productos no cambia).
export const CLIENTES_SEMANA = { agruparDesde: 10, min: 10, max: 20 };

export const PROMO = { descuento: 0.15, extraDemanda: 0.2, horas: 2, falla: 0.1 }; // 1 de cada 10 promos falla

// Cursos cortos: 2 semanas, 5 horas por semana, $15.000. Suman puntos de actualización
// (cada uno hasta 40) que bajan 5 por mes.
export const CURSOS = {
  sublimacion: { nombre: 'Sublimación', efecto: 'menos errores en la prensa', costo: 15000, horasPorSemana: 5, semanas: 2, puntos: 10 },
  redes: { nombre: 'Redes', efecto: 'cada hora de publicidad atrae más pedidos', costo: 15000, horasPorSemana: 5, semanas: 2, puntos: 10 },
  ventas: { nombre: 'Ventas', efecto: 'vendés más en la feria', costo: 15000, horasPorSemana: 5, semanas: 2, puntos: 10 },
};
export const CURSO_MAX_PUNTOS = 40;
export const CURSO_BAJA_POR_MES = 5;

// Mazo de la feria: pares de eventos (uno malo y uno bueno de valor parecido), mezclados.
// Cuando se termina, se arma de nuevo. En cada feria sale una carta con esta probabilidad:
export const PROB_CARTA_FERIA = 0.5;
export const MAZO_FERIA = [
  [
    { tipo: 'mala', efecto: 'plata', monto: -5000, texto: 'Diste mal un vuelto y perdiste $5.000.' },
    { tipo: 'buena', efecto: 'plata', monto: 5000, texto: 'Un turista te dejó $5.000 de propina.' },
  ],
  [
    { tipo: 'mala', efecto: 'plata', monto: -10000, texto: 'El municipio pasó a cobrar un permiso extra: $10.000.' },
    { tipo: 'buena', efecto: 'plata', monto: 10000, texto: 'Se olvidaron de cobrarte la mesa: te ahorraste $10.000.' },
  ],
  [
    { tipo: 'mala', efecto: 'rotos', unidades: 2, texto: 'Se te cayó una caja del puesto: se rompieron {n}.' },
    { tipo: 'buena', efecto: 'extra', unidades: 2, texto: 'Otro feriante te pasó un cliente: te compró {n} más.' },
  ],
  [
    { tipo: 'mala', efecto: 'robo', unidades: 2, texto: 'Mientras atendías, te robaron {n} del puesto.' },
    { tipo: 'buena', efecto: 'sinRetirar', unidades: 2, texto: 'Te pagaron {n} y nunca vinieron a retirarlas: cobraste y siguen en tu stock.' },
  ],
  [
    { tipo: 'mala', efecto: 'lluvia', texto: 'Se largó a llover y la feria se levantó a la mitad: vendiste la mitad.' },
    { tipo: 'buena', efecto: 'todo', texto: 'Un comerciante pasó al final y te compró todo lo que te quedaba.' },
  ],
];

// Merma mensual del stock guardado ({u} = la unidad, por ejemplo "una taza de cerámica").
export const MERMA = [
  'Hubo una gotera donde guardás los productos y se arruinó {u}.',
  'Dejaste la producción arriba de la mesa, se cayó {u} y se rompió.',
  'Te olvidaste de un cumpleaños y saliste del paso regalando {u}.',
  'Tu hermanito agarró {u} para tomar la leche y no apareció más.',
  'El perro tiró la caja y se rompió {u}.',
  'Tu vieja le regaló {u} a la vecina sin avisarte.',
];

// Mazo de eventos: uno por trimestre, de 6 cartas (3 pares de tipos distintos: uno chico, uno mediano
// y uno grande), con al menos 2 cartas que te hacen elegir. Cada par suma cero.
// Los montos son una parte de tu ganancia mensual (promedio de los últimos 3 meses).
export const MAZO = {
  tamanos: { chica: 0.1, mediana: 0.2, grande: 0.35 },
  baseMinima: 80000,
  horas: { chica: 4, mediana: 8, grande: 16 },
  rep: { chica: 1, mediana: 2, grande: 4 },
  minDecisiones: 2,
  // tipo → tamaño → { mala, buena }. {u} = unidades. "decision" = la carta te hace elegir.
  cartas: {
    plata: {
      chica: {
        mala: { texto: 'El proveedor aumentó sin avisar y tuviste que pagar la diferencia.' },
        buena: { texto: 'Encontraste plata en una campera vieja. ¡Justo!' },
      },
      mediana: {
        mala: { texto: 'Te cayó una multa del municipio por el cartel en la vereda.' },
        buena: { texto: 'Te encargaron los souvenirs para un cumpleaños de 15.', decision: 'cumple15' },
      },
      grande: {
        mala: { texto: 'Se quemó la resistencia de la máquina.', decision: 'resistencia' },
        buena: { texto: 'Un cliente te pagó una deuda vieja que ya dabas por perdida.' },
      },
    },
    horas: {
      chica: {
        mala: { texto: 'Tuviste que ir al banco a hacer un trámite: la fila daba dos vueltas a la manzana.' },
        buena: { texto: 'Tu vieja te ordenó el taller: ahora encontrás todo al toque.' },
      },
      mediana: {
        mala: { texto: 'Se viene un corte de luz programado en todo el barrio.' },
        buena: { texto: 'Tu vieja se ofreció a darte una mano en el taller.' },
      },
      grande: {
        mala: { texto: 'Te agarró una gripe de esas que te tiran en la cama.', decision: 'gripe' },
        buena: { texto: 'Tu hermano viene de visita y se ofreció a ayudarte dos días.' },
      },
    },
    stock: {
      chica: {
        mala: { texto: 'Se te cayó una caja: se rompió {u}.' },
        buena: { texto: 'El proveedor te mandó de más y no lo quiere de vuelta: sumaste {u}.' },
      },
      mediana: {
        mala: { texto: 'Te llegó un lote de insumos fallados.', decision: 'lote' },
        buena: { texto: 'Un proveedor nuevo te regaló insumos para que lo pruebes: sumaste {u}.' },
      },
      grande: {
        mala: { texto: 'Hubo una gotera justo arriba de las cajas: se arruinó {u}.' },
        buena: { texto: 'Un taller que cerró te dejó lo que le quedaba: sumaste {u}.' },
      },
    },
    reputacion: {
      chica: {
        mala: { texto: 'Te dejaron una reseña mala: "llegó bien, pero no me gustó la caja".' },
        buena: { texto: 'Te dejaron una reseña de 5 estrellas, con foto y todo.' },
      },
      mediana: {
        mala: { texto: 'Un cliente se quejó de vos en las redes.', decision: 'quejoso' },
        buena: { texto: 'Un influencer local subió tu taza a sus historias.' },
      },
      grande: {
        mala: { texto: 'Una taza tuya desteñida se hizo viral: "lo que pedí vs. lo que me llegó".' },
        buena: { texto: 'Saliste en la radio del barrio: el locutor no paraba de hablar de tus tazas.' },
      },
    },
  },
  // Cartas que te hacen elegir (se resuelven el domingo siguiente).
  decisiones: {
    resistencia: {
      pregunta: '¿Cómo la arreglás?',
      opciones: {
        tecnico: { texto: 'Llamar al técnico', detalle: 'Pagás el arreglo completo y listo.' },
        vos: { texto: 'Arreglarla vos', detalle: 'Pagás el 40% en repuestos y te lleva 6 h esta semana. 1 de cada 3 veces no queda bien y hay que llamar al técnico igual.' },
      },
    },
    cumple15: {
      pregunta: 'Es para esta semana. ¿Lo agarrás?',
      opciones: {
        acepta: { texto: 'Aceptarlo', detalle: 'Cobrás el pedido, pero le metés 6 h extra y te cansás más.' },
        rechaza: { texto: 'Decir que no', detalle: 'No pasa nada.' },
      },
    },
    gripe: {
      pregunta: '¿Qué hacés?',
      opciones: {
        trabaja: { texto: 'Trabajar igual', detalle: 'No perdés horas, pero el cansancio se te va por las nubes.' },
        descansa: { texto: 'Hacer reposo', detalle: 'Perdés 16 h esta semana.' },
      },
    },
    lote: {
      pregunta: '¿Qué hacés con el lote?',
      opciones: {
        reclama: { texto: 'Reclamar al proveedor', detalle: 'Te lo cambian, pero el reclamo te lleva 4 h esta semana.' },
        usa: { texto: 'Usarlo igual', detalle: 'No perdés horas, pero 1 de cada 2 veces algún cliente lo nota (−2 de reputación).' },
      },
    },
    // Decisiones que vienen de Traicio
    tintura: {
      pregunta: '¿Qué hacés con las tazas guardadas?',
      opciones: {
        limpia: { texto: 'Pagar una limpieza', detalle: 'Cuesta plata, pero salvás la mayoría de las tazas.' },
        tira: { texto: 'Tirar las que huelen', detalle: 'No gastás nada, pero perdés la mitad de las tazas guardadas.' },
      },
    },
    propaganda: {
      pregunta: '¿Lo desmentís?',
      opciones: {
        desmiente: { texto: 'Desmentirlo', detalle: 'Te lleva 3 h esta semana y recuperás la mitad (−1 de reputación).' },
        ignora: { texto: 'Dejarlo pasar', detalle: '−2 de reputación.' },
      },
    },
    roboEmpleado: {
      pregunta: '¿Igualás la oferta?',
      opciones: {
        iguala: { texto: 'Igualar la oferta', detalle: 'Le subís el sueldo un 25% y se queda.' },
        deja: { texto: 'No igualar', detalle: 'Decide él: si le pagás menos que la media del mercado, es más probable que se vaya.' },
      },
    },
    // Eventos de marca del país
    diez: {
      pregunta: '¿Aprovechás la ola?',
      opciones: {
        aprovecha: { texto: 'Salir con todo', detalle: 'Campaña nacional (20% de tu ganancia mensual): +3 de reputación en todos los locales y crecen al triple durante 4 semanas.' },
        nada: { texto: 'Dejar que pase solo', detalle: '+1 de reputación en todos los locales.' },
      },
    },
    comedor: {
      pregunta: '¿Donás?',
      opciones: {
        dona: { texto: 'Donar productos', detalle: 'Donás stock por el 10% de tu ganancia mensual (si no alcanza, ponés plata): +2 en todos los locales y crecen al triple 3 semanas.' },
        no: { texto: 'Esta vez no', detalle: 'No pasa nada.' },
      },
    },
    maraton: {
      pregunta: '¿Sos sponsor?',
      opciones: {
        participa: { texto: 'Ser sponsor', detalle: 'Cuesta el 15% de tu ganancia mensual y 6 h tuyas: +2,5 en todos los locales y crecen al triple 4 semanas.' },
        no: { texto: 'No', detalle: 'No pasa nada.' },
      },
    },
    streamer: {
      pregunta: '¿Le pagás?',
      opciones: {
        paga: { texto: 'Pagarle', detalle: 'El 25% de tu ganancia mensual: +2 en todos los locales y crecen al triple 6 semanas.' },
        no: { texto: 'No', detalle: 'No pasa nada.' },
      },
    },
    tele: {
      pregunta: '¿Les abrís la puerta?',
      opciones: {
        nota: { texto: 'Hacer la nota', detalle: 'Te lleva 6 h y el 5% de tu ganancia mensual en ordenar todo: +2 en todos los locales y crecen al triple 3 semanas.' },
        no: { texto: 'No', detalle: 'No pasa nada.' },
      },
    },
    // Sudamérica: Niko o Ardidos firman exclusividad con los comercios de un país
    exclusiva: {
      pregunta: '¿Hacés una contraoferta?',
      opciones: {
        contraoferta: { texto: 'Contraofertar', detalle: 'Les pagás más que ellos a los comercios (20% de tu ganancia mensual) y la filial sigue igual.' },
        deja: { texto: 'Dejarlo pasar', detalle: 'Durante 4 semanas esa filial vende un 40% menos (y crece más despacio).' },
      },
    },
    // Mundo: eventos de las sucursales
    feriaInt: {
      pregunta: '¿Ponés el stand?',
      opciones: {
        paga: { texto: 'Poner el stand', detalle: 'Cuesta lo que dice arriba: +5 de reputación en esa sucursal.' },
        no: { texto: 'No', detalle: 'No pasa nada.' },
      },
    },
    puerto: {
      pregunta: '¿Qué hacés?',
      opciones: {
        paga: { texto: 'Mandar por avión', detalle: 'Cuesta lo que dice arriba y la sucursal no se entera.' },
        no: { texto: 'Esperar', detalle: 'La sucursal vende la mitad durante 2 semanas.' },
      },
    },
    influencer: {
      pregunta: '¿Le pagás?',
      opciones: {
        paga: { texto: 'Pagarle', detalle: '+4 de reputación en esa sucursal.' },
        no: { texto: 'No', detalle: 'Igual se le ve tu marca: +1.' },
      },
    },
    copias: {
      pregunta: '¿Qué hacés con las copias?',
      opciones: {
        paga: { texto: 'Mandar abogados', detalle: 'Se terminan las copias.' },
        no: { texto: 'Ignorarlas', detalle: '−6 de reputación en esa sucursal.' },
      },
    },
    aduana: {
      pregunta: '¿Te adaptás?',
      opciones: {
        paga: { texto: 'Adaptarte', detalle: 'Pagás los trámites y seguís igual.' },
        no: { texto: 'Aguantar', detalle: 'La sucursal produce un 30% menos durante 4 semanas.' },
      },
    },
    torneo: {
      pregunta: '¿Hacés las camisetas oficiales?',
      opciones: {
        paga: { texto: 'Hacerlas', detalle: '+6 de reputación y la sucursal vende un 50% más durante 2 semanas.' },
        no: { texto: 'No', detalle: 'No pasa nada.' },
      },
    },
    quejoso: {
      pregunta: '¿Le contestás?',
      opciones: {
        contesta: { texto: 'Contestarle bien', detalle: 'Te lleva 2 h esta semana y recuperás la mitad (−1 de reputación).' },
        ignora: { texto: 'Ignorarlo', detalle: '−2 de reputación.' },
      },
    },
  },
};

// ---------- Equipo ----------
// Puestos de la etapa ciudad. Cada empleado trabaja 20 h por semana en su tarea.
export const PUESTOS = {
  operario: {
    nombre: 'Operario', tarea: 'producción', horas: 20,
    variantes: {
      aprendiz: { nombre: 'Aprendiz', sueldo: 25000, exp: 10, errores: 1.5, aprende: 2 },
      operario: { nombre: 'Operario', sueldo: 40000, exp: 30, errores: 1, aprende: 1 },
      tecnico: { nombre: 'Técnico', sueldo: 70000, exp: 60, errores: 0.7, aprende: 1 },
    },
    rasgos: ['prolijo', 'rapido', 'creativo', 'distraido', 'faltador', 'quejoso'],
  },
  vendedor: {
    nombre: 'Vendedor', tarea: 'redes y feria', horas: 15,
    variantes: {
      junior: { nombre: 'Junior', sueldo: 30000, exp: 10, fuerte: 0.2, descuidado: 0.1 },
      senior: { nombre: 'Senior', sueldo: 50000, exp: 30, fuerte: 0.35, descuidado: 0.1 },
      estrella: { nombre: 'Estrella', sueldo: 60000, exp: 60, fuerte: 0.5, descuidado: 0.15, comision: 0.05 },
    },
    rasgos: ['rapido', 'creativo', 'faltador', 'quejoso'],
  },
  // Diseñadores (desde la provincia): no producen, bajan los errores de las máquinas que manejan y hacen
  // los diseños personalizados de sus productos (con más pedidos personalizados: probDiseno).
  disenador: {
    nombre: 'Diseñador', tarea: 'diseño', horas: 0, horasDiseno: 20, desdeProvincia: true,
    variantes: {
      basico: { nombre: 'Básico', sueldo: 35000, exp: 20, maquinas: ['tazas', 'gorras'], errores: 0.8, probDiseno: 0.2 },
      textil: { nombre: 'Textil', sueldo: 60000, exp: 30, maquinas: ['plancha30', 'plancha1m'], errores: 0.6, probDiseno: 0.25 },
      deportivo: { nombre: 'Deportivo', sueldo: 120000, exp: 40, maquinas: ['calandra'], errores: 0.4, probDiseno: 0.3 },
    },
    rasgos: ['prolijo', 'creativo', 'distraido', 'faltador', 'quejoso'],
  },
  // País: trabajan solo en su estación (mismos sueldos y variantes que los operarios).
  costurero: {
    nombre: 'Costurero', tarea: 'corte y costura de los combos', horas: 20, desdePais: true, estacion: 'costura',
    variantes: {
      aprendiz: { nombre: 'Aprendiz', sueldo: 25000, exp: 10, errores: 1.5, aprende: 2 },
      operario: { nombre: 'Operario', sueldo: 40000, exp: 30, errores: 1, aprende: 1 },
      tecnico: { nombre: 'Técnico', sueldo: 70000, exp: 60, errores: 0.7, aprende: 1 },
    },
    rasgos: ['prolijo', 'rapido', 'distraido', 'faltador', 'quejoso'],
  },
  bordador: {
    nombre: 'Bordador', tarea: 'bordado', horas: 20, desdePais: true, estacion: 'bordado',
    variantes: {
      aprendiz: { nombre: 'Aprendiz', sueldo: 25000, exp: 10, errores: 1.5, aprende: 2 },
      operario: { nombre: 'Operario', sueldo: 40000, exp: 30, errores: 1, aprende: 1 },
      tecnico: { nombre: 'Técnico', sueldo: 70000, exp: 60, errores: 0.7, aprende: 1 },
    },
    rasgos: ['prolijo', 'rapido', 'creativo', 'distraido', 'faltador', 'quejoso'],
  },
  // Recursos Humanos: cobra 8 veces un operario, ocupa lugar, no produce. Cada uno atiende a 15 empleados:
  // les baja a la mitad los rasgos malos y te muestra el rasgo de los candidatos antes de contratarlos.
  rrhh: {
    nombre: 'Recursos Humanos', tarea: 'cuidar al equipo', horas: 0, desdePais: true,
    variantes: {
      rrhh: { nombre: 'Recursos Humanos', sueldo: 320000, exp: 50 },
    },
    rasgos: ['prolijo', 'faltador', 'quejoso'],
  },
};
// Recursos Humanos: a cuántos empleados atiende cada uno y cuánto les baja los rasgos malos.
export const RRHH = { cubre: 15, distraido: 1.25, probFalta: 0.05, mesesQuejoso: 12 };
// Sin diseñador textil, los productos de plancha tienen más errores.
export const SIN_TEXTIL_ERRORES = 1.5;

export const RASGOS = {
  prolijo: { nombre: 'Prolijo', efecto: 'se equivoca la mitad', bueno: true },
  rapido: { nombre: 'Rápido', efecto: 'rinde un 20% más en las mismas horas', bueno: true },
  creativo: { nombre: 'Creativo', efecto: 'suma reputación con lo que hace, pero es un 10% más lento', bueno: true },
  distraido: { nombre: 'Distraído', efecto: 'se equivoca un 50% más', bueno: false },
  faltador: { nombre: 'Faltador', efecto: 'falta más o menos una semana de cada diez', bueno: false },
  quejoso: { nombre: 'Quejoso', efecto: 'pide aumento cada seis meses; si no se lo das, rinde menos', bueno: false },
};

export const NOMBRES_EMPLEADOS = [
  'Brian', 'Yésica', 'Maxi', 'Romina', 'Kevin', 'Daiana', 'Lautaro', 'Micaela', 'Gonzalo', 'Ailén',
  'Matías', 'Abril', 'Ezequiel', 'Luz', 'Franco', 'Milagros', 'Thiago', 'Belén', 'Rodrigo', 'Celeste',
];
// Nombres de mujer (empleadas y encargadas): definen cómo se dibujan y cómo se escriben sus rasgos.
export const NOMBRES_FEMENINOS = ['Yésica', 'Romina', 'Daiana', 'Micaela', 'Ailén', 'Abril', 'Luz', 'Milagros', 'Belén', 'Celeste',
  'Graciela', 'Mirta', 'Norma', 'Susana', 'Estela', 'Liliana', 'Silvia', 'Marta',
  'Valentina', 'Fernanda', 'Lucía', 'Daniela', 'Camila', 'Paola', 'Gabriela', 'Rosa'];

export const EQUIPO = {
  bolsa: { horas: 3, candidatos: 3, recargo: 0.2 }, // ves todo, pero cobran un 20% más que la media
  chuchu: { descuento: 0.2, semanasAfuera: 4 }, // cobran un 20% menos, no se ven los rasgos, nunca renuncian
  anuncio: { costo: 5000, paso: 5000 }, // fijás el sueldo; el candidato llega el domingo siguiente
  mercado: { subeMin: 0.05, subeMax: 0.1 }, // la media del mercado se recalcula cada mes
  despido: 0.5, // indemnización: medio sueldo
  bajaExpPorMes: 4, // si no se capacitan (Lelo, la mitad)
  aumentoQuejoso: 0.15, desganoQuejoso: 0.8, mesesQuejoso: 6,
  probFalta: 0.1,
  repCreativo: 0.1, // por unidad o pedido que hace
};

export const CAPACITACION = {
  curso: { costoPorEmpleado: 10000, horas: 5, puntos: 15 },
  vos: { horas: 4, buffet: 3000, puntos: 5, partePorTipos: 0.65 },
};

export const LELO_EMPLEADO = { sueldo: 40000, exp: 60, horas: 40 };

// Al ganar la ciudad, Lelo cierra y se va un mes de viaje a Santa Clara del Mar.
export const LELO_VIAJE = {
  semanas: 4,
  probFoto: 0.5,
  fotos: [
    'Lelo subió una foto con un choclo en la playa de Santa Clara del Mar.',
    'Lelo subió una historia: "Primer día sin pensar en tazas 🌊".',
    'Lelo se insoló durmiendo en la playa. Subió una foto rojo como un camarón.',
    'Lelo te mandó una foto con un lobo marino. El lobo marino parece más contento.',
    'Lelo subió un video comiendo churros en la costanera. Ya no le queda casi plata.',
    'Lelo le escribió al grupo de la familia: "Acá todo bien, ¿y por allá qué onda el negocio?".',
  ],
};

// Cuando Lelo vuelve del viaje, la abuela te pide que le des trabajo: cada 4 semanas, hasta 4 veces.
// Aceptar suma reputación, experiencia y confianza del tío; cada rechazo resta el doble que el anterior.
export const ABUELA = {
  cadaSemanas: 4,
  veces: 4,
  bonus: 7.5,
  castigos: [2.5, 5, 10, 20],
};

// ---------- Provincia ----------
export const PROVINCIA = {
  factorRepVenta: 0.05, // cada venta suma la mitad que en la ciudad
  mercadoInicial: 3.375, // arranca donde terminó la ciudad y llega al doble con 100
  repAlPerder: 75, // si Traicio te gana, volvés a la ciudad con esta reputación
  repLeloAlVolver: 50,
  repTraicioRevancha: 30, // si volvés a la provincia después de perderla
  repTraicioInicial: 6, // Traicio ya es el mejor de otra ciudad: arranca con ventaja
};

export const LELO_GERENTE = { sueldo: 150000, errores: 0.8, umbralCansancio: 28 };

// Rival de la provincia.
export const TRAICIO = {
  nombre: 'Traicio Nero', empresa: 'Talleres Judas',
  ventanaRitmo: 12, // semanas para medir tu ritmo
  factorMin: 0.92, factorMax: 0.95, // crece un 5-8% más lento que vos
  ritmoMinimo: 1.4, // si te estancás, él sigue a este ritmo por semana
  ruido: 0.15,
  alerta: 85,
  sabotajeCada: { min: 2, max: 4 },
  probConRumor: 0.5,
  roboEmpleado: { cadaSemanas: 8, prob: 0.2, aumento: 0.25, seVaDebajo: 0.5, seVaMedia: 0.25, seVaArriba: 0.1 },
  sabotajes: {
    resenas: { tamano: 'chica', rumor: 'dicen que Traicio Nero está juntando amigos para dejarte reseñas.', texto: 'Aparecieron reseñas falsas de tu taller: "horrible", "me llegó tarde", "el dueño es feo".' },
    hablaMal: { tamano: 'chica', rumor: 'Traicio anda por los negocios hablando de vos.', texto: 'Traicio anda diciendo que tus productos son malos: por un par de semanas te van a pedir menos.' },
    soborno: { tamano: 'chica', rumor: 'viste a Traicio tomando un café con tu proveedor.', texto: 'Traicio sobornó a tu proveedor: los insumos llegan tarde y perdés horas de producción la semana que viene.' },
    tintura: { tamano: 'mediana', rumor: 'alguien vio a un empleado de Talleres Judas comprando tintura industrial.', texto: 'Amaneciste con tintura podrida derramada en la puerta: las tazas guardadas quedaron con un olor asqueroso.' },
    propaganda: { tamano: 'mediana', rumor: 'Traicio está armando cuentas truchas en las redes.', texto: 'Aparecieron avisos falsos a tu nombre burlándose de la gente.' },
    entregaTrucha: { tamano: 'mediana', rumor: 'dicen que en Talleres Judas están imprimiendo etiquetas con tu nombre.', texto: 'Traicio entregó productos truchos haciéndose pasar por vos. Los clientes están furiosos.' },
    roboCliente: { tamano: 'grande', rumor: 'Traicio anda visitando a tus clientes grandes.', texto: 'Traicio te robó un cliente grande a último momento.' },
  },
};

export const DEFENSAS = {
  proteccion: { nombre: 'Protección', detalle: 'Cámaras y contratos firmados con proveedores. Los sabotajes sin aviso salen la mitad de las veces y hacen la mitad del daño.', costo: 15000 },
  seguro: { nombre: 'Seguro', detalle: 'Te paga la mitad de lo que perdés en plata y stock por sabotajes.', costo: 15000 },
};
export const SEGURIDAD = { sueldo: 30000, frena: 1 / 3, probSoborno: 0.3 };

// Clientes empresa de la provincia: pedidos con plazo, que se cobran a 30 días.
export const EMPRESAS = {
  catering: {
    nombres: ['Catering Doña Rosa', 'Eventos El Quincho', 'Catering Las Delicias'],
    cada: { min: 5, max: 7 }, plazo: 2, cobroSemanas: 4, descuento: 0,
    items: [{ producto: 'remera', min: 20, max: 30 }],
  },
  colectivos: {
    nombres: ['Colectivos La Golondrina', 'Micros El Rayo', 'Transporte Serrano'],
    cada: { min: 12, max: 14 }, plazo: 3, cobroSemanas: 4, cobroLargo: 8, probCobroLargo: 0.25, descuento: 0.1,
    items: [{ producto: 'remera', min: 20, max: 30 }, { producto: 'buzo', min: 8, max: 12 }, { producto: 'tazaCeramica', min: 12, max: 18 }],
  },
  repEntrega: 3, // pedido grande
  repNoEntrega: -10,
  entregasParaFijo: 3,
  probTraicioSeLoLleva: 0.3, // si no es cliente fijo
};

export const TERCERIZAR = { min: 0.9, max: 0.95, falla: 0.15, repFalla: -0.02 }; // lo que pagás del precio; 15% de los pedidos salen mal
// v0.41: tres tercerizadoras. "ajuste" se suma a lo que pagás del precio (factorTerc, 0,90-0,95 sorteado por pedido).
// Se elige una y vale para todo lo que tercerizás (redes, locales y empresas). Elegir cuesta nada; cambiar, tampoco.
export const TERCERIZADORAS = {
  chicho: { nombre: 'Estampados Don Chicho', emoji: '🛵', ajuste: -0.05, falla: 0.2, repFalla: -0.04, frase: 'Barato y te deja más plata, pero "a veces la tinta sale como quiere": falla seguido y los clientes se quejan más.' },
  rulo: { nombre: 'Sublimados El Rulo', emoji: '🏭', ajuste: 0, falla: 0.15, repFalla: -0.02, frase: 'La de siempre: término medio en precio y en fallas.' },
  ricotta: { nombre: 'Ricotta Premium', emoji: '🎩', ajuste: 0.06, falla: 0.05, repFalla: -0.01, frase: 'Cara y prolija: casi nunca falla, pero casi no te deja nada. Sirve para cuidar la reputación.' },
};
export const TERCERIZADORA_INICIAL = 'rulo';

export const LICITACION = {
  cada: { min: 7, max: 9 },
  combos: 60, precioRef: 90000, costo: 30000, plazo: 4, sena: 0.5, multa: 3,
  pesos: { precio: 0.4, rep: 0.4, calidad: 0.2 },
  rivales: { min: 1, max: 2, repMin: 40, repMax: 80, ofertaMin: 0.9, ofertaMax: 1.3 },
  repGanada: 3, repIncompleta: -10,
  talleres: ['Estampados Don Pepe', 'Sublimados La Tablada', 'Camisetas El Potrero', 'Textil Los Hornos'],
  clubes: ['Club Atlético Villa Pancha', 'Sportivo Las Toscas', 'Deportivo El Cardo', 'Atlético Barrio Norte', 'Unión de Cañada Seca'],
};

// La Voz de Adentro: una nota por mes sobre Talleres Judas, mezclada con chismes inútiles.
export const VOZ_DE_ADENTRO = [
  'Chuchu fue visto persiguiendo un tren de carga en bicicleta.',
  'Lelo se casó... aunque después la familia se dio cuenta de que ya estaba casado.',
  'Un vecino asegura que su perro ladra el himno. Nadie lo pudo comprobar.',
  'Inauguraron un semáforo en la ruta. Los vecinos llevaron facturas.',
  'Récord provincial: un hombre comió 40 empanadas en una hora y pidió el postre.',
  'Se perdió una vaca en el centro. La encontraron haciendo fila en el banco.',
  'El intendente prometió arreglar el bache de la esquina. Es la promesa número 14.',
  'Chuchu armó una maqueta de trenes de 12 metros. Su suegra se mudó.',
];

// =====================================================================
// ---------- País ----------
// =====================================================================

// Provincias (y la Ciudad de Buenos Aires) con su población del Censo 2022, en miles.
// El mercado de cada local se reparte según la población. El juego nunca muestra estos números:
// solo da pistas ("mucha gente", "alquiler caro").
// Recorrido de la semana en el país: de lunes a sábado sale un vehículo por región (el domingo, descanso).
// Lo que se manda a los locales de una región llega ese día, y ese mismo día vuelven sus sobres de pedidos.
export const REGIONES = [
  { dia: 1, nombre: 'NOA', ruta: 'el NOA', provs: ['jujuy', 'salta', 'tucuman', 'catamarca', 'santiago', 'laRioja'] },
  { dia: 2, nombre: 'NEA', ruta: 'el NEA', provs: ['misiones', 'corrientes', 'chaco', 'formosa'] },
  { dia: 3, nombre: 'Cuyo', ruta: 'Cuyo', provs: ['mendoza', 'sanJuan', 'sanLuis'] },
  { dia: 4, nombre: 'Centro', ruta: 'el Centro', provs: ['cordoba', 'santaFe', 'entreRios'] },
  { dia: 5, nombre: 'Buenos Aires', ruta: 'Buenos Aires', provs: ['buenosAires', 'caba', 'laPampa'] },
  { dia: 6, nombre: 'Patagonia', ruta: 'la Patagonia', provs: ['neuquen', 'rioNegro', 'chubut', 'santaCruz', 'tierraDelFuego'] },
];
export const diaRegion = (prov) => REGIONES.find((r) => r.provs.includes(prov))?.dia ?? null;

export const PROVINCIAS_AR = {
  buenosAires: { nombre: 'Buenos Aires', pob: 17523 },
  caba: { nombre: 'Ciudad de Buenos Aires', pob: 3121 },
  catamarca: { nombre: 'Catamarca', pob: 429 },
  chaco: { nombre: 'Chaco', pob: 1129 },
  chubut: { nombre: 'Chubut', pob: 603 },
  cordoba: { nombre: 'Córdoba', pob: 3702 },
  corrientes: { nombre: 'Corrientes', pob: 1212 },
  entreRios: { nombre: 'Entre Ríos', pob: 1426 },
  formosa: { nombre: 'Formosa', pob: 607 },
  jujuy: { nombre: 'Jujuy', pob: 811 },
  laPampa: { nombre: 'La Pampa', pob: 361 },
  laRioja: { nombre: 'La Rioja', pob: 384 },
  mendoza: { nombre: 'Mendoza', pob: 2043 },
  misiones: { nombre: 'Misiones', pob: 1280 },
  neuquen: { nombre: 'Neuquén', pob: 710 },
  rioNegro: { nombre: 'Río Negro', pob: 762 },
  salta: { nombre: 'Salta', pob: 1441 },
  sanJuan: { nombre: 'San Juan', pob: 822 },
  sanLuis: { nombre: 'San Luis', pob: 540 },
  santaCruz: { nombre: 'Santa Cruz', pob: 337 },
  santaFe: { nombre: 'Santa Fe', pob: 3557 },
  santiago: { nombre: 'Santiago del Estero', pob: 1060 },
  tierraDelFuego: { nombre: 'Tierra del Fuego', pob: 185 },
  tucuman: { nombre: 'Tucumán', pob: 1731 },
};

export const PAIS = {
  mercadoProvincia: 6.75, // un "mercado de provincia": lo que pide la provincia con 100 de reputación
  mercadoBase: 1.5, // el país arranca con 1,5 mercados de provincia (en tu local de origen)
  mercadoLocales: 3, // los 24 locales juntos suman 3 mercados más, repartidos por población
  repMinima: 0.75, // con 0 de reputación un local vende el 75% de lo que podría; con 100, todo
  armado: 2, // abrir un local: el alquiler del mes más 2 alquileres de armado y lanzamiento
  alquiler: { parte: 0.4, minimo: 40000, repReferencia: 75 }, // parte de lo que factura un local por mes (deja un 10-20% de margen)
  // Reputación: cada local crece por lo que vende (relativo a su mercado), y la reputación del país es el promedio.
  repSemanal: 0.16, // lo que gana por semana un local que entrega todo lo que le piden
  redPorLocal: 0.03, // cada local abierto hace crecer un 3% más rápido a todos (más locales, más facilidades)
  marca: { horasCompletas: 20, extra: 0.25 }, // publicidad de marca desde el taller: hasta +25% de crecimiento
  noEntregado: -2, // por unidad, en "unidades de reputación" del local
  rechazado: -0.5,
  factorGeneral: 0.05, // cartas, empresas y licitaciones mueven la reputación de todos los locales, pero mucho menos
  ganar: 99.5, // promedio para ser el mejor del país
  repAlPerder: 25, // si Topa te gana, volvés a la provincia con esto
  repTraicioVuelve: 30,
  ventaLocal: 0.5, // al perder vendés cada local por la mitad de lo que pagaste de armado
  topeEspeciales: 3, // pedidos de clubes de barrio y empresas por semana, en todo el país
  entregaSemanas: 2, // 1 para producir y 1 de traslado
};

// Encargados de los locales: indispensables. Sueldo de un empleado estándar (sigue la media del mercado).
export const ENCARGADO = {
  variantes: {
    aprendiz: { nombre: 'Aprendiz', sueldo: 25000, rinde: 0.85, pierde: 0, pros: 0, contras: 2 },
    junior: { nombre: 'Junior', sueldo: 40000, rinde: 1.1, pierde: 0.05, pros: 1, contras: 1 },
    senior: { nombre: 'Senior', sueldo: 70000, rinde: 1.15, pierde: 0, pros: 2, contras: 0 },
  },
  rasgos: {
    vendedorNato: { nombre: 'Vendedor nato', bueno: true, efecto: 'el local vende un 10% más' },
    ahorrativo: { nombre: 'Ahorrativo', bueno: true, efecto: 'el alquiler del local sale un 15% menos' },
    conocido: { nombre: 'Conocido en el pueblo', bueno: true, efecto: 'el local gana reputación un 30% más rápido' },
    puntual: { nombre: 'Puntual con las empresas', bueno: true, efecto: 'las empresas de la zona te piden más seguido' },
    proveedores: { nombre: 'Amigo de los proveedores', bueno: true, efecto: 'lo que vende ese local te cuesta un 10% menos de insumo' },
    // v0.41
    ordenado: { nombre: 'Obsesivo con las cajas', bueno: true, efecto: 'cuenta cada caja que llega: los envíos a ese local tienen la mitad de problemas en el camino' },
    tiktoker: { nombre: 'Tiktoker del barrio', bueno: true, efecto: 'baila con los productos en TikTok: el local vende un 5% más y gana reputación un 10% más rápido' },
    diplomatico: { nombre: 'Diplomático', bueno: true, efecto: 'le contesta a todo el mundo con buena onda: los ataques de las marcas a ese local hacen la mitad de daño' },
    siestas: { nombre: 'Se toma siestas largas', bueno: false, efecto: 'el local vende un 10% menos' },
    manosLargas: { nombre: 'Manos largas', bueno: false, efecto: 'se queda con un 5% de lo que cobra el local' },
    peleador: { nombre: 'Peleador', bueno: false, efecto: 'se pelea con los clientes: el local pierde 1 de reputación por mes' },
    futbol: { nombre: 'Fanático del fútbol', bueno: false, efecto: 'cierra los días de partido: el local vende un 8% menos' },
    buchon: { nombre: 'Le cuenta todo a la competencia', bueno: false, efecto: 'las marcas atacan ese local tres veces más seguido' },
    // v0.41
    chanta: { nombre: 'Chanta', bueno: false, efecto: 'promete cosas que no existen: vende un 5% más, pero el local gana reputación un 15% más lento' },
    pierdeCajas: { nombre: 'Pierde las cajas', bueno: false, efecto: 'nunca sabe dónde dejó nada: los envíos a ese local tienen un 50% más de problemas en el camino' },
    dramatico: { nombre: 'Dramático', bueno: false, efecto: 'contesta cada crítica con un video llorando: los ataques de las marcas a ese local hacen el doble de daño' },
  },
  nombres: ['Ramón', 'Graciela', 'Osvaldo', 'Mirta', 'Cacho', 'Norma', 'Hugo', 'Susana', 'Rubén', 'Estela', 'Beto', 'Liliana', 'Toto', 'Silvia', 'Pocho', 'Marta'],
};

// Traslado de la mercadería del taller a los locales (el local de tu ciudad no necesita traslado).
// "parte" es lo que cuesta, como parte del valor de lo que mandás. "falla": cuántas veces pasa algo.
// Cuando pasa algo, el 90% de las veces se pierde una parte (20-50%) y el 10%, todo.
export const TRANSPORTE = {
  avion: { nombre: 'Avión', parte: 0.12, falla: 0.01, total: 0, detalle: 'Caro, pero llega casi siempre. Nunca se pierde todo.' },
  flete: { nombre: 'Flete por aplicación', parte: 0.05, falla: 0.1, total: 0.1, detalle: 'Costo medio. Llega 9 de cada 10 veces.' },
  amigo: { nombre: 'Un amigo con auto', parte: 0.02, falla: 0.15, total: 0.1, detalle: 'Barato. Pero es tu amigo, no un profesional.' },
  parcial: { min: 0.2, max: 0.5 },
  textosParcial: [
    'En el camino a {local} se rompieron cajas: se perdió {u}.',
    'El envío a {local} llegó mojado y sucio: se arruinó {u}.',
    'Para dejar pasar el envío a {local} hubo que "colaborar" en un control: se quedaron con {u}.',
    'Abrieron el envío a {local} en una parada: faltó {u}.',
    'El chofer "se olvidó" una caja del envío a {local}: perdiste {u}.',
  ],
  textosTotal: [
    'Robaron el envío completo a {local} en la ruta: no llegó nada.',
    'El envío a {local} desapareció entero. El transporte dice que "nunca lo recibió".',
    'Se robaron el camión con todo lo que iba a {local}.',
  ],
};

// Lelo, gerente comercial: lo asignás a un local (lo podés cambiar una vez por mes).
export const LELO_COMERCIAL = { sueldo: 150000, clientes: 0.4, rep: 3, cambioCada: 4 };

// Marcas del país. Topa es la líder: su barra sube despacio; llega a 99, se queda ahí 2 meses
// (InfoArg avisa) y, si no ganaste antes, llega a 100 y te gana el país (a los 2 años y medio).
// Las otras cuatro atacan tus locales: cada ataque le baja un 10% de reputación a un local.
export const TOPA = { nombre: 'Topa', llega99: 121, llega100: 130, ruido: 0.6 };
export const MARCAS = {
  gambeta: {
    nombre: 'Gambeta Sport', demora: { min: 1, max: 1 },
    anuncio: 'Gambeta Sport contrató influencers para "dar vuelta el mercado".',
    ataque: 'Los influencers de Gambeta Sport se burlaron de tu local de {local}.',
  },
  penalazo: {
    nombre: 'Penalazo', demora: { min: 2, max: 3 },
    anuncio: 'Penalazo promete "sacar a los improvisados del fútbol".',
    ataque: 'Penalazo le dijo a todos los clubes de {local} que tus camisetas se deshilachan.',
  },
  remeraFeliz: {
    nombre: 'La Remera Feliz', demora: { min: 1, max: 3 },
    anuncio: 'La Remera Feliz anuncia una liquidación "como nunca se vio".',
    ataque: 'La Remera Feliz puso una liquidación justo enfrente de tu local de {local}: la gente compara y habla mal de tus precios.',
  },
  estampados: {
    nombre: 'Estampados del Plata', demora: { min: 1, max: 3 },
    anuncio: 'Estampados del Plata sale "a buscar a las empresas del interior".',
    ataque: 'Estampados del Plata visitó a todos los comercios de {local} hablando pestes de tu marca.',
  },
};
export const ATAQUES_PAIS = { cada: { min: 2, max: 4 }, dano: 0.1, conDefensa: 0.5, pesoBuchon: 3 };
// Una defensa por marca (pago mensual, según tu ganancia). Cada una baja a la mitad el daño de su marca.
export const DEFENSAS_PAIS = {
  gambeta: { nombre: 'Community manager', detalle: 'Responde en las redes antes de que crezca la bola.', parte: 0.03, minimo: 60000 },
  penalazo: { nombre: 'Abogado de marca', detalle: 'Manda cartas documento a cada difamación.', parte: 0.04, minimo: 80000 },
  remeraFeliz: { nombre: 'Precio de batalla', detalle: 'Bajás un 5% los productos simples (tazas, gorras y remeras): no tiene costo fijo.', descuento: 0.05 },
  estampados: { nombre: 'Ejecutivo de cuentas', detalle: 'Visita a las empresas antes que la competencia.', parte: 0.03, minimo: 60000 },
};
export const PRODUCTOS_SIMPLES = ['tazaCeramica', 'tazaPlastico', 'gorra', 'remera'];

// Niko y Ardidos: las grandes marcas deportivas. En el país solo aparecen en las licitaciones (y siempre ganan).
export const GRANDES = [
  { nombre: 'Niko', logo: 'una pipa de fumar bien dibujada' },
  { nombre: 'Ardidos', logo: 'tres llamitas' },
];

// InfoArg: el portal de noticias del país. Publica las jugadas de las marcas y una vez por mes cómo viene Topa.
export const INFOARG = [
  'Chuchu viajó de Retiro a Tucumán en tren solo para "escuchar cómo suena la vía".',
  'Lelo dice que inventó el mate con hielo. Le explicaron que se llama tereré.',
  'Un hombre en Chivilcoy asegura que su gallina pone huevos con forma de pelota.',
  'Traicio Nero abrió un puesto de pastelitos en la terminal. Dice que "es de membrillo, en serio".',
  'Récord nacional: 400 personas bailaron cuarteto en una estación de servicio.',
  'Un perro se subió a un colectivo en Rosario y bajó en la parada correcta. Nadie sabe cómo.',
  'Vecinos de Bahía Blanca denuncian que el viento se llevó una plaza entera.',
  'Chuchu se hizo socio de un club de modelismo ferroviario de Alemania. No habla alemán.',
  'El tío dice que "en su época" la sublimación se hacía con plancha de ropa y paciencia.',
  'La abuela ganó un torneo de truco en el centro de jubilados. Acusan a Lelo de pasarle señas.',
];

// Eventos de marca (cada 6 a 8 semanas): casi todos te hacen decidir. Si los aprovechás, suman
// reputación a todos los locales y te dan un impulso: los locales crecen al triple por unas semanas.
export const EVENTOS_MARCA = {
  cada: { min: 6, max: 8 },
  impulso: 3,
  lista: [
    { id: 'diez', texto: '¡El 10 de la Selección apareció en una entrevista con una remera tuya! La gente pide tu marca en todos lados.' },
    { id: 'comedor', texto: 'Un comedor comunitario te pide una donación para el Día del Niño.' },
    { id: 'maraton', texto: 'Te invitan a ser sponsor de una maratón solidaria: las remeras de los corredores serían tuyas.' },
    { id: 'streamer', texto: 'Una streamer famosa te ofrece mostrar tu marca en vivo durante una semana.' },
    { id: 'tele', texto: 'Un programa de la tarde quiere hacer una nota en tu taller.' },
  ],
};

// Clientes empresa y clubes de barrio del país (comparten el tope de 3 pedidos por semana).
export const EMPRESAS_PAIS = {
  belleza: {
    nombres: ['Salón Divina', 'Peluquería Glamour', 'Estética Bella Vista', 'Uñas de Gata'],
    cada: { min: 3, max: 5 }, plazo: 2, cobroSemanas: 4, descuento: 0,
    items: [{ producto: 'remeraFC', min: 15, max: 25 }],
  },
  merchandising: {
    nombres: ['Gaseosas Burbujín', 'Banco del Interior', 'Yerba La Tranquera', 'Seguros El Paraguas'],
    cada: { min: 7, max: 9 }, plazo: 3, cobroSemanas: 8, descuento: 0.1,
    items: [{ producto: 'tazaCeramica', min: 30, max: 50 }, { producto: 'gorra', min: 20, max: 40 }, { producto: 'remera', min: 30, max: 60 }],
  },
  eventos: {
    nombres: ['Salón Los Aromos', 'Quinta La Escondida', 'Eventos Fiesta Total', 'Salón Cristal'],
    cada: { min: 5, max: 7 }, plazo: 2, cobroSemanas: 4, descuento: 0,
    items: [{ producto: 'mantel', min: 30, max: 50 }],
  },
  probPuntual: 0.1, // cada encargado puntual suma esta chance por semana de un pedido extra
};
export const CLUBES_BARRIO = {
  probPorLocal: 0.25, // cada local, más o menos cada 4 semanas
  min: 15, max: 20, plazo: 3, cobroSemanas: 4,
  diseno: { prob: 0.1, recargo: 0.2 }, // con el diseñador deportivo, 30%
  probEscudo: 0.4, // si tenés la estación de bordado, algunos piden el escudo bordado
  nombres: ['Club Sportivo Pirulo', 'Atlético Los Pibes', 'Defensores de la Esquina', 'Club Social Las Moras', 'Juventud Unida del Bajo', 'Deportivo El Galpón', 'Club Unión y Progreso', 'Estrella del Sur'],
};

// Licitaciones de clubes de segunda división (desde el país).
export const LICITACION_SEGUNDA = {
  cada: { min: 11, max: 13 },
  combos: 100, precioRef: 156000, costo: 40000, plazo: 4, sena: 0.25, multa: 3, cobroSemanas: 8,
  rivales: { min: 2, max: 3, repMin: 50, repMax: 90, ofertaMin: 0.95, ofertaMax: 1.3, probAjustada: 0.5, ajustada: 0.945 },
  requisitos: {
    deportivo: 'Tener diseñador deportivo',
    textil: 'Tener diseñador textil',
    locales: 'Tener al menos 5 locales',
    grandes: 'Tener locales en Buenos Aires, Córdoba y Santa Fe',
    rep: 'Tener 30 de reputación nacional',
    fijos: 'Tener 3 clientes empresa fijos',
  },
  cuantosRequisitos: 4,
  especiales: {
    ambas: { prob: 1 / 12, mult: 2, texto: 'corte especializado y escudos bordados', requiere: ['costura', 'bordado'] },
    corte: { prob: 1 / 3, mult: 1.3, texto: 'corte especializado', requiere: ['costura'] },
    bordado: { prob: 1 / 4, mult: 1.5, texto: 'escudos bordados', requiere: ['bordado'] },
  },
  probGrandes: 0.25, // Niko o Ardidos se presentan en 1 de cada 4 y siempre ganan
  repGanada: 3, repIncompleta: -10,
  clubes: ['Club Atlético Los Tilos del Oeste', 'Deportivo Villa Pirincho', 'Club Atlético Villa Malvón', 'Sportivo Las Calandrias', 'Atlético Cañada Brava', 'Club Defensores del Pantano'],
};

// Despedida y vuelta de Traicio.
export const TRAICIO_TEXTOS = {
  despedida: 'Traicio estaba armando bombas de humo y cohetes en su taller para tirártelos en la puerta durante la semana, pero tuvo un error y terminó prendiendo fuego su propio taller. Talleres Judas cerró.',
  vuelta: 'Durante tu tiempo compitiendo por el país, Traicio volvió a juntar fondos vendiendo pastelitos y ahora volvió a montar su taller para competirte.',
};

// ---------- Chuchu: el amigo que siempre tiene un conocido ----------
export const CHUCHU = {
  probAparece: 0.3,
  frases: [
    'Te fuiste a jugar un partido con Chuchu. Entre jugada y jugada te tiró: "¡Chalú, campeón! Tengo un amigo que trabaja como una locomotora, ¿cheguro que no lo necechitás?"',
    'Chuchu pasó por el taller: "Echte negocio va a todo vapor. Ojo que che te va el último tren, eh."',
    'Te cruzaste a Chuchu en la estación mirando trenes de carga: "Cuando necechités gente, avichá. Tengo un amigo para cada vagón."',
    'Chuchu te mandó un audio de siete minutos: seis son de un tren pasando y uno es "chi necechitás a alguien, llamame".',
    'Asado en lo de Chuchu: "La vida es como una vía, campeón: hay que cheguir derecho. Y chi te falta gente, yo te consigo."',
    'Chuchu te vio pasar con las cajas: "¿Andás con mucho laburo? Echtás más cargado que un tren de carga. Llamame."',
    'Chuchu te mostró la maqueta de trenes que está armando en el garaje. Tardó una hora. Al final: "¿Y? ¿Che vende o no che vende?"',
  ],
  // Excusa para irse justo después de recomendarte a alguien, y mensajitos mientras no está.
  excusas: [
    { texto: 'se va de viaje un mes', mensajes: ['Chuchu te mandó una foto desde la ventanilla de un tren: "¡Echto ech vida!"', 'Chuchu te escribió: "Ya cacho vuelvo, no me extrañech."'] },
    { texto: 'se fracturó una pierna corriendo un tren y queda internado un mes', mensajes: ['Chuchu te mandó una foto del yeso: le dibujaron una locomotora.', 'Chuchu, desde el hospital: "La comida de acá ech peor que la del vagón comedor."'] },
    { texto: 'se divorció y se va un mes a la casa de la madre', mensajes: ['Chuchu te escribió a las 3 de la mañana: "Ella nunca entendió lo de los trenech."', 'La mamá de Chuchu te mandó saludos. Dice que el nene está bien.'] },
    { texto: 'se casa el sábado y se toma un mes', mensajes: ['Te llegó la invitación al casamiento de Chuchu: la torta tiene forma de locomotora.', 'Chuchu: "Me caché, campeón. Todavía no lo puedo creer."'] },
    { texto: 'se va de luna de miel un mes', mensajes: ['Chuchu te mandó una postal: "La luna de miel ech en un tren. Ella no chabía."', 'Chuchu: "Mi echpocha dice que hablo mucho de trenech. No entiendo."'] },
    { texto: 'se ganó un viaje en tren por la Patagonia', mensajes: ['Chuchu te mandó un video: 40 minutos de estepa desde La Trochita.', 'Chuchu: "¡Vi un guanaco! Bueno, creo. Iba muy rápido el tren."'] },
    { texto: 'se va a un congreso de modelismo ferroviario', mensajes: ['Saliste en el diario del barrio: Chuchu ganó un premio por su maqueta en el congreso.', 'Chuchu: "Me hice amigo de un japonech. No le entiendo nada pero le encantan los trenech."'] },
    { texto: 'se muda un mes a la casa de la suegra', mensajes: ['Chuchu te escribió bajito: "Echcapame de acá."', 'Chuchu: "Mi chuegra no me deja poner la maqueta en el living."'] },
  ],
  recomienda: [
    'Chuchu: "¡Me agarrachte justo! Tengo un amigo que ech de fiar: no che baja del tren a mitad de camino."',
    'Chuchu: "Echte pibe ech un fierro, campeón. Te lo mando mañana."',
    'Chuchu: "Te paso a uno que conozco de la echtación. Trabaja como una locomotora."',
  ],
};

// Mensajes del tutorial (semana -> texto del tío).
export const TUTORIAL = {
  1: 'Tío: "Bueno, campeón. Ya tenés la máquina de tazas. Así funciona: el domingo arrancás la semana haciendo publicidad en redes, durante la semana te llegan pedidos, el sábado producís y el domingo entregás. Tenés 40 horas por semana, pero no te mates: pasadas las 25 te empezás a cansar. Cuando yo arranqué, con un par de horas de publicidad me alcanzaba. Y las horas que te sobren, aprovechalas para estudiar."',
  2: 'Tío: "Cuantas más horas de publicidad, más pedidos te llegan... hasta que el mercado se agota. Fijate qué te dicen al final de la semana y ajustá: eso no te lo enseña nadie."',
  3: 'Tío: "Si aceptás un pedido y no lo entregás, quedás mal y perdés reputación. Si ves que no llegás, rechazalo a tiempo: perdés poquito. Y la reputación es lo que hace que te pidan más. Ah, y fijate en el calendario: se viene San Valentín. Las fechas especiales se avisan con tiempo y la gente pide cada vez más hasta el día. Prepará stock."',
  4: 'Tío: "Fin de mes: se pagan la luz, internet y la publicidad. Y me enteré de que tu primo Lelo también arrancó a vender tazas en el barrio... A ver quién la pega. Si escuchás algún rumor sobre él, prestale atención."',
  5: 'Tío: "¿Probaste la feria? Es el domingo: llevás lo que te sobró de stock, pagás la mesa y te lleva el día, pero vendés. Si el sábado producís unas de más, el domingo tenés qué llevar. Y no acumules mucho: lo que queda guardado siempre se termina rompiendo."',
  6: 'Tío: "En este negocio siempre pasa algo: a veces se rompe todo y a veces te cae un pedido del cielo. A la larga se compensa, pero hay que tener un colchón de plata."',
  7: 'Tío: "Si trabajás siempre al máximo te cansás y empezás a mandarte macanas. Descansá. Cuando no te den las horas, contratá a alguien: en la bolsa del municipio ves todo pero son caros; tu amigo Chuchu siempre tiene un conocido barato y de confianza, y si ponés un anuncio, el sueldo lo fijás vos. Para contratar, tocá la persona gris con el + que está en el taller."',
  8: 'Tío: "¡Feliz cumpleaños! Desde marzo arranca la época fuerte: en invierno las tazas vuelan. Y casi todos los meses hay una fecha especial: el Día de la Mujer, Pascuas, el 25 de Mayo, el Día del Padre, el del Amigo... Prepará stock. Ah, y cuando termines de pagarme, si quedé contento, te puedo volver a prestar para la próxima máquina. Acá termina tu entrenamiento."',
};

// ---------- Sudamérica (v0.40) ----------
// Argentina ya es tuya: ahora abrís una filial por país. La reputación de Sudamérica es el promedio de los
// 10 países (Argentina cuenta como uno, con el promedio de tus locales; un país sin filial cuenta 0).
// "dia": el día de la semana en que salen los envíos y vuelven los pedidos de ese país.
export const PAISES_SA = {
  brasil: { nombre: 'Brasil', pob: 203, dia: 2 },
  colombia: { nombre: 'Colombia', pob: 52, dia: 4 },
  peru: { nombre: 'Perú', pob: 34, dia: 1 },
  venezuela: { nombre: 'Venezuela', pob: 28, dia: 4 },
  chile: { nombre: 'Chile', pob: 19.6, dia: 3 },
  ecuador: { nombre: 'Ecuador', pob: 18, dia: 1 },
  bolivia: { nombre: 'Bolivia', pob: 12, dia: 1 },
  paraguay: { nombre: 'Paraguay', pob: 6.9, dia: 2 },
  uruguay: { nombre: 'Uruguay', pob: 3.4, dia: 5 },
};
export const SUDAMERICA = {
  mercadoFiliales: 6, // las 9 filiales juntas suman 6 "mercados de provincia" (Argentina entera son 4,5)
  exponentePob: 0.6, // el mercado de cada país crece con la población, pero no tanto (si no, Brasil es todo)
  armado: 3, // abrir una filial: el alquiler del mes más 3 alquileres de armado, trámites y lanzamiento
  sueldoGerente: 2, // el gerente de una filial cobra el doble que un encargado de local
  paises: 10,
  ganar: 99.5,
  retenciones: 0.05, // lo que se queda el Estado de lo que vendés afuera
  repPrimera: 4, // vestir a un club de primera: +4 en Argentina y en todas las filiales
  crecimientoFilial: 0.4, // una filial gana reputación más despacio que un local (es otro país: hay que hacerse conocer)
  exclusiva: { cada: { min: 4, max: 6 }, semanas: 4, baja: 0.4, parte: 0.2 },
  dolar: { min: 0.7, max: 1.8, ruido: 0.05, probDevaluacion: 0.06, devaluacion: { min: 1.2, max: 1.4 }, vuelta: 0.1 },
  alPerder: { repArg: 75, topa: 60, ventaFilial: 0.5 },
};
// Niko y Ardidos: las grandes marcas deportivas. Suben como Topa; la primera que llega a 100 se queda con Sudamérica.
export const RIVALES_SA = {
  niko: { nombre: 'Niko', llega99: 121, llega100: 130, ruido: 0.6 },
  ardidos: { nombre: 'Ardidos', llega99: 127, llega100: 137, ruido: 0.6 },
};
// Envíos al exterior (a las filiales). Cuando pasa algo, como en el país: casi siempre se pierde una parte.
export const TRANSPORTE_INT = {
  avionCarga: { nombre: 'Avión de carga', parte: 0.15, falla: 0.01, total: 0, detalle: 'Caro, pero llega casi siempre. Nunca se pierde todo.' },
  contenedor: { nombre: 'Contenedor', parte: 0.07, falla: 0.08, total: 0.05, detalle: 'Costo medio. Alguna vez la aduana se queda con algo.' },
  camionero: { nombre: 'Un camionero que cruza seguido', parte: 0.03, falla: 0.18, total: 0.15, detalle: 'Barato. "Conoce a todos en la frontera", dice.' },
  textosParcial: [
    'La aduana de {local} retuvo una parte del envío "para revisar" y nunca la devolvió: se perdió {u}.',
    'En la frontera con {local} pidieron "un cafecito" para dejar pasar el camión: se quedaron con {u}.',
    'El contenedor a {local} se mojó en el puerto: se arruinó {u}.',
    'El envío a {local} pasó una semana en un depósito fiscal: faltó {u}.',
  ],
  textosTotal: [
    'El envío a {local} quedó trabado en la aduana. Nadie sabe dónde está.',
    'El camión que iba a {local} "se desvió" y no apareció más.',
  ],
};
// Nombres de los gerentes de las filiales.
export const NOMBRES_GERENTES = ['João', 'Valentina', 'Camilo', 'Fernanda', 'Mateo', 'Lucía', 'Rodrigo', 'Daniela', 'Thiago', 'Camila', 'Andrés', 'Paola', 'Diego', 'Gabriela', 'Joaquim', 'Rosa'];
// Lelo, director de expansión: lo mandás a un local o a una filial (como en el país).
export const LELO_SUD = { sueldo: 300000 };
// Licitaciones de clubes de primera (desde Sudamérica): compiten Niko y Ardidos, pero se les puede ganar.
export const LICITACION_PRIMERA = {
  cada: { min: 12, max: 14 },
  combos: 200, precioRef: 150000, costo: 50000, plazo: 5, sena: 0.5, multa: 3, cobroSemanas: 0,
  repGanada: 3, repIncompleta: -10,
  rivales: { ofertaMin: 0.95, ofertaMax: 1.25, calidad: { min: 82, max: 92 } },
  clubes: ['Racing de Villa Chancleta', 'Independiente del Puerto', 'Atlético Gran Capital', 'Club Atlético Ferro Rojo', 'Sportivo Estrella Federal', 'Deportivo Rivera Sur'],
};
// El Continental: el diario de Sudamérica. Una vez por mes cuenta cómo vienen Niko y Ardidos (y el dólar).
export const EL_CONTINENTAL = [
  'Chuchu viajó de Buenos Aires a La Paz en tren. Tardó 9 días y dice que "fueron los mejores de su vida".',
  'Lelo aprendió a decir "obrigado" y lo usa para todo, incluso para pedir perdón.',
  'Un loro de Asunción aprendió a cantar los goles de Brasil. Lo buscan para relator.',
  'En Montevideo hicieron un asado de 3 kilómetros. Los argentinos dicen que el suyo era más largo.',
  'Traicio Nero abrió un puesto de pastelitos en la terminal de Santiago de Chile. "Es la internacionalización", explicó.',
  'La abuela le ganó al truco a un campeón peruano. No entendía las reglas, pero ganó igual.',
  'En Bogotá, un taxista asegura haber llevado a la Selección completa en un solo viaje.',
  'Un colectivo de Quito subió 40 personas en una parada. Los científicos no saben cómo.',
];

// ---------- Mundo (v0.40) ----------
// Al ser el mejor de Sudamérica, el primo pasa a ser socio comercial externo y abre sucursales por región.
// Cada sucursal es un negocio propio: vende según su reputación y su equipamiento (capacidad).
export const REGIONES_MUNDO = {
  centroamerica: { nombre: 'Centroamérica', nivel: 1, producto: 'Remeras y souvenirs para turismo y resorts' },
  africaNorte: { nombre: 'África Norte', nivel: 1, producto: 'Camisetas de clubes y selecciones locales' },
  africaSur: { nombre: 'África Sur', nivel: 1, producto: 'Camisetas de clubes y selecciones locales' },
  asiaSur: { nombre: 'Asia Sur', nivel: 2, producto: 'Ropa para eventos y festivales' },
  europaEste: { nombre: 'Europa del Este', nivel: 2, producto: 'Uniformes de equipos amateur y empresas' },
  norteamerica: { nombre: 'Norteamérica', nivel: 3, producto: 'Merchandising de ligas universitarias' },
  europaOeste: { nombre: 'Europa del Oeste', nivel: 3, producto: 'Ropa deportiva técnica de alta gama' },
  asiaNorte: { nombre: 'Asia Norte', nivel: 3, producto: 'Merchandising de eventos y convenciones' },
};
// mult: costos y precios; prob: probabilidad base de que la apertura salga bien; crece: qué tan rápido sube la reputación.
export const NIVELES_MUNDO = {
  1: { mult: 1, prob: 0.75, crece: 1, dificultad: 'Normal' },
  2: { mult: 2, prob: 0.65, crece: 0.8, dificultad: 'Media' },
  3: { mult: 4, prob: 0.55, crece: 0.6, dificultad: 'Alta' },
};
// Montos en pesos de enero del año 1 (el juego los ajusta por la inflación).
export const MUNDO = {
  demanda: 3000000, // lo que vende por semana una sucursal de nivel 1 con 100 de reputación
  viaje: 15000000, // viaje e instalación (nivel 1, inversión baja)
  inversiones: {
    baja: { nombre: 'Baja', costo: 1, rep: 0, prob: 0.1 },
    media: { nombre: 'Media', costo: 2, rep: 15, prob: 0 },
    alta: { nombre: 'Alta', costo: 3.5, rep: 30, prob: -0.1 },
  },
  semanasViaje: 2, // lo que tarda el primo en volver con la respuesta
  esperaSiFalla: 2,
  // Equipamiento: cuánto puede vender por semana (parte de la demanda máxima), lo que cuesta subir y los gastos por semana
  equipos: [
    { nombre: 'Taller básico', capacidad: 0.4, costo: 0, gastos: 0.06 },
    { nombre: 'Taller mediano', capacidad: 0.7, costo: 3, gastos: 0.1 },
    { nombre: 'Planta', capacidad: 1, costo: 6, gastos: 0.14 },
    { nombre: 'Planta grande', capacidad: 1.35, costo: 10, gastos: 0.18 },
  ],
  margen: 0.35, margenRegional: 0.45, extraRegional: 0.25, costoRegional: 6, repRegional: 30,
  publicidad: { costo: 0.05, extra: 0.5 }, // publicidad local: un 5% de la demanda máxima por semana, crece un 50% más rápido
  repSemanal: 2, // lo que crece por semana con todo atendido
  caidaPorFaltante: 3, // si atiende menos del 80% de lo que le piden, la reputación baja
  comisionSocio: 0.1,
  repMinima: 0.25, // con 0 de reputación vende el 25% de lo que podría
  ganar: 80, // en las 8 regiones, y Sudamérica en 100
  eventos: { cada: { min: 5, max: 7 }, lista: [
    { id: 'feriaInt', texto: 'Una feria internacional en {region} te ofrece un stand.', costo: 1.5 },
    { id: 'puerto', texto: 'Huelga en el puerto de {region}: la mercadería no sale.', costo: 1 },
    { id: 'influencer', texto: 'Una influencer de {region} quiere mostrar tu ropa.', costo: 1 },
    { id: 'copias', texto: 'En {region} aparecieron copias truchas de tu marca.', costo: 2 },
    { id: 'aduana', texto: 'El gobierno de {region} cambió las reglas de importación de un día para el otro.', costo: 1.5 },
    { id: 'torneo', texto: 'Se juega un torneo internacional en {region} y buscan camisetas oficiales.', costo: 3 },
  ] },
};

// ---------- El espacio (v0.40): la misión final secreta ----------
export const ESPACIO = {
  trajes: 1500,
  plazo: { min: 8, max: 12 },
  aprobar: 90, // porcentaje de las especificaciones alienígenas
  precioMaquina: { semanasGanancia: 16, minimo: 600000000 }, // en pesos de enero: lo que ganás en unos 4 meses
  prueba: { horas: 8, parte: 0.03, mejora: { min: 0.25, max: 0.4 } }, // cada prueba: 8 h y un 3% del precio de la máquina
  sucursalesEnMision: 0.5, // mientras hacés trajes, las sucursales venden la mitad
  caidaMatriz: 1, // y Sudamérica pierde 1 de reputación por semana
};
