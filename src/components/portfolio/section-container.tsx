import { cn } from "@/lib/utils";

type SectionContainerProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
};

export function SectionContainer({
  id,
  children,
  className,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn("w-full scroll-mt-16 px-4 py-20 sm:px-6 lg:px-8", className)}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}
