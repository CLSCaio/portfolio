import { GraduationCap } from "lucide-react";
import type { EducationItem } from "@/types/locale";

type CourseCardProps = {
  item: EducationItem;
};

export function CourseCard({ item }: CourseCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-2">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <GraduationCap className="size-4" />
        </div>
        <span className="ml-auto text-xs font-medium text-primary">
          {item.status}
        </span>
      </div>

      <h3 className="mt-2 font-semibold leading-snug text-foreground">
        {item.title}
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">{item.institution}</p>

      {item.duration ? (
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          {item.duration}
        </p>
      ) : null}
    </div>
  );
}
