import {
  AppWindow,
  Bot,
  Boxes,
  Braces,
  BrainCircuit,
  Cloud,
  Code2,
  Coffee,
  Container,
  Cpu,
  Database,
  DraftingCompass,
  Eye,
  FileCode2,
  FlaskConical,
  GitBranch,
  GraduationCap,
  HardDrive,
  Layers,
  Leaf,
  Library,
  ListOrdered,
  Mic,
  Network,
  Palette,
  PenLine,
  Plug,
  Route,
  Search,
  Server,
  ShieldCheck,
  ShoppingBasket,
  Sparkles,
  Store,
  Terminal,
  Users,
  Wind,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/types";

const iconMap: Record<IconName, LucideIcon> = {
  "app-window": AppWindow,
  bot: Bot,
  boxes: Boxes,
  "brain-circuit": BrainCircuit,
  braces: Braces,
  cloud: Cloud,
  code: Code2,
  coffee: Coffee,
  container: Container,
  cpu: Cpu,
  database: Database,
  "drafting-compass": DraftingCompass,
  eye: Eye,
  "file-code": FileCode2,
  flask: FlaskConical,
  "git-branch": GitBranch,
  github: GitBranch, // overridden below by the brand mark
  "graduation-cap": GraduationCap,
  "hard-drive": HardDrive,
  layers: Layers,
  leaf: Leaf,
  library: Library,
  "list-ordered": ListOrdered,
  mic: Mic,
  network: Network,
  palette: Palette,
  "pen-line": PenLine,
  plug: Plug,
  route: Route,
  search: Search,
  server: Server,
  "shield-check": ShieldCheck,
  "shopping-basket": ShoppingBasket,
  sparkles: Sparkles,
  store: Store,
  terminal: Terminal,
  users: Users,
  wind: Wind,
  workflow: Workflow,
  wrench: Wrench,
  zap: Zap,
};

/** GitHub's brand mark (Lucide no longer ships brand icons). */
export function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      focusable="false"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/** LinkedIn's brand mark (Lucide no longer ships brand icons). */
export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      focusable="false"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

interface PortfolioIconProps {
  name: IconName;
  className?: string;
}

export function PortfolioIcon({ name, className }: PortfolioIconProps) {
  if (name === "github") {
    return <GitHubIcon className={className} />;
  }
  const Icon = iconMap[name];
  return <Icon aria-hidden="true" strokeWidth={1.6} className={className} />;
}
