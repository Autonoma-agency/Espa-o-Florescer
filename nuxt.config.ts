import tailwindcss from '@tailwindcss/vite'

// Mesmo padrão do site estudado: Nuxt SSR com páginas pré-renderizadas
// (deploy estático na Netlify) e rotas de servidor que viram Functions.
export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },

  app: {
    pageTransition: { name: 'fade', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      // Nome do espaço primeiro: é o que aparece na aba, mesmo quando o título é cortado.
      titleTemplate: 'Espaço Florescer | %s',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#d8c3a0' },
      ],
      link: [
        // Árvore da logo como ícone da aba (sem isso o navegador pedia /favicon.ico
        // e mostrava o ícone em cache de outro projeto no mesmo localhost:3000).
        { rel: 'icon', type: 'image/svg+xml', href: '/logo-arvore.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..600,0..100;1,9..144,300..600,0..100&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap' },
      ],
    },
  },

  // Equivalente ao `public` config do original (lá: token do CMS, PostHog, GTM).
  runtimeConfig: {
    public: { siteUrl: 'http://localhost:3000' },
  },

  nitro: {
    prerender: { crawlLinks: true, routes: ['/'] },
  },
})
