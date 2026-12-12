import { ContactSection } from "@/components/ContactSection";
import { Dost11Section } from "@/components/Dost11Section";
import { HeroSection } from "@/components/HeroSection";
import { InteractiveEffects } from "@/components/InteractiveEffects";
import { ScanScamSection } from "@/components/ScanScamSection";
import { SideSection } from "@/components/SideSection";
import { featuredProjects, sideProjects } from "@/content/projects";

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="featsec" aria-label="Featured work">
        <div className="feat">
          <h2 className="flbl">Featured work</h2>
          {featuredProjects.map(project => (
            <a className="fcard" href={`#${project.id}`} key={project.id}>
              <p className="num">{project.label}</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <span className="go">
                <u>Read the case</u> <i>→</i>
              </span>
            </a>
          ))}
        </div>

        <div className="also">
          <h2 className="flbl">Contributions</h2>
          {sideProjects.map(project => (
            <a className="crow2" href={`#${project.id}`} key={project.title}>
              <span className="ct">
                <b>{project.title}</b>
                <span>{project.shortSummary}</span>
              </span>
              <span className="dt">
                <u>Details</u> <i>↓</i>
              </span>
            </a>
          ))}
        </div>
      </section>

      <Dost11Section />
      <ScanScamSection />
      <SideSection />
      <ContactSection />
      <InteractiveEffects />
    </>
  );
}
