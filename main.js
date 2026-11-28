// Motor de la landing: carga la config del rubro, aplica tema + SEO + idioma
// y renderiza las secciones activas en el orden definido en config.secciones.
import { rubros, rubroPorDefecto, contactoDemo, analitica } from './config/index.js';
import { iniciarAnalitica } from './core/analitica.js';
import { UI, elegirIdioma, guardarIdioma, crearTraductor } from './core/i18n.js';
import { aplicarTema } from './core/tema.js';
import { aplicarSEO } from './core/seo.js';
import * as demo from './core/demo.js';
import * as encabezado from './sections/encabezado.js';
import * as hero from './sections/hero.js';
import * as servicios from './sections/servicios.js';
import * as reserva from './sections/reserva.js';
import * as galeria from './sections/galeria.js';
import * as equipo from './sections/equipo.js';
import * as testimonios from './sections/testimonios.js';
import * as horario from './sections/horario.js';
import * as faq from './sections/faq.js';
import * as cta from './sections/cta.js';
import * as footer from './sections/footer.js';

// Para agregar un tipo de sección nuevo: crea sections/<tipo>.js con render() (y montar() si
// necesita comportamiento) y regístralo aquí.
const TIPOS = { hero, servicios, reserva, galeria, equipo, testimonios, horario, faq, cta, footer };

const app = document.getElementById('app');
const params = new URLSearchParams(location.search);
const estado = { clave: null, cfg: null, lang: null };

function cargar(clave) {
  const valida = rubros[clave] ? clave : rubroPorDefecto;
  estado.clave = valida;
  estado.cfg = rubros[valida].config;
}

/** Secciones que efectivamente se muestran: activas, de un tipo conocido y con id único. */
function seccionesActivas(cfg) {
  const usados = new Set();
  return (cfg.secciones || [])
    .filter((s) => s.activo !== false && TIPOS[s.tipo])
    .map((s) => {
      let id = s.id || s.tipo;
      while (usados.has(id)) id += '-2';
      usados.add(id);
      return { ...s, id };
    });
}

function contexto() {
  const { cfg, lang } = estado;
  const ctx = {
    cfg, lang,
    t: crearTraductor(lang, cfg.idiomas?.[0] || 'es'),
    ui: UI[lang] || UI.es,
    demo: cfg.demo === true,
    secciones: [],
    cambiarIdioma,
  };
  ctx.secciones = seccionesActivas(cfg).map((s) => ({ ...s, html: TIPOS[s.tipo].render(s.datos, { ...ctx, id: s.id }) }))
    .filter((s) => s.html); // secciones vacías no se renderizan ni aparecen en el menú
  return ctx;
}

function render({ prerenderizado = false } = {}) {
  const { cfg } = estado;
  const ctx = contexto();
  aplicarTema(cfg.tema);
  aplicarSEO(cfg, ctx);

  if (!prerenderizado) {
    const cuerpo = ctx.secciones.filter((s) => s.tipo !== 'footer').map((s) => s.html).join('');
    const pie = ctx.secciones.find((s) => s.tipo === 'footer')?.html || '';
    app.innerHTML = [
      ctx.demo ? demo.franja(ctx, contactoDemo) : '',
      cfg.encabezado === false ? '' : encabezado.render(null, ctx),
      `<main id="contenido" tabindex="-1">${cuerpo}</main>`,
      pie,
      ctx.demo ? demo.selector(ctx, rubros, estado.clave) : '',
    ].join('');
  }

  // Comportamiento (también sobre HTML exportado/prerenderizado)
  const enc = app.querySelector('.encabezado');
  if (enc) encabezado.montar(enc, null, ctx);
  for (const s of ctx.secciones) {
    const el = document.getElementById(s.id);
    if (el && TIPOS[s.tipo].montar) TIPOS[s.tipo].montar(el, s.datos, { ...ctx, id: s.id });
  }
  if (ctx.demo) demo.montarSelector(app, cambiarRubro);
  document.querySelector('.skip')?.replaceChildren(ctx.ui.saltar);
}

function actualizarURL(clave, valor) {
  const u = new URL(location.href);
  if (valor) u.searchParams.set(clave, valor); else u.searchParams.delete(clave);
  history.replaceState(null, '', u);
}

// Volver a renderizar reemplaza todo el DOM: conservamos la posición de lectura y devolvemos
// el foco sin que el navegador desplace la página (el encabezado es sticky y focus() lo "acerca").
function renderEnSuLugar() {
  const y = scrollY;
  render();
  scrollTo({ top: y, behavior: 'instant' });
}

function cambiarIdioma(lang) {
  if (lang === estado.lang) return;
  estado.lang = lang;
  guardarIdioma(lang);
  actualizarURL('lang', lang === estado.cfg.idiomas[0] ? '' : lang);
  renderEnSuLugar();
  app.querySelector(`[data-idioma="${lang}"]`)?.focus({ preventScroll: true });
}

function cambiarRubro(clave) {
  cargar(clave);
  estado.lang = elegirIdioma(estado.cfg.idiomas);
  actualizarURL('rubro', clave === rubroPorDefecto ? '' : clave);
  render();
  scrollTo({ top: 0, behavior: 'instant' }); // otro negocio: se empieza a leer desde arriba
  app.querySelector('#demo-rubro')?.focus({ preventScroll: true });
}

async function iniciar() {
  const pre = app.dataset.prerender; // "clave|lang" si el HTML fue exportado
  const [preClave, preLang] = (pre || '').split('|');
  cargar(params.get('rubro') || preClave || rubroPorDefecto);
  estado.lang = elegirIdioma(estado.cfg.idiomas);
  render({ prerenderizado: Boolean(pre) && preClave === estado.clave && preLang === estado.lang });
  app.removeAttribute('aria-busy');
  iniciarAnalitica(analitica);
  if (params.has('exportar')) (await import('./core/exportar.js')).exportar(estado);
}

iniciar().catch((e) => {
  console.error(e);
  app.innerHTML = '<p class="error-carga">No se pudo cargar la configuración. Revisa la consola del navegador.</p>';
});
