import { getPayload } from 'payload'

import config from '../payload.config'

/**
 * Haengt den Unterpunkt "Klimazonen & Winterschutz" an den Navigationspunkt
 * "Pflege & Ueberwinterung". Das Skript laesst sich mehrfach ausfuehren.
 */
const payload = await getPayload({ config })

const subLink = {
  label: 'Klimazonen & Winterschutz',
  type: 'custom' as const,
  url: '/klimazonen',
  newTab: false,
}

const header = await payload.findGlobal({ slug: 'header', depth: 0, locale: 'de' })
const navItems = header.navItems ?? []

const target = navItems.find((item) => item.link?.label?.startsWith('Pflege'))

if (!target) {
  payload.logger.error('Kein Navigationspunkt "Pflege ..." gefunden.')
  process.exit(1)
}

const alreadyThere = target.subItems?.some((subItem) => subItem.link?.url === subLink.url)

if (alreadyThere) {
  payload.logger.info('Unterpunkt ist bereits vorhanden, nichts zu tun.')
  process.exit(0)
}

await payload.updateGlobal({
  slug: 'header',
  data: {
    navItems: navItems.map((item) =>
      item === target
        ? { ...item, subItems: [...(item.subItems ?? []), { link: subLink }] }
        : item,
    ),
  },
  locale: 'de',
})

payload.logger.info(`Unterpunkt unter "${target.link.label}" ergaenzt.`)

process.exit(0)
