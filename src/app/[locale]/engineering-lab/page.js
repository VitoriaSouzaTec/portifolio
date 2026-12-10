import LabHeader from "@/components/engineering-lab/header";
import SectionHeading from "@/components/section-heading";
import { architecturePath, engineeringLab, labPath, playgroundPath } from "@/data/engineering-lab";

export const metadata = { title: "Engineering Lab | Vitória Souza" };

export default async function EngineeringLabPage({ params }) {
  const { locale } = await params;
  const t = engineeringLab[locale];

  return (
    <>
      <LabHeader locale={locale} suffix={labPath} title="Engineering Lab" description={t.intro} />
      <main className="site-width engineering">
        <section className="site-section">
          <SectionHeading>{t.areas}</SectionHeading>
          <ul className="engineering-catalog">
            {t.topics.map((topic, index) => (
              <li key={topic} className={index === 0 ? "engineering-available" : undefined}>
                <p className={index === 0 ? "file-label" : "engineering-muted"}>{index === 0 ? t.available : t.soon}</p>
                <h3>{index === 0 ? <a href={`/${locale}${architecturePath}`}>{topic} →</a> : topic}</h3>
              </li>
            ))}
          </ul>
        </section>
        <section className="site-section">
          <SectionHeading>{t.experiments}</SectionHeading>
          <ul className="lab-list">
            <li>
              <p className="file-label">01 / {t.preview}</p>
              <h3><a href={`/${locale}${playgroundPath}`}>Architecture Playground →</a></h3>
              <p>{t.playground}</p>
              <div className="project-links">
                <a href={`/${locale}${playgroundPath}?mode=learn`}>{t.documentation}</a>
                <a href="https://github.com/VitoriaSouzaTec/portifolio">{t.source} ↗</a>
              </div>
            </li>
            <li>
              <p className="engineering-muted">{t.soon}</p>
              <h3>{t.upcoming}</h3>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
