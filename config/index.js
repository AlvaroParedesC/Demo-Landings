// Registro de configuraciones disponibles.
// - Para un cliente: deja solo su entrada aquí y apunta rubroPorDefecto a ella.
// - En modo demo, el selector flotante lista todo lo registrado y ?rubro=<clave> elige uno.

export const rubros = {
  barberia: { etiqueta: { es: 'Barbería', en: 'Barbershop' }, cargar: () => import('./barberia.js') },
  canina: { etiqueta: { es: 'Peluquería canina', en: 'Dog grooming' }, cargar: () => import('./canina.js') },
  taller: { etiqueta: { es: 'Taller mecánico', en: 'Auto repair' }, cargar: () => import('./taller.js') },
  pasteleria: { etiqueta: { es: 'Pastelería', en: 'Pastry shop' }, cargar: () => import('./pasteleria.js') },
};

export const rubroPorDefecto = 'barberia';

// Contacto del desarrollador para la franja "¿Quieres uno para tu negocio?" (solo modo demo).
export const contactoDemo = {
  whatsapp: '+5699453050',
  mensaje: {
    es: 'Hola Alvaro, vi tu demo de landing page y me interesa una para mi negocio.',
    en: 'Hi Alvaro, I saw your landing page demo and I want one for my business.',
  },
};
