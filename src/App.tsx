import { useMemo, useState } from "react"
import { FolderSearchIcon, RotateCcwIcon, SearchIcon, XIcon } from "lucide-react"

import { AppSidebar } from "@/components/app-sidebar"
import { ProjectCard } from "@/components/project-card"
import { ProjectCommand } from "@/components/project-command"
import { ProjectDetailDialog } from "@/components/project-detail-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { PROJECTS } from "@/data/projects"
import {
  CATEGORY_LABELS,
  STATUS_LABELS,
  type FilterState,
  type Project,
  type ProjectCategory,
  type ProjectSort,
  type ProjectStatus,
} from "@/types/project"

const INITIAL_FILTERS: FilterState = {
  category: "all",
  status: "all",
  tag: "all",
  query: "",
  sort: "updated",
}

const SORT_LABELS: Record<ProjectSort, string> = {
  updated: "Recently updated",
  newest: "Newest",
  name: "Name A–Z",
  category: "Category",
}

export function App() {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS)
  const [commandOpen, setCommandOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const hasActiveFilters =
    filters.category !== "all" ||
    filters.status !== "all" ||
    filters.tag !== "all" ||
    filters.query.trim() !== ""

  const filteredProjects = useMemo(() => {
    const normalizedQuery = filters.query.trim().toLowerCase()

    const matching = PROJECTS.filter((project) => {
      if (filters.category !== "all" && project.category !== filters.category) {
        return false
      }
      if (filters.status !== "all" && project.status !== filters.status) {
        return false
      }
      if (filters.tag !== "all" && !project.stack.includes(filters.tag)) {
        return false
      }
      if (!normalizedQuery) {
        return true
      }

      const haystack = [
        project.title,
        project.summary,
        project.description,
        CATEGORY_LABELS[project.category],
        STATUS_LABELS[project.status],
        ...project.stack,
        ...project.notes,
      ]
        .join(" ")
        .toLowerCase()

      return haystack.includes(normalizedQuery)
    })

    return [...matching].sort((a, b) => {
      switch (filters.sort) {
        case "updated":
          return b.updatedAt.localeCompare(a.updatedAt)
        case "newest":
          return b.createdAt.localeCompare(a.createdAt)
        case "name":
          return a.title.localeCompare(b.title)
        case "category":
          return (
            CATEGORY_LABELS[a.category].localeCompare(
              CATEGORY_LABELS[b.category]
            ) || a.title.localeCompare(b.title)
          )
      }
    })
  }, [filters])

  function resetFilters() {
    setFilters((prev) => ({
      ...INITIAL_FILTERS,
      sort: prev.sort,
    }))
  }

  function updateCategory(category: ProjectCategory | "all") {
    setFilters((prev) => ({ ...prev, category }))
  }

  function updateStatus(status: ProjectStatus | "all") {
    setFilters((prev) => ({ ...prev, status }))
  }

  function updateTag(tag: string | "all") {
    setFilters((prev) => ({ ...prev, tag }))
  }

  const activeViewLabel = useMemo(() => {
    const parts: string[] = []
    if (filters.category !== "all") {
      parts.push(CATEGORY_LABELS[filters.category])
    }
    if (filters.status !== "all") {
      parts.push(STATUS_LABELS[filters.status])
    }
    if (filters.tag !== "all") {
      parts.push(`#${filters.tag}`)
    }
    return parts.length > 0 ? parts.join(" · ") : "All Projects"
  }, [filters.category, filters.status, filters.tag])

  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar
          projects={PROJECTS}
          filters={filters}
          onSelectCategory={updateCategory}
          onSelectStatus={updateStatus}
          onSelectTag={updateTag}
          onResetAll={resetFilters}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <SidebarInset>
          <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b bg-background/95 px-4 py-3 backdrop-blur-sm sm:px-6">
            <div className="flex min-w-0 items-center gap-2">
              <SidebarTrigger />
              <Separator orientation="vertical" className="h-4" />
              <h1 className="truncate text-sm font-semibold">
                {activeViewLabel}
              </h1>
              <Badge variant="secondary" className="font-mono text-xs">
                {filteredProjects.length}
                {hasActiveFilters ? ` / ${PROJECTS.length}` : ""}
              </Badge>
            </div>

            <div className="flex flex-1 flex-wrap items-center justify-end gap-2">
              <div className="w-full sm:w-64">
                <InputGroup className="h-8">
                  <InputGroupAddon align="inline-start">
                    <SearchIcon />
                  </InputGroupAddon>
                  <InputGroupInput
                    value={filters.query}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        query: e.target.value,
                      }))
                    }
                    placeholder="Filter projects..."
                    aria-label="Filter projects"
                  />
                  {filters.query ? (
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        size="icon-xs"
                        aria-label="Clear search"
                        onClick={() =>
                          setFilters((prev) => ({ ...prev, query: "" }))
                        }
                      >
                        <XIcon />
                      </InputGroupButton>
                    </InputGroupAddon>
                  ) : null}
                </InputGroup>
              </div>

              <Select
                value={filters.sort}
                onValueChange={(value) => {
                  if (value) {
                    setFilters((prev) => ({
                      ...prev,
                      sort: value as ProjectSort,
                    }))
                  }
                }}
              >
                <SelectTrigger size="sm" aria-label="Sort projects">
                  <SelectValue>{SORT_LABELS[filters.sort]}</SelectValue>
                </SelectTrigger>
                <SelectContent align="end">
                  <SelectGroup>
                    {(Object.keys(SORT_LABELS) as ProjectSort[]).map((key) => (
                      <SelectItem key={key} value={key}>
                        {SORT_LABELS[key]}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              {hasActiveFilters ? (
                <Button variant="ghost" size="sm" onClick={resetFilters}>
                  <RotateCcwIcon data-icon="inline-start" />
                  Reset
                </Button>
              ) : null}
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6">
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={setSelectedProject}
                  />
                ))}
              </div>
            ) : (
              <Empty className="min-h-80 border">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <FolderSearchIcon />
                  </EmptyMedia>
                  <EmptyTitle>No matching projects</EmptyTitle>
                  <EmptyDescription>
                    Try clearing your search query or adjusting the active
                    category, status, or stack filters.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button variant="outline" size="sm" onClick={resetFilters}>
                    <RotateCcwIcon data-icon="inline-start" />
                    Reset all filters
                  </Button>
                </EmptyContent>
              </Empty>
            )}
          </main>
        </SidebarInset>

        <ProjectCommand
          open={commandOpen}
          onOpenChange={setCommandOpen}
          projects={PROJECTS}
          onSelectProject={setSelectedProject}
          onFilterCategory={updateCategory}
          onFilterStatus={updateStatus}
          onFilterTag={updateTag}
          onResetFilters={resetFilters}
        />

        <ProjectDetailDialog
          project={selectedProject}
          open={selectedProject !== null}
          onOpenChange={(open) => {
            if (!open) {
              setSelectedProject(null)
            }
          }}
        />
      </SidebarProvider>
    </TooltipProvider>
  )
}

export default App
