export const en = {
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    contact: "Contact",
    primary: "Primary",
    menu: "Menu",
  },
  theme: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
  },
  locale: {
    switchToEn: "English",
    switchToEs: "Español",
  },
  cv: {
    download: "Download CV",
    en: "English",
    es: "Spanish",
  },
  home: {
    socialLabel: "Social profiles",
    greet: "Hi!",
    iam: "I am",
  },
  about: {
    title: "About me",
    education: "Education",
    experience: "Experience",
    skills: "Tech Skills",
  },
  projects: {
    title: "Projects",
    moreOnGithub: "More",
    filterAll: "All",
    filterByTag: "Filter by tag",
    website: "Website",
    source: "Source",
    projectLink: "Project",
    researchHeading: "Research",
  },
  research: {
    availableAt: "Available at",
    inLanguage: "in",
  },
  contact: {
    title: "Contact",
    sendEmail: "Send me an email",
    findMe: "… or find me on",
  },
  footer: {
    credit: "Designed and developed by",
  },
  skip: {
    toContent: "Skip to content",
  },
  notFound: {
    title: "Page not found",
    home: "Back to home",
  },
  fallback: {
    contentInEnglish:
      "This project description is currently available in English only.",
  },
  skills: {
    languages: "Programming Languages",
    web: "Web",
    database: "Database Management",
    mobile: "Mobile",
    devops: "DevOps",
    other: "Other",
  },
} as const;

type DeepString<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>;
};

export type Messages = DeepString<typeof en>;
