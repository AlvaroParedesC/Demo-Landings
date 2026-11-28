// Horario y ubicación: tabla semanal desde config.agenda.horario, indicador "Abierto ahora"
// (en la zona horaria del negocio) y mapa embebido que se carga solo al pedirlo
// (mejor rendimiento y sin cookies de terceros hasta que el usuario lo decide).
// datos: { rotulo, titulo, intro, nota, mapa: { consulta?, embedUrl?, cargarAlInicio? } }
import { esc, plantilla, ahoraEn, aMinutos, CLAVES_DIA } from '../core/util.js';
import { icono } from '../core/iconos.js';
import { cabecera, seccion } from '../core/bloques.js';

const ORDEN = [1, 2, 3, 4, 5, 6, 0]; // lunes → domingo

/** Estado actual: { abierto, texto } */
export function estadoAhora(cfg, ui) {
  const horario = cfg.agenda?.horario || {};
  const zona = cfg.agenda?.zonaHoraria || 'America/Santiago';
  const { dia, minutos, iso } = ahoraEn(zona);
  const cerradoHoy = (cfg.agenda?.diasCerrados || []).includes(iso);
  const hoy = cerradoHoy ? [] : horario[CLAVES_DIA[dia]] || [];
  const rango = hoy.find(([a, c]) => minutos >= aMinutos(a) && minutos < aMinutos(c));
  if (rango) return { abierto: true, texto: `${ui.abierto}. ${plantilla(ui.cierraA, { h: rango[1] })}.` };
  // Próxima apertura: hoy más tarde o los próximos 7 días.
  const masTarde = hoy.find(([a]) => aMinutos(a) > minutos);
  if (masTarde) return { abierto: false, texto: `${ui.cerradoAhora}. ${plantilla(ui.abreA, { dia: ui.hoy, h: masTarde[0] })}.` };
  for (let k = 1; k <= 7; k++) {
    const d = (dia + k) % 7;
    const r = horario[CLAVES_DIA[d]];
    if (r?.length) {
      const nombre = k === 1 ? ui.manana : plantilla(ui.elDia, { dia: ui.diasFrase[d] });
      return { abierto: false, texto: `${ui.cerradoAhora}. ${plantilla(ui.abreA, { dia: nombre, h: r[0][0] })}.` };
    }
  }
  return { abierto: false, texto: ui.cerradoAhora };
}

function urlMapa(m, n) {
  if (m.embedUrl) return m.embedUrl;
  const q = encodeURIComponent(m.consulta || `${n.direccion}, ${n.comuna}, Chile`);
  return `https://www.google.com/maps?q=${q}&output=embed`;
}

export function render(d, ctx) {
  const { cfg, t, ui, id } = ctx;
  const horario = cfg.agenda?.horario;
  if (!horario) return '';
  const n = cfg.negocio;
  const hoy = ahoraEn(cfg.agenda?.zonaHoraria).dia;
  const filas = ORDEN.map((i) => {
    const r = horario[CLAVES_DIA[i]];
    const horas = r?.length ? r.map(([a, c]) => `${a}–${c}`).join(` ${ui.y} `) : ui.cerrado;
    return `<tr${i === hoy ? ' class="es-hoy" aria-current="date"' : ''}><th scope="row">${esc(ui.dias[i])}</th><td>${esc(horas)}</td></tr>`;
  }).join('');
  const est = estadoAhora(cfg, ui);
  const m = d?.mapa;
  const consulta = encodeURIComponent(m?.consulta || `${n.direccion}, ${n.comuna}, Chile`);
  const mapa = m
    ? `<div class="mapa tarjeta" data-src="${esc(urlMapa(m, n))}" data-cargar="${m.cargarAlInicio ? '1' : ''}">
        <div class="mapa__fachada">
          ${icono('pin', { clase: 'mapa__pin' })}
          <p class="mapa__direccion"><strong>${esc(n.direccion)}</strong><br>${esc(n.comuna)}</p>
          <button type="button" class="btn btn--secundario btn--chico mapa__cargar">${esc(ui.cargarMapa)}</button>
          <p class="mapa__aviso">${esc(ui.avisoMapa)}</p>
        </div>
      </div>`
    : '';
  return seccion(
    { id, tipo: 'horario', etiqueta: d?.titulo ? `aria-labelledby="${id}-titulo"` : '' },
    `${cabecera(d || {}, ctx, `${id}-titulo`)}
    <div class="horario">
      <div class="horario__tabla tarjeta">
        <p class="estado ${est.abierto ? 'estado--abierto' : 'estado--cerrado'}"><span class="estado__punto" aria-hidden="true"></span>${esc(est.texto)}</p>
        <table>
          <caption class="sr">${esc(ui.horas)}</caption>
          <thead class="sr"><tr><th scope="col">${esc(ui.dia)}</th><th scope="col">${esc(ui.horas)}</th></tr></thead>
          <tbody>${filas}</tbody>
        </table>
        ${d?.nota ? `<p class="sec__nota">${esc(t(d.nota))}</p>` : ''}
        <p class="horario__acciones">
          <a class="enlace" href="https://www.google.com/maps/search/?api=1&amp;query=${consulta}" target="_blank" rel="noopener">${icono('pin')}${esc(ui.abrirMapa)}</a>
        </p>
      </div>
      ${mapa}
    </div>`,
  );
}

export function montar(el, _d, { ui }) {
  const caja = el.querySelector('.mapa');
  if (!caja) return;
  const cargar = () => {
    const f = document.createElement('iframe');
    Object.assign(f, { src: caja.dataset.src, title: ui.tituloMapa, loading: 'lazy', referrerPolicy: 'no-referrer-when-downgrade' });
    f.className = 'mapa__iframe';
    caja.replaceChildren(f);
  };
  if (caja.dataset.cargar) cargar();
  else caja.querySelector('.mapa__cargar').addEventListener('click', cargar);
}
