import { cn } from "@/lib/utils";

type TimelineDotProps = {
  className?: string;
};

export function TimelineDot({ className }: TimelineDotProps) {
  return (
    <span
      className={cn(
        "relative z-10 size-3 shrink-0 rounded-full bg-primary",
        "shadow-[0_0_10px_rgba(163,230,53,0.45)] ring-4 ring-background",
        className,
      )}
    />
  );
}
