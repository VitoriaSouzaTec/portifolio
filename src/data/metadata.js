import { ui } from "./interface.js";
import { fallbackLocale, locales } from "./locales.js";
import { profile } from "./portfolio.js";

/**
 * @param {string} locale
 * @param {{ suffix?: string, title?: string, description?: string, image?: string }} [options]
 */
export function pageMetadata(locale, { suffix = "", title, description, image } = {}) {
  const copy = ui[locale];
  if (!locales.includes(locale)) return {};

  const siteUrl = process.env.PORTFOLIO_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    title: title ? `${title} | ${profile.name}` : copy.title,
    description: description ?? copy.description,
    alternates: {
      canonical: `/${locale}${suffix}`,
      languages: {
        ...Object.fromEntries(locales.map((language) => [language, `/${language}${suffix}`])),
        "x-default": `/${fallbackLocale}${suffix}`,
      },
    },
    openGraph: {
      title: title ? `${title} | ${profile.name}` : copy.title,
      description: description ?? copy.description,
      locale: locale.replace("-", "_"),
      alternateLocale: locales.filter((language) => language !== locale).map((language) => language.replace("-", "_")),
      type: "website",
      images: siteUrl ? [image ?? profile.photo] : undefined,
    },
  };
}
