import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { profileData } from "@/data/profileData";

export function SiteHeader() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="masthead container">
          <a className="brand" href="/">
            <span className="monogram" aria-hidden="true">
              JK
            </span>
            {profileData.name}
          </a>
          <nav className="site-nav" aria-label="Main navigation">
            <a href="/#about">About</a>
            <a href="/#projects">Projects</a>
            <a href="/#experience">Experience</a>
            <a href="/#contact">Contact</a>
          </nav>
          <div className="header-actions">
            <a
              className="social-link"
              href={profileData.contactInfo.linkedin}
              aria-label="LinkedIn"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
            <a
              className="social-link"
              href={profileData.contactInfo.github}
              aria-label="GitHub"
            >
              <Github size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  const { email, github, linkedin, twitter } = profileData.contactInfo;
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-lead">
            <p className="footer-eyebrow">Contact</p>
            <h2 className="footer-title">
              Get in <em>touch</em>
            </h2>
            <p className="footer-location">
              <MapPin size={15} aria-hidden="true" /> {profileData.location}
            </p>
          </div>
          <div className="footer-actions">
            <a className="footer-email" href={`mailto:${email}`}>
              <Mail size={16} aria-hidden="true" />
              <span>{email}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <nav className="footer-links" aria-label="Social profiles">
              <a href={github}>
                <Github size={15} aria-hidden="true" /> GitHub
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={linkedin}>
                <Linkedin size={15} aria-hidden="true" /> LinkedIn
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={twitter}>
                X
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
