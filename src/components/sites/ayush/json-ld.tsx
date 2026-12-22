import { SITE } from "@/lib/site";
import { CASE_STUDIES } from "./data";

/** schema.org Person + WebSite data, so search engines can show a rich result for the name. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE.url}/#person`,
        name: SITE.name,
        alternateName: "itsayushch",
        url: SITE.url,
        image: `${SITE.url}/sites/ayush/avatar.webp`,
        email: `mailto:${SITE.email}`,
        jobTitle: "Full-Stack Developer",
        description: SITE.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Darjeeling",
          addressRegion: "West Bengal",
          addressCountry: "IN",
        },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Madras" },
        worksFor: { "@type": "Organization", name: "Weblyx Studio", url: "https://www.weblyxstudio.com" },
        knowsAbout: ["Next.js", "TypeScript", "React", "React Native", "Cloudflare Workers", "Retrieval-augmented generation", "PostgreSQL"],
        sameAs: SITE.sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.title,
        inLanguage: "en",
        author: { "@id": `${SITE.url}/#person` },
      },
      {
        "@type": "ItemList",
        name: "Selected work",
        itemListElement: CASE_STUDIES.map((study, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: study.title,
            description: study.summary,
            url: study.href,
            image: `${SITE.url}${study.image}`,
            author: { "@id": `${SITE.url}/#person` },
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped, so it can't close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
