// Cuenta de Google y partida en la nube (Firebase, plan gratuito).
// El juego funciona igual sin esto: si Firebase no carga (sin internet, bloqueado), se juega solo en este navegador.
// La configuración de Firebase es pública: lo que protege las partidas son las reglas de Firestore
// (cada jugador solo puede leer y escribir partidas/{su uid}).

const CONFIG = {
  apiKey: 'AIzaSyATw1nKrqmYBt6La3_BBEIyPbCDbnqC1Xw',
  authDomain: 'el-taller-38851.firebaseapp.com',
  projectId: 'el-taller-38851',
  storageBucket: 'el-taller-38851.firebasestorage.app',
  messagingSenderId: '966236098132',
  appId: '1:966236098132:web:014ae2b33a7ff641b9e7c1',
};
const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';

let fb = null; // { auth, db, ...funciones }
let usuario = null; // { uid, nombre, email }
let listo = false; // ya se sabe si hay alguien conectado (o Firebase no cargó)
let fallo = '';
const avisos = new Set();

export const estadoNube = () => ({ listo, usuario, fallo, disponible: !!fb });
export const alCambiar = (f) => avisos.add(f);
const avisar = () => avisos.forEach((f) => { try { f(estadoNube()); } catch { /* nada */ } });

export async function iniciarNube() {
  try {
    const [app, auth, fs] = await Promise.all([
      import(`${SDK}firebase-app.js`),
      import(`${SDK}firebase-auth.js`),
      import(`${SDK}firebase-firestore.js`),
    ]);
    const a = app.initializeApp(CONFIG);
    fb = { auth: auth.getAuth(a), db: fs.getFirestore(a), authMod: auth, fs };
    fb.auth.languageCode = 'es';
    auth.onAuthStateChanged(fb.auth, (u) => {
      usuario = u ? { uid: u.uid, nombre: u.displayName || '', email: u.email || '' } : null;
      listo = true;
      avisar();
    });
  } catch {
    fallo = 'No se pudo conectar con la nube: por ahora la partida se guarda solo en este navegador.';
    listo = true;
    avisar();
  }
  // Si en 4 segundos no respondió, seguimos sin nube (se avisa cuando conteste)
  setTimeout(() => { if (!listo) { listo = true; avisar(); } }, 4000);
}

// Navegadores de adentro de Instagram, Facebook, etc.: Google no deja entrar desde ahí
export const navegadorDeApp = () => /Instagram|FBAN|FBAV|FB_IAB|Line\/|MicroMessenger|TikTok|; wv\)/i.test(navigator.userAgent || '');

export async function entrarConGoogle() {
  if (!fb) return { ok: false, motivo: fallo || 'La nube todavía no cargó. Probá de nuevo en unos segundos.' };
  if (navegadorDeApp()) return { ok: false, motivo: 'Desde el navegador de esta app Google no deja entrar. Abrí el juego en Chrome o Safari (menú ⋮ → "Abrir en el navegador").' };
  try {
    const { GoogleAuthProvider, signInWithPopup } = fb.authMod;
    const prov = new GoogleAuthProvider();
    prov.setCustomParameters({ prompt: 'select_account' });
    await signInWithPopup(fb.auth, prov);
    return { ok: true };
  } catch (err) {
    const c = err?.code || '';
    if (c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request') return { ok: false, motivo: '' };
    if (c === 'auth/popup-blocked') return { ok: false, motivo: 'El navegador bloqueó la ventana de Google. Permití las ventanas emergentes para este sitio y probá de nuevo.' };
    if (c === 'auth/network-request-failed') return { ok: false, motivo: 'No hay conexión. Probá de nuevo cuando tengas internet.' };
    return { ok: false, motivo: `No se pudo entrar con Google (${c || 'error desconocido'}).` };
  }
}

// ---------- Email y contraseña (v0.41) ----------
// Sirve también desde los navegadores de adentro de las apps, donde Google no deja entrar.
const emailValido = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e || '');
function motivoEmail(err) {
  const c = err?.code || '';
  if (c === 'auth/invalid-credential' || c === 'auth/wrong-password' || c === 'auth/user-not-found' || c === 'auth/invalid-login-credentials')
    return 'El email o la contraseña no coinciden. Si te anotaste con Google, usá "Entrar con Google".';
  if (c === 'auth/email-already-in-use') return 'Ese email ya tiene cuenta. Entrá con tu contraseña (o con Google, si te anotaste así).';
  if (c === 'auth/weak-password') return 'La contraseña tiene que tener al menos 6 caracteres.';
  if (c === 'auth/invalid-email') return 'Ese email no parece válido.';
  if (c === 'auth/too-many-requests') return 'Demasiados intentos seguidos. Esperá unos minutos y probá de nuevo.';
  if (c === 'auth/network-request-failed') return 'No hay conexión. Probá de nuevo cuando tengas internet.';
  if (c === 'auth/operation-not-allowed') return 'La entrada con email todavía no está habilitada. Probá más tarde o entrá con Google.';
  return `No se pudo (${c || 'error desconocido'}).`;
}
function revisar(email, clave) {
  if (!fb) return fallo || 'La nube todavía no cargó. Probá de nuevo en unos segundos.';
  if (!emailValido(email)) return 'Escribí un email válido.';
  if (clave !== undefined && (clave || '').length < 6) return 'La contraseña tiene que tener al menos 6 caracteres.';
  return '';
}

export async function entrarConEmail(email, clave) {
  const m = revisar(email, clave);
  if (m) return { ok: false, motivo: m };
  try {
    await fb.authMod.signInWithEmailAndPassword(fb.auth, email.trim(), clave);
    return { ok: true };
  } catch (err) {
    return { ok: false, motivo: motivoEmail(err) };
  }
}

export async function crearCuentaEmail(email, clave) {
  const m = revisar(email, clave);
  if (m) return { ok: false, motivo: m };
  try {
    const r = await fb.authMod.createUserWithEmailAndPassword(fb.auth, email.trim(), clave);
    try { await fb.authMod.sendEmailVerification(r.user); } catch { /* no es obligatorio */ }
    return { ok: true };
  } catch (err) {
    return { ok: false, motivo: motivoEmail(err) };
  }
}

export async function recuperarClave(email) {
  const m = revisar(email);
  if (m) return { ok: false, motivo: m };
  try {
    await fb.authMod.sendPasswordResetEmail(fb.auth, email.trim());
  } catch (err) {
    const c = err?.code || '';
    // Si el email no tiene cuenta no lo decimos (para no revelar quién está anotado)
    if (c !== 'auth/user-not-found') return { ok: false, motivo: motivoEmail(err) };
  }
  return { ok: true, motivo: `Si ${email.trim()} tiene cuenta, te llega un email para elegir otra contraseña. Mirá también en Spam.` };
}

export async function salir() {
  if (fb) await fb.authMod.signOut(fb.auth);
}

// La partida en la nube: { partida, actualizado } o null
export async function bajarPartida() {
  if (!fb || !usuario) return null;
  const { doc, getDoc } = fb.fs;
  const s = await getDoc(doc(fb.db, 'partidas', usuario.uid));
  if (!s.exists()) return null;
  const d = s.data();
  try {
    return { partida: JSON.parse(d.datos), actualizado: d.actualizado || 0 };
  } catch {
    return null;
  }
}

export async function subirPartida(partida) {
  if (!fb || !usuario || !partida) return false;
  const { doc, setDoc } = fb.fs;
  await setDoc(doc(fb.db, 'partidas', usuario.uid), {
    datos: JSON.stringify(partida),
    actualizado: partida._guardado || Date.now(),
    version: partida.version || 0,
    semana: partida.semana || 0,
    meta: String(partida.meta || ''),
  });
  return true;
}

export async function borrarPartidaNube() {
  if (!fb || !usuario) return;
  const { doc, deleteDoc } = fb.fs;
  await deleteDoc(doc(fb.db, 'partidas', usuario.uid));
}

// ---------- Ranking (ranking/{uid}): público para leer, cada uno escribe solo el suyo ----------
// Guarda la MEJOR marca del jugador en cada ranking (aunque haya empezado otra partida).
export async function leerMiRanking() {
  if (!fb || !usuario) return null;
  const { doc, getDoc } = fb.fs;
  const s = await getDoc(doc(fb.db, 'ranking', usuario.uid));
  return s.exists() ? s.data() : null;
}

export async function guardarMiRanking(datos) {
  if (!fb || !usuario) return false;
  const { doc, setDoc } = fb.fs;
  await setDoc(doc(fb.db, 'ranking', usuario.uid), datos);
  return true;
}

export async function borrarMiRanking() {
  if (!fb || !usuario) return;
  const { doc, deleteDoc } = fb.fs;
  await deleteDoc(doc(fb.db, 'ranking', usuario.uid));
}

// Los primeros n de un ranking: [{ uid, ...datos }]
export async function topRanking(campo, menorPrimero = false, n = 50) {
  if (!fb) return null;
  const { collection, query, orderBy, limit, getDocs } = fb.fs;
  const q = query(collection(fb.db, 'ranking'), orderBy(campo, menorPrimero ? 'asc' : 'desc'), limit(n));
  const r = await getDocs(q);
  return r.docs.map((d) => ({ uid: d.id, ...d.data() }));
}

// Tu puesto: cuántos tienen una marca mejor que la tuya, más uno
export async function puestoEnRanking(campo, valor, menorPrimero = false) {
  if (!fb || valor == null) return null;
  const { collection, query, where, getCountFromServer } = fb.fs;
  const q = query(collection(fb.db, 'ranking'), where(campo, menorPrimero ? '<' : '>', valor));
  const r = await getCountFromServer(q);
  return r.data().count + 1;
}
