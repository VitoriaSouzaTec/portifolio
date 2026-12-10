import LabHeader from "@/components/engineering-lab/header";
import Playground from "@/components/engineering-lab/playground";
import { engineeringLab, playgroundPath } from "@/data/engineering-lab";

export const metadata = { title: "Architecture Playground | Engineering Lab" };

export default async function PlaygroundPage({ params, searchParams }) {
  const { locale } = await params;
  const { mode } = await searchParams;
  const t = engineeringLab[locale];

  return (
    <>
      <LabHeader locale={locale} suffix={playgroundPath} title="Architecture Playground" description={t.playground} />
      <main className="site-width engineering">
        <Playground t={t} initialMode={mode === "learn" || mode === "experiment" ? mode : "simulate"} />
      </main>
    </>
  );
}
