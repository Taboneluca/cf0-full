import type { ReactNode } from "react"

type MarqueeProps = {
  children?: ReactNode
}

export function Marquee({ children }: MarqueeProps = {}) {
  const defaultContent = [
    "Research  •  Clarity  •  Provenance",
    "Assets  •  Wealth  •  Insight",
    "Integrate  •  Optimize  •  Execute",
  ].map((item) => (
    <span key={item} className="whitespace-nowrap">
      {item}
    </span>
  ))

  const contentArray =
    children == null
      ? defaultContent
      : Array.isArray(children)
        ? children
        : [children]

  const repeated = Array.from({ length: 3 })
    .map((_, repetition) =>
      contentArray.map((child, index) => (
        <span key={`${repetition}-${index}`} className="whitespace-nowrap">
          {child}
        </span>
      )),
    )
    .flat()

  return (
    <div className="relative w-full select-none overflow-hidden">
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-white via-transparent to-white dark:from-black dark:to-black" />
      <div className="marquee-container flex">
        <div className="marquee-row flex gap-12" aria-hidden>
          {repeated}
        </div>
        <div className="marquee-row flex gap-12" aria-hidden>
          {repeated}
        </div>
      </div>
    </div>
  )
}


