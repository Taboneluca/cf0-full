"use client"

import { useCallback, useRef, useState } from "react"

import { cn } from "@/lib/utils"

type CardSpotlightProps = {
  children: React.ReactNode
  className?: string
}

export function CardSpotlight({ children, className }: CardSpotlightProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })

  const handlePointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const bounds = containerRef.current?.getBoundingClientRect()
    if (!bounds) return

    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100
    setMousePosition({ x, y })
  }, [])

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-[24px] border border-black/10",
        "bg-white/80 backdrop-blur-xl transition-all duration-500",
        "hover:border-black/20 hover:shadow-[0_35px_70px_-40px_rgba(0,0,0,0.45)]",
        "dark:border-white/10 dark:bg-white/5 dark:shadow-[0_25px_60px_-40px_rgba(0,0,0,0.8)]",
        className,
      )}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setMousePosition({ x: 50, y: 50 })}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(400px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(0,0,0,0.25), transparent 65%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}

