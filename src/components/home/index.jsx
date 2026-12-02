import { profile } from "@/data/portfolio";
import PortraitWindow from "./portrait-window";

export default function HomeComponent() {
  return (
    <section id="hero" className="site-width hero">
      <div className="hero-copy">
        <h1 className="hero-title">
          <span>DESENVOLVEDORA</span>
          <span>FULL STACK</span>
          <span>FRONT &amp; BACK</span>
        </h1>
        <p className="hero-description">
          Crio interfaces e aplicações web com foco em desempenho,
          manutenção e integração entre front-end e back-end.
        </p>
        <div className="hero-actions">
          <a className="btn-primary" href="#projetos">Explorar projetos</a>
          <a className="btn-secondary" href={profile.resumeUrl} download>Baixar currículo (PDF)</a>
        </div>
      </div>
      <PortraitWindow />
    </section>
  );
}
