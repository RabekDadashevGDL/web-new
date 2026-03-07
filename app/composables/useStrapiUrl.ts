export function useStrapiUrl(path: string, params: Record<string, any> = {}) {
  const config = useRuntimeConfig()
  const route = useRoute()

  const isPreview = route.query.preview === 'true'

  // Strapi 5: status=draft | status=published
  const query = new URLSearchParams()

  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null) return
    query.set(k, String(v))
  })

  query.set('status', isPreview ? 'draft' : 'published')

  const qs = query.toString()
  return `${config.public.apiBase}${path}${qs ? `?${qs}` : ''}`
}