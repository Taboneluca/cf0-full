import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type BentoGridProps = {
  className?: string
  children: ReactNode
}

export function BentoGrid({ className, children }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid gap-4 sm:gap-6 md:gap-8",
        "sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {children}
    </div>
  )
}

type BentoGridItemProps = {
  className?: string
  children: ReactNode
}

export function BentoGridItem({ className, children }: BentoGridItemProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[20px] border border-black/10",
        "bg-white/70 px-6 py-8 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.4)]",
        "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:-translate-y-2 hover:shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)]",
        "dark:border-white/10 dark:bg-black/40 backdrop-blur-xl",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,0,0,0.08),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_65%)]" />
      <div className="relative z-10 flex h-full flex-col gap-4">{children}</div>
    </div>
  )
}

