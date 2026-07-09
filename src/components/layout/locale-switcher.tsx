"use client";

import { BrazilFlag, UsaFlag } from "@/components/icons/flag-icons";
import { useLocale } from "@/hooks/use-locale";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/locale";

const locales: Array<{ id: Locale; label: string; Flag: typeof BrazilFlag }> = [
  { id: "en-US", label: "English", Flag: UsaFlag },
  { id: "pt-BR", label: "Português", Flag: BrazilFlag },
];

export function LocaleSwitcher() {
  const { locale, setLocale, texts } = useLocale();

  return (
    <div
      className="flex items-center gap-1.5"
      role="group"
      aria-label={texts.common.language}
    >
      {locales.map(({ id, label, Flag }) => {
        const isActive = locale === id;

        return (
          <button
            key={id}
            type="button"
            onClick={() => setLocale(id)}
            aria-label={label}
            aria-pressed={isActive}
            className={cn(
              "rounded-sm p-0.5 transition-all",
              isActive
                ? "opacity-100 ring-1 ring-primary/70"
                : "opacity-50 hover:opacity-90",
            )}
          >
            <Flag className="h-4 w-6" />
          </button>
        );
      })}
    </div>
  );
}
