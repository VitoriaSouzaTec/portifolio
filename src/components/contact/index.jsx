import ContactForm from "./form";
import { socials } from "@/data/portfolio";
import SectionHeading from "@/components/section-heading";

export default function Contact({ profile, t }) {
  return (
    <section id="contato" className="site-width site-section">
      <SectionHeading>{t.contact}</SectionHeading>
      <div className="contact-grid">
        <div>
          <ul className="contact-links">
            {socials.filter(({ url }) => url !== "#").map(({ label, url, username }) => (
              <li key={label}>
                <a href={url} target={url.startsWith("https:") ? "_blank" : undefined} rel="noopener noreferrer">
                  <span>{url.startsWith("mailto:") ? t.email : label}</span> {username}
                </a>
              </li>
            ))}
          </ul>
          <a href={profile.resumeUrl} download className="btn-primary">{t.resume}</a>
        </div>
        <ContactForm copy={t} />
      </div>
    </section>
  );
}
