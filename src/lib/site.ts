import { EMAIL, GITHUB, INSTAGRAM, LINKEDIN, WEBLYX, X_URL } from "@/components/sites/ayush/data";

/**
 * The public URL of the site, used for canonical links, Open Graph, robots and the sitemap.
 * Set NEXT_PUBLIC_SITE_URL to your custom domain once you have one. On Vercel it falls back
 * to the project's production URL, so previews and production still get absolute links.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE = {
  url: resolveSiteUrl(),
  name: "Ayush Chowdhury",
  title: "Ayush Chowdhury – Full-Stack Developer",
  shortTitle: "Ayush Chowdhury",
  description:
    "Full-stack developer from Darjeeling, India and IIT Madras data science student. I build fast, reliable web, mobile and AI products with Next.js, TypeScript, React Native and Cloudflare Workers.",
  locale: "en_IN",
  location: "Darjeeling, West Bengal, India",
  email: EMAIL,
  themeColor: "#111735",
  accentColor: "#ffb36b",
  keywords: [
    "Ayush Chowdhury",
    "itsayushch",
    "full-stack developer",
    "Next.js developer",
    "TypeScript",
    "React Native",
    "Cloudflare Workers",
    "AI developer",
    "RAG",
    "web developer Darjeeling",
    "freelance web developer India",
    "IIT Madras BS Data Science",
    "Weblyx Studio",
  ],
  sameAs: [GITHUB, LINKEDIN, INSTAGRAM, X_URL, WEBLYX],
  twitterHandle: "@itsayushch",
} as const;
