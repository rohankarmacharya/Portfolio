import type { IconType } from "react-icons";

// Shapes of the content in content/portfolio-data. Cross-cutting types only: a type used by a
// single component lives next to that component.

export type TechItem = { name: string; icon: IconType | null };
export type TechTierKey = "daily" | "ai" | "familiar";
export type TechTier = { key: TechTierKey; label: string; items: TechItem[] };

export type Stat = { value: number; suffix: string; label: string };

export type HeroFloatingTag = {
  name: string;
  /**
   * Ring position, from main's original layout. `side` and `x`: distance from that page edge, as a
   * fraction of the hero width. `y`: 0 is just below the navbar, 1 is near the bottom of the hero.
   * `delay`: seconds before this chip starts floating, so the chips don't bob in unison.
   */
  slot: { side: "left" | "right"; x: number; y: number; delay: number };
  /** false: hidden on short viewports (under 600px tall), where the ring gets tight. */
  isCore: boolean;
};

export type SectionLink = { id: string; label: string };

export type PhilosophyPrinciple = { title: string; description: string };

export type ProjectVisualKey = "grc" | "school-erp" | "tigg" | "freightconx" | "sbr";

export type Project = {
  slug: string;
  name: string;
  thesis: string;
  context: string;
  highlights: string[];
  stack: string[];
  visual: ProjectVisualKey;
};

export type ArchitectureNodeId = "client" | "gateway" | "auth" | "service" | "cache" | "db";

export type ArchitectureNode = { id: ArchitectureNodeId; label: string; sub: string };

export type ArchitectureEdge = readonly [ArchitectureNodeId, ArchitectureNodeId];

export type AiPoint = { label: string; description: string };

export type AiFlowStep = { title: string; detail: string };

export type AiExperience = {
  eyebrow: string;
  title: string;
  intro: string;
  points: AiPoint[];
  /** Stages of the guideline pipeline, in order, drawn by the animated flow on the right. */
  flow: AiFlowStep[];
  /** Short facts shown under the flow. */
  flowNotes: string[];
};

export type JourneyStep = { stage: string; title: string; detail: string };

export type PersonalProjectVisualKey = "bodhya" | "sujhavmitra" | "barcode" | "yatra";

export type PersonalProject = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  link: string;
  visual: PersonalProjectVisualKey;
};

export type PersonalityKey = "music" | "cinematography" | "fragrance";

export type PersonalityItem = { key: PersonalityKey; label: string; caption: string };

export type CommandActionHelpers = {
  toggleTheme?: () => void;
  copyEmail?: () => void;
  downloadResume?: () => void;
};

export type CommandAction = {
  id: string;
  label: string;
  section?: string;
  href?: string;
  action?: () => void;
};

export type ContactFieldName = "name" | "email" | "subject" | "message";

export type ContactFieldCopy = { label: string; placeholder: string };

export type ContactContent = {
  eyebrow: string;
  title: string;
  intro: string;
  /** Shown as a direct link under the form, and used as the fallback when sending fails. */
  email: string;
  fields: Record<ContactFieldName, ContactFieldCopy>;
  /** Small note next to the submit button. */
  responseNote: string;
  submitLabel: string;
  /** Submit button label while the message is being sent. */
  sendingLabel: string;
  successMessage: string;
  /** Shown when the server can't send the message. Points people to the email link instead. */
  errorMessage: string;
  /** Shown above the form when one or more fields don't pass server-side validation. */
  invalidMessage: string;
  /** Shown when a visitor, or the site as a whole, has sent too many messages for now. */
  rateLimitedMessage: string;
  /** Per-field validation messages. */
  fieldErrors: { required: string; invalidEmail: string; tooLong: string };
  notification: ContactNotificationCopy;
};

/** Copy for the email I receive when someone sends the contact form. Field labels come from `fields`. */
export type ContactNotificationCopy = {
  /** The sender shows as "<visitor name> via <senderSuffix>". */
  senderSuffix: string;
  /** The subject line is "<subjectPrefix> <visitor name>", plus ": <their subject>" when they gave one. */
  subjectPrefix: string;
  eyebrow: string;
  /** The heading is "<headingPrefix> <visitor name>". */
  headingPrefix: string;
  intro: string;
  receivedLabel: string;
  messageLabel: string;
  noSubject: string;
  replyButton: string;
  footer: string;
};

/** Site-wide identity and config: page metadata, structured data, the sitemap and résumé links. */
export type SiteConfig = {
  name: string;
  /** The two parts of `name`, styled separately in the header wordmark. */
  givenName: string;
  familyName: string;
  /** Canonical origin, no trailing slash. */
  url: string;
  title: string;
  description: string;
  jobTitle: string;
  email: string;
  /** Open Graph locale, e.g. "en_US". */
  locale: string;
  twitterHandle: string;
  resume: { path: string; fileName: string };
  /** Topics for the Person structured data. */
  knowsAbout: readonly string[];
};

export type SocialProfiles = Record<"github" | "linkedin" | "instagram" | "facebook" | "x", string>;

/** Text drawn on the generated Open Graph image (the link preview card). */
export type OgImageCopy = {
  alt: string;
  eyebrow: string;
  taglineLead: string;
  taglineTrail: string;
  chips: readonly string[];
};
