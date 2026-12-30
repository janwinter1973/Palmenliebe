import { headers as getHeaders } from 'next/headers.js'
import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import './styles.css'

export default async function HomePage() {
  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const { user } = await payload.auth({ headers })

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-8 px-6 py-16 text-center">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        {user && 'email' in user ? `Willkommen zurück, ${user.email}` : 'Palmenliebe'}
      </h1>
      <p className="text-palm-700 text-lg">
        Next.js, Payload 3 und MongoDB – bereit zum Loslegen.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <a
          className="bg-palm-600 hover:bg-palm-700 rounded-full px-6 py-3 font-medium text-white transition"
          href={payloadConfig.routes.admin}
        >
          Zum Admin-Panel
        </a>
        <a
          className="border-palm-600 text-palm-700 hover:bg-palm-100 rounded-full border px-6 py-3 font-medium transition"
          href="https://payloadcms.com/docs"
          rel="noopener noreferrer"
          target="_blank"
        >
          Dokumentation
        </a>
      </div>
    </div>
  )
}
