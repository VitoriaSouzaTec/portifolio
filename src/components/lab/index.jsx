import { projects } from "@/data/portfolio";
import SectionHeading from "@/components/section-heading";

const studies = [
  { id: "filmes", topic: "Autenticação e tempo real" },
  { id: "cursos", topic: "API e persistência" },
  { id: "treinos", topic: "Separação entre front-end e API" },
];

export default function LabSection() {
  return (
    <section id="lab" className="site-width site-section">
      <SectionHeading>Lab e arquitetura</SectionHeading>
      <ul className="lab-list">
        {studies.map(({ id, topic }) => {
          const project = projects.find((item) => item.id === id);
          const url = project.deployUrl ?? project.githubUrl;

          return (
            <li key={id}>
              <p className="file-label">{topic}</p>
              <h3><a href={url} target="_blank" rel="noopener noreferrer">{project.title} ↗</a></h3>
              <p>{project.description}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
