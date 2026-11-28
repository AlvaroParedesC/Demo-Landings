import { icono } from './iconos.js';

// Aplica config.tema como variables CSS sobre <html> y avisa en consola
// si alguna combinación de colores no cumple el contraste WCAG AA (4.5:1).

const luminancia = (hex) => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contraste = (a, b) => {
  const [x, y] = [luminancia(a), luminancia(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

/** Blanco o casi negro, el que contraste más con el color dado. */
const textoSobre = (fondo) => (contraste(fondo, '#ffffff') >= contraste(fondo, '#111111') ? '#ffffff' : '#111111');

/** Mezcla dos colores hex (p = 0…1 del segundo). */
const mezclar = (a, b, p) => {
  const n = (h) => h.replace('#', '').match(/../g).map((x) => parseInt(x, 16));
  const [ca, cb] = [n(a), n(b)];
  return `#${ca.map((v, i) => Math.round(v + (cb[i] - v) * p).toString(16).padStart(2, '0')).join('')}`;
};

export function aplicarTema(tema = {}) {
  const c = { ...tema.colores };
  const raiz = document.documentElement;
  const oscuro = tema.estilo === 'oscuro';

  c.sobrePrimario ??= textoSobre(c.primario);
  c.sobreSecundario ??= textoSobre(c.secundario);
  c.superficie ??= mezclar(c.fondo, oscuro ? '#ffffff' : '#000000', oscuro ? 0.06 : 0.035);
  c.textoSuave ??= mezclar(c.texto, c.fondo, 0.3);
  c.borde ??= mezclar(c.texto, c.fondo, 0.82);
  // Color para texto de acento (enlaces, precios, rótulos): el primero que cumpla AA sobre el fondo.
  c.acento ??= [c.primario, c.secundario, c.texto].find((x) => contraste(x, c.fondo) >= 4.5 && contraste(x, c.superficie) >= 4.5);

  const vars = {
    '--c-primario': c.primario,
    '--c-sobre-primario': c.sobrePrimario,
    '--c-secundario': c.secundario,
    '--c-sobre-secundario': c.sobreSecundario,
    '--c-fondo': c.fondo,
    '--c-superficie': c.superficie,
    '--c-texto': c.texto,
    '--c-texto-suave': c.textoSuave,
    '--c-borde': c.borde,
    '--c-acento': c.acento,
    '--f-titulo': tema.fuentes?.titulo,
    '--f-cuerpo': tema.fuentes?.cuerpo,
    '--radio': tema.radio,
    '--peso-titulo': tema.pesoTitulo,
    '--tracking-titulo': tema.trackingTitulo,
  };
  for (const [k, v] of Object.entries(vars)) if (v) raiz.style.setProperty(k, v);

  // Atributos que activan variantes visuales en styles.css
  raiz.dataset.estilo = oscuro ? 'oscuro' : 'claro';
  raiz.dataset.deco = tema.decoracion || 'ninguna';
  raiz.dataset.tarjetas = tema.tarjetas || 'borde';
  raiz.dataset.titulos = tema.titulos || 'normal';
  raiz.style.colorScheme = oscuro ? 'dark' : 'light';

  upsertMeta('theme-color', c.fondo);
  faviconDesdeTema(tema.iconoMarca || 'brillo', c);
  cargarFuentes(tema.fuentes?.googleFonts);
  revisarContraste(c);
}

function upsertMeta(name, content) {
  let m = document.head.querySelector(`meta[name="${name}"]`);
  if (!m) { m = document.createElement('meta'); m.name = name; document.head.append(m); }
  m.content = content;
}

function cargarFuentes(familias) {
  const id = 'fuentes-google';
  document.getElementById(id)?.remove();
  if (!familias) return;
  if (!document.querySelector('link[href="https://fonts.gstatic.com"]')) {
    const pc = document.createElement('link');
    Object.assign(pc, { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: '' });
    document.head.append(pc);
  }
  const l = document.createElement('link');
  Object.assign(l, { id, rel: 'stylesheet', href: `https://fonts.googleapis.com/css2?${familias}&display=swap` });
  document.head.append(l);
}

function revisarContraste(c) {
  const pares = [
    ['texto / fondo', c.texto, c.fondo],
    ['texto / superficie', c.texto, c.superficie],
    ['texto suave / fondo', c.textoSuave, c.fondo],
    ['texto suave / superficie', c.textoSuave, c.superficie],
    ['botón primario', c.sobrePrimario, c.primario],
    ['botón secundario', c.sobreSecundario, c.secundario],
  ];
  const malos = pares
    .map(([n, a, b]) => [n, contraste(a, b)])
    .filter(([, r]) => r < 4.5);
  if (!c.acento) malos.push(['acento: ningún color de la paleta llega a 4.5:1 sobre el fondo', 0]);
  if (malos.length) {
    console.warn('[tema] Contraste bajo WCAG AA (mínimo 4.5:1):', malos.map(([n, r]) => `${n} → ${r.toFixed(2)}`).join(' · '));
  }
}

/** Favicon SVG generado con el ícono de marca y los colores del tema (si no hay uno propio). */
function faviconDesdeTema(nombre, c) {
  const l = document.head.querySelector('link[rel="icon"]');
  if (l?.dataset.propio) return;
  const trazo = icono(nombre).replace(/^<svg[^>]*>|<\/svg>$/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${c.primario}"/><g transform="translate(4 4)" fill="none" stroke="${c.sobrePrimario}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${trazo}</g></svg>`;
  if (l) l.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
