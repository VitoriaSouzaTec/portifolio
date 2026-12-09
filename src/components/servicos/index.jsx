import SectionHeading from "@/components/section-heading";

export default function ServicosSection({ services, t }) {
  return (
    <section id="servicos" className="site-width site-section">
      <SectionHeading>{t.services}</SectionHeading>
      <div className="services-grid">
        {services.map(({ title, description, deliverables, price, time }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
            <details className="my-3">
              <summary>{t.estimate}</summary>
              <ul className="service-deliverables">
                {deliverables.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p>{price} · {time}</p>
            </details>
            <a href="#contato" className="btn-secondary">{t.quote}</a>
          </article>
        ))}
      </div>
    </section>
  );
}
