'use client'

import Austria from '@svg-maps/austria'
import Germany from '@svg-maps/germany'
import React from 'react'

import { regionNames, regionZones, zones } from '@/data/climateZones'

type MapDefinition = {
  viewBox: string
  locations: { id: string; name: string; path: string }[]
}

const maps: { country: string; map: MapDefinition }[] = [
  { country: 'Deutschland', map: Germany as MapDefinition },
  { country: 'Österreich', map: Austria as MapDefinition },
]

export function ClimateZoneMap({ highlightRegion }: { highlightRegion?: string }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {maps.map(({ country, map }) => (
        <figure key={country}>
          <figcaption className="text-palm-700 mb-3 text-sm font-medium tracking-wide uppercase">
            {country}
          </figcaption>
          <svg
            className="h-72 w-full sm:h-80"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={`Winterhärtezonen in ${country}`}
            viewBox={map.viewBox}
            xmlns="http://www.w3.org/2000/svg"
          >
            {map.locations.map((location) => {
              const zoneId = regionZones[location.id]
              const isActive = highlightRegion === location.id

              return (
                <path
                  d={location.path}
                  fill={zoneId ? zones[zoneId].color : '#e5e7eb'}
                  key={location.id}
                  stroke={isActive ? '#14532d' : '#ffffff'}
                  strokeWidth={isActive ? 3 : 1}
                  opacity={highlightRegion && !isActive ? 0.55 : 1}
                >
                  <title>
                    {`${regionNames[location.id] ?? location.name}${
                      zoneId ? ` – überwiegend Zone ${zoneId}` : ''
                    }`}
                  </title>
                </path>
              )
            })}
          </svg>
        </figure>
      ))}
    </div>
  )
}
