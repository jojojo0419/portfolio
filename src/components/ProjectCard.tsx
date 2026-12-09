import Link from "next/link";
import type { Project } from "@/content/projects";
export function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card">
    <h3><Link href={`/projects/${project.slug}/`}>{project.title}</Link></h3>
    <p>{project.summary}</p>
    {project.technologies.length > 0 && <ul className="tags" aria-label="Technologies">{project.technologies.map(tag => <li key={tag}>{tag}</li>)}</ul>}
    <Link href={`/projects/${project.slug}/`}>View project →</Link>
  </article>;
}
