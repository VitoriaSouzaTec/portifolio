import { profile, socials } from "@/data/portfolio";
import SectionHeading from "@/components/section-heading";

export default function Contact() {
  return (
    <section id="contato" className="site-width site-section">
      <SectionHeading>Entre em contato</SectionHeading>
      <div className="contact-grid">
        <div>
          <ul className="contact-links">
            {socials.filter(({ url }) => url !== "#").map(({ label, url, username }) => (
              <li key={label}>
                <a href={url} target={url.startsWith("https:") ? "_blank" : undefined} rel="noopener noreferrer">
                  <span>{label}</span> {username}
                </a>
              </li>
            ))}
          </ul>
          <a href={profile.resumeUrl} download className="btn-primary">Baixar currículo (PDF)</a>
        </div>
        <form className="contact-form" action="https://formspree.io/f/xrbybnbz" method="POST">
          <label>Nome<input name="name" autoComplete="name" required /></label>
          <label>E-mail<input type="email" name="email" autoComplete="email" required /></label>
          <label>Assunto<input name="subject" required /></label>
          <label>Mensagem<textarea name="message" rows={5} required /></label>
          <button type="submit" className="btn-primary">Enviar mensagem</button>
        </form>
      </div>
    </section>
  );
}
