import { TimelineDot } from "@/components/portfolio/timeline-dot";

type TimelineDateColumnProps = {
  period: string;
};

export function TimelineDateColumn({ period }: TimelineDateColumnProps) {
  return (
    <div className="flex items-start">
      <p className="text-sm font-medium text-primary md:min-w-0 md:flex-1 md:pt-1 md:pr-3 md:text-right md:text-muted-foreground">
        {period}
      </p>
      <div className="hidden w-6 shrink-0 justify-center pt-1 md:flex">
        <TimelineDot />
      </div>
    </div>
  );
}
