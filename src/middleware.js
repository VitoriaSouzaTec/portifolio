import { NextResponse } from "next/server";
import { localeCookie, preferredLocale } from "./data/locales";
import { caseStudies } from "./data/studies";

import { labPath, architecturePath, playgroundPath } from "./data/engineering-lab";

const engineeringPaths = [labPath, architecturePath, playgroundPath];

export function middleware(request) {
  const url = request.nextUrl.clone();
  if (url.pathname === "/" || engineeringPaths.includes(url.pathname)) {
    const locale = preferredLocale(
      request.cookies.get(localeCookie)?.value,
      request.headers.get("accept-language") ?? "",
    );
    url.pathname = `/${locale}${url.pathname === "/" ? "" : url.pathname}`;
    const response = NextResponse.redirect(url);
    response.headers.set("Vary", "Accept-Language, Cookie");
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }

  const [, locale, section, id, ...rest] = url.pathname.split("/");
  if (engineeringPaths.includes(url.pathname.slice(locale.length + 1)) || !section || (section === "projetos" && Object.hasOwn(caseStudies, id ?? "") && !rest.length)) {
    return NextResponse.next();
  }

  url.pathname = `/${locale}/404`;
  return NextResponse.rewrite(url, { status: 404 });
}

export const config = { matcher: ["/", "/engineering-lab/:path*", "/pt-BR/:path*", "/en-US/:path*"] };
