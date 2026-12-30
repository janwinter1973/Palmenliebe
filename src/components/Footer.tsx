import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import { CmsLink } from './Link'

export async function Footer() {
  const payload = await getPayload({ config: await config })
  const footer = await payload.findGlobal({ slug: 'footer', locale: 'de' })

  return (
    <footer className="border-palm-100 mt-16 border-t bg-white">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {footer.columns?.map((column, index) => (
          <div key={index}>
            <h2 className="mb-3 text-sm font-semibold tracking-wide uppercase">
              {column.title}
            </h2>
            <ul className="space-y-2">
              {column.links?.map((item, linkIndex) => (
                <li key={linkIndex}>
                  <CmsLink
                    className="text-palm-700 hover:text-palm-900 text-sm transition"
                    link={item.link}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-palm-100 border-t">
        <div className="text-palm-700 mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm">
          <p>{footer.copyright}</p>
          <ul className="flex gap-4">
            {footer.socialLinks?.map((social, index) => (
              <li key={index}>
                <a
                  className="hover:text-palm-900 transition"
                  href={social.url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {social.platform}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
