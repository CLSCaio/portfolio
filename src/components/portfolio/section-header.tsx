import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  title: string;
  titleHighlight?: string;
  className?: string;
};

export function SectionHeader({
  title,
  titleHighlight,
  className,
}: SectionHeaderProps) {
  return (
    <h2
      className={cn(
        "mb-10 text-3xl font-bold tracking-tight text-foreground sm:text-4xl",
        className,
      )}
    >
      {title}
      {titleHighlight ? (
        <span className="text-primary"> {titleHighlight}</span>
      ) : null}
    </h2>
  );
}
