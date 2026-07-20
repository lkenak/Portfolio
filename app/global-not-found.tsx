import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — Page introuvable / Page not found",
};

// 404 globale (URLs inconnues et notFound()) — bilingue car rendue
// hors de tout segment [lang].
export default function GlobalNotFound() {
  return (
    <html lang="fr">
      <body className="font-sans bg-[#0a0a0f] text-neutral-100 min-h-screen flex items-center justify-center antialiased">
        <main className="text-center px-6">
          <p className="text-[11px] font-medium tracking-[0.35em] uppercase text-[rgba(var(--accent),0.6)] mb-6">404</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white/95 mb-3">Page introuvable</h1>
          <p className="text-white/45 mb-1">La page que vous cherchez n&apos;existe pas ou a été déplacée.</p>
          <p className="text-white/30 text-sm mb-10">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="/fr"
              className="inline-block px-5 py-2.5 rounded-xl border border-white/15 hover:border-white/30 text-neutral-200 text-sm font-medium transition-all duration-300 bg-white/5 smooth-lift"
            >
              Retour à l&apos;accueil
            </a>
            <a
              href="/en"
              className="inline-block px-5 py-2.5 rounded-xl text-white/40 hover:text-white/70 text-sm font-medium transition-colors duration-300"
            >
              Back home (EN)
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
