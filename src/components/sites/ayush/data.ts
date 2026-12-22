// Portfolio content for Ayush Chowdhury, from the resume and github.com/itsayushch.

export const GITHUB = "https://github.com/itsayushch";
export const LINKEDIN = "https://linkedin.com/in/itsayushch";
export const INSTAGRAM = "https://instagram.com/itsayushch";
export const X_URL = "https://x.com/itsayushch";
export const WEBLYX = "https://www.weblyxstudio.com";

export const NAV_LINKS = [
  { num: "01", label: "Home", href: "/" },
  { num: "02", label: "About", href: "#about" },
  { num: "03", label: "Work", href: "#work" },
  { num: "04", label: "Skills", href: "#skills" },
  { num: "05", label: "Experience", href: "#experience" },
  { num: "06", label: "Builds", href: "#builds" },
  { num: "07", label: "Contact", href: "#contact" },
] as const;

export const SOCIALS = [
  { name: "GitHub", href: GITHUB },
  { name: "LinkedIn", href: LINKEDIN },
  { name: "Instagram", href: INSTAGRAM },
  { name: "X", href: X_URL },
] as const;

export type SocialName = (typeof SOCIALS)[number]["name"];

export const EMAIL = "itsayushch@gmail.com";
export const LOCATION = "Darjeeling, India";
export const CONTACT_HREF = `mailto:${EMAIL}`;

export const MARQUEE_ITEMS = [
  "Next.js",
  "TypeScript",
  "React Native",
  "Cloudflare Workers",
  "PostgreSQL",
  "RAG pipelines",
  "Node.js",
  "FastAPI",
] as const;

export const STATS = [
  { num: "400+", label: "Students on my systems" },
  { num: "75+", label: "Public repos" },
  { num: "7", label: "Live products shipped" },
  { num: "SIH", label: "IITM round qualified" },
] as const;

export const CASE_STUDIES = [
  {
    year: "2026",
    title: "6K Hills",
    category: "AI tourism platform · Expo + Next.js",
    summary:
      "A booking and AI-concierge platform for Darjeeling: an Android app and a web app on a Cloudflare Workers backend, with RAG over curated local data and a two-model Groq setup that cuts token use.",
    image: "/sites/ayush/projects/six-k-hills.webp",
    href: "https://6k-hills-agent37.vercel.app",
    repo: `${GITHUB}/6k-hills-agent37`,
  },
  {
    year: "2026",
    title: "Digital Report Card",
    category: "Production system · Weblyx Studio",
    summary:
      "A role-based records platform for St. Helen’s School (admin, teacher, student) managing 400+ students, with automated grading, dynamic PDF report cards and Sentry monitoring.",
    image: "/sites/ayush/projects/report-card.webp",
    href: "https://report-card-lac.vercel.app/",
    repo: `${GITHUB}/report-card`,
  },
  {
    year: "2026",
    title: "JeevanMitra",
    category: "Smart India Hackathon · Voice-first PWA",
    summary:
      "An offline-first livelihood assistant with Indic voice input. Schema-validated LLM output, SQL hard filters and weighted scoring produce an explainable top-3 match, backed by RAG over verified local data.",
    image: "/sites/ayush/projects/jeevan-mitra.webp",
    href: "https://jeevan-mitra-sigma.vercel.app",
    repo: `${GITHUB}/jeevan-mitra`,
  },
  {
    year: "2026",
    title: "Kanaka Sweets",
    category: "E-commerce · Razorpay + admin panel",
    summary:
      "An online store for a family-run sweet shop in Vijayawada: festive boxes, home delivery or pickup, Razorpay checkout, and an admin panel the owners use to manage orders and stock.",
    image: "/sites/ayush/projects/kanaka-sweets.webp",
    href: "https://kanaka-sweets-chi.vercel.app",
    repo: `${GITHUB}/kanaka-sweets`,
  },
] as const;

export const SERVICES = ["Full-stack web apps", "Mobile apps", "AI & RAG backends", "Cloud & DevOps"] as const;

export const EXPERIENCE = [
  {
    period: "2026 – Present",
    org: "Weblyx Studio",
    role: "Founder · Full-stack agency",
    place: "Darjeeling, India",
    summary:
      "I run an MSME-registered web development agency end to end: finding clients, scoping, building, deploying and SEO.",
    href: WEBLYX,
  },
  {
    period: "Feb – Oct 2026",
    org: "Mark My Ad",
    role: "Software developer intern",
    place: "Remote",
    summary:
      "Built responsive UI features for the company’s core products in React and Next.js, and cut page load time by trimming unnecessary re-renders.",
    href: "https://www.markmyad.com",
  },
  {
    period: "2025 – Present",
    org: "IIT Madras",
    role: "B.S. Data Science & Applications",
    place: "",
    summary:
      "Studying data science while shipping projects like a trek booking platform for App Dev I and a NASA FIRMS fire classifier with a team of four.",
    href: "https://study.iitm.ac.in/ds/",
  },
] as const;

export const POSTS = [
  {
    category: "Campus · Real-time",
    title: "Buzzline: live campus queues and digital fast passes",
    image: "/sites/ayush/projects/buzzline.webp",
    href: "https://buzzline-nu.vercel.app",
    repo: `${GITHUB}/buzzline`,
  },
  {
    category: "Offline-first · Bilingual",
    title: "Sajilo Stay: a hosting book for Darjeeling homestays",
    image: "/sites/ayush/projects/sajilo-stay.webp",
    href: "https://sajilo-stay.vercel.app",
    repo: `${GITHUB}/sajilo-stay`,
  },
  {
    category: "Student tool · IIT Madras BS",
    title: "GradeMaster: a grade calculator and end-term predictor",
    image: "/sites/ayush/projects/grade-master.webp",
    href: "https://grade-master-five.vercel.app",
    repo: `${GITHUB}/grade-master`,
  },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "#about" },
      { label: "Work", href: "#work" },
      { label: "Skills", href: "#skills" },
      { label: "Experience", href: "#experience" },
      { label: "Builds", href: "#builds" },
    ],
  },
  {
    title: "Projects",
    links: [
      { label: "6K Hills", href: "https://6k-hills-agent37.vercel.app" },
      { label: "Digital Report Card", href: "https://report-card-lac.vercel.app/" },
      { label: "JeevanMitra", href: "https://jeevan-mitra-sigma.vercel.app" },
      { label: "Kanaka Sweets", href: "https://kanaka-sweets-chi.vercel.app" },
      { label: "ThermoLens", href: "https://thermolens-web.vercel.app" },
    ],
  },
  {
    title: "Work with",
    links: [
      { label: "Weblyx Studio", href: WEBLYX },
      { label: "Mark My Ad", href: "https://www.markmyad.com" },
      { label: "IIT Madras BS", href: "https://study.iitm.ac.in/ds/" },
    ],
  },
] as const;

export const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);
