import { Language, uiCopy } from "@/lib/i18n";
import { site } from "@/data/site";

interface FooterProps {
  language: Language;
}

export default function Footer({ language }: FooterProps) {
  const copy = uiCopy[language];

  return (
    <footer className="relative border-t border-white/[0.06] py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/25">
        <span>© {new Date().getFullYear()} {site.name} — {copy.footerRole}</span>
        <div className="flex gap-8">
          <a href={`mailto:${site.email}`} className="hover:text-white/60 transition-colors duration-400">Email</a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white/60 transition-colors duration-400">LinkedIn</a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-white/60 transition-colors duration-400">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
