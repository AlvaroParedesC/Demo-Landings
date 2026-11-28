// Hero: título, subtítulo, imagen o fondo y 1–2 botones.
// datos: { variante: 'cubre'|'dividido'|'centrado', rotulo, titulo, subtitulo, imagen, botones[], destacados[] }
import { esc } from '../core/util.js';
import { icono } from '../core/iconos.js';
import { boton, imagen } from '../core/bloques.js';

export function render(d, ctx) {
  if (!d?.titulo) return '';
  const { t } = ctx;
  const variante = d.variante || 'dividido';
  const botones = (d.botones || []).slice(0, 2).map((b, i) => boton({ estilo: i ? 'secundario' : 'primario', ...b }, ctx)).join('');
  const destacados = (d.destacados || []).length
    ? `<ul class="hero__destacados">${d.destacados.map((x) => `<li>${icono('check')}<span>${esc(t(x))}</span></li>`).join('')}</ul>`
    : '';
  const sizes = variante === 'dividido' ? '(min-width: 60em) 50vw, 100vw' : '100vw';
  const media = d.imagen?.src
    ? `<div class="hero__media">${imagen(d.imagen, ctx, { clase: 'hero__img', prioridad: true, sizes })}</div>`
    : '<div class="hero__media hero__media--gradiente" aria-hidden="true"></div>';

  return `<section id="inicio" class="sec sec--hero hero--${variante}" aria-labelledby="hero-titulo">
    ${media}
    <div class="contenedor hero__contenido">
      ${d.rotulo ? `<p class="rotulo">${esc(t(d.rotulo))}</p>` : ''}
      <h1 id="hero-titulo" class="hero__titulo">${esc(t(d.titulo))}</h1>
      ${d.subtitulo ? `<p class="hero__subtitulo">${esc(t(d.subtitulo))}</p>` : ''}
      ${botones ? `<div class="acciones">${botones}</div>` : ''}
      ${destacados}
    </div>
  </section>`;
}
