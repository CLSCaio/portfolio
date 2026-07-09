import {
  ExperienceCard,
  experienceCardClassName,
} from "@/components/portfolio/experience-card";
import { TimelineDateColumn } from "@/components/portfolio/timeline-date-column";
import type { ExperienceItem } from "@/types/locale";
import { cn } from "@/lib/utils";

type TimelineItemProps = {
  item: ExperienceItem;
};

export function TimelineItem({ item }: TimelineItemProps) {
  return (
    <div className="flex flex-col gap-3 md:grid md:grid-cols-[180px_1fr] md:gap-6">
      <TimelineDateColumn period={item.period} />

      <article className={experienceCardClassName}>
        <ExperienceCard item={item} />
      </article>
    </div>
  );
}

type TimelineGroupProps = {
  items: ExperienceItem[];
  groupNote?: string;
};

export function TimelineGroup({ items, groupNote }: TimelineGroupProps) {
  const groupLabel = items.find((item) => item.groupLabel)?.groupLabel;
  const groupPeriod =
    items.find((item) => item.groupPeriod)?.groupPeriod ?? items[0]?.period ?? "";

  return (
    <div className="flex flex-col gap-3 md:grid md:grid-cols-[180px_1fr] md:gap-6">
      <TimelineDateColumn period={groupPeriod} />

      <article className={experienceCardClassName}>
        {groupLabel ? (
          <div className="border-b border-border/80 px-6 pt-6 pb-4">
            <h3 className="text-xl font-bold text-foreground">{groupLabel}</h3>
            {groupNote ? (
              <p className="mt-1 text-sm text-muted-foreground">{groupNote}</p>
            ) : null}
          </div>
        ) : null}

        {items.map((item, index) => (
          <div
            key={`${item.company}-${item.period}`}
            className={cn(index > 0 && "border-t border-border/80")}
          >
            <ExperienceCard item={item} variant="grouped" />
          </div>
        ))}
      </article>
    </div>
  );
}
