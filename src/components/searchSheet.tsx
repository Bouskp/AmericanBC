'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui/sheet'
import { meili, type ProductHit } from '@/lib/meili'

export function SearchSheet() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [hits, setHits] = useState<ProductHit[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [error, setError] = useState(false)
  const reqId = useRef(0)

  useEffect(() => {
    const id = ++reqId.current // invalide toute requête précédente encore en cours
    const term = q.trim()

    if (term.length < 2) {
      setHits([])
      setSearched(false)
      setError(false)
      setLoading(false)
      return
    }

    setLoading(true)
    const t = setTimeout(async () => {
      try {
        const r = await meili
          .index('abc_products')
          .search<ProductHit>(term, { limit: 8 })
        if (id !== reqId.current) return
        setHits(r.hits)
        setError(false)
      } catch {
        if (id !== reqId.current) return
        setHits([])
        setError(true)
      } finally {
        if (id === reqId.current) {
          setSearched(true)
          setLoading(false)
        }
      }
    }, 200)

    return () => clearTimeout(t)
  }, [q])

  function handleOpenChange(value: boolean) {
    setOpen(value)
    if (!value) setQ('')
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        <Button variant='ghost' size='icon' aria-label='Rechercher un produit'>
          <Search className='h-5 w-5' />
        </Button>
      </SheetTrigger>

      <SheetContent
        side='top'
        className='max-h-[85vh] overflow-y-auto'
        aria-describedby={undefined}
      >
        <SheetTitle className='sr-only'>Rechercher un produit</SheetTitle>

        <div className='mx-auto w-full max-w-2xl pt-6'>
          <div className='relative'>
            <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder='Rechercher un produit, une marque…'
              className='w-full rounded-md border bg-background py-3 pl-10 pr-10 text-base outline-none focus:ring-2 focus:ring-primary'
            />
            {loading && (
              <Loader2 className='absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground' />
            )}
          </div>

          <div className='mt-4'>
            {error && (
              <p className='py-6 text-center text-sm text-muted-foreground'>
                La recherche est momentanément indisponible.
              </p>
            )}

            {!error && searched && !loading && hits.length === 0 && (
              <p className='py-6 text-center text-sm text-muted-foreground'>
                Aucun produit trouvé pour « {q.trim()} ».
              </p>
            )}

            {hits.length > 0 && (
              <ul className='divide-y'>
                {hits.map((h) => (
                  <li key={h.id}>
                    <Link
                      href={`/produit/${h.slug}`}
                      onClick={() => handleOpenChange(false)}
                      className='flex items-center gap-4 py-3 hover:bg-muted/50'
                    >
                      <div className='relative h-14 w-14 shrink-0 overflow-hidden rounded bg-muted'>
                        {h.image && (
                          <Image
                            src={h.image}
                            alt=''
                            fill
                            sizes='56px'
                            className='object-cover'
                          />
                        )}
                      </div>
                      <div className='min-w-0 flex-1'>
                        <p className='truncate font-semibold'>{h.name}</p>
                        <p className='text-sm text-muted-foreground'>
                          {h.in_stock ? (h.brand ?? '') : 'Rupture de stock'}
                        </p>
                      </div>
                      <span className='shrink-0 font-bold'>
                        {h.price.toLocaleString('fr-FR')} FCFA
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
