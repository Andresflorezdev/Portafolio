export type ProjectImageData = {
  src: string;
  alt: string;
  fit?: "contain" | "cover";
};

export type ProjectData = {
  id: string;
  name: string;
  url: string;
  summary: string;
  problem: string;
  solution: string;
  challenge: string;
  technologies: string[];
  images: ProjectImageData[];
};

export type MoreProjectData = {
  id: string;
  name: string;
  summary: string;
  technologies: string[];
  url: string;
};

export type TimelineEntryData = {
  category: "Experiencia" | "Educación";
  fromMonth: string;
  fromYear: string;
  toMonth: string;
  toYear: string;
  title: string;
  organization: string;
  description?: string;
};

export type TechnologyData = {
  name: string;
  image: string;
  invert?: boolean;
};

export type HighlightTone = "white" | "violet" | "sky";

export type HighlightData = {
  value: string;
  description: string;
  valueTone: HighlightTone;
  descriptionTone: HighlightTone;
};

export type CvResources = {
  path: string;
  fileName: string;
  driveUrl: string;
};

export const profile = {
  firstName: "Andrés",
  fullName: "Andrés Felipe Flórez Paternina",
  shortName: "Andrés Flórez",
  siteTitle: "Andrés Flórez | Desarrollador Full Stack",
  brand: "afe.dev",
  tagline: "Pensar, construir, probar y mejorar",
  headline: "Transformo necesidades en software claro, ordenado y de calidad.",
  role: "Desarrollador Full Stack con enfoque en Backend y Automatizaciones.",
  introduction:
    "Construyo aplicaciones web y APIs REST, integrando bases de datos y buenas prácticas de desarrollo. Cuento con conocimientos en QA para crear soluciones funcionales, confiables y de calidad.",
  biography: [
    "Soy desarrollador de software con enfoque Full Stack. Disfruto crear soluciones tecnológicas de principio a fin.",
    "Me gusta aprender nuevas tecnologías, explorar diferentes formas de resolver problemas y construir aplicaciones funcionales, intuitivas y bien estructuradas.",
  ],
  location: "Medellín, Colombia",
};

export const contactInfo = {
  email: "florezandresfelipe62@gmail.com",
  heading: "¡Será un gusto conocerte!",
  message:
    "Si quieres conversar sobre tecnología, compartir ideas, hacer networking, explorar oportunidades o tomarnos un café, ¡hablemos!",
  footerMessage: `Estoy abierto a conversar sobre proyectos, oportunidades y buenas ideas. Estoy en ${profile.location}, y también disponible para trabajar de forma remota.`,
  cv: {
    path: "/Andres_Felipe_Florez_Paternina_CV.pdf",
    fileName: "Andres_Felipe_Florez_Paternina_CV.pdf",
    driveUrl:
      "https://drive.google.com/file/d/1YJJdJhSxEX8BKhNbQxs8CoJyBGgMVjvh/view?usp=sharing",
  } satisfies CvResources,
};

export const socialLinks = {
  github: {
    label: "GitHub",
    href: "https://github.com/Andresflorezdev",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/andres-felipe-florez-paternina/",
  },
};

export const sectionIds = {
  home: "inicio",
  projects: "proyectos",
  technologies: "stack",
  about: "sobre-mi",
  contact: "contacto",
};

export const siteNavigation = {
  home: `#${sectionIds.home}`,
  header: [
    { label: "Proyectos", href: `#${sectionIds.projects}` },
    { label: "Stack", href: `#${sectionIds.technologies}` },
    { label: "Sobre mí", href: `#${sectionIds.about}` },
    { label: "Contacto", href: `#${sectionIds.contact}` },
  ],
  footer: [
    { label: "Proyectos", href: `#${sectionIds.projects}` },
    { label: "Tecnologías", href: `#${sectionIds.technologies}` },
    { label: "Sobre mí", href: `#${sectionIds.about}` },
    { label: "Contacto", href: `#${sectionIds.contact}` },
  ],
};

export const highlights: HighlightData[] = [
  {
    value: "4",
    description: "Áreas: Backend, Frontend, Database y QA",
    valueTone: "white",
    descriptionTone: "sky",
  },
  {
    value: "10+",
    description: "Tecnologías con las que he trabajado",
    valueTone: "violet",
    descriptionTone: "white",
  },
  {
    value: "Medellín",
    description: "Colombia · Híbrido",
    valueTone: "white",
    descriptionTone: "violet",
  },
  {
    value: "Full Stack",
    description: "Enfoque actual",
    valueTone: "sky",
    descriptionTone: "white",
  },
];

export const personalDetails = [
  { label: "Ubicación", value: "Medellín, Antioquia" },
  { label: "Perfil", value: "Desarrollador Full Stack" },
  { label: "Modalidad", value: "Remoto · Híbrido · Presencial" },
  { label: "Idiomas", value: "A2 · En formación" },
];

export const timeline: TimelineEntryData[] = [
  {
    category: "Experiencia",
    fromMonth: "SEP",
    fromYear: "2025",
    toMonth: "MAR",
    toYear: "2026",
    title: "Aprendiz de Desarrollo de Software",
    organization: "Novacodify S.A.S · Híbrido · Medellín, Colombia",
    description:
      "Aseguramiento de calidad, desarrollo backend con NestJS y TypeScript, y diseño de bases de datos en MongoDB.",
  },
  {
    category: "Educación",
    fromMonth: "SEP",
    fromYear: "2026",
    toMonth: "DIC",
    toYear: "2026",
    title: "Bootcamp en Desarrollo Full Stack con Java",
    organization: "Generation Colombia · Virtual · Bogotá",
  },
  {
    category: "Educación",
    fromMonth: "FEB",
    fromYear: "2024",
    toMonth: "MAR",    toYear: "2026",
    title: "Tecnólogo en Análisis y Desarrollo de Software",
    organization: "SENA · Caldas, Antioquia, Colombia",
  },
  {
    category: "Educación",
    fromMonth: "ENE",
    fromYear: "2022",
    toMonth: "NOV",
    toYear: "2023",
    title: "Técnico en Sistemas",
    organization: "SENA · Caldas, Antioquia, Colombia",
  },
];

export const technologies: TechnologyData[] = [
  { name: "TypeScript", image: "ts.svg" },
  { name: "JavaScript", image: "js.svg" },
  { name: "React", image: "react.svg" },
  { name: "NestJS", image: "nestJS.svg" },
  { name: "MongoDB", image: "mongo.svg" },
  { name: "MySQL", image: "mysql.svg" },
  { name: "PostgreSQL", image: "postgresql.svg" },
  { name: "Linux", image: "linux.svg" },
  { name: "Ubuntu", image: "ubuntu.svg" },
  { name: "Git", image: "git.svg" },
  { name: "CSS", image: "css.svg" },
  { name: "Docker", image: "docker.svg" },
  { name: "GitHub", image: "github.png" },
  { name: "HTML", image: "html.svg" },
  { name: "IntelliJ IDEA", image: "intellij.svg" },
  { name: "Java", image: "java.svg" },
  { name: "Next.js", image: "nextJS.png", invert: true },
  { name: "Node.js", image: "nodejs.svg" },
  { name: "Postman", image: "postman.png" },
  { name: "Python", image: "python.svg" },
  { name: "Spring Boot", image: "sprintboot.png" },
  { name: "Supabase", image: "supabase.svg" },
  { name: "Tailwind CSS", image: "taiwind.svg" },
  { name: "Visual Studio Code", image: "vscode.svg" },
];

export const projects: ProjectData[] = [
  {
    id: "rifas-1",
    name: "Rifas & Raffles",
    url: "https://github.com/Andresflorezdev/Rifas-raffles.git",
    summary:
      "Digitaliza la administración de tus rifas y organiza toda la información en un solo lugar, sin depender de libretas o talonarios físicos.",
    problem:
      "Las rifas se administran con libretas o talonarios físicos, dificultando la organización y consulta de los números disponibles.",
    solution:
      "Una plataforma web para crear y administrar rifas, generar números automáticamente, registrar compradores y consultar su disponibilidad desde un tablero o una tabla.",
    challenge:
      "Configurar Supabase Storage mediante buckets y políticas de acceso, además de implementar autenticación OTP por correo electrónico con controles de permisos para proteger los recursos.",
    technologies: ["TypeScript", "React.JS", "Vite", "Supabase"],
    images: [
      {
        src: "/images/proyectos/rifas-1.png",
        alt: "Panel principal de la plataforma Rifas & Raffles",
      },
      {
        src: "/images/proyectos/rifas-2.png",
        alt: "Detalle de una rifa y tablero de números",
      },
    ],
  },
  {
    id: "raton-biblioteca",
    name: "Ratón de Biblioteca",
    url: "https://github.com/Andresflorezdev/COUDEX_FRONT_GROUP_6.git",
    summary:
      "Plataforma digital para descubrir literatura colombiana y conectar lectores con autores nacionales, librerías independientes y vendedores.",
    problem:
      "Los autores colombianos necesitan más visibilidad, y los lectores un lugar para descubrir sus obras y acercarse a librerías independientes.",
    solution:
      "Construí una plataforma responsiva con presentación, catálogo con búsqueda, filtros y paginación, fichas, favoritos, carrito y panel administrativo. El backend ofrece una API REST para usuarios y pedidos.",
    challenge:
      "El reto fue organizar el frontend como una SPA modular y coordinar catálogo, fichas, filtros, favoritos, carrito y panel administrativo. Los ajustes se guardan en localStorage; el backend Spring Boot y PostgreSQL es independiente.",
    images: [
      {
        src: "/images/proyectos/raton-de-biblioteca.png",
        alt: "Captura de Ratón de Biblioteca",
        fit: "contain",
      },
      {
        src: "/images/proyectos/raton-de-biblioteca-1.png",
        alt: "Otra captura de Ratón de Biblioteca",
        fit: "contain",
      },
    ],
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
      "Java 25",
      "Spring Boot 3.5.16",
      "PostgreSQL",
    ],
  },
];

export const moreProjects: MoreProjectData[] = [
  {
    id: "omc-backend",
    name: "OMC-backend",
    url: "https://github.com/Andresflorezdev/OMC_Backend.git",
    summary:
      "API REST para gestionar leads, consultar estadísticas y generar resúmenes ejecutivos con IA simulada.",
    technologies: ["NestJS", "TypeScript", "API REST", "MongoDB", "JWT", "Docker"],
  },
  {
    id: "backend-raton",
    name: "Backend de Ratón de Biblioteca",
    url: "https://github.com/Andresflorezdev/COUDEX_BACK-END_GROUP_6.git",
    summary:
      "API REST para gestionar usuarios y pedidos de Ratón de Biblioteca, organizada en una arquitectura por capas.",
    technologies: ["Java 25", "Spring Boot", "API REST", "PostgreSQL", "Docker"],
  },
  {
    id: "ticket-management",
    name: "Ticket Management System",
    url: "https://github.com/Andresflorezdev/Ticket_management_system.git",
    summary:
      "Sistema web para gestionar tickets de soporte, controlar estados y prioridades, y administrar agentes.",
    technologies: ["React", "TypeScript", "NestJS", "API REST", "MongoDB", "Docker"],
  },
  {
    id: "pet-claws",
    name: "Pet Claws Management - Garras",
    summary:
      "Aplicación web para administrar usuarios, personal, cargos y roles de una tienda de mascotas.",
    technologies: ["Python", "Django", "MySQL", "HTML5", "CSS3"],
    url: "https://github.com/Andresflorezdev/Pet_Claws_Management.git",
  },
  {
    id: "task-planner",
    name: "Task Planner",
    summary:
      "Aplicación web para registrar, organizar y visualizar tareas personales mediante una interfaz sencilla e intuitiva.",
    technologies: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    url: "https://github.com/Andresflorezdev/task-planner.git",
  },
  {
    id: "user-dashboard",
    name: "User Dashboard",
    summary:
      "Dashboard responsivo para gestionar usuarios, consultar analíticas y administrar proyectos y mensajes.",
    technologies: ["Vue 3", "Vite", "JavaScript", "CSS3", "Docker"],
    url: "https://github.com/Andresflorezdev/User_Dashboard",
  },
];
