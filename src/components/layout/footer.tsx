"use client";

import Link from "next/link";
import { Download, Mail } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
} from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import { EXTERNAL_LINKS, getResumePath, SECTION_IDS } from "@/constants/sections";
import { SectionContainer } from "@/components/portfolio/section-container";
import { useLocale } from "@/hooks/use-locale";
import { cn } from "@/lib/utils";

const contactButtons = [
  {
    key: "linkedin",
    href: EXTERNAL_LINKS.linkedin,
    icon: LinkedinIcon,
    className: "bg-[#0a66c2] text-white hover:bg-[#0a66c2]/90",
  },
  {
    key: "github",
    href: EXTERNAL_LINKS.github,
    icon: GithubIcon,
    className: "bg-zinc-800 text-white hover:bg-zinc-700",
  },
  {
    key: "email",
    href: EXTERNAL_LINKS.email,
    icon: Mail,
    className: "bg-[#2563eb] text-white hover:bg-[#2563eb]/90",
  },
  {
    key: "whatsapp",
    href: EXTERNAL_LINKS.whatsapp,
    icon: WhatsappIcon,
    className: "bg-[#25d366] text-white hover:bg-[#25d366]/90",
  },
] as const;

export function ContactSection() {
  const { texts, locale } = useLocale();
  const { contact } = texts;
  const resumePath = getResumePath(locale);

  const labels: Record<(typeof contactButtons)[number]["key"], string> = {
    linkedin: contact.linkedin,
    github: contact.github,
    email: contact.email,
    whatsapp: contact.whatsapp,
  };

  return (
    <SectionContainer id={SECTION_IDS.contact} className="pb-10">
      <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center sm:px-10">
        <h2 className="text-3xl font-bold text-primary sm:text-4xl">
          {contact.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          {contact.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {contactButtons.map(({ key, href, icon: Icon, className }) => (
            <Button
              key={key}
              size="lg"
              className={cn("min-w-[140px]", className)}
              render={<Link href={href} target="_blank" rel="noopener noreferrer" />}
            >
              <Icon className="size-4" />
              {labels[key]}
            </Button>
          ))}

          <Button
            variant="outline"
            size="lg"
            className="min-w-[140px] border-primary/40 text-primary hover:bg-primary/10"
            render={
              <Link
                href={resumePath}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <Download className="size-4" />
            {contact.resume}
          </Button>
        </div>
      </div>
    </SectionContainer>
  );
}

export function Footer() {
  const { texts } = useLocale();

  return (
    <footer className="border-t border-border px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">{texts.footer.rights}</p>
        <span className="text-primary">&lt;/&gt;</span>
      </div>
    </footer>
  );
}
