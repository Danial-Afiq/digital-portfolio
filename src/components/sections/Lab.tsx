import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { LabModule } from "../../data/lab";
import { labModules } from "../../data/lab";
import { Container } from "../layout/PageShell";
import { SectionHeading } from "../ui/SectionHeading";

type Accent = LabModule["accent"];

const accentIcon: Record<Accent, string> = {
  emerald: "text-emerald-300 border-emerald-400/25 bg-emerald-400/10",
  violet: "text-violet-300 border-violet-400/25 bg-violet-400/10",
  cyan: "text-cyan-300 border-cyan-400/25 bg-cyan-400/10",
  amber: "text-amber-300 border-amber-400/25 bg-amber-400/10",
};

const accentStatus: Record<Accent, string> = {
  emerald: "text-emerald-300 border-emerald-400/30",
  violet: "text-violet-300 border-violet-400/30",
  cyan: "text-cyan-300 border-cyan-400/30",
  amber: "text-amber-300 border-amber-400/30",
};

function ModuleCard({ module }: { module: LabModule }) {
  const Icon = module.icon;
  return (
    <article className="group relative flex flex-col bg-surface p-5 transition-colors hover:bg-surface-2">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span
          className={`grid h-10 w-10 place-items-center rounded-lg border ${accentIcon[module.accent]}`}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <span
          className={`font-mono rounded-full border px-2.5 py-0.5 text-[0.65rem] tracking-widest ${accentStatus[module.accent]}`}
        >
          {module.status}
        </span>
      </div>
      <h3 className="text-[0.95rem] font-semibold text-ink">{module.name}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-soft">{module.blurb}</p>
      {module.href && (
        <Link
          to={module.href}
          className="font-mono mt-4 inline-flex w-fit items-center gap-1 text-[0.72rem] uppercase tracking-wider text-ink-mute transition-colors before:absolute before:inset-0 before:content-[''] group-hover:text-accent"
        >
          {module.linkLabel ?? "view related"}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </article>
  );
}

/**
 * Dashboard-style "lab": the areas I actively work in, framed as modules on
 * an ops console. Every status chip is factual (a cert, a build, a result).
 */
export function Lab() {
  return (
    <section className="border-t border-line py-14 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Security / cloud lab" title="Inside the lab">
          The areas I actively work in. Every status is backed by something real: a
          certification, a shipped pipeline, or a competition result.
        </SectionHeading>

        <div className="card overflow-hidden">
          {/* Console header */}
          <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2.5">
            <span className="font-mono text-[0.72rem] text-ink-mute">
              <span className="text-accent">lab</span>/modules
            </span>
            <span className="font-mono inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-widest text-ink-mute">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden />
              {labModules.length} modules loaded
            </span>
          </div>

          {/* Hairline module grid */}
          <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {labModules.map((module) => (
              <ModuleCard key={module.id} module={module} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
