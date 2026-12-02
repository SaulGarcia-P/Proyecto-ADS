import { inferirGeneroPorNombre } from '../utils/genderHelper.js';

const USERS_KEY = 'findmus_usuarios_locales';
const SESSION_KEY = 'findmus_sesion_activa';

const DEMO_USERS = [
  {
    id: 'demo-minerva',
    nombre: 'Minerva',
    email: 'minerva@findmus.app',
    passwordHash: 'demo:findmus123',
    generoPreferido: 'auto',
    rol: 'Demo',
  },
  {
    id: 'demo-saul',
    nombre: 'Saúl',
    email: 'saul@findmus.app',
    passwordHash: 'demo:findmus123',
    generoPreferido: 'auto',
    rol: 'Demo',
  },
];

async function hashPassword(password) {
  const raw = String(password || '');
  if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
    const encoded = new TextEncoder().encode(`findmus:${raw}`);
    const digest = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return `plain:${raw}`;
}

function leerUsuariosLocales() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const byEmail = new Map(DEMO_USERS.map((u) => [u.email, u]));
    parsed.forEach((u) => byEmail.set(u.email, u));
    return Array.from(byEmail.values());
  } catch {
    return [...DEMO_USERS];
  }
}

function guardarUsuariosLocales(usuarios) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(usuarios));
  } catch {
    // Ignorar error de almacenamiento
  }
}

export function obtenerSesionActiva() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function guardarSesionActiva(usuario) {
  try {
    if (!usuario) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    const limpio = {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      generoPreferido: usuario.generoPreferido || 'auto',
      generoDetectado: inferirGeneroPorNombre(usuario.nombre, usuario.generoPreferido || 'auto'),
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(limpio));
    return limpio;
  } catch {
    return null;
  }
}

export async function iniciarSesionLocal({ email, password }) {
  const correo = String(email || '').trim().toLowerCase();
  const clave = String(password || '');

  if (!correo || !clave) {
    throw new Error('Ingresa tu correo electrónico y contraseña para continuar.');
  }

  const usuarios = leerUsuariosLocales();
  const encontrado = usuarios.find((u) => u.email.toLowerCase() === correo);
  if (!encontrado) {
    throw new Error('No encontramos una cuenta con ese correo. Puedes crear una cuenta nueva en segundos.');
  }

  const hash = await hashPassword(clave);
  const coincideDemo =
    encontrado.passwordHash === `demo:${clave}` || encontrado.passwordHash === hash;

  if (!coincideDemo) {
    throw new Error('La contraseña no es correcta. Verifica tus datos e intenta de nuevo.');
  }

  return guardarSesionActiva(encontrado);
}

export async function registrarUsuarioLocal({
  nombre,
  email,
  password,
  generoPreferido = 'auto',
}) {
  const nombreLimpio = String(nombre || '').trim();
  const correo = String(email || '').trim().toLowerCase();
  const clave = String(password || '');

  if (nombreLimpio.length < 2) {
    throw new Error('Escribe tu nombre (al menos 2 caracteres) para personalizar tu perfil.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    throw new Error('Ingresa un correo electrónico válido.');
  }
  if (clave.length < 6) {
    throw new Error('La contraseña debe tener al menos 6 caracteres.');
  }

  const usuarios = leerUsuariosLocales();
  if (usuarios.some((u) => u.email.toLowerCase() === correo)) {
    throw new Error('Ya existe una cuenta registrada con ese correo electrónico.');
  }

  const nuevo = {
    id: `usr-${Date.now()}`,
    nombre: nombreLimpio.slice(0, 28),
    email: correo,
    passwordHash: await hashPassword(clave),
    generoPreferido,
  };

  guardarUsuariosLocales([...usuarios, nuevo]);
  return guardarSesionActiva(nuevo);
}

export function iniciarSesionDemoPorNombre(nombre = 'Saúl') {
  const target =
    DEMO_USERS.find((u) => u.nombre.toLowerCase().includes(nombre.toLowerCase().slice(0, 3))) ||
    DEMO_USERS[1];
  return guardarSesionActiva(target);
}

export function cerrarSesionLocal() {
  localStorage.removeItem(SESSION_KEY);
}
