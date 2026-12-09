import SectionHeading from "@/components/section-heading";
import Experience from "@/components/education";

export default function AboutSection({ profile, education, experience, languages, locale, t }) {
  return (
    <section id="sobre" className="site-width site-section">
      <SectionHeading>{t.experience}</SectionHeading>
      <div className="experience-grid">
        <div className="profile-summary">
          <h3>{profile.name}</h3>
          <p className="file-label">{profile.city}</p>
          {profile.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <Experience education={education} experience={experience} languages={languages} locale={locale} t={t} />
      </div>
    </section>
  );
}
