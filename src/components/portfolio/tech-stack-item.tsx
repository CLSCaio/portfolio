import Image from "next/image";
import { GithubIcon } from "@/components/icons/brand-icons";
import { getTechStackIcon } from "@/constants/tech-stack-icons";
import { cn } from "@/lib/utils";

type TechStackItemProps = {
  name: string;
};

export function TechStackItem({ name }: TechStackItemProps) {
  const icon = getTechStackIcon(name);
  const isGithub = name === "GitHub";

  return (
    <div
      className={cn(
        "flex size-14 shrink-0 items-center justify-center rounded-xl border border-border bg-card p-3",
      )}
      title={name}
    >
      {isGithub ? (
        <GithubIcon className="size-8 text-foreground" aria-hidden />
      ) : null}

      {!isGithub && icon ? (
        <Image
          src={icon.src}
          alt={name}
          width={32}
          height={32}
          className={cn("size-8 object-contain", icon.className)}
        />
      ) : null}
    </div>
  );
}
