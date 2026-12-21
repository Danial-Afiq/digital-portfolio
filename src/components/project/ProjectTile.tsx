import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../types";
import { coverOf, primaryLink } from "../../data/projects";
import { ScreenshotFrame } from "../ui/ScreenshotFrame";
import { ProjectLinkButtons } from "./ProjectLinkButtons";
import { TechChip, StatusBadge } from "../ui/Chip";

/** Large, screenshot-forward tile used in the Featured Work grid. */
export function ProjectTile({ project, wide = false }: { project: Project; wide?: boolean }) {
  const link = primaryLink(project);
  const showStatus = project.status !== "Completed";
  const tags = project.tech.slice(0, 3);
  if (wide && project.platforms?.length) tags.push(project.platforms[0]);

  return (
    <article className={`card card-hover group relative flex flex-col overflow-hidden ${wide ? "md:col-span-2 lg:grid lg:grid-cols-2 lg:items-center" : ""}`}>
      <ScreenshotFrame
        src={coverOf(project)}
        alt={`${project.title} preview`}
        label={project.title}
        accent={project.accent}
        className={wide ? "border-b border-line lg:border-b-0 lg:border-r" : "border-b border-line"}
      />
      {link && !wide && (
        <div className="absolute right-3 top-3 z-10">
          <ProjectLinkButtons links={[link]} size="sm" overlay />
        </div>
      )}
      <div className={`flex flex-1 flex-col p-5 ${wide ? "sm:p-8" : ""}`}>
        {wide && <p className="mb-2 font-mono text-xs text-ink-soft">{project.role} · {project.year}</p>}
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-ink">
            <Link
              to={`/projects/${project.id}`}
              className="before:absolute before:inset-0 before:content-['']"
            >
              {project.title}
            </Link>
          </h3>
          {showStatus && <StatusBadge status={project.status} />}
        </div>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-ink-soft">{wide ? project.summary : project.tagline}</p>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <TechChip key={t} label={t} />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors group-hover:text-accent-soft">
            View case study
            <ArrowUpRight className="h-4 w-4" />
          </span>
          {wide && link && <ProjectLinkButtons links={[link]} size="sm" />}
        </div>
      </div>
    </article>
  );
}
