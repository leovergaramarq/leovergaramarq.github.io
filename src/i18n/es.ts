import type { Messages } from "./en";

export const es = {
  nav: {
    home: "Inicio",
    about: "Sobre mí",
    projects: "Proyectos",
    contact: "Contacto",
    primary: "Principal",
    menu: "Menú",
  },
  theme: {
    toLight: "Cambiar a tema claro",
    toDark: "Cambiar a tema oscuro",
  },
  locale: {
    switchToEn: "English",
    switchToEs: "Español",
  },
  cv: {
    download: "Descargar CV",
    en: "Inglés",
    es: "Español",
  },
  home: {
    socialLabel: "Perfiles sociales",
    greet: "¡Hola!",
    iam: "Soy",
  },
  about: {
    title: "Sobre mí",
    education: "Educación",
    experience: "Experiencia",
    skills: "Habilidades técnicas",
  },
  projects: {
    title: "Proyectos",
    moreOnGithub: "Más",
    filterAll: "Todos",
    filterByTag: "Filtrar por etiqueta",
    website: "Sitio web",
    source: "Código",
    projectLink: "Proyecto",
    researchHeading: "Investigación",
  },
  research: {
    availableAt: "Disponible en",
    inLanguage: "en",
  },
  contact: {
    title: "Contacto",
    sendEmail: "Envíame un correo",
    findMe: "… o encuéntrame en",
  },
  footer: {
    credit: "Diseñado y desarrollado por",
  },
  skip: {
    toContent: "Saltar al contenido",
  },
  notFound: {
    title: "Página no encontrada",
    home: "Volver al inicio",
  },
  fallback: {
    contentInEnglish:
      "La descripción de este proyecto está disponible solo en inglés por ahora.",
  },
  skills: {
    languages: "Lenguajes de programación",
    web: "Web",
    database: "Bases de datos",
    mobile: "Móvil",
    devops: "DevOps",
    other: "Otros",
  },
} as const satisfies Messages;
