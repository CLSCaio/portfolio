"use client";

import { Briefcase, Building2, Code2 } from "lucide-react";
import { SectionContainer } from "@/components/portfolio/section-container";
import { SectionHeader } from "@/components/portfolio/section-header";
import { StatCard } from "@/components/portfolio/stat-card";
import { TechStackItem } from "@/components/portfolio/tech-stack-item";
import { SECTION_IDS } from "@/constants/sections";
import { useLocale } from "@/hooks/use-locale";
import type { StatItem } from "@/types/locale";

const statIcons = [Briefcase, Building2, Code2];

function getStatValue(
  stat: StatItem,
  companiesCount: number,
  projectsCount: number,
): string {
  if (stat.source === "companies") return String(companiesCount);
  if (stat.source === "projects") return String(projectsCount);
  return stat.value ?? "";
}

export function AboutSection() {
  const { texts } = useLocale();
  const { about, experience, previousExperience, projects } = texts;

  const companiesCount =
    experience.items.length + previousExperience.items.length;
  const projectsCount = projects.items.length;

  return (
    <SectionContainer id={SECTION_IDS.about} className="bg-surface/50">
      <SectionHeader title={about.title} titleHighlight={about.titleHighlight} />

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          {about.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-base leading-relaxed text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex h-full flex-col justify-center gap-4">
          {about.stats.map((stat, index) => {
            const Icon = statIcons[index] ?? Briefcase;
            return (
              <StatCard
                key={stat.label}
                value={getStatValue(stat, companiesCount, projectsCount)}
                label={stat.label}
                icon={<Icon className="size-5" />}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-12">
        <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          {about.techStackTitle}
        </h3>
        <div className="flex flex-wrap items-center gap-4">
          {about.techStack.map((tech) => (
            <TechStackItem key={tech.name} name={tech.name} />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
