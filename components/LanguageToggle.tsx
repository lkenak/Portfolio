"use client";

import { usePathname, useRouter } from "next/navigation";
import { Language, locales } from "@/lib/i18n";

interface LanguageToggleProps {
  current: Language;
}

function persistLanguage(language: Language) {
  document.cookie = `lang=${language};path=/;max-age=31536000;samesite=lax`;
}

export default function LanguageToggle({ current }: LanguageToggleProps) {
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(next: Language) {
    if (next === current) return;
    persistLanguage(next);
    const rest = pathname.replace(/^\/(fr|en)(?=\/|$)/, "");
    router.push(`/${next}${rest}`);
  }

  return (
    <div className="flex items-center border border-line rounded-[2px]">
      {locales.map((option, index) => (
        <button
          key={option}
          type="button"
          onClick={() => switchTo(option)}
          aria-pressed={current === option}
          className={`bp-label px-2 py-1.5 transition-colors duration-300 ${
            index > 0 ? "border-l border-line" : ""
          } ${current === option ? "text-accent" : "text-faint hover:text-paper"}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
