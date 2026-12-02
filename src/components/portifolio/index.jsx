import { projects } from "@/data/portfolio";
import SectionHeading from "@/components/section-heading";
import ProjectCard from "./project-card";

const featured = projects.filter((project) => project.featured);
const additional = projects.filter((project) => !project.featured && project.id !== "cursos");

export default function ProjectsSection() {
  return (
    <section id="projetos" className="site-width site-section">
      <SectionHeading>Projetos selecionados</SectionHeading>
      <div className="projects-grid featured-projects">
        {featured.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
      </div>
      <details className="mt-6">
        <summary className="mb-4">Ver outros projetos</summary>
        <div className="projects-grid">
          {additional.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index + featured.length} />
          ))}
        </div>
      </details>
    </section>
  );
}
