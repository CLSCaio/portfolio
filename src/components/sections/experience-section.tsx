"use client";

import { SectionContainer } from "@/components/portfolio/section-container";
import { SectionHeader } from "@/components/portfolio/section-header";
import { TimelineGroup, TimelineItem } from "@/components/portfolio/timeline-item";
import { SECTION_IDS } from "@/constants/sections";
import { useLocale } from "@/hooks/use-locale";
import { chunkExperiences } from "@/utils/chunk-experiences";

export function ExperienceSection() {
  const { texts } = useLocale();
  const { experience, previousExperience } = texts;

  const allExperiences = [
    ...experience.items,
    ...previousExperience.items,
  ];

  const chunks = chunkExperiences(allExperiences);

  return (
    <SectionContainer
      id={SECTION_IDS.experience}
      className="bg-surface/50 px-6 sm:px-6 lg:px-8"
    >
      <SectionHeader
        title={experience.title}
        titleHighlight={experience.titleHighlight}
      />

      <div className="relative md:pl-0">
        <div
          className="absolute top-3 bottom-3 left-[calc(180px-12px)] hidden w-px -translate-x-1/2 bg-primary md:block"
          aria-hidden
        />

        <div className="flex flex-col gap-8 md:gap-10">
          {chunks.map((chunk) => {
            if (chunk.type === "single") {
              return (
                <TimelineItem
                  key={`${chunk.item.company}-${chunk.item.period}`}
                  item={chunk.item}
                />
              );
            }

            return (
              <TimelineGroup
                key={chunk.groupId}
                items={chunk.items}
                groupNote={experience.groupNotes?.[chunk.groupId]}
              />
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
}
