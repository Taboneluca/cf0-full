"use client"

import { useState } from "react"
import Link from "next/link"

import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision"
import { RippleButton, RippleButtonRipples } from "@/components/animate-ui/components/buttons/ripple"

export function FinalCTA() {
  const [email, setEmail] = useState("")

  return (
    <section className="relative overflow-hidden">
      <BackgroundBeamsWithCollision className="absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-24 sm:px-8 lg:grid-cols-[1fr,0.9fr]">
        <div className="space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-black/50 dark:text-white/60">Ready when you are</p>
          <h2 className="text-balance font-serif text-4xl font-light leading-tight text-black dark:text-white">
            Bring clarity to every investment decision with cf0.
          </h2>
          <p className="text-pretty text-base text-black/65 dark:text-white/70">
            Join the waitlist for early access or request a tailored demo for your research team. We respond within one business day.
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-black/60 dark:text-white/65">
            <div className="rounded-full border border-black/10 bg-white/70 px-4 py-2 dark:border-white/20 dark:bg-black/40">Waitlist capped at 200 teams</div>
            <div className="rounded-full border border-black/10 bg-white/70 px-4 py-2 dark:border-white/20 dark:bg-black/40">SOC2 Type II in progress</div>
          </div>
        </div>

        <form
          className="grid gap-4 rounded-[28px] border border-black/10 bg-white/80 p-6 shadow-[0_45px_120px_-60px_rgba(0,0,0,0.55)] backdrop-blur-xl dark:border-white/10 dark:bg-black/40"
          onSubmit={(event) => {
            event.preventDefault()
            const mailto = `mailto:hello@cf0.ai?subject=Join%20the%20cf0%20waitlist&body=Hello%20cf0%20team,%0A%0APlease%20add%20${encodeURIComponent(email)}%20to%20the%20waitlist.`
            window.open(mailto, "_blank")
          }}
        >
          <div className="grid gap-2">
            <label className="text-xs font-medium uppercase tracking-[0.3em] text-black/50 dark:text-white/60">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="investor@firm.com"
              className="h-12 rounded-xl border border-black/10 bg-white/90 px-4 text-sm text-black placeholder:text-black/40 focus:border-black focus:outline-none dark:border-white/20 dark:bg-black/50 dark:text-white"
            />
          </div>
          <RippleButton type="submit" className="h-12 rounded-xl text-sm font-semibold">
            Join waitlist
            <RippleButtonRipples />
          </RippleButton>
          <Link
            href="mailto:hello@cf0.ai?subject=Request%20a%20cf0%20demo"
            className="text-sm font-semibold text-black underline-offset-4 hover:underline dark:text-white"
          >
            Prefer a personal walkthrough? Request a demo ↗
          </Link>
        </form>
      </div>
    </section>
  )
}

