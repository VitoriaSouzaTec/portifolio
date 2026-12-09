import Image from "next/image";
import { stack } from "@/data/portfolio";
import SectionHeading from "@/components/section-heading";

const groups = [
  { title: "Front-end", labels: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "VTEX IO", "Sass", "Figma"] },
  { title: "Back-end", labels: ["Java", "Spring Boot", "Node.js", "Express", "GraphQL", "JWT", "Better Auth", "Swagger"] },
  { title: "database", labels: ["PostgreSQL", "Prisma", "Drizzle ORM", "Sequelize"] },
  { title: "cloud", labels: ["Azure", "Git", "GitHub", "Docker"] },
];

export default function StackSection({ t }) {
  return (
    <section id="stack" className="site-width site-section">
      <SectionHeading>{t.stack}</SectionHeading>
      <div className="stack-grid">
        {groups.map(({ title, labels }) => (
          <div key={title}>
            <h3>{t[title] ?? title}</h3>
            <ul className="tags">
              {stack.filter(({ label }) => labels.includes(label)).map(({ icon, label }) => (
                <li key={label}>
                  <Image src={icon} alt="" width={16} height={16} unoptimized />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
