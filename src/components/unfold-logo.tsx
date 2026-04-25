'use client'

interface UnfoldLogoProps {
  size?: number
  className?: string
  // className is for color overrides only (e.g. text-white, text-foreground, text-marketing-text)
  // font, weight, size, and spacing are controlled by this component — do not pass those via className
  text?: string
}

export function UnfoldLogo({ size = 16, className, text = 'UNFOLD' }: UnfoldLogoProps) {
  return (
    <span
      className={className}
      style={{
        fontFamily: 'var(--font-wordmark), sans-serif',
        fontSize: `${size}px`,
        fontWeight: 900,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        lineHeight: 1,
      }}
    >
      {text}
    </span>
  )
}
