import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import type { Project } from "../types";
import { asset } from "../lib/asset";
import { projectById, projectLinks } from "../data/projects";
import { Container } from "../components/layout/PageShell";
import { ScreenshotFrame } from "../components/ui/ScreenshotFrame";
import { Gallery } from "../components/ui/Gallery";
import { Lightbox } from "../components/ui/Lightbox";
import { Diagram } from "../components/ui/Diagram";
import { ProjectLinkButtons } from "../components/project/ProjectLinkButtons";
import { TechChip, StatusBadge } from "../components/ui/Chip";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-8">
      <h2 className="eyebrow mb-4">{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-ink-soft">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function MobileScreens({ screens }: { screens: NonNullable<Project["mobileScreens"]> }) {
  const [active, setActive] = useState<(typeof screens)[number]>();
  return (
    <Section title="Mobile shopping flow">
      <div className="flex snap-x gap-4 overflow-x-auto p-1 sm:grid sm:grid-cols-3">
        {screens.map((screen) => (
          <button
            key={screen.src}
            type="button"
            onClick={() => setActive(screen)}
            className="w-3/4 max-w-64 shrink-0 cursor-zoom-in snap-start text-left text-sm text-ink-soft hover:text-accent sm:w-full"
          >
            <img
              className="mb-3 w-full rounded-xl border border-line-strong"
              src={asset(screen.src)}
              alt={screen.alt}
              loading="lazy"
              width="390"
              height="844"
            />
            {screen.caption}
          </button>
        ))}
      </div>
      {active && <Lightbox src={active.src} alt={active.alt} onClose={() => setActive(undefined)} />}
    </Section>
  );
}

function TechGroup({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="mt-5">
      <h2 className="mb-3 font-mono text-[0.7rem] uppercase tracking-wider text-ink-soft">{title}</h2>
      <div className="flex flex-wrap gap-1.5">
        {items.map((t) => <TechChip key={t} label={t} />)}
      </div>
    </div>
  );
}

export function ProjectDetail() {
  const { id } = useParams();
  const project = id ? projectById(id) : undefined;

  if (!project) {
    return (
      <Container className="py-24 text-center">
        <p className="font-mono text-ink-mute">Project not found.</p>
        <Link to="/projects" className="mt-4 inline-block text-accent hover:text-accent-soft">
          ← Back to projects
        </Link>
      </Container>
    );
  }

  const isClient = project.category.includes("Client Work");
  return (
    <article className="py-12 sm:py-16">
      <Container>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-ink-soft transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>

        <div className={isClient ? "mt-6 grid items-center gap-8 lg:grid-cols-[2fr_3fr]" : "mt-6 space-y-8"}>
          <header>
            <div className="mb-3 flex flex-wrap items-center gap-3">
              {project.status !== "Completed" && <StatusBadge status={project.status} />}
              {project.year && (
                <span className="font-mono text-xs text-ink-mute">{project.year}</span>
              )}
              <span className={isClient ? "eyebrow" : "font-mono text-xs uppercase tracking-wider text-ink-mute"}>
                {isClient ? "Client work" : project.category.join(" · ")}
              </span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {project.title}
            </h1>
            {isClient && <p className="mt-2 font-medium text-ink">{project.role}</p>}
            <p className="mt-2 max-w-2xl text-lg text-ink-soft">{isClient ? project.summary : project.tagline}</p>
            <div className="mt-5">
              <ProjectLinkButtons links={projectLinks(project)} />
            </div>
          </header>

          {project.gallery && project.gallery.length > 0 ? (
            <Gallery key={project.id} shots={project.gallery} />
          ) : (
            <ScreenshotFrame
              src={undefined}
              alt={`${project.title} cover`}
              label={project.title}
              accent={project.accent}
              className="card overflow-hidden"
            />
          )}
        </div>

        {/* Body grid: content + meta sidebar */}
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_260px]">
          <div className="min-w-0">
            {!isClient && (
              <Section title="Overview">
                <p className="text-base leading-relaxed text-ink-soft">{project.summary}</p>
              </Section>
            )}

            {project.problem && (
              <Section title={isClient ? "The client brief" : "Problem"}>
                <p className="text-ink-soft">{project.problem}</p>
              </Section>
            )}

            {project.contributions && project.contributions.length > 0 && (
              <Section title="My contribution">
                <BulletList items={project.contributions} />
              </Section>
            )}

            {project.mobileScreens && <MobileScreens screens={project.mobileScreens} />}

            {project.diagram && (
              <Section title="How it works">
                <Diagram diagram={project.diagram} />
              </Section>
            )}

            {project.decisions?.map(({ title, explanation }) => (
              <Section key={title} title={title}>
                <p className="text-ink-soft">{explanation}</p>
              </Section>
            ))}

            {project.features && project.features.length > 0 && (
              <Section title="Key features">
                <BulletList items={project.features} />
              </Section>
            )}

            {project.engineering && project.engineering.length > 0 && (
              <Section title={isClient ? "Cart validation and testing" : "Security / engineering decisions"}>
                <BulletList items={project.engineering} />
              </Section>
            )}

            {project.challenges && (
              <Section title="Challenges">
                <p className="text-ink-soft">{project.challenges}</p>
              </Section>
            )}

            {project.outcome && (
              <Section title="Outcome">
                <p className="text-ink-soft">{project.outcome}</p>
              </Section>
            )}

            {project.lessons && project.lessons.length > 0 && (
              <Section title="What I learned">
                <BulletList items={project.lessons} />
              </Section>
            )}

            {project.improvements && project.improvements.length > 0 && (
              <Section title="What I'd improve">
                <BulletList items={project.improvements} />
              </Section>
            )}

          </div>

          {/* Meta sidebar */}
          <aside className="lg:sticky lg:top-20 lg:h-fit">
            <div className="card p-5">
              <h2 className="font-mono mb-3 text-[0.7rem] uppercase tracking-wider text-ink-soft">
                {isClient ? "Project type" : "Role"}
              </h2>
              <p className="text-sm text-ink-soft">
                {isClient ? project.category.slice(1).join(" · ") : project.role ?? "Not specified"}
              </p>
              <TechGroup title="Tech stack" items={project.tech} />
              <TechGroup title="Platforms" items={project.platforms} />
              <TechGroup title="Skills" items={project.skills} />
            </div>
          </aside>
        </div>
      </Container>
    </article>
  );
}
