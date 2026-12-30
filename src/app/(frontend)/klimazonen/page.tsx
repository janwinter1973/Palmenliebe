import type { Metadata } from 'next'

import React from 'react'

import { ClimateZoneFinder } from '@/components/ClimateZoneFinder'

export const metadata: Metadata = {
  description:
    'Postleitzahl oder Ort eingeben und erfahren, in welcher Winterhärtezone der Garten liegt und wie stark der Winterschutz für Palmen ausfallen muss – für Deutschland und Österreich.',
  title: 'Klimazonen für Deutschland und Österreich',
}

export default function ClimateZonePage() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-16 lg:px-8">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Welche Klimazone habe ich?
      </h1>
      <p className="text-palm-700 mt-5 text-lg leading-relaxed">
        Die Winterhärtezone nach USDA beschreibt das mittlere jährliche Temperaturminimum und
        ist der wichtigste Anhaltspunkt dafür, wie aufwendig der Winterschutz ausfallen muss.
        Postleitzahl oder Ort eingeben – die Auswertung gilt für Deutschland und Österreich.
      </p>

      <div className="mt-12">
        <ClimateZoneFinder />
      </div>

      <section className="border-palm-100 mt-16 rounded-2xl border p-6">
        <h2 className="text-xl font-semibold tracking-tight">Was die Zone nicht abdeckt</h2>
        <p className="text-palm-700 mt-3 leading-relaxed">
          Die Zone ist ein Durchschnittswert über eine ganze Postleitzahlregion. Entscheidend
          für den Standort im Garten sind zusätzlich die Höhenlage, der Windschutz, die Nähe zu
          wärmespeichernden Mauern und vor allem die Winternässe: Viele Palmen überstehen Frost
          deutlich besser als dauerhaft nasse Herzen. Wer eine geschützte Südwand nutzt,
          gärtnert praktisch oft eine halbe Zone milder als die Karte zeigt.
        </p>
      </section>
    </article>
  )
}
