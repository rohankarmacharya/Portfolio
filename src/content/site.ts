import type { OgImageCopy, SiteConfig, SocialProfiles } from "@/types/content";

// Site-wide config. Page metadata, structured data, the sitemap, robots.txt and every link to the
// résumé or a social profile read from here, so each value is defined once.
const GIVEN_NAME = "Rohan";
const FAMILY_NAME = "Karmacharya";
// X (Twitter) username without the "@". The link-preview creator tag and the profile URL use it.
const X_HANDLE = "itsrohank9";

export const SITE = {
  name: `${GIVEN_NAME} ${FAMILY_NAME}`,
  givenName: GIVEN_NAME,
  familyName: FAMILY_NAME,
  url: "https://rohankarmacharya.com.np",
  title: "Rohan Karmacharya | Backend Developer",
  description:
    "Portfolio of Rohan Karmacharya, a backend developer moving into applied AI engineering. Production APIs with TypeScript, NestJS and Supabase, and now LLM apps, RAG pipelines, AI agents and MCP integrations.",
  jobTitle: "Backend Developer",
  email: "rohankarmacharya.biz@gmail.com",
  locale: "en_US",
  twitterHandle: `@${X_HANDLE}`,
  resume: {
    path: "/resume/Rohan_Karmacharya_Resume.pdf",
    fileName: "Rohan_Karmacharya_Resume.pdf",
  },
  knowsAbout: [
    "Backend development",
    "API design",
    "TypeScript",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Python",
    "Applied AI",
    "Large language models",
    "Retrieval-augmented generation",
    "AI agents",
    "Model Context Protocol",
  ],
} as const satisfies SiteConfig;

export const SOCIAL_PROFILES = {
  github: "https://github.com/rohankarmacharya",
  linkedin: "https://www.linkedin.com/in/rohan-karmacharya-1290a2385/",
  instagram: "https://www.instagram.com/rohankarmacharya9/",
  facebook: "https://www.facebook.com/rohan.karmacharya.71",
  x: `https://x.com/${X_HANDLE}`,
} as const satisfies SocialProfiles;

export const OG_IMAGE = {
  alt: "Rohan Karmacharya, backend developer moving into applied AI",
  eyebrow: "Backend Developer | Applied AI",
  taglineLead: "Clean architecture.",
  taglineTrail: "Scalable systems.",
  chips: ["TypeScript", "NestJS", "PostgreSQL", "Python", "LLMs", "RAG"],
} as const satisfies OgImageCopy;
