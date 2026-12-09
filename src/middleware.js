import { NextResponse } from "next/server";
import { localeCookie, preferredLocale } from "./data/locales";
import { caseStudies } from "./data/studies";

export function middleware(request) {
  const url = request.nextUrl.clone();
  if (url.pathname === "/") {
    const locale = preferredLocale(
      request.cookies.get(localeCookie)?.value,
      request.headers.get("accept-language") ?? "",
    );
    url.pathname = `/${locale}`;
    const response = NextResponse.redirect(url);
    response.headers.set("Vary", "Accept-Language, Cookie");
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }

  const [, locale, section, id, ...rest] = url.pathname.split("/");
  if (!section || (section === "projetos" && Object.hasOwn(caseStudies, id ?? "") && !rest.length)) {
    return NextResponse.next();
  }

  url.pathname = `/${locale}/404`;
  return NextResponse.rewrite(url, { status: 404 });
}

export const config = { matcher: ["/", "/pt-BR/:path*", "/en-US/:path*"] };
