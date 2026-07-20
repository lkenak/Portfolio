"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Language, localePath, uiCopy } from "@/lib/i18n";
import LanguageToggle from "@/components/LanguageToggle";
import { site } from "@/data/site";

interface HeaderProps {
  language: Language;
}

export default function Header({ language }: HeaderProps) {
  const pathname = usePathname();
  const copy = uiCopy[language];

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

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/70 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-between">
        <Link
          href={localePath(language, "/")}
          className="font-mono text-sm font-medium tracking-tight text-paper/80 hover:text-paper transition-colors duration-300"
        >
          {site.shortName}
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <ul className="flex gap-4 sm:gap-6">
            {navLinks.map((link, index) => (
              <li key={link.href}>
                <Link
                  href={localePath(language, link.href)}
                  className={`bp-label transition-colors duration-300 ${
                    isActive(link.href) ? "text-accent" : "text-muted hover:text-paper"
                  }`}
                >
                  <span className="hidden sm:inline text-faint mr-1">{index}.</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <LanguageToggle current={language} />
        </div>
      </nav>
    </header>
  );
}
