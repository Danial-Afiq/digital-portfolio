import { skillGroups } from "../../data/skills";
import { Container } from "../layout/PageShell";
import { SectionHeading } from "../ui/SectionHeading";

/** Skills for a group by its name in data/skills.ts (names must match). */
const skillsOf = (name: string) => skillGroups.find((g) => g.group === name)?.skills ?? [];

function Cell({
  label,
  note,
  skills,
  tone = "default",
  className = "",
}: {
  label: string;
  note: string;
  skills: string[];
  tone?: "default" | "rail";
  className?: string;
}) {
  const labelColor = tone === "rail" ? "text-violet" : "text-accent";
  return (
    <div className={`flex flex-col bg-surface p-4 sm:p-5 ${className}`}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className={`font-mono text-xs font-semibold uppercase tracking-wider ${labelColor}`}>
          {label}
        </h3>
        <span className="font-mono text-[0.62rem] uppercase tracking-widest text-ink-mute">
          {note}
        </span>
      </div>
      <div className="flex flex-wrap content-start gap-1.5">
        {skills.map((skill) => (
          <span
            key={skill}
            className="font-mono rounded-md border border-line bg-surface-2 px-2 py-0.5 text-[0.72rem] text-ink-soft"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * The stack drawn as a system schematic instead of badge rows: languages on
 * top, interface/service layers in the middle, cloud as the foundation, and
 * security + forensics as a cross-cutting rail down the side.
 */
export function TechStack() {
  return (
    <section className="border-t border-line py-14 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Technical stack" title="How the stack fits together">
          Layered like the systems I build, with security running through every layer, not
          bolted on at the end.
        </SectionHeading>

        <div className="card overflow-hidden">
          {/* Console header */}
          <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2.5">
            <span className="font-mono text-[0.72rem] text-ink-mute">
              <span className="text-accent">stack</span>.map
            </span>
            <span className="font-mono text-[0.68rem] uppercase tracking-widest text-ink-mute">
              layered view
            </span>
          </div>

          <div className="grid gap-px bg-line lg:grid-cols-[1fr_1fr_0.9fr] lg:grid-rows-[auto_1fr_auto]">
            <Cell
              label="Languages"
              note="core"
              skills={skillsOf("Languages")}
              className="lg:col-span-2"
            />
            <Cell
              label="Security"
              note="cross-cutting"
              skills={skillsOf("Security")}
              tone="rail"
              className="order-last lg:order-none lg:col-start-3 lg:row-span-2 lg:row-start-1"
            />
            <Cell label="Frontend" note="interface layer" skills={skillsOf("Frontend")} />
            <Cell label="Backend" note="service layer" skills={skillsOf("Backend")} />
            <Cell
              label="Cloud / DevOps"
              note="foundation"
              skills={skillsOf("Cloud / DevOps")}
              className="lg:col-span-2"
            />
            <Cell
              label="Forensics & Tools"
              note="toolkit"
              skills={skillsOf("Forensics & Tools")}
              tone="rail"
              className="order-last lg:order-none lg:col-start-3"
            />
          </div>

          <div className="border-t border-line bg-surface-2 px-4 py-2">
            <p className="font-mono text-[0.66rem] uppercase tracking-widest text-ink-mute">
              <span className="text-violet">//</span> security applies at every layer
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
