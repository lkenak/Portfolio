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
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0a0a0f]/40 backdrop-blur-2xl">
      <nav className="max-w-6xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-between">
        <Link
          href={localePath(language, "/")}
          className="text-base font-semibold tracking-tight text-white/70 hover:text-white transition-colors duration-400"
        >
          {site.shortName}
        </Link>
        <div className="flex items-center gap-4 sm:gap-5">
          <ul className="flex gap-4 sm:gap-6 text-[13px] font-medium text-white/35">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={localePath(language, link.href)}
                  className={`hover:text-white/80 transition-colors duration-400 ${
                    isActive(link.href) ? "text-white/80" : ""
                  }`}
                >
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
