"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"

import { GoogleGeminiEffect } from "@/components/ui/google-gemini-effect"
import { NumberTicker } from "@/components/ui/number-ticker"

const STATS = [
  { label: "docs analysed/hr", value: 420 },
  { label: "latency (ms)", value: 180 },
  { label: "alerts scored/day", value: 980 },
]

const STEPS = [
  "Ingest filings, transcripts, and market data",
  "Normalize entities and stitch relationships",
  "Query across Gemini, Claude, and OpenAI agents",
  "Route insights to dashboards, tickets, and notes",
]

export function GeminiPipeline() {
  const shouldReduceMotion = useReducedMotion()
  const effectRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({ target: effectRef, offset: ["start 80%", "end 10%"] })
  // Call motion hooks at the top level to satisfy React's hook rules
  const l0 = useTransform(scrollYProgress, [0.0, 0.35], [0, 1])
  const l1 = useTransform(scrollYProgress, [0.1, 0.45], [0, 1])
  const l2 = useTransform(scrollYProgress, [0.2, 0.55], [0, 1])
  const l3 = useTransform(scrollYProgress, [0.3, 0.65], [0, 1])
  const l4 = useTransform(scrollYProgress, [0.4, 0.75], [0, 1])
  const pathLengths = [l0, l1, l2, l3, l4]

  return (
    <section id="pipeline" className="mx-auto max-w-6xl gap-16 px-6 py-24 sm:px-8 lg:grid lg:grid-cols-[0.9fr,1.1fr]">
      <div className="space-y-8">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-black/50 dark:text-white/60">Multi-agent orchestration</p>
        <h2 className="sr-only">
          Google Gemini effect visuals make multi-agent workflows understandable at a glance.
        </h2>
        <p className="text-pretty text-base text-black/65 dark:text-white/70">
          Launch orchestrated pipelines that coordinate Gemini, Claude, and internal tools. Tickers highlight throughput so stakeholders see capacity in real time.
        </p>

        <div className="grid gap-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex items-baseline justify-between rounded-2xl border border-black/10 bg-white/70 px-5 py-4 dark:border-white/10 dark:bg-black/40">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-black/50 dark:text-white/60">{stat.label}</span>
              <NumberTicker value={stat.value} className="text-3xl font-semibold text-black dark:text-white" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-10 lg:mt-0">
        <div ref={effectRef} className="relative flex items-center justify-center">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid place-items-center rounded-[36px] border border-black/10 bg-white/70 p-10 shadow-[0_45px_120px_-60px_rgba(0,0,0,0.55)] backdrop-blur-xl dark:border-white/10 dark:bg-black/40"
          >
            <GoogleGeminiEffect
              className="w-full"
              pathLengths={pathLengths}
              title="Google Gemini effect visuals make multi-agent workflows understandable at a glance."
              description="Scroll to see orchestration flows come to life."
            />
            <div className="pointer-events-none absolute inset-0 rounded-[36px] border border-white/40 opacity-60" aria-hidden />
          </motion.div>
        </div>

        <ol className="space-y-4">
          {STEPS.map((step, index) => (
            <li key={step} className="flex gap-4 rounded-2xl border border-black/10 bg-white/70 p-5 dark:border-white/10 dark:bg-black/40">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/90 text-sm font-semibold text-white dark:bg-white dark:text-black">
                {index + 1}
              </span>
              <p className="text-sm text-black/70 dark:text-white/70">{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

