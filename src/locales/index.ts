import type { Locale, PortfolioTexts } from "@/types/locale";
import textPtBr from "./text_pt_br.json";
import textUsa from "./text_usa.json";

export const texts: Record<Locale, PortfolioTexts> = {
  "pt-BR": textPtBr as PortfolioTexts,
  "en-US": textUsa as PortfolioTexts,
};

export const defaultLocale: Locale = "en-US";

export function getTexts(locale: Locale): PortfolioTexts {
  return texts[locale];
}
