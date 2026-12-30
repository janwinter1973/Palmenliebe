import Image from 'next/image'
import NextLink from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import { CmsLink } from './Link'

export async function Header() {
  const payload = await getPayload({ config: await config })
  const header = await payload.findGlobal({ slug: 'header', locale: 'de' })

  const logo = typeof header.logo === 'object' ? header.logo : null
  const cta = header.cta?.[0]?.link

  return (
    <header className="border-palm-100 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-6 px-6 py-4">
        <NextLink className="flex items-center gap-3 font-semibold" href="/">
          {logo?.url ? (
            <Image
              alt={logo.alt ?? ''}
              height={40}
              src={logo.url}
              width={logo.width ?? 40}
            />
          ) : null}
          <span>{header.siteTitle}</span>
        </NextLink>

        <nav className="flex flex-wrap items-center gap-6">
          {header.navItems?.map((item, index) => (
            <CmsLink
              className="hover:text-palm-600 text-sm font-medium transition"
              key={index}
              link={item.link}
            />
          ))}
          {cta ? (
            <CmsLink
              className="bg-palm-600 hover:bg-palm-700 rounded-full px-5 py-2 text-sm font-medium text-white transition"
              link={cta}
            />
          ) : null}
        </nav>
      </div>
    </header>
  )
}
