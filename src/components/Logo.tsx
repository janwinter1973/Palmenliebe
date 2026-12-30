import React from 'react'

type Variant = 'dark' | 'light'

const palette = {
  dark: {
    disc: 'fill-palm-600/10',
    trunk: 'stroke-palm-700',
    fronds: 'stroke-palm-600',
    crown: 'fill-palm-700',
    ground: 'stroke-palm-500',
  },
  light: {
    disc: 'fill-white/15',
    trunk: 'stroke-white',
    fronds: 'stroke-palm-100',
    crown: 'fill-white',
    ground: 'stroke-palm-500',
  },
} satisfies Record<Variant, Record<string, string>>

export function LogoMark({
  className,
  variant = 'dark',
}: {
  className?: string
  variant?: Variant
}) {
  const colors = palette[variant]

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle className={colors.disc} cx="24" cy="24" r="23" />
      <path
        className={colors.trunk}
        d="M24 20c1.6 6.2 1.9 13.1 1.2 22"
        strokeLinecap="round"
        strokeWidth="2.6"
      />
      <g className={colors.fronds} strokeLinecap="round" strokeWidth="2.4">
        <path d="M24 19c-4.6-4.3-9.4-5-13.6-2.1" />
        <path d="M24 19c4.6-4.3 9.4-5 13.6-2.1" />
        <path d="M24 19c-2.7-5.6-6.6-8.3-11.4-8" />
        <path d="M24 19c2.7-5.6 6.6-8.3 11.4-8" />
        <path d="M24 19c-.3-4.6 1-8 3.9-10.4" />
      </g>
      <circle className={colors.crown} cx="24" cy="19.5" r="2.6" />
      <path
        className={colors.ground}
        d="M14 42c6.6-2.4 13.4-2.4 20 0"
        strokeLinecap="round"
        strokeWidth="2.2"
      />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className ?? ''}`}>
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="text-palm-900 text-xl font-semibold tracking-tight">Palmenliebe</span>
        <span className="text-palm-600 text-[0.65rem] font-medium tracking-[0.2em] uppercase">
          Mediterran gärtnern
        </span>
      </span>
    </span>
  )
}
