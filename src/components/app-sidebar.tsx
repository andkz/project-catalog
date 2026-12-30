import {
  ArchiveIcon,
  CheckCircle2Icon,
  CircleDashedIcon,
  FolderKanbanIcon,
  FlaskConicalIcon,
  HashIcon,
  LayoutGridIcon,
  LayoutTemplateIcon,
  PaletteIcon,
  SearchIcon,
  UserCheckIcon,
  WrenchIcon,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import {
  CATEGORY_LABELS,
  QUICK_STACK_TAGS,
  STATUS_LABELS,
  type FilterState,
  type Project,
  type ProjectCategory,
  type ProjectStatus,
} from "@/types/project"

interface AppSidebarProps {
  projects: Project[]
  filters: FilterState
  onSelectCategory: (category: ProjectCategory | "all") => void
  onSelectStatus: (status: ProjectStatus | "all") => void
  onSelectTag: (tag: string | "all") => void
  onResetAll: () => void
  onOpenCommand: () => void
}

const CATEGORY_ICONS: Record<ProjectCategory, React.ComponentType> = {
  client: UserCheckIcon,
  experiment: FlaskConicalIcon,
  tool: WrenchIcon,
  template: LayoutTemplateIcon,
  "ui-study": PaletteIcon,
}

const STATUS_ICONS: Record<ProjectStatus, React.ComponentType> = {
  wip: CircleDashedIcon,
  done: CheckCircle2Icon,
  archived: ArchiveIcon,
}

export function AppSidebar({
  projects,
  filters,
  onSelectCategory,
  onSelectStatus,
  onSelectTag,
  onResetAll,
  onOpenCommand,
}: AppSidebarProps) {
  const categoryCounts = projects.reduce<Record<ProjectCategory, number>>(
    (acc, project) => {
      acc[project.category] = (acc[project.category] ?? 0) + 1
      return acc
    },
    {
      client: 0,
      experiment: 0,
      tool: 0,
      template: 0,
      "ui-study": 0,
    }
  )

  const statusCounts = projects.reduce<Record<ProjectStatus, number>>(
    (acc, project) => {
      acc[project.status] = (acc[project.status] ?? 0) + 1
      return acc
    },
    {
      wip: 0,
      done: 0,
      archived: 0,
    }
  )

  const tagCounts = projects.reduce<Record<string, number>>((acc, project) => {
    for (const tag of project.stack) {
      acc[tag] = (acc[tag] ?? 0) + 1
    }
    return acc
  }, {})

  const isAllActive =
    filters.category === "all" &&
    filters.status === "all" &&
    filters.tag === "all" &&
    filters.query.trim() === ""

  const isMac =
    typeof navigator !== "undefined" &&
    navigator.platform.toUpperCase().includes("MAC")

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              onClick={onResetAll}
              tooltip="Project Directory"
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <FolderKanbanIcon className="size-4" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="truncate font-semibold">Projects</span>
                <span className="truncate text-xs text-muted-foreground">
                  Visual Directory
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Overview</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={isAllActive}
                  onClick={onResetAll}
                  tooltip="All Projects"
                >
                  <LayoutGridIcon />
                  <span>All Projects</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>{projects.length}</SidebarMenuBadge>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Categories</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {(Object.keys(CATEGORY_LABELS) as ProjectCategory[]).map(
                (category) => {
                  const Icon = CATEGORY_ICONS[category]
                  const active = filters.category === category
                  return (
                    <SidebarMenuItem key={category}>
                      <SidebarMenuButton
                        isActive={active}
                        onClick={() =>
                          onSelectCategory(active ? "all" : category)
                        }
                        tooltip={CATEGORY_LABELS[category]}
                      >
                        <Icon />
                        <span>{CATEGORY_LABELS[category]}</span>
                      </SidebarMenuButton>
                      <SidebarMenuBadge>
                        {categoryCounts[category]}
                      </SidebarMenuBadge>
                    </SidebarMenuItem>
                  )
                }
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Status</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {(Object.keys(STATUS_LABELS) as ProjectStatus[]).map((status) => {
                const Icon = STATUS_ICONS[status]
                const active = filters.status === status
                return (
                  <SidebarMenuItem key={status}>
                    <SidebarMenuButton
                      isActive={active}
                      onClick={() => onSelectStatus(active ? "all" : status)}
                      tooltip={STATUS_LABELS[status]}
                    >
                      <Icon />
                      <span>{STATUS_LABELS[status]}</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge>{statusCounts[status]}</SidebarMenuBadge>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Stack</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {QUICK_STACK_TAGS.map((tag) => {
                const active = filters.tag === tag
                return (
                  <SidebarMenuItem key={tag}>
                    <SidebarMenuButton
                      isActive={active}
                      onClick={() => onSelectTag(active ? "all" : tag)}
                      tooltip={tag}
                    >
                      <HashIcon />
                      <span>{tag}</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge>{tagCounts[tag] ?? 0}</SidebarMenuBadge>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator />

      <SidebarFooter>
        <Button
          variant="outline"
          size="sm"
          onClick={onOpenCommand}
          className="w-full justify-between text-muted-foreground group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
        >
          <span className="flex items-center gap-2">
            <SearchIcon data-icon="inline-start" />
            <span className="group-data-[collapsible=icon]:hidden">
              Quick search
            </span>
          </span>
          <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground group-data-[collapsible=icon]:hidden">
            {isMac ? "⌘K" : "Ctrl+K"}
          </kbd>
        </Button>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
