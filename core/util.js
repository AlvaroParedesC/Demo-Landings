// Utilidades compartidas por el motor y las secciones.

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escapa texto para insertarlo en HTML o en atributos. */
export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ESCAPES[c]);

/** Une clases ignorando valores vacíos. */
export const cx = (...c) => c.filter(Boolean).join(' ');

/** Devuelve true si el valor tiene contenido renderizable. */
export const tiene = (v) =>
  Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && v !== '' && v !== false;

const clp = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });
/** 12000 → "$12.000" */
export const formatoCLP = (n) => clp.format(n);

/** Solo dígitos: "+56 9 1234 5678" → "56912345678" */
export const soloDigitos = (s) => String(s ?? '').replace(/\D/g, '');

/** Enlace wa.me con mensaje opcional ya escrito. */
export const enlaceWhatsApp = (numero, mensaje = '') =>
  `https://wa.me/${soloDigitos(numero)}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''}`;

/** Reemplaza {clave} en una plantilla. */
export const plantilla = (txt, vars) =>
  String(txt ?? '').replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));

/** Fecha y hora actuales en una zona horaria: { iso: 'AAAA-MM-DD', dia: 0-6, minutos } */
export function ahoraEn(zona = 'America/Santiago') {
  const partes = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: zona, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(new Date()).map((p) => [p.type, p.value]),
  );
  const iso = `${partes.year}-${partes.month}-${partes.day}`;
  return { iso, dia: diaDeSemana(iso), minutos: Number(partes.hour) * 60 + Number(partes.minute) };
}

/** 'AAAA-MM-DD' → 0 (domingo) … 6 (sábado), sin depender de la zona del navegador. */
export const diaDeSemana = (iso) => {
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, d)).getUTCDay();
};

/** Suma días a una fecha ISO. */
export const sumarDias = (iso, n) => {
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, d + n)).toISOString().slice(0, 10);
};

/** "09:30" → 570 */
export const aMinutos = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + (m || 0);
};

/** 570 → "09:30" */
export const aHHMM = (min) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

export const CLAVES_DIA = ['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'];
