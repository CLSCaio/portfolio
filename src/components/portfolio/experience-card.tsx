import type { ExperienceItem } from "@/types/locale";

export const experienceCardClassName =
  "overflow-hidden rounded-xl border border-primary/30 bg-card";

type ExperienceCardProps = {
  item: ExperienceItem;
  variant?: "default" | "grouped";
};

export function ExperienceCard({
  item,
  variant = "default",
}: ExperienceCardProps) {
  const isGrouped = variant === "grouped";

  return (
    <div className="p-6">
      <div className="mb-4">
        {!isGrouped ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-bold text-foreground">
                {item.company}
              </h3>
              {item.badge ? (
                <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  {item.badge}
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-sm font-medium text-primary">{item.role}</p>
          </>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-medium text-primary">{item.role}</p>
            {item.badge ? (
              <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                {item.badge}
              </span>
            ) : null}
          </div>
        )}

        {item.context ? (
          <p className="mt-2 text-sm text-muted-foreground">{item.context}</p>
        ) : null}
      </div>

      <ul className="space-y-2">
        {item.highlights.map((highlight) => (
          <li
            key={highlight}
            className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
          >
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-xs text-primary/80">
        <span className="font-semibold text-primary">Tech:</span>{" "}
        {item.technologies}
      </p>
    </div>
  );
}
