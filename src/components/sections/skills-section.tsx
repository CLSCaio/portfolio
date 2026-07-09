"use client";

import { SkillCard } from "@/components/portfolio/skill-card";
import { SectionContainer } from "@/components/portfolio/section-container";
import { SectionHeader } from "@/components/portfolio/section-header";
import { useLocale } from "@/hooks/use-locale";

export function SkillsSection() {
  const { texts } = useLocale();
  const { skills } = texts;

  return (
    <SectionContainer className="pt-24 sm:pt-28">
      <SectionHeader
        title={skills.title}
        titleHighlight={skills.titleHighlight}
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {skills.categories.map((category) => (
          <SkillCard key={category.name} category={category} />
        ))}
      </div>
    </SectionContainer>
  );
}
