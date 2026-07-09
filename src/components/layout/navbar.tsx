"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { getResumePath } from "@/constants/sections";
import { useLocale } from "@/hooks/use-locale";
import { cn } from "@/lib/utils";
import { handleSectionNav } from "@/utils/smooth-scroll";

export function Navbar() {
  const { texts, locale } = useLocale();
  const { nav } = texts;
  const resumePath = getResumePath(locale);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 xlg:px-0!">
        <Link
          href="#inicio"
          onClick={(e) => handleSectionNav(e, "inicio")}
          className="flex items-center gap-2 font-heading font-semibold text-foreground"
        >
          <span className="text-primary">&lt;/&gt;</span>
          {nav.brand}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {nav.items.map((item) => (
            <Link
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleSectionNav(e, item.id)}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LocaleSwitcher />
          <Button
            variant="outline"
            size="sm"
            className={cn(
              "hidden border-primary/40 bg-transparent text-primary hover:bg-primary/10 sm:inline-flex",
            )}
            render={
              <Link
                href={resumePath}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <Download className="size-4" />
            {nav.downloadResume}
          </Button>
        </div>
      </div>
    </header>
  );
}
