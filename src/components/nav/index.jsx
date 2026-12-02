"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";

const links = [
  { id: "projetos", label: "Projetos" },
  { id: "sobre", label: "Experiência" },
  { id: "lab", label: "Lab" },
  { id: "contato", label: "Contato" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header scanlines" onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }}>
      <div className="site-width header-content">
        <a className="wordmark" href="#hero" onClick={() => setMenuOpen(false)}>VITORIA.DEV</a>
        <button
          id="menu-toggle"
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="site-nav" data-open={menuOpen} aria-label="Navegação principal">
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <p className="header-status">{profile.availability}</p>
      </div>
    </header>
  );
}
