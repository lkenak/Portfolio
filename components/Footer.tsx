import { Language, uiCopy } from "@/lib/i18n";
import { site } from "@/data/site";

interface FooterProps {
  language: Language;
}

export default function Footer({ language }: FooterProps) {
  const copy = uiCopy[language];

  return (
    <footer className="relative border-t border-line py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="bp-label text-faint">
          © {new Date().getFullYear()} {site.name} — {copy.footerRole}
        </span>
        <div className="flex gap-8">
          <a href={`mailto:${site.email}`} className="bp-label text-muted hover:text-accent transition-colors duration-300">Email</a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="bp-label text-muted hover:text-accent transition-colors duration-300">LinkedIn</a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="bp-label text-muted hover:text-accent transition-colors duration-300">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
