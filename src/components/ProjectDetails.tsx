import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projectsData";
import { projectCover, projectTitle } from "@/site";

export function TechnologyList({ items }: { items: string[] }) {
  return (
    <ul className="chips">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ProjectArtwork({ project }: { project: Project }) {
  const cover = projectCover(project);
  if (cover) {
    return (
      <div className="project-media">
        <img
          src={cover}
          width="1024"
          height="500"
          alt={project.coverAlt}
          decoding="async"
        />
      </div>
    );
  }
  if (project.slug !== "elite-paper") return null;

  return (
    <div className="project-media paper-cover" aria-hidden="true">
      <div className="paper-mark">
        <img src={`/${project.image}`} width="45" height="45" alt="" />
        <span>{projectTitle(project).name}</span>
      </div>
    </div>
  );
}

function ProjectGallery({ project }: { project: Project }) {
  if (!project.gallery) return <ProjectArtwork project={project} />;
  return (
    <div className="case-gallery">
      {project.gallery.map((shot) => (
        <figure key={shot.file}>
          <img
            src={`/project-media/${project.slug}/${shot.file}.webp`}
            width="675"
            height="1200"
            alt={shot.caption}
            decoding="async"
          />
          <figcaption>{shot.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function ProjectDetails({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const { name, subtitle } = projectTitle(project);
  const { github, playstore, playstoreLabel, demo } = project.links;
  const Heading = compact ? "h2" : "h1";
  const Subheading = compact ? "h3" : "h2";
  return (
    <div className="case-intro">
      <div>
        <Heading id="case-heading">{name}</Heading>
        <p className="case-deck">{subtitle}</p>
        <div className="prose">
          {project.description.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <Subheading className="case-subtitle">Technology</Subheading>
        <TechnologyList items={project.techStack} />
        <div className="hero-actions">
          <a className="button button-primary" href={github}>
            <Github size={17} aria-hidden="true" /> View code
          </a>
          {playstore && (
            <a className="button" href={playstore}>
              {playstoreLabel || "Google Play"}{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          {demo && (
            <a className="button" href={demo}>
              View web app <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      <ProjectGallery project={project} />
    </div>
  );
}
