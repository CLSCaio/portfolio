import Link from "next/link";
import { cn } from "@/lib/utils";

type SocialLinkProps = {
  href: string;
  label: string;
  icon: React.ReactNode;
  className?: string;
};

export function SocialLink({ href, label, icon, className }: SocialLinkProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary",
        className,
      )}
    >
      <span className="text-primary">{icon}</span>
      {label}
    </Link>
  );
}
