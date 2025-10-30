export function VideoDemo() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr,0.8fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-black/50 dark:text-white/60">Product walkthrough</p>
          <h2 className="text-balance font-serif text-4xl font-light leading-tight text-black dark:text-white">
            Watch cf0 build an investor workspace from a single prompt.
          </h2>
          <p className="text-pretty text-base text-black/65 dark:text-white/70">
            This short clip highlights how teams spin up filings, contextual chat, and distribution-ready documents with lineage in one place.
          </p>
          <ul className="space-y-2 text-sm text-black/65 dark:text-white/70">
            <li>• Auto-summaries with citations</li>
            <li>• Drag-and-drop analytics panels</li>
            <li>• Governance-friendly export history</li>
          </ul>
        </div>

        <div className="rounded-[32px] border border-black/10 bg-white/80 p-4 shadow-[0_45px_120px_-60px_rgba(0,0,0,0.55)] backdrop-blur-xl dark:border-white/10 dark:bg-black/40">
          <video
            className="aspect-video w-full rounded-[24px] border border-black/10 bg-black object-cover dark:border-white/10"
            controls
            poster="/logo.jpg"
            preload="metadata"
          >
            <source src="/videos/demo-placeholder.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  )
}

