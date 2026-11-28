// Registro de configuraciones disponibles.
// - Para un cliente: deja solo su entrada aquí y apunta rubroPorDefecto a ella.
// - En modo demo, el selector flotante lista todo lo registrado y ?rubro=<clave> elige uno.

export const rubros = {
  barberia: { etiqueta: { es: 'Barbería', en: 'Barbershop' }, cargar: () => import('./barberia.js') },
};

export const rubroPorDefecto = 'barberia';

// Contacto del desarrollador para la franja "¿Quieres uno para tu negocio?" (solo modo demo).
export const contactoDemo = { whatsapp: '+5699453050' };
