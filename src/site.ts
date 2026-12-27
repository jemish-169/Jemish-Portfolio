import {
  featuredProjects,
  minorProjects,
  type Project,
} from "./data/projectsData";
import { profileData } from "./data/profileData";

export const siteOrigin = "https://jemish-khunt.netlify.app";
export const resumeUrl = "https://jemish-resume.netlify.app/";
export const homeTitle = `${profileData.name} | Software Engineer – Android & Kotlin Multiplatform`;
export const homeDescription =
  "Jemish Khunt is a software engineer building Android apps, Kotlin Multiplatform projects, and video SDKs. Explore projects, experience, and technical skills.";

export const allProjects = [...featuredProjects, ...minorProjects];
export function projectTitle(project: Project) {
  const [name, subtitle] = project.title.split(" – ");
  return { name, subtitle };
}
export const projectPath = (project: Project) => `/projects/${project.slug}/`;
export const projectCover = (project: Project) =>
  project.coverAlt ? `/project-media/${project.slug}/cover.webp` : undefined;
export const findProject = (path: string) =>
  allProjects.find((project) => projectPath(project) === path);
export const normalizePath = (path: string) =>
  path.endsWith("/") ? path : `${path}/`;
