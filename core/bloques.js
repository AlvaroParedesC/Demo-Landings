// Piezas de HTML reutilizadas por varias secciones.

import { esc, cx, enlaceWhatsApp, soloDigitos } from './util.js';
import { icono } from './iconos.js';

/** Encabezado estándar de sección: rótulo pequeño + h2 + bajada. */
export function cabecera(d, { t }, idTitulo) {
  if (!d.titulo) return '';
  return `<header class="sec__cabecera">
    ${d.rotulo ? `<p class="rotulo">${esc(t(d.rotulo))}</p>` : ''}
    <h2 id="${idTitulo}" class="sec__titulo">${esc(t(d.titulo))}</h2>
    ${d.intro ? `<p class="sec__intro">${esc(t(d.intro))}</p>` : ''}
  </header>`;
}

/** Resuelve el destino de un botón según su acción. */
export function destino(b, { cfg, t }) {
  const n = cfg.negocio;
  switch (b.accion) {
    case 'whatsapp': return { href: enlaceWhatsApp(n.whatsapp, t(b.mensaje) || ''), externo: true, icono: 'whatsapp' };
    case 'llamar': return { href: `tel:+${soloDigitos(n.telefono)}`, icono: 'telefono' };
    case 'email': return { href: `mailto:${n.email}`, icono: 'mail' };
    default: return { href: b.href || '#reserva' };
  }
}

/** Botón/enlace con estilo. b = { texto, accion?, href?, estilo?, icono? } */
export function boton(b, ctx, extra = '') {
  const dest = destino(b, ctx);
  const ico = b.icono === false ? '' : icono(b.icono || dest.icono || '');
  const ext = dest.externo ? ' target="_blank" rel="noopener"' : '';
  return `<a class="${cx('btn', `btn--${b.estilo || 'primario'}`, extra)}" href="${esc(dest.href)}"${ext}>${ico}<span>${esc(ctx.t(b.texto))}</span></a>`;
}

/** <img> con dimensiones (evita saltos de layout), lazy por defecto y srcset opcional. */
export function imagen(img, { t }, { clase = '', prioridad = false, sizes = '100vw' } = {}) {
  if (!img?.src) return '';
  const carga = prioridad ? 'fetchpriority="high"' : 'loading="lazy"';
  const srcset = img.srcset ? ` srcset="${esc(img.srcset)}" sizes="${esc(img.sizes || sizes)}"` : '';
  const dims = img.ancho && img.alto ? ` width="${img.ancho}" height="${img.alto}"` : '';
  // posicion: punto focal al recortar con object-fit, ej. '50% 25%' para no cortar caras.
  const pos = img.posicion ? ` style="object-position:${esc(img.posicion)}"` : '';
  return `<img class="${clase}" src="${esc(img.src)}"${srcset} alt="${esc(t(img.alt) || '')}"${dims}${pos} ${carga} decoding="async">`;
}

/** Envoltorio común de una sección. */
export const seccion = ({ id, tipo, clase = '', etiqueta = '' }, interior) =>
  `<section id="${esc(id)}" class="${cx('sec', `sec--${tipo}`, clase)}" ${etiqueta}><div class="contenedor">${interior}</div></section>`;
