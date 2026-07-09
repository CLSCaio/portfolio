"use client";

import Link from "next/link";
import { ArrowRight, Download, Mail } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
} from "@/components/icons/brand-icons";
import { AtomGraphic } from "@/components/portfolio/atom-graphic";
import { SectionContainer } from "@/components/portfolio/section-container";
import { SocialLink } from "@/components/portfolio/social-link";
import { Button } from "@/components/ui/button";
import { EXTERNAL_LINKS, getResumePath, SECTION_IDS } from "@/constants/sections";
import { useLocale } from "@/hooks/use-locale";
import { handleSectionNav } from "@/utils/smooth-scroll";

export function HeroSection() {
  const { texts, locale } = useLocale();
  const { hero } = texts;
  const resumePath = getResumePath(locale);

  return (
    <SectionContainer
      id={SECTION_IDS.home}
      className="flex min-h-[calc(100vh-4rem)] items-center py-16"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {hero.greeting}
          </p>

          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {hero.name}
            </h1>
            <p className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
              {hero.role}
            </p>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {hero.description}
          </p>

          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              render={
                <Link
                  href={`#${SECTION_IDS.projects}`}
                  onClick={(e) => handleSectionNav(e, SECTION_IDS.projects)}
                />
              }
            >
              {hero.ctaProjects}
              <ArrowRight className="size-4" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-primary/40 bg-transparent text-primary hover:bg-primary/10"
              render={
                <Link
                  href={resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <Download className="size-4" />
              {hero.ctaResume}
            </Button>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <SocialLink
              href={EXTERNAL_LINKS.linkedin}
              label={hero.social.linkedin}
              icon={<LinkedinIcon />}
            />
            <SocialLink
              href={EXTERNAL_LINKS.github}
              label={hero.social.github}
              icon={<GithubIcon />}
            />
            <SocialLink
              href={EXTERNAL_LINKS.email}
              label={hero.social.email}
              icon={<Mail className="size-4" />}
            />
            <SocialLink
              href={EXTERNAL_LINKS.whatsapp}
              label={hero.social.whatsapp}
              icon={<WhatsappIcon />}
            />
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <AtomGraphic />
        </div>
      </div>
    </SectionContainer>
  );
}
