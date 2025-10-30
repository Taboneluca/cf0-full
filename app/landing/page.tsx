import type { Metadata } from "next"
import Image from "next/image"

import { Hero } from "@/components/sections/Hero"
import { LiquidButton } from "@/components/animate-ui/components/buttons/liquid"
import { TrustBar } from "@/components/sections/TrustBar"
import { GlobeSection } from "@/components/sections/GlobeSection"
import { GeminiPipeline } from "@/components/sections/GeminiPipeline"
import { FeatureBento } from "@/components/sections/FeatureBento"
import { VideoDemo } from "@/components/sections/VideoDemo"
import { FinalCTA } from "@/components/sections/FinalCTA"

export const metadata: Metadata = {
  title: "cf0 Landing — AI-native research for investors",
  description: "Interactive landing page showcasing cf0's AI-native research workspace with globe visualisations, multi-agent pipelines, and investor-ready workflows.",
  openGraph: {
    title: "cf0 — AI-native research for investors",
    description: "Experience the cf0 landing page with live globe visualisations and orchestrated Gemini pipelines.",
    url: "https://cf0.ai/landing",
    siteName: "cf0",
    images: [
      {
        url: "/logo.jpg",
        width: 1200,
        height: 630,
        alt: "cf0 landing preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "cf0 — AI-native research for investors",
    description: "cf0 unifies filings, market data, and multi-agent workflows to help investors move from thesis to conviction.",
    images: ["/logo.jpg"],
  },
}

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col gap-16 bg-white text-black dark:bg-[#050505] dark:text-white">
      <SiteHeader />
      <Hero />
      <TrustBar />
      <GlobeSection />
      <GeminiPipeline />
      <FeatureBento />
      <VideoDemo />
      <FinalCTA />
      <SiteFooter />
    </main>
  )
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-black/60">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
        <div className="flex items-center gap-3">
          <Image
            src="/black-logo-with-text.svg"
            alt="cf0 logo"
            width={140}
            height={40}
            priority
            className="h-8 w-auto"
          />
        </div>
        <nav className="flex items-center gap-6 text-xs font-semibold uppercase tracking-[0.3em] text-black/50 dark:text-white/60">
          <a href="#capabilities" className="hover:text-black dark:hover:text-white">
            Capabilities
          </a>
          <a href="#globe" className="hover:text-black dark:hover:text-white">
            Globe
          </a>
          <a href="#pipeline" className="hover:text-black dark:hover:text-white">
            Pipeline
          </a>
          <LiquidButton asChild className="rounded-full px-4 py-2">
            <a href="#contact">Join waitlist</a>
          </LiquidButton>
        </nav>
      </div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="border-t border-black/5 bg-white/80 py-10 dark:border-white/10 dark:bg-black/40" id="contact">
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-6 px-6 text-sm text-black/60 dark:text-white/60 sm:flex-row sm:items-center sm:px-8">
        <span>© {new Date().getFullYear()} cf0.ai</span>
        <div className="flex flex-wrap items-center gap-4">
          <a href="mailto:hello@cf0.ai" className="hover:text-black dark:hover:text-white">
            hello@cf0.ai
          </a>
          <a href="/privacy" className="hover:text-black dark:hover:text-white">
            Privacy
          </a>
        </div>
      </div>
    </footer>
  )
}

