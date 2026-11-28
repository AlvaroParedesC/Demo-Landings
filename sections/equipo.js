// Equipo: personas con foto (o monograma si no hay), nombre, rol y bio corta.
// datos: { rotulo, titulo, intro, personas: [{ nombre, rol, foto?, bio? }] }
import { esc } from '../core/util.js';
import { cabecera, imagen, seccion } from '../core/bloques.js';

const iniciales = (nombre) => nombre.split(/\s+/).slice(0, 2).map((p) => p[0]).join('').toUpperCase();

export function render(d, ctx) {
  if (!d?.personas?.length) return '';
  const { t, id } = ctx;
  const personas = d.personas.map((p) => `<li class="persona">
      ${p.foto?.src
        ? imagen({ alt: '', ...p.foto }, ctx, { clase: 'persona__foto', sizes: '12rem' })
        : `<span class="persona__foto persona__monograma" aria-hidden="true">${esc(iniciales(p.nombre))}</span>`}
      <h3 class="persona__nombre">${esc(p.nombre)}</h3>
      <p class="persona__rol">${esc(t(p.rol))}</p>
      ${p.bio ? `<p class="persona__bio">${esc(t(p.bio))}</p>` : ''}
    </li>`).join('');
  return seccion(
    { id, tipo: 'equipo', etiqueta: d.titulo ? `aria-labelledby="${id}-titulo"` : '' },
    `${cabecera(d, ctx, `${id}-titulo`)}<ul class="grilla grilla--equipo">${personas}</ul>`,
  );
}
