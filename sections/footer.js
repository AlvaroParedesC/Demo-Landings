// Footer: datos de contacto, redes y botón flotante de WhatsApp (activable).
// datos: { texto?, whatsappFlotante?: true, mensajeWhatsApp?, creditos? }
import { esc, enlaceWhatsApp, soloDigitos } from '../core/util.js';
import { icono } from '../core/iconos.js';

const REDES = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok' };

export function render(d = {}, ctx) {
  const { cfg, t, ui } = ctx;
  const n = cfg.negocio;
  const redes = Object.entries(n.redes || {}).filter(([, url]) => url);
  const contacto = [
    n.direccion && `<li>${icono('pin')}<span>${esc(n.direccion)}, ${esc(n.comuna)}</span></li>`,
    n.telefono && `<li>${icono('telefono')}<a href="tel:+${soloDigitos(n.telefono)}">${esc(n.telefono)}</a></li>`,
    n.whatsapp && `<li>${icono('whatsapp')}<a href="${enlaceWhatsApp(n.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a></li>`,
    n.email && `<li>${icono('mail')}<a href="mailto:${esc(n.email)}">${esc(n.email)}</a></li>`,
  ].filter(Boolean).join('');
  const flotante = d.whatsappFlotante !== false && n.whatsapp
    ? `<a class="wa-flotante" href="${esc(enlaceWhatsApp(n.whatsapp, t(d.mensajeWhatsApp)))}" target="_blank" rel="noopener" aria-label="${esc(ui.escribenos)}">${icono('whatsapp')}</a>`
    : '';
  return `<footer class="pie">
    <div class="contenedor pie__grilla">
      <div class="pie__marca">
        <p class="pie__nombre">${esc(n.nombre)}</p>
        <p>${esc(t(d.texto) || t(n.eslogan))}</p>
      </div>
      <div>
        <h2 class="pie__titulo">${esc(ui.contacto)}</h2>
        <ul class="pie__lista">${contacto}</ul>
      </div>
      ${redes.length ? `<div>
        <h2 class="pie__titulo">${esc(ui.redes)}</h2>
        <ul class="pie__redes">${redes.map(([red, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(REDES[red] || red)}">${icono(red)}</a></li>`).join('')}</ul>
      </div>` : ''}
    </div>
    <div class="contenedor pie__legal">
      <p>© ${new Date().getFullYear()} ${esc(n.nombre)}. ${esc(ui.derechos)}</p>
      ${d.creditos ? `<p>${esc(t(d.creditos))}</p>` : ''}
    </div>
  </footer>${flotante}`;
}
