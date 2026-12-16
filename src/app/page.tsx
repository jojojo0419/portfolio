import { ContactSection } from "@/components/ContactSection";
import { Dost11DesignSystemSection } from "@/components/Dost11DesignSystemSection";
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
          {sideProjects.filter(project => !project.hidden).map(project => (
            <a className="fcard sm" href={`#${project.id}`} key={project.id}>
              <span className="fbody">
                <span className="num">{project.kind}</span>
                <b className="ftitle">{project.title}</b>
                <span className="fsum">{project.shortSummary}</span>
              </span>
              <span className="go down">
                <u>Details</u> <i>↓</i>
              </span>
            </a>
          ))}
        </div>
      </section>

      <Dost11DesignSystemSection />
      <ScanScamSection />
      <SideSection />
      <ContactSection />
      <InteractiveEffects />
    </>
  );
}
