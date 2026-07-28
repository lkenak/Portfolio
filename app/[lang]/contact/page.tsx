import type { Metadata } from "next";
import { Github, Linkedin, Mail } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import Reveal from "@/components/Reveal";
import { Language, languageAlternates, uiCopy } from "@/lib/i18n";
import { site } from "@/data/site";

interface ContactPageProps {
  params: Promise<{ lang: Language }>;
}

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: "Contact",
    description: uiCopy[lang].contactIntro,
    alternates: { languages: languageAlternates("/contact") },
  };
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { lang: language } = await params;
  const copy = uiCopy[language];

  const channels = [
    { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail, external: false },
    { label: "LinkedIn", value: site.linkedin.replace("https://www.", ""), href: site.linkedin, icon: Linkedin, external: true },
    { label: "GitHub", value: site.github.replace("https://", ""), href: site.github, icon: Github, external: true },
  ];

  return (
    <SectionWrapper className="min-h-[80vh] flex flex-col justify-center">
      <div className="max-w-3xl">
        <p className="bp-label text-accent mb-6 fade-up">04 — {copy.navContact}</p>
        <h1 className="text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-paper fade-up-delay">
          {copy.contactTitle}
        </h1>
        <p className="text-lg leading-relaxed text-muted mt-6 max-w-xl fade-up-delay-2">{copy.contactIntro}</p>

        {/* Disponibilité : c'est l'information que cherche un recruteur,
            elle ne peut pas rester en gris tertiaire minuscule. */}
        <p className="mt-6 inline-flex items-center gap-2.5 border border-line px-4 py-2.5 fade-up-delay-2">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-mono text-xs text-muted">{copy.contactAvailability}</span>
        </p>

        {/* Action principale explicite : les trois canaux ne peuvent pas
            avoir le même poids sur la page qui doit convertir. */}
        <div className="mt-8 fade-up-delay-3">
          <a
            href={`mailto:${site.email}`}
            className="bp-label inline-flex items-center border border-accent px-5 py-3.5 text-accent transition-colors duration-300 hover:bg-accent hover:text-ink"
          >
            {copy.contactEmailCta}
          </a>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-5 mt-16">
        {channels.map((channel, index) => (
          <Reveal key={channel.label} delay={index * 0.08} className="h-full">
            <a
              href={channel.href}
              {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex h-full flex-col bp-panel bp-panel-hover bp-corners p-6"
            >
              <span className="bp-corners-b" aria-hidden="true" />
              <channel.icon className="h-4 w-4 text-accent mb-4" aria-hidden="true" />
              <h2 className="text-base font-semibold text-paper/80 group-hover:text-paper transition-colors">
                {channel.label}
              </h2>
              <p className="font-mono text-xs text-muted mt-1.5 break-all">{channel.value}</p>
            </a>
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
