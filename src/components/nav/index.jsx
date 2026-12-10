"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ui } from "@/data/interface";
import { localeCookie, locales } from "@/data/locales";

const anchors = ["projetos", "sobre", "lab", "contato"];

export default function Nav({ locale, availability, suffix = "" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = ui[locale];
  const home = suffix ? `/${locale}` : "";

  return (
    <header className="site-header scanlines" onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }}>
      <div className="site-width header-content">
        <a className="wordmark" href={`${home}#hero`} onClick={() => setMenuOpen(false)}>VITORIA.DEV</a>
        <button
          id="menu-toggle"
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="site-nav" data-open={menuOpen} aria-label={t.navigation}>
          {anchors.map((id, index) => (
            <a key={id} href={`${home}#${id}`} onClick={() => setMenuOpen(false)}>{t.nav[index]}</a>
          ))}
          <a href={`/${locale}/engineering-lab`} onClick={() => setMenuOpen(false)}>Engineering Lab</a>
        </nav>
        <div className="header-options">
          <p className="header-status">{availability}</p>
          <nav className="language-switch" aria-label={t.language}>
            {locales.map((language) => (
              <a
                key={language}
                href={`/${language}${suffix}`}
                lang={language}
                hrefLang={language}
                aria-current={language === locale ? "page" : undefined}
                aria-label={language === "pt-BR" ? "Português (Brasil)" : "English (United States)"}
                onClick={(event) => {
                  const secure = window.location.protocol === "https:" ? "; Secure" : "";
                  document.cookie = `${localeCookie}=${language}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
                  if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                    event.preventDefault();
                    setMenuOpen(false);
                    if (language !== locale) {
                      const target = new URL(event.currentTarget.href);
                      target.search = window.location.search;
                      target.hash = window.location.hash;
                      window.location.assign(target);
                    }
                  }
                }}
              >
                {language.slice(0, 2).toUpperCase()}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
