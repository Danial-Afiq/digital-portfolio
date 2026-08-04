import { featuredProjects } from "../../data/projects";
import { Container } from "../layout/PageShell";
import { SectionHeading } from "../ui/SectionHeading";
import { ProjectTile } from "../project/ProjectTile";

export function FeaturedWork() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Work" title="Selected projects" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectTile key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
