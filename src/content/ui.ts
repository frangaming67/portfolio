import type { Lang, ProjectStatus } from "./types";

/** Interface copy. Project content lives in `projects.ts`. */
const strings = {
  en: {
    nav: {
      main: "Main",
      menu: "Menu",
      skip: "Skip to content",
      projects: "Projects",
      work: "How I work",
      stack: "Stack",
      about: "About",
      other: "Español",
    },
    action: "Email me",
    subject: "Hello from your portfolio",
    hero: {
      title: "Software developer in Mendoza",
      lead: "I'm Francisco, an Information Systems student at Universidad Champagnat, looking for a software engineering internship. Five projects since 2025, three of them live online.",
      second: "See the projects",
      floatLive: "Live",
      floatWhere: "Vercel",
      floatTitle: "FrontDesk AI, 32 tests passing",
    },
    projects: {
      title: "Projects I built since 2025",
      lead: "Three on my own and two in a team. Each one has a case study with my part, the numbers and what comes next.",
    },
    work: {
      title: "My process, from spec to live link",
      lead: "The same three steps on every project, written down before the first commit.",
      steps: [
        {
          name: "Write down what it must do",
          text: "MathVoice began as a spec: usable without looking at the screen, five phases, each closed against tests.",
        },
        {
          name: "Test what can break",
          text: "218 automated tests across FrontDesk AI and MathVoice, from the conversation flow to screen-reader checks.",
        },
        {
          name: "Publish it where you can try it",
          text: "Fran Lorenzi Films, FrontDesk AI and MzaBeats are online. The other two list what is still missing.",
        },
      ],
    },
    stack: {
      title: "Tools and languages I build software with",
      lead: "Each one with the projects where I used it.",
    },
    about: {
      title: "About me",
      body: "I'm Francisco, an Information Systems student at Universidad Champagnat. I build complete products and care about proving they work. I like owning the whole thing: the product, the architecture decisions, the details of the interface and the testing that shows it works.",
      photoAlt: "Mendoza seen from above: city blocks, trees and the Andes behind them under a blue sky.",
      recordsTitle: "Education and certificates",
      records: [
        { name: "Universidad Champagnat, Information Systems", year: "2025–" },
        { name: "English B2 (CEFR), Chacras English Institute", year: "2026" },
        { name: "Introduction to Cybersecurity, Cisco", year: "2026" },
        { name: "Junior Achievement Argentina, Organizational Leadership", year: "2024" },
      ],
    },
    close: {
      title: "Email me about an internship",
      line: "I'm in Mendoza and write in Spanish and English (B2).",
      imageAlt: "The FrontDesk AI lead dashboard: four counts of leads by state and the latest lead below them.",
    },
    footer: {
      lede: "Software developer and Information Systems student in Mendoza.",
      projects: "Projects",
      contact: "Contact",
      language: "Language",
      email: "Email",
      trademarks: "Product names and logos are trademarks of their owners.",
      credits: "Photograph via Wikimedia Commons",
      creditsList: "Mendoza and the Andes by Itsmemarttin, CC BY-SA 3.0.",
    },
    project: {
      back: "All projects",
      problem: "The problem",
      solution: "The solution",
      role: "My role",
      highlights: "Highlights",
      decisions: "Engineering decisions",
      facts: "By the numbers",
      next: "What's next",
      gallery: "Screens",
      repo: "See the code",
      privateRepo: "Private repository, code available on request",
      demo: "Open the live demo",
      stack: "Stack",
      year: "Year",
      status: "Status",
      teamWith: "Team project with",
      caseStudy: "Read the case study",
      prev: "Previous",
      nextProject: "Next",
    },
  },
  es: {
    nav: {
      main: "Principal",
      menu: "Menú",
      skip: "Saltar al contenido",
      projects: "Proyectos",
      work: "Cómo trabajo",
      stack: "Stack",
      about: "Sobre mí",
      other: "English",
    },
    action: "Mandame un mail",
    subject: "Hola desde tu portfolio",
    hero: {
      title: "Desarrollador de software en Mendoza",
      lead: "Soy Francisco, estudiante de Sistemas de Información en la Universidad Champagnat, y busco una pasantía en desarrollo de software. Cinco proyectos desde 2025, tres de ellos online.",
      second: "Ver los proyectos",
      floatLive: "En vivo",
      floatWhere: "Vercel",
      floatTitle: "FrontDesk AI, 32 tests en verde",
    },
    projects: {
      title: "Proyectos que hice desde 2025",
      lead: "Tres hechos solo y dos en equipo. Cada uno tiene su caso de estudio con mi parte, los números y lo que falta.",
    },
    work: {
      title: "Mi proceso, de la especificación al link online",
      lead: "Los mismos tres pasos en cada proyecto, escritos antes del primer commit.",
      steps: [
        {
          name: "Escribir qué tiene que hacer",
          text: "MathVoice empezó como una especificación: usable sin mirar la pantalla, cinco fases, cada una cerrada contra tests.",
        },
        {
          name: "Probar lo que puede fallar",
          text: "218 tests automatizados entre FrontDesk AI y MathVoice, del flujo de conversación a los chequeos con lector de pantalla.",
        },
        {
          name: "Publicarlo donde se pueda probar",
          text: "Fran Lorenzi Films, FrontDesk AI y MzaBeats están online. Los otros dos dicen qué les falta.",
        },
      ],
    },
    stack: {
      title: "Herramientas y lenguajes con los que hago software",
      lead: "Cada uno con los proyectos donde lo usé.",
    },
    about: {
      title: "Sobre mí",
      body: "Soy Francisco, estudiante de Sistemas de Información en la Universidad Champagnat. Construyo productos completos y me importa demostrar que funcionan. Me gusta hacerme cargo de todo: el producto, las decisiones de arquitectura, los detalles de la interfaz y las pruebas que demuestran que funciona.",
      photoAlt: "Mendoza vista desde arriba: manzanas, árboles y la cordillera de los Andes detrás, con el cielo azul.",
      recordsTitle: "Formación y certificaciones",
      records: [
        { name: "Universidad Champagnat, Sistemas de Información", year: "2025–" },
        { name: "Inglés B2 (MCER), Chacras English Institute", year: "2026" },
        { name: "Introduction to Cybersecurity, Cisco", year: "2026" },
        { name: "Junior Achievement Argentina, Liderazgo organizacional", year: "2024" },
      ],
    },
    close: {
      title: "Escribime por una pasantía",
      line: "Estoy en Mendoza y escribo en español e inglés (B2).",
      imageAlt: "El panel de contactos de FrontDesk AI: cuatro conteos de contactos por estado y el último contacto debajo.",
    },
    footer: {
      lede: "Desarrollador de software y estudiante de Sistemas de Información en Mendoza.",
      projects: "Proyectos",
      contact: "Contacto",
      language: "Idioma",
      email: "Email",
      trademarks: "Los nombres y logos de productos son marcas de sus dueños.",
      credits: "Fotografía vía Wikimedia Commons",
      creditsList: "Mendoza y los Andes, de Itsmemarttin, CC BY-SA 3.0.",
    },
    project: {
      back: "Todos los proyectos",
      problem: "El problema",
      solution: "La solución",
      role: "Mi rol",
      highlights: "Lo más destacado",
      decisions: "Decisiones de ingeniería",
      facts: "En números",
      next: "Próximos pasos",
      gallery: "Pantallas",
      repo: "Ver el código",
      privateRepo: "Repositorio privado, código disponible a pedido",
      demo: "Abrir la demo",
      stack: "Stack",
      year: "Año",
      status: "Estado",
      teamWith: "Proyecto en equipo con",
      caseStudy: "Leer el caso de estudio",
      prev: "Anterior",
      nextProject: "Siguiente",
    },
  },
} as const;

export type UI = (typeof strings)["en"];

export function ui(lang: Lang): UI {
  return strings[lang] as UI;
}

export const statusLabel: Record<ProjectStatus, { en: string; es: string }> = {
  "live-demo": { en: "Live demo", es: "Demo en vivo" },
  "working-prototype": { en: "Working prototype", es: "Prototipo funcional" },
  "in-progress": { en: "In progress", es: "En progreso" },
  "early-stage": { en: "Early stage", es: "Etapa inicial" },
};

/** Path helpers: English lives at `/`, Spanish under `/es`. */
export function homeHref(lang: Lang) {
  return lang === "en" ? "/" : "/es/";
}

export function projectHref(lang: Lang, slug: string) {
  return lang === "en" ? `/projects/${slug}/` : `/es/projects/${slug}/`;
}

export function mailto(lang: Lang, email: string) {
  return `mailto:${email}?subject=${encodeURIComponent(ui(lang).subject)}`;
}
