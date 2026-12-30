import { ArrowUpRightIcon, Code2Icon, ExternalLinkIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ProjectThumbnail } from "@/components/project-thumbnail"
import {
  CATEGORY_LABELS,
  STATUS_LABELS,
  type Project,
  type ProjectStatus,
} from "@/types/project"

interface ProjectRowProps {
  project: Project
  onSelect: (project: Project) => void
}

const STATUS_BADGE_VARIANTS: Record<
  ProjectStatus,
  "default" | "secondary" | "outline"
> = {
  done: "secondary",
  wip: "default",
  archived: "outline",
}

export function ProjectRow({ project, onSelect }: ProjectRowProps) {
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
      className="group/project-card flex cursor-pointer items-center gap-3 rounded-lg border bg-card px-3 py-2 transition-colors hover:bg-accent/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <div className="h-10 w-16 shrink-0 overflow-hidden rounded border bg-muted">
        <ProjectThumbnail
          src={project.thumbnail}
          title={project.title}
          compact
          className="h-full w-full rounded-none border-b-0"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-medium">{project.title}</span>
          <Badge variant="outline" className="hidden text-[10px] sm:inline-flex">
            {CATEGORY_LABELS[project.category]}
          </Badge>
          <Badge
            variant={STATUS_BADGE_VARIANTS[project.status]}
            className="hidden text-[10px] md:inline-flex"
          >
            {STATUS_LABELS[project.status]}
          </Badge>
        </div>
        <span className="truncate text-xs text-muted-foreground">
          {project.summary}
        </span>
      </div>

      <div className="hidden items-center gap-1 lg:flex">
        {project.stack.slice(0, 3).map((tag) => (
          <Badge key={tag} variant="secondary" className="text-[10px]">
            {tag}
          </Badge>
        ))}
      </div>

      <span className="hidden text-xs text-muted-foreground tabular-nums xl:block">
        {project.updatedAt}
      </span>

      <div className="flex shrink-0 items-center gap-1">
        {project.liveUrl ? (
          <Button
            variant="ghost"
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
        ) : (
          <span className="size-6" aria-hidden="true" />
        )}
        {project.repoUrl ? (
          <Button
            variant="ghost"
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
        ) : (
          <span className="size-6" aria-hidden="true" />
        )}
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label={`Open ${project.title} details`}
          onClick={(e) => {
            e.stopPropagation()
            onSelect(project)
          }}
        >
          <ArrowUpRightIcon />
        </Button>
      </div>
    </div>
  )
}
