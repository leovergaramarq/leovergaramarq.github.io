import { site } from "./site";
import type { Locale } from "./types";

export function personJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: site.name,
        url: site.url,
        email: `mailto:${site.email}`,
        jobTitle: "Systems Engineer",
        sameAs: site.socials.map((item) => item.href),
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universidad del Norte",
        },
      },
      {
        "@type": "WebSite",
        name: site.name,
        url: site.url,
        inLanguage: locale === "es" ? "es-CO" : "en-US",
      },
    ],
  };
}

export function projectJsonLd(input: {
  name: string;
  description: string;
  url: string;
  repoUrl?: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: input.name,
    description: input.description,
    url: input.url,
    author: { "@type": "Person", name: site.name },
    ...(input.repoUrl ? { codeRepository: input.repoUrl } : {}),
  };
}
