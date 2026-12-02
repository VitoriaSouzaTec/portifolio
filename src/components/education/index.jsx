import { education, experience, languages } from "@/data/portfolio";

export default function Experience() {
  return (
    <div className="experience-details">
      <ol className="timeline">
        {experience.map(({ role, company, period, bullets, stores }) => (
          <li key={role}>
            <p className="file-label">{period}</p>
            <h3>{role}</h3>
            <p>{company}</p>
            {bullets.length > 0 && (
              <ul className="contributions">
                {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
            {stores && (
              <ul className="tags" aria-label="Lojas atendidas">
                {stores.map((store) => <li key={store}>{store}</li>)}
              </ul>
            )}
          </li>
        ))}
      </ol>
      <details>
        <summary>Formação e idiomas</summary>
        <ul className="education-list">
          {education.map(({ course, institution, period, status, topics }) => (
            <li key={course}>
              <strong>{course}</strong><br />{institution}<br />{period} · {status}
              {topics && (
                <ul className="contributions">
                  {topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <p>Idiomas: {languages.map(({ name }) => name).join(" e ")}</p>
      </details>
    </div>
  );
}
