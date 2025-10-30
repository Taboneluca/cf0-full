"use client"

import { useMemo } from "react"
import { motion, useReducedMotion } from "motion/react"

type Beam = {
  id: number
  delay: number
  duration: number
  x: string
  rotate: number
}

type BackgroundBeamsWithCollisionProps = {
  className?: string
}

const BASE_BEAMS: Beam[] = [
  { id: 1, delay: 0, duration: 12, x: "5%", rotate: -8 },
  { id: 2, delay: 2.3, duration: 16, x: "50%", rotate: 5 },
  { id: 3, delay: 4.6, duration: 18, x: "80%", rotate: -3 },
]

export function BackgroundBeamsWithCollision({ className }: BackgroundBeamsWithCollisionProps) {
  const shouldReduceMotion = useReducedMotion()

  const beams = useMemo(() => BASE_BEAMS, [])

  return (
    <div className={className} aria-hidden>
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[48px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,0,0,0.08),transparent_70%)] dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.1),transparent_70%)]" />
        {beams.map((beam) => (
          <motion.span
            key={beam.id}
            className="absolute h-[180%] w-[160px] -translate-x-1/2 bg-gradient-to-b from-black/15 via-black/5 to-transparent dark:from-white/15 dark:via-white/8"
            style={{ left: beam.x, rotate: `${beam.rotate}deg` }}
            initial={{ y: "-120%", opacity: 0.0 }}
            animate={
              shouldReduceMotion
                ? { opacity: 0.15 }
                : {
                    y: ["-120%", "110%"],
                    opacity: [0, 0.25, 0],
                  }
            }
            transition={{
              delay: beam.delay,
              duration: shouldReduceMotion ? 0 : beam.duration,
              repeat: shouldReduceMotion ? 0 : Infinity,
              repeatDelay: 1.5,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        ))}
        {/* Collision glow */}
        <motion.div
          className="absolute -inset-12 rounded-[60px] border border-black/5 dark:border-white/10"
          initial={{ opacity: 0.2 }}
          animate={shouldReduceMotion ? { opacity: 0.2 } : { opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 10, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.12),transparent_70%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(255,255,255,0.12),transparent_70%)]"
          initial={{ scale: 0.9, opacity: 0.4 }}
          animate={shouldReduceMotion ? { scale: 0.9, opacity: 0.4 } : { scale: [0.9, 1.05, 0.9], opacity: [0.4, 0.55, 0.4] }}
          transition={{ duration: 14, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  )
}

