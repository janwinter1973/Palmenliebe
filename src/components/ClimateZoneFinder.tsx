'use client'

import React, { useMemo, useState } from 'react'

import type { LookupResult } from '@/data/climateZones'
import { lookupZone, regionNames, suggestCities, zoneOrder, zones } from '@/data/climateZones'
import { ClimateZoneMap } from './ClimateZoneMap'

export function ClimateZoneFinder({ showMap = true }: { showMap?: boolean }) {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<LookupResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const suggestions = useMemo(() => (result ? [] : suggestCities(query)), [query, result])

  const search = (value: string) => {
    const found = lookupZone(value)

    if (!found) {
      setResult(null)
      setError(
        'Dazu finden wir keine Zone. Bitte eine fünfstellige deutsche oder vierstellige österreichische Postleitzahl eingeben.',
      )
      return
    }

    setResult(found)
    setError(null)
  }

  return (
    <div className="space-y-10">
      <form
        className="border-palm-100 bg-palm-50/60 rounded-2xl border p-5 sm:p-7"
        onSubmit={(event) => {
          event.preventDefault()
          search(query)
        }}
      >
        <label
          className="text-palm-900 block text-sm font-medium"
          htmlFor="climate-zone-query"
        >
          Postleitzahl oder Ort
        </label>
        <p className="text-palm-700 mt-1 text-sm">
          Zum Beispiel <span className="font-medium">50667</span>,{' '}
          <span className="font-medium">1010</span> für Österreich oder{' '}
          <span className="font-medium">Graz</span>.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            autoComplete="postal-code"
            className="border-palm-100 focus:border-palm-500 focus:ring-palm-500/30 w-full rounded-full border bg-white px-5 py-3 text-base outline-none focus:ring-4"
            id="climate-zone-query"
            name="query"
            onChange={(event) => {
              setQuery(event.target.value)
              setResult(null)
              setError(null)
            }}
            placeholder="z. B. 50667 oder Köln"
            type="text"
            value={query}
          />
          <button
            className="bg-palm-600 hover:bg-palm-700 shrink-0 rounded-full px-7 py-3 text-sm font-medium text-white transition"
            type="submit"
          >
            Zone ermitteln
          </button>
        </div>

        {suggestions.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {suggestions.map((city) => (
              <li key={`${city.country}-${city.postalCode}`}>
                <button
                  className="border-palm-100 text-palm-700 hover:border-palm-500 hover:text-palm-900 rounded-full border bg-white px-4 py-1.5 text-sm transition"
                  onClick={() => {
                    setQuery(city.name)
                    search(city.postalCode)
                  }}
                  type="button"
                >
                  {city.name}
                  <span className="text-palm-500"> · {city.country}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        {error ? (
          <p className="mt-4 text-sm text-red-700" role="alert">
            {error}
          </p>
        ) : null}
      </form>

      {result ? <ZoneResult result={result} /> : null}

      {showMap ? (
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Zonen im Überblick</h2>
          <p className="text-palm-700 mt-2 text-base leading-relaxed">
            Die Karte zeigt die überwiegende Winterhärtezone je Bundesland. Innerhalb eines
            Bundeslands liegen Flusstäler oft eine Zone milder und Höhenlagen eine Zone kälter
            als hier dargestellt.
          </p>

          <div className="mt-8">
            <ClimateZoneMap highlightRegion={result?.region} />
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {zoneOrder.map((id) => (
              <li className="flex items-center gap-2 text-sm" key={id}>
                <span
                  aria-hidden="true"
                  className="border-palm-100 h-4 w-4 rounded border"
                  style={{ backgroundColor: zones[id].color }}
                />
                <span className="font-medium">Zone {id}</span>
                <span className="text-palm-700">{zones[id].minTemp}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}

function ZoneResult({ result }: { result: LookupResult }) {
  const { zone } = result
  const place = result.city ?? `PLZ ${result.postalCode}`
  const region = result.region ? regionNames[result.region] : undefined

  return (
    <section
      aria-live="polite"
      className="border-palm-100 overflow-hidden rounded-2xl border bg-white shadow-sm"
    >
      <div
        className="flex flex-wrap items-center gap-4 px-6 py-5"
        style={{ backgroundColor: zone.color }}
      >
        <span className="rounded-full bg-white/90 px-4 py-1.5 text-lg font-semibold">
          Zone {zone.id}
        </span>
        <div>
          <p className="text-palm-900 text-lg font-medium">
            {place}
            {region ? `, ${region}` : ''}
          </p>
          <p className="text-palm-900/80 text-sm">
            Mittleres Jahresminimum {zone.minTemp} · {zone.protection}
          </p>
        </div>
      </div>

      <div className="space-y-6 px-6 py-6">
        <p className="text-palm-700 text-base leading-relaxed">{zone.summary}</p>

        <div>
          <h3 className="text-base font-semibold">So stark muss der Schutz sein</h3>
          <ul className="text-palm-700 mt-3 space-y-2">
            {zone.measures.map((measure) => (
              <li className="flex gap-3" key={measure}>
                <span aria-hidden="true" className="text-palm-500">
                  •
                </span>
                <span>{measure}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-semibold">Passt gut in diese Zone</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {zone.plants.map((plant) => (
              <li
                className="bg-palm-50 text-palm-700 rounded-full px-3.5 py-1.5 text-sm"
                key={plant}
              >
                {plant}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
