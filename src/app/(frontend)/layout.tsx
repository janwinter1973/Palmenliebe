import React from 'react'
import './styles.css'

export const metadata = {
  description: 'Palmenliebe – Next.js, Payload 3 und MongoDB.',
  title: 'Palmenliebe',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="de">
      <body className="min-h-screen bg-palm-50 font-sans text-palm-900 antialiased">
        <main>{children}</main>
      </body>
    </html>
  )
}
