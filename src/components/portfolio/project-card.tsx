import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/locale";

type ProjectCardProps = {
  project: ProjectItem;
  viewCodeLabel: string;
  viewProjectLabel: string;
};

export function ProjectCard({
  project,
  viewCodeLabel,
  viewProjectLabel,
}: ProjectCardProps) {
  const hasGithub = Boolean(project.githubUrl);
  const hasDeploy = Boolean(project.deployUrl);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary/20 via-card to-card">
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={project.imageAlt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-4xl font-bold text-primary/30">
              {project.title.slice(0, 1)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
            >
              {tag}
            </span>
          ))}
        </div>

        {(hasGithub || hasDeploy) && (
          <div className={cn("mt-5 flex gap-3", !hasGithub && "justify-stretch")}>
            {hasGithub ? (
              <Button
                variant="outline"
                size="sm"
                className="flex-1 border-border bg-transparent hover:border-primary/50 hover:bg-primary/10"
                render={
                  <Link
                    href={project.githubUrl!}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <GithubIcon />
                {viewCodeLabel}
              </Button>
            ) : null}

            {hasDeploy ? (
              <Button
                size="sm"
                className={cn(
                  "bg-primary text-primary-foreground hover:bg-primary/90",
                  hasGithub ? "flex-1" : "w-full",
                )}
                render={
                  <Link
                    href={project.deployUrl!}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                {viewProjectLabel}
                <ExternalLink className="size-4" />
              </Button>
            ) : null}
          </div>
        )}
      </div>
    </article>
  );
}
