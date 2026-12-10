import LabHeader from "@/components/engineering-lab/header";
import SectionHeading from "@/components/section-heading";
import { architecturePath, architectures, engineeringLab, playgroundPath } from "@/data/engineering-lab";

export const metadata = { title: "Software Architecture | Engineering Lab" };

export default async function ArchitecturePage({ params }) {
  const { locale } = await params;
  const t = engineeringLab[locale];

  return (
    <>
      <LabHeader locale={locale} suffix={architecturePath} title={t.topics[0]} description={t.architectureIntro} />
      <main className="site-width engineering">
        <section className="site-section">
          <SectionHeading>Architecture Playground</SectionHeading>
          <p className="file-label">01 / {t.preview}</p>
          <p>{t.playground}</p>
          <ul className="tags">{architectures.map(({ name }) => <li key={name}>{name}</li>)}</ul>
          <div className="engineering-actions">
            <a className="btn-primary" href={`/${locale}${playgroundPath}`}>{t.open} →</a>
            <a className="btn-secondary" href={`/${locale}${playgroundPath}?mode=learn`}>{t.documentation}</a>
          </div>
        </section>
      </main>
    </>
  );
}
