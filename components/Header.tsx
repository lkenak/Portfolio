"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Language, localePath, uiCopy } from "@/lib/i18n";
import LanguageToggle from "@/components/LanguageToggle";
import { site } from "@/data/site";

interface HeaderProps {
  language: Language;
}

export default function Header({ language }: HeaderProps) {
  const pathname = usePathname();
  const copy = uiCopy[language];
  const [menuOpen, setMenuOpen] = useState(false);
  const panelId = useId();

  const navLinks = [
    { href: "/", label: copy.navHome },
    { href: "/projects", label: copy.navProjects },
    { href: "/about", label: copy.navAbout },
    { href: "/lab", label: copy.navLab },
    { href: "/contact", label: copy.navContact },
  ];

  function isActive(href: string) {
    const full = localePath(language, href);
    return href === "/" ? pathname === full : pathname.startsWith(full);
  }

  // Escape referme. Pas de verrou de scroll : le panneau est un déroulant
  // dans le flux, pas un overlay — et un verrou survivant à une navigation
  // arrière laisserait la page bloquée.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/70 backdrop-blur-md">
      <nav
        aria-label={copy.mainNavLabel}
        className="max-w-6xl mx-auto px-6 sm:px-8 py-3 flex items-center justify-between gap-4"
      >
        <Link
          href={localePath(language, "/")}
          onClick={() => setMenuOpen(false)}
          className="font-mono text-sm font-medium tracking-tight text-paper/80 hover:text-paper transition-colors duration-300 py-2 pr-2"
        >
          {site.shortName}
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          {/* Nav complète à partir de md — en dessous, cinq libellés + le
              sélecteur de langue débordaient de l'écran. */}
          <ul className="hidden md:flex md:gap-5">
            {navLinks.map((link, index) => (
              <li key={link.href}>
                <Link
                  href={localePath(language, link.href)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`bp-label inline-flex items-center min-h-[44px] px-1 transition-colors duration-300 ${
                    isActive(link.href) ? "text-accent" : "text-muted hover:text-paper"
                  }`}
                >
                  <span className="text-faint mr-1.5">{index}.</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <LanguageToggle current={language} label={copy.languageLabel} />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls={panelId}
            aria-label={menuOpen ? copy.menuClose : copy.menuOpen}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 -mr-2 border border-line text-muted hover:text-paper hover:border-line-strong transition-colors duration-300"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Panneau mobile : liste pleine largeur, cibles de 56 px */}
      <div
        id={panelId}
        hidden={!menuOpen}
        className="md:hidden border-t border-line bg-ink/95 backdrop-blur-md"
      >
        {/* Délégation : n'importe quel lien du panneau le referme */}
        <ul className="max-w-6xl mx-auto px-6 py-2" onClick={() => setMenuOpen(false)}>
          {navLinks.map((link, index) => (
            <li key={link.href} className="border-b border-line last:border-b-0">
              <Link
                href={localePath(language, link.href)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`bp-label flex items-center gap-3 min-h-[56px] transition-colors duration-300 ${
                  isActive(link.href) ? "text-accent" : "text-muted"
                }`}
              >
                <span className="text-faint">{index}.</span>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
