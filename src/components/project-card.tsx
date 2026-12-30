import { Code2Icon, ExternalLinkIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ProjectThumbnail } from "@/components/project-thumbnail"
import { cn } from "@/lib/utils"
import {
  CATEGORY_LABELS,
  STATUS_LABELS,
  type Project,
} from "@/types/project"

interface ProjectCardProps {
  project: Project
  onSelect: (project: Project) => void
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onSelect(project)
        }
      }}
      className="group/project-card flex cursor-pointer flex-col gap-2 rounded-lg text-left transition-opacity focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <div className="relative overflow-hidden rounded-lg border bg-card transition-shadow group-hover/project-card:shadow-md">
        <ProjectThumbnail
          src={project.thumbnail}
          title={project.title}
          className="rounded-none border-b-0"
        />

        {project.liveUrl || project.repoUrl ? (
          <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 transition-opacity group-focus-within/project-card:opacity-100 group-hover/project-card:opacity-100">
            {project.liveUrl ? (
              <Button
                variant="secondary"
                size="icon-xs"
                aria-label={`Open ${project.title} live demo`}
                render={
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  />
                }
              >
                <ExternalLinkIcon />
              </Button>
            ) : null}
            {project.repoUrl ? (
              <Button
                variant="secondary"
                size="icon-xs"
                aria-label={`Open ${project.title} GitHub repository`}
                render={
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  />
                }
              >
                <Code2Icon />
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-0.5 px-0.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            {project.status !== "done" ? (
              <span
                title={STATUS_LABELS[project.status]}
                aria-label={STATUS_LABELS[project.status]}
                className={cn(
                  "size-1.5 shrink-0 rounded-full",
                  project.status === "wip"
                    ? "bg-primary"
                    : "bg-muted-foreground/50"
                )}
              />
            ) : null}
            <span className="truncate text-sm font-medium text-foreground">
              {project.title}
            </span>
          </div>
          <span className="shrink-0 text-[11px] text-muted-foreground">
            {CATEGORY_LABELS[project.category]}
          </span>
        </div>
        <span className="truncate text-xs text-muted-foreground">
          {project.stack.slice(0, 3).join(" · ")}
        </span>
      </div>
    </div>
  )
}
