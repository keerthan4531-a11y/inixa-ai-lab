import { Product } from '../../types/product'
import { APK_CATALOG } from '../apks'
import { beatboxPro } from './beatbox-pro'
import { beatboxLite } from './beatbox-lite'
import { beatboxUltra } from './beatbox-ultra'
import { mytube } from './mytube'
import { mytube2 } from './mytube-2'
import { lumina } from './lumina'
import { liquidStream } from './liquid-stream'
import { clipster } from './clipster'
import { wikipediaInfopedia } from './wikipedia-infopedia'
import { inixaAi } from './inixa-ai'
import { pawpal } from './pawpal'

export type { Product }

// Enrich products with their audited APK releases and UI convenience fields
const rawProducts: Product[] = [
  beatboxPro,
  beatboxLite,
  beatboxUltra,
  mytube,
  mytube2,
  lumina,
  liquidStream,
  clipster,
  wikipediaInfopedia,
  inixaAi,
  pawpal,
]

export const ALL_PRODUCTS: Product[] = rawProducts.map((p) => {
  const apks = APK_CATALOG[p.id] || []
  const latestApk = apks.length > 0 ? apks[apks.length - 1] : null
  const version = latestApk ? latestApk.version : p.specs['Engine Version'] || 'v1.0'

  return {
    ...p,
    apks,
    version,
    description: p.detailedSummary || p.longDescription,
    highlights: p.techHighlights,
  }
})

export const PRODUCTS_BY_ID: Record<string, Product> = ALL_PRODUCTS.reduce(
  (acc, p) => {
    acc[p.id] = p
    acc[p.slug] = p
    if (p.id === 'wikipedia-app') {
      acc['wikipedia-infopedia'] = p
    }
    return acc
  },
  {} as Record<string, Product>,
)

export {
  beatboxPro,
  beatboxLite,
  beatboxUltra,
  mytube,
  mytube2,
  lumina,
  liquidStream,
  clipster,
  wikipediaInfopedia,
  inixaAi,
  pawpal,
}
