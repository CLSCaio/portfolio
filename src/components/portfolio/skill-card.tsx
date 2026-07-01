import type { SkillCategory } from "@/types/locale";
import { Box, Monitor, Server, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const categoryIconMap: Record<string, LucideIcon> = {
  Frontend: Monitor,
  Backend: Server,
  Ferramentas: Wrench,
  Tools: Wrench,
  Outros: Box,
  Others: Box,
};

type SkillCardProps = {
  category: SkillCategory;
};

export function SkillCard({ category }: SkillCardProps) {
  const Icon = categoryIconMap[category.name] ?? Box;

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>
        <h3 className="text-lg font-semibold text-primary">{category.name}</h3>
      </div>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {category.items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <span className="size-1.5 shrink-0 rounded-full bg-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
