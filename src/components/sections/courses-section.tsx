"use client";

import { CourseCard } from "@/components/portfolio/course-card";
import { SectionContainer } from "@/components/portfolio/section-container";
import { SectionHeader } from "@/components/portfolio/section-header";
import { SECTION_IDS } from "@/constants/sections";
import { useLocale } from "@/hooks/use-locale";

export function CoursesSection() {
  const { texts } = useLocale();
  const { education } = texts;

  return (
    <SectionContainer id={SECTION_IDS.courses} className="bg-surface/50">
      <SectionHeader
        title={education.title}
        titleHighlight={education.titleHighlight}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {education.items.map((item) => (
          <CourseCard key={item.title} item={item} />
        ))}
      </div>
    </SectionContainer>
  );
}
