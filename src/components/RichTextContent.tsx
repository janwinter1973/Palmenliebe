import type { JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

import { RichText } from '@payloadcms/richtext-lexical/react'
import React from 'react'

import type { ClimateZonesBlock } from '@/payload-types'
import { ClimateZoneFinder } from './ClimateZoneFinder'

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  blocks: {
    climateZones: ({ node }: { node: { fields: ClimateZonesBlock } }) => {
      const { headline, intro, showMap } = node.fields

      return (
        <section className="not-prose my-12">
          {headline ? (
            <h2 className="text-2xl font-semibold tracking-tight">{headline}</h2>
          ) : null}
          {intro ? <p className="text-palm-700 mt-3 leading-relaxed">{intro}</p> : null}
          <div className={headline || intro ? 'mt-8' : ''}>
            <ClimateZoneFinder showMap={showMap !== false} />
          </div>
        </section>
      )
    },
  },
})

export function RichTextContent({
  className,
  data,
}: {
  className?: string
  data: SerializedEditorState
}) {
  return <RichText className={className} converters={converters} data={data} />
}
