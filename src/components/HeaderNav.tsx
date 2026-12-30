'use client'

import NextLink from 'next/link'
import React, { useState } from 'react'

import type { LinkData } from './Link'
import { CmsLink } from './Link'
import { Logo } from './Logo'

export function HeaderNav({ cta, navItems }: { cta?: LinkData; navItems: LinkData[] }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-5 lg:px-8">
        <NextLink aria-label="Zur Startseite" href="/">
          <Logo />
        </NextLink>

        <nav aria-label="Hauptnavigation" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item, index) => (
            <CmsLink
              className="text-palm-900 hover:text-palm-600 text-sm font-medium transition"
              key={index}
              link={item}
            />
          ))}
          {cta ? (
            <CmsLink
              className="bg-palm-600 hover:bg-palm-700 rounded-full px-5 py-2.5 text-sm font-medium text-white transition"
              link={cta}
            />
          ) : null}
        </nav>

        <button
          aria-controls="mobile-nav"
          aria-expanded={open}
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
          className="border-palm-100 text-palm-900 hover:bg-palm-50 flex h-11 w-11 items-center justify-center rounded-full border bg-white/70 transition lg:hidden"
          onClick={() => setOpen(!open)}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      <div
        className={`border-palm-100 overflow-hidden border-t bg-white transition-[max-height] duration-300 lg:hidden ${
          open ? 'max-h-96' : 'max-h-0 border-t-0'
        }`}
        id="mobile-nav"
      >
        <nav aria-label="Hauptnavigation mobil" className="flex flex-col px-5 py-2">
          {navItems.map((item, index) => (
            <CmsLink
              className="border-palm-100 text-palm-900 hover:text-palm-600 border-b py-3.5 text-base font-medium transition last:border-b-0"
              key={index}
              link={item}
              onClick={close}
            />
          ))}
          {cta ? (
            <CmsLink
              className="bg-palm-600 hover:bg-palm-700 my-4 rounded-full px-5 py-3 text-center text-sm font-medium text-white transition"
              link={cta}
              onClick={close}
            />
          ) : null}
        </nav>
      </div>
    </>
  )
}
