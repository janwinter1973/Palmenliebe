import type { GlobalConfig } from 'payload'

import { linkField } from '../fields/link'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header',
  access: {
    read: () => true,
  },
  admin: {
    group: 'Website',
  },
  fields: [
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'siteTitle',
      type: 'text',
      defaultValue: 'Palmenliebe',
      localized: true,
    },
    {
      name: 'navItems',
      type: 'array',
      label: 'Navigation',
      maxRows: 8,
      labels: { singular: 'Link', plural: 'Links' },
      fields: [
        linkField(),
        {
          name: 'subItems',
          type: 'array',
          label: 'Unterpunkte',
          maxRows: 8,
          labels: { singular: 'Unterpunkt', plural: 'Unterpunkte' },
          admin: {
            description: 'Erscheinen als Aufklappmenü unter diesem Navigationspunkt.',
          },
          fields: [linkField()],
        },
      ],
    },
    {
      name: 'cta',
      type: 'array',
      label: 'Call-to-Action',
      maxRows: 1,
      admin: {
        description: 'Optionaler Button rechts in der Navigation.',
      },
      fields: [linkField()],
    },
  ],
}
