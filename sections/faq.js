// Preguntas frecuentes: acordeón con <details>/<summary> nativo
// (accesible por teclado y lector de pantalla sin JS). También genera JSON-LD FAQPage (core/seo.js).
// datos: { rotulo, titulo, intro, items: [{ pregunta, respuesta }], abrirPrimera? }
import { esc } from '../core/util.js';
import { icono } from '../core/iconos.js';
import { cabecera, seccion } from '../core/bloques.js';

export function render(d, ctx) {
  if (!d?.items?.length) return '';
  const { t, id } = ctx;
  const items = d.items.map((p, i) => `<details class="faq__item"${d.abrirPrimera && i === 0 ? ' open' : ''}>
      <summary class="faq__pregunta"><span>${esc(t(p.pregunta))}</span>${icono('derecha', { clase: 'faq__ico' })}</summary>
      <div class="faq__respuesta"><p>${esc(t(p.respuesta))}</p></div>
    </details>`).join('');
  return seccion(
    { id, tipo: 'faq', etiqueta: d.titulo ? `aria-labelledby="${id}-titulo"` : '' },
    `<div class="faq">${cabecera(d, ctx, `${id}-titulo`)}<div class="faq__lista">${items}</div></div>`,
  );
}
