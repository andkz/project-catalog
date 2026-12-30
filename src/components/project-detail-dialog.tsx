import {
  CalendarIcon,
  Code2Icon,
  ExternalLinkIcon,
  PaletteIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { ProjectThumbnail } from "@/components/project-thumbnail"
import {
  CATEGORY_LABELS,
  STATUS_LABELS,
  type Project,
} from "@/types/project"

interface ProjectDetailDialogProps {
  project: Project | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProjectDetailDialog({
  project,
  open,
  onOpenChange,
}: ProjectDetailDialogProps) {
  if (!project) {
    return null
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader className="gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">
              {CATEGORY_LABELS[project.category]}
            </Badge>
            <Badge variant="secondary">{STATUS_LABELS[project.status]}</Badge>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarIcon className="size-3.5" />
              Updated {project.updatedAt}
            </span>
          </div>
          <DialogTitle className="text-xl">{project.title}</DialogTitle>
          <DialogDescription>{project.summary}</DialogDescription>
        </DialogHeader>

        <ProjectThumbnail
          src={project.thumbnail}
          title={project.title}
          eager
          className="rounded-lg border"
        />

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Overview
            </h3>
            <p className="text-sm leading-relaxed text-foreground">
              {project.description}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tag) => (
                <Badge key={tag} variant="secondary" className="font-mono text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {project.notes.length > 0 ? (
            <>
              <Separator />
              <div className="flex flex-col gap-2">
                <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Notes &amp; Key Takeaways
                </h3>
                <ul className="flex list-disc flex-col gap-1.5 pl-4 text-sm text-muted-foreground">
                  {project.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
            </>
          ) : null}
        </div>

        <DialogFooter className="flex-wrap gap-2 sm:justify-between">
          <span className="text-xs text-muted-foreground">
            Created {project.createdAt}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {project.designUrl ? (
              <Button
                variant="outline"
                size="sm"
                render={
                  <a
                    href={project.designUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <PaletteIcon data-icon="inline-start" />
                Design
              </Button>
            ) : null}
            {project.repoUrl ? (
              <Button
                variant="outline"
                size="sm"
                render={
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Code2Icon data-icon="inline-start" />
                GitHub
              </Button>
            ) : null}
            {project.liveUrl ? (
              <Button
                size="sm"
                render={
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <ExternalLinkIcon data-icon="inline-start" />
                Live Demo
              </Button>
            ) : null}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
