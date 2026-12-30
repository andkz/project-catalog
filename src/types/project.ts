export type ProjectCategory =
  | "client"
  | "experiment"
  | "tool"
  | "template"
  | "ui-study"

export type ProjectStatus = "wip" | "done" | "archived"

export type ProjectSort = "updated" | "newest" | "name" | "category"

export interface Project {
  id: string
  title: string
  summary: string
  description: string
  category: ProjectCategory
  status: ProjectStatus
  stack: string[]
  thumbnail?: string
  liveUrl?: string
  repoUrl?: string
  designUrl?: string
  notes: string[]
  createdAt: string
  updatedAt: string
}

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  client: "Client",
  experiment: "Experiment",
  tool: "Tool",
  template: "Template",
  "ui-study": "UI Study",
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  wip: "In Progress",
  done: "Done",
  archived: "Archived",
}

export const QUICK_STACK_TAGS = [
  "react",
  "tailwind",
  "astro",
  "threejs",
  "vanilla-js",
  "sanity-cms",
] as const

export interface FilterState {
  category: ProjectCategory | "all"
  status: ProjectStatus | "all"
  tag: string | "all"
  query: string
  sort: ProjectSort
}
