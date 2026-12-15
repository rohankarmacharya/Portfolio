import { FaAws } from "react-icons/fa";
import {
  SiGo,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiNodedotjs,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiRedis,
  SiSupabase,
  SiPrisma,
  SiDocker,
  SiGit,
  SiGithub,
  SiReact,
  SiNextdotjs,
  SiSwagger,
  SiGooglegemini,
  SiLangchain,
  SiModelcontextprotocol,
  SiGrafana,
} from "react-icons/si";

import { SITE, SOCIAL_PROFILES } from "@/content/site";
import type {
  AiExperience,
  ArchitectureEdge,
  ArchitectureNode,
  CommandAction,
  CommandActionHelpers,
  ContactContent,
  HeroFloatingTag,
  JourneyStep,
  PersonalProject,
  PersonalityItem,
  PhilosophyPrinciple,
  Project,
  Stat,
  TechTier,
} from "@/types/content";

// Rotating hero descriptor lines: each one is a real, specific claim, not a buzzword.
export const heroLines: string[] = [
  "Backends for marketplaces and data-heavy products.",
  "Designing clean architectures.",
  "Shipping RBAC & auth systems.",
  "Moving into applied AI: LLMs, RAG and agents.",
];

// Floating background chips in the hero: kept short, mono-styled, scattered in a ring around the
// hero text. Each chip owns its slot, so adding, removing or reordering chips never moves another.
// To add a chip, give it a slot on the ring with `y` at least 0.2 away from chips on the same side
// at a similar `x`, and keep `x` within 0.1 of the edge unless `y` puts it above or below the text.
// Set `isCore: false` on chips that can be dropped below 600px tall.
export const heroFloatingTags: HeroFloatingTag[] = [
  { name: "TypeScript", slot: { side: "left", x: 0.06, y: 0.14, delay: 0 }, isCore: true },
  { name: "NestJS", slot: { side: "right", x: 0.09, y: 0.24, delay: 0.6 }, isCore: true },
  { name: "Node.js", slot: { side: "left", x: 0.05, y: 0.66, delay: 1.1 }, isCore: true },
  { name: "PostgreSQL", slot: { side: "right", x: 0.07, y: 0.76, delay: 0.3 }, isCore: true },
  { name: "Supabase", slot: { side: "left", x: 0.03, y: 0.44, delay: 1.6 }, isCore: true },
  { name: "Docker", slot: { side: "right", x: 0.24, y: 0.08, delay: 0.9 }, isCore: true },
  { name: "REST", slot: { side: "right", x: 0.03, y: 0.52, delay: 1.3 }, isCore: false },
  { name: "RBAC", slot: { side: "left", x: 0.2, y: 0.88, delay: 0.45 }, isCore: false },
];

// "Technical Philosophy" principle cards in the About section.
export const philosophyPrinciples: PhilosophyPrinciple[] = [
  {
    title: "Clean Architecture first",
    description:
      "Domain logic stays independent of frameworks and delivery mechanisms: services, handlers, and data access are separated so systems stay testable as they grow.",
  },
  {
    title: "APIs are contracts",
    description:
      "Every endpoint is documented and versioned like a promise to whoever consumes it. REST API design and Swagger specs come before implementation, not after.",
  },
  {
    title: "Security isn't optional",
    description:
      "Authentication, RBAC, and 2FA are load-bearing parts of the architecture, not bolted-on middleware. Access control is designed in from the first schema.",
  },
  {
    title: "Design for scale",
    description:
      "Background jobs, caching layers, and monorepo boundaries exist so the system degrades gracefully under load instead of falling over quietly.",
  },
];

// Tech stack in three tiers, shown in this order: what I use day to day, applied AI, then what I've
// worked with. Items render in reverse alphabetical order (Z to A) within a tier (tech-stack.tsx sorts
// them), and are kept in that order here too so the file reads the same as the page. `icon` is a
// react-icons component where a maintained brand icon exists; entries without one fall back to
// a monogram tile rendered by tech-stack.tsx (kept visually consistent, not "missing").
export const techStack: TechTier[] = [
  {
    key: "daily",
    label: "Daily drivers",
    items: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "Swagger", icon: SiSwagger },
      { name: "Supabase", icon: SiSupabase },
      { name: "Python", icon: SiPython },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "GitHub", icon: SiGithub },
      { name: "Git", icon: SiGit },
      { name: "Docker", icon: SiDocker },
    ],
  },
  {
    key: "ai",
    label: "Applied AI",
    items: [
      { name: "RAG", icon: null },
      { name: "MCP", icon: SiModelcontextprotocol },
      { name: "LLM integration", icon: null },
      { name: "LangChain", icon: SiLangchain },
      { name: "Gemini API", icon: SiGooglegemini },
      { name: "AI agents", icon: null },
    ],
  },
  {
    key: "familiar",
    label: "Familiar with",
    items: [
      { name: "Redis", icon: SiRedis },
      { name: "React", icon: SiReact },
      { name: "Prisma", icon: SiPrisma },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "MySQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Grafana", icon: SiGrafana },
      { name: "GORM", icon: null },
      { name: "Go", icon: SiGo },
      { name: "Fiber", icon: null },
      { name: "Amazon CloudWatch", icon: FaAws },
    ],
  },
];

// Flagship case-study projects: no outbound links (proprietary/client work).
export const projects: Project[] = [
  {
    slug: "grc-platform",
    name: "GRC Platform",
    thesis:
      "A multi-tenant Governance, Risk & Compliance platform I worked on across two versions: a first version in Go and MongoDB, then a rebuild on NestJS and PostgreSQL where each tenant's data is kept apart by the database itself.",
    context:
      "V1 was Go, Fiber and MongoDB. There I built the Gemini guideline generator and its shared AI service with token logging, TOTP two-factor login, login rate limits, field-level encryption, activity logs with retention, and evidence collection with a review workflow, where one piece of evidence can count toward several frameworks. V2 is a rebuild on NestJS, Next.js, Prisma and PostgreSQL, with row-level security keeping each tenant's data separate. There I built report generation for six report types as background jobs with retries, branded PDFs and secure downloads, the tenant and organization analytics dashboards, the control mapping engine and in-app notifications. I also ran a security pass that closed cross-organization access gaps, parameterized raw SQL, and blocked stored XSS and CSV formula injection.",
    highlights: [
      "Multi-tenant row-level security",
      "AI guideline generation",
      "Background report jobs",
      "Control mapping engine",
      "Analytics dashboards",
      "TOTP 2FA",
      "Encryption",
      "Audit & activity logs",
    ],
    stack: ["Go", "Fiber", "MongoDB", "NestJS", "Next.js", "PostgreSQL", "Prisma", "Redis", "Gemini API"],
    visual: "grc",
  },
  {
    slug: "school-erp",
    name: "School ERP",
    thesis:
      "A school management backend in Go, where I built the accounting side: every student and staff member gets a matching Tigg account, and fee payments post to the school's books automatically.",
    context:
      "When a student is admitted or a staff member is added, the backend creates their account in Tigg under the right account group and saves the link in a mapping table. It checks that table first, so a retry never creates a second account. Fees then post as double-entry journal vouchers: a charge debits the student's receivable and credits income, a payment debits cash or bank and credits the receivable, and refunds post as their own entries. If the sync to Tigg fails, the fee request returns an error instead of skipping it quietly, so the ERP and the books stay in step. Contacts, contact groups and sub-accounts go through the same Tigg SDK.",
    highlights: [
      "Tigg accounting integration",
      "Double-entry journal vouchers",
      "Account mapping",
      "Idempotent account creation",
      "Fee payment sync",
    ],
    stack: ["Go", "Fiber", "PostgreSQL", "GORM", "Tigg SDK"],
    visual: "school-erp",
  },
  {
    slug: "tigg-sdk",
    name: "Tigg SDK Integration",
    thesis:
      "A Go SDK for Tigg's accounting API, so other systems can post accounts, journals, invoices and contacts without dealing with request signing or Tigg's data model directly.",
    context:
      "One Accounting entry point exposes typed services for accounts and account groups, balances, journal vouchers (create, approve, print, void), invoices, credit notes, contacts and products. Every call goes through a single generic client that adds a nonce and timestamp, signs the payload with HMAC-SHA256 and turns Tigg's error responses into structured Go errors, so callers never handle signing or raw JSON. The School ERP uses it to keep fee payments and the school's books in sync, and each package has its own tests.",
    highlights: [
      "Signed requests (HMAC-SHA256)",
      "Typed models",
      "Journal vouchers",
      "Invoices & credit notes",
      "Contacts & accounts",
    ],
    stack: ["Go", "net/http", "Go generics", "REST APIs"],
    visual: "tigg",
  },
  {
    slug: "freightconx",
    name: "FreightConx",
    thesis:
      "A freight and logistics marketplace for the Australian market, connecting people who need freight moved with drivers. A NestJS backend on Supabase Postgres serving a Flutter app, covering payments, live tracking, chat and driver verification.",
    context:
      "Customers post a job and pay up front, and a driver picks it up and gets paid out later, so most of the backend is about handling money and access safely. A NestJS API with 24 feature modules sits in front of Supabase Postgres, where row-level security, constraints and SQL functions protect the data even when a request skips the API. Stripe payments and Connect payouts use idempotency keys, webhook deduplication and row locks, so a retried request never pays anyone twice. Around that sit driver document checks with admin review, live GPS tracking with partitioned history, SMS codes through Twilio and a chat thread for each job.",
    highlights: [
      "NestJS",
      "Supabase (PostgreSQL)",
      "Stripe Connect",
      "Real-time GPS tracking",
      "Driver verification",
    ],
    stack: [
      "NestJS",
      "TypeScript",
      "Supabase (PostgreSQL)",
      "Stripe Connect",
      "Twilio",
      "Firebase",
      "AWS S3",
    ],
    visual: "freightconx",
  },
  {
    slug: "sbr",
    name: "SBR Success",
    thesis:
      "Backend and data work on an Australian small business restructuring directory: ETL, reporting and analytics that put verified, live data behind the public statistics and explorer pages.",
    context:
      "ASIC, the Australian regulator, publishes insolvency data as Excel files. A weekly Python ETL finds the latest release, cleans and validates it with pandas and Pydantic, and loads it into Supabase Postgres with upserts, so running it twice never creates duplicates. Postgres holds the counting rules in shared views and functions, and TypeScript services read the results for the public statistics pages. Because a bad file can quietly produce wrong public numbers, risky steps stop if they would change too much data, and records ASIC drops are flagged instead of deleted, so history is kept and changes can be reversed.",
    highlights: [
      "Supabase (PostgreSQL)",
      "ETL pipelines",
      "Analytics & reporting",
      "Admin tooling",
      "Data verification",
    ],
    stack: ["Python", "pandas", "Pydantic", "Supabase (PostgreSQL)", "TypeScript", "pgTAP"],
    visual: "sbr",
  },
];

// Derived, honest stats: every number below is directly countable from the
// content in this file (stack items, projects, security mechanisms). None of
// these are estimated years-of-experience or client counts.
export const stats: Stat[] = [
  { value: projects.length, suffix: "", label: "Flagship systems designed" },
  {
    value: techStack.reduce((n, g) => n + g.items.length, 0),
    suffix: "+",
    label: "Technologies across the stack",
  },
  { value: 4, suffix: "", label: "Database engines" },
  { value: 3, suffix: "", label: "Auth layers: JWT, RBAC, 2FA" },
];

// Node-graph annotations for the Architecture Mindset section: a stylized
// request lifecycle through a typical system here.
export const architectureNodes: ArchitectureNode[] = [
  { id: "client", label: "Client", sub: "Web / mobile" },
  { id: "gateway", label: "API Gateway", sub: "Routing, rate limits" },
  { id: "auth", label: "Auth Middleware", sub: "JWT · RBAC · 2FA" },
  { id: "service", label: "Service Layer", sub: "Clean Architecture" },
  { id: "cache", label: "Cache", sub: "Redis" },
  { id: "db", label: "Database", sub: "PostgreSQL / MongoDB" },
];

export const architectureEdges: ArchitectureEdge[] = [
  ["client", "gateway"],
  ["gateway", "auth"],
  ["auth", "service"],
  ["service", "cache"],
  ["service", "db"],
];

// AI section: the GRC Platform guideline generator (Go, Gemini). Every point below is in the code.
export const aiExperience: AiExperience = {
  eyebrow: "AI in practice",
  title: "An LLM feature with guardrails",
  intro:
    "On the first version of the GRC Platform, written in Go, I built the feature that drafts ISO compliance guidelines with Gemini, and the AI call goes through the same checks as any other request: validated input, permissions, rate limits and an activity log.",
  points: [
    {
      label: "Checked input",
      description:
        "Sector and categories are validated against the platform's taxonomy before anything is sent to the model.",
    },
    {
      label: "Structured output",
      description:
        "Gemini answers in a fixed JSON shape at a low temperature, so the result parses into sections and items.",
    },
    {
      label: "Human sign-off",
      description:
        "Drafts stay pending until an admin approves them, and each organization keeps one approved guideline.",
    },
    {
      label: "Usage tracking",
      description:
        "One shared AI service logs tokens, response time and failures for every call, without storing prompts or responses.",
    },
  ],
  flow: [
    { title: "Request", detail: "Sector, categories, company context" },
    { title: "Taxonomy check", detail: "Inputs validated against the database" },
    { title: "Gemini", detail: "Structured JSON at temperature 0.2" },
    { title: "Admin review", detail: "Saved as pending until approved" },
    { title: "Word export", detail: "Approved guideline saved as .docx" },
  ],
  flowNotes: ["5 generations per hour per organization", "Tokens, timing and status logged per call"],
};

// Engineering Journey: only real, confirmed facts. No invented job titles or dates.
export const journey: JourneyStep[] = [
  {
    stage: "Foundations",
    title: "BSc. Computer Science & Information Technology",
    detail: "Nagarjuna College of Information Technology (NCIT), Lalitpur. Graduated February 2026.",
  },
  {
    stage: "Building",
    title: "From frontend projects to backend systems",
    detail:
      "Moved from React/Next.js class projects to backend-first work with clean architecture and RBAC: the GRC Platform, School ERP, FreightConx (a freight and logistics app with payments and live tracking) and SBR Success (a data pipeline behind Australian insolvency statistics).",
  },
  {
    stage: "Now",
    title: "Moving into applied AI engineering",
    detail:
      "Building LLM-powered apps, RAG pipelines, AI agents and MCP integrations on top of my backend work, and learning the machine learning and deep learning behind them.",
  },
];

// Personal projects: built independently, distinct from the client/company
// case studies above: real public repos, so these link out directly.
export const personalProjects: PersonalProject[] = [
  {
    slug: "sujhavmitra",
    title: "SujhavMitra",
    description:
      "A personalized recommendation system for books and movies, using content-based and collaborative filtering.",
    stack: ["React", "Python", "Flask"],
    link: "https://github.com/rohankarmacharya/SujhavMitra",
    visual: "sujhavmitra",
  },
  {
    slug: "bodhya-react",
    title: "Bodhya",
    description:
      "An e-commerce storefront for Bodhya, my self-owned apparel brand: product browsing, cart, and checkout.",
    stack: ["React"],
    link: "https://github.com/rohankarmacharya/Bodhya-React",
    visual: "bodhya",
  },
  {
    slug: "barcode-pdf417-reader",
    title: "Barcode / PDF417 Reader",
    description:
      "A barcode and PDF-417 reader for store checkout, decoding codes straight from a camera feed with Python.",
    stack: ["Python", "OpenCV", "React"],
    link: "https://github.com/rohankarmacharya/BarCode_PDF417_reader",
    visual: "barcode",
  },
  {
    slug: "digital-yatra-nepal",
    title: "Digital Yatra Nepal",
    description:
      "A tourism companion for Nepal: destinations, recommendations, travel news, and passport/portal info for visitors.",
    stack: ["TypeScript", "React"],
    link: "https://github.com/rohankarmacharya/Digital-Yatra-Nepal",
    visual: "yatra",
  },
];

// "Off the clock": personality expressed visually/quietly, not as paragraphs.
export const personalityItems: PersonalityItem[] = [
  {
    key: "music",
    label: "Music",
    caption: "Usually something in the background while reading a stack trace.",
  },
  {
    key: "cinematography",
    label: "Cinematography",
    caption: "Drawn to how framing and light do the storytelling work.",
  },
  {
    key: "fragrance",
    label: "Fragrances",
    caption: "Same instinct as API design: composition, balance, restraint.",
  },
];

// Command palette actions.
export const commandActions = (helpers?: CommandActionHelpers): CommandAction[] => [
  { id: "home", label: "Go to Home", section: "top" },
  { id: "about", label: "Go to About", section: "about" },
  { id: "work", label: "Go to Projects", section: "work" },
  { id: "stack", label: "Go to Tech Stack", section: "stack" },
  { id: "journey", label: "Go to Journey", section: "journey" },
  { id: "personal", label: "Go to Personal Projects", section: "personal" },
  { id: "contact", label: "Go to Contact", section: "contact" },
  { id: "theme", label: "Toggle theme", action: helpers?.toggleTheme },
  { id: "email", label: "Copy email address", action: helpers?.copyEmail },
  { id: "resume", label: "Download résumé", action: helpers?.downloadResume },
  { id: "github", label: "Open GitHub profile", href: SOCIAL_PROFILES.github },
];

// Contact section: heading, form copy and the messages the form shows after a send.
export const contactContent: ContactContent = {
  eyebrow: "Get in touch",
  title: "Let's build something reliable",
  intro:
    "Have a backend, API, or AI feature you need designed or untangled? Fill out the form below and I'll get back to you as soon as possible.",
  email: SITE.email,
  fields: {
    name: { label: "Full name", placeholder: "Enter your name" },
    email: { label: "Email address", placeholder: "you@example.com" },
    subject: { label: "Subject", placeholder: "Let's build something great" },
    message: { label: "Message", placeholder: "Tell me a bit about what you have in mind..." },
  },
  responseNote: "I typically respond within 24–48 hours.",
  submitLabel: "Send message",
  sendingLabel: "Sending...",
  successMessage: "Thanks, your message is on its way. I'll reply to the email you gave.",
  errorMessage: "Something went wrong and your message wasn't sent. Please email me directly instead.",
  invalidMessage: "Please fix the highlighted fields and try again.",
  rateLimitedMessage:
    "You've sent a few messages in a short time. Please try again in a few minutes, or email me directly.",
  fieldErrors: {
    required: "This field is required.",
    invalidEmail: "Enter a valid email address.",
    tooLong: "This is too long. Please shorten it.",
  },
  notification: {
    senderSuffix: "via Portfolio",
    subjectPrefix: "New inquiry from",
    eyebrow: "Portfolio contact form",
    headingPrefix: "New message from",
    intro: "Someone reached out through the contact form on your portfolio. Their details are below.",
    receivedLabel: "Received",
    messageLabel: "Message",
    noSubject: "No subject",
    replyButton: "Reply by email",
    footer:
      "Sent from the contact form on your portfolio. Replying to this email goes straight to the sender.",
  },
};
