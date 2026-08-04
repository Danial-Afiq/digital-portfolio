import { ArrowRight, Github, Linkedin, FileText } from "lucide-react";
import { profile } from "../../data/profile";
import { asset } from "../../lib/asset";
import { Container } from "../layout/PageShell";
import { ButtonLink, ButtonAnchor } from "../ui/Button";
import { Portrait } from "../ui/Portrait";

export function Hero() {
  return (
    <section className="border-b border-line py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_260px]">
          <div>
            <p className="eyebrow mb-5">{profile.location} · Available for internships</p>
            <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
              {profile.name}
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-3 text-xl text-ink">{profile.role}</p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              {profile.tagline}
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              {profile.seeking}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink to="/projects">
                Projects <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonAnchor href={asset(profile.resumeUrl) ?? "#"} variant="ghost">
                <FileText className="h-4 w-4" /> Resume
              </ButtonAnchor>
              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                  className="rounded-lg border border-line-strong p-2.5 text-ink-soft transition-colors hover:border-accent hover:text-accent"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                  className="rounded-lg border border-line-strong p-2.5 text-ink-soft transition-colors hover:border-accent hover:text-accent"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
          <Portrait
            src={profile.photo}
            name={profile.name}
            className="aspect-square w-full max-w-[260px] justify-self-start lg:justify-self-end"
          />
        </div>
      </Container>
    </section>
  );
}
