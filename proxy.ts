import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLanguage, locales } from "@/lib/i18n";

function negotiateLocale(request: NextRequest) {
  const cookie = request.cookies.get("lang")?.value;
  if (cookie && isLanguage(cookie)) return cookie;

  const header = request.headers.get("accept-language") ?? "";
  for (const part of header.split(",")) {
    const code = part.split(";")[0].trim().slice(0, 2).toLowerCase();
    if (isLanguage(code)) return code;
  }
  return defaultLocale;
}

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );
  if (hasLocale) return NextResponse.next();

  const locale = negotiateLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Seuls les chemins SANS préfixe de locale ont besoin d'une redirection.
  // On exclut aussi les internals Next, l'API, apple-icon et les fichiers
  // statiques (contenant un point) — ainsi les URLs inconnues sous /fr ou /en
  // sont servies par la 404 globale sans passer par le proxy.
  matcher: ["/((?!fr(?:/|$)|en(?:/|$)|_next|api|apple-icon|.*\\..*).*)"],
};
