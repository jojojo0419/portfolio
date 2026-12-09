import { ProjectCard } from "@/components/ProjectCard";
import { profile, experience } from "@/content/profile";
import { projects } from "@/content/projects";

export default function Home() {
  return <>
    <section className="hero" aria-labelledby="intro-title">
      <p className="eyebrow">{profile.role} · {profile.location}</p>
      <h1 id="intro-title">Hi, I’m Minjoo.</h1>
      <p className="intro">{profile.intro}</p>
      <div className="links">
        <a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a>
        {profile.resumeAvailable && <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/resume.pdf`}>View résumé</a>}
      </div>
    </section>
    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Selected projects</h2>
      <div className="project-grid">{projects.map(project => <ProjectCard key={project.slug} project={project} />)}</div>
    </section>
    <section id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      {experience.map(item => <article className="experience" key={item.company}>
        <h3>{item.role} · {item.company}</h3><p className="muted">{item.period}</p><p>{item.description}</p>
      </article>)}
    </section>
    <section id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2><p>Get in touch at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
    </section>
  </>;
}
