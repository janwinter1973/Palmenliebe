import type { Block } from 'payload'

/** Klimazonen-Rechner, der sich im Inhalt jeder Seite platzieren laesst. */
export const ClimateZones: Block = {
  slug: 'climateZones',
  interfaceName: 'ClimateZonesBlock',
  labels: {
    singular: 'Klimazonen-Rechner',
    plural: 'Klimazonen-Rechner',
  },
  fields: [
    {
      name: 'headline',
      type: 'text',
      label: 'Überschrift',
      localized: true,
      admin: {
        description:
          'Optional. Bleibt das Feld leer, startet der Block direkt mit der Eingabe.',
      },
    },
    {
      name: 'intro',
      type: 'textarea',
      label: 'Einleitung',
      localized: true,
    },
    {
      name: 'showMap',
      type: 'checkbox',
      label: 'Karte anzeigen',
      defaultValue: true,
      admin: {
        description: 'Blendet die Karten von Deutschland und Österreich samt Legende ein.',
      },
    },
  ],
}
