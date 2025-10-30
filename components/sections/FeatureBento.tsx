"use client"

import { CardSpotlight } from "@/components/ui/card-spotlight"
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect"
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid"
import { NumberTicker } from "@/components/ui/number-ticker"
import { WorldMap } from "@/components/ui/world-map"
import { AreaChart } from "@/components/ui/area-chart"
import { Meter } from "@/components/ui/meter"

export function FeatureBento() {
  return (
    <section id="capabilities" className="mx-auto max-w-6xl px-6 py-24 sm:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-black/50 dark:text-white/60">Product fly-through</p>
        <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-tight text-black dark:text-white">
          Visual cards show how cf0 adapts to your research flow in seconds.
        </h2>
      </div>

      <BentoGrid className="mt-12">
        <CardSpotlight className="col-span-full min-h-[220px] bg-gradient-to-br from-white via-white to-white/70 dark:from-black/40 dark:via-black/30 dark:to-black/40">
          <div className="grid gap-4">
            <h3 className="text-lg font-semibold text-black dark:text-white">Fast mode Q&amp;A</h3>
            <p className="text-sm text-black/65 dark:text-white/70">
              Ask for any fact and see citations inline. cf0 retrieves filings, transcripts, and intraday updates instantly.
            </p>
            <div className="flex flex-wrap gap-2 text-xs text-black/60 dark:text-white/60">
              {"Speed".split(" ").map((word, index) => (
                <span key={`${word}-${index}`} className="rounded-full border border-black/10 bg-black/5 px-3 py-1 dark:border-white/20 dark:bg-white/10">
                  {word}
                </span>
              ))}
            </div>
          </div>
        </CardSpotlight>

        <CanvasRevealEffect className="min-h-[220px] bg-gradient-to-br from-white via-white to-white/70 p-6 dark:from-black/40 dark:via-black/30 dark:to-black/40">
          <div className="grid gap-3 sm:grid-cols-[1.2fr,0.8fr] sm:items-start">
            <h3 className="text-lg font-semibold text-black dark:text-white">Build mode editor</h3>
            <p className="text-sm text-black/65 dark:text-white/70">Orchestrate Gemini, Claude, and internal functions. Drag steps to re-route outputs, all versioned automatically.</p>
            <div className="sm:col-span-2 rounded-2xl border border-black/10 bg-black/90 p-4 text-white dark:border-white/10">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">Change proposals</p>
              <p className="mt-3 text-sm leading-relaxed">
                Agent suggests: “Update the data pipeline to replay filings when sentiment drops 20% below baseline.”
              </p>
            </div>
          </div>
        </CanvasRevealEffect>

        <BentoGridItem className="bg-gradient-to-br from-white via-white to-white/70 dark:from-black/40 dark:via-black/30 dark:to-black/40">
          <div className="grid gap-4">
            <h3 className="text-lg font-semibold text-black dark:text-white">RAG memory</h3>
            <p className="text-sm text-black/65 dark:text-white/70">Search across firm knowledge mapped onto a living world view.</p>
            <WorldMap className="w-full" />
          </div>
        </BentoGridItem>

        <BentoGridItem className="bg-gradient-to-br from-white via-white to-white/70 dark:from-black/40 dark:via-black/30 dark:to-black/40">
          <div className="grid gap-4">
            <h3 className="text-lg font-semibold text-black dark:text-white">Charts on-demand</h3>
            <p className="text-sm text-black/65 dark:text-white/70">
              Generate shareable charts with a single command. cf0 keeps provenance intact.
            </p>
            <AreaChart data={[1, 3, 4, 5, 6.5, 7.2, 8.4, 9, 10, 12, 11, 13]} className="w-full" stroke="rgba(17,24,39,1)" fill="rgba(17,24,39,0.18)" />
          </div>
        </BentoGridItem>

        <BentoGridItem className="bg-gradient-to-br from-white via-white to-white/70 dark:from-black/40 dark:via-black/30 dark:to-black/40">
          <div className="grid gap-4">
            <h3 className="text-lg font-semibold text-black dark:text-white">Version history</h3>
            <p className="text-sm text-black/65 dark:text-white/70">Roll back any change, complete with agent reasoning.</p>
            <Meter value={86} label="Confidence" />
          </div>
        </BentoGridItem>

        <BentoGridItem className="bg-gradient-to-br from-white via-white to-white/70 dark:from-black/40 dark:via-black/30 dark:to-black/40">
          <div className="grid gap-4">
            <h3 className="text-lg font-semibold text-black dark:text-white">Templates</h3>
            <p className="text-sm text-black/65 dark:text-white/70">Spin up memo templates, multi-step investigations, and alerts.</p>
            <div className="rounded-2xl border border-dashed border-black/20 p-4 text-sm text-black/60 dark:border-white/30 dark:text-white/70">
              <NumberTicker value={36} className="text-3xl font-semibold text-black dark:text-white" />
              <p className="mt-2">Reusable templates ready to ship across the org.</p>
            </div>
          </div>
        </BentoGridItem>
      </BentoGrid>
    </section>
  )
}

