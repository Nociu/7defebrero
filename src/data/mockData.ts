import kidsPlayingGarden from '../assets/kids_playing_garden.png';
import kidsPlayingSports from '../assets/kids_playing_sports.png';
import volunteersWithKids from '../assets/volunteers_with_kids.png';
import kidsPainting from '../assets/kids_painting.png';
import kidsReading from '../assets/kids_reading.png';
import kidsEcological from '../assets/kids_ecological.png';
import kidsCelebrating from '../assets/kids_celebrating.png';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Activity {
  id: string;
  date: string;
  title: string;
  description: string;
  category: 'outdoor' | 'art' | 'community' | 'sport';
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  category: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface Collaborator {
  id: string;
  name: string;
  role: string;
  description: string;
}

export interface Stamp {
  id: string;
  title: string;
  description: string;
  unlockedDescription: string;
  icon: string;
  initiallyUnlocked: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'juego' | 'naturaleza' | 'arte' | 'comunidad';
  imageUrl: string;
  description: string;
}

// 1. Preguntas Frecuentes
export const faqData: FAQItem[] = [
  {
    id: 'faq-1',
    question: '¿A qué edades está dirigido el programa Pequeños Ciudadanos?',
    answer: 'El programa está dirigido a niños y niñas de entre 1 y 5 años de edad que residen en la Población Siete de Febrero (también conocida como Nueva Guanaco) en la comuna de Recoleta.'
  },
  {
    id: 'faq-2',
    question: '¿Tiene algún costo participar en las actividades?',
    answer: 'No, el programa es completamente gratuito. Es una iniciativa de carácter voluntario y comunitario financiada y apoyada por la Municipalidad de Recoleta y la red de colaboradores.'
  },
  {
    id: 'faq-3',
    question: '¿Cuál es el horario y dónde se realizan los encuentros?',
    answer: 'Nos reunimos tres veces por semana: los martes y jueves de 16:00 a 18:00 horas, y los sábados de 11:00 a 13:00 horas. Las actividades se desarrollan al aire libre en la Plaza Rómulo Gallegos y en la cancha municipal contigua.'
  },
  {
    id: 'faq-4',
    question: '¿Es obligatorio que el niño asista a un jardín infantil para participar?',
    answer: 'No. El programa está abierto a todos los párvulos del sector, sin importar el establecimiento educacional al que asistan o si aún no forman parte del sistema educativo formal. Buscamos complementar y ampliar sus oportunidades de aprendizaje.'
  },
  {
    id: 'faq-5',
    question: '¿Deben acompañar los adultos a los niños durante las jornadas?',
    answer: 'Sí. Creamos un espacio comunitario donde las familias y cuidadores tienen una participación activa en el juego, la convivencia y los procesos de aprendizaje, fortaleciendo el vínculo entre el hogar y el entorno.'
  },
  {
    id: 'faq-6',
    question: '¿Cuáles son los requisitos de inscripción?',
    answer: 'El único requisito es residir en la Población Siete de Febrero de Recoleta y completar la ficha de inscripción con los datos de contacto del apoderado y del párvulo.'
  }
];

// 2. Próximas Actividades (Timeline)
export const activitiesData: Activity[] = [
  {
    id: 'act-1',
    date: '5 de Julio',
    title: 'Guardianes de la Plaza',
    description: 'Jornada ecológica donde los niños exploran el entorno natural, recolectan hojas, riegan plantas y aprenden sobre el cuidado de los espacios públicos y la sostenibilidad.',
    category: 'outdoor'
  },
  {
    id: 'act-2',
    date: '8 de Julio',
    title: 'Pintemos Nuestro Barrio',
    description: 'Experiencia artística y colaborativa al aire libre. Utilizaremos tizas de colores y papel craft gigante para retratar las historias e identidad de nuestra comunidad.',
    category: 'art'
  },
  {
    id: 'act-3',
    date: '12 de Julio',
    title: 'Juegos Cooperativos y Psicomotricidad',
    description: 'Encuentro en la cancha municipal con circuitos de movimiento, carreras de relevos y dinámicas grupales para fomentar el trabajo en equipo y el desarrollo corporal.',
    category: 'sport'
  },
  {
    id: 'act-4',
    date: '15 de Julio',
    title: 'Exploradores Naturales: Descubriendo Bichitos',
    description: 'Con lupas y bitácoras de observación, los niños investigarán los insectos y plantas de la Plaza Rómulo Gallegos bajo el enfoque de exploración libre de Montessori.',
    category: 'outdoor'
  }
];

// 3. Últimas Novedades (Noticias)
export const newsData: NewsItem[] = [
  {
    id: 'news-1',
    date: '24 de Junio, 2026',
    title: 'Exitosa jornada ecológica "Guardianes de la Plaza"',
    summary: 'Niños y familias del sector participaron activamente en el riego de plantas y recolección de residuos en la Plaza Rómulo Gallegos.',
    content: 'Durante la tarde del martes, más de 20 niños y niñas, acompañados de sus familias and el equipo de voluntarias, transformaron la Plaza Rómulo Gallegos. A través de dinámicas de juego ecológico, aprendimos a clasificar residuos y a cuidar los árboles nativos del parque. La actividad culminó con la plantación de nuevas flores donadas por los vecinos.',
    imageUrl: kidsEcological,
    category: 'Comunidad'
  },
  {
    id: 'news-2',
    date: '18 de Junio, 2026',
    title: '¡Inscripciones abiertas para el segundo semestre!',
    summary: 'Invitamos a todas las familias de la Población Siete de Febrero a matricular a sus hijos/as de entre 1 y 5 años.',
    content: 'El programa Pequeños Ciudadanos inicia un nuevo ciclo de experiencias significativas al aire libre. Las familias interesadas pueden inscribir a sus hijos mediante nuestra plataforma digital o de manera presencial durante los encuentros en la Plaza Rómulo Gallegos. Recuerden que la participación es totalmente voluntaria y gratuita.',
    imageUrl: kidsPlayingGarden,
    category: 'Convocatoria'
  },
  {
    id: 'news-3',
    date: '10 de Junio, 2026',
    title: 'Buscamos nuevos voluntarios: Súmate a educar jugando',
    summary: 'Convocatoria abierta para educadoras de párvulos, técnicos en educación, educadores diferenciales y profesionales de la infancia.',
    content: 'Si quieres ser parte de una innovadora experiencia pedagógica en contextos no formales, te invitamos a postularte. Buscamos profesionales y estudiantes comprometidos con el desarrollo infantil para planificar, ejecutar y evaluar las experiencias de aprendizaje que realizamos tres veces por semana en Recoleta. Ofrecemos capacitación previa en metodologías Montessori y Reggio Emilia.',
    imageUrl: volunteersWithKids,
    category: 'Voluntariado'
  }
];

// 4. Estadísticas
export const statsData: StatItem[] = [
  { id: 'stat-1', value: '+120', label: 'Niños y niñas matriculados' },
  { id: 'stat-2', value: '+35', label: 'Familias activas del sector' },
  { id: 'stat-3', value: '+18', label: 'Voluntarios profesionales' },
  { id: 'stat-4', value: '+5', label: 'Instituciones colaboradoras' }
];

// 5. Instituciones Colaboradoras
export const collaboratorsData: Collaborator[] = [
  {
    id: 'col-1',
    name: 'Municipalidad de Recoleta',
    role: 'Institución Ejecutora',
    description: 'Proporciona el financiamiento, facilita los espacios públicos y coordina la articulación con las redes municipales.'
  },
  {
    id: 'col-2',
    name: 'Junta de Vecinos Población Siete de Febrero',
    role: 'Articulación Comunitaria',
    description: 'Facilita la convocatoria de familias, la vinculación territorial y la organización de jornadas vecinales de integración.'
  },
  {
    id: 'col-3',
    name: 'Club Deportivo El Veloz',
    role: 'Apoyo Psicomotriz y Recreación',
    description: 'Colabora en la ejecución de juegos motores, actividades deportivas y dinámicas físicas en la cancha municipal.'
  },
  {
    id: 'col-4',
    name: 'Lápiz López',
    role: 'Patrocinador de Materiales',
    description: 'Aporta con la entrega sistemática de materiales pedagógicos y artísticos (pinturas, pinceles, papeles, plasticina) de calidad.'
  }
];

// 6. Sellos del Pasaporte Pequeños Ciudadanos
export const stampsData: Stamp[] = [
  {
    id: 'stamp-1',
    title: 'Guardianes de la Plaza',
    description: 'Cuidado ecológico, reciclaje y respeto por los seres vivos de nuestro parque.',
    unlockedDescription: '¡Obtenido! Participaste en la jornada de plantación y cuidado del espacio público.',
    icon: '🌱',
    initiallyUnlocked: true
  },
  {
    id: 'stamp-2',
    title: 'Historias de mi Barrio',
    description: 'Exploración de la memoria histórica, calles e identidad de la Población Siete de Febrero.',
    unlockedDescription: '¡Obtenido! Conversaste con los vecinos mayores del barrio y dibujaste sus relatos.',
    icon: '🏠',
    initiallyUnlocked: true
  },
  {
    id: 'stamp-3',
    title: 'Exploradores de la Naturaleza',
    description: 'Investigación del entorno natural, árboles, flores, insectos y ciclos climáticos.',
    unlockedDescription: '¡Bloqueado! Se otorga tras participar en las salidas de exploración científica.',
    icon: '🔍',
    initiallyUnlocked: false
  },
  {
    id: 'stamp-4',
    title: 'Colores de mi Comunidad',
    description: 'Expresiones artísticas colectivas plasmando la alegría del entorno sociocultural.',
    unlockedDescription: '¡Bloqueado! Se otorga tras realizar murales de tiza o collages comunitarios.',
    icon: '🎨',
    initiallyUnlocked: false
  },
  {
    id: 'stamp-5',
    title: 'Sembrando Vida',
    description: 'Prácticas de siembra, cuidado de semillas, huerto urbano y alimentación saludable.',
    unlockedDescription: '¡Bloqueado! Se otorga en los talleres de huerto en la Plaza Rómulo Gallegos.',
    icon: '🌸',
    initiallyUnlocked: false
  },
  {
    id: 'stamp-6',
    title: 'Jugando en Comunidad',
    description: 'Juegos tradicionales chilenos, deportes colectivos y convivencia ciudadana activa.',
    unlockedDescription: '¡Bloqueado! Se otorga tras participar en las olimpiadas en la cancha municipal.',
    icon: '👥',
    initiallyUnlocked: false
  }
];

// 7. Galería de Imágenes (Realistas)
export const galleryData: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Exploración libre en el huerto',
    category: 'naturaleza',
    imageUrl: kidsPlayingGarden,
    description: 'Niños reconociendo semillas y texturas de la tierra en la Plaza Rómulo Gallegos.'
  },
  {
    id: 'gal-2',
    title: 'Taller de pintura colectiva',
    category: 'arte',
    imageUrl: kidsPainting,
    description: 'Expresando libremente las percepciones sobre el barrio con témperas de colores.'
  },
  {
    id: 'gal-3',
    title: 'Juegos corporales cooperativos',
    category: 'juego',
    imageUrl: kidsPlayingSports,
    description: 'Dinámica de equilibrio y coordinación psicomotriz en la Cancha Municipal.'
  },
  {
    id: 'gal-4',
    title: 'Lectura compartida al aire libre',
    category: 'comunidad',
    imageUrl: kidsReading,
    description: 'Cuentacuentos comunitarios donde las familias leen junto a los más pequeños.'
  },
  {
    id: 'gal-5',
    title: 'Observación de insectos con lupas',
    category: 'naturaleza',
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80',
    description: 'Indagación del entorno vivo recolectando datos en sus bitácoras de campo.'
  },
  {
    id: 'gal-6',
    title: 'Festejo de cierre de semestre',
    category: 'comunidad',
    imageUrl: kidsCelebrating,
    description: 'Familias y equipo pedagógico celebrando la entrega de diplomas y sellos.'
  }
];

// Simulación de llamadas de red (Firebase Ready)
export const submitEnrollment = async (data: any): Promise<{ success: boolean; message: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Firebase Matrícula Guardada:', data);
      resolve({ success: true, message: 'La inscripción se ha registrado con éxito en nuestro sistema.' });
    }, 1200);
  });
};

export const submitVolunteer = async (data: any): Promise<{ success: boolean; message: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Firebase Voluntario Guardado:', data);
      resolve({ success: true, message: 'Tu postulación ha sido enviada correctamente. El equipo coordinador te contactará pronto.' });
    }, 1200);
  });
};

export const submitContact = async (data: any): Promise<{ success: boolean; message: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Firebase Contacto Guardado:', data);
      resolve({ success: true, message: 'Tu consulta ha sido recibida. Responderemos a tu correo a la brevedad.' });
    }, 1200);
  });
};
