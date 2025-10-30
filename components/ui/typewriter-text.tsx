"use client"

import { useEffect, useMemo, useState } from "react"
import { useReducedMotion } from "motion/react"

type TypewriterTextProps = {
  words: string[]
  typingSpeedMs?: number
  deleteSpeedMs?: number
  pauseMs?: number
  className?: string
  caretClassName?: string
}

export function TypewriterText({
  words,
  typingSpeedMs = 60,
  deleteSpeedMs = 40,
  pauseMs = 900,
  className,
  caretClassName,
}: TypewriterTextProps) {
  const shouldReduceMotion = useReducedMotion()
  const safeWords = useMemo(() => (words?.length ? words : [""]), [words])
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayed(safeWords[0] ?? "")
      return
    }

    const current = safeWords[index % safeWords.length] ?? ""
    const atWordEnd = displayed === current
    const atStart = displayed.length === 0

    let delay = typingSpeedMs
    let next: () => void

    if (!deleting && !atWordEnd) {
      next = () => setDisplayed(current.slice(0, displayed.length + 1))
      delay = typingSpeedMs
    } else if (!deleting && atWordEnd) {
      next = () => setDeleting(true)
      delay = pauseMs
    } else if (deleting && !atStart) {
      next = () => setDisplayed(current.slice(0, displayed.length - 1))
      delay = deleteSpeedMs
    } else {
      next = () => {
        setDeleting(false)
        setIndex((i) => (i + 1) % safeWords.length)
      }
      delay = typingSpeedMs
    }

    const id = window.setTimeout(next, delay)
    return () => window.clearTimeout(id)
  }, [displayed, deleting, index, safeWords, typingSpeedMs, deleteSpeedMs, pauseMs, shouldReduceMotion])

  if (shouldReduceMotion) {
    return <span className={className}>{safeWords[0] ?? ""}</span>
  }

  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "baseline" }}>
      <span>{displayed}</span>
      <span
        aria-hidden
        className={caretClassName ?? "ml-1 inline-block h-[1em] w-[1px] bg-current animate-pulse"}
      />
    </span>
  )
}


