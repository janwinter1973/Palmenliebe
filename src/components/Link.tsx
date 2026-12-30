import NextLink from 'next/link'
import React from 'react'

import type { Page } from '@/payload-types'

export type LinkData = {
  label: string
  type?: ('internal' | 'custom') | null
  reference?: (number | string | Page) | null
  url?: string | null
  newTab?: boolean | null
  /** Direkter Pfad, genutzt für Fallback-Navigation ohne CMS-Inhalte. */
  href?: string | null
}

export function resolveHref(link: LinkData): string | null {
  if (link.href) return link.href
  if (link.type === 'custom') return link.url ?? null

  if (link.reference && typeof link.reference === 'object' && link.reference.slug) {
    return `/${link.reference.slug}`
  }

  return null
}

export function CmsLink({
  className,
  link,
  onClick,
}: {
  className?: string
  link: LinkData
  onClick?: () => void
}) {
  const href = resolveHref(link)

  if (!href) return null

  return (
    <NextLink
      className={className}
      href={href}
      onClick={onClick}
      {...(link.newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
    >
      {link.label}
    </NextLink>
  )
}
