import Link from "next/link";
import { ui } from "@/data/interface";

export const metadata = { robots: { index: false } };

export default async function NotFound({ params }) {
  const { locale: language } = await params;
  const t = ui[language];

  return (
    <main className="site-width site-section">
      <h1 className="section-heading">{t.missing}</h1>
      <Link href={`/${language}#projetos`} className="btn-secondary">← {t.back}</Link>
    </main>
  );
}
