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
      name: 'tagline',
      type: 'textarea',
      label: 'Slogan',
      localized: true,
      admin: {
        description: 'Kurzer Satz unter dem Markennamen.',
      },
    },
    {
      name: 'contact',
      type: 'group',
      label: 'Kontakt',
      fields: [
        {
          name: 'email',
          type: 'email',
          label: 'E-Mail',
        },
        {
          name: 'phone',
          type: 'text',
          label: 'Telefon',
        },
      ],
    },
    {
      name: 'legalLinks',
      type: 'array',
      label: 'Rechtliches',
      labels: { singular: 'Link', plural: 'Links' },
      fields: [linkField()],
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
  ],
}
