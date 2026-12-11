// Guardado de la partida en el navegador (localStorage). Si hay cuenta, main.js además la sube a la nube (nube.js).
// _guardado: cuándo se guardó por última vez (sirve para saber qué copia es la más nueva).
// Hay dos lugares: la partida de siempre ('solo') y la partida online ('online', v0.42). Una no pisa a la otra.
const CLAVES = { solo: 'elTaller.partida.v1', online: 'elTaller.partidaOnline.v1' };
const clave = (tipo) => CLAVES[tipo] || CLAVES.solo;

export function guardar(partida, { marcar = true } = {}) {
  if (marcar && partida) partida._guardado = Date.now();
  try {
    localStorage.setItem(clave(partida?.online ? 'online' : 'solo'), JSON.stringify(partida));
    return true;
  } catch {
    return false;
  }
}

export function cargar(tipo = 'solo') {
  try {
    const texto = localStorage.getItem(clave(tipo));
    return texto ? JSON.parse(texto) : null;
  } catch {
    return null;
  }
}

export function borrar(tipo = 'solo') {
  try {
    localStorage.removeItem(clave(tipo));
  } catch {
    /* sin almacenamiento disponible */
  }
}
