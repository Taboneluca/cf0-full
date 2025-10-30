"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"

import HeroLines from "@/components/HeroLines"
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision"
import { TypewriterText } from "@/components/ui/typewriter-text"
import { Lamp } from "@/components/ui/lamp"
import { LiquidButton } from "@/components/animate-ui/components/buttons/liquid"

const ACTION_PROMPTS = [
  "Summarise the latest 10-K",
  "Compare consensus vs guidance",
  "Pull sentiment from earnings call",
  "Draft memo for investment committee",
]

export function Hero() {
  const [email, setEmail] = useState("")
  const [query, setQuery] = useState(ACTION_PROMPTS[0] ?? "")
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <BackgroundBeamsWithCollision className="absolute inset-0" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-32 pt-24 sm:px-8">
        <div className="absolute inset-x-0 top-10 flex justify-between opacity-40">
          <Lamp className="hidden md:block" />
          {!shouldReduceMotion && <Lamp className="hidden md:block" />}
        </div>

        <header className="relative z-10 flex flex-col items-center gap-6 text-center">
          <motion.span
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-4 py-2 text-xs font-medium tracking-[0.3em] text-black/60 backdrop-blur-md dark:border-white/10 dark:bg-black/40 dark:text-white/70"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
            LIVE BUILD
          </motion.span>

          <div className="relative w-full max-w-3xl">
            <HeroLines />
            <h1 className="relative text-balance font-serif text-[clamp(2.4rem,6vw,4.2rem)] font-light leading-tight text-black dark:text-white">
              AI-native research that gives investors agency through
              <span className="inline-block pl-2 align-baseline text-transparent">
                <TypewriterText
                  words={["clarity", "context", "conviction"]}
                  typingSpeedMs={60}
                  deleteSpeedMs={40}
                  pauseMs={900}
                  className="bg-gradient-to-r from-black via-black/80 to-black/50 bg-clip-text text-transparent dark:from-white dark:via-white/90 dark:to-white/70"
                  caretClassName="ml-2 inline-block h-[1.1em] w-[1px] bg-black dark:bg-white animate-pulse"
                />
              </span>
            </h1>
          </div>

          <p className="max-w-2xl text-pretty text-base text-black/65 dark:text-white/70 sm:text-lg">
            Build the exact research view you need in the moment. cf0 unifies filings, market data, and firm knowledge so teams can move from thesis to conviction in minutes.
          </p>
        </header>

        <div className="relative z-10 flex w-full flex-col items-center gap-6">
          <form
            className="grid w-full max-w-xl grid-cols-1 gap-3 rounded-2xl border border-black/10 bg-white/80 p-4 shadow-[0_35px_60px_-35px_rgba(0,0,0,0.4)] backdrop-blur-xl dark:border-white/10 dark:bg-black/40"
            onSubmit={(event) => {
              event.preventDefault()
              const mailto = `mailto:hello@cf0.ai?subject=Join%20the%20cf0%20waitlist&body=Hello%20cf0%20team,%0A%0APlease%20add%20${encodeURIComponent(email)}%20to%20the%20waitlist.`
              window.open(mailto, "_blank")
            }}
          >
            <label className="grid gap-2 text-left">
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-black/50 dark:text-white/60">
                Join the waitlist
              </span>
              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  placeholder="you@firm.com"
                  className="h-12 rounded-xl border border-black/10 bg-white/90 px-4 text-sm text-black placeholder:text-black/40 focus:border-black focus:outline-none dark:border-white/20 dark:bg-black/50 dark:text-white"
                />
                <LiquidButton type="submit" className="h-12 rounded-xl px-6 text-sm font-semibold">
                  Join waitlist
                </LiquidButton>
              </div>
            </label>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-black/50 dark:text-white/60">
              <span>We reply within 24 hours.</span>
              <Link href="mailto:hello@cf0.ai?subject=Request%20a%20demo" className="font-medium underline-offset-4 hover:underline">
                Request a demo ↗
              </Link>
            </div>
          </form>

          <ActionSearch query={query} setQuery={setQuery} />
        </div>
      </div>
    </section>
  )
}

type ActionSearchProps = {
  query: string
  setQuery: (value: string) => void
}

function ActionSearch({ query, setQuery }: ActionSearchProps) {
  return (
    <div className="w-full max-w-3xl rounded-2xl border border-black/10 bg-white/60 p-4 text-left backdrop-blur-xl dark:border-white/10 dark:bg-black/40">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-full border border-black/10 bg-black/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white dark:border-white/20 dark:bg-white/80 dark:text-black">
            Action Search
          </div>
          <p className="text-xs text-black/50 dark:text-white/60">Describe what you need — we assemble the workspace.</p>
        </div>
        <div className="flex flex-col gap-3">
          <div className="relative flex items-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm shadow-sm dark:border-white/10 dark:bg-black/50">
            <span className="text-black/40 dark:text-white/50">&gt;</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ask cf0 to get to work"
              className="w-full bg-transparent text-black outline-none placeholder:text-black/40 dark:text-white"
              aria-label="Action search prompt"
            />
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-black/50 dark:text-white/50">
            {ACTION_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="rounded-full border border-black/10 bg-black/5 px-3 py-1 transition hover:border-black/30 hover:bg-black/10 dark:border-white/10 dark:bg-white/10 dark:text-white/70 dark:hover:bg-white/20"
                onClick={() => setQuery(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

