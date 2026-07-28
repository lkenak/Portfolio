/**
 * En-tête de page, garant de la grammaire de numérotation du site.
 *
 * Une seule règle, trois formes, aucun recouvrement :
 *   `NN — TITRE`  identité de la page, NN = son rang dans le nav
 *   `NN`          section interne à une page
 *   `NN / TT`     élément NN d'une collection de TT
 *
 * Le compte d'items ne s'affiche donc plus comme un numéro : il porte
 * toujours son unité (« 09 expériences »), sinon on le lisait comme le
 * rang de la page.
 */
interface PageHeaderProps {
  /** Rang de la page dans la navigation (0 = accueil). */
  index: number;
  title: string;
  intro: string;
  /** Optionnel : « 09 expériences ». */
  count?: { value: number; unit: string };
}

export default function PageHeader({ index, title, intro, count }: PageHeaderProps) {
  return (
    <div className="mb-12">
      <span className="block bp-label text-faint mb-3 fade-up">
        {String(index).padStart(2, "0")} — {title}
      </span>
      <h1 className="text-4xl font-semibold text-paper tracking-tight mb-3 fade-up">{title}</h1>
      <p className="text-muted text-lg max-w-3xl fade-up-delay">{intro}</p>
      {count && (
        <p className="bp-label text-faint mt-4 fade-up-delay">
          {String(count.value).padStart(2, "0")} {count.unit}
        </p>
      )}
    </div>
  );
}
