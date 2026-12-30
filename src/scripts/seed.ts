import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import path from 'path'
import { getPayload } from 'payload'
import { fileURLToPath } from 'url'

import config from '../payload.config'

const dirname = path.dirname(fileURLToPath(import.meta.url))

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
  /** Kuerzere Beschriftung fuer die Navigation, falls der Titel zu lang ist. */
  navLabel?: string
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
    title: 'Datenschutzerklärung',
    navLabel: 'Datenschutz',
    excerpt:
      'Datenschutzerklärung von Palmenliebe: welche Daten wir verarbeiten, zu welchem Zweck und welche Rechte Sie haben.',
    markdown: `## 1. Verantwortlicher

Verantwortlich für die Datenverarbeitung auf dieser Website ist:

${operatorAddress}

E-Mail: ${contact.email}

## 2. Allgemeine Hinweise

Der Schutz Ihrer persönlichen Daten ist uns wichtig. Wir behandeln Ihre personenbezogenen Daten vertraulich und verarbeiten sie ausschließlich im Rahmen der geltenden datenschutzrechtlichen Vorschriften, insbesondere der Datenschutz-Grundverordnung (DSGVO).

Diese Datenschutzerklärung informiert Sie darüber, welche personenbezogenen Daten beim Besuch dieser Website verarbeitet werden, zu welchen Zwecken dies geschieht und welche Rechte Ihnen zustehen.

## 3. Aufruf der Website

Beim Aufruf unserer Website werden technisch erforderliche Daten durch den Webserver verarbeitet. Hierzu können insbesondere gehören:

- IP-Adresse
- Datum und Uhrzeit des Zugriffs
- aufgerufene Seiten
- Referrer-URL
- verwendeter Browser
- verwendetes Betriebssystem
- technische Zugriffsdaten

Die Verarbeitung erfolgt, soweit erforderlich, zur Bereitstellung und technischen Sicherheit der Website.

Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der sicheren und zuverlässigen Bereitstellung der Website.

## 4. Kontaktaufnahme

Wenn Sie uns per E-Mail oder telefonisch kontaktieren, werden die von Ihnen übermittelten Angaben zur Bearbeitung Ihrer Anfrage verarbeitet. Hierzu können insbesondere gehören:

- Name
- E-Mail-Adresse
- Nachricht
- weitere freiwillig übermittelte Angaben

Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern die Anfrage mit einem Vertragsverhältnis oder vorvertraglichen Maßnahmen zusammenhängt, beziehungsweise Art. 6 Abs. 1 lit. f DSGVO bei sonstigen Anfragen.

Die Daten werden gelöscht, sobald sie für den jeweiligen Zweck nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.

## 5. Affiliate-Links

Diese Website kann Affiliate-Links zu externen Anbietern enthalten, etwa zu Pflanzenversendern oder Gartenbedarf.

Wenn Sie auf einen Affiliate-Link klicken, kann der jeweilige Anbieter beziehungsweise das verwendete Affiliate-Netzwerk erkennen, dass Sie von unserer Website zu diesem Anbieter weitergeleitet wurden. Hierzu können insbesondere Informationen über den Zeitpunkt des Klicks, die Herkunft der Weiterleitung und eine Zuordnung des Klicks zu unserer Website verarbeitet werden.

Die Verarbeitung richtet sich nach den Datenschutzbestimmungen des jeweiligen Anbieters beziehungsweise Affiliate-Netzwerks. Soweit für die Verwendung von Affiliate-Tracking eine Einwilligung erforderlich ist, erfolgt die Verarbeitung erst nach Ihrer Einwilligung.

## 6. Hosting

Diese Website wird bei einem externen Hosting-Anbieter betrieben. Dabei können technisch erforderliche Daten verarbeitet werden, insbesondere IP-Adressen, Zugriffszeiten und technische Informationen über das verwendete Endgerät. Der Hosting-Anbieter verarbeitet diese Daten nur, soweit dies zur Bereitstellung und Sicherheit der Website erforderlich ist.

**Hosting-Anbieter:**
Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA

Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in einer sicheren und zuverlässigen Bereitstellung unserer Website. Mit Vercel besteht ein Vertrag zur Auftragsverarbeitung. Die Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework, unter dem Vercel zertifiziert ist, sowie ergänzend auf Grundlage von Standardvertragsklauseln.

## 7. Datenbank

Die Inhalte dieser Website werden in einer MongoDB-Datenbank gespeichert. Dort liegen ausschließlich redaktionelle Inhalte sowie die Zugangsdaten der Redaktion. Personenbezogene Daten von Besucherinnen und Besuchern werden dort nicht gespeichert.

## 8. Cookies und ähnliche Technologien

Unsere Website kann Cookies und vergleichbare Technologien verwenden. Technisch notwendige Cookies werden eingesetzt, soweit sie für den Betrieb der Website erforderlich sind. Dazu zählt insbesondere das Sitzungs-Cookie des Redaktionsbereichs, das nur nach einer Anmeldung gesetzt wird.

Nicht notwendige Cookies, beispielsweise für Analyse-, Marketing- oder Trackingzwecke, werden nur eingesetzt, soweit hierfür eine entsprechende Rechtsgrundlage besteht und – sofern erforderlich – eine Einwilligung vorliegt.

## 9. Analyse- und Trackingdienste

Sofern auf dieser Website Analyse- oder Trackingdienste eingesetzt werden, werden diese hier konkret genannt und beschrieben.

**Aktuell eingesetzte Dienste:** keine

## 10. Externe Links

Unsere Website enthält Links zu externen Websites. Für die Inhalte und Datenverarbeitungen auf diesen externen Websites sind ausschließlich deren jeweilige Betreiber verantwortlich. Beim Aufruf einer externen Website gelten die Datenschutzbestimmungen des jeweiligen Anbieters.

## 11. Ihre Rechte

Sie haben nach Maßgabe der gesetzlichen Vorschriften insbesondere folgende Rechte:

- Recht auf Auskunft über Ihre personenbezogenen Daten
- Recht auf Berichtigung unrichtiger Daten
- Recht auf Löschung
- Recht auf Einschränkung der Verarbeitung
- Recht auf Datenübertragbarkeit
- Recht auf Widerspruch gegen bestimmte Verarbeitungen
- Recht auf Widerruf einer erteilten Einwilligung

Sie haben außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.

## 12. Aktualität dieser Datenschutzerklärung

Wir behalten uns vor, diese Datenschutzerklärung anzupassen, wenn sich die technischen Funktionen, eingesetzten Dienste oder gesetzlichen Anforderungen ändern.

Stand: Dezember 2026`,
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

/** Bild einmalig in die Media-Collection laden; vorhandene Datei wird wiederverwendet. */
async function upsertMedia({
  alt,
  filePath,
  filename,
}: {
  alt: string
  filePath: string
  filename: string
}) {
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: filename } },
    limit: 1,
  })

  if (existing.docs[0]) return existing.docs[0]

  return payload.create({
    collection: 'media',
    data: { alt },
    filePath,
  })
}

const navItems = []
const pagesBySlug = new Map<string, string>()
for (const page of navPages) {
  const doc = await upsertPage(page)
  pagesBySlug.set(page.slug, String(doc.id))
  navItems.push(toLink(page.navLabel ?? page.title, doc.id))
}

const legalLinks = []
for (const page of legalPages) {
  const doc = await upsertPage(page)
  legalLinks.push(toLink(page.navLabel ?? page.title, doc.id))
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

const heroImage = await upsertMedia({
  alt: 'Bananenstauden mit großen Blättern vor tiefblauem Himmel',
  filePath: path.resolve(dirname, '../../seed-assets/hero-bananen.jpg'),
  filename: 'hero-bananen.jpg',
})

await payload.updateGlobal({
  slug: 'home',
  data: {
    hero: {
      ctas: [
        toLink('Palmen entdecken', pagesBySlug.get('palmen')!),
        toLink('Pflege & Überwinterung', pagesBySlug.get('pflege-ueberwinterung')!),
      ],
      eyebrow: 'Mediterran gärtnern',
      headline: 'Exoten, die bei uns durch den Winter kommen',
      image: String(heroImage.id),
      subline:
        'Palmen, Bananen und andere Exoten im mitteleuropäischen Garten – mit Sortenempfehlungen, Pflanzanleitungen und erprobtem Winterschutz.',
    },
    topics: {
      headline: 'Womit möchtest du starten?',
      items: navPages.map((page) => ({ page: pagesBySlug.get(page.slug)! })),
    },
  },
  locale: 'de',
})

payload.logger.info(
  `${navPages.length + legalPages.length} Seiten angelegt, Startseite, Header und Footer verknüpft.`,
)

process.exit(0)
