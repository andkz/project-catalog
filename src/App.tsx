import { useMemo, useState } from "react"
import {
  Columns3Icon,
  FolderSearchIcon,
  LayoutGridIcon,
  ListIcon,
  Maximize2Icon,
  RotateCcwIcon,
  SearchIcon,
  XIcon,
} from "lucide-react"

import { AppSidebar } from "@/components/app-sidebar"
import { ProjectCard } from "@/components/project-card"
import { ProjectCommand } from "@/components/project-command"
import { ProjectDetailDialog } from "@/components/project-detail-dialog"
import { ProjectRow } from "@/components/project-row"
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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { TooltipProvider } from "@/components/ui/tooltip"
import { PROJECTS } from "@/data/projects"
import { cn } from "@/lib/utils"
import {
  CATEGORY_LABELS,
  STATUS_LABELS,
  type FilterState,
  type Project,
  type ProjectCategory,
  type ProjectSort,
  type ProjectStatus,
} from "@/types/project"

type ViewMode = "grid" | "list"
type GridDensity = "compact" | "full"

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
  const [viewMode, setViewMode] = useState<ViewMode>("grid")
  const [gridDensity, setGridDensity] = useState<GridDensity>("compact")
  const [commandOpen, setCommandOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const hasActiveFilters =
    filters.category !== "all" ||
    filters.status !== "all" ||
    filters.tag !== "all" ||
    filters.query.trim() !== ""

  const isMac =
    typeof navigator !== "undefined" &&
    navigator.platform.toUpperCase().includes("MAC")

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

  const viewToggle = (
    <ToggleGroup
      variant="outline"
      size="sm"
      spacing={0}
      value={[viewMode]}
      onValueChange={(next) => {
        const last = next[next.length - 1]
        if (last === "grid" || last === "list") {
          setViewMode(last)
        }
      }}
      aria-label="View mode"
    >
      <ToggleGroupItem
        value="grid"
        aria-label="Card grid view"
        title="Cards"
      >
        <LayoutGridIcon />
      </ToggleGroupItem>
      <ToggleGroupItem
        value="list"
        aria-label="Line by line list view"
        title="List"
      >
        <ListIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )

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
        />

        <SidebarInset>
          <header className="sticky top-0 z-10 flex flex-col gap-2.5 border-b bg-background/95 py-2.5 pr-4 pl-3 backdrop-blur-sm md:flex-row md:items-center md:justify-between md:py-3 md:pr-6 md:pl-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <SidebarTrigger />
                <Separator orientation="vertical" className="my-auto h-4" />
                <h1 className="truncate text-sm font-semibold">
                  {activeViewLabel}
                </h1>
                <Badge variant="secondary" className="text-xs tabular-nums">
                  {filteredProjects.length}
                  {hasActiveFilters ? ` / ${PROJECTS.length}` : ""}
                </Badge>
              </div>

              <div className="md:hidden">{viewToggle}</div>
            </div>

            <div className="flex items-center gap-2 md:justify-end">
              <div className="min-w-0 flex-1 md:w-56 md:flex-initial">
                <InputGroup className="h-8!">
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
                  ) : (
                    <InputGroupAddon align="inline-end" className="hidden sm:flex">
                      <InputGroupButton
                        size="xs"
                        onClick={() => setCommandOpen(true)}
                        aria-label="Open command palette"
                        className="px-1.5 text-[10px] text-muted-foreground"
                      >
                        {isMac ? "⌘K" : "Ctrl+K"}
                      </InputGroupButton>
                    </InputGroupAddon>
                  )}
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

              {viewMode === "grid" ? (
                <ToggleGroup
                  variant="outline"
                  size="sm"
                  spacing={0}
                  value={[gridDensity]}
                  onValueChange={(next) => {
                    const last = next[next.length - 1]
                    if (last === "compact" || last === "full") {
                      setGridDensity(last)
                    }
                  }}
                  aria-label="Grid width"
                  className="hidden md:flex"
                >
                  <ToggleGroupItem
                    value="compact"
                    aria-label="Max 5 per row"
                    title="Max 5 per row"
                  >
                    <Columns3Icon />
                    <span>5/row</span>
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="full"
                    aria-label="Full width"
                    title="Full width (~7/row)"
                  >
                    <Maximize2Icon />
                    <span>Full</span>
                  </ToggleGroupItem>
                </ToggleGroup>
              ) : null}

              <div className="hidden md:block">{viewToggle}</div>

              {hasActiveFilters ? (
                <Button variant="ghost" size="sm" onClick={resetFilters}>
                  <RotateCcwIcon data-icon="inline-start" />
                  <span className="hidden sm:inline">Reset</span>
                </Button>
              ) : null}
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6">
            {filteredProjects.length === 0 ? (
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
            ) : viewMode === "grid" ? (
              <div
                className={cn(
                  "grid gap-4",
                  gridDensity === "compact"
                    ? "mx-auto max-w-6xl grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                    : "grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7"
                )}
              >
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={setSelectedProject}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {filteredProjects.map((project) => (
                  <ProjectRow
                    key={project.id}
                    project={project}
                    onSelect={setSelectedProject}
                  />
                ))}
              </div>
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
