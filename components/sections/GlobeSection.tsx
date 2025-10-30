"use client"

import dynamic from "next/dynamic"

import NetworkGlobe from "@/components/NetworkGlobe"
import type { GitHubArcDatum, GlobeConfig } from "@/components/ui/globe-gl"

const World = dynamic(() => import("@/components/ui/globe-gl").then((mod) => mod.World), {
  ssr: false,
  loading: () => (
    <div className="flex h-[360px] items-center justify-center rounded-[32px] border border-black/10 bg-white/60 text-sm text-black/50 backdrop-blur-md dark:border-white/10 dark:bg-black/30 dark:text-white/60">
      Connecting data sources…
    </div>
  ),
})

const ARCS: GitHubArcDatum[] = [
  {
    order: 1,
    startLat: 40.7128,
    startLng: -74.006,
    endLat: 37.7749,
    endLng: -122.4194,
    arcAlt: 0.35,
    color: "#6366f1",
  },
  {
    order: 2,
    startLat: 51.5072,
    startLng: -0.1276,
    endLat: 1.3521,
    endLng: 103.8198,
    arcAlt: 0.42,
    color: "#a855f7",
  },
  {
    order: 3,
    startLat: 35.6762,
    startLng: 139.6503,
    endLat: 55.7558,
    endLng: 37.6176,
    arcAlt: 0.32,
    color: "#22d3ee",
  },
  {
    order: 4,
    startLat: -33.8688,
    startLng: 151.2093,
    endLat: 25.2048,
    endLng: 55.2708,
    arcAlt: 0.3,
    color: "#f472b6",
  },
  {
    order: 5,
    startLat: 19.4326,
    startLng: -99.1332,
    endLat: 48.8566,
    endLng: 2.3522,
    arcAlt: 0.38,
    color: "#f59e0b",
  },
]

const GLOBE_CONFIG: GlobeConfig = {
  globeColor: "#050505",
  polygonColor: "rgba(255,255,255,0.08)",
  atmosphereColor: "#6366f1",
  pointLight: "#f5f5f4",
  directionalTopLight: "#e2e8f0",
  directionalLeftLight: "#94a3b8",
  autoRotateSpeed: 0.6,
  pointSize: 1.4,
  backgroundColor: "transparent",
}

const CALLOUTS = [
  { title: "Filings", description: "Parse the latest 10-Ks with lineage and citations." },
  { title: "Market data", description: "Blend live quotes, fundamentals, and alternative data." },
  { title: "News", description: "Monitor narratives with automatic disinformation filtering." },
  { title: "RAG memory", description: "Search across your team's trusted knowledge graph." },
  { title: "Templates", description: "Spin up reusable investment briefs and change logs." },
]

export function GlobeSection() {
  return (
    <section id="globe" className="mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:px-8 lg:grid-cols-[1.2fr,0.8fr]">
      <div className="order-2 space-y-10 lg:order-1">
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-black/50 dark:text-white/60">Global awareness</p>
          <h2 className="text-balance font-serif text-4xl font-light leading-tight text-black dark:text-white">
            See every signal that supports your investment thesis on one living canvas.
          </h2>
          <p className="text-pretty text-base text-black/65 dark:text-white/70">
            The cf0 globe streams filings, market data, alerts, and first-party knowledge into a single view. Arcs highlight active workflows, with pause-on-scroll for performance and reduced-motion fallbacks ready out of the box.
          </p>
        </div>
        <ul className="space-y-6">
          {CALLOUTS.map((callout) => (
            <li key={callout.title} className="rounded-2xl border border-black/10 bg-white/70 p-5 transition hover:border-black/20 dark:border-white/10 dark:bg-black/40">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-black/60 dark:text-white/60">{callout.title}</p>
              <p className="mt-2 text-sm text-black/65 dark:text-white/70">{callout.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="order-1 lg:order-2">
        <div className="relative rounded-[32px] border border-black/10 bg-white/60 p-6 shadow-[0_45px_120px_-60px_rgba(0,0,0,0.55)] backdrop-blur-xl dark:border-white/10 dark:bg-black/40">
          <div className="absolute inset-6 rounded-[28px] bg-gradient-to-br from-black/5 via-transparent to-transparent dark:from-white/10" aria-hidden />
          <div className="relative">
            <World data={ARCS} globeConfig={GLOBE_CONFIG} className="h-[360px] w-full" />
          </div>
          <noscript>
            <div className="mt-6">
              <NetworkGlobe />
            </div>
          </noscript>
        </div>
      </div>
    </section>
  )
}

