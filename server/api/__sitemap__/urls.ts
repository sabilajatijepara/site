import { defineSitemapEventHandler } from '#imports'
import { fetchCachedApi } from '../../utils/api-cache'

const CATEGORY_SLUGS = [
  'home-living',
  'cafe-resto',
  'structures',
  'institutions',
  'meja',
  'kursi',
]

export default defineSitemapEventHandler(async () => {
  let categoryUrls: any[] = []
  try {
    const { data: catRes }: any = await fetchCachedApi('categories')
    const categories = Array.isArray(catRes) ? catRes : []

    if (categories.length) {
      const seen = new Set<string>()
      categoryUrls = categories.flatMap((cat: any) => {
        const idSlug = cat.slug || cat.slug_en
        const enSlug = cat.slug_en || cat.slug
        if (!idSlug || !enSlug) return []
        const dedupeKey = `${enSlug}|${idSlug}`
        if (seen.has(dedupeKey)) return []
        seen.add(dedupeKey)

        return [
          {
            loc: `/categories/${enSlug}`,
            _sitemap: 'en-US',
            changefreq: 'weekly',
            priority: 0.8,
            alternatives: [
              { hreflang: 'id-ID', href: `https://sabilajati.com/id/categories/${idSlug}` },
              { hreflang: 'x-default', href: `https://sabilajati.com/categories/${enSlug}` },
            ],
          },
          {
            loc: `/id/categories/${idSlug}`,
            _sitemap: 'id-ID',
            changefreq: 'weekly',
            priority: 0.8,
            alternatives: [
              { hreflang: 'en-US', href: `https://sabilajati.com/categories/${enSlug}` },
              { hreflang: 'x-default', href: `https://sabilajati.com/categories/${enSlug}` },
            ],
          },
        ]
      })
    }
  } catch (err) {
    console.error('[sitemap] Failed to fetch categories:', err)
  }

  if (!categoryUrls.length) {
    categoryUrls = CATEGORY_SLUGS.flatMap((slug) => [
      {
        loc: `/categories/${slug}`,
        _sitemap: 'en-US',
        changefreq: 'weekly',
        priority: 0.8,
        alternatives: [
          { hreflang: 'id-ID', href: `https://sabilajati.com/id/categories/${slug}` },
          { hreflang: 'x-default', href: `https://sabilajati.com/categories/${slug}` },
        ],
      },
      {
        loc: `/id/categories/${slug}`,
        _sitemap: 'id-ID',
        changefreq: 'weekly',
        priority: 0.8,
        alternatives: [
          { hreflang: 'en-US', href: `https://sabilajati.com/categories/${slug}` },
          { hreflang: 'x-default', href: `https://sabilajati.com/categories/${slug}` },
        ],
      },
    ])
  }

  let productUrls: any[] = []
  try {
    const { data: res }: any = await fetchCachedApi('products')
    const products = res?.data || []

    productUrls = products.flatMap((product: any) => {
      const enSlug = product.slug_en || product.slug
      const idSlug = product.slug
      if (!enSlug || !idSlug) return []

      const lastmod = product.createdAt?._seconds
        ? new Date(product.createdAt._seconds * 1000).toISOString()
        : undefined

      return [
        {
          loc: `/products/${enSlug}`,
          lastmod,
          _sitemap: 'en-US',
          changefreq: 'weekly',
          priority: 0.7,
          alternatives: [
            { hreflang: 'id-ID', href: `https://sabilajati.com/id/products/${idSlug}` },
            { hreflang: 'x-default', href: `https://sabilajati.com/products/${enSlug}` },
          ],
        },
        {
          loc: `/id/products/${idSlug}`,
          lastmod,
          _sitemap: 'id-ID',
          changefreq: 'weekly',
          priority: 0.7,
          alternatives: [
            { hreflang: 'en-US', href: `https://sabilajati.com/products/${enSlug}` },
            { hreflang: 'x-default', href: `https://sabilajati.com/products/${enSlug}` },
          ],
        },
      ]
    })
  } catch (err) {
    console.error('[sitemap] Failed to fetch products:', err)
  }

  return [...categoryUrls, ...productUrls]
})
