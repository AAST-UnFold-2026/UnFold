"use client"

import Link from 'next/link'
import { ChevronRight } from '@/lib/icons'

interface BreadcrumbProps {
  items: Array<{
    label: string
    href?: string
  }>
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="w-full flex flex-row flex-wrap items-center gap-2.5 py-4">
      {items.map((item, index) => (
        <div key={index} className="flex flex-row items-center gap-2.5">
          {item.href ? (
            <Link
              href={item.href}
              className="text-sm font-medium leading-7 text-muted-foreground hover:text-foreground transition-colors duration-fast"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-sm font-semibold leading-7 text-foreground" aria-current="page">
              {item.label}
            </span>
          )}

          {index < items.length - 1 && (
            <ChevronRight size={14} className="text-muted-foreground shrink-0" aria-hidden="true" />
          )}
        </div>
      ))}
    </nav>
  )
}
