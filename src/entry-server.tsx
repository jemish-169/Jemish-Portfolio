import { renderToString } from "react-dom/server";
import App from "./App";
import { profileData } from "./data/profileData";
import {
  allProjects,
  projectTitle,
  findProject,
  homeDescription,
  homeTitle,
  projectCover,
  projectPath,
  siteOrigin,
} from "./site";

export { siteOrigin };
export const pagePaths = ["/", ...allProjects.map(projectPath)];

export function renderPage(path: string, origin: string) {
  const url = new URL(path, origin).href;
  const home = new URL("/", origin).href;
  const personId = `${home}#jemish-khunt`;
  const project = findProject(path);
  const artwork = project && projectCover(project);
  const image = new URL(artwork || "/portfolio-share.jpg", origin).href;
  const imageAlt =
    project?.coverAlt ||
    "Jemish Khunt, Software Engineer – Android & Kotlin Multiplatform";
  const person = {
    "@type": "Person",
    "@id": personId,
    name: profileData.name,
    url: home,
    jobTitle: "Software Engineer",
    knowsAbout: [
      "Android Development",
      "Kotlin Multiplatform",
      "Jetpack Compose",
      "Android Video SDKs",
    ],
    sameAs: [
      profileData.contactInfo.github,
      profileData.contactInfo.linkedin,
      profileData.contactInfo.twitter,
    ],
  };
  const structuredData =
    path === "/"
      ? {
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": url,
          url,
          mainEntity: person,
        }
      : project
        ? {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "SoftwareSourceCode",
                name: projectTitle(project).name,
                description: project.description[0],
                url,
                image,
                codeRepository: project.links.github,
                author: person,
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Portfolio",
                    item: home,
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: projectTitle(project).name,
                    item: url,
                  },
                ],
              },
            ],
          }
        : undefined;

  return {
    markup: renderToString(<App pathname={path} />),
    title: project
      ? `${project.title} | ${profileData.name}`
      : path === "/"
        ? homeTitle
        : `Page not found | ${profileData.name}`,
    description: project
      ? project.description[0]
      : path === "/"
        ? homeDescription
        : undefined,
    canonical: structuredData && url,
    image,
    imageAlt,
    imageType: artwork ? "image/webp" : "image/jpeg",
    imageWidth: artwork ? 1024 : 1200,
    imageHeight: artwork ? 500 : 630,
    structuredData,
  };
}
