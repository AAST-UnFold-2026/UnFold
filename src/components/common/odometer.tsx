'use client'

import { useEffect, useState } from 'react'
import { animate, useMotionValue, useTransform, motion } from 'framer-motion'
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion'

interface OdometerProps {
  value: number
  duration?: number
}

export default function Odometer({ value, duration = 1.5 }: OdometerProps) {
  const prefersReducedMotion = useReducedMotion()
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => Math.round(latest))
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion) return
    const controls = animate(count, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
    })
    return controls.stop
  }, [count, value, duration, prefersReducedMotion])

  useEffect(() => {
    return rounded.on('change', (v) => setDisplayValue(v))
  }, [rounded])

  return (
    <motion.span className="tabular-nums">
      {prefersReducedMotion ? value : displayValue}
    </motion.span>
  )
}
