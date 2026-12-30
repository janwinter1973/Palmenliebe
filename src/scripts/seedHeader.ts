import { getPayload } from 'payload'

import config from '../payload.config'

const navItems = [
  { label: 'Palmen', path: '/palmen' },
  { label: 'Exotische Pflanzen', path: '/exotische-pflanzen' },
  { label: 'Pflege & Überwinterung', path: '/pflege-ueberwinterung' },
  { label: 'Ratgeber', path: '/ratgeber' },
  { label: 'Lexikon', path: '/lexikon' },
]

const payload = await getPayload({ config: await config })

await payload.updateGlobal({
  slug: 'header',
  data: {
    siteTitle: 'Palmenliebe',
    navItems: navItems.map(({ label, path }) => ({
      link: { type: 'internal' as const, label, newTab: false, path },
    })),
  },
  locale: 'de',
})

payload.logger.info('Header-Navigation wurde befuellt.')

process.exit(0)
