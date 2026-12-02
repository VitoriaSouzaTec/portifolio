import SectionHeading from "@/components/section-heading";

const services = [
  {
    title: "Landing pages e sites institucionais",
    description: "Páginas responsivas para apresentar serviços e facilitar o contato de clientes.",
    deliverables: ["Design alinhado à marca", "Texto para a página", "SEO técnico", "Integração com WhatsApp e analytics"],
    price: "A partir de R$ 500",
    time: "7–14 dias",
  },
  {
    title: "E-commerce",
    description: "Lojas virtuais com integração de pagamentos, gestão de estoque e painel administrativo.",
    deliverables: ["Catálogo com filtros e busca", "Checkout", "Integração Stripe / Pix / Boleto", "Painel administrativo", "Recuperação de carrinho"],
    price: "A partir de R$ 800",
    time: "15–25 dias",
  },
];

export default function ServicosSection() {
  return (
    <section id="servicos" className="site-width site-section">
      <SectionHeading>Serviços</SectionHeading>
      <div className="services-grid">
        {services.map(({ title, description, deliverables, price, time }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
            <details className="my-3">
              <summary>Ver entregas e estimativa</summary>
              <ul className="service-deliverables">
                {deliverables.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p>{price} · {time}</p>
            </details>
            <a href="#contato" className="btn-secondary">Solicitar orçamento</a>
          </article>
        ))}
      </div>
    </section>
  );
}
