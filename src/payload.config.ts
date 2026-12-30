import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { BlocksFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import sharp from 'sharp'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'

import { ClimateZones } from './blocks/ClimateZones'
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Header } from './globals/Header'
import { Home } from './globals/Home'
import { Footer } from './globals/Footer'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const isDev = process.env.NODE_ENV !== 'production'

const serverURL =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

/**
 * In der Entwicklung wechselt der Port haeufig. Steht der Dev-Server nicht auf dem
 * Port aus serverURL, verwirft Payload die Session als fremde Herkunft.
 */
const devOrigins = [3000, 3001, 3002, 3003].flatMap((port) => [
  `http://localhost:${port}`,
  `http://127.0.0.1:${port}`,
])

/**
 * Auf Vercel hat jede Preview-Bereitstellung eine eigene Domain. Fehlt sie in der
 * Liste, lehnt Payload Schreibzugriffe aus dem Admin als fremde Herkunft ab.
 */
const vercelOrigins = [process.env.VERCEL_PROJECT_PRODUCTION_URL, process.env.VERCEL_URL]
  .filter(Boolean)
  .map((host) => `https://${host}`)

const origins = isDev
  ? [...new Set([serverURL, ...devOrigins])]
  : [...new Set([serverURL, ...vercelOrigins])]

/**
 * Auf Vercel ist das Dateisystem schreibgeschuetzt, Uploads muessen deshalb in den
 * Blob-Store. Ohne Token (lokal) bleibt es beim Dateisystem unter /media.
 */
const blobToken = process.env.BLOB_READ_WRITE_TOKEN

export default buildConfig({
  serverURL,
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Pages],
  globals: [Home, Header, Footer],
  cors: origins,
  csrf: origins,
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      BlocksFeature({ blocks: [ClimateZones] }),
    ],
  }),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),
  localization: {
    locales: [
      { code: 'de', label: 'Deutsch' },
      { code: 'en', label: 'English' },
    ],
    fallback: true,
    defaultLocale: 'de',
  },
  plugins: [
    mcpPlugin({
      collections: {
        pages: {
          description: 'Inhaltsseiten der Palmenliebe-Website.',
          enabled: {
            create: true,
            delete: false,
            find: true,
            update: true,
          },
        },
        media: {
          description: 'Bilder und Dateien der Palmenliebe-Website.',
          enabled: {
            create: true,
            delete: false,
            find: true,
            update: true,
          },
        },
      },
    }),
    vercelBlobStorage({
      enabled: Boolean(blobToken),
      collections: { media: true },
      token: blobToken ?? '',
    }),
  ],
  sharp,
})
