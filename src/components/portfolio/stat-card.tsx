type StatCardProps = {
  value: string;
  label: string;
  icon: React.ReactNode;
};

export function StatCard({ value, label, icon }: StatCardProps) {
  return (
    <div className="flex min-h-20 items-center gap-4 rounded-xl border border-border bg-card px-5 py-5">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <div className="flex min-w-0 items-center gap-3">
        <p className="m-0 font-heading text-2xl leading-none font-bold text-foreground">
          {value}
        </p>
        <p className="m-0 text-sm leading-snug text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
