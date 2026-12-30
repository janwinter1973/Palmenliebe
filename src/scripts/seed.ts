import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { getPayload } from 'payload'

import config from '../payload.config'

type SeedPage = {
  slug: string
  title: string
  excerpt: string
  markdown?: string
}

const navPages: SeedPage[] = [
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

const legalPages: SeedPage[] = [
  {
    slug: 'kontakt',
    title: 'Kontakt',
    excerpt: 'Fragen zu Palmen, Pflege oder Überwinterung? Schreib uns gern.',
    markdown: `## So erreichst du uns

Wir freuen uns über Fragen, Hinweise und Fotos aus eurem Exotengarten.

- E-Mail: hallo@palmenliebe.de
- Telefon: 030 1234567

## Antwortzeit

In der Regel melden wir uns innerhalb von zwei Werktagen. In der Hauptsaison von April bis Juni kann es etwas länger dauern.`,
  },
  {
    slug: 'impressum',
    title: 'Impressum',
    excerpt: 'Angaben gemäß § 5 DDG.',
    markdown: `## Angaben gemäß § 5 DDG

Palmenliebe
Musterstraße 1
12345 Musterstadt

## Kontakt

- E-Mail: hallo@palmenliebe.de
- Telefon: 030 1234567

## Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV

Max Mustermann, Anschrift wie oben.

## Haftung für Inhalte

Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.

## Haftung für Links

Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter verantwortlich.

> Hinweis: Diese Angaben sind Platzhalter und müssen vor dem Livegang durch die echten Daten ersetzt und rechtlich geprüft werden.`,
  },
  {
    slug: 'datenschutz',
    title: 'Datenschutz',
    excerpt: 'Wie wir mit deinen Daten umgehen.',
    markdown: `## Verantwortliche Stelle

Palmenliebe, Musterstraße 1, 12345 Musterstadt, hallo@palmenliebe.de

## Hosting und Server-Logfiles

Beim Aufruf dieser Website erhebt der Hosting-Anbieter automatisch Informationen, die der Browser übermittelt. Dazu gehören IP-Adresse, Datum und Uhrzeit des Zugriffs sowie die aufgerufene Seite. Die Verarbeitung erfolgt auf Grundlage unseres berechtigten Interesses an einem sicheren und stabilen Betrieb nach Art. 6 Abs. 1 lit. f DSGVO.

## Cookies

Diese Website setzt nur technisch notwendige Cookies ein. Eine Einwilligung ist dafür nicht erforderlich.

## Deine Rechte

Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Wende dich dafür an die oben genannte Adresse.

> Hinweis: Diese Angaben sind Platzhalter und müssen vor dem Livegang an die tatsächliche Datenverarbeitung angepasst und rechtlich geprüft werden.`,
  },
  {
    slug: 'ueber-uns',
    title: 'Über uns',
    excerpt: 'Wer hinter Palmenliebe steckt.',
    markdown: `## Ein Garten voller Exoten

Palmenliebe entstand aus einem Hausgarten, in dem seit vielen Jahren Hanfpalmen, Bananen und anderes Exotisches wachsen – mitten in Mitteleuropa, mit Frost, Schnee und nassen Wintern.

## Warum diese Seite

Vieles, was man über winterharte Exoten liest, stammt aus wärmeren Regionen. Hier sammeln wir, was im hiesigen Klima tatsächlich funktioniert: welche Sorten durchkommen, wie der Winterschutz aussieht und welche Fehler wir selbst gemacht haben.`,
  },
]

const payload = await getPayload({ config: await config })
const editorConfig = await editorConfigFactory.default({ config: payload.config })

async function upsertPage(page: SeedPage) {
  const content = page.markdown
    ? convertMarkdownToLexical({ editorConfig, markdown: page.markdown })
    : undefined

  const data = {
    excerpt: page.excerpt,
    slug: page.slug,
    title: page.title,
    ...(content ? { content } : {}),
  }

  const existing = await payload.find({
    collection: 'pages',
    where: { slug: { equals: page.slug } },
    limit: 1,
    locale: 'de',
  })

  if (existing.docs[0]) {
    return payload.update({
      collection: 'pages',
      id: existing.docs[0].id,
      data,
      locale: 'de',
    })
  }

  return payload.create({ collection: 'pages', data, locale: 'de' })
}

const toLink = (label: string, id: number | string) => ({
  link: { label, newTab: false, reference: String(id), type: 'internal' as const },
})

const navItems = []
for (const page of navPages) {
  const doc = await upsertPage(page)
  navItems.push(toLink(page.title, doc.id))
}

const legalLinks = []
for (const page of legalPages) {
  const doc = await upsertPage(page)
  legalLinks.push(toLink(page.title, doc.id))
}

await payload.updateGlobal({
  slug: 'header',
  data: { navItems, siteTitle: 'Palmenliebe' },
  locale: 'de',
})

await payload.updateGlobal({
  slug: 'footer',
  data: {
    contact: { email: 'hallo@palmenliebe.de', phone: '030 1234567' },
    legalLinks,
    tagline: 'Palmen und exotische Pflanzen, die auch bei uns durch den Winter kommen.',
  },
  locale: 'de',
})

payload.logger.info(
  `${navPages.length + legalPages.length} Seiten angelegt, Header und Footer verknüpft.`,
)

process.exit(0)
