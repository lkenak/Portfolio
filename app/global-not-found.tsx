/* eslint-disable @next/next/no-html-link-for-pages --
   global-not-found est un document autonome rendu hors du router :
   <Link> n'y a pas de contexte, les ancres natives sont voulues. */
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
      <body className="font-sans bg-ink bp-grid text-paper min-h-screen flex items-center justify-center antialiased">
        <main className="text-center px-6">
          <p className="bp-label text-accent mb-6">404</p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-paper mb-3">Page introuvable</h1>
          <p className="text-muted mb-1">La page que vous cherchez n&apos;existe pas ou a été déplacée.</p>
          <p className="text-faint text-sm mb-10">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="/fr"
              className="bp-label inline-block px-5 py-3 border border-accent text-accent hover:bg-accent hover:text-ink transition-colors duration-300"
            >
              Retour à l&apos;accueil
            </a>
            <a
              href="/en"
              className="bp-label inline-block px-5 py-3 text-muted hover:text-paper transition-colors duration-300"
            >
              Back home (EN)
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
