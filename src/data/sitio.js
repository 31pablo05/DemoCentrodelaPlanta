/*
 * ─────────────────────────────────────────────────────────────
 *  FUENTE ÚNICA DE DATOS DEL SITIO
 *  Centro Médico De La Planta · Trelew, Chubut
 * ─────────────────────────────────────────────────────────────
 *
 *  Todo lo que hay que completar cuando Mailen pase los datos
 *  reales está en ESTE archivo. No hace falta tocar componentes.
 *
 *  Los valores entre corchetes [ ] son placeholders: se ven como
 *  tales en la web, a propósito, para que nadie los confunda con
 *  información real durante la demo.
 */

export const PENDIENTE = true; // ponelo en false cuando estén todos los datos reales

export const centro = {
  nombre: 'Centro Médico De La Planta',
  nombreCorto: 'De la Planta',
  tagline: 'Ciencia para cuidar. Humanidad para acompañar.',
  ciudad: 'Trelew',
  provincia: 'Chubut',
  // Dejar en null hasta tener la dirección del espacio presencial.
  // Mientras sea null, la web comunica "atención virtual" y no inventa domicilio.
  direccion: null,
  horarios: ['[Días de atención a confirmar]', '[Horario a confirmar]'],
  // Número en formato internacional, sin signos: 54 9 280 XXXXXXX
  whatsapp: '5490000000000',
  whatsappVisible: '[+54 9 280 XXX-XXXX]',
  email: null,
  redes: {
    instagram: null, // 'https://instagram.com/...'
    facebook: null
  },
  mapaEmbed: null // URL de Google Maps embed cuando exista el consultorio
};

/* Mensajes prearmados de WhatsApp según desde dónde consulta el paciente */
const mensajes = {
  turno: 'Hola, quiero solicitar un turno en Centro Médico De La Planta.',
  reprocann: 'Hola, quiero consultar sobre la gestión del REPROCANN.',
  consulta: 'Hola, quiero coordinar una consulta en Centro Médico De La Planta.',
  virtual: 'Hola, quiero consultar por la atención virtual del centro.'
};

export function wa(tipo = 'turno') {
  const texto = encodeURIComponent(mensajes[tipo] ?? mensajes.turno);
  return `https://wa.me/${centro.whatsapp}?text=${texto}`;
}

export const navegacion = [
  { href: '#el-centro', label: 'El Centro' },
  { href: '#esencia', label: 'Esencia' },
  { href: '#tratamientos', label: 'Tratamientos' },
  { href: '#reprocann', label: 'REPROCANN' },
  { href: '#profesionales', label: 'Equipo' },
  { href: '#contacto', label: 'Contacto' }
];

/* ── Equipo ──────────────────────────────────────────────────
 * Completar nombre, especialidad y matrícula reales.
 * El manual nombra a Mailen y Seba como impulsores del proyecto.
 */
export const equipo = [
  {
    nombre: '[Dra. Mailen · apellido a confirmar]',
    rol: 'Dirección médica',
    especialidad: 'Médica especializada en cannabis medicinal',
    matricula: '[M.P. 0000 · Chubut]',
    destacado: true,
    foto: null
  },
  {
    nombre: '[Seba · apellido a confirmar]',
    rol: null,
    especialidad: '[Rol dentro del centro a confirmar]',
    matricula: '[M.P. 0000 · Chubut]',
    destacado: false,
    foto: null
  },
  {
    nombre: '[Profesional a confirmar]',
    rol: null,
    especialidad: '[Especialidad a confirmar]',
    matricula: '[M.P. 0000 · Chubut]',
    destacado: false,
    foto: null
  }
];

/* ── Valores de marca (textual del manual) ───────────────── */
export const valores = [
  { n: '01', titulo: 'Rigor científico', texto: 'Evaluar e informar con respaldo profesional.' },
  { n: '02', titulo: 'Humanidad', texto: 'Escuchar sin prejuicios.' },
  { n: '03', titulo: 'Confianza', texto: 'Comunicar con claridad.' },
  { n: '04', titulo: 'Innovación responsable', texto: 'Investigar, actualizarse y revisar.' },
  { n: '05', titulo: 'Acompañamiento', texto: 'Estar presentes en cada etapa.' }
];

export const mision =
  'Ofrecer atención médica profesional y personalizada, integrando la evaluación clínica y el conocimiento científico en cannabis medicinal y otros abordajes pertinentes.';

export const vision =
  'Consolidarse como un centro médico de referencia en Trelew y la región, reconocido por la cercanía con sus pacientes, el rigor profesional y una mirada integradora.';
