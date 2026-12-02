import Image from "next/image";
import { socials } from "@/data/portfolio";

const githubProfile = socials.find(({ icon }) => icon === "github").url;

export default function ProjectCard({ project, index }) {
  return (
    <article className="project-card">
      <p className="file-label">PROJETO_{String(index + 1).padStart(2, "0")}</p>
      <div className="project-image">
        <Image src={project.image} alt={`Captura de ${project.title}`} fill sizes="(min-width: 1600px) 420px, (min-width: 1100px) 26vw, (min-width: 650px) 42vw, 92vw" />
      </div>
      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Tecnologias">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="project-links">
          {project.deployUrl && <a href={project.deployUrl} target="_blank" rel="noopener noreferrer">Ver projeto ↗</a>}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              {project.githubUrl === githubProfile ? "Perfil no GitHub ↗" : "Repositório ↗"}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
