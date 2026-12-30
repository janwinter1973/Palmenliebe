import NextLink from 'next/link'
import React from 'react'

export type LinkData = {
  label: string
  type?: ('internal' | 'custom') | null
  path?: string | null
  url?: string | null
  newTab?: boolean | null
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
  const href = link.type === 'custom' ? link.url : link.path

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
