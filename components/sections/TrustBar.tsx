"use client"

import { Marquee } from "@/components/Marquee"

const ITEMS = [
  "Teams orchestrate Gemini, Claude, OpenAI in one place",
  "SOC2 pipeline in flight",
  "API-first workspace",
  "Investor research, automated",
]

export function TrustBar() {
  return (
    <section className="mx-auto max-w-6xl px-6 sm:px-8">
      <div className="overflow-hidden rounded-2xl border border-black/5 bg-black/[0.02] py-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
        <Marquee>
          {ITEMS.map((item) => (
            <span key={item} className="text-xs font-medium uppercase tracking-[0.4em] text-black/40 dark:text-white/50">
              {item}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}

