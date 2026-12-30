import Image from 'next/image'
import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import type { NavItem } from './HeaderNav'
import { HeaderNav } from './HeaderNav'

const fallbackNavItems: NavItem[] = [
  { link: { label: 'Palmen', href: '/palmen' } },
  { link: { label: 'Exotische Pflanzen', href: '/exotische-pflanzen' } },
  {
    link: { label: 'Pflege & Überwinterung', href: '/pflege-ueberwinterung' },
    subItems: [{ label: 'Klimazonen & Winterschutz', href: '/klimazonen' }],
  },
  { link: { label: 'Ratgeber', href: '/ratgeber' } },
  { link: { label: 'Lexikon', href: '/lexikon' } },
]

export async function Header() {
  const payload = await getPayload({ config: await config })
  const header = await payload.findGlobal({ slug: 'header', locale: 'de' })

  const navItems: NavItem[] = header.navItems?.length
    ? header.navItems.map((item) => ({
        link: item.link,
        subItems: item.subItems?.map((subItem) => subItem.link),
      }))
    : fallbackNavItems

  const cta = header.cta?.[0]?.link

  return (
    <header className="border-palm-100 sticky top-0 isolate z-50 border-b bg-white/90 backdrop-blur">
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

        <div className="absolute inset-y-0 right-0 hidden w-[26%] [mask-image:linear-gradient(to_right,transparent,black_70%)] opacity-70 mix-blend-multiply lg:block">
          <Image
            alt=""
            className="object-cover object-center"
            fill
            sizes="26vw"
            src="/images/header-banane.jpg"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/75 to-transparent" />
      </div>

      <HeaderNav cta={cta} navItems={navItems} />
    </header>
  )
}
