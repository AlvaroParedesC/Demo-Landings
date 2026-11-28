// Encabezado fijo: nombre/logo, menú hacia las secciones activas, selector de idioma y CTA.
import { esc } from '../core/util.js';
import { icono } from '../core/iconos.js';
import { boton } from '../core/bloques.js';

const CON_MENU = ['servicios', 'galeria', 'equipo', 'testimonios', 'horario', 'faq'];

// En pantallas chicas el botón "Reservar" del encabezado se oculta: lo agregamos al menú.
function reservaMovil({ secciones, t, ui }) {
  const r = secciones.find((s) => s.tipo === 'reserva');
  return r && !r.menu ? [`<li class="solo-movil"><a href="#${esc(r.id)}">${esc(ui.menuSecciones.reserva)}</a></li>`] : [];
}

export function render(_d, ctx) {
  const { cfg, t, ui, lang } = ctx;
  const n = cfg.negocio;
  const enlaces = ctx.secciones
    .filter((s) => s.menu !== false && (s.menu || CON_MENU.includes(s.tipo)))
    .map((s) => `<li><a href="#${esc(s.id)}">${esc(t(s.menu) || ui.menuSecciones[s.tipo] || s.tipo)}</a></li>`)
    .concat(reservaMovil(ctx))
    .join('');
  const idiomas = cfg.idiomas?.length > 1
    ? `<div class="idiomas" role="group" aria-label="${esc(ui.idioma)}">${cfg.idiomas
        .map((l) => `<button type="button" class="idiomas__btn" data-idioma="${l}" lang="${l}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`)
        .join('')}</div>`
    : '';
  const reserva = ctx.secciones.find((s) => s.tipo === 'reserva');
  const cta = cfg.encabezado?.boton
    ? boton(cfg.encabezado.boton, ctx, 'btn--chico')
    : reserva ? boton({ texto: reserva.menu || ui.menuSecciones.reserva, href: `#${reserva.id}`, icono: 'calendario' }, ctx, 'btn--chico') : '';

  return `<header class="encabezado">
    <div class="contenedor encabezado__fila">
      <a class="marca" href="#inicio">
        ${n.logo ? `<img class="marca__logo" src="${esc(n.logo)}" alt="" width="36" height="36">` : `<span class="marca__ico">${icono(cfg.tema?.iconoMarca || 'brillo')}</span>`}
        <span class="marca__nombre">${esc(n.nombre)}</span>
      </a>
      <nav class="nav" aria-label="${esc(ui.navegacion)}">
        <button type="button" class="nav__toggle" aria-expanded="false" aria-controls="nav-lista">
          ${icono('menu')}<span class="sr">${esc(ui.menu)}</span>
        </button>
        <ul id="nav-lista" class="nav__lista">${enlaces}</ul>
      </nav>
      ${idiomas}
      ${cta}
    </div>
  </header>`;
}

export function montar(el, _d, ctx) {
  const toggle = el.querySelector('.nav__toggle');
  const lista = el.querySelector('.nav__lista');
  const cerrar = () => { toggle.setAttribute('aria-expanded', 'false'); };
  toggle?.addEventListener('click', () => {
    const abierto = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!abierto));
    if (!abierto) lista.querySelector('a')?.focus();
  });
  lista?.addEventListener('click', (e) => { if (e.target.closest('a')) cerrar(); });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') { cerrar(); toggle.focus(); }
  });
  el.querySelectorAll('[data-idioma]').forEach((b) =>
    b.addEventListener('click', () => ctx.cambiarIdioma(b.dataset.idioma)),
  );
}
