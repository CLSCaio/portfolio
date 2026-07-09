import { cn } from "@/lib/utils";

type FlagIconProps = {
  className?: string;
};

export function BrazilFlag({ className }: FlagIconProps) {
  return (
    <svg
      viewBox="0 0 24 16"
      aria-hidden="true"
      className={cn("rounded-[2px] border border-black/10", className)}
    >
      <rect width="24" height="16" fill="#009b3a" />
      <path d="M12 2.2 20.8 8 12 13.8 3.2 8Z" fill="#ffdf00" />
      <circle cx="12" cy="8" r="3.1" fill="#002776" />
      <path
        d="M9.1 8.2c1.8-1.1 4.1-.8 5.6.8-1.3-1.9-3.9-2.5-5.9-1.4-1 .6-1.7 1.5-2 2.6.8-.9 2-1.5 3.3-2Z"
        fill="#fff"
      />
    </svg>
  );
}

export function UsaFlag({ className }: FlagIconProps) {
  return (
    <svg
      viewBox="0 0 24 16"
      aria-hidden="true"
      className={cn("rounded-[2px] border border-black/10", className)}
    >
      <rect width="24" height="16" fill="#b22234" />
      <path
        d="M0 1.23h24V2.46H0Zm0 2.46h24v1.23H0Zm0 2.46h24v1.23H0Zm0 2.46h24v1.23H0Zm0 2.46h24v1.23H0Zm0 2.46h24V13H0Z"
        fill="#fff"
      />
      <rect width="9.6" height="7.38" fill="#3c3b6e" />
      <circle cx="1.6" cy="1.2" r="0.35" fill="#fff" />
      <circle cx="3.2" cy="1.2" r="0.35" fill="#fff" />
      <circle cx="4.8" cy="1.2" r="0.35" fill="#fff" />
      <circle cx="6.4" cy="1.2" r="0.35" fill="#fff" />
      <circle cx="8" cy="1.2" r="0.35" fill="#fff" />
      <circle cx="2.4" cy="2.4" r="0.35" fill="#fff" />
      <circle cx="4" cy="2.4" r="0.35" fill="#fff" />
      <circle cx="5.6" cy="2.4" r="0.35" fill="#fff" />
      <circle cx="7.2" cy="2.4" r="0.35" fill="#fff" />
      <circle cx="1.6" cy="3.6" r="0.35" fill="#fff" />
      <circle cx="3.2" cy="3.6" r="0.35" fill="#fff" />
      <circle cx="4.8" cy="3.6" r="0.35" fill="#fff" />
      <circle cx="6.4" cy="3.6" r="0.35" fill="#fff" />
      <circle cx="8" cy="3.6" r="0.35" fill="#fff" />
      <circle cx="2.4" cy="4.8" r="0.35" fill="#fff" />
      <circle cx="4" cy="4.8" r="0.35" fill="#fff" />
      <circle cx="5.6" cy="4.8" r="0.35" fill="#fff" />
      <circle cx="7.2" cy="4.8" r="0.35" fill="#fff" />
      <circle cx="1.6" cy="6" r="0.35" fill="#fff" />
      <circle cx="3.2" cy="6" r="0.35" fill="#fff" />
      <circle cx="4.8" cy="6" r="0.35" fill="#fff" />
      <circle cx="6.4" cy="6" r="0.35" fill="#fff" />
      <circle cx="8" cy="6" r="0.35" fill="#fff" />
    </svg>
  );
}
