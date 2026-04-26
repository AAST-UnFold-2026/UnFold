"use client"

import { Loader2 } from '@/lib/icons'
import { cn } from '@/lib/utils'

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg' | number
  className?: string
}

const sizeMap = { sm: 16, md: 24, lg: 32 } as const

export function Spinner({ size = 'sm', className }: SpinnerProps) {
  const px = typeof size === 'number' ? size : sizeMap[size]
  return (
    <Loader2
      width={px}
      height={px}
      className={cn('animate-spin', className)}
      aria-hidden="true"
    />
  )
}
