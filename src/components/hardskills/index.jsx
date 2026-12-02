import { stack } from "@/data/portfolio";
import SectionHeading from "@/components/section-heading";

const groups = [
  { title: "Front-end", labels: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "VTEX IO", "Sass", "Figma"] },
  { title: "Back-end", labels: ["Node.js", "Express", "GraphQL", "JWT", "Better Auth", "Swagger"] },
  { title: "Banco de dados", labels: ["PostgreSQL", "Prisma", "Drizzle ORM", "Sequelize"] },
  { title: "DevOps", labels: ["Git", "GitHub", "Docker"] },
];

export default function StackSection() {
  return (
    <section id="stack" className="site-width site-section">
      <SectionHeading>Stack técnica</SectionHeading>
      <div className="stack-grid">
        {groups.map(({ title, labels }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul className="tags">
              {stack.filter(({ label }) => labels.includes(label)).map(({ label }) => <li key={label}>{label}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
