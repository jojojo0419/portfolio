import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  return { title: project?.title ?? "Project not found", description: project?.summary };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return <article className="case-study">
    <Link href="/#projects">← All projects</Link>
    <header className="case-header"><h1>{project.title}</h1><p className="intro">{project.summary}</p>
      {project.technologies.length > 0 && <ul className="tags" aria-label="Technologies">{project.technologies.map(tag => <li key={tag}>{tag}</li>)}</ul>}
    </header>
    <section><h2>Overview</h2><p>{project.overview}</p></section>
    <section><h2>My contribution</h2><p>{project.contribution}</p></section>
    <section><h2>Key decisions</h2><ul>{project.decisions.map(decision => <li key={decision}>{decision}</li>)}</ul></section>
    <section><h2>Results & limitations</h2><p>{project.results}</p></section>
    {project.links.length > 0 && <section><h2>Links</h2><div className="links">{project.links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</div></section>}
  </article>;
}
