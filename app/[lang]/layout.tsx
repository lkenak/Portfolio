import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlueprintBackground from "@/components/background/BlueprintBackground";
import CustomCursor from "@/components/CustomCursor";
import { Analytics } from "@vercel/analytics/next";
import { Language, isLanguage, locales, uiCopy } from "@/lib/i18n";
import { site } from "@/data/site";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
});

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Omit<LayoutProps, "children">): Promise<Metadata> {
  const { lang } = await params;
  const language: Language = isLanguage(lang) ? lang : "fr";
  const description =
    language === "fr"
      ? "Designer UI/UX & Développeur Front-End. Des expériences digitales intuitives et adaptatives."
      : "UI/UX Designer & Front-End Developer. Crafting intuitive digital experiences.";

  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} — ${site.role}`,
      template: `%s | ${site.name}`,
    },
    description,
    alternates: {
      languages: {
        fr: "/fr",
        en: "/en",
        "x-default": "/fr",
      },
    },
    openGraph: {
      type: "website",
      locale: language === "fr" ? "fr_FR" : "en_US",
      siteName: site.name,
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <html lang={lang} className={`${grotesk.variable} ${plexMono.variable}`}>
      {/* overflow-x-hidden : filet de sécurité contre tout débordement latéral,
          le fond en position fixed ne peignant que la largeur du viewport. */}
      <body className="font-sans bg-ink text-paper min-h-screen flex flex-col antialiased overflow-x-hidden">
        <a
          href="#contenu"
          className="bp-label sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:left-4 focus:top-4 focus:bg-ink focus:text-accent focus:border focus:border-accent focus:px-4 focus:py-3"
        >
          {uiCopy[lang].skipToContent}
        </a>
        <BlueprintBackground />
        <CustomCursor />
        <Header language={lang} />
        <main id="contenu" className="flex-1 relative">
          {children}
        </main>
        <Footer language={lang} />
        <Analytics />
      </body>
    </html>
  );
}
