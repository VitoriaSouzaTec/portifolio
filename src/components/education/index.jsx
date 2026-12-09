export default function Experience({ education, experience, languages, locale, t }) {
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
              <ul className="tags" aria-label={t.stores}>
                {stores.map((store) => <li key={store}>{store}</li>)}
              </ul>
            )}
          </li>
        ))}
      </ol>
      <details>
        <summary>{t.education}</summary>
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
        <p>{t.languages} · {new Intl.ListFormat(locale).format(languages.map(({ name }) => name))}</p>
      </details>
    </div>
  );
}
