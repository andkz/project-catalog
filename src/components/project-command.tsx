import { useEffect } from "react"
import {
  Code2Icon,
  ExternalLinkIcon,
  FilterIcon,
  FolderOpenIcon,
  RotateCcwIcon,
} from "lucide-react"

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import {
  CATEGORY_LABELS,
  QUICK_STACK_TAGS,
  STATUS_LABELS,
  type Project,
  type ProjectCategory,
  type ProjectStatus,
} from "@/types/project"

interface ProjectCommandProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  projects: Project[]
  onSelectProject: (project: Project) => void
  onFilterCategory: (category: ProjectCategory) => void
  onFilterStatus: (status: ProjectStatus) => void
  onFilterTag: (tag: string) => void
  onResetFilters: () => void
}

export function ProjectCommand({
  open,
  onOpenChange,
  projects,
  onSelectProject,
  onFilterCategory,
  onFilterStatus,
  onFilterTag,
  onResetFilters,
}: ProjectCommandProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        onOpenChange(!open)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, onOpenChange])

  function runAndClose(action: () => void) {
    action()
    onOpenChange(false)
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search Projects & Filters"
      description="Search projects by title, stack, category, or notes, or jump directly to links and filters."
    >
      <Command>
        <CommandInput placeholder="Search projects, stack, notes, or filters..." />
        <CommandList>
          <CommandEmpty>No matching projects or filters found.</CommandEmpty>

          <CommandGroup heading="Projects">
            {projects.map((project) => {
              const searchValue = [
                project.title,
                project.summary,
                project.description,
                CATEGORY_LABELS[project.category],
                STATUS_LABELS[project.status],
                ...project.stack,
                ...project.notes,
              ].join(" ")

              return (
                <CommandItem
                  key={project.id}
                  value={searchValue}
                  onSelect={() => runAndClose(() => onSelectProject(project))}
                >
                  <FolderOpenIcon />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate font-medium">{project.title}</span>
                    <span className="truncate text-xs text-muted-foreground">
                      {project.summary}
                    </span>
                  </div>
                  <CommandShortcut>
                    {CATEGORY_LABELS[project.category]}
                  </CommandShortcut>
                </CommandItem>
              )
            })}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Quick Links">
            {projects
              .filter((project) => project.liveUrl || project.repoUrl)
              .map((project) => (
                <div key={`${project.id}-links`}>
                  {project.liveUrl ? (
                    <CommandItem
                      value={`open live demo ${project.title} ${project.stack.join(" ")}`}
                      onSelect={() =>
                        runAndClose(() =>
                          window.open(
                            project.liveUrl,
                            "_blank",
                            "noopener,noreferrer"
                          )
                        )
                      }
                    >
                      <ExternalLinkIcon />
                      <span className="truncate">
                        Open Live: {project.title}
                      </span>
                      <CommandShortcut>Demo</CommandShortcut>
                    </CommandItem>
                  ) : null}
                  {project.repoUrl ? (
                    <CommandItem
                      value={`open github repo ${project.title} ${project.stack.join(" ")}`}
                      onSelect={() =>
                        runAndClose(() =>
                          window.open(
                            project.repoUrl,
                            "_blank",
                            "noopener,noreferrer"
                          )
                        )
                      }
                    >
                      <Code2Icon />
                      <span className="truncate">
                        Open Repo: {project.title}
                      </span>
                      <CommandShortcut>GitHub</CommandShortcut>
                    </CommandItem>
                  ) : null}
                </div>
              ))}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Filter by Category">
            {(Object.keys(CATEGORY_LABELS) as ProjectCategory[]).map(
              (category) => (
                <CommandItem
                  key={category}
                  value={`filter category ${CATEGORY_LABELS[category]} ${category}`}
                  onSelect={() =>
                    runAndClose(() => onFilterCategory(category))
                  }
                >
                  <FilterIcon />
                  <span>Category: {CATEGORY_LABELS[category]}</span>
                </CommandItem>
              )
            )}
          </CommandGroup>

          <CommandGroup heading="Filter by Status & Stack">
            {(Object.keys(STATUS_LABELS) as ProjectStatus[]).map((status) => (
              <CommandItem
                key={status}
                value={`filter status ${STATUS_LABELS[status]} ${status}`}
                onSelect={() => runAndClose(() => onFilterStatus(status))}
              >
                <FilterIcon />
                <span>Status: {STATUS_LABELS[status]}</span>
              </CommandItem>
            ))}
            {QUICK_STACK_TAGS.map((tag) => (
              <CommandItem
                key={tag}
                value={`filter stack tag ${tag}`}
                onSelect={() => runAndClose(() => onFilterTag(tag))}
              >
                <FilterIcon />
                <span>Stack: #{tag}</span>
              </CommandItem>
            ))}
            <CommandItem
              value="reset clear all filters"
              onSelect={() => runAndClose(onResetFilters)}
            >
              <RotateCcwIcon />
              <span>Reset all filters</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  )
}
