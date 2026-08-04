import { FileText, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { profile } from "../../data/profile";
import { asset } from "../../lib/asset";
import { ButtonAnchor } from "../ui/Button";
import { CopyButton } from "../ui/CopyButton";

function ContactLink({
  href,
  icon: Icon,
  label,
  sub,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  sub: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="card card-hover flex items-center gap-3 p-4"
    >
      <span className="rounded-lg border border-line bg-surface-2 p-2.5 text-ink-soft">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-sm font-medium text-ink">{label}</p>
        <p className="text-xs text-ink-mute">{sub}</p>
      </div>
    </a>
  );
}

export function ContactCard() {
  const mailto = profile.email
    ? `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio contact")}`
    : undefined;

  return (
    <div className="card p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <span className="shrink-0 rounded-lg border border-line bg-surface-2 p-2.5 text-accent">
            <Mail className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[0.7rem] uppercase tracking-wider text-ink-mute">Email</p>
            <p className="truncate text-ink">{profile.email}</p>
          </div>
        </div>
        {profile.email && mailto && (
          <div className="flex shrink-0 gap-2">
            <ButtonAnchor href={mailto}>
              <Mail className="h-4 w-4" /> Email me
            </ButtonAnchor>
            <CopyButton value={profile.email} label="Copy" />
          </div>
        )}
      </div>

      <div className="my-6 border-t border-line" />

      <div className="grid gap-3 sm:grid-cols-3">
        {profile.linkedinUrl && (
          <ContactLink
            href={profile.linkedinUrl}
            icon={Linkedin}
            label="LinkedIn"
            sub="muhammad-danial-afiq"
          />
        )}
        {profile.githubUrl && (
          <ContactLink href={profile.githubUrl} icon={Github} label="GitHub" sub="Danial-Afiq" />
        )}
        <ContactLink
          href={asset(profile.resumeUrl) ?? "#"}
          icon={FileText}
          label="Résumé"
          sub="Download PDF"
        />
      </div>
    </div>
  );
}
