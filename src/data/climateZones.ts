/**
 * Winterhaertezonen (USDA) fuer Deutschland und Oesterreich.
 *
 * Die Zuordnung erfolgt ueber die ersten beiden Stellen der Postleitzahl und ist
 * bewusst eine Naeherung: innerhalb einer Leitregion liegen je nach Hoehenlage,
 * Stadtklima und Kaltluftsenke oft eine halbe bis ganze Zone Unterschied.
 */

export type ZoneId = '5b' | '6a' | '6b' | '7a' | '7b' | '8a' | '8b'

export type Country = 'DE' | 'AT'

export type Zone = {
  id: ZoneId
  /** Mittleres jaehrliches Minimum als Text, z. B. "-17,7 bis -15,0 °C". */
  minTemp: string
  /** Kurzname der Schutzstufe, z. B. "Deutlicher Schutz". */
  protection: string
  /** Einordnung in einem Satz. */
  summary: string
  /** Konkrete Massnahmen fuer ausgepflanzte Exoten. */
  measures: string[]
  /** Arten, die in dieser Zone mit dem beschriebenen Schutz draussen bleiben koennen. */
  plants: string[]
  /** Fuellfarbe der Karte. */
  color: string
}

export const zones: Record<ZoneId, Zone> = {
  '8b': {
    id: '8b',
    minTemp: '-9,4 bis -6,7 °C',
    protection: 'Leichter Schutz',
    summary:
      'Die mildesten Lagen im deutschsprachigen Raum. Winterharte Palmen kommen hier meist ohne feste Einhausung durch den Winter.',
    measures: [
      'Mulchschicht aus Laub oder Rindenhumus über dem Wurzelbereich',
      'Herz der Palme bei längerem Frost locker mit Vlies abdecken',
      'Vor allem auf Schutz gegen Winternässe achten, weniger gegen Kälte',
    ],
    plants: ['Trachycarpus fortunei', 'Chamaerops humilis', 'Musa basjoo', 'Butia odorata'],
    color: '#1f7a4d',
  },
  '8a': {
    id: '8a',
    minTemp: '-12,2 bis -9,5 °C',
    protection: 'Leichter Schutz',
    summary:
      'Sehr günstige Weinbau- und Rheinlagen. Hanfpalmen gelten hier als ausgepflanzt winterhart, brauchen aber Schutz in Kältewellen.',
    measures: [
      'Stamm und Herz ab etwa -8 °C mit Vlies oder Jute umwickeln',
      'Wurzelbereich dauerhaft mulchen',
      'Regenschirm oder Abdeckung gegen Dauernässe im Herzen',
    ],
    plants: [
      'Trachycarpus fortunei',
      'Chamaerops humilis',
      'Musa basjoo',
      'Eriobotrya japonica',
    ],
    color: '#2f9960',
  },
  '7b': {
    id: '7b',
    minTemp: '-14,9 bis -12,3 °C',
    protection: 'Mäßiger Schutz',
    summary:
      'Milde Tieflagen und Großstadtklima. Hanfpalmen bleiben draußen, benötigen aber jedes Jahr eine verlässliche Winterpackung.',
    measures: [
      'Wedel ab November locker zusammenbinden, Herz mit Stroh füllen',
      'Stamm mit Vlies oder Kokosmatte umwickeln',
      'Wurzelbereich 20 cm hoch mulchen, bei Kahlfrost zusätzlich abdecken',
    ],
    plants: ['Trachycarpus fortunei', 'Musa basjoo', 'Chamaerops humilis (geschützt)'],
    color: '#5bb573',
  },
  '7a': {
    id: '7a',
    minTemp: '-17,7 bis -15,0 °C',
    protection: 'Deutlicher Schutz',
    summary:
      'Der größte Teil des Binnenlands. Ausgepflanzte Palmen brauchen hier eine Einhausung, die mehrere Tage Dauerfrost abpuffert.',
    measures: [
      'Lichtdurchlässige Einhausung aus Noppenfolie oder Stegplatten',
      'Thermostatgesteuertes Heizkabel am Stamm und im Herz',
      'Wurzelbereich mit Laub und Reisig dick abdecken',
      'An frostfreien Tagen lüften, um Fäulnis zu vermeiden',
    ],
    plants: ['Trachycarpus fortunei (eingehaust)', 'Musa basjoo', 'Yucca rostrata'],
    color: '#8ecb8a',
  },
  '6b': {
    id: '6b',
    minTemp: '-20,5 bis -17,8 °C',
    protection: 'Starker Schutz',
    summary:
      'Mittelgebirgsnahe und alpine Tallagen. Auspflanzen gelingt nur mit beheizter Einhausung über den ganzen Winter.',
    measures: [
      'Feste, beheizte Einhausung über die gesamte Frostperiode',
      'Heizkabel mit Thermostat, zusätzlich Frostwächter bei großen Pflanzen',
      'Styroporplatte unter dem Wurzelbereich gegen Bodenfrost',
      'Empfindliche Arten besser im Kübel kultivieren',
    ],
    plants: ['Trachycarpus fortunei (beheizt)', 'Yucca rostrata', 'Opuntia-Arten'],
    color: '#bedd9b',
  },
  '6a': {
    id: '6a',
    minTemp: '-23,3 bis -20,6 °C',
    protection: 'Sehr starker Schutz',
    summary:
      'Raue Lagen mit langen Frostperioden. Für Palmen ist die Kübelkultur mit hellem Winterquartier die sicherere Wahl.',
    measures: [
      'Kübelkultur mit Überwinterung bei 5 bis 10 °C im hellen Raum',
      'Beim Auspflanzen dauerhaft beheizte Einhausung einplanen',
      'Windschutz an der Südseite von Gebäuden nutzen',
    ],
    plants: [
      'Kübelpalmen',
      'Yucca rostrata',
      'winterharte Opuntien',
      'Musa basjoo (Rhizomschutz)',
    ],
    color: '#e3e8a8',
  },
  '5b': {
    id: '5b',
    minTemp: '-26,1 bis -23,4 °C',
    protection: 'Kübelkultur empfohlen',
    summary:
      'Hochtäler und Alpenlagen mit strengen Wintern. Ausgepflanzte Palmen sind hier dauerhaft kaum zu halten.',
    measures: [
      'Palmen konsequent im Kübel kultivieren',
      'Frostfreies, helles Winterquartier bei 2 bis 8 °C',
      'Nur ausgesprochen harte Exoten wie Yucca oder Opuntia auspflanzen',
    ],
    plants: ['Kübelpalmen', 'Yucca rostrata', 'Opuntia fragilis'],
    color: '#f2e3b0',
  },
}

export const zoneOrder: ZoneId[] = ['8b', '8a', '7b', '7a', '6b', '6a', '5b']

/** Erste zwei Stellen der fuenfstelligen deutschen Postleitzahl. */
const dePrefixZones: Record<string, ZoneId> = {
  '01': '7a',
  '02': '6b',
  '03': '7a',
  '04': '7a',
  '06': '7a',
  '07': '6b',
  '08': '6b',
  '09': '6b',
  '10': '7b',
  '12': '7b',
  '13': '7b',
  '14': '7b',
  '15': '7a',
  '16': '7a',
  '17': '7a',
  '18': '7b',
  '19': '7a',
  '20': '8a',
  '21': '7b',
  '22': '8a',
  '23': '7b',
  '24': '7b',
  '25': '8a',
  '26': '8a',
  '27': '8a',
  '28': '8a',
  '29': '7a',
  '30': '7b',
  '31': '7a',
  '32': '7b',
  '33': '7a',
  '34': '7a',
  '35': '7a',
  '36': '6b',
  '37': '7a',
  '38': '7a',
  '39': '7a',
  '40': '8a',
  '41': '8a',
  '42': '7b',
  '44': '7b',
  '45': '8a',
  '46': '8a',
  '47': '8a',
  '48': '7b',
  '49': '7b',
  '50': '8a',
  '51': '7b',
  '52': '8a',
  '53': '8a',
  '54': '7b',
  '55': '8a',
  '56': '7b',
  '57': '7a',
  '58': '7b',
  '59': '7b',
  '60': '8a',
  '61': '7b',
  '63': '7b',
  '64': '8a',
  '65': '8a',
  '66': '7b',
  '67': '8a',
  '68': '8a',
  '69': '8a',
  '70': '7b',
  '71': '7b',
  '72': '7a',
  '73': '7a',
  '74': '7b',
  '75': '7a',
  '76': '8a',
  '77': '8a',
  '78': '6b',
  '79': '8a',
  '80': '7a',
  '81': '7a',
  '82': '6b',
  '83': '6b',
  '84': '7a',
  '85': '7a',
  '86': '7a',
  '87': '6b',
  '88': '7a',
  '89': '7a',
  '90': '7a',
  '91': '7a',
  '92': '6b',
  '93': '7a',
  '94': '6b',
  '95': '6b',
  '96': '7a',
  '97': '7b',
  '98': '6b',
  '99': '7a',
}

/** Erste zwei Stellen der vierstelligen oesterreichischen Postleitzahl. */
const atPrefixZones: Record<string, ZoneId> = {
  '10': '7b',
  '11': '7b',
  '12': '7b',
  '13': '7a',
  '20': '7a',
  '21': '7a',
  '22': '7a',
  '23': '7b',
  '24': '7b',
  '25': '7b',
  '26': '7a',
  '27': '6b',
  '28': '7a',
  '29': '7a',
  '30': '7a',
  '31': '7a',
  '32': '6b',
  '33': '7a',
  '34': '7a',
  '35': '6b',
  '36': '6b',
  '37': '6a',
  '38': '6a',
  '39': '6a',
  '40': '7a',
  '41': '6b',
  '42': '6b',
  '43': '7a',
  '44': '6b',
  '45': '7a',
  '46': '7a',
  '47': '6b',
  '48': '7a',
  '49': '6b',
  '50': '7a',
  '51': '6b',
  '52': '6a',
  '53': '6a',
  '54': '5b',
  '55': '6b',
  '56': '6a',
  '57': '6a',
  '58': '6a',
  '59': '5b',
  '60': '6b',
  '61': '6b',
  '62': '6a',
  '63': '6b',
  '64': '6a',
  '65': '6a',
  '66': '6a',
  '67': '6b',
  '68': '7a',
  '69': '6b',
  '70': '7b',
  '71': '7b',
  '72': '7b',
  '73': '7a',
  '74': '7a',
  '75': '7a',
  '76': '7a',
  '77': '7a',
  '78': '7a',
  '79': '7a',
  '80': '7a',
  '81': '7a',
  '82': '7a',
  '83': '7a',
  '84': '7a',
  '85': '6b',
  '86': '6a',
  '87': '6b',
  '88': '5b',
  '89': '6a',
  '90': '6b',
  '91': '6b',
  '92': '6b',
  '93': '6b',
  '94': '6a',
  '95': '7a',
  '96': '6b',
  '97': '6b',
  '98': '6b',
  '99': '6a',
}

export type City = {
  name: string
  postalCode: string
  country: Country
  /** Bundesland-ID der Kartenpfade, z. B. "nw" oder "vienna". */
  region: string
}

/**
 * Staedte fuer die Namenssuche. Die Postleitzahl ist jeweils eine zentrale PLZ
 * des Ortes und bestimmt die Zone.
 */
export const cities: City[] = [
  { name: 'Aachen', postalCode: '52062', country: 'DE', region: 'nw' },
  { name: 'Augsburg', postalCode: '86150', country: 'DE', region: 'by' },
  { name: 'Bamberg', postalCode: '96047', country: 'DE', region: 'by' },
  { name: 'Bayreuth', postalCode: '95444', country: 'DE', region: 'by' },
  { name: 'Berlin', postalCode: '10115', country: 'DE', region: 'be' },
  { name: 'Bielefeld', postalCode: '33602', country: 'DE', region: 'nw' },
  { name: 'Bochum', postalCode: '44787', country: 'DE', region: 'nw' },
  { name: 'Bonn', postalCode: '53111', country: 'DE', region: 'nw' },
  { name: 'Braunschweig', postalCode: '38100', country: 'DE', region: 'ni' },
  { name: 'Bremen', postalCode: '28195', country: 'DE', region: 'hb' },
  { name: 'Bremerhaven', postalCode: '27568', country: 'DE', region: 'hb' },
  { name: 'Chemnitz', postalCode: '09111', country: 'DE', region: 'sn' },
  { name: 'Cottbus', postalCode: '03046', country: 'DE', region: 'bb' },
  { name: 'Darmstadt', postalCode: '64283', country: 'DE', region: 'he' },
  { name: 'Dortmund', postalCode: '44135', country: 'DE', region: 'nw' },
  { name: 'Dresden', postalCode: '01067', country: 'DE', region: 'sn' },
  { name: 'Duisburg', postalCode: '47051', country: 'DE', region: 'nw' },
  { name: 'Düsseldorf', postalCode: '40213', country: 'DE', region: 'nw' },
  { name: 'Erfurt', postalCode: '99084', country: 'DE', region: 'th' },
  { name: 'Essen', postalCode: '45127', country: 'DE', region: 'nw' },
  { name: 'Flensburg', postalCode: '24937', country: 'DE', region: 'sh' },
  { name: 'Frankfurt am Main', postalCode: '60311', country: 'DE', region: 'he' },
  { name: 'Freiburg im Breisgau', postalCode: '79098', country: 'DE', region: 'bw' },
  { name: 'Gießen', postalCode: '35390', country: 'DE', region: 'he' },
  { name: 'Göttingen', postalCode: '37073', country: 'DE', region: 'ni' },
  { name: 'Hagen', postalCode: '58095', country: 'DE', region: 'nw' },
  { name: 'Halle (Saale)', postalCode: '06108', country: 'DE', region: 'st' },
  { name: 'Hamburg', postalCode: '20095', country: 'DE', region: 'hh' },
  { name: 'Hannover', postalCode: '30159', country: 'DE', region: 'ni' },
  { name: 'Heidelberg', postalCode: '69117', country: 'DE', region: 'bw' },
  { name: 'Heilbronn', postalCode: '74072', country: 'DE', region: 'bw' },
  { name: 'Ingolstadt', postalCode: '85049', country: 'DE', region: 'by' },
  { name: 'Jena', postalCode: '07743', country: 'DE', region: 'th' },
  { name: 'Karlsruhe', postalCode: '76133', country: 'DE', region: 'bw' },
  { name: 'Kassel', postalCode: '34117', country: 'DE', region: 'he' },
  { name: 'Kempten (Allgäu)', postalCode: '87435', country: 'DE', region: 'by' },
  { name: 'Kiel', postalCode: '24103', country: 'DE', region: 'sh' },
  { name: 'Koblenz', postalCode: '56068', country: 'DE', region: 'rp' },
  { name: 'Köln', postalCode: '50667', country: 'DE', region: 'nw' },
  { name: 'Konstanz', postalCode: '78462', country: 'DE', region: 'bw' },
  { name: 'Leipzig', postalCode: '04109', country: 'DE', region: 'sn' },
  { name: 'Lübeck', postalCode: '23552', country: 'DE', region: 'sh' },
  { name: 'Magdeburg', postalCode: '39104', country: 'DE', region: 'st' },
  { name: 'Mainz', postalCode: '55116', country: 'DE', region: 'rp' },
  { name: 'Mannheim', postalCode: '68159', country: 'DE', region: 'bw' },
  { name: 'Mönchengladbach', postalCode: '41061', country: 'DE', region: 'nw' },
  { name: 'München', postalCode: '80331', country: 'DE', region: 'by' },
  { name: 'Münster', postalCode: '48143', country: 'DE', region: 'nw' },
  { name: 'Nürnberg', postalCode: '90403', country: 'DE', region: 'by' },
  { name: 'Oldenburg', postalCode: '26122', country: 'DE', region: 'ni' },
  { name: 'Osnabrück', postalCode: '49074', country: 'DE', region: 'ni' },
  { name: 'Passau', postalCode: '94032', country: 'DE', region: 'by' },
  { name: 'Potsdam', postalCode: '14467', country: 'DE', region: 'bb' },
  { name: 'Regensburg', postalCode: '93047', country: 'DE', region: 'by' },
  { name: 'Rostock', postalCode: '18055', country: 'DE', region: 'mv' },
  { name: 'Saarbrücken', postalCode: '66111', country: 'DE', region: 'sl' },
  { name: 'Schwerin', postalCode: '19053', country: 'DE', region: 'mv' },
  { name: 'Siegen', postalCode: '57072', country: 'DE', region: 'nw' },
  { name: 'Stuttgart', postalCode: '70173', country: 'DE', region: 'bw' },
  { name: 'Trier', postalCode: '54290', country: 'DE', region: 'rp' },
  { name: 'Tübingen', postalCode: '72070', country: 'DE', region: 'bw' },
  { name: 'Ulm', postalCode: '89073', country: 'DE', region: 'bw' },
  { name: 'Wiesbaden', postalCode: '65183', country: 'DE', region: 'he' },
  { name: 'Wuppertal', postalCode: '42103', country: 'DE', region: 'nw' },
  { name: 'Würzburg', postalCode: '97070', country: 'DE', region: 'by' },
  { name: 'Amstetten', postalCode: '3300', country: 'AT', region: 'lower-austria' },
  { name: 'Baden bei Wien', postalCode: '2500', country: 'AT', region: 'lower-austria' },
  { name: 'Bregenz', postalCode: '6900', country: 'AT', region: 'vorarlberg' },
  { name: 'Bruck an der Mur', postalCode: '8600', country: 'AT', region: 'styria' },
  { name: 'Dornbirn', postalCode: '6850', country: 'AT', region: 'vorarlberg' },
  { name: 'Eisenstadt', postalCode: '7000', country: 'AT', region: 'burgenland' },
  { name: 'Feldkirch', postalCode: '6800', country: 'AT', region: 'vorarlberg' },
  { name: 'Graz', postalCode: '8010', country: 'AT', region: 'styria' },
  { name: 'Hallein', postalCode: '5400', country: 'AT', region: 'salzburg' },
  { name: 'Innsbruck', postalCode: '6020', country: 'AT', region: 'tyrol' },
  { name: 'Kitzbühel', postalCode: '6370', country: 'AT', region: 'tyrol' },
  { name: 'Klagenfurt', postalCode: '9020', country: 'AT', region: 'carinthia' },
  { name: 'Krems an der Donau', postalCode: '3500', country: 'AT', region: 'lower-austria' },
  { name: 'Kufstein', postalCode: '6330', country: 'AT', region: 'tyrol' },
  { name: 'Leoben', postalCode: '8700', country: 'AT', region: 'styria' },
  { name: 'Lienz', postalCode: '9900', country: 'AT', region: 'tyrol' },
  { name: 'Linz', postalCode: '4020', country: 'AT', region: 'upper-austria' },
  { name: 'Mödling', postalCode: '2340', country: 'AT', region: 'lower-austria' },
  { name: 'Neusiedl am See', postalCode: '7100', country: 'AT', region: 'burgenland' },
  { name: 'Salzburg', postalCode: '5020', country: 'AT', region: 'salzburg' },
  { name: 'Sankt Pölten', postalCode: '3100', country: 'AT', region: 'lower-austria' },
  { name: 'Steyr', postalCode: '4400', country: 'AT', region: 'upper-austria' },
  { name: 'Villach', postalCode: '9500', country: 'AT', region: 'carinthia' },
  { name: 'Wels', postalCode: '4600', country: 'AT', region: 'upper-austria' },
  { name: 'Wien', postalCode: '1010', country: 'AT', region: 'vienna' },
  { name: 'Wiener Neustadt', postalCode: '2700', country: 'AT', region: 'lower-austria' },
  { name: 'Wolfsberg', postalCode: '9400', country: 'AT', region: 'carinthia' },
  { name: 'Zell am See', postalCode: '5700', country: 'AT', region: 'salzburg' },
]

/** Vorherrschende Zone je Bundesland, nur fuer die Einfaerbung der Karte. */
export const regionZones: Record<string, ZoneId> = {
  bw: '7b',
  by: '7a',
  be: '7b',
  bb: '7a',
  hb: '8a',
  hh: '8a',
  he: '7b',
  ni: '7b',
  mv: '7a',
  nw: '8a',
  rp: '7b',
  sl: '7b',
  sn: '7a',
  st: '7a',
  sh: '7b',
  th: '6b',
  burgenland: '7b',
  carinthia: '6b',
  'lower-austria': '7a',
  salzburg: '6a',
  styria: '7a',
  tyrol: '6a',
  'upper-austria': '7a',
  vienna: '7b',
  vorarlberg: '6b',
}

export const regionNames: Record<string, string> = {
  bw: 'Baden-Württemberg',
  by: 'Bayern',
  be: 'Berlin',
  bb: 'Brandenburg',
  hb: 'Bremen',
  hh: 'Hamburg',
  he: 'Hessen',
  ni: 'Niedersachsen',
  mv: 'Mecklenburg-Vorpommern',
  nw: 'Nordrhein-Westfalen',
  rp: 'Rheinland-Pfalz',
  sl: 'Saarland',
  sn: 'Sachsen',
  st: 'Sachsen-Anhalt',
  sh: 'Schleswig-Holstein',
  th: 'Thüringen',
  burgenland: 'Burgenland',
  carinthia: 'Kärnten',
  'lower-austria': 'Niederösterreich',
  salzburg: 'Salzburg',
  styria: 'Steiermark',
  tyrol: 'Tirol',
  'upper-austria': 'Oberösterreich',
  vienna: 'Wien',
  vorarlberg: 'Vorarlberg',
}

export type LookupResult = {
  zone: Zone
  country: Country
  postalCode: string
  /** Ortsname, sofern die Eingabe ueber die Staedteliste aufgeloest wurde. */
  city?: string
  region?: string
}

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]/g, '')

const zoneForPostalCode = (postalCode: string, country: Country): Zone | null => {
  const table = country === 'DE' ? dePrefixZones : atPrefixZones
  const id = table[postalCode.slice(0, 2)]

  return id ? zones[id] : null
}

const regionForPostalCode = (postalCode: string, country: Country): string | undefined =>
  cities.find(
    (city) =>
      city.country === country && city.postalCode.slice(0, 2) === postalCode.slice(0, 2),
  )?.region

/** Loest eine Eingabe wie "50667", "A-1010" oder "Köln" in eine Zone auf. */
export function lookupZone(input: string): LookupResult | null {
  const raw = input.trim()

  if (!raw) return null

  const digits = raw.replace(/\D/g, '')
  const hasAustrianPrefix = /^(a|at)[\s-]/i.test(raw)

  if (digits.length >= 4) {
    const country: Country = hasAustrianPrefix || digits.length === 4 ? 'AT' : 'DE'
    const postalCode = country === 'AT' ? digits.slice(0, 4) : digits.slice(0, 5)
    const zone = zoneForPostalCode(postalCode, country)

    if (!zone) return null

    const match = cities.find(
      (city) => city.country === country && city.postalCode === postalCode,
    )

    return {
      zone,
      country,
      postalCode,
      city: match?.name,
      region: match?.region ?? regionForPostalCode(postalCode, country),
    }
  }

  const needle = normalize(raw)

  if (needle.length < 2) return null

  const match =
    cities.find((city) => normalize(city.name) === needle) ??
    cities.find((city) => normalize(city.name).startsWith(needle)) ??
    cities.find((city) => normalize(city.name).includes(needle))

  if (!match) return null

  const zone = zoneForPostalCode(match.postalCode, match.country)

  if (!zone) return null

  return {
    zone,
    country: match.country,
    postalCode: match.postalCode,
    city: match.name,
    region: match.region,
  }
}

/** Vorschlaege fuer die Eingabehilfe. */
export function suggestCities(input: string, limit = 6): City[] {
  const needle = normalize(input)

  if (needle.length < 2) return []

  return cities.filter((city) => normalize(city.name).includes(needle)).slice(0, limit)
}
