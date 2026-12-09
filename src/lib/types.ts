export type Locale = "en" | "es";

export type SocialId = "linkedin" | "github" | "researchgate" | "instagram";

export type SkillLevel = "Good" | "Medium" | "Basic";

export type SkillCategory =
  "languages" | "web" | "database" | "mobile" | "devops" | "other";

export type PageId = "home" | "about" | "contact";

export type LocalizedEntry = {
  slug: string;
  locale: Locale;
  draft?: boolean;
  order?: number;
};

export type ProjectEntry = LocalizedEntry & {
  title: string;
  description: string;
  authorship: string;
  tags: string[];
  repoUrl?: string;
  websiteUrl?: string;
  projectUrl?: string;
  draft: boolean;
  image: string;
  order: number;
};

export type ResearchEntry = LocalizedEntry & {
  title: string;
  authors: string[];
  date: string;
  lang: "English" | "Spanish";
  url: string;
  draft: boolean;
  order: number;
};
