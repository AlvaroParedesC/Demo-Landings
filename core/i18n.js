// Idiomas: los textos de la config pueden ser un string o { es: '…', en: '…' }.
// Aquí viven además los textos fijos de la interfaz (botones, validaciones, etc.).

export const UI = {
  es: {
    saltar: 'Saltar al contenido',
    navegacion: 'Navegación principal',
    menu: 'Menú',
    idioma: 'Idioma',
    menuSecciones: { servicios: 'Servicios', galeria: 'Galería', equipo: 'Equipo', testimonios: 'Opiniones', horario: 'Horario', faq: 'Preguntas', reserva: 'Reservar' },
    desde: 'desde',
    duracion: 'Duración',
    ejemplo: 'Ejemplo',
    avisoTestimonios: 'Opiniones de ejemplo: este es un sitio de demostración.',
    abierto: 'Abierto ahora',
    cerradoAhora: 'Cerrado ahora',
    cierraA: 'cierra a las {h}',
    abreA: 'abre {dia} a las {h}',
    hoy: 'hoy',
    manana: 'mañana',
    elDia: 'el {dia}',
    cerrado: 'Cerrado',
    dia: 'Día',
    horas: 'Horario',
    dias: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
    diasFrase: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
    diasCorto: ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'],
    cargarMapa: 'Cargar mapa',
    abrirMapa: 'Abrir en Google Maps',
    avisoMapa: 'El mapa se carga desde Google Maps solo si lo pides.',
    tituloMapa: 'Mapa de ubicación',
    opcional: 'opcional',
    elegir: 'Elige una opción',
    eligeFecha: 'Primero elige una fecha',
    sinHoras: 'No quedan horas disponibles ese día',
    errRequerido: 'Completa este campo.',
    errTelefono: 'Ingresa un teléfono válido, por ejemplo +56 9 1234 5678.',
    errEmail: 'Ingresa un correo válido, por ejemplo nombre@correo.cl.',
    errFechaPasada: 'Elige una fecha desde hoy en adelante.',
    errFechaMin: 'Necesitamos al menos {n} días de anticipación.',
    errFechaLejana: 'Puedes reservar con hasta {n} días de anticipación.',
    errFechaCerrada: 'Ese día estamos cerrados. Elige otra fecha.',
    errMin: 'Escribe al menos {n} caracteres.',
    errResumen: 'Revisa {n} campo(s) marcado(s).',
    enviadoWA: 'Listo: abrimos WhatsApp con tu mensaje escrito. Solo falta que lo envíes.',
    enviadoMail: 'Listo: abrimos tu correo con el mensaje escrito. Solo falta que lo envíes.',
    respaldo: 'Si no se abrió, usa este enlace',
    cerrar: 'Cerrar',
    anterior: 'Imagen anterior',
    siguiente: 'Imagen siguiente',
    ampliar: 'Ampliar: {alt}',
    contador: '{i} de {n}',
    galeriaDialogo: 'Galería ampliada',
    escribenos: 'Escríbenos por WhatsApp',
    llamar: 'Llamar',
    redes: 'Redes sociales',
    contacto: 'Contacto',
    derechos: 'Todos los derechos reservados.',
    demoFranja: 'Sitio de demostración — negocio ficticio.',
    demoCta: '¿Quieres uno para tu negocio?',
    demoSelector: 'Ver otro rubro',
    demoMensaje: 'Hola Alvaro, vi tu demo de landing page y me interesa una para mi negocio.',
  },
  en: {
    saltar: 'Skip to content',
    navegacion: 'Main navigation',
    menu: 'Menu',
    idioma: 'Language',
    menuSecciones: { servicios: 'Services', galeria: 'Gallery', equipo: 'Team', testimonios: 'Reviews', horario: 'Hours', faq: 'FAQ', reserva: 'Book' },
    desde: 'from',
    duracion: 'Duration',
    ejemplo: 'Sample',
    avisoTestimonios: 'Sample reviews: this is a demo website.',
    abierto: 'Open now',
    cerradoAhora: 'Closed now',
    cierraA: 'closes at {h}',
    abreA: 'opens {dia} at {h}',
    hoy: 'today',
    manana: 'tomorrow',
    elDia: 'on {dia}',
    cerrado: 'Closed',
    dia: 'Day',
    horas: 'Hours',
    dias: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    diasFrase: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    diasCorto: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    cargarMapa: 'Load map',
    abrirMapa: 'Open in Google Maps',
    avisoMapa: 'The map loads from Google Maps only when you ask for it.',
    tituloMapa: 'Location map',
    opcional: 'optional',
    elegir: 'Choose an option',
    eligeFecha: 'Choose a date first',
    sinHoras: 'No times left on that day',
    errRequerido: 'Please fill in this field.',
    errTelefono: 'Enter a valid phone number, e.g. +56 9 1234 5678.',
    errEmail: 'Enter a valid email, e.g. name@mail.com.',
    errFechaPasada: 'Choose a date from today onwards.',
    errFechaMin: 'We need at least {n} days notice.',
    errFechaLejana: 'You can book up to {n} days ahead.',
    errFechaCerrada: 'We are closed that day. Please choose another date.',
    errMin: 'Write at least {n} characters.',
    errResumen: 'Please check {n} highlighted field(s).',
    enviadoWA: 'Done: WhatsApp is open with your message ready. Just hit send.',
    enviadoMail: 'Done: your email app is open with the message ready. Just hit send.',
    respaldo: 'If it did not open, use this link',
    cerrar: 'Close',
    anterior: 'Previous image',
    siguiente: 'Next image',
    ampliar: 'Enlarge: {alt}',
    contador: '{i} of {n}',
    galeriaDialogo: 'Enlarged gallery',
    escribenos: 'Message us on WhatsApp',
    llamar: 'Call',
    redes: 'Social media',
    contacto: 'Contact',
    derechos: 'All rights reserved.',
    demoFranja: 'Demo website — fictional business.',
    demoCta: 'Want one for your business?',
    demoSelector: 'See another business type',
    demoMensaje: 'Hi Alvaro, I saw your landing page demo and I want one for my business.',
  },
};

const CLAVE_LS = 'landing-idioma';

/** Elige el idioma: ?lang= → preferencia guardada → primero de la config (el principal). */
export function elegirIdioma(idiomas = ['es']) {
  const pedido = new URLSearchParams(location.search).get('lang');
  let guardado = null;
  try { guardado = localStorage.getItem(CLAVE_LS); } catch { /* modo privado */ }
  return [pedido, guardado].find((l) => l && idiomas.includes(l)) || idiomas[0];
}

export function guardarIdioma(lang) {
  try { localStorage.setItem(CLAVE_LS, lang); } catch { /* sin almacenamiento */ }
}

/** Crea la función t() para un idioma: resuelve strings o { es, en }. */
export function crearTraductor(lang, base = 'es') {
  return (v) => {
    if (v === undefined || v === null) return '';
    if (typeof v === 'string' || typeof v === 'number') return String(v);
    if (Array.isArray(v)) return v;
    return v[lang] ?? v[base] ?? Object.values(v)[0] ?? '';
  };
}
