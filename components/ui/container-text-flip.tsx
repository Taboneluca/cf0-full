"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

type ContainerTextFlipProps = {
  words: string[]
  interval?: number
  className?: string
}

export function ContainerTextFlip({ words, interval = 3000, className }: ContainerTextFlipProps) {
  const shouldReduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (words.length <= 1 || shouldReduceMotion) return

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, interval)

    return () => clearInterval(timer)
  }, [interval, shouldReduceMotion, words.length])

  const content = words[index] ?? words[0] ?? ""

  if (shouldReduceMotion) {
    return (
      <span className={className}>{content}</span>
    )
  }

  return (
    <span className={className} aria-live="polite" style={{ display: "inline-grid", overflow: "hidden" }}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={content}
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-70%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="inline-block will-change-transform"
        >
          {content}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

