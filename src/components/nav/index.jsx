"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const SECTION_TO_PILL = {
  hero: "perfil",
  sobre: "perfil",
  projetos: "projetos",
  servicos: "projetos",
  contato: "contato",
};

const links = [
  { id: "sobre", label: "Perfil", pill: "perfil" },
  { id: "projetos", label: "Projetos", pill: "projetos" },
  { id: "contato", label: "Contato", pill: "contato" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePill, setActivePill] = useState("perfil");

  useEffect(() => {
    const ids = Object.keys(SECTION_TO_PILL);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActivePill(SECTION_TO_PILL[entry.target.id]);
          }
        });
      },
      { threshold: 0.4, rootMargin: "-15% 0px -15% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="#hero"
            aria-label="Voltar ao início"
            className="font-display text-lg tracking-[0.2em] text-metal"
          >
            VS
          </a>

          <div className="hidden md:flex items-center gap-1 panel px-1.5 py-1.5">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-pill ${activePill === link.pill ? "active" : ""}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            className="md:hidden p-2 rounded-md text-text-primary hover:text-accent-blue-lt transition-colors"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden mx-5 mb-3 panel px-2 py-3 flex flex-col gap-1">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMenuOpen(false)}
              className={`nav-pill text-center ${activePill === link.pill ? "active" : ""}`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
