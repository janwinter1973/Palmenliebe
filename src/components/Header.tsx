import Image from 'next/image'
import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import { HeaderNav } from './HeaderNav'
import type { LinkData } from './Link'

const fallbackNavItems: LinkData[] = [
  { label: 'Palmen', path: '/palmen', type: 'internal' },
  { label: 'Exotische Pflanzen', path: '/exotische-pflanzen', type: 'internal' },
  { label: 'Pflege & Überwinterung', path: '/pflege-ueberwinterung', type: 'internal' },
  { label: 'Ratgeber', path: '/ratgeber', type: 'internal' },
  { label: 'Lexikon', path: '/lexikon', type: 'internal' },
]

export async function Header() {
  const payload = await getPayload({ config: await config })
  const header = await payload.findGlobal({ slug: 'header', locale: 'de' })

  const navItems = header.navItems?.length
    ? header.navItems.map((item) => item.link)
    : fallbackNavItems

  const cta = header.cta?.[0]?.link

  return (
    <header className="border-palm-100 bg-palm-50/90 sticky top-0 z-50 isolate border-b backdrop-blur">
      {/* Bildband: strahlt von links (transparent) nach rechts (voll sichtbar) durch */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-full [mask-image:linear-gradient(to_right,transparent_0%,transparent_18%,rgba(0,0,0,0.55)_48%,rgba(0,0,0,0.9)_75%,black_100%)] sm:w-[82%] lg:w-[62%]">
          <Image
            alt=""
            className="object-cover object-center"
            fill
            priority
            sizes="(max-width: 640px) 100vw, 62vw"
            src="/images/header-garten.jpg"
          />
        </div>

        <div className="absolute inset-y-0 right-0 hidden w-[26%] mix-blend-multiply opacity-70 [mask-image:linear-gradient(to_right,transparent,black_70%)] lg:block">
          <Image
            alt=""
            className="object-cover object-center"
            fill
            sizes="26vw"
            src="/images/header-banane.jpg"
          />
        </div>

        <div className="from-palm-50 via-palm-50/75 absolute inset-0 bg-gradient-to-r to-transparent" />
      </div>

      <HeaderNav cta={cta} navItems={navItems} />
    </header>
  )
}
