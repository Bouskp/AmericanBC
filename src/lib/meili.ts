import { Meilisearch } from 'meilisearch'

export const meili = new Meilisearch({
  host: process.env.NEXT_PUBLIC_MEILI_HOST!,
  apiKey: process.env.NEXT_PUBLIC_MEILI_SEARCH_KEY!,
})

export type ProductHit = {
  id: number
  name: string
  slug: string
  brand: string | null
  price: number
  in_stock: boolean
  image: string | null
}
