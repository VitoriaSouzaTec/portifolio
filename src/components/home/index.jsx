import PortraitWindow from "./portrait-window";

export default function HomeComponent({ profile, t }) {
  return (
    <section id="hero" className="site-width hero">
      <div className="hero-copy">
        <h1 className="hero-title">
          {t.hero.map((line) => <span key={line}>{line}</span>)}
        </h1>
        <p className="hero-description">
          {t.intro}
        </p>
        <div className="hero-actions">
          <a className="btn-primary" href="#projetos">{t.explore}</a>
          <a className="btn-secondary" href={profile.resumeUrl} download>{t.resume}</a>
        </div>
      </div>
      <PortraitWindow alt={`${t.portrait} ${profile.name}`} />
    </section>
  );
}
