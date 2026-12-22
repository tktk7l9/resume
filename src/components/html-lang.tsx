"use client";

import { useEffect } from "react";
import type { Locale } from "@/i18n/config";

/**
 * Sets <html lang> to the page's language. The root layout has no locale param, so it is
 * served as "ja" everywhere; screen readers and browser translation would take the English
 * page (and its title, which the locale layout's own lang does not cover) for Japanese.
 */
export function HtmlLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return null;
}
