import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectDetails } from "@/components/ProjectDetails";
import type { Project } from "@/data/projectsData";
import { allProjects, projectPath, projectTitle } from "@/site";

export default function ProjectPage({ project }: { project: Project }) {
  const next =
    allProjects[(allProjects.indexOf(project) + 1) % allProjects.length];
  return (
    <main className="container case-page" id="main">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a className="inline-link" href="/#projects">
          <ArrowLeft size={15} aria-hidden="true" /> All projects
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{projectTitle(project).name}</span>
      </nav>
      <ProjectDetails project={project} />
      <nav className="section next-project" aria-label="Next project">
        <a className="inline-link" href={projectPath(next)}>
          {projectTitle(next).name} <ArrowRight size={17} aria-hidden="true" />
        </a>
      </nav>
    </main>
  );
}
