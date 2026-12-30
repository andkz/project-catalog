import { useState } from "react"
import { LayersIcon } from "lucide-react"

import { cn } from "@/lib/utils"

interface ProjectThumbnailProps {
  src?: string
  title: string
  className?: string
  eager?: boolean
  compact?: boolean
}

export function ProjectThumbnail({
  src,
  title,
  className,
  eager = false,
  compact = false,
}: ProjectThumbnailProps) {
  const [hasError, setHasError] = useState(false)
  const resolvedSrc = src
    ? src.startsWith("/")
      ? `${import.meta.env.BASE_URL}${src.slice(1)}`
      : src
    : undefined
  const showImage = Boolean(resolvedSrc) && !hasError

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-t-lg border-b bg-muted/60",
        className
      )}
    >
      {showImage ? (
        <img
          src={resolvedSrc}
          alt={`${title} preview`}
          loading={eager ? "eager" : "lazy"}
          onError={() => setHasError(true)}
          className="size-full object-cover transition-transform duration-300 ease-out group-hover/project-card:scale-[1.03]"
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-2 bg-muted/80 px-2 text-center text-muted-foreground">
          <div
            className={cn(
              "flex items-center justify-center rounded-md border bg-background/80 shadow-xs",
              compact ? "size-7" : "size-9"
            )}
          >
            <LayersIcon className={compact ? "size-3.5" : "size-4"} />
          </div>
          {!compact ? (
            <span className="max-w-full truncate text-xs font-medium text-foreground/80">
              {title}
            </span>
          ) : null}
        </div>
      )}
    </div>
  )
}
