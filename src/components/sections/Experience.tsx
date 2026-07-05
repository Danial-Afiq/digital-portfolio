import { Briefcase, GraduationCap, ShieldCheck } from "lucide-react";
import type { ExperienceItem } from "../../types";
import { experience, education } from "../../data/experience";
import { Container } from "../layout/PageShell";
import { SectionHeading } from "../ui/SectionHeading";
import { Certifications } from "./Certifications";

const kindStyle = {
  Work: {
    icon: Briefcase,
    node: "border-emerald-400/30 text-emerald-300",
    org: "text-emerald-300/90",
  },
  Leadership: {
    icon: ShieldCheck,
    node: "border-violet-400/30 text-violet-300",
    org: "text-violet-300/90",
  },
  Education: {
    icon: GraduationCap,
    node: "border-cyan-400/30 text-cyan-300",
    org: "text-cyan-300/90",
  },
} as const;

function TimelineEntry({ item }: { item: ExperienceItem }) {
  const style = kindStyle[item.kind];
  const Icon = style.icon;
  return (
    <li className="group relative pb-9 pl-14 last:pb-0">
      {/* Spine, fading out below the node (vanishes naturally on the last entry). */}
      <span
        aria-hidden
        className="absolute bottom-0 left-[1.31rem] top-12 w-px bg-gradient-to-b from-line-strong to-transparent"
      />
      {/* Node */}
      <span
        aria-hidden
        className={`absolute left-0 top-0 grid h-[2.65rem] w-[2.65rem] place-items-center rounded-xl border bg-surface transition-shadow group-hover:shadow-[0_0_18px_rgba(52,211,153,0.12)] ${style.node}`}
      >
        <Icon className="h-5 w-5" />
      </span>

      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
        <h4 className="text-[0.95rem] font-medium leading-snug text-ink">{item.role}</h4>
        <span className="font-mono mt-0.5 whitespace-nowrap rounded-full border border-line px-2.5 py-0.5 text-[0.65rem] tracking-wider text-ink-mute">
          {item.period}
        </span>
      </div>
      <p className={`mb-2.5 text-sm ${style.org}`}>{item.org}</p>
      <ul className="space-y-1.5">
        {item.points.map((p, i) => (
          <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
            <span aria-hidden className="font-mono mt-px select-none text-[0.7rem] leading-6 text-ink-mute">
              ▸
            </span>
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </li>
  );
}

function Lane({ label, items }: { label: string; items: ExperienceItem[] }) {
  return (
    <div>
      <h3 className="font-mono mb-6 flex items-baseline gap-2 text-sm uppercase tracking-wider text-ink-mute">
        {label}
        <span className="text-[0.68rem] text-accent">: {String(items.length).padStart(2, "0")}</span>
      </h3>
      <ul>
        {items.map((item) => (
          <TimelineEntry key={item.role} item={item} />
        ))}
      </ul>
    </div>
  );
}

export function Experience() {
  return (
    <section className="border-t border-line py-14 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Experience & education" title="Where I've been" />

        <div className="grid gap-y-12 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-0">
          <Lane label="Experience" items={experience} />
          <div className="border-t border-line pt-12 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <Lane label="Education" items={education} />
          </div>
        </div>

        {/* Certifications: full-width image cards */}
        <div className="mt-12">
          <Certifications />
        </div>
      </Container>
    </section>
  );
}
