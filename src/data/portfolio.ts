import Portfolio1 from "../assets/IphoneNursePro.png";
import Portfolio2 from "../assets/IphoneBoostNew.png";
import Portfolio3 from "../assets/IphoneSanFernandoNew.png";
import Portfolio4 from "../assets/IphoneXaggo.png";
import Portfolio5 from "../assets/IphoneCatholicNew.png";
import Portfolio6 from "../assets/ProyectoLaptop.png";
import PortfolioRuleta from "../assets/ruletapersonajeimagen.jpeg";
import PortfolioFisio from "../assets/ProyectoFisioAdmin.png";

export type ProjectCategory = "all" | "mobile" | "web" | "freelance" | "personal";

export type ExperienceModality = "Freelance" | "Personal" | "Profesional";

export interface ExperienceItem {
  id: string;
  title: string;
  role: string;
  modality: ExperienceModality;
  modalityLabel: string;
  description: string;
  highlights: string[];
  stack: string[];
  url?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  type: "App Móvil" | "Plataforma Web" | "Web & Android" | "Página Web";
  modality: ExperienceModality;
  categories: Exclude<ProjectCategory, "all">[];
  tools: string[];
  features: string[];
  image?: string;
  previewKind?: "fisioadmin" | "ruleta";
  mediaMode?: "contain" | "cover";
  accentBg: string;
  link?: string;
  linkLabel?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-mobile-web",
    title: "Desarrollo Mobile & Frontend Web",
    role: "Mobile & Frontend Developer · Aplicaciones en Producción",
    modality: "Profesional",
    modalityLabel: "Experiencia General",
    description:
      "Experiencia sólida creando aplicaciones móviles multiplataforma con Flutter y desarrollo nativo (Android/iOS), complementada con interfaces web modernas en React y TypeScript.",
    highlights: [
      "Arquitectura y publicación de apps en Google Play Store con Flutter, Dart, BLoC y GetX.",
      "Integración de pasarelas y pagos de servicios (Xaggo), gestión de vales y mapas (San Fernando Vales) y reservas deportivas (Boost).",
      "Apps educativas y multimedia con audio offline, favoritos y notas (Nurse Pro, Catholic Shorts).",
    ],
    stack: ["Flutter", "Dart", "BLoC", "GetX", "React", "TypeScript"],
  },
  {
    id: "exp-fisioadmin",
    title: "Desarrollo Freelance",
    role: "Desarrollador Full-Stack Freelance · Soluciones a Medida",
    modality: "Freelance",
    modalityLabel: "Freelance",
    description:
      "Trabajo independiente diseñando y desarrollando plataformas web a medida para digitalizar procesos reales de negocio, destacando FisioAdmin para el sector salud.",
    highlights: [
      "Sistema integral para fisioterapeuta con control de pacientes, historial clínico y evolución de tratamientos.",
      "Calendario de citas, seguimiento de pagos (pagado / pendiente) y registro de ingresos y gastos.",
      "Panel de estadísticas con ingresos generados, pacientes atendidos, egresos y tratamientos más frecuentes.",
    ],
    stack: ["React", "TypeScript", "Gestión Clínica", "Estadísticas & Finanzas"],
  },
  {
    id: "exp-personal",
    title: "Proyectos Personales",
    role: "Creador & Desarrollador · Web & Android",
    modality: "Personal",
    modalityLabel: "Proyecto Personal",
    description:
      "Iniciativas propias lanzadas para la comunidad, enfocadas en experiencias interactivas, entretenidas y accesibles desde cualquier dispositivo.",
    highlights: [
      "Ruleta de Personajes (ruletapersonaje.com): juego web y app Android para 2 jugadores con ruleta por categorías y rondas de preguntas.",
      "Fan Page Leones del Sur: sitio web responsivo para club deportivo con plantilla, partidos, trofeos y galería.",
    ],
    stack: ["Web App", "Android", "React", "TypeScript", "UI/UX Interactivo"],
    url: "https://ruletapersonaje.com",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "fisioadmin",
    title: "FisioAdmin",
    shortDesc:
      "Plataforma para fisioterapeutas con control de pacientes, historial clínico, calendario de citas, pagos, ingresos, gastos y estadísticas.",
    fullDesc:
      "Plataforma web desarrollada de forma freelance para un fisioterapeuta. Permite administrar la lista completa de pacientes, consultar su historial y tratamiento activo, organizar citas en calendario, controlar el estado de pagos, gestionar listas de tratamientos, gastos e ingresos, y visualizar estadísticas clave como facturación total, pacientes atendidos y tratamientos más realizados.",
    type: "Plataforma Web",
    modality: "Freelance",
    categories: ["web", "freelance"],
    tools: ["React", "TypeScript", "Dashboard & Estadísticas"],
    features: [
      "Lista de pacientes e historial completo de tratamientos",
      "Calendario interactivo de citas y seguimiento",
      "Control de pagos (pagado / pendiente), ingresos y gastos",
      "Módulo de estadísticas: ingresos, gastos, pacientes y tratamientos frecuentes",
    ],
    // Para usar tu propia imagen: reemplaza previewKind por `image: TuImport`
    image: PortfolioFisio,
    mediaMode: "contain",
    accentBg: "linear-gradient(135deg, #e0f2fe 0%, #ccfbf1 100%)",
  },
  {
    id: "ruleta-personajes",
    title: "Ruleta Personajes",
    shortDesc:
      "Juego web y app Android de ruleta por categorías donde dos jugadores reciben un personaje secreto y deben adivinarlo con preguntas.",
    fullDesc:
      "Proyecto personal lanzado como aplicación web y Android. Un jugador gira la ruleta para obtener una categoría, luego cada jugador visualiza en secreto el personaje que le tocó y compiten haciéndose preguntas mutuas hasta adivinar el personaje del otro.",
    type: "Web & Android",
    modality: "Personal",
    categories: ["web", "mobile", "personal"],
    tools: ["Web App", "Android", "Animaciones CSS/JS"],
    features: [
      "Ruleta interactiva con múltiples categorías de personajes",
      "Modo 2 jugadores en un solo dispositivo con carta secreta",
      "Mecánica con auto-ocultado configurable",
      "Publicado en web (ruletapersonaje.com) y versión Android",
    ],
    // Para usar tu propia imagen: reemplaza previewKind por `image: TuImport`
    image: PortfolioRuleta,
    mediaMode: "contain",
    accentBg: "linear-gradient(135deg, #312e81 0%, #6d28d9 100%)",
    link: "https://ruletapersonaje.com",
    linkLabel: "Jugar en ruletapersonaje.com",
  },
  {
    id: "xaggo",
    title: "Xaggo",
    shortDesc:
      "Aplicativo para realizar pagos de servicios (teléfono, cable, luz, agua) desde USA de forma rápida y segura, con recargas y transferencias.",
    fullDesc:
      "Aplicativo móvil para realizar pagos de servicios (teléfono, cable, luz, agua, etc.) desde USA de forma económica, rápida y segura. Incluye gestión de pagos frecuentes, grupos de pagos, recargas de saldo y transferencia de dinero.",
    type: "App Móvil",
    modality: "Profesional",
    categories: ["mobile"],
    tools: ["Dart", "Flutter", "Figma"],
    features: [
      "Pagos de servicios internacionales desde USA",
      "Pagos frecuentes y agrupación de servicios",
      "Recargas de saldo y transferencias de dinero",
    ],
    image: Portfolio4,
    mediaMode: "contain",
    accentBg: "linear-gradient(135deg, #dbeafe 0%, #e0e7ff 100%)",
    link: "https://play.google.com/store/apps/details/Xaggo?id=com.masuno.xaggo&hl=es",
    linkLabel: "Ver en Google Play",
  },
  {
    id: "san-fernando-vales",
    title: "San Fernando Vales",
    shortDesc:
      "Aplicativo de San Fernando para gestionar y transferir vales de pavos y cerdos, ver recetas y ubicar locales de canje.",
    fullDesc:
      "Aplicativo oficial de San Fernando para gestionar y transferir vales de pavos y cerdos. También permite explorar recetas con los productos y visualizar en mapa la ubicación de los locales disponibles para el canje.",
    type: "App Móvil",
    modality: "Profesional",
    categories: ["mobile"],
    tools: ["Dart", "Flutter", "Figma"],
    features: [
      "Gestión y transferencia digital de vales",
      "Catálogo de recetas de productos",
      "Mapa y listado de locales de canje",
    ],
    image: Portfolio3,
    mediaMode: "contain",
    accentBg: "linear-gradient(135deg, #fee2e2 0%, #ffedd5 100%)",
    link: "https://play.google.com/store/search?q=san%20fernando&c=apps&hl=es_PE",
    linkLabel: "Ver en Google Play",
  },
  {
    id: "boost",
    title: "Boost",
    shortDesc:
      "App móvil para alquilar canchas de tenis e instructores, con inscripción para locales o profesores y panel de estadísticas.",
    fullDesc:
      "Aplicación móvil para facilitar el alquiler de canchas de tenis e instructores, tanto para prácticas como para reservas específicas. Permite registrarse como local o profesor y consultar estadísticas de acuerdo al perfil.",
    type: "App Móvil",
    modality: "Profesional",
    categories: ["mobile"],
    tools: ["Dart", "Flutter", "Figma"],
    features: [
      "Reserva de canchas de tenis e instructores",
      "Perfiles diferenciados para usuario, profesor y local",
      "Estadísticas de reservas y actividad",
    ],
    image: Portfolio2,
    mediaMode: "contain",
    accentBg: "linear-gradient(135deg, #dcfce7 0%, #d1fae5 100%)",
    link: "https://play.google.com/store/apps/details?id=com.masuno.boostusuario&hl=es_PE",
    linkLabel: "Ver en Google Play",
  },
  {
    id: "catholic-shorts",
    title: "Catholic Shorts",
    shortDesc:
      "Aplicativo con categorías de libros católicos para leer, escuchar audios, crear listas de reproducción, favoritos y descargas.",
    fullDesc:
      "Aplicativo donde puedes acceder a diferentes categorías de libros católicos con la funcionalidad de leer, escuchar audiolibros, crear listas de reproducción personalizadas, guardar favoritos y descargar audios para escuchar sin conexión.",
    type: "App Móvil",
    modality: "Profesional",
    categories: ["mobile"],
    tools: ["Dart", "Flutter", "Figma"],
    features: [
      "Lectura y reproducción de audio por categorías",
      "Listas de reproducción y favoritos",
      "Descarga de audios para modo offline",
    ],
    image: Portfolio5,
    mediaMode: "contain",
    accentBg: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
    link: "https://play.google.com/store/apps/details?id=com.masuno.catholicshorts&hl=es",
    linkLabel: "Ver en Google Play",
  },
  {
    id: "nurse-pro",
    title: "Nurse Pro",
    shortDesc:
      "Aplicativo para estudiantes de enfermería con información médica frecuente y gestión de apuntes en texto y audio por tema.",
    fullDesc:
      "Aplicativo diseñado para estudiantes de enfermería que proporciona información sobre problemas médicos frecuentes y permite gestionar apuntes en texto y notas de audio organizadas por cada tema.",
    type: "App Móvil",
    modality: "Profesional",
    categories: ["mobile"],
    tools: ["Dart", "Flutter", "Figma"],
    features: [
      "Guía de consulta sobre problemas médicos frecuentes",
      "Creación y organización de apuntes en texto",
      "Grabación y gestión de notas de audio por tema",
    ],
    image: Portfolio1,
    mediaMode: "contain",
    accentBg: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
    link: "https://play.google.com/store/apps/details?id=com.masuno.nursepro&hl=es_419",
    linkLabel: "Ver en Google Play",
  },
  {
    id: "leones-del-sur",
    title: "Fan Page - Leones del Sur",
    shortDesc:
      "Página web del club arequipeño de Clubes Pro con próximos partidos, plantilla, trofeos, galería de fotos y noticias.",
    fullDesc:
      "Página web responsiva para el equipo arequipeño de Clubes Pro Leones del Sur, donde los seguidores pueden consultar próximos partidos, plantilla oficial, vitrina de trofeos, galería de fotos y noticias.",
    type: "Página Web",
    modality: "Personal",
    categories: ["web", "personal"],
    tools: ["React", "TypeScript"],
    features: [
      "Calendario de próximos partidos y resultados",
      "Plantilla de jugadores y vitrina de trofeos",
      "Galería de fotos y sección de noticias",
    ],
    image: Portfolio6,
    mediaMode: "contain",
    accentBg: "linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)",
    link: "https://r-pamo323.github.io/Leones-del-Sur/",
    linkLabel: "Visitar sitio web",
  },
];
