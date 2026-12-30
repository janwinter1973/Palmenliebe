import type { GlobalConfig } from 'payload'

import { linkField } from '../fields/link'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer',
  access: {
    read: () => true,
  },
  admin: {
    group: 'Website',
  },
  fields: [
    {
      name: 'columns',
      type: 'array',
      label: 'Spalten',
      maxRows: 4,
      labels: { singular: 'Spalte', plural: 'Spalten' },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          localized: true,
        },
        {
          name: 'links',
          type: 'array',
          labels: { singular: 'Link', plural: 'Links' },
          fields: [linkField()],
        },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Social Media',
      labels: { singular: 'Profil', plural: 'Profile' },
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: ['Instagram', 'Facebook', 'YouTube', 'Pinterest', 'TikTok'],
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'copyright',
      type: 'text',
      localized: true,
      defaultValue: '© Palmenliebe',
    },
  ],
}
