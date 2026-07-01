import type { Locale, PortfolioTexts } from "@/types/locale";
import textPtBr from "./text_pt_br.json";
import textUsa from "./text_usa.json";

export const texts: Record<Locale, PortfolioTexts> = {
  "pt-BR": textPtBr,
  "en-US": textUsa,
};

export const defaultLocale: Locale = "pt-BR";

export function getTexts(locale: Locale): PortfolioTexts {
  return texts[locale];
}
