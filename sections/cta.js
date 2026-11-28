// Banda CTA: llamado a la acción final.
// datos: { titulo, texto, botones: [{ texto, accion?, href?, estilo? }] }
import { esc } from '../core/util.js';
import { boton, seccion } from '../core/bloques.js';

export function render(d, ctx) {
  if (!d?.titulo) return '';
  const { t, id } = ctx;
  const botones = (d.botones || []).slice(0, 2)
    .map((b, i) => boton({ estilo: i ? 'contorno' : 'invertido', ...b }, ctx)).join('');
  return seccion(
    { id, tipo: 'cta', etiqueta: `aria-labelledby="${id}-titulo"` },
    `<div class="cta">
      <h2 id="${id}-titulo" class="cta__titulo">${esc(t(d.titulo))}</h2>
      ${d.texto ? `<p class="cta__texto">${esc(t(d.texto))}</p>` : ''}
      ${botones ? `<div class="acciones">${botones}</div>` : ''}
    </div>`,
  );
}
