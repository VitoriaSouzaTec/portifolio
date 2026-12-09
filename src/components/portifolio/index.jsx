import SectionHeading from "@/components/section-heading";
import ProjectCard from "./project-card";

export default function ProjectsSection({ projects, locale, t }) {
  const featured = projects.filter((project) => project.featured);
  const additional = projects.filter((project) => !project.featured);
  return (
    <section id="projetos" className="site-width site-section">
      <SectionHeading>{t.projects}</SectionHeading>
      <div className="projects-grid featured-projects">
        {featured.map((project, index) => <ProjectCard key={project.id} project={project} locale={locale} t={t} index={index} />)}
      </div>
      <details className="mt-6">
        <summary className="mb-4">{t.moreProjects}</summary>
        <div className="projects-grid">
          {additional.map((project, index) => (
            <ProjectCard key={project.id} project={project} locale={locale} t={t} index={index + featured.length} />
          ))}
        </div>
      </details>
    </section>
  );
}
