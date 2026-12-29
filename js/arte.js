// Catálogo de imágenes del juego.
// v0.46: el tío, Lelo, Chuchu, la abuela y los productos usan su versión en pixel art (assets/pixel/).
// Mientras una imagen no tenga archivo, se muestra su emoji. Para sumar arte:
//   1. Guardá la imagen en assets/img/ (ver docs/ARTE.md: tamaños y descripciones).
//   2. Escribí el nombre del archivo en "archivo" acá abajo.
export const IMAGENES = {
  logo: { archivo: 'logo.webp', emoji: '☕', texto: 'El Taller' },
  tio: { archivo: '../pixel/retrato-tio.png', emoji: '🧔', texto: 'El tío' },
  tioCuerpo: { archivo: 'tio-cuerpo.webp', emoji: '🧔', texto: 'El tío' },
  lelo: { archivo: '../pixel/retrato-lelo.png', emoji: '😏', texto: 'Lelo, tu primo' },
  leloCuerpo: { archivo: 'lelo-cuerpo.webp', emoji: '😏', texto: 'Lelo, tu primo' },
  chuchu: { archivo: '../pixel/retrato-chuchu.png', emoji: '🚂', texto: 'Chuchu' },
  operario: { archivo: 'operario.webp', emoji: '👷', texto: 'Operario', genero: 'hombre' },
  vendedor: { archivo: 'vendedor.webp', emoji: '🧑‍💼', texto: 'Vendedor', genero: 'hombre' },
  tazaCeramica: { archivo: '../pixel/prod/taza-ceramica.png', emoji: '☕', texto: 'Taza de cerámica' },
  tazaPlastico: { archivo: '../pixel/prod/taza-plastico.png', emoji: '🥤', texto: 'Taza de plástico' },
  gorra: { archivo: '../pixel/prod/gorra.png', emoji: '🧢', texto: 'Gorra' },
  feria: { archivo: 'feria.webp', emoji: '🛍️', texto: 'Feria' },
  calendario: { archivo: 'calendario.webp', emoji: '📅', texto: 'Fecha especial' },
  disenador: { archivo: 'disenador.webp', emoji: '🎨', texto: 'Diseñador', genero: 'hombre' },
  costurero: { archivo: 'costurero.webp', emoji: '🧵', texto: 'Costurero', genero: 'mujer' },
  bordador: { archivo: 'bordador.webp', emoji: '🪡', texto: 'Bordador', genero: 'mujer' },
  rrhh: { archivo: 'rrhh.webp', emoji: '🗂️', texto: 'Recursos Humanos', genero: 'hombre' },
  encargado: { archivo: 'encargado.webp', emoji: '🏪', texto: 'Encargado de local', genero: 'hombre' },
  gerente: { archivo: 'gerente.webp', emoji: '🧳', texto: 'Gerente de filial', genero: 'hombre' },
  // La otra versión de cada puesto (hombre o mujer). Mientras no tenga archivo, se muestra su emoji.
  operarioMujer: { archivo: 'operario-mujer.webp', emoji: '👩‍🏭', texto: 'Operaria' },
  vendedorMujer: { archivo: 'vendedor-mujer.webp', emoji: '👩‍💼', texto: 'Vendedora' },
  disenadorMujer: { archivo: 'disenador-mujer.webp', emoji: '👩‍🎨', texto: 'Diseñadora' },
  rrhhMujer: { archivo: 'rrhh-mujer.webp', emoji: '👩‍💼', texto: 'Recursos Humanos' },
  encargadoMujer: { archivo: 'encargado-mujer.webp', emoji: '👩‍💼', texto: 'Encargada de local' },
  gerenteMujer: { archivo: 'gerente-mujer.webp', emoji: '👩‍💼', texto: 'Gerenta de filial' },
  costureroHombre: { archivo: 'costurero-hombre.webp', emoji: '🧑‍🔧', texto: 'Costurero' },
  bordadorHombre: { archivo: 'bordador-hombre.webp', emoji: '🧑‍🎨', texto: 'Bordador' },
  infoarg: { archivo: 'infoarg.webp', emoji: '📰', texto: 'InfoArg' },
  abuela: { archivo: '../pixel/retrato-abuela.png', emoji: '👵', texto: 'La abuela' },
  traicio: { archivo: 'traicio.webp', emoji: '🗡️', texto: 'Traicio Nero' },
  topa: { archivo: 'topa.webp', emoji: '👟', texto: 'Topa' },
  niko: { archivo: 'niko.webp', emoji: '🪈', texto: 'Niko' },
  ardidos: { archivo: 'ardidos.webp', emoji: '🔥', texto: 'Ardidos' },
  remera: { archivo: '../pixel/prod/remera.png', emoji: '👕', texto: 'Remera' },
  mangaLarga: { archivo: '../pixel/prod/manga-larga.png', emoji: '👚', texto: 'Manga larga' },
  buzo: { archivo: '../pixel/prod/buzo.png', emoji: '🧥', texto: 'Buzo' },
  remeraFC: { archivo: '../pixel/prod/remera-fc.png', emoji: '👕', texto: 'Remera full color' },
  mangaLargaFC: { archivo: '../pixel/prod/manga-larga-fc.png', emoji: '👚', texto: 'Manga larga full color' },
  buzoFC: { archivo: '../pixel/prod/buzo-fc.png', emoji: '🧥', texto: 'Buzo full color' },
  combo: { archivo: '../pixel/prod/combo.png', emoji: '⚽', texto: 'Combo de club' },
  camisetaBarrio: { archivo: '../pixel/prod/camiseta-barrio.png', emoji: '🎽', texto: 'Camiseta de club de barrio' },
  camisetaEscudo: { archivo: '../pixel/prod/camiseta-escudo.png', emoji: '🎽', texto: 'Camiseta con escudo bordado' },
  gorraBordada: { archivo: '../pixel/prod/gorra-bordada.png', emoji: '🧢', texto: 'Gorra bordada' },
  remeraBordada: { archivo: '../pixel/prod/remera-bordada.png', emoji: '👕', texto: 'Remera bordada' },
  chombaBordada: { archivo: '../pixel/prod/chomba-bordada.png', emoji: '👔', texto: 'Chomba bordada' },
  mantel: { archivo: '../pixel/prod/mantel.png', emoji: '🧺', texto: 'Mantel' },
  seguridad: { archivo: 'seguridad.webp', emoji: '🔦', texto: 'Persona de seguridad', genero: 'hombre' },
  seguridadMujer: { archivo: 'seguridad-mujer.webp', emoji: '🔦', texto: 'Persona de seguridad' },
  vozAdentro: { archivo: 'voz-adentro.webp', emoji: '📰', texto: 'La Voz de Adentro' },
  judas: { archivo: 'judas.webp', emoji: '🗡️', texto: 'Talleres Judas' },
  // Marcas del país que atacan tus locales (mismas claves que MARCAS en data.js)
  gambeta: { archivo: 'gambeta.webp', emoji: '⚽', texto: 'Gambeta Sport' },
  penalazo: { archivo: 'penalazo.webp', emoji: '🥅', texto: 'Penalazo' },
  remeraFeliz: { archivo: 'remera-feliz.webp', emoji: '😉', texto: 'La Remera Feliz' },
  estampados: { archivo: 'estampados-plata.webp', emoji: '🖨️', texto: 'Estampados del Plata' },
  // Mapa del país (para la animación de la semana: viajes por región y sobres de pedidos)
  mapaCamion: { archivo: 'mapa-camion.webp', emoji: '🚚', texto: 'Flete' },
  mapaAvion: { archivo: 'mapa-avion.webp', emoji: '✈️', texto: 'Avión' },
  mapaAuto: { archivo: 'mapa-auto.webp', emoji: '🚗', texto: 'El auto de tu amigo' },
  mapaSobre: { archivo: 'mapa-sobre.webp', emoji: '✉️', texto: 'Pedido' },
  mapaLocal: { archivo: 'mapa-local.webp', emoji: '📍', texto: 'Local' },
  mapaBase: { archivo: 'mapa-base.webp', emoji: '⭐', texto: 'Tu taller' },
  // Sudamérica, el mundo y el espacio (v0.40). Sin archivo todavía: se ve el emoji (ver docs/PROMPTS.md).
  elContinental: { archivo: 'el-continental.webp', emoji: '📰', texto: 'El Continental' },
  mapaBarco: { archivo: 'mapa-barco.webp', emoji: '🚢', texto: 'Contenedor' },
  traje: { archivo: '../pixel/prod/traje.png', emoji: '🧑‍🚀', texto: 'Traje espacial' },
  alien: { archivo: 'alien.webp', emoji: '👽', texto: 'Alienígena' },
  alienCuerpo: { archivo: 'alien-cuerpo.webp', emoji: '👽', texto: 'Alienígena' },
};

const CARPETA = 'assets/img/';

// Devuelve el HTML de la imagen (o su emoji). clase: 'avatar' (redonda) o 'logo'.
// genero ('hombre' o 'mujer'): si la imagen del puesto es del otro, usa su otra versión (o su emoji).
export function imagen(nombre, clase = 'avatar', genero = null) {
  const base = IMAGENES[nombre];
  const otra = base?.genero && genero && genero !== base.genero ? `${nombre}${genero === 'mujer' ? 'Mujer' : 'Hombre'}` : null;
  const im = otra && IMAGENES[otra] ? IMAGENES[otra] : base;
  if (!im) return '';
  const contenido = im.archivo
    ? `<img src="${CARPETA}${im.archivo}" alt="${im.texto}" loading="lazy">`
    : `<span role="img" aria-label="${im.texto}">${im.emoji}</span>`;
  return `<span class="${clase}">${contenido}</span>`;
}
