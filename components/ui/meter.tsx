import { cn } from "@/lib/utils"

type MeterProps = {
  value: number
  max?: number
  className?: string
  label?: string
}

export function Meter({ value, max = 100, className, label }: MeterProps) {
  const safeMax = max <= 0 ? 100 : max
  const percent = Math.max(0, Math.min(100, (value / safeMax) * 100))

  return (
    <div className={cn("space-y-2", className)}>
      {label ? <div className="text-xs uppercase tracking-[0.2em] text-black/50 dark:text-white/60">{label}</div> : null}
      <div className="relative h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
        <div
          className="absolute inset-y-0 rounded-full bg-gradient-to-r from-black/60 via-black/80 to-black/40 transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] dark:from-white/70 dark:via-white/90 dark:to-white/60"
          style={{ width: `${percent}%` }}
          aria-hidden
        />
      </div>
      <span className="block text-xs font-medium text-black/70 dark:text-white/70" aria-hidden>
        {Math.round(percent)}%
      </span>
    </div>
  )
}

