import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { getPayload } from 'payload'

import config from '../payload.config'

/** Betreiberdaten, identisch zum Projekt Baupfad. */
const operator = {
  name: 'Jan Winter',
  street: 'Backsmannstraße 3',
  city: '15344 Strausberg',
  country: 'Deutschland',
}

const contact = {
  email: 'info@palmenliebe.de',
  phone: '0173 922 31 55',
}

/** Markdown-Zeilen mit hartem Umbruch verbinden. */
const mdLines = (lines: string[]) => lines.join('  \n')

const operatorAddress = mdLines([
  operator.name,
  operator.street,
  operator.city,
  operator.country,
])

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
    excerpt: 'Fragen zu Palmen, Pflege oder Überwinterung? Wir freuen uns, von dir zu hören.',
    markdown: `## So erreichst du uns

Du hast eine Frage zu einer Palme, zum Winterschutz oder zu einer Pflanze aus dem Lexikon? Oder eine Idee, wie Palmenliebe hilfreicher werden kann? Schreib uns oder ruf einfach an.

- E-Mail: ${contact.email}
- Telefon: ${contact.phone}

## Antwortzeit

In der Regel antworten wir innerhalb von ein bis zwei Werktagen. Sollten wir telefonisch gerade nicht erreichbar sein, rufen wir gerne zurück.

Hinweise zum Umgang mit deinen Angaben findest du in der Datenschutzerklärung.`,
  },
  {
    slug: 'impressum',
    title: 'Impressum',
    excerpt: 'Impressum und Anbieterkennzeichnung von Palmenliebe.',
    markdown: `## Angaben gemäß § 5 DDG

Verantwortlich für den Inhalt und den Betrieb dieser Website:

${operatorAddress}

**Kontakt:** ${contact.email}

## Affiliate-Hinweis

Diese Website kann Affiliate-Links enthalten. Wenn Sie über einen solchen Link zu einem Anbieter weitergeleitet werden und dort beispielsweise eine Pflanze kaufen, kann ich hierfür eine Provision erhalten. Für Sie entstehen dadurch grundsätzlich keine zusätzlichen Kosten.

## Haftungsausschluss

Die auf dieser Website bereitgestellten Informationen zu Pflanzen, Pflege und Überwinterung dienen ausschließlich der allgemeinen Information und Orientierung. Sie ersetzen keine individuelle fachliche Beratung.

Für die Richtigkeit, Vollständigkeit und Aktualität der bereitgestellten Informationen wird – soweit gesetzlich zulässig – keine Gewähr übernommen. Pflanzen reagieren je nach Standort, Boden und Witterung unterschiedlich.

## Haftung für Links

Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter verantwortlich.

## Verantwortlich für redaktionelle Inhalte

${mdLines([operator.name, 'Anschrift wie oben'])}`,
  },
  {
    slug: 'datenschutz',
    title: 'Datenschutz',
    excerpt: 'Wie wir mit deinen Daten umgehen.',
    markdown: `## Verantwortlicher

Verantwortlich für die Datenverarbeitung auf dieser Website ist:

${operatorAddress}

E-Mail: ${contact.email}

## Hosting und Server-Logfiles

Beim Aufruf dieser Website erhebt der Hosting-Anbieter automatisch Informationen, die der Browser übermittelt. Dazu gehören IP-Adresse, Datum und Uhrzeit des Zugriffs sowie die aufgerufene Seite. Die Verarbeitung erfolgt auf Grundlage unseres berechtigten Interesses an einem sicheren und stabilen Betrieb nach Art. 6 Abs. 1 lit. f DSGVO.

## Cookies

Diese Website setzt nur technisch notwendige Cookies ein. Eine Einwilligung ist dafür nicht erforderlich.

## Deine Rechte

Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Wende dich dafür an die oben genannte Adresse.

> Hinweis: Diese Erklärung muss vor dem Livegang an die tatsächlich eingesetzten Dienste angepasst und rechtlich geprüft werden.`,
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
    contact,
    legalLinks,
    tagline: 'Palmen und exotische Pflanzen, die auch bei uns durch den Winter kommen.',
  },
  locale: 'de',
})

payload.logger.info(
  `${navPages.length + legalPages.length} Seiten angelegt, Header und Footer verknüpft.`,
)

process.exit(0)
