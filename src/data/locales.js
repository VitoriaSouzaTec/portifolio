export const locales = ["pt-BR", "en-US"];
export const fallbackLocale = "en-US";
export const localeCookie = "portfolio-language";

export function preferredLocale(saved, acceptLanguage = "") {
  if (locales.includes(saved)) return saved;

  const preferences = acceptLanguage.split(",").map((entry) => {
    const [tag, ...parameters] = entry.trim().toLowerCase().split(";");
    const quality = parameters.map((value) => value.trim()).find((value) => value.startsWith("q="));
    return { language: tag.split("-")[0], weight: quality ? Number(quality.slice(2)) : 1 };
  });

  preferences.sort((first, second) => second.weight - first.weight);
  const supported = preferences.find(({ language, weight }) =>
    weight > 0 && weight <= 1 && (language === "pt" || language === "en"));
  return supported?.language === "pt" ? "pt-BR" : fallbackLocale;
}
