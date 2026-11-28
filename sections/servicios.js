// Servicios: nombre, descripción, precio CLP ("desde $X") y duración opcionales.
// datos: {
//   presentacion: 'tarjetas' | 'pizarra' | 'placas' | 'orden' | 'carta',
//   titulo, intro, nota,
//   items: [{ nombre, descripcion, precio?, precioDesde?, duracionMin?, icono?, destacado? }],
//   orden: { titulo, columnas: [trabajo, tiempo, valor], sello }   // solo presentacion 'orden'
// }
// Presentaciones:
//   tarjetas → grilla de tarjetas con ícono (genérica, sirve para cualquier rubro)
//   pizarra  → tablero de letras blancas sobre fieltro, con línea de puntos hasta el precio
//   placas   → placas de collar con argolla (rubros de mascotas)
//   orden    → hoja de orden de trabajo impresa, en tabla (talleres, servicios técnicos)
//   carta    → carta de pastelería/café centrada con borde de blonda
import { esc, cx, formatoCLP } from '../core/util.js';
import { icono } from '../core/iconos.js';
import { cabecera, seccion } from '../core/bloques.js';

export const duracion = (min) => {
  if (!min) return '';
  const h = Math.floor(min / 60), m = min % 60;
  return [h ? `${h} h` : '', m ? `${m} min` : ''].filter(Boolean).join(' ');
};

const precioTexto = (s, ui) =>
  s.precio ? formatoCLP(s.precio) : s.precioDesde ? `${ui.desde} ${formatoCLP(s.precioDesde)}` : '';

function tarjetas(d, { t, ui }) {
  const items = d.items.map((s) => {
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
  return `<ul class="grilla grilla--servicios">${items}</ul>`;
}

function pizarra(d, { t, ui }) {
  const filas = d.items.map((s) => `<li class="pizarra__fila">
      <h3 class="pizarra__nombre">${esc(t(s.nombre))}</h3>
      <span class="pizarra__puntos" aria-hidden="true"></span>
      <span class="pizarra__precio">${esc(precioTexto(s, ui))}</span>
      ${s.descripcion || s.duracionMin ? `<p class="pizarra__detalle">${esc(t(s.descripcion))}${s.duracionMin ? ` <span>${esc(duracion(s.duracionMin))}</span>` : ''}</p>` : ''}
    </li>`).join('');
  return `<div class="pizarra"><ul class="pizarra__lista">${filas}</ul></div>`;
}

function placas(d, { t, ui }) {
  const items = d.items.map((s) => `<li class="placa">
      <h3 class="placa__nombre">${esc(t(s.nombre))}</h3>
      ${s.descripcion ? `<p class="placa__desc">${esc(t(s.descripcion))}</p>` : ''}
      <p class="placa__pie">
        <span class="placa__precio">${esc(precioTexto(s, ui))}</span>
        ${s.duracionMin ? `<span class="placa__tiempo"><span class="sr">${esc(ui.duracion)}:</span>${esc(duracion(s.duracionMin))}</span>` : ''}
      </p>
    </li>`).join('');
  return `<ul class="placas">${items}</ul>`;
}

function orden(d, { t, ui }) {
  const o = d.orden || {};
  const [cTrabajo, cTiempo, cValor] = (o.columnas || ['Trabajo', ui.duracion, 'Valor']).map(t);
  const filas = d.items.map((s) => `<tr>
      <th scope="row"><span class="orden__trabajo">${esc(t(s.nombre))}</span>${s.descripcion ? `<span class="orden__desc">${esc(t(s.descripcion))}</span>` : ''}</th>
      <td class="orden__tiempo">${esc(duracion(s.duracionMin) || '—')}</td>
      <td class="orden__valor">${s.precioDesde && !s.precio ? `<span class="orden__desde">${esc(ui.desde)}</span> ${formatoCLP(s.precioDesde)}` : esc(precioTexto(s, ui))}</td>
    </tr>`).join('');
  return `<div class="orden">
    <div class="orden__cabeza">
      <p class="orden__titulo">${esc(t(o.titulo) || 'Orden de trabajo')}</p>
      ${o.sello ? `<p class="orden__sello">${esc(t(o.sello))}</p>` : ''}
    </div>
    <table class="orden__tabla">
      <caption class="sr">${esc(t(d.titulo))}</caption>
      <thead><tr><th scope="col">${esc(cTrabajo)}</th><th scope="col">${esc(cTiempo)}</th><th scope="col">${esc(cValor)}</th></tr></thead>
      <tbody>${filas}</tbody>
    </table>
  </div>`;
}

function carta(d, { t, ui }) {
  const items = d.items.map((s) => `<li class="carta__item">
      <h3 class="carta__nombre">${esc(t(s.nombre))}</h3>
      ${s.descripcion ? `<p class="carta__desc">${esc(t(s.descripcion))}</p>` : ''}
      <p class="carta__precio">${esc(precioTexto(s, ui))}</p>
    </li>`).join('');
  return `<div class="carta"><ul class="carta__lista">${items}</ul></div>`;
}

const PRESENTACIONES = { tarjetas, pizarra, placas, orden, carta };

export function render(d, ctx) {
  if (!d?.items?.length) return '';
  const { t, id } = ctx;
  const tipo = PRESENTACIONES[d.presentacion] ? d.presentacion : 'tarjetas';
  return seccion(
    { id, tipo: 'servicios', clase: `servicios--${tipo}`, etiqueta: d.titulo ? `aria-labelledby="${id}-titulo"` : '' },
    `${cabecera(d, ctx, `${id}-titulo`)}
    ${PRESENTACIONES[tipo](d, ctx)}
    ${d.nota ? `<p class="sec__nota">${esc(t(d.nota))}</p>` : ''}`,
  );
}
