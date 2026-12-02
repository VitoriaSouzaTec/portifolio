import { projects } from "@/data/portfolio";
import SectionHeading from "@/components/section-heading";
import ProjectCard from "./project-card";

export default function ProjectsSection() {
  return (
    <section id="projetos" className="site-width site-section">
      <SectionHeading>Projetos selecionados</SectionHeading>
      <div className="projects-grid">
        {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
      </div>
    </section>
  );
}
