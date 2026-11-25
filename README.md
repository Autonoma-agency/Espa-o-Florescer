# Estudo de arquitetura — landing de psicóloga (Espaço Florescer)

Reconstrução **da arquitetura e das técnicas** observadas em halodental.com, para fins de estudo.
Conteúdo, marca ("Aurora Dental"), logo e imagens são fictícios/originais. Nenhum texto, imagem,
fonte ou código do site original foi copiado.

## Rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Mapa: original → este projeto

| Original (observado) | Aqui |
| --- | --- |
| Nuxt 3 SSR + pré-render na Netlify | Nuxt 4 (`nitro.prerender`), `netlify.toml` |
| DatoCMS via GraphQL (`$query`), blocos `H*Record` com `__typename` | `server/data/cms.ts` + `/api/cms/[page]`, `BlockRenderer.vue` |
| Query global `commonQuery` (menu, rodapé, contato) | `/api/common` + `useCommon()` |
| Tailwind com tokens `--color-grey-*`, acento laranja | `app/assets/css/main.css` (`@theme`) |
| GSAP + ScrollTrigger + Lenis | `plugins/motion.client.ts`, `useReveal`, `FillTitle` |
| Loader preto inicial e transição de página | `PageLoader.vue`, `pageTransition` |

## Fora do escopo

- i18n EN/FR (o original usa `@nuxtjs/i18n` com `prefix_except_default`).
- Analytics (no original, PostHog e GTM estão no bundle mas desativados).
- Funil de reserva, newsletter e CRM: removidos; o contato é direto pelo WhatsApp.
