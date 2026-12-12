import { Dost11Section } from "@/components/Dost11Section";
import { ScanScamSection } from "@/components/ScanScamSection";
import { ShowNote } from "@/components/ShowNote";
import { profile } from "@/content/profile";
import { featuredProjects, sideProjects } from "@/content/projects";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="intro-title">
        <p className="eyebrow">
          <strong>{profile.role}</strong> · {profile.location}
        </p>
        <h1 id="intro-title">{profile.name}</h1>
        <p className="intro">{profile.intro}</p>
      </section>

      <section id="projects" className="featured-section" aria-labelledby="projects-title">
        <h2 id="projects-title">Featured work</h2>
        <div className="featured-list">
          {featuredProjects.map(project => (
            <article className="project-card" key={project.id}>
              <h3>
                <a href={`#${project.id}`}>{project.title}</a>
              </h3>
              <p>{project.summary}</p>
              <a href={`#${project.id}`} className="card-cta">
                Read case study ↓
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="featured-section" aria-labelledby="side-summary-title">
        <h2 id="side-summary-title">Side work</h2>
        <div className="side-list">
          {sideProjects.map(project => (
            <article className="side-item" key={project.id}>
              <div className="side-item-head">
                <h3>
                  <a href={`#${project.id}`}>{project.title}</a>
                </h3>
                <a href={`#${project.id}`} className="small-note">
                  Details ↓
                </a>
              </div>
              <p>{project.shortSummary}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="case-studies-divider">
        <span>Case studies</span>
      </div>

      <Dost11Section />
      <ScanScamSection />

      <section id="side" className="case-study case-section" aria-labelledby="side-title">
        <header className="case-header">
          <h2 id="side-title">Side work</h2>
        </header>
        <div className="side-detail-list">
          {sideProjects.map(project => (
            <article id={project.id} className="side-detail" key={project.id}>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <p className="muted small-note">
                {project.technologies.join(" · ")} ·{" "}
                {project.links.length > 0 ? (
                  project.links.map((link, index) => (
                    <span key={link.href}>
                      {index > 0 && " · "}
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label} →
                      </a>
                    </span>
                  ))
                ) : (
                  <span className="ph">{project.placeholderLink}</span>
                )}
              </p>
              {project.visualNote && <ShowNote>{project.visualNote}</ShowNote>}
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <p>
          Based in {profile.location} · <span className="ph">{profile.workRights}</span>
        </p>
        <ul className="contact-list">
          <li>
            Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            GitHub:{" "}
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              {profile.github}
            </a>
          </li>
          <li>
            LinkedIn:{" "}
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              {profile.linkedin}
            </a>
          </li>
          <li>
            Résumé:{" "}
            {profile.resumeAvailable ? (
              <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/resume.pdf`}>View PDF</a>
            ) : (
              <span className="ph">[PDF link]</span>
            )}
          </li>
        </ul>
      </section>
    </>
  );
}
