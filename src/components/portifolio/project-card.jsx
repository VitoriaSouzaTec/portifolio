import Link from "next/link";
import { caseStudies } from "@/data/studies";
import Image from "next/image";
import { socials } from "@/data/portfolio";

const githubProfile = socials.find(({ icon }) => icon === "github").url;

export default function ProjectCard({ project, index, locale, t }) {
  const hasStudy = Boolean(caseStudies[project.id]);
  return (
    <article className="project-card">
      <p className="file-label">{t.project}_{String(index + 1).padStart(2, "0")}</p>
      {project.image && (
        <div className="project-image">
          <Image
            src={project.image}
            alt={project.imageAlt ?? `${t.screenshot} ${project.title}`}
            fill
            sizes="(min-width: 1600px) 640px, (min-width: 650px) 45vw, 92vw"
          />
        </div>
      )}
      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.tags.length > 0 && (
          <ul className="tags" aria-label={t.technologies}>
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        )}
        {(project.deployUrl || project.githubUrl || hasStudy) && (
          <div className="project-links">
            {project.deployUrl && <a href={project.deployUrl} target="_blank" rel="noopener noreferrer">{t.demo} ↗</a>}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                {project.githubUrl === githubProfile ? t.github : t.repo} ↗
              </a>
            )}
            {hasStudy && <Link href={`/${locale}/projetos/${project.id}`}>{t.caseStudy} →</Link>}
          </div>
        )}
      </div>
    </article>
  );
}
