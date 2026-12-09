"use client";

import { createContext, useContext } from "react";
import { fallbackLocale } from "@/data/locales";

const LocaleContext = createContext(fallbackLocale);

export function LocaleProvider({ locale, children }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}
