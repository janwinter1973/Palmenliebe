import Image from 'next/image'
import React from 'react'

import type { Home } from '@/payload-types'
import { mediaSrc } from '@/utilities/mediaSrc'
import { CmsLink } from './Link'

export function Hero({ hero }: { hero: Home['hero'] }) {
  const image = typeof hero.image === 'object' ? hero.image : null
  const src = mediaSrc(image?.url)
  const ctas = hero.ctas ?? []

  return (
    <section className="relative isolate overflow-hidden">
      {src ? (
        <>
          <Image
            alt=""
            className="-z-20 object-cover object-center"
            fill
            priority
            sizes="100vw"
            src={src}
          />
          <div className="from-palm-900/90 via-palm-900/65 to-palm-900/25 absolute inset-0 -z-10 bg-gradient-to-r" />
        </>
      ) : (
        <div className="bg-palm-900 absolute inset-0 -z-10" />
      )}

      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-24 sm:py-32 lg:px-8 lg:py-40">
        {hero.eyebrow ? (
          <p className="text-palm-100 text-xs font-medium tracking-[0.2em] uppercase">
            {hero.eyebrow}
          </p>
        ) : null}

        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {hero.headline}
        </h1>

        {hero.subline ? (
          <p className="max-w-xl text-lg leading-relaxed text-white/85">{hero.subline}</p>
        ) : null}

        {ctas.length ? (
          <div className="mt-2 flex flex-wrap gap-4">
            {ctas.map((item, index) => (
              <CmsLink
                className={
                  index === 0
                    ? 'bg-palm-600 hover:bg-palm-700 rounded-full px-6 py-3 text-sm font-medium text-white transition'
                    : 'rounded-full border border-white/40 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10'
                }
                key={index}
                link={item.link}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
