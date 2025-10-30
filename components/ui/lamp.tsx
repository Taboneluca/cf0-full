"use client"

import { motion, useReducedMotion } from "motion/react"

type LampProps = {
  className?: string
}

export function Lamp({ className }: LampProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className={className} aria-hidden>
      <div className="relative h-72 w-72">
        <motion.div
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.38),rgba(0,0,0,0.05)_70%,transparent)] blur-3xl dark:bg-[radial-gradient(circle,rgba(255,255,255,0.35),rgba(255,255,255,0.08)_70%,transparent)]"
          animate={shouldReduceMotion ? { scale: 1, opacity: 0.55 } : { scale: [0.92, 1.05, 0.98], opacity: [0.45, 0.65, 0.5] }}
          transition={{ duration: 12, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-8 rounded-[48px] bg-[radial-gradient(circle_at_top,rgba(0,0,0,0.35),rgba(0,0,0,0.1) 60%,transparent)] dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.35),rgba(255,255,255,0.08) 60%,transparent)] opacity-70"
          animate={shouldReduceMotion ? { rotate: 0 } : { rotate: [0, 4, -2, 0] }}
          transition={{ duration: 14, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  )
}

