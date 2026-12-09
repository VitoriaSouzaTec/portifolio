import SectionHeading from "@/components/section-heading";

const studies = ["filmes", "cursos", "treinos"];

export default function LabSection({ projects, t }) {
  return (
    <section id="lab" className="site-width site-section">
      <SectionHeading>{t.lab}</SectionHeading>
      <ul className="lab-list">
        {studies.map((id, index) => {
          const project = projects.find((item) => item.id === id);
          const url = project.deployUrl ?? project.githubUrl;

          return (
            <li key={id}>
              <p className="file-label">{t.labTopics[index]}</p>
              <h3><a href={url} target="_blank" rel="noopener noreferrer">{project.title} ↗</a></h3>
              <p>{project.description}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
