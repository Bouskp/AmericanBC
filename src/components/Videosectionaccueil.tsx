'use client'

import * as React from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'

type Video = {
  id: string
  title?: string
  /** URL du MP4 dans la médiathèque WordPress */
  link: string
  /** (Optionnel) URL d'une image de couverture envoyée aussi dans WordPress */
  thumbnail?: string
}

const videos: Video[] = [
  {
    id: '1',
    link: 'https://api.americansbeautycenter.com/wp-content/uploads/2026/11/snaptik_7703562268335738132_v3-1.mp4',
  },
  {
    id: '2',
    link: 'https://api.americansbeautycenter.com/wp-content/uploads/2026/11/snaptik_7704986200184081684_v3-1.mp4',
  },
  {
    id: '3',
    link: 'https://api.americansbeautycenter.com/wp-content/uploads/2026/11/snaptik_7706580715965517077_v3-1-1.mp4',
  },
  {
    id: '4',
    link: 'https://api.americansbeautycenter.com/wp-content/uploads/2026/11/snaptik_7706580715965517077_v3-2.mp4',
  },
  {
    id: '5',
    link: 'https://api.americansbeautycenter.com/wp-content/uploads/2026/11/snaptik_7705133096953285908_v3-1.mp4',
  },
]

export function HealthVideos() {
  const [active, setActive] = React.useState<Video | null>(null)
  const scrollerRef = React.useRef<HTMLDivElement>(null)

  const scrollByCard = (direction: 1 | -1) => {
    const el = scrollerRef.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    const step = card ? card.offsetWidth + 16 : el.clientWidth // 16 = gap-4
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <section className='container mx-auto px-4 py-12 bg-brand-red text-white rounded-lg shadow-lg'>
      <div className='flex items-center justify-between mb-6'>
        <h2 className='font-serif text-3xl md:text-4xl font-bold tracking-wide text-white'>
          VIDEOS EXPLICATIVES
        </h2>

        {/* Flèches visibles uniquement sur desktop */}
        <div className='hidden md:flex gap-2'>
          <button
            type='button'
            onClick={() => scrollByCard(-1)}
            aria-label='Précédent'
            className='h-10 w-10 rounded-full bg-white/90 text-black flex items-center justify-center hover:bg-white'
          >
            <ChevronLeft className='h-5 w-5' />
          </button>
          <button
            type='button'
            onClick={() => scrollByCard(1)}
            aria-label='Suivant'
            className='h-10 w-10 rounded-full bg-white/90 text-black flex items-center justify-center hover:bg-white'
          >
            <ChevronRight className='h-5 w-5' />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className='flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
      >
        {videos.map((video, index) => (
          <button
            key={video.id}
            type='button'
            onClick={() => setActive(video)}
            className='group shrink-0 snap-start basis-[75%] sm:basis-[45%] md:basis-[31%] lg:basis-[calc(25%-12px)] rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden text-left transition-shadow duration-300 hover:shadow-lg'
          >
            <div className='relative aspect-[3/4] overflow-hidden bg-muted'>
              {video.thumbnail ? (
                <Image
                  src={video.thumbnail}
                  alt={video.title ?? 'Miniature de la vidéo'}
                  fill
                  unoptimized
                  priority={index < 2}
                  sizes='(min-width: 1024px) 25vw, (min-width: 768px) 31vw, 75vw'
                  className='object-cover pointer-events-none'
                  draggable={false}
                />
              ) : (
                // Sans miniature : on affiche une image de la vidéo (0,5 s) ;
                // preload="metadata" ne télécharge que le début du fichier
                <video
                  src={`${video.link}#t=0.5`}
                  preload='metadata'
                  muted
                  playsInline
                  tabIndex={-1}
                  className='absolute inset-0 h-full w-full object-cover pointer-events-none'
                />
              )}
              <div className='absolute inset-0 bg-black/30 flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity'>
                <div className='w-16 h-16 rounded-full bg-white/90 flex items-center justify-center'>
                  <Play
                    className='h-8 w-8 text-primary ml-1'
                    fill='currentColor'
                  />
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Dialog open={!!active} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className='max-w-sm p-0 overflow-hidden bg-black border-0'>
          <DialogTitle className='sr-only'>
            {active?.title ?? 'Vidéo explicative'}
          </DialogTitle>
          {active && (
            <div className='aspect-[9/16] w-full'>
              <video
                key={active.id}
                src={active.link}
                poster={active.thumbnail}
                controls
                autoPlay
                playsInline
                preload='auto'
                className='h-full w-full object-contain bg-black'
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
