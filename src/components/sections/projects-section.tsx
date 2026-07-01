"use client";

import { ProjectCard } from "@/components/portfolio/project-card";
import { SectionContainer } from "@/components/portfolio/section-container";
import { SectionHeader } from "@/components/portfolio/section-header";
import { SECTION_IDS } from "@/constants/sections";
import { useLocale } from "@/hooks/use-locale";

export function ProjectsSection() {
  const { texts } = useLocale();
  const { projects } = texts;

  return (
    <SectionContainer id={SECTION_IDS.projects}>
      <SectionHeader
        title={projects.title}
        titleHighlight={projects.titleHighlight}
      />

      {projects.items.length > 0 ? (
        <div className="flex gap-6 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:thin] lg:grid lg:grid-cols-3 lg:overflow-visible">
          {projects.items.map((project) => (
            <div
              key={project.title}
              className="w-[min(85vw,340px)] shrink-0 snap-start lg:w-auto lg:shrink"
            >
              <ProjectCard
                project={project}
                viewCodeLabel={projects.viewCode}
                viewProjectLabel={projects.viewProject}
              />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground">{projects.empty}</p>
      )}
    </SectionContainer>
  );
}
