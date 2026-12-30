import type { GlobalConfig } from 'payload'

import { linkField } from '../fields/link'

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Startseite',
  access: {
    read: () => true,
  },
  admin: {
    group: 'Website',
  },
  fields: [
    {
      name: 'hero',
      type: 'group',
      label: 'Hero',
      fields: [
        {
          name: 'image',
          type: 'upload',
          label: 'Hintergrundbild',
          relationTo: 'media',
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Kleine Überzeile',
          localized: true,
        },
        {
          name: 'headline',
          type: 'text',
          label: 'Überschrift',
          localized: true,
          required: true,
        },
        {
          name: 'subline',
          type: 'textarea',
          label: 'Einleitungstext',
          localized: true,
        },
        {
          name: 'ctas',
          type: 'array',
          label: 'Buttons',
          maxRows: 2,
          labels: { singular: 'Button', plural: 'Buttons' },
          fields: [linkField()],
        },
      ],
    },
    {
      name: 'topics',
      type: 'group',
      label: 'Themenbereich',
      fields: [
        {
          name: 'headline',
          type: 'text',
          label: 'Überschrift',
          localized: true,
        },
        {
          name: 'items',
          type: 'array',
          label: 'Themen',
          maxRows: 6,
          labels: { singular: 'Thema', plural: 'Themen' },
          fields: [
            {
              name: 'page',
              type: 'relationship',
              label: 'Seite',
              relationTo: 'pages',
              required: true,
            },
          ],
        },
      ],
    },
  ],
}
