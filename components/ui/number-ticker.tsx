"use client"

import { useEffect, useState } from "react"
import { animate, useReducedMotion } from "motion/react"

type NumberTickerProps = {
  value: number
  decimals?: number
  duration?: number
  prefix?: string
  suffix?: string
  className?: string
}

export function NumberTicker({
  value,
  decimals = 0,
  duration = 1.4,
  prefix = "",
  suffix = "",
  className,
}: NumberTickerProps) {
  const shouldReduceMotion = useReducedMotion()
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(value)
      return
    }

    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplayValue(latest),
    })

    return () => controls.stop()
  }, [duration, shouldReduceMotion, value])

  return (
    <span className={className}>
      {prefix}
      {displayValue.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  )
}

