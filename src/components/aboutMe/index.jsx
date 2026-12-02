import { profile } from "@/data/portfolio";
import SectionHeading from "@/components/section-heading";
import Experience from "@/components/education";

export default function AboutSection() {
  return (
    <section id="sobre" className="site-width site-section">
      <SectionHeading>Experiência</SectionHeading>
      <div className="experience-grid">
        <div className="profile-summary">
          <h3>{profile.name}</h3>
          <p className="file-label">{profile.city}</p>
          {profile.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <Experience />
      </div>
    </section>
  );
}
