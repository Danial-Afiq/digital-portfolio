import {
  Cloud,
  Fingerprint,
  Flag,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/**
 * A module on the Lab dashboard. Every `status` must be true and backed by
 * something real (a cert, a project, a competition result), no fake metrics.
 */
export type LabModule = {
  id: string;
  name: string;
  /** One honest line about what this area actually looks like in practice. */
  blurb: string;
  icon: LucideIcon;
  /** Short mono status chip, e.g. "CERTIFIED". Keep it truthful. */
  status: string;
  accent: "emerald" | "violet" | "cyan" | "amber";
  /** Internal route for "view related" (project detail or filtered list). */
  href?: string;
  /** Mono footer label for the link. */
  linkLabel?: string;
};

export const labModules: LabModule[] = [
  {
    id: "web-security",
    name: "Web security",
    blurb: "OWASP Top 10 hardening, secure session and input handling; patched a deliberately vulnerable Flask app end to end.",
    icon: ShieldCheck,
    status: "APPLIED",
    accent: "emerald",
    href: "/projects?category=Security",
    linkLabel: "security projects",
  },
  {
    id: "cloud",
    name: "Cloud & AWS",
    blurb: "AWS Certified Cloud Practitioner. Automated file-handling and reporting with S3 + Lambda during my PwC internship.",
    icon: Cloud,
    status: "CERTIFIED",
    accent: "amber",
    href: `/projects?category=${encodeURIComponent("Cloud / DevOps")}`,
    linkLabel: "cloud work",
  },
  {
    id: "devops",
    name: "DevOps & CI",
    blurb: "GitHub Actions builds for the Vault desktop app; Dockerised workflows under competition constraints.",
    icon: Workflow,
    status: "IN USE",
    accent: "cyan",
    href: "/projects/secure-folder-vault",
    linkLabel: "vault app pipeline",
  },
  {
    id: "ai-dev",
    name: "AI-assisted development",
    blurb: "AI tooling as a daily pair, with human review on every change. Competition work across ASR, CV, and RAG at BrainHack TIL-AI.",
    icon: Sparkles,
    status: "DAILY",
    accent: "violet",
    href: "/projects/brainhack-til-ai-2026",
    linkLabel: "til-ai 2026",
  },
  {
    id: "ctf",
    name: "CTF & competitions",
    blurb: "Team shortlisted for the CDDC 2026 Finals: jeopardy challenges across crypto, reverse engineering, and forensics.",
    icon: Flag,
    status: "FINALIST",
    accent: "emerald",
    href: "/projects/brainhack-cddc-2026",
    linkLabel: "cddc 2026",
  },
  {
    id: "forensics",
    name: "Digital forensics",
    blurb: "Diploma grounding in evidence handling with Autopsy, FTK Imager, and EnCase. CHFI certified.",
    icon: Fingerprint,
    status: "BACKGROUND",
    accent: "violet",
  },
];
