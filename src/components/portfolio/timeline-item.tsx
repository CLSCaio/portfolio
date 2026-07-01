import { ExperienceCard } from "@/components/portfolio/experience-card";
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

      <article className="rounded-xl border border-border bg-card">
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

      <div className="overflow-hidden rounded-xl border border-primary/30 bg-card">
        {groupLabel ? (
          <div className="border-b border-primary/20 bg-primary/5 px-6 py-3">
            <p className="text-sm font-semibold text-primary">{groupLabel}</p>
            {groupNote ? (
              <p className="mt-1 text-xs text-muted-foreground">{groupNote}</p>
            ) : null}
          </div>
        ) : null}

        {items.map((item, index) => (
          <article
            key={`${item.company}-${item.period}`}
            className={cn(index > 0 && "border-t border-border/80")}
          >
            <ExperienceCard item={item} variant="grouped" />
          </article>
        ))}
      </div>
    </div>
  );
}
