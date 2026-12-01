import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { decode } from 'html-entities'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatHtmlString(input: string): string {
  const premierDecodage = decode(input || '')
  const htmlFinalInterpretable = decode(premierDecodage)
    .replace(/<br\s*\/?>/gi, '')
    .replace(/<hr\s*\/?>/gi, '')
    .replace(/<p>&nbsp;<\/p>/gi, '')
    .replace(/>\s+</g, '><')
    .trim()
  return htmlFinalInterpretable
}

export const mainLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'Boutique', href: '/boutique' },
  { label: 'Qui sommes-nous ?', href: '/contacts' },
]

export function presenterMontant(
  prix: string | number,
  devise?: string,
): string {
  const montant =
    typeof prix === 'string' ? parseFloat(prix.replace(',', '.')) : prix

  const options: Intl.NumberFormatOptions = devise
    ? { style: 'currency', currency: devise, minimumFractionDigits: 0 }
    : { minimumFractionDigits: 0 }

  return new Intl.NumberFormat('fr-FR', options).format(montant)
}

export function buildWhatsAppLink(message: string) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

const NAMED: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
}

export function decodeHtml(str: string): string {
  return str.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, e: string) => {
    if (e[0] === '#') {
      const code =
        e[1].toLowerCase() === 'x'
          ? parseInt(e.slice(2), 16)
          : parseInt(e.slice(1), 10)
      return String.fromCodePoint(code)
    }
    return NAMED[e.toLowerCase()] ?? match
  })
}
