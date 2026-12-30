import { ArrowUpRightIcon, Code2Icon, ExternalLinkIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ProjectThumbnail } from "@/components/project-thumbnail"
import {
  CATEGORY_LABELS,
  STATUS_LABELS,
  type Project,
  type ProjectStatus,
} from "@/types/project"

interface ProjectCardProps {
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

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onSelect(project)
        }
      }}
      className="group/project-card flex cursor-pointer flex-col overflow-hidden p-0 transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <ProjectThumbnail src={project.thumbnail} title={project.title} />

      <CardHeader className="gap-1.5 px-4 pt-4 pb-2">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="outline" className="text-[11px]">
            {CATEGORY_LABELS[project.category]}
          </Badge>
          <Badge variant={STATUS_BADGE_VARIANTS[project.status]}>
            {STATUS_LABELS[project.status]}
          </Badge>
        </div>
        <CardTitle className="truncate pt-1 text-base">
          {project.title}
        </CardTitle>
        <CardDescription className="line-clamp-1">
          {project.summary}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 px-4 py-2">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="font-mono text-[11px]">
              {tag}
            </Badge>
          ))}
          {project.stack.length > 3 ? (
            <Badge variant="outline" className="font-mono text-[11px]">
              +{project.stack.length - 3}
            </Badge>
          ) : null}
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-2 border-t px-4 py-2.5">
        <div className="flex items-center gap-1">
          {project.liveUrl ? (
            <Button
              variant="ghost"
              size="xs"
              render={
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                />
              }
            >
              <ExternalLinkIcon data-icon="inline-start" />
              Live
            </Button>
          ) : null}
          {project.repoUrl ? (
            <Button
              variant="ghost"
              size="xs"
              render={
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                />
              }
            >
              <Code2Icon data-icon="inline-start" />
              Code
            </Button>
          ) : null}
        </div>

        <Button
          variant="ghost"
          size="xs"
          onClick={(e) => {
            e.stopPropagation()
            onSelect(project)
          }}
        >
          Details
          <ArrowUpRightIcon data-icon="inline-end" />
        </Button>
      </CardFooter>
    </Card>
  )
}
