// Registro de configuraciones disponibles (importadas de forma estática: sin cascada de
// descargas ni import() dinámico antes de poder pintar la página).
// - Para un cliente: deja solo su import y su entrada aquí, y apunta rubroPorDefecto a ella.
// - En modo demo, el selector flotante lista todo lo registrado y ?rubro=<clave> elige uno.
import barberia from './barberia.js';
import canina from './canina.js';
import taller from './taller.js';
import pasteleria from './pasteleria.js';

export const rubros = {
  barberia: { etiqueta: { es: 'Barbería', en: 'Barbershop' }, config: barberia },
  canina: { etiqueta: { es: 'Peluquería canina', en: 'Dog grooming' }, config: canina },
  taller: { etiqueta: { es: 'Taller mecánico', en: 'Auto repair' }, config: taller },
  pasteleria: { etiqueta: { es: 'Pastelería', en: 'Pastry shop' }, config: pasteleria },
};

export const rubroPorDefecto = 'barberia';

// Vercel Web Analytics (visitas y páginas vistas, sin cookies). Actívalo también en el
// dashboard de Vercel: proyecto → Analytics → Enable. Pon false para desactivarlo.
export const analitica = { vercel: true };

// Contacto del desarrollador para la franja "¿Quieres uno para tu negocio?" (solo modo demo).
export const contactoDemo = {
  whatsapp: '+56994530850',
  mensaje: {
    es: 'Hola Alvaro, vi tu demo de landing page y me interesa una para mi negocio.',
    en: 'Hi Alvaro, I saw your landing page demo and I want one for my business.',
  },
};
