import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import { CmsLink } from './Link'
import { LogoMark } from './Logo'

export async function Footer() {
  const payload = await getPayload({ config: await config })
  const footer = await payload.findGlobal({ slug: 'footer', locale: 'de' })

  const year = new Date().getFullYear()
  const { contact } = footer

  return (
    <footer className="border-palm-100 text-palm-700 mt-20 border-t bg-stone-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-9 w-9 shrink-0" />
            <span className="text-palm-900 text-lg font-semibold">Palmenliebe</span>
          </div>
          {footer.tagline ? (
            <p className="mt-3 max-w-xs text-sm leading-relaxed">{footer.tagline}</p>
          ) : null}
        </div>

        <div className="text-sm">
          <h2 className="text-palm-900 font-semibold">Kontakt</h2>
          {contact?.email ? (
            <p className="mt-2">
              <a className="hover:text-palm-900" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </p>
          ) : null}
          {contact?.phone ? (
            <p className="mt-1">
              <a
                className="hover:text-palm-900"
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
              >
                {contact.phone}
              </a>
            </p>
          ) : null}
          {footer.socialLinks?.length ? (
            <ul className="mt-4 flex flex-wrap gap-4">
              {footer.socialLinks.map((social, index) => (
                <li key={index}>
                  <a
                    className="hover:text-palm-900"
                    href={social.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {social.platform}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {footer.legalLinks?.length ? (
          <nav aria-label="Rechtliches" className="flex flex-col items-start gap-2 text-sm">
            <h2 className="text-palm-900 font-semibold">Rechtliches</h2>
            {footer.legalLinks.map((item, index) => (
              <CmsLink className="hover:text-palm-900" key={index} link={item.link} />
            ))}
          </nav>
        ) : null}
      </div>

      <p className="border-palm-100 border-t py-5 text-center text-xs">© {year} Palmenliebe</p>
    </footer>
  )
}
