import type {
  Field,
  RelationshipFieldSingleValidation,
  TextFieldSingleValidation,
} from 'payload'

const validateReference: RelationshipFieldSingleValidation = (value, { siblingData }) => {
  const type = (siblingData as { type?: string })?.type

  if (type === 'custom') return true

  return Boolean(value) || 'Bitte eine Seite auswählen.'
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
      name: 'reference',
      type: 'relationship',
      label: 'Seite',
      relationTo: 'pages',
      admin: {
        condition: (_, siblingData) => siblingData?.type !== 'custom',
      },
      validate: validateReference,
    },
    {
      name: 'url',
      type: 'text',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'custom',
        description: 'Vollständige URL inklusive https://',
      },
      validate: validateUrl,
    },
    {
      name: 'newTab',
      type: 'checkbox',
      label: 'In neuem Tab öffnen',
    },
  ],
})
