"use client";

import { useLocale } from "@/components/locale";
import { ui } from "@/data/interface";

export default function ErrorPage({ reset }) {
  const t = ui[useLocale()];

  return (
    <main className="site-width site-section">
      <h1 className="section-heading">{t.error}</h1>
      <button className="btn-primary" onClick={reset}>{t.retry}</button>
    </main>
  );
}
