'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Plus, Ban, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCartStore } from '../../../store/useCartStore'

interface ProductCardProps {
  id: string
  name: string
  price: string
  slug: string
  imageUrl: string
  category?: string
  inStock?: boolean
  regularPrice?: string
  onSale?: boolean
}

export function ProductCard2({
  id,
  name,
  price,
  slug,
  imageUrl,
  category,
  inStock = true,
  onSale = false,
  regularPrice,
}: ProductCardProps) {
  console.log(regularPrice)

  const addItem = useCartStore((state) => state.addItem)
  const current = Number(price)
  const regular = Number(regularPrice)
  const hasDiscount = onSale && regular > current
  const percent = hasDiscount ? Math.round((1 - current / regular) * 100) : 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault() // Évite de déclencher le lien de la carte lors du clic sur le bouton
    if (!inStock) return // Sécurité : aucun ajout si rupture de stock
    addItem({
      id,
      name,
      price: Number(price),
      slug,
      imageUrl,
      category,
    })
  }

  return (
    <div className='group relative flex flex-col bg-white border border-transparent rounded-lg transition-all duration-300 text-left'>
      {/* ─── ZONE IMAGE ─── */}
      <Link
        href={`/produit/${slug}`}
        className='relative aspect-[4/5] w-full overflow-hidden border border-gray-100 rounded-none'
      >
        <Image
          src={imageUrl}
          alt={name}
          fill
          sizes='(max-width: 768px) 50vw, 25vw'
          className={`object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-[1.02] ${
            !inStock ? 'opacity-50 ' : ''
          }`}
        />

        {/* Icône de rupture de stock */}
        {!inStock && (
          <span
            title='Rupture de stock'
            aria-label='Rupture de stock'
            className='absolute left-2 top-2 flex items-center justify-center bg-black p-1.5 text-white'
          >
            <Ban className='h-4 w-4' aria-hidden />
          </span>
        )}

        {/* Badge de promotion */}
        {hasDiscount && inStock && (
          <span className='absolute right-2 top-2 bg-brand-red-dark px-2 py-1 text-[11px] font-sans font-medium tracking-wider text-white'>
            -{percent}%
          </span>
        )}

        {/* BOUTON D'AJOUT (desktop) */}
        <div className='absolute inset-x-3 bottom-3 hidden md:block'>
          <Button
            size='sm'
            variant='default'
            onClick={handleAddToCart}
            disabled={!inStock}
            className='w-full h-9 rounded-none bg-black/90 hover:bg-black text-white text-[11px] font-sans font-light uppercase tracking-[0.14em] transition-colors gap-1.5 shadow-sm disabled:bg-gray-300 disabled:text-gray-500 disabled:hover:bg-gray-300 disabled:cursor-not-allowed'
          >
            {inStock && <Plus className='h-3.5 w-3.5' />}
            {inStock ? 'Ajouter au panier' : 'Indisponible'}
          </Button>
        </div>
      </Link>

      {/* ─── MÉTADONNÉES ET DÉTAILS ─── */}
      <div className='pt-4 px-4 flex flex-col flex-1 justify-between'>
        <div className='space-y-2'>
          {category && (
            <p className='text-[12px] font-sans font-light uppercase tracking-[0.14em] text-gray-400'>
              {category}
            </p>
          )}

          <h3 className='font-serif text-sm md:text-base font-bold text-black tracking-wide leading-tight lowercase first-letter:uppercase transition-colors line-clamp-2'>
            <Link href={`/produit/${slug}`}>{name}</Link>
          </h3>
        </div>

        {/* Prix et bouton d'action mobile */}
        <div className='flex flex-col md:flex-row md:items-baseline md:gap-2'>
          <span
            className={`font-sans text-xs md:text-base font-bold ${inStock ? 'text-brand-red-dark' : 'text-gray-400'}`}
          >
            {current.toLocaleString()} FCFA
          </span>
          {hasDiscount && inStock && (
            <span className='font-sans text-[11px] md:text-sm text-gray-400 line-through'>
              {regular.toLocaleString()} FCFA
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
