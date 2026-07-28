// Remonté à chaque navigation → transition d'entrée de page.
// Enter-only : les animations de sortie en App Router demandent des hacks fragiles.
// 100 % CSS (voir .fade-up dans globals.css) : aucune frontière client ici, et
// prefers-reduced-motion est déjà neutralisé côté feuille de style.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="fade-up">{children}</div>;
}
