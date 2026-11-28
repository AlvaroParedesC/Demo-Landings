// Testimonios: en modo demo cada uno lleva el rótulo visible "Ejemplo".
// datos: { rotulo, titulo, intro, items: [{ texto, autor, detalle?, estrellas? }] }
import { esc } from '../core/util.js';
import { icono } from '../core/iconos.js';
import { cabecera, seccion } from '../core/bloques.js';

export function render(d, ctx) {
  if (!d?.items?.length) return '';
  const { t, ui, id, demo } = ctx;
  const items = d.items.map((x) => {
    const n = Math.max(0, Math.min(5, x.estrellas || 0));
    return `<li class="tarjeta testimonio">
      ${demo ? `<span class="insignia">${esc(ui.ejemplo)}</span>` : ''}
      ${n ? `<p class="testimonio__estrellas" role="img" aria-label="${n} / 5">${icono('estrella').repeat(n)}</p>` : ''}
      <blockquote class="testimonio__texto"><p>${esc(t(x.texto))}</p></blockquote>
      <p class="testimonio__autor"><strong>${esc(x.autor)}</strong>${x.detalle ? ` · ${esc(t(x.detalle))}` : ''}</p>
    </li>`;
  }).join('');
  return seccion(
    { id, tipo: 'testimonios', etiqueta: d.titulo ? `aria-labelledby="${id}-titulo"` : '' },
    `${cabecera(d, ctx, `${id}-titulo`)}
    ${demo ? `<p class="aviso-demo">${esc(ui.avisoTestimonios)}</p>` : ''}
    <ul class="grilla grilla--testimonios">${items}</ul>`,
  );
}
