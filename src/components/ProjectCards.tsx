import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight, X } from "lucide-react";
import {
  featuredProjects,
  minorProjects,
  type Project,
} from "@/data/projectsData";
import { projectPath, projectTitle } from "@/site";
import { ProjectArtwork, ProjectDetails } from "./ProjectDetails";

function ProjectPreview({ project }: { project: Project }) {
  return <ProjectArtwork project={project} />;
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="case-heading"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="dialog-panel">
        <header className="dialog-header">
          <a className="inline-link" href={projectPath(project)}>
            Open project page <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            aria-label="Close details"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <ProjectDetails project={project} compact />
      </div>
    </dialog>
  );
}

function ProjectLink({
  project,
  featured = false,
  onOpen,
}: {
  project: Project;
  featured?: boolean;
  onOpen: (project: Project) => void;
}) {
  const { name, subtitle } = projectTitle(project);
  function showDetails(event: MouseEvent<HTMLAnchorElement>) {
    // Keep the real page for modified clicks and browsers without modal support.
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !window.HTMLDialogElement?.prototype.showModal
    ) {
      return;
    }
    event.preventDefault();
    onOpen(project);
  }
  return (
    <a
      className={featured ? "project-card" : "mini-project"}
      href={projectPath(project)}
      onClick={showDetails}
      aria-haspopup="dialog"
    >
      {featured && (
        <div aria-hidden="true">
          <ProjectPreview project={project} />
        </div>
      )}
      <div className="project-body">
        <div className="project-copy">
          <h3 className="project-title">
            {name} <span className="subtitle">{subtitle}</span>
          </h3>
          <p className="project-summary">{project.summary}</p>
        </div>
        <ArrowUpRight className="project-arrow" size={19} aria-hidden="true" />
      </div>
    </a>
  );
}

export function FeaturedProjects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section
      className="container section"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <header className="section-heading projects-header">
        <h2 id="projects-heading">
          Featured <em>projects</em>
        </h2>
      </header>
      <div className="project-grid">
        {featuredProjects.map((project) => (
          <ProjectLink
            key={project.slug}
            project={project}
            featured
            onOpen={setActive}
          />
        ))}
      </div>
      <section
        id="minor-projects"
        className="project-archive"
        aria-labelledby="more-heading"
      >
        <h3 id="more-heading">More projects</h3>
        <div className="more-grid">
          {minorProjects.map((project) => (
            <ProjectLink
              key={project.slug}
              project={project}
              onOpen={setActive}
            />
          ))}
        </div>
      </section>
      {active && (
        <ProjectDialog project={active} onClose={() => setActive(null)} />
      )}
    </section>
  );
}
