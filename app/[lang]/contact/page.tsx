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
    <SectionWrapper className="min-h-[70vh] flex flex-col justify-center">
      <div className="max-w-3xl">
        <p className="bp-label text-accent mb-6 fade-up">Contact</p>
        <h1 className="text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-paper fade-up-delay">
          {copy.contactTitle}
        </h1>
        <p className="text-lg leading-relaxed text-muted mt-6 max-w-xl fade-up-delay-2">{copy.contactIntro}</p>
        <p className="font-mono text-xs text-faint mt-3 fade-up-delay-2">{copy.contactAvailability}</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-5 mt-14">
        {channels.map((channel, index) => (
          <Reveal key={channel.label} delay={index * 0.08}>
            <a
              href={channel.href}
              {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group block bp-panel bp-panel-hover bp-corners p-6"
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
