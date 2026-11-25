import { pages } from '../../data/cms'

// Faz o papel do endpoint GraphQL do CMS headless.
export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'page') ?? ''
  const page = pages[slug]
  if (!page) throw createError({ statusCode: 404, statusMessage: 'Página não encontrada' })
  return { page }
})
