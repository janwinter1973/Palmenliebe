import { getPayload } from 'payload'

import config from '../payload.config'

const pages = [
  {
    slug: 'palmen',
    title: 'Palmen',
    excerpt:
      'Winterharte Palmen für den Garten: Sorten, Standort und was beim Auspflanzen wirklich zählt.',
  },
  {
    slug: 'exotische-pflanzen',
    title: 'Exotische Pflanzen',
    excerpt:
      'Bananen, Bambus und andere Exoten, die dem mitteleuropäischen Klima erstaunlich gut trotzen.',
  },
  {
    slug: 'pflege-ueberwinterung',
    title: 'Pflege & Überwinterung',
    excerpt:
      'Gießen, düngen, schneiden und sicher durch den Winter bringen – Schritt für Schritt erklärt.',
  },
  {
    slug: 'ratgeber',
    title: 'Ratgeber',
    excerpt: 'Praxisnahe Anleitungen und Erfahrungsberichte aus dem eigenen Exotengarten.',
  },
  {
    slug: 'lexikon',
    title: 'Lexikon',
    excerpt: 'Begriffe rund um Palmen und exotische Pflanzen, kurz und verständlich erklärt.',
  },
]

const payload = await getPayload({ config: await config })

const navItems: {
  link: { label: string; newTab: boolean; reference: string; type: 'internal' }
}[] = []

for (const page of pages) {
  const existing = await payload.find({
    collection: 'pages',
    where: { slug: { equals: page.slug } },
    limit: 1,
    locale: 'de',
  })

  const doc = existing.docs[0]
    ? await payload.update({
        collection: 'pages',
        id: existing.docs[0].id,
        data: { excerpt: page.excerpt, title: page.title },
        locale: 'de',
      })
    : await payload.create({
        collection: 'pages',
        data: page,
        locale: 'de',
      })

  navItems.push({
    link: { label: page.title, newTab: false, reference: String(doc.id), type: 'internal' },
  })
}

await payload.updateGlobal({
  slug: 'header',
  data: {
    siteTitle: 'Palmenliebe',
    navItems,
  },
  locale: 'de',
})

payload.logger.info(`${pages.length} Seiten angelegt und Header-Navigation verknüpft.`)

process.exit(0)
