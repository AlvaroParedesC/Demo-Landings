// Modo demo (config.demo === true): franja superior + selector flotante de rubro.
// Con demo: false no se renderiza nada de esto.
import { esc, enlaceWhatsApp } from './util.js';
import { icono } from './iconos.js';

export function franja({ ui, t }, contacto) {
  return `<div class="demo-franja" role="note">
    <p>${esc(ui.demoFranja)} <a href="${esc(enlaceWhatsApp(contacto.whatsapp, t(contacto.mensaje)))}" target="_blank" rel="noopener">${esc(ui.demoCta)}</a></p>
  </div>`;
}

export function selector({ ui, lang }, rubros, actual) {
  const ops = Object.entries(rubros)
    .map(([clave, r]) => `<option value="${esc(clave)}"${clave === actual ? ' selected' : ''}>${esc(r.etiqueta[lang] || r.etiqueta.es)}</option>`)
    .join('');
  return `<div class="demo-selector">
    <label for="demo-rubro">${icono('brillo')}<span>${esc(ui.demoSelector)}</span></label>
    <select id="demo-rubro">${ops}</select>
  </div>`;
}

export function montarSelector(raiz, alCambiar) {
  raiz.querySelector('#demo-rubro')?.addEventListener('change', (e) => alCambiar(e.target.value));
}
