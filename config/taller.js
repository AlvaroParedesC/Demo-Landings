// Preset de demostración: taller mecánico FICTICIO. Nombres, dirección y personas son inventados.
// Este preset usa salida 'mailto' en el formulario para mostrar la alternativa a WhatsApp.
export default {
  demo: true,

  negocio: {
    nombre: 'Torque Sur',
    rubro: { es: 'Taller mecánico', en: 'Auto repair shop' },
    eslogan: { es: 'Mecánica honesta: diagnóstico claro y presupuesto antes de tocar.', en: 'Honest mechanics: clear diagnosis and a quote before we touch anything.' },
    direccion: 'Pasaje Inventado 789',
    comuna: 'San Miguel',
    telefono: '+56 9 0000 0003',
    whatsapp: '+56 9 0000 0003',
    email: 'taller@torquesur.example',
    redes: { instagram: '', facebook: 'https://facebook.com/', tiktok: '' },
    schemaTipo: 'AutoRepair',
    rangoPrecios: '$$',
    url: '',
  },

  tema: {
    estilo: 'claro',
    colores: {
      primario: '#FACC15', // amarillo seguridad (solo como fondo, con texto oscuro encima)
      sobrePrimario: '#111827',
      secundario: '#1E3A5F', // azul acero (se usa como color de acento para texto)
      sobreSecundario: '#FFFFFF',
      fondo: '#F3F4F6',
      superficie: '#FFFFFF',
      texto: '#111827',
      textoSuave: '#4B5563',
    },
    fuentes: {
      titulo: "'Barlow Condensed', 'Arial Narrow', sans-serif",
      cuerpo: "'Barlow', system-ui, sans-serif",
      googleFonts: 'family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600;700',
    },
    pesoTitulo: 700,
    trackingTitulo: '0.005em',
    radio: '2px',
    decoracion: 'franjas',
    tarjetas: 'solido',
    titulos: 'mayusculas',
    iconoMarca: 'llave',
  },

  idiomas: ['es'], // un solo idioma: no se muestra el selector

  seo: {
    titulo: 'Torque Sur — Taller mecánico en San Miguel',
    descripcion: 'Mantención, frenos, diagnóstico computarizado y revisión pre-técnica. Presupuesto por escrito antes de empezar.',
    imagenOG: 'assets/taller/og.jpg',
  },

  agenda: {
    zonaHoraria: 'America/Santiago',
    horario: {
      lun: [['08:30', '18:30']],
      mar: [['08:30', '18:30']],
      mie: [['08:30', '18:30']],
      jue: [['08:30', '18:30']],
      vie: [['08:30', '18:00']],
      sab: [['09:00', '13:00']],
      dom: null,
    },
    diasCerrados: ['2026-12-25', '2027-01-01'],
    bloqueMin: 60,
    margenMin: 120,
    anticipacionDias: 30,
  },

  secciones: [
    {
      tipo: 'hero',
      datos: {
        variante: 'dividido',
        rotulo: 'Taller mecánico · San Miguel',
        titulo: 'Tu auto en buenas manos, sin sorpresas en la cuenta',
        subtitulo: 'Diagnosticamos, te mandamos fotos y un presupuesto por escrito. Recién con tu OK empezamos a trabajar.',
        imagen: {
          src: 'assets/taller/hero.webp',
          srcset: 'assets/taller/hero-800.webp 800w, assets/taller/hero.webp 1400w',
          ancho: 1400, alto: 1050,
          alt: 'Mecánico revisando la parte inferior de un auto en el elevador',
        },
        botones: [
          { texto: 'Pedir presupuesto', href: '#reserva', icono: 'diagnostico' },
          { texto: 'Llamar ahora', accion: 'llamar' },
        ],
        destacados: ['Garantía de 6 meses', 'Presupuesto sin costo', 'Fotos del trabajo'],
      },
    },
    {
      tipo: 'servicios',
      datos: {
        rotulo: 'Servicios',
        titulo: 'Qué reparamos',
        intro: 'Valores de mano de obra referenciales para autos livianos. Los repuestos se cotizan aparte.',
        items: [
          { icono: 'aceite', nombre: 'Mantención por kilometraje', descripcion: 'Cambio de aceite y filtros, revisión de 30 puntos.', precioDesde: 35000, duracionMin: 90 },
          { icono: 'freno', nombre: 'Frenos', descripcion: 'Pastillas, discos y líquido. Prueba en ruta incluida.', precioDesde: 28000, duracionMin: 120 },
          { icono: 'diagnostico', nombre: 'Diagnóstico computarizado', descripcion: 'Lectura de fallas con escáner e informe por escrito.', precio: 20000, duracionMin: 45, destacado: true },
          { icono: 'bateria', nombre: 'Batería y eléctrico', descripcion: 'Prueba de carga, alternador y motor de partida.', precioDesde: 15000, duracionMin: 60 },
          { icono: 'engranaje', nombre: 'Embrague y caja', descripcion: 'Diagnóstico y cambio de kit de embrague.', precioDesde: 120000 },
          { icono: 'escudo', nombre: 'Pre revisión técnica', descripcion: 'Revisamos lo que te van a revisar para que pases a la primera.', precio: 18000, duracionMin: 60 },
        ],
        nota: 'Todos los trabajos incluyen garantía de 6 meses en mano de obra.',
      },
    },
    {
      tipo: 'galeria',
      datos: {
        rotulo: 'El taller',
        titulo: 'Así trabajamos',
        imagenes: [
          { src: 'assets/taller/manos.webp', grande: 'assets/taller/manos-grande.webp', ancho: 560, alto: 560, destacada: true, alt: 'Manos con grasa ajustando una pieza del motor con una llave' },
          { src: 'assets/taller/llaves.webp', grande: 'assets/taller/llaves-grande.webp', ancho: 560, alto: 560, alt: 'Caja de herramientas con llaves de distintos tamaños' },
          { src: 'assets/taller/motor.webp', grande: 'assets/taller/motor-grande.webp', ancho: 560, alto: 560, alt: 'Detalle de poleas y correa de un motor' },
          { src: 'assets/taller/revision.webp', grande: 'assets/taller/revision-grande.webp', ancho: 560, alto: 560, alt: 'Mecánico apretando una pieza del motor con el capó abierto' },
          { src: 'assets/taller/hero-800.webp', grande: 'assets/taller/hero.webp', ancho: 800, alto: 1000, alt: 'Mecánico bajo un auto levantado en el elevador' },
        ],
      },
    },
    {
      tipo: 'equipo',
      datos: {
        rotulo: 'Equipo',
        titulo: 'Quién mete las manos',
        personas: [
          { nombre: 'Hernán Ficticio', rol: 'Jefe de taller', bio: '20 años en mecánica liviana.' },
          { nombre: 'Daniela Supuesta', rol: 'Diagnóstico y eléctrico', bio: 'Técnico en electromecánica automotriz.' },
          { nombre: 'Luis Ejemplo', rol: 'Frenos y suspensión', bio: 'El que prueba cada auto en ruta.' },
        ],
      },
    },
    {
      tipo: 'testimonios',
      datos: {
        rotulo: 'Opiniones',
        titulo: 'Clientes que vuelven',
        items: [
          { estrellas: 5, autor: 'Cliente de ejemplo', detalle: 'Sedán 2015', texto: 'Me mandaron fotos de las pastillas gastadas antes de cambiarlas. Así da gusto.' },
          { estrellas: 5, autor: 'Clienta de ejemplo', detalle: 'City car 2019', texto: 'Pasé la revisión técnica a la primera después de la pre revisión.' },
          { estrellas: 4, autor: 'Cliente de ejemplo', detalle: 'Camioneta 2012', texto: 'Presupuesto claro y cumplieron el plazo. El precio, justo.' },
        ],
      },
    },
    {
      tipo: 'reserva',
      id: 'reserva',
      menu: 'Presupuesto',
      datos: {
        rotulo: 'Presupuesto',
        titulo: 'Pide tu presupuesto',
        intro: 'Cuéntanos qué le pasa al auto. Se abrirá tu correo con la solicitud lista para enviar y te respondemos el mismo día hábil.',
        salida: 'mailto',
        asunto: 'Solicitud de presupuesto desde la web',
        saludo: 'Hola {negocio}, quiero pedir un presupuesto:',
        boton: 'Enviar por correo',
        campos: [
          { id: 'nombre', tipo: 'texto', label: 'Nombre', requerido: true, min: 2 },
          { id: 'telefono', tipo: 'telefono', label: 'Teléfono', requerido: true, placeholder: '+56 9 1234 5678' },
          { id: 'email', tipo: 'email', label: 'Correo', requerido: true, placeholder: 'nombre@correo.cl' },
          { id: 'vehiculo', tipo: 'texto', label: 'Marca, modelo y año', requerido: true, placeholder: 'Ej: sedán 1.6, 2016', autocompletar: 'off' },
          { id: 'servicio', tipo: 'select', label: 'Servicio', opciones: 'servicios', requerido: true, ancho: 'completo' },
          { id: 'fecha', tipo: 'fecha', label: 'Fecha preferida para traerlo', ayuda: 'Te confirmamos disponibilidad por teléfono.' },
          { id: 'hora', tipo: 'hora', label: 'Hora preferida' },
          { id: 'problema', tipo: 'textarea', label: '¿Qué le pasa al auto?', requerido: true, min: 10, placeholder: 'Ruidos, luces en el tablero, desde cuándo…' },
        ],
        privacidad: 'Usamos tus datos solo para responder tu solicitud.',
      },
    },
    {
      tipo: 'horario',
      datos: {
        rotulo: 'Ubicación',
        titulo: 'Horario y cómo llegar',
        nota: 'Recepción de vehículos hasta 1 hora antes del cierre.',
        mapa: { consulta: 'San Miguel, Santiago, Chile' },
      },
    },
    {
      tipo: 'faq',
      datos: {
        rotulo: 'Dudas',
        titulo: 'Preguntas frecuentes',
        items: [
          { pregunta: '¿El diagnóstico tiene costo?', respuesta: 'El escáner cuesta $20.000 y se descuenta si haces el trabajo con nosotros.' },
          { pregunta: '¿Puedo llevar mis propios repuestos?', respuesta: 'Sí, pero en ese caso la garantía cubre solo la mano de obra.' },
          { pregunta: '¿Trabajan con todas las marcas?', respuesta: 'Atendemos autos livianos y camionetas de todas las marcas, bencineros y diésel.' },
          { pregunta: '¿Emiten factura?', respuesta: 'Sí, boleta o factura según lo necesites.' },
        ],
      },
    },
    {
      tipo: 'cta',
      datos: {
        titulo: '¿Se prendió una luz en el tablero?',
        texto: 'No esperes a que sea caro. Tráelo y lo revisamos hoy.',
        botones: [
          { texto: 'Escribir por WhatsApp', accion: 'whatsapp', mensaje: 'Hola, quiero agendar una revisión para mi auto.' },
          { texto: 'Llamar', accion: 'llamar' },
        ],
      },
    },
    {
      tipo: 'footer',
      datos: {
        whatsappFlotante: true,
        mensajeWhatsApp: 'Hola, vengo desde la web.',
        creditos: 'Fotos: Unsplash (ver README).',
      },
    },
  ],
};
