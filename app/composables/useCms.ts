// Busca uma página do "CMS" no SSR/prerender e aplica SEO,
// como o plugin `$query` (GraphQL) do site estudado fazia.
// O SEO é registrado antes do `await` (getters reativos): depois de um
// await o composable perde o contexto da instância Nuxt.
export function useCmsPage(slug: string) {
  const req = useFetch(`/api/cms/${slug}`, { key: `cms-${slug}` })
  const seo = () => req.data.value?.page.seo

  useSeoMeta({
    title: () => seo()?.title,
    description: () => seo()?.description,
    ogTitle: () => seo()?.title,
    ogDescription: () => seo()?.description,
  })

  return req
}

// Dados globais (menu, rodapé, contato), equivalentes à query `commonQuery`.
export function useCommon() {
  return useFetch('/api/common', { key: 'cms-common' })
}
