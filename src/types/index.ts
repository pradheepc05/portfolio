export type SectionId =
  | "about"
  | "build"
  | "projects"
  | "skills"
  | "beyond"
  | "education"
  | "experience"
  | "exploring"
  | "contact";

export type NavHref = "#home" | `#${SectionId}`;

export interface NavItem {
  label: string;
  href: NavHref;
}

/** Icon keys resolved to components in `components/ui/icons.tsx`. */
export type IconName =
  | "app-window"
  | "bot"
  | "boxes"
  | "brain-circuit"
  | "braces"
  | "cloud"
  | "code"
  | "coffee"
  | "container"
  | "cpu"
  | "database"
  | "drafting-compass"
  | "eye"
  | "file-code"
  | "flask"
  | "git-branch"
  | "github"
  | "graduation-cap"
  | "hard-drive"
  | "layers"
  | "leaf"
  | "library"
  | "list-ordered"
  | "mic"
  | "network"
  | "palette"
  | "pen-line"
  | "plug"
  | "route"
  | "search"
  | "server"
  | "shield-check"
  | "shopping-basket"
  | "sparkles"
  | "store"
  | "terminal"
  | "users"
  | "wind"
  | "workflow"
  | "wrench"
  | "zap";

export type Accent = "blue" | "violet" | "cyan";

export interface ProjectLink {
  kind: "github" | "live";
  label: string;
  href: string;
}

/** Badge colour family for a project status. */
export type ProjectStatusTone = "green" | "amber" | "blue" | "neutral";

export interface Project {
  id: string;
  title: string;
  /** True for the three featured projects shown first. */
  featured: boolean;
  /** Supplied category label, e.g. "Artificial Intelligence". Omitted if not given. */
  category?: string;
  /** One-line role/type label, e.g. "Full-Stack E-Commerce Platform". */
  tagline: string;
  description: string;
  /** Supplied feature highlights, in the order given. */
  features: string[];
  /** Only technologies that were explicitly supplied. Never infer a stack. */
  tech: string[];
  /** Label used above the tech chips, e.g. "Technology Stack". */
  techLabel: string;
  status?: string;
  /** Visual tone for the status badge; falls back to neutral. */
  statusTone?: ProjectStatusTone;
  /** Image under /public. `null` renders a generated monogram instead. */
  image: string | null;
  imageAlt: string;
  /** True while the image is generated placeholder art rather than a real screenshot. */
  imageIsPlaceholder: boolean;
  accent: Accent;
  icon: IconName;
  monogram: string;
  /** Only real, verified links. Empty until URLs are supplied. */
  links: ProjectLink[];
  /** Optional public note when no links exist yet. */
  linksNote?: string;
}

export interface BuildCapability {
  id: string;
  title: string;
  icon: IconName;
  items: string[];
}

export interface SkillItem {
  name: string;
  icon: IconName;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: IconName;
  items: SkillItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface ExploringItem {
  title: string;
  icon: IconName;
}

export interface EducationInfo {
  /** Short form used in the hero, about facts and section title. */
  degree: string;
  /** Full degree name shown on the education card. */
  degreeFull: string;
  institution: string;
  location: string;
  period: string;
  startYear: number;
  endYear: number;
  summary: string;
  focus: string[];
}

export interface AboutContent {
  heading: string;
  subheading: string;
  /** Phrase within subheading emphasized as the display accent. */
  subheadingAccent?: string;
  paragraphs: string[];
}

/** Accent key for a Beyond Code interest card. */
export type BeyondAccent = "cyan" | "blue" | "amber" | "violet";

export interface BeyondInterest {
  id: string;
  title: string;
  icon: IconName;
  accent: BeyondAccent;
  items: string[];
}

export interface HeroInterest {
  label: string;
  icon: IconName;
}

export interface SeoContent {
  title: string;
  description: string;
  keywords: string[];
  ogAlt: string;
}

export interface PortfolioContent {
  name: string;
  /** Hero / footer wordmark with its trailing period. */
  displayName: string;
  initials: string;
  title: string;
  roleLead: string;
  roleFocus: string;
  /** Availability pill shown in the hero. */
  availability: string;
  tagline: string;
  /** Supporting line under the hero tagline about broader engineering interests. */
  taglineSecondary: string;
  /** Interest tags under the hero copy. */
  interests: HeroInterest[];
  location: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  nav: NavItem[];
  about: AboutContent;
  build: {
    heading: string;
    subheading: string;
    capabilities: BuildCapability[];
  };
  projects: {
    heading: string;
    subheading: string;
    intro: string;
    featuredHeading: string;
    moreHeading: string;
    moreNote: string;
    items: Project[];
  };
  skills: {
    heading: string;
    subheading: string;
    groups: SkillGroup[];
  };
  beyond: {
    heading: string;
    eyebrow: string;
    intro: string;
    note: string;
    items: BeyondInterest[];
  };
  education: EducationInfo;
  experience: {
    heading: string;
    items: ExperienceItem[];
  };
  exploring: {
    heading: string;
    subheading: string;
    items: ExploringItem[];
  };
  contact: {
    heading: string;
    headline: string;
    blurb: string;
  };
  footer: {
    tagline: string;
    note: string;
  };
  seo: SeoContent;
}

export type SceneQuality = "high" | "low";
