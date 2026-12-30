import React from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import './styles.css'

export const metadata = {
  description: 'Palmenliebe – Next.js, Payload 3 und MongoDB.',
  title: 'Palmenliebe',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="de">
      <body className="bg-palm-50 text-palm-900 flex min-h-screen flex-col font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
