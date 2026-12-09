import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { getPortfolio } from "@/data/content";
import { ui } from "@/data/interface";
import { pageMetadata } from "@/data/metadata";
import { caseStudies } from "@/data/studies";

export function generateStaticParams() {
  return Object.keys(caseStudies).map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { locale, id } = await params;
  if (!ui[locale] || !caseStudies[id]?.[locale]) return {};

  const project = getPortfolio(locale).projects.find((item) => item.id === id);
  return pageMetadata(locale, {
    suffix: `/projetos/${id}`,
    title: project.title,
    description: project.description,
    image: project.image,
  });
}

export default async function CaseStudy({ params }) {
  const { locale, id } = await params;
  const t = ui[locale];
  const sections = caseStudies[id]?.[locale];
  if (!t || !sections) notFound();

  const { profile, projects } = getPortfolio(locale);
  const project = projects.find((item) => item.id === id);
  const home = `/${locale}`;
  return (
    <>
      <Nav locale={locale} availability={profile.availability} suffix={`/projetos/${id}`} />
      <main className="site-width site-section">
        <p className="file-label">{t.caseStudy}</p>
        <h1 className="section-heading">{project.title}</h1>
        <p>{project.description}</p>
        <ul className="lab-list mt-6">
          {sections.map(([heading, body]) => (
            <li key={heading}>
              <h2 className="file-label">{heading}</h2>
              {Array.isArray(body) ? (
                <ul className="contributions">
                  {body.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : <p>{body}</p>}
            </li>
          ))}
          {(project.tags.length > 0 || project.githubUrl || project.deployUrl) && (
            <li>
              {project.tags.length > 0 && (
                <>
                  <h2 className="file-label">{t.technologies}</h2>
                  <ul className="tags">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </>
              )}
              {(project.githubUrl || project.deployUrl) && (
                <div className="project-links">
                  {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">{t.repo} ↗</a>}
                  {project.deployUrl && <a href={project.deployUrl} target="_blank" rel="noopener noreferrer">{t.demo} ↗</a>}
                </div>
              )}
            </li>
          )}
        </ul>
        <Link href={`${home}#projetos`} className="btn-secondary mt-6">← {t.back}</Link>
      </main>
      <Footer home={home} />
    </>
  );
}
