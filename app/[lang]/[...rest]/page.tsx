import { notFound } from "next/navigation";

// Attrape toutes les routes inconnues sous /[lang] pour rendre la 404 localisée.
export default function CatchAllPage() {
  notFound();
}
