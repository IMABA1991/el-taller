// Compartir logros (v0.44): arma una imagen cuadrada con el logro, tu taller y el link al juego,
// lista para mandar por WhatsApp o subir a una historia. Todo se dibuja en el navegador (sin servidor).

const DIRECCION = 'https://imaba1991.github.io/el-taller/';
// Si el juego corre en su dirección (GitHub Pages o el dominio propio, cuando esté), se comparte esa. Si no, la de GitHub Pages.
export const URL_JUEGO = (() => {
  try {
    const { hostname, origin, pathname } = window.location;
    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '') return DIRECCION;
    return origin + pathname.replace(/index\.html$/, '');
  } catch {
    return DIRECCION;
  }
})();

function cargarImagen(src) {
  return new Promise((ok) => {
    const im = new Image();
    im.onload = () => ok(im);
    im.onerror = () => ok(null);
    im.src = src;
  });
}

// Corta un texto en renglones que entren en "ancho".
function renglones(ctx, texto, ancho) {
  const palabras = String(texto).split(/\s+/);
  const lineas = [];
  let actual = '';
  for (const p of palabras) {
    const prueba = actual ? `${actual} ${p}` : p;
    if (ctx.measureText(prueba).width > ancho && actual) { lineas.push(actual); actual = p; } else actual = prueba;
  }
  if (actual) lineas.push(actual);
  return lineas;
}

// Convierte la escena del taller (el SVG del juego) en una imagen para el canvas.
// Las imágenes de adentro se pasan a "data:" porque un SVG dibujado en un canvas no puede bajar archivos.
const aDataURL = (url) => fetch(url).then((r) => r.blob()).then((b) => new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = () => ok(null); f.readAsDataURL(b); })).catch(() => null);
async function escenaComoImagen(svgTexto) {
  try {
    const doc = new DOMParser().parseFromString(svgTexto, 'image/svg+xml');
    const svg = doc.documentElement;
    svg.querySelectorAll('.esc-alerta, .esc-fantasma, .esc-clima, .esc-lluvia, .esc-luz, [data-vapor], text, path').forEach((n) => n.remove());
    svg.querySelectorAll('[data-zona="equipo"]').forEach((g) => { if (!g.querySelector('image')) g.remove(); });
    const [, , w, h] = (svg.getAttribute('viewBox') || '0 0 830 680').split(/\s+/).map(Number);
    svg.setAttribute('width', w);
    svg.setAttribute('height', h);
    const imgs = [...svg.querySelectorAll('image')];
    const cache = {};
    await Promise.all(imgs.map(async (im) => {
      const href = im.getAttribute('href');
      if (!href || href.startsWith('data:')) return;
      cache[href] ||= aDataURL(href);
      const d = await cache[href];
      if (d) im.setAttribute('href', d); else im.remove();
    }));
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }));
    const im = await cargarImagen(url);
    URL.revokeObjectURL(url);
    return im;
  } catch {
    return null;
  }
}

const sinHTML = (t) => String(t || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();

// titulo: el logro ("¡Le gané la ciudad a Lelo!"); detalle: una línea con números; lugar: imagen del taller (assets/iso/lugar-*.webp).
// escena: el SVG del taller como texto (escenaTaller); si no está, se usa el dibujo del lugar vacío.
export async function tarjetaCompartir({ titulo, detalle = '', taller = '', lugar = 'lugar-casa', escena: svgEscena = null, fondoPixel = null }) {
  const L = 1080;
  const c = document.createElement('canvas');
  c.width = L;
  c.height = L;
  const ctx = c.getContext('2d');
  const fondo = ctx.createLinearGradient(0, 0, 0, L);
  fondo.addColorStop(0, '#1f2a44');
  fondo.addColorStop(1, '#2f4f7a');
  ctx.fillStyle = fondo;
  ctx.fillRect(0, 0, L, L);
  // Papel picado de festejo
  const colores = ['#f5c518', '#e74c3c', '#2ecc71', '#3498db', '#ffffff'];
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = colores[i % colores.length];
    ctx.globalAlpha = 0.55;
    ctx.save();
    const lado = i % 2 ? L - 30 - ((i * 37) % 150) : 30 + ((i * 53) % 150);
    ctx.translate(lado, 430 + ((i * 89) % 470));
    ctx.rotate(i);
    ctx.fillRect(-7, -3, 14, 6);
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  const [logo, escena] = await Promise.all([
    cargarImagen('assets/img/logo.webp'),
    fondoPixel ? cargarImagen(fondoPixel) : svgEscena ? escenaComoImagen(svgEscena).then((im) => im || cargarImagen(`assets/iso/${lugar}.webp`)) : cargarImagen(`assets/iso/${lugar}.webp`),
  ]);
  if (logo) ctx.drawImage(logo, 60, 50, 130, 130);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 64px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('El Taller', logo ? 215 : 60, 100);
  ctx.font = '500 30px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#c9d6ea';
  ctx.fillText('Simulador de taller de sublimación', logo ? 215 : 60, 150);

  // El logro
  ctx.fillStyle = '#f5c518';
  ctx.font = '900 70px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const lt = renglones(ctx, sinHTML(titulo), L - 120).slice(0, 3);
  let y = 270;
  for (const l of lt) { ctx.fillText(l, 60, y); y += 80; }
  if (taller) {
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 38px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    ctx.fillText(sinHTML(taller).slice(0, 40), 60, y);
    y += 50;
  }
  if (detalle) {
    ctx.fillStyle = '#c9d6ea';
    ctx.font = '500 32px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    for (const l of renglones(ctx, sinHTML(detalle), L - 120).slice(0, 2)) { ctx.fillText(l, 60, y); y += 42; }
  }

  // El taller
  if (escena) {
    const libre = L - 140 - y - 4; // entre los textos y el pie
    let ancho = L - 40;
    let alto = (ancho * escena.height) / escena.width;
    if (alto > libre) { alto = libre; ancho = (alto * escena.width) / escena.height; }
    ctx.imageSmoothingEnabled = !fondoPixel; // el pixel art se agranda sin suavizar
    ctx.drawImage(escena, (L - ancho) / 2, y + (libre - alto) / 2, ancho, alto);
    ctx.imageSmoothingEnabled = true;
  }

  // Pie: la invitación y el link
  ctx.fillStyle = '#f5c518';
  ctx.fillRect(0, L - 140, L, 140);
  ctx.fillStyle = '#1f2a44';
  ctx.font = '800 40px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.fillText('¿Me superás? Jugá gratis:', 60, L - 95);
  ctx.font = '700 34px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.fillText(URL_JUEGO.replace(/^https?:\/\//, '').replace(/\/$/, ''), 60, L - 45);

  return new Promise((ok) => c.toBlob((b) => ok(b), 'image/png'));
}

// Comparte la imagen (si el celular deja) o, si no, la descarga y copia el texto con el link.
// Devuelve un texto para mostrar al jugador.
export async function compartirImagen(blob, texto) {
  const textoLink = `${texto} ${URL_JUEGO}`;
  try {
    const archivo = blob ? new File([blob], 'el-taller-logro.png', { type: 'image/png' }) : null;
    if (archivo && navigator.canShare?.({ files: [archivo] })) {
      await navigator.share({ files: [archivo], text: textoLink, title: 'El Taller' });
      return '¡Listo!';
    }
    if (navigator.share) {
      await navigator.share({ title: 'El Taller', text: texto, url: URL_JUEGO });
      return '¡Listo!';
    }
  } catch (err) {
    if (err?.name === 'AbortError') return '';
  }
  // Computadora sin "compartir": se descarga la imagen y se copia el texto
  if (blob) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'el-taller-logro.png';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  try { await navigator.clipboard.writeText(textoLink); return blob ? 'Se descargó la imagen y se copió el texto con el link.' : 'Se copió el texto con el link.'; } catch { return blob ? 'Se descargó la imagen.' : ''; }
}
