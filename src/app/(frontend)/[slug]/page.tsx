import type { Metadata } from 'next'

import Image from 'next/image'

import { RichTextContent } from '@/components/RichTextContent'
import { mediaSrc } from '@/utilities/mediaSrc'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'

type Args = { params: Promise<{ slug: string }> }

async function getPage(slug: string) {
  const payload = await getPayload({ config: await config })

  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    limit: 1,
    locale: 'de',
  })

  return result.docs[0] ?? null
}

/** Inhalte kommen aus Payload, deshalb die Seite regelmaessig neu erzeugen. */
export const revalidate = 60

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(slug)

  if (!page) return {}

  return {
    description: page.meta?.description ?? page.excerpt ?? undefined,
    title: page.meta?.title ?? page.title,
  }
}

export default async function Page({ params }: Args) {
  const { slug } = await params
  const page = await getPage(slug)

  if (!page) notFound()

  const heroImage = typeof page.heroImage === 'object' ? page.heroImage : null
  const heroSrc = mediaSrc(heroImage?.url)

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 lg:px-8">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{page.title}</h1>

      {page.excerpt ? (
        <p className="text-palm-700 mt-5 text-lg leading-relaxed">{page.excerpt}</p>
      ) : null}

      {heroImage && heroSrc ? (
        <Image
          alt={heroImage.alt ?? ''}
          className="mt-10 h-auto w-full rounded-2xl object-cover"
          height={heroImage.height ?? 900}
          sizes="(max-width: 768px) 100vw, 768px"
          src={heroSrc}
          width={heroImage.width ?? 1200}
        />
      ) : null}

      {page.content ? (
        <div className="prose-palm mt-10">
          <RichTextContent data={page.content} />
        </div>
      ) : null}
    </article>
  )
}
