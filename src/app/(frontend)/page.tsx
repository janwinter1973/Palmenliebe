import NextLink from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import { Hero } from '@/components/Hero'
import config from '@/payload.config'
import './styles.css'

/** Inhalte kommen aus Payload, deshalb die Seite regelmaessig neu erzeugen. */
export const revalidate = 60

export default async function HomePage() {
  const payload = await getPayload({ config: await config })
  const home = await payload.findGlobal({ slug: 'home', locale: 'de' })

  const topics =
    home.topics?.items
      ?.map((item) => item.page)
      .filter((page) => typeof page === 'object' && page !== null) ?? []

  return (
    <>
      <Hero hero={home.hero} />

      {topics.length ? (
        <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
          {home.topics?.headline ? (
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {home.topics.headline}
            </h2>
          ) : null}

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((page) => (
              <li key={page.id}>
                <NextLink
                  className="border-palm-100 hover:border-palm-500 flex h-full flex-col rounded-2xl border bg-white p-6 transition hover:shadow-md"
                  href={`/${page.slug}`}
                >
                  <h3 className="text-palm-900 text-lg font-semibold">{page.title}</h3>
                  {page.excerpt ? (
                    <p className="text-palm-700 mt-2 text-sm leading-relaxed">
                      {page.excerpt}
                    </p>
                  ) : null}
                  <span className="text-palm-600 mt-4 text-sm font-medium">
                    Mehr erfahren →
                  </span>
                </NextLink>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  )
}
