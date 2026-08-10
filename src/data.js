export const brand = {
  name: 'VitalDent',
  tagline: 'Clínica Dental',
  phone: '+56 9 1234 5678',
  email: 'hola@vitaldent.cl',
  address: 'Av. Los Jardines 1234, Santiago',
  schedule: [
    { days: 'Lunes – Viernes', hours: '9:00 – 19:00' },
    { days: 'Sábado', hours: '9:00 – 13:00' },
  ],
  whatsapp: '56912345678',
}

export const navLinks = [
  { label: 'Inicio', to: '/' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Nosotros', to: '/#nosotros' },
  { label: 'Equipo', to: '/#equipo' },
  { label: 'Opiniones', to: '/#opiniones' },
  { label: 'Contacto', to: '/#contacto' },
]

export const stats = [
  { value: '15+', label: 'Años de experiencia' },
  { value: '12k+', label: 'Pacientes felices' },
  { value: '4.9/5', label: 'Valoración media' },
  { value: '98%', label: 'Recomiendan VitalDent' },
]

export const services = [
  {
    slug: 'limpieza-profesional',
    icon: 'Sparkles',
    title: 'Limpieza profesional',
    description:
      'Eliminación de sarro y pulido con ultrasonido de última generación para una higiene perfecta.',
    longDescription:
      'La limpieza dental profesional es la base de una boca sana. Mediante desincrustación ultrasónica y pulido, eliminamos la placa bacteriana y el sarro acumulado incluso en las zonas de difícil acceso, previniendo caries, gingivitis y mal aliento. Cada sesión incluye además una revisión completa para detectar a tiempo cualquier problema.',
    color: '#7AB8E5',
    photo:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1100&q=80',
    galleryPhoto:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&h=1200&q=80',
    duration: '45 minutos',
    price: 'Desde $25.000',
    benefits: [
      'Elimina sarro, placa y manchas superficiales',
      'Previene caries, gingivitis y mal aliento',
      'Pulido que devuelve suavidad y brillo a tus dientes',
      'Detección temprana de problemas en la revisión incluida',
    ],
    process: [
      {
        title: 'Evaluación inicial',
        description: 'Revisamos el estado de tu boca y registramos tu salud periodontal.',
      },
      {
        title: 'Desincrustación ultrasónica',
        description: 'Eliminamos el sarro con ultrasonido de última generación, sin dañar el esmalte.',
      },
      {
        title: 'Pulido y flúor',
        description: 'Pulimos la superficie dental y aplicamos flúor para fortalecer el esmalte.',
      },
      {
        title: 'Asesoría de higiene',
        description: 'Te enseñamos la técnica de cepillado y uso de hilo dental ideal para ti.',
      },
    ],
    faq: [
      {
        question: '¿Cada cuánto tiempo debo hacerme una limpieza?',
        answer:
          'Recomendamos una limpieza profesional cada 6 meses. Si tienes tendencia a acumular sarro o enfermedad periodontal, tu dentista puede sugerir intervalos más cortos.',
      },
      {
        question: '¿La limpieza dental duele?',
        answer:
          'En general es indolora. Puede haber una ligera sensibilidad si hay mucho sarro acumulado, pero utilizamos técnicas suaves y anestesia tópica si la necesitas.',
      },
    ],
  },
  {
    slug: 'ortodoncia-alineadores',
    icon: 'Smile',
    title: 'Ortodoncia & alineadores',
    description:
      'Alineadores invisibles y brackets de baja fricción, con seguimiento digital 3D de tu avance.',
    longDescription:
      'Corrige la posición de tus dientes con la tecnología más discreta y precisa del mercado. Trabajamos con alineadores invisibles removibles y brackets de baja fricción, planificando cada etapa con escáner digital 3D. Verás una simulación de tu resultado antes de comenzar y podrás seguir tu avance desde tu celular.',
    color: '#2563eb',
    photo:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1100&q=80',
    galleryPhoto:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&h=1200&q=80',
    duration: '12 – 24 meses',
    price: 'Desde $390.000',
    benefits: [
      'Alineadores invisibles, removibles y cómodos',
      'Simulación 3D de tu resultado antes de empezar',
      'Seguimiento remoto de tu avance desde el celular',
      'Tratamiento personalizado para adultos y adolescentes',
    ],
    process: [
      {
        title: 'Escaneo 3D',
        description: 'Digitalizamos tu boca con el escáner intraoral, sin moldes incómodos.',
      },
      {
        title: 'Plan de tratamiento',
        description: 'Diseñamos el movimiento de cada diente y te mostramos la simulación final.',
      },
      {
        title: 'Tus alineadores',
        description: 'Recibes juegos de alineadores para cambiar cada 1-2 semanas según tu plan.',
      },
      {
        title: 'Seguimiento y retención',
        description: 'Controlamos tu avance y finalizamos con una retención estable en el tiempo.',
      },
    ],
    faq: [
      {
        question: '¿Los alineadores son visibles?',
        answer:
          'No. Son prácticamente invisibles y removibles, por lo que puedes comer y cepillarte con total normalidad, además de quitar los alineadores en ocasiones especiales.',
      },
      {
        question: '¿Cuánto tarda un tratamiento de ortodoncia?',
        answer:
          'Depende de cada caso, pero en promedio los tratamientos con alineadores duran entre 12 y 24 meses. En tu evaluación te daremos un tiempo estimado y una simulación de tu resultado.',
      },
    ],
  },
  {
    slug: 'implantes-dentales',
    icon: 'ShieldCheck',
    title: 'Implantes dentales',
    description:
      'Restauramos tu sonrisa con implantes de titanio, planificados con escáner 3D de precisión.',
    longDescription:
      'Si perdiste uno o varios dientes, los implantes son la solución más natural y duradera. Colocamos implantes de titanio de alta calidad que se integran con tu hueso, planificando cada cirugía con tomografía 3D para máxima precisión y mínima molestia. Recupera la función y la estética de tu boca de forma definitiva.',
    color: '#7c3aed',
    photo:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1100&q=80',
    galleryPhoto:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&h=1200&q=80',
    duration: '2 – 4 meses',
    price: 'Desde $480.000',
    benefits: [
      'Solución definitiva que se integra a tu hueso',
      'Planificación quirúrgica con tomografía 3D',
      'Apariencia y función 100% natural',
      'Evita la pérdida de hueso tras la extracción',
    ],
    process: [
      {
        title: 'Estudio 3D',
        description: 'Tomografía computarizada para evaluar hueso y planificar la posición exacta.',
      },
      {
        title: 'Colocación del implante',
        description: 'Cirugía mínimamente invasiva con anestesia local y sedación si lo deseas.',
      },
      {
        title: 'Osteointegración',
        description: 'El implante se integra con el hueso durante los meses siguientes.',
      },
      {
        title: 'Corona definitiva',
        description: 'Instalamos una corona a medida con el color y forma de tus dientes naturales.',
      },
    ],
    faq: [
      {
        question: '¿El implante se nota distinto al diente natural?',
        answer:
          'No. La corona se fabrica a medida con el color, forma y textura de tus dientes naturales. La mayoría de las personas no pueden distinguir un implante de un diente real.',
      },
      {
        question: '¿Soy candidato para un implante?',
        answer:
          'La mayoría de las personas adultas sanas lo son. En la evaluación con tomografía 3D confirmamos que tengas suficiente hueso y salud general para un resultado óptimo.',
      },
    ],
  },
  {
    slug: 'blanqueamiento-dental',
    icon: 'Sun',
    title: 'Blanqueamiento dental',
    description:
      'Blanqueamiento LED de consultorio, seguro para el esmalte, con resultados visibles en 1 sesión.',
    longDescription:
      'Recupera el blanco natural de tu sonrisa en una sola sesión. Utilizamos geles de baja concentración activados con luz LED de espectro seguro, protegiendo encías y esmalte durante todo el procedimiento. Verás resultados de hasta 8 tonos más claros, y te llevamos a casa un kit para mantener tu sonrisa radiante.',
    color: '#f59e0b',
    photo:
      'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=1100&q=80',
    galleryPhoto:
      'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=900&h=1200&q=80',
    duration: '60 – 90 minutos',
    price: 'Desde $150.000',
    benefits: [
      'Hasta 8 tonos más blancos en una sola sesión',
      'Geles de baja concentración seguros para el esmalte',
      'Protección completa de encías y tejidos',
      'Kit de mantenimiento incluido para casa',
    ],
    process: [
      {
        title: 'Diagnóstico dental',
        description: 'Verificamos que tu boca esté sana y registramos el tono inicial de tus dientes.',
      },
      {
        title: 'Protección',
        description: 'Aplicamos barreras para proteger encías y tejidos sensibles.',
      },
      {
        title: 'Sesión LED',
        description: 'Aplicamos el gel y lo activamos con luz LED en ciclos controlados.',
      },
      {
        title: 'Resultado y cuidados',
        description: 'Comparamos tu tono final y te entregamos recomendaciones para conservarlo.',
      },
    ],
    faq: [
      {
        question: '¿El blanqueamiento daña el esmalte?',
        answer:
          'No. Usamos geles de baja concentración y luz LED de espectro seguro, además de proteger tus encías. Puede aparecer una sensibilidad temporal que desaparece en pocos días.',
      },
      {
        question: '¿Cuánto dura el resultado?',
        answer:
          'Con buenos hábitos y el kit de mantenimiento, el resultado puede durar entre 1 y 3 años. El café, el té y el tabaco aceleran la reaparición de manchas.',
      },
    ],
  },
  {
    slug: 'endodoncia',
    icon: 'Activity',
    title: 'Endodoncia',
    description:
      'Tratamientos de conducto indoloros con microscopio y anestesia asistida por computador.',
    longDescription:
      'Cuando la caries o un traumatismo llegan a la pulpa del diente, la endodoncia permite salvar tu pieza dental eliminando el dolor. Trabajamos con microscopio quirúrgico y anestesia asistida por computador para que el procedimiento sea rápido, preciso y completamente indoloro. La mayoría de los tratamientos se resuelven en una o dos sesiones.',
    color: '#e11d48',
    photo:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1100&q=80',
    galleryPhoto:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&h=1200&q=80',
    duration: '1 – 2 sesiones',
    price: 'Desde $180.000',
    benefits: [
      'Alivia el dolor y salva tu diente natural',
      'Microscopio quirúrgico para máxima precisión',
      'Anestesia asistida por computador, sin dolor',
      'Evita la extracción y tratamientos posteriores',
    ],
    process: [
      {
        title: 'Diagnóstico y radiografía',
        description: 'Evaluamos el estado de la pulpa y la extensión de la lesión.',
      },
      {
        title: 'Anestesia indolora',
        description: 'Aplicamos anestesia computarizada de efecto rápido y sin molestias.',
      },
      {
        title: 'Limpieza de conductos',
        description: 'Con microscopio, eliminamos la pulpa dañada y desinfectamos a fondo.',
      },
      {
        title: 'Sellado y restauración',
        description: 'Sellamos los conductos y protegemos el diente con su restauración final.',
      },
    ],
    faq: [
      {
        question: '¿La endodoncia duele?',
        answer:
          'No. Con la anestesia computarizada el tratamiento es indoloro. Es normal sentir una leve molestia post-tratamiento los primeros días, que se controla con analgésicos comunes.',
      },
      {
        question: '¿Cuánto dura un diente endodonciado?',
        answer:
          'Con una buena restauración y cuidados, un diente endodonciado puede durar toda la vida. Es fundamental mantener controles periódicos.',
      },
    ],
  },
  {
    slug: 'odontopediatria',
    icon: 'Baby',
    title: 'Odontopediatría',
    description:
      'Atención dental infantil en un ambiente amigable que convierte cada visita en una experiencia positiva.',
    longDescription:
      'Los más pequeños merecen una atención especial. Nuestro equipo de odontopediatría está entrenado para generar confianza y convertir la visita al dentista en un momento divertido. Enseñamos hábitos saludables, aplicamos flúor y sellantes, y tratamos caries de forma lúdica y sin miedo, acompañando su desarrollo dental desde la primera infancia.',
    color: '#0ea5e9',
    photo:
      'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=1100&q=80',
    galleryPhoto:
      'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=900&h=1200&q=80',
    duration: '30 – 60 minutos',
    price: 'Desde $20.000',
    benefits: [
      'Ambiente amigable que elimina el miedo al dentista',
      'Prevención con flúor y sellantes desde temprana edad',
      'Educación de hábitos para toda la vida',
      'Seguimiento del desarrollo dental infantil',
    ],
    process: [
      {
        title: 'Primera visita adaptada',
        description: 'Convertimos la primera cita en un paseo por la clínica, sin tratamientos.',
      },
      {
        title: 'Diagnóstico lúdico',
        description: 'Revisamos su boca con herramientas amigables y explicamos todo con cariño.',
      },
      {
        title: 'Prevención y tratamiento',
        description: 'Flúor, sellantes o tratamiento de caries con técnicas infantiles indoloras.',
      },
      {
        title: 'Plan de seguimiento',
        description: 'Programamos controles cada 6 meses y enseñamos el cepillado correcto.',
      },
    ],
    faq: [
      {
        question: '¿A qué edad debe ir mi hijo/a al dentista por primera vez?',
        answer:
          'Recomendamos la primera visita al año de edad o cuando aparece el primer diente, para prevenir y crear buenos hábitos desde el inicio.',
      },
      {
        question: '¿Cómo evito que mi hijo/a tenga miedo al dentista?',
        answer:
          'Nuestro equipo está entrenado para trabajar con niños: usamos lenguaje amigable, distracción y refuerzo positivo. Muchas familias nos cuentan que sus hijos piden volver.',
      },
    ],
  },
]

export const getServiceBySlug = (slug) =>
  services.find((service) => service.slug === slug)

export const team = [
  {
    name: 'Dra. Valeria Rojas',
    role: 'Directora médica',
    specialty: 'Odontología general',
    experience: '18 años',
    bio: 'Lidera el equipo con una visión de atención cercana y tecnología de punta.',
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&h=1080&q=90',
  },
  {
    name: 'Dr. Andrés Medina',
    role: 'Especialista',
    specialty: 'Ortodoncia y alineadores',
    experience: '12 años',
    bio: 'Crea sonrisas alineadas con planes 3D invisibles y seguimiento digital.',
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&h=1080&q=90',
  },
  {
    name: 'Dra. Camila Torres',
    role: 'Especialista',
    specialty: 'Estética dental y blanqueamiento',
    experience: '10 años',
    bio: 'Combina arte y ciencia para lograr resultados naturales y luminosos.',
    photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&h=1080&q=90',
  },
  {
    name: 'Dr. Lucas Fernández',
    role: 'Especialista',
    specialty: 'Implantología y cirugía',
    experience: '14 años',
    bio: 'Experto en cirugía guiada 3D y restauración de sonrisas completas.',
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=900&h=1080&q=90',
  },
]

export const testimonials = [
  {
    quote:
      'Llevaba años con miedo al dentista. En VitalDent me atendieron con una paciencia increíble y hoy voy a mis controles sin ansiedad. 100% recomendados.',
    name: 'María González',
    detail: 'Paciente desde 2019',
    photo: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
  {
    quote:
      'Terminé mi tratamiento de alineadores invisibles en 14 meses. El seguimiento con el escáner 3D y la app hace todo mucho más fácil.',
    name: 'Jorge Salas',
    detail: 'Tratamiento de ortodoncia',
    photo: 'https://randomuser.me/api/portraits/men/41.jpg',
  },
  {
    quote:
      'Excelente atención con mi hija de 6 años. El equipo logra que ella quiera volver al dentista. Eso no tiene precio.',
    name: 'Carolina Muñoz',
    detail: 'Madre de paciente',
    photo: 'https://randomuser.me/api/portraits/women/33.jpg',
  },
  {
    quote:
      'Me explicaron cada paso del implante con mucha claridad. El resultado se ve natural y recuperé la confianza para sonreír.',
    name: 'Felipe Herrera',
    detail: 'Paciente de implantología',
    photo: 'https://randomuser.me/api/portraits/men/52.jpg',
  },
  {
    quote:
      'La reserva fue rápida, el equipo muy puntual y la clínica preciosa. Se nota que de verdad se preocupan por sus pacientes.',
    name: 'Daniela Pérez',
    detail: 'Paciente desde 2022',
    photo: 'https://randomuser.me/api/portraits/women/49.jpg',
  },
  {
    quote:
      'Por fin encontré un lugar donde mi hijo se siente tranquilo. La atención infantil es cariñosa, paciente y muy profesional.',
    name: 'Rodrigo Silva',
    detail: 'Padre de paciente',
    photo: 'https://randomuser.me/api/portraits/men/61.jpg',
  },
]

export const faqs = [
  {
    question: '¿Cuánto cuesta una limpieza dental profesional?',
    answer:
      'Nuestra limpieza profesional tiene un valor de $25.000 e incluye evaluación, ultrasonido, pulido y asesoría de higiene. Si tienes isapre o seguro dental, revisamos tu cobertura y te decimos cuánto cubre antes de atenderte.',
  },
  {
    question: '¿El blanqueamiento daña el esmalte?',
    answer:
      'No. Utilizamos geles de baja concentración controlados y lámparas LED de espectro seguro. Antes de blanquear, realizamos un diagnóstico completo para asegurar que tu boca esté saludable y evitar sensibilidades.',
  },
  {
    question: '¿Trabajan con isapres y seguros dentales?',
    answer:
      'Sí. Tenemos convenio con las principales isapres del país y con la mayoría de los seguros dentales. Nuestro equipo de administración se encarga de toda la gestión de bonificaciones por ti.',
  },
  {
    question: '¿Cómo agendo una cita?',
    answer:
      'Puedes reservar a través del formulario de contacto de esta página, llamándonos por teléfono o escribiéndonos por WhatsApp. Confirmamos tu cita en menos de 30 minutos en horario hábil.',
  },
  {
    question: '¿Atienden urgencias dentales?',
    answer:
      'Sí, contamos con cupos diarios para urgencias como dolor agudo, fracturas o traumatismos. Si necesitas atención inmediata, llámanos apenas tengas síntomas y te daremos prioridad.',
  },
]

export const heroPhoto =
  'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1100&q=80'

export const clinicPhoto =
  'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&h=1200&q=80'
