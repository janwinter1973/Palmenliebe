/**
 * Payload liefert absolute Media-URLs auf Basis der serverURL. Für next/image wird
 * daraus ein relativer Pfad, damit wechselnde Dev-Ports keine Rolle spielen.
 */
export function mediaSrc(url?: string | null): string | null {
  if (!url) return null
  if (url.startsWith('/')) return url

  try {
    const parsed = new URL(url)
    return `${parsed.pathname}${parsed.search}`
  } catch {
    return url
  }
}
