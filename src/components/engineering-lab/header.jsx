import Nav from "@/components/nav";
import { getPortfolio } from "@/data/content";
import { labPath, architecturePath, engineeringLab } from "@/data/engineering-lab";

export default function LabHeader({ locale, suffix, title, description }) {
  const t = engineeringLab[locale];
  return (
    <>
      <Nav locale={locale} availability={getPortfolio(locale).profile.availability} suffix={suffix} />
      <header className="site-width engineering-hero">
        {suffix !== labPath && (
          <nav className="engineering-trail" aria-label="Engineering Lab">
            <a href={`/${locale}${labPath}`}>Engineering Lab</a>
            {suffix !== architecturePath && <><span aria-hidden="true">/</span><a href={`/${locale}${architecturePath}`}>{t.topics[0]}</a></>}
          </nav>
        )}
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
    </>
  );
}
