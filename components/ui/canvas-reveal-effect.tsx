"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

type CanvasRevealEffectProps = {
  children: React.ReactNode
  className?: string
}

export function CanvasRevealEffect({ children, className }: CanvasRevealEffectProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref, { once: true, margin: "-20% 0px" })
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-black/10 bg-gradient-to-br from-white via-white to-white/50 dark:from-white/10 dark:via-white/5 dark:to-white/10",
        className,
      )}
      initial={shouldReduceMotion ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
      animate={shouldReduceMotion ? false : inView ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,0,0,0.08),transparent_70%)] dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.1),transparent_70%)]" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}

