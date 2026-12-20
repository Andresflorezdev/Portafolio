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
  category: "Experiencia" | "Educación" | "Experience" | "Education";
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
  displayName: "Andrés Felipe Flórez",
  shortName: "Andrés Flórez",
  siteTitle: "Andrés Flórez | Desarrollador Full Stack",
  brand: "afe.dev",
  tagline: "Pensar, construir, probar y mejorar",
  headline: "Transformo necesidades en software claro, ordenado y\u00a0de calidad.",
  role: "Desarrollador Full Stack · Backend · Automatización",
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
  { name: "Next.js", image: "nextJS-visible.png" },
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
      "Java",
      "Spring Boot",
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
    technologies: ["Java", "Spring Boot", "API REST", "PostgreSQL", "Docker"],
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


type ProjectTranslation = Pick<
  ProjectData,
  "summary" | "problem" | "solution" | "challenge"
> & {
  imageAlt: string[];
};

const englishProjectTranslations: Record<string, ProjectTranslation> = {
  "rifas-1": {
    summary:
      "Digitize your raffle management and organize everything in one place, without relying on notebooks or paper ticket books.",
    problem:
      "Raffles are managed with physical notebooks or ticket books, making it difficult to organize and check available numbers.",
    solution:
      "A web platform to create and manage raffles, generate numbers automatically, register buyers, and check availability from a dashboard or table.",
    challenge:
      "Configuring Supabase Storage with buckets and access policies, and implementing email OTP authentication with permission controls to protect resources.",
    imageAlt: [
      "Rifas & Raffles platform main dashboard",
      "Raffle details and number board",
    ],
  },
  "raton-biblioteca": {
    summary:
      "A digital platform to discover Colombian literature and connect readers with local authors, independent bookstores, and sellers.",
    problem:
      "Colombian authors need greater visibility, and readers need a place to discover their work and find independent bookstores.",
    solution:
      "I built a responsive platform with an introduction, searchable catalog, filters, pagination, book pages, favorites, shopping cart, and admin panel. The backend provides a REST API for users and orders.",
    challenge:
      "Organizing the frontend as a modular SPA and coordinating the catalog, book pages, filters, favorites, cart, and admin panel. Changes are saved in localStorage; the Spring Boot and PostgreSQL backend is independent.",
    imageAlt: [
      "Ratón de Biblioteca screenshot",
      "Another Ratón de Biblioteca screenshot",
    ],
  },
};

const englishMoreProjectSummaries: Record<string, string> = {
  "omc-backend":
    "REST API to manage leads, view statistics, and generate AI-simulated executive summaries.",
  "backend-raton":
    "REST API for managing Ratón de Biblioteca users and orders, organized in a layered architecture.",
  "ticket-management":
    "Web system for managing support tickets, tracking statuses and priorities, and administering agents.",
  "pet-claws":
    "Web app for managing users, staff, positions, and roles at a pet store.",
  "task-planner":
    "Web app for recording, organizing, and viewing personal tasks through a simple, intuitive interface.",
  "user-dashboard":
    "Responsive dashboard for managing users, viewing analytics, and administering projects and messages.",
};

const englishProjects = projects.map((project) => {
  const translation = englishProjectTranslations[project.id];

  if (!translation || translation.imageAlt.length !== project.images.length) {
    throw new Error(`Missing English project translation for "${project.id}".`);
  }

  return {
    ...project,
    summary: translation.summary,
    problem: translation.problem,
    solution: translation.solution,
    challenge: translation.challenge,
    images: project.images.map((image, index) => {
      const alt = translation.imageAlt[index];

      if (!alt) {
        throw new Error(`Missing English image description for "${project.id}".`);
      }

      return { ...image, alt };
    }),
  };
});

const englishMoreProjects = moreProjects.map((project) => {
  const summary = englishMoreProjectSummaries[project.id];

  if (!summary) {
    throw new Error(`Missing English summary for "${project.id}".`);
  }

  return { ...project, summary };
});

const englishHighlights = highlights.map((highlight) => {
  const descriptions: Record<string, string> = {
    "4": "Areas: Backend, Frontend, Database, and QA",
    "10+": "Technologies I have worked with",
    "Medellín": "Colombia · Hybrid",
    "Full Stack": "Current focus",
  };
  const description = descriptions[highlight.value];

  if (!description) {
    throw new Error(`Missing English highlight for "${highlight.value}".`);
  }

  return { ...highlight, description };
});

const englishTimeline: TimelineEntryData[] = [
  {
    category: "Experience",
    fromMonth: "SEP",
    fromYear: "2025",
    toMonth: "MAR",
    toYear: "2026",
    title: "Software Development Trainee",
    organization: "Novacodify S.A.S · Hybrid · Medellín, Colombia",
    description:
      "Quality assurance, backend development with NestJS and TypeScript, and database design in MongoDB.",
  },
  {
    category: "Education",
    fromMonth: "SEP",
    fromYear: "2026",
    toMonth: "DEC",
    toYear: "2026",
    title: "Full Stack Development Bootcamp with Java",
    organization: "Generation Colombia · Virtual · Bogotá",
  },
  {
    category: "Education",
    fromMonth: "FEB",
    fromYear: "2024",
    toMonth: "MAR",
    toYear: "2026",
    title: "Technologist in Software Analysis and Development",
    organization: "SENA · Caldas, Antioquia, Colombia",
  },
  {
    category: "Education",
    fromMonth: "JAN",
    fromYear: "2022",
    toMonth: "NOV",
    toYear: "2023",
    title: "Systems Technician",
    organization: "SENA · Caldas, Antioquia, Colombia",
  },
];

export const portfolioContent = {
  es: {
    profile,
    contactInfo,
    highlights,
    personalDetails,
    timeline,
    technologies,
    projects,
    moreProjects,
    siteNavigation,
    socialLinks,
    sectionIds,
    copy: {
      downloadCv: "Descargar CV",
      navigation: {
        ariaLabel: "Navegación principal",
        openMenu: "Abrir menú",
        closeMenu: "Cerrar menú",
        homeLinkPrefix: "Inicio, ",
        backToTop: "Volver al inicio",
      },
      preferences: {
        languageLabel: "Idioma",
        themeLabel: "Tema",
        light: "Claro",
        dark: "Oscuro",
        selectSpanish: "Cambiar idioma a español",
        selectEnglish: "Cambiar idioma a inglés",
      },
      home: {
        greeting: "Hola, soy",
        viewProjects: "Ver mis Proyectos",
        originStatement: "De Medellín, Colombia, para el mundo, ¡con toda pues, parce!",
        socialLinks: "Redes profesionales",
        githubPrefix: "GitHub de ",
        linkedinPrefix: "LinkedIn de ",
        professionalSummary: "Resumen profesional",
      },
      technologies: {
        heading: "Tecnologías que utilizo",
        pause: "Carrusel de tecnologías. Enfoca el área para pausar.",
        list: "Tecnologías incluidas",
      },
      projects: {
        headingPrefix: "Mis",
        headingAccent: "proyectos.",
        introduction:
          "Conoce algunos de los proyectos en los que he trabajado, las tecnologías que he utilizado y las soluciones que he desarrollado. Cada uno representa una oportunidad para aprender, aplicar conocimientos y seguir creciendo como desarrollador.",
        problem: "El problema",
        solution: "Lo que construí",
        challenge: "Lo más difícil",
        technologies: "Tecnologías del proyecto",
        viewCode: "Ver Código",
        viewCodeAriaPrefix: "Ver el código de ",
        viewCodeAriaSuffix: " en GitHub (abre en una pestaña nueva)",
        moreHeading: "Más proyectos en mi GitHub",
        projectLinkAriaPrefix: "Ver ",
        projectLinkAriaSuffix: " en GitHub (abre en una pestaña nueva)",
        moreProjectsAria: "Ver más proyectos en GitHub (abre en una pestaña nueva)",
        moreProjectsButton: "Ver más proyectos en GitHub",
      },
      journey: {
        eyebrow: "Mi trayectoria",
        titlePrefix: "Conoce quién",
        titleAccent: "soy",
        timeline: "Experiencia y educación",
      },
      contact: {
        writeMe: "Escríbeme",
      },
      footer: {
        prompt: "¿Tienes una idea?",
        headingPrefix: "Hagamos algo que",
        headingAccent: "valga la pena.",
        writeMe: "Escríbeme",
        explore: "Explorar",
        connect: "Conectemos",
        backToHome: "Volver al inicio",
      },
      cvDialog: {
        eyebrow: "Hoja de vida",
        title: "¿Cómo quieres verla?",
        close: "Cerrar ventana",
        description:
          "Puedes descargar el PDF directamente o abrirlo desde Google Drive.",
        downloadPdf: "Descargar PDF",
        openDrive: "Ver en Google Drive",
      },
      projectCarousel: {
        screenshotsPrefix: "Capturas de ",
        enlargePrefix: "Ampliar ",
        previous: "Mostrar imagen anterior",
        next: "Mostrar imagen siguiente",
        showImagePrefix: "Mostrar imagen ",
        enlargedView: "Vista ampliada de la captura",
        zoomIn: "Ampliar imagen ampliada",
        zoomOut: "Reducir imagen ampliada",
        close: "Cerrar imagen ampliada",
      },
    },
  },
  en: {
    profile: {
      ...profile,
      siteTitle: `${profile.fullName} | Full Stack Developer`,
      tagline: "Think, build, test, and improve",
      headline: "I turn needs into clear, organized, high-quality software.",
      role: "Full Stack Developer · Backend · Automation",
      introduction:
        "I build web applications and REST APIs, integrating databases and development best practices. I also have QA experience to create functional, reliable, high-quality solutions.",
      biography: [
        "I am a Full Stack software developer. I enjoy building technology solutions from start to finish.",
        "I like learning new technologies, exploring different ways to solve problems, and building functional, intuitive, well-structured applications.",
      ],
    },
    contactInfo: {
      ...contactInfo,
      heading: "It will be a pleasure to meet you!",
      message:
        "If you would like to talk about technology, share ideas, network, explore opportunities, or grab a coffee, let's connect!",
      footerMessage:
        `I am open to discussing projects, opportunities, and good ideas. I am based in ${profile.location} and available for remote work.`,
    },
    highlights: englishHighlights,
    personalDetails: [
      { label: "Location", value: "Medellín, Antioquia" },
      { label: "Profile", value: "Full Stack Developer" },
      { label: "Work mode", value: "Remote · Hybrid · On-site" },
      { label: "Languages", value: "A2 · In progress" },
    ],
    timeline: englishTimeline,
    technologies,
    projects: englishProjects,
    moreProjects: englishMoreProjects,
    siteNavigation: {
      home: siteNavigation.home,
      header: [
        { label: "Projects", href: `#${sectionIds.projects}` },
        { label: "Stack", href: `#${sectionIds.technologies}` },
        { label: "About me", href: `#${sectionIds.about}` },
        { label: "Contact", href: `#${sectionIds.contact}` },
      ],
      footer: [
        { label: "Projects", href: `#${sectionIds.projects}` },
        { label: "Technologies", href: `#${sectionIds.technologies}` },
        { label: "About me", href: `#${sectionIds.about}` },
        { label: "Contact", href: `#${sectionIds.contact}` },
      ],
    },
    socialLinks,
    sectionIds,
    copy: {
      downloadCv: "Download CV",
      navigation: {
        ariaLabel: "Main navigation",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        homeLinkPrefix: "Home, ",
        backToTop: "Back to top",
      },
      preferences: {
        languageLabel: "Language",
        themeLabel: "Theme",
        light: "Light",
        dark: "Dark",
        selectSpanish: "Switch language to Spanish",
        selectEnglish: "Switch language to English",
      },
      home: {
        greeting: "Hi, I'm",
        viewProjects: "View my projects",
        originStatement: "From Medellín, Colombia, to the world—let's go all in, bro!",
        socialLinks: "Professional links",
        githubPrefix: "GitHub profile for ",
        linkedinPrefix: "LinkedIn profile for ",
        professionalSummary: "Professional summary",
      },
      technologies: {
        heading: "Technologies I use",
        pause: "Technology carousel. Focus this area to pause.",
        list: "Included technologies",
      },
      projects: {
        headingPrefix: "My",
        headingAccent: "projects.",
        introduction:
          "Explore some of the projects I have worked on, the technologies I have used, and the solutions I have built. Each one has been an opportunity to learn, apply my skills, and continue growing as a developer.",
        problem: "The challenge",
        solution: "What I built",
        challenge: "What was most difficult",
        technologies: "Project technologies",
        viewCode: "View code",
        viewCodeAriaPrefix: "View the code for ",
        viewCodeAriaSuffix: " on GitHub (opens in a new tab)",
        moreHeading: "More projects on GitHub",
        projectLinkAriaPrefix: "View ",
        projectLinkAriaSuffix: " on GitHub (opens in a new tab)",
        moreProjectsAria: "View more projects on GitHub (opens in a new tab)",
        moreProjectsButton: "View more projects on GitHub",
      },
      journey: {
        eyebrow: "My journey",
        titlePrefix: "Get to know",
        titleAccent: "me",
        timeline: "Experience and education",
      },
      contact: {
        writeMe: "Contact me",
      },
      footer: {
        prompt: "Have an idea?",
        headingPrefix: "Let's build something",
        headingAccent: "worthwhile.",
        writeMe: "Contact me",
        explore: "Explore",
        connect: "Connect",
        backToHome: "Back to top",
      },
      cvDialog: {
        eyebrow: "Resume",
        title: "How would you like to view it?",
        close: "Close dialog",
        description:
          "Download the PDF directly or open it in Google Drive.",
        downloadPdf: "Download PDF",
        openDrive: "View on Google Drive",
      },
      projectCarousel: {
        screenshotsPrefix: "Screenshots of ",
        enlargePrefix: "Enlarge ",
        previous: "Show previous image",
        next: "Show next image",
        showImagePrefix: "Show image ",
        enlargedView: "Enlarged screenshot view",
        zoomIn: "Zoom in on image",
        zoomOut: "Zoom out on image",
        close: "Close enlarged image",
      },
    },
  },
};

export type PortfolioLocale = keyof typeof portfolioContent;
export type PortfolioLocaleContent = (typeof portfolioContent)["es"];
