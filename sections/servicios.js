// Servicios: tarjetas con nombre, descripción, precio CLP ("desde $X") y duración opcionales.
// datos: { rotulo, titulo, intro, items: [{ nombre, descripcion, precio?, precioDesde?, duracionMin?, icono?, destacado? }], nota }
import { esc, cx, formatoCLP } from '../core/util.js';
import { icono } from '../core/iconos.js';
import { cabecera, seccion } from '../core/bloques.js';

export const duracion = (min, lang) => {
  if (!min) return '';
  const h = Math.floor(min / 60), m = min % 60;
  return [h ? `${h} h` : '', m ? `${m} min` : ''].filter(Boolean).join(' ');
};

export function render(d, ctx) {
  if (!d?.items?.length) return '';
  const { t, ui, id } = ctx;
  const tarjetas = d.items.map((s) => {
    const precio = s.precio
      ? `<span class="servicio__precio">${formatoCLP(s.precio)}</span>`
      : s.precioDesde ? `<span class="servicio__precio"><small>${esc(ui.desde)}</small> ${formatoCLP(s.precioDesde)}</span>` : '';
    const dur = s.duracionMin
      ? `<span class="servicio__duracion">${icono('reloj')}<span class="sr">${esc(ui.duracion)}:</span> ${duracion(s.duracionMin)}</span>`
      : '';
    return `<li class="${cx('tarjeta', 'servicio', s.destacado && 'servicio--destacado')}">
      ${s.icono ? `<span class="servicio__ico">${icono(s.icono)}</span>` : ''}
      <h3 class="servicio__nombre">${esc(t(s.nombre))}</h3>
      ${s.descripcion ? `<p class="servicio__desc">${esc(t(s.descripcion))}</p>` : ''}
      ${precio || dur ? `<p class="servicio__meta">${precio}${dur}</p>` : ''}
    </li>`;
  }).join('');
  return seccion(
    { id, tipo: 'servicios', etiqueta: d.titulo ? `aria-labelledby="${id}-titulo"` : '' },
    `${cabecera(d, ctx, `${id}-titulo`)}
    <ul class="grilla grilla--servicios">${tarjetas}</ul>
    ${d.nota ? `<p class="sec__nota">${esc(t(d.nota))}</p>` : ''}`,
  );
}
