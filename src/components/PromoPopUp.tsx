'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import promoImage from '@/images/promo-abc-20.png'

// Changez cet identifiant à chaque nouvelle promo pour la réafficher
const PROMO_ID = 'promo-annuelle-2026-12'
const DELAY_MS = 1500

export default function PromoPopup() {
  const [open, setOpen] = useState(false)

  const close = useCallback(() => {
    setOpen(false)
    try {
      sessionStorage.setItem(PROMO_ID, '1')
    } catch {}
  }, [])

  // Ouverture différée, une seule fois par session
  useEffect(() => {
    try {
      if (sessionStorage.getItem(PROMO_ID)) return
    } catch {}
    const timer = setTimeout(() => setOpen(true), DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  // Échap pour fermer + blocage du scroll du site pendant l'affichage
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open, close])

  if (!open) return null

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-label='Promotion annuelle : -20 % sur tous les produits'
      onClick={close}
      className='fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4'
    >
      <div
        className='relative w-full max-w-sm sm:max-w-md'
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type='button'
          onClick={close}
          aria-label='Fermer'
          className='absolute -top-3 -right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform active:scale-90'
        >
          <X className='h-5 w-5' />
        </button>

        <Image
          src={promoImage}
          alt='Promotion annuelle : -20 % sur tous les produits de la boutique à partir du 5 décembre'
          width={1024}
          height={1536}
          sizes='(max-width: 640px) 90vw, 448px'
          className='mx-auto h-auto max-h-[85vh] w-auto rounded-2xl object-contain shadow-2xl'
        />
      </div>
    </div>
  )
}
