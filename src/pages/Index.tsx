import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  Code,
  Database,
  Rocket,
  Smartphone,
} from "lucide-react";
import { FeaturedProjects } from "@/components/ProjectCards";
import { TechnologyList } from "@/components/ProjectDetails";
import { educationHistory } from "@/data/educationData";
import { experiences } from "@/data/experienceData";
import { codingProfiles, profileData } from "@/data/profileData";
import { skills } from "@/data/skillsData";
import { resumeUrl } from "@/site";

function Hero() {
  const [givenName, ...familyName] = profileData.name.split(" ");
  const [role, specialization] = profileData.title.split(" · ");
  return (
    <section
      className="hero container"
      id="home"
      aria-labelledby="hero-heading"
    >
      <div className="hero-heading-group">
        <p className="eyebrow">{role}</p>
        <h1 id="hero-heading">
          <span>{givenName}</span>{" "}
          <span className="surname">{familyName.join(" ")}</span>
        </h1>
      </div>
      <div className="hero-details">
        <div className="intro">
          <strong>{specialization}</strong>
          <p>{profileData.shortBio}</p>
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore projects <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a className="button" href={resumeUrl}>
            View resume <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section
      className="container section"
      id="experience"
      aria-labelledby="experience-heading"
    >
      <header className="section-heading">
        <h2 id="experience-heading">Experience</h2>
      </header>
      <div>
        {experiences.map((experience, index) => (
          <details
            open={index === 0}
            className="timeline-item"
            key={`${experience.company}-${experience.title}`}
          >
            <summary>
              <span>
                <strong>{experience.title}</strong>
                <span className="company">{experience.company}</span>
              </span>
              <span className="date">{experience.period}</span>
              <ChevronDown aria-hidden="true" size={18} />
            </summary>
            <ul>
              {experience.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <TechnologyList items={experience.skills} />
            {experience.project && (
              <a className="inline-link" href={experience.project.url}>
                View {experience.project.name}{" "}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </details>
        ))}
      </div>
    </section>
  );
}

const focusAreas = [
  {
    icon: Smartphone,
    title: "Android Development",
    description: "Native apps with Kotlin and Compose.",
  },
  {
    icon: Code,
    title: "DSA Practice",
    description: "Practicing algorithms and problem solving.",
  },
  {
    icon: Database,
    title: "Backend Exploration",
    description: "Building APIs for mobile apps.",
  },
  {
    icon: Rocket,
    title: "Building Solutions",
    description: "Publishing independent Kotlin Multiplatform apps.",
  },
];

function About() {
  return (
    <section
      className="container section"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="content-split">
        <header className="section-heading">
          <h2 id="about-heading">About me</h2>
        </header>
        <div className="prose">
          <p>
            I started building Android apps in my second year of computer
            engineering. Working on my own projects taught me to break down
            problems, try different approaches, and learn from what didn’t work.
            I still enjoy taking an idea from the first prototype to an app
            people can use.
          </p>
        </div>
      </div>
      <div className="focus-areas">
        {focusAreas.map(({ icon: Icon, title, description }) => (
          <article key={title}>
            <h3>
              <Icon size={18} aria-hidden="true" /> {title}
            </h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function TechnicalSkills() {
  return (
    <section
      className="container section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <header className="section-heading">
        <h2 id="skills-heading">Technical skills</h2>
      </header>
      <div className="skills-grid">
        {skills.map((group) => (
          <article className="skill-group" key={group.category}>
            <h3>{group.category}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section
      className="container section"
      id="education"
      aria-labelledby="education-heading"
    >
      <header className="section-heading">
        <h2 id="education-heading">Education</h2>
      </header>
      <div>
        {educationHistory.map((item) => (
          <article key={item.degree} className="timeline-item">
            <header>
              <div>
                <h3>{item.degree}</h3>
                <p className="company">{item.institution}</p>
              </div>
              <p className="date">{item.period}</p>
            </header>
            <p>{item.grade}</p>
            {item.courses.length > 0 && (
              <details className="courses">
                <summary>
                  Courses <ChevronDown size={16} aria-hidden="true" />
                </summary>
                <TechnologyList items={item.courses} />
              </details>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function CodingProfiles() {
  return (
    <section
      className="container section"
      id="coding-profiles"
      aria-labelledby="profiles-heading"
    >
      <header className="section-heading">
        <h2 id="profiles-heading">Coding profiles</h2>
      </header>
      <div className="profile-links">
        {codingProfiles.map((profile) => (
          <a
            className="button button-small"
            href={profile.url}
            key={profile.name}
          >
            <img src={profile.icon} width="17" height="17" alt="" />
            {profile.name} <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}

export default function Index() {
  return (
    <main id="main">
      <Hero />
      <About />
      <FeaturedProjects />
      <TechnicalSkills />
      <Experience />
      <Education />
      <CodingProfiles />
    </main>
  );
}
