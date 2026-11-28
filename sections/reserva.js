// Reserva / contacto: formulario con campos definidos en la config, validación accesible
// y salida a WhatsApp (wa.me con el mensaje escrito) o a correo (mailto).
//
// datos: {
//   salida: 'whatsapp' | 'mailto', boton, asunto, saludo?, mensaje?, whatsapp?, email?,
//   campos: [{ id, tipo: 'texto'|'telefono'|'email'|'select'|'fecha'|'hora'|'textarea',
//              label, requerido?, ayuda?, placeholder?, opciones?: 'servicios' | [...], min? }]
// }
// Las reglas de agenda (días cerrados, horario, bloques) vienen de config.agenda.
import {
  esc, plantilla, enlaceWhatsApp, soloDigitos, ahoraEn, diaDeSemana, sumarDias,
  aMinutos, aHHMM, CLAVES_DIA, formatoCLP,
} from '../core/util.js';
import { icono } from '../core/iconos.js';
import { cabecera, seccion } from '../core/bloques.js';

const TIPOS_INPUT = { texto: 'text', telefono: 'tel', email: 'email', fecha: 'date' };
const AUTOCOMPLETAR = { telefono: 'tel', email: 'email' };

// ---------- Agenda ----------
export function reglasAgenda(cfg) {
  const a = cfg.agenda || {};
  const zona = a.zonaHoraria || 'America/Santiago';
  const ahora = ahoraEn(zona);
  return {
    ...a,
    zona,
    ahora,
    bloque: a.bloqueMin || 30,
    margen: a.margenMin ?? 60,
    minDias: a.anticipacionMinDias || 0,
    min: sumarDias(ahora.iso, a.anticipacionMinDias || 0),
    max: sumarDias(ahora.iso, a.anticipacionDias || 30),
    rangos: (iso) => {
      if ((a.diasCerrados || []).includes(iso)) return [];
      return a.horario?.[CLAVES_DIA[diaDeSemana(iso)]] || [];
    },
  };
}

export function horasDisponibles(iso, ag) {
  const desde = iso === ag.ahora.iso ? ag.ahora.minutos + ag.margen : 0;
  const horas = [];
  for (const [abre, cierra] of ag.rangos(iso)) {
    for (let m = aMinutos(abre); m + ag.bloque <= aMinutos(cierra); m += ag.bloque) {
      if (m >= desde) horas.push(aHHMM(m));
    }
  }
  return horas;
}

// ---------- Render ----------
function opcionesSelect(c, ctx) {
  const { t, cfg, ui } = ctx;
  let ops = c.opciones;
  if (ops === 'servicios') {
    const items = cfg.secciones.find((s) => s.tipo === 'servicios')?.datos?.items || [];
    ops = items.map((s) => {
      const nombre = t(s.nombre);
      const precio = s.precio || s.precioDesde;
      return { valor: nombre, texto: precio ? `${nombre} (${s.precioDesde ? `${ui.desde} ` : ''}${formatoCLP(precio)})` : nombre };
    });
  }
  return [`<option value="">${esc(ui.elegir)}</option>`]
    .concat((ops || []).map((o) => {
      const valor = typeof o === 'object' && 'valor' in o ? o.valor : t(o);
      const texto = typeof o === 'object' && 'texto' in o ? t(o.texto) : t(o);
      return `<option value="${esc(valor)}">${esc(texto)}</option>`;
    }))
    .join('');
}

function ayudaFecha(ag, ui) {
  const cerrados = CLAVES_DIA.map((d, i) => (!ag.horario?.[d]?.length ? ui.diasFrase[i] : null)).filter(Boolean);
  return cerrados.length ? `${ui.cerrado}: ${cerrados.join(', ')}.` : '';
}

function campo(c, ctx, ag) {
  const { t, ui } = ctx;
  const fid = `f-${c.id}`;
  const ayuda = t(c.ayuda) || (c.tipo === 'fecha' ? ayudaFecha(ag, ui) : '');
  const describe = [ayuda && `${fid}-ayuda`, `${fid}-error`].filter(Boolean).join(' ');
  const comun = `id="${fid}" name="${esc(c.id)}" aria-describedby="${describe}"${c.requerido ? ' required' : ''}`;
  const ph = c.placeholder ? ` placeholder="${esc(t(c.placeholder))}"` : '';
  let control;
  if (c.tipo === 'select') control = `<select ${comun}>${opcionesSelect(c, ctx)}</select>`;
  else if (c.tipo === 'hora') control = `<select ${comun} data-hora><option value="">${esc(ui.eligeFecha)}</option></select>`;
  else if (c.tipo === 'textarea') control = `<textarea ${comun} rows="4"${ph}></textarea>`;
  else {
    const extra = c.tipo === 'fecha' ? ` min="${ag.min}" max="${ag.max}"` : '';
    const auto = c.autocompletar || AUTOCOMPLETAR[c.tipo] || (c.id === 'nombre' ? 'name' : 'off');
    const modo = c.tipo === 'telefono' ? ' inputmode="tel"' : '';
    control = `<input type="${TIPOS_INPUT[c.tipo] || 'text'}" ${comun} autocomplete="${auto}"${modo}${extra}${ph}>`;
  }
  return `<div class="campo campo--${c.tipo}${c.ancho === 'completo' || c.tipo === 'textarea' ? ' campo--completo' : ''}">
    <label for="${fid}">${esc(t(c.label))}${c.requerido ? '' : ` <span class="campo__opcional">(${esc(ui.opcional)})</span>`}</label>
    ${control}
    ${ayuda ? `<p id="${fid}-ayuda" class="campo__ayuda">${esc(ayuda)}</p>` : ''}
    <p id="${fid}-error" class="campo__error" hidden></p>
  </div>`;
}

export function render(d, ctx) {
  if (!d?.campos?.length) return '';
  const { t, id, cfg } = ctx;
  const ag = reglasAgenda(cfg);
  const salida = d.salida === 'mailto' ? 'mailto' : 'whatsapp';
  const textoBoton = t(d.boton) || (salida === 'whatsapp' ? 'Enviar por WhatsApp' : 'Enviar por correo');
  return seccion(
    { id, tipo: 'reserva', etiqueta: `aria-labelledby="${id}-titulo"` },
    `<div class="reserva">
      ${cabecera(d, ctx, `${id}-titulo`)}
      <form class="form tarjeta" novalidate data-salida="${salida}">
        <div class="form__campos">${d.campos.map((c) => campo(c, ctx, ag)).join('')}</div>
        <p class="form__estado" role="status" aria-live="polite"></p>
        <button type="submit" class="btn btn--primario btn--ancho">${icono(salida === 'whatsapp' ? 'whatsapp' : 'mail')}<span>${esc(textoBoton)}</span></button>
        ${d.privacidad ? `<p class="form__privacidad">${esc(t(d.privacidad))}</p>` : ''}
      </form>
    </div>`,
  );
}

// ---------- Comportamiento ----------
const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const telefonoValido = (v) => {
  const n = soloDigitos(v);
  // Celular chileno (9 dígitos que empiezan en 9, con o sin 56) o fijo/internacional de 8 a 13 dígitos.
  return /^(56)?9\d{8}$/.test(n) || (n.length >= 8 && n.length <= 13);
};

export function montar(el, d, ctx) {
  const { t, ui, cfg, lang } = ctx;
  const form = el.querySelector('form');
  if (!form) return;
  const ag = reglasAgenda(cfg);
  const estado = form.querySelector('.form__estado');
  const campos = d.campos;
  const control = (c) => form.elements[c.id];
  const fFecha = campos.find((c) => c.tipo === 'fecha');
  const fHora = campos.find((c) => c.tipo === 'hora');
  let intentado = false;

  function actualizarHoras() {
    if (!fHora) return;
    const sel = control(fHora);
    const previo = sel.value;
    const iso = fFecha ? control(fFecha).value : '';
    if (!iso || validarCampo(fFecha, false)) {
      sel.innerHTML = `<option value="">${esc(ui.eligeFecha)}</option>`;
      return;
    }
    const horas = horasDisponibles(iso, ag);
    sel.innerHTML = horas.length
      ? `<option value="">${esc(ui.elegir)}</option>${horas.map((h) => `<option${h === previo ? ' selected' : ''}>${h}</option>`).join('')}`
      : `<option value="">${esc(ui.sinHoras)}</option>`;
  }

  /** Devuelve el mensaje de error (o '') y, si mostrar, lo pinta en pantalla. */
  function validarCampo(c, mostrar = true) {
    const v = control(c).value.trim();
    let err = '';
    if (!v) err = c.requerido ? (c.tipo === 'hora' && fFecha && !control(fFecha).value ? ui.eligeFecha : ui.errRequerido) : '';
    else if (c.tipo === 'telefono' && !telefonoValido(v)) err = ui.errTelefono;
    else if (c.tipo === 'email' && !RE_EMAIL.test(v)) err = ui.errEmail;
    else if (c.tipo === 'fecha') {
      if (v < ag.min) err = ag.minDias ? plantilla(ui.errFechaMin, { n: ag.minDias }) : ui.errFechaPasada;
      else if (v > ag.max) err = plantilla(ui.errFechaLejana, { n: ag.anticipacionDias || 30 });
      else if (!ag.rangos(v).length) err = ui.errFechaCerrada;
    } else if (c.min && v.length < c.min) err = plantilla(ui.errMin, { n: c.min });
    if (mostrar) {
      const input = control(c);
      const p = form.querySelector(`#f-${c.id}-error`);
      input.setAttribute('aria-invalid', String(Boolean(err)));
      p.hidden = !err;
      p.textContent = err;
    }
    return err;
  }

  form.addEventListener('change', (e) => {
    const c = campos.find((x) => x.id === e.target.name);
    if (!c) return;
    if (c === fFecha) { validarCampo(c); actualizarHoras(); }
    else if (intentado || e.target.getAttribute('aria-invalid') === 'true') validarCampo(c);
  });
  form.addEventListener('focusout', (e) => {
    const c = campos.find((x) => x.id === e.target.name);
    if (c && intentado) validarCampo(c);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    intentado = true;
    const errores = campos.filter((c) => validarCampo(c));
    if (errores.length) {
      estado.textContent = plantilla(ui.errResumen, { n: errores.length });
      estado.dataset.tipo = 'error';
      control(errores[0]).focus();
      return;
    }
    const url = construirEnlace(d, form, ctx);
    if (d.salida === 'mailto') {
      location.href = url; // mailto abre el cliente de correo sin salir de la página
    } else {
      // Sin 'noopener' en features: con él window.open() siempre devuelve null.
      const ventana = window.open(url, '_blank');
      if (ventana) ventana.opener = null;
      else location.href = url; // bloqueador de ventanas: navegamos en la misma pestaña
    }
    estado.dataset.tipo = 'ok';
    estado.innerHTML = `${esc(d.salida === 'mailto' ? ui.enviadoMail : ui.enviadoWA)} <a href="${esc(url)}" target="_blank" rel="noopener">${esc(ui.respaldo)}</a>.`;
  });

  actualizarHoras();
}

const formatoFecha = (iso, lang) => {
  const [a, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-CL' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })
    .format(new Date(Date.UTC(a, m - 1, d)));
};

export function construirEnlace(d, form, { t, cfg, lang }) {
  const n = cfg.negocio;
  const valores = { negocio: n.nombre };
  const lineas = [];
  for (const c of d.campos) {
    let v = form.elements[c.id].value.trim();
    if (c.tipo === 'fecha' && v) v = formatoFecha(v, lang);
    valores[c.id] = v;
    if (v) lineas.push(`• ${t(c.label)}: ${v}`);
  }
  const intro = d.saludo ? plantilla(t(d.saludo), valores)
    : lang === 'es' ? `Hola ${n.nombre}, quiero hacer una reserva:` : `Hi ${n.nombre}, I would like to book:`;
  const mensaje = d.mensaje ? plantilla(t(d.mensaje), valores) : `${intro}\n${lineas.join('\n')}`;
  if (d.salida === 'mailto') {
    const asunto = t(d.asunto) || `${n.nombre} — ${lang === 'es' ? 'Solicitud desde la web' : 'Website request'}`;
    return `mailto:${d.email || n.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensaje)}`;
  }
  return enlaceWhatsApp(d.whatsapp || n.whatsapp, mensaje);
}
