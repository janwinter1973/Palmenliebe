import type { Field, TextFieldSingleValidation } from 'payload'

const validatePath: TextFieldSingleValidation = (value, { siblingData }) => {
  const type = (siblingData as { type?: string })?.type

  if (type === 'custom') return true
  if (!value) return 'Bitte einen Pfad angeben.'

  return value.startsWith('/') || 'Der Pfad muss mit / beginnen.'
}

const validateUrl: TextFieldSingleValidation = (value, { siblingData }) => {
  const type = (siblingData as { type?: string })?.type

  if (type !== 'custom') return true

  return Boolean(value) || 'Bitte eine URL angeben.'
}

export const linkField = (overrides: { name?: string } = {}): Field => ({
  name: overrides.name ?? 'link',
  type: 'group',
  fields: [
    {
      name: 'label',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'type',
      type: 'radio',
      defaultValue: 'internal',
      options: [
        { label: 'Interne Seite', value: 'internal' },
        { label: 'Externe URL', value: 'custom' },
      ],
      admin: { layout: 'horizontal' },
    },
    {
      name: 'path',
      type: 'text',
      defaultValue: '/',
      admin: {
        condition: (_, siblingData) => siblingData?.type !== 'custom',
        description: 'Pfad innerhalb der Website, z. B. /pflege-tipps',
      },
      validate: validatePath,
    },
    {
      name: 'url',
      type: 'text',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'custom',
        description: 'Vollstaendige URL inklusive https://',
      },
      validate: validateUrl,
    },
    {
      name: 'newTab',
      type: 'checkbox',
      label: 'In neuem Tab oeffnen',
    },
  ],
})
