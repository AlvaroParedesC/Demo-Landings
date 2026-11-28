// Íconos SVG propios, trazo de 24×24 que hereda el color del texto (currentColor).
// Para usarlos en la config: icono: 'tijeras'. Agrega más aquí con el mismo formato.

const P = {
  // Generales
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  telefono: '<path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  estrella: '<path fill="currentColor" stroke="none" d="m12 3 2.7 5.6 6.1.8-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.8z"/>',
  check: '<path d="M5 12.5 10 17 19.5 7"/>',
  flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  cerrar: '<path d="M6 6l12 12M18 6 6 18"/>',
  izquierda: '<path d="m15 5-7 7 7 7"/>',
  derecha: '<path d="m9 5 7 7-7 7"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  escudo: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  brillo: '<path d="M12 3c.5 4.5 2 6 6.5 6.5-4.5.5-6 2-6.5 6.5-.5-4.5-2-6-6.5-6.5C10 9 11.5 7.5 12 3z"/><path d="M19 15c.2 1.8.9 2.5 2.5 2.7-1.6.2-2.3.9-2.5 2.7-.2-1.8-.9-2.5-2.5-2.7 1.6-.2 2.3-.9 2.5-2.7z"/>',
  corazon: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  regalo: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8S10 3.5 7.5 4.5 9 8 12 8zM12 8s2-4.5 4.5-3.5S15 8 12 8z"/>',
  camion: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  tarjeta: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
  // Barbería
  tijeras: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.2 8.2 20 20M8.2 15.8 20 4"/>',
  navaja: '<path d="M3 14.5 15.5 4l3.5 3.5L9 16H3z"/><path d="M9 16l2.5 4.5M5 16v2"/>',
  bigote: '<path d="M2.5 12.5c2 0 3-3 5.2-3 1.6 0 2.8 1 4.3 2.2 1.5-1.2 2.7-2.2 4.3-2.2 2.2 0 3.2 3 5.2 3-1 2.6-3.6 3.3-5.7 2.2-1.6-.8-2.6-1.7-3.8-2.2-1.2.5-2.2 1.4-3.8 2.2-2.1 1.1-4.7.4-5.7-2.2z"/>',
  peine: '<path d="M3 7h18v4H3z"/><path d="M5 11v6M8 11v6M11 11v6M14 11v6M17 11v6M20 11v4"/>',
  toalla: '<path d="M6 3h12v14H6z"/><path d="M6 17v4h12v-4M9 7h6M9 10h6"/>',
  // Peluquería canina
  huella: '<ellipse cx="12" cy="16" rx="4.2" ry="3.6"/><circle cx="5.8" cy="10" r="1.9"/><circle cx="9.5" cy="5.8" r="1.9"/><circle cx="14.5" cy="5.8" r="1.9"/><circle cx="18.2" cy="10" r="1.9"/>',
  banera: '<path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M7 19l-1 2M17 19l1 2"/>',
  burbujas: '<circle cx="8" cy="15" r="4"/><circle cx="16" cy="9" r="3"/><circle cx="17.5" cy="17" r="2"/><circle cx="8" cy="5" r="1.5"/>',
  hueso: '<path d="M7.5 9.5 14.5 16.5"/><path d="M8 11 5.6 13.4a2.4 2.4 0 1 1-3-3 2.4 2.4 0 1 1 3-3L8 5M16 13l2.4-2.4a2.4 2.4 0 1 1 3 3 2.4 2.4 0 1 1-3 3L16 19"/><path d="M8 5l3 3M13 16l3 3"/>',
  // Taller mecánico
  llave: '<path d="M15 4a5 5 0 0 0-4.6 6.9L4 17.3V20h2.7l6.4-6.4A5 5 0 0 0 20 9l-3 1-2-2 1-3z"/>',
  engranaje: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  auto: '<path d="M3 16v-3l2.2-5h13.6l2.2 5v3z"/><path d="M3 13h18"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  aceite: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
  bateria: '<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M7 7V5M17 7V5M6.5 13h4M14 13h4M16 11v4"/>',
  freno: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3a9 9 0 0 1 8 5"/>',
  diagnostico: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
  // Pastelería
  torta: '<path d="M4 20h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M4 15.5c2.7 1.6 5.3-1.6 8 0s5.3-1.6 8 0"/><path d="M12 11V7.5"/><path d="M12 4c.9.7.9 1.6 0 2.3-.9-.7-.9-1.6 0-2.3z"/>',
  cupcake: '<path d="M6 13h12l-1.5 8h-9z"/><path d="M5 13a3 3 0 0 1 2-5 5 5 0 0 1 10 0 3 3 0 0 1 2 5z"/>',
  galleta: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/><circle cx="10" cy="15" r="1" fill="currentColor"/><circle cx="15.5" cy="15" r="1" fill="currentColor"/>',
  trigo: '<path d="M12 21V8"/><path d="M12 8c-2-1-3-3-3-5 2 1 3 3 3 5zM12 8c2-1 3-3 3-5-2 1-3 3-3 5zM12 13c-2.5-.5-4-2.5-4-4.5 2.5.5 4 2.5 4 4.5zM12 13c2.5-.5 4-2.5 4-4.5-2.5.5-4 2.5-4 4.5zM12 18c-2.5-.5-4-2.5-4-4.5 2.5.5 4 2.5 4 4.5zM12 18c2.5-.5 4-2.5 4-4.5-2.5.5-4 2.5-4 4.5z"/>',
  batidor: '<path d="M12 14v7"/><path d="M12 14c-4 0-5-4.5-5-7.5a5 5 0 0 1 10 0c0 3-1 7.5-5 7.5z"/><path d="M12 14c-1.5 0-2-4-2-7.5S11 2 12 2s2 1 2 4.5-.5 7.5-2 7.5z"/>',
  // Redes
  whatsapp: '<path d="M4 20.5l1.4-4.2A8.5 8.5 0 1 1 8.6 19.4z"/><path d="M9 8.3c-.3 3.6 3.1 7 6.7 6.7l.8-1.6-2.1-1-1 .9a4.3 4.3 0 0 1-2.6-2.6l.9-1-1-2.1z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/>',
  facebook: '<path d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .4-1.5 1.5-1.5H18V3h-3c-3 0-4.5 1.8-4.5 4.5v2H8V13h2.5v8"/>',
  tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.6 2.4 4.5 5 4.8"/>',
};

/** Devuelve el SVG de un ícono (decorativo por defecto: aria-hidden). */
export function icono(nombre, { clase = '', titulo = '' } = {}) {
  const trazo = P[nombre];
  if (!trazo) return '';
  const a11y = titulo ? `role="img" aria-label="${titulo}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="ico ${clase}" viewBox="0 0 24 24" ${a11y}>${trazo}</svg>`;
}

export const ICONOS = Object.keys(P);
