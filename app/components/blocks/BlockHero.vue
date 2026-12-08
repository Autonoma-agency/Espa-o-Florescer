<script setup lang="ts">
const props = defineProps<{
  block: {
    title: string
    subtitle?: string
    cta?: { label: string, to: string, target?: string }
    // Com `photo`, o hero vira o cartão oliva com foto e buquê (home).
    // Sem `src`, mostra um espaço reservado até a foto chegar.
    photo?: { src?: string, alt: string }
    eyebrow?: string
    secondaryCta?: { label: string, to: string, target?: string }
    // Com `backdrop`, o hero ocupa a largura toda: imagem de fundo (parede +
    // chão, 16:9) e, à direita, o buquê (`bouquet`, recorte com transparência)
    // ou a árvore da logo crescendo (`tree: true`, LogoTreeGrow só com a árvore)
    // ou a foto da Kat em moldura (`portrait`, HeroPortrait).
    backdrop?: string
    portrait?: { src: string, alt: string }
    bouquet?: string
    tree?: boolean
    // Com `gallery`, o hero mostra o copy em cima e as fotos em acordeão
    // horizontal embaixo (HeroGallery). Usado no Atendimento.
    gallery?: { src: string, alt: string, caption?: string }[]
  }
}>()
const el = ref<HTMLElement | null>(null)
const words = computed(() => splitEmphasis(props.block.title))

onMounted(() => {
  const { $gsap } = useNuxtApp()
  if (prefersReducedMotion()) return
  const ctx = $gsap.context(() => {
    // Título sobe palavra a palavra de trás de uma máscara; o resto entra em seguida.
    $gsap.timeline({ delay: 1.15, defaults: { ease: 'expo.out' } })
      .from('[data-hero-card]', { y: 40, opacity: 0, duration: 1.2 }, 0)
      .from('[data-hero-photo]', { y: 60, opacity: 0, duration: 1.4 }, 0.15)
      .from('[data-hero-word]', { yPercent: 115, rotate: 5, duration: 1.3, stagger: 0.07 }, 0.2)
      .from('[data-hero-fade]', { y: 24, opacity: 0, duration: 1.1, stagger: 0.12 }, '-=0.9')
    // Parallax leve do visual.
    $gsap.to('[data-hero-visual]', {
      yPercent: 8, ease: 'none',
      scrollTrigger: { trigger: el.value, start: 'top top', end: 'bottom top', scrub: true },
    })
  }, el.value!)
  onBeforeUnmount(() => ctx.revert())
})
</script>

<template>
  <!--
    Hero de ponta a ponta, por baixo do header. O fundo (16:9) tem parede
    oliva em cima e chão bege embaixo; o chão ocupa 29,6% da altura. O
    buquê vem da mesma imagem 16:9. No desktop o fundo fica preso na base do hero com a
    proporção original (altura 56.25vw), então o chão mede sempre
    0.296 × 56.25vw = 16.65vw. O hero é um grid de 2 linhas: o copy na de
    cima (cresce se precisar, sem invadir o header) e os CTAs na de baixo,
    com a altura exata do chão. Se o hero passar da altura do fundo, o topo
    se funde na cor da parede. Abaixo de lg, empilha: copy no verde, fundo
    com o buquê, CTAs numa faixa bege da cor do chão.
  -->
  <section
    v-if="block.backdrop" ref="el"
    class="relative -mt-[72px] flex flex-col overflow-hidden bg-[#45402a] text-cream lg:grid lg:min-h-[min(56.25vw,100svh)] lg:grid-rows-[1fr_16.65vw]"
  >
    <!-- Desktop: copy e CTAs recuados (9.6vw) e com o título menor, num bloco mais compacto. -->
    <div class="px-page relative z-10 pb-10 pt-[calc(72px+2.5rem)] lg:self-end lg:pb-[clamp(1.75rem,3vw,3.25rem)] lg:pt-[calc(72px+2rem)] lg:pl-[max(9.6vw,calc((100%-1200px)/2))] lg:pr-0">
      <p v-if="block.eyebrow" data-hero-fade class="eyebrow text-sun">{{ block.eyebrow }}</p>
      <h1 class="h1 mt-4 max-w-[12ch] text-cream lg:!text-[clamp(2.75rem,4.3vw,4.5rem)]">
        <template v-for="(w, i) in words" :key="i">
          <span class="-mx-[0.08em] -mb-[0.14em] inline-block overflow-hidden px-[0.08em] pb-[0.14em] align-bottom">
            <span data-hero-word class="inline-block origin-bottom-left" :class="{ 'italic text-sun': w.em }">{{ w.word }}</span>
          </span>{{ ' ' }}
        </template>
      </h1>
      <!-- lg: 38vw para o texto não passar por baixo do selo girando da foto (notebooks 1280×800). -->
      <p data-hero-fade class="body-2 mt-6 max-w-md text-cream/85 lg:max-w-[min(34rem,38vw)] max-sm:mt-5 max-sm:text-base max-sm:leading-relaxed">{{ block.subtitle }}</p>
      <!-- Abaixo de lg, os CTAs vêm logo depois do texto (na primeira tela),
           sobre o verde; no desktop ficam na faixa do chão, mais abaixo. -->
      <div data-hero-fade class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 lg:hidden">
        <NuxtLink v-if="block.cta" :to="block.cta.to" :target="block.cta.target" class="btn btn-warm">{{ block.cta.label }} →</NuxtLink>
        <NuxtLink v-if="block.secondaryCta" :to="block.secondaryCta.to" :target="block.secondaryCta.target" class="font-medium leading-none text-cream underline decoration-sun decoration-2 underline-offset-8 transition-colors hover:text-sun">
          {{ block.secondaryCta.label }} →
        </NuxtLink>
      </div>
    </div>

    <!-- Fundo + buquê. No desktop fica atrás de tudo, preso na base do hero.
         z-0: fica abaixo da camada da trepadeira (z-[1]), para a flor que
         desce com o scroll aparecer por cima do fundo. -->
    <div class="relative z-0 aspect-square overflow-hidden sm:aspect-[16/11] lg:absolute lg:inset-x-0 lg:bottom-0 lg:aspect-video lg:w-full">
      <img :src="block.backdrop" alt="" class="pointer-events-none absolute inset-0 size-full object-cover object-[80%_100%]">
      <!-- Funde o topo do fundo na cor da parede. -->
      <div class="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#45402a] to-transparent lg:h-28" />
      <!-- Buquê recortado (lado direito da imagem 16:9 original): mesma altura do fundo, preso à direita. -->
      <!-- Foto da Kat numa moldura em arco (HeroPortrait), com a base no fim do hero. -->
      <div v-if="block.portrait" class="pointer-events-none absolute bottom-0 right-[6%] h-[86%] lg:right-[9%] lg:max-h-[calc(100svh-96px)] max-lg:right-1/2 max-lg:h-[94%] max-lg:translate-x-1/2">
        <HeroPortrait :src="block.portrait.src" :alt="block.portrait.alt" />
      </div>
      <!-- Árvore da logo crescendo, à direita, com a base do tronco no fim do hero.
           Começa quando a cortina do PageLoader sobe (delay). -->
      <div v-else-if="block.tree" class="pointer-events-none absolute bottom-0 right-[4%] aspect-square h-[84%] lg:max-h-[calc(100svh-104px)] max-lg:right-1/2 max-lg:h-[90%] max-lg:translate-x-1/2 lg:right-[2%]">
        <LogoTreeGrow tree-only contain :delay="1.2" :duration="2.6" />
      </div>
      <img v-else-if="block.bouquet" data-hero-photo :src="block.bouquet" alt="" class="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-none">
      <!-- Ponto de partida da flor que desce com o scroll (ScrollVine lê o centro
           deste elemento): onde ficava a florzinha solta do buquê original:
           centro na borda esquerda, metade da flor fica fora da tela. -->
      <span data-vine-start class="absolute left-0 top-[55%] size-0 lg:top-[68.2%]" />
    </div>

    <div class="px-page relative z-10 bg-[#ecdfc9] py-8 max-lg:hidden lg:bg-transparent lg:pb-0 lg:pt-[clamp(1.5rem,3.4vw,3rem)] lg:pl-[max(9.6vw,calc((100%-1200px)/2))] lg:pr-0">
      <!-- Animação no grupo, não nos botões: o .btn tem transição de transform. -->
      <div data-hero-fade class="flex flex-wrap items-center gap-x-8 gap-y-4">
        <NuxtLink v-if="block.cta" :to="block.cta.to" :target="block.cta.target" class="btn btn-warm">{{ block.cta.label }} →</NuxtLink>
        <NuxtLink v-if="block.secondaryCta" :to="block.secondaryCta.to" :target="block.secondaryCta.target" class="font-medium leading-none text-ink underline decoration-sun-strong decoration-2 underline-offset-8 transition-colors hover:text-olive">
          {{ block.secondaryCta.label }} →
        </NuxtLink>
      </div>
    </div>
  </section>

  <!-- Cartão oliva: copy à esquerda, foto à direita, flores saindo por trás dela. -->
  <section v-else-if="block.photo" ref="el" class="relative overflow-x-clip bg-sand pb-12 pt-2 md:pb-16 md:pt-3">
    <div class="px-page">
      <div data-hero-card class="relative grid items-end gap-4 overflow-hidden rounded-[2rem] bg-olive px-6 pt-12 text-cream sm:px-10 md:min-h-[min(74dvh,640px)] md:grid-cols-[1.15fr_1fr] md:gap-8 md:px-14 md:pt-0">
        <div class="relative z-10 self-center md:py-16">
          <h1 class="h1 max-w-[12ch] text-cream">
            <template v-for="(w, i) in words" :key="i">
              <span class="-mx-[0.08em] -mb-[0.14em] inline-block overflow-hidden px-[0.08em] pb-[0.14em] align-bottom">
                <span data-hero-word class="inline-block origin-bottom-left" :class="{ 'italic text-sun': w.em }">{{ w.word }}</span>
              </span>{{ ' ' }}
            </template>
          </h1>
          <p data-hero-fade class="body-2 mt-8 max-w-md text-sage-light">{{ block.subtitle }}</p>
          <NuxtLink v-if="block.cta" data-hero-fade :to="block.cta.to" :target="block.cta.target" class="btn btn-warm mt-10">{{ block.cta.label }} →</NuxtLink>
        </div>

        <!-- pt reserva o espaço das flores acima da foto, dentro do cartão. -->
        <div data-hero-visual class="relative mt-16 flex justify-center self-end md:mt-0 md:pt-28">
          <div data-hero-photo class="relative w-[min(60%,260px)] md:w-[min(100%,380px)]">
            <!-- Ordem de camadas: arco, flores, foto. -->
            <div v-if="block.photo.src" class="absolute inset-0 rounded-t-full bg-olive-dark" />
            <div class="pointer-events-none absolute bottom-0 left-1/2 aspect-square w-[150%] -translate-x-1/2">
              <HeroBouquet />
            </div>
            <!-- Foto recortada (fundo transparente): fica na frente do arco e a cabeça passa do topo. -->
            <div v-if="block.photo.src" class="relative aspect-[4/5] w-full">
              <img
                :src="block.photo.src" :alt="block.photo.alt"
                class="absolute bottom-0 left-1/2 h-[110%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
              >
            </div>
            <div v-else class="relative flex aspect-[4/5] w-full flex-col items-center justify-end gap-3 rounded-t-full bg-olive-dark pb-10 text-sage-light" role="img" :aria-label="block.photo.alt">
              <svg viewBox="0 0 120 140" class="w-1/2 opacity-60" fill="currentColor" aria-hidden="true">
                <circle cx="60" cy="42" r="28" />
                <path d="M8 140c0-34 23-58 52-58s52 24 52 58Z" />
              </svg>
              <span class="text-xs uppercase tracking-[0.2em]">Foto da Katarine</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Galeria de fotos do consultório: embaixo do copy no mobile, à direita no desktop
       (a foto aberta mostra a foto inteira, em pé, então precisa de altura). -->
  <section v-else-if="block.gallery?.length" ref="el" class="relative overflow-x-clip bg-sand-100 pb-20 pt-4 md:pb-28 md:pt-8 lg:pt-6">
    <!-- Copy centrado na altura da galeria (preso embaixo, parecia caído). -->
    <div class="px-page lg:grid lg:grid-cols-[1fr_min(58vw,780px)] lg:items-center lg:gap-12">
      <div class="flex flex-col gap-y-8">
        <h1 class="h1 max-w-[13ch] text-ink">
          <template v-for="(w, i) in words" :key="i">
            <span class="-mx-[0.08em] -mb-[0.14em] inline-block overflow-hidden px-[0.08em] pb-[0.14em] align-bottom">
              <span data-hero-word class="inline-block origin-bottom-left" :class="{ 'italic text-sun-deep': w.em }">{{ w.word }}</span>
            </span>{{ ' ' }}
          </template>
        </h1>
        <div v-if="block.subtitle || block.cta" class="max-w-md">
          <p v-if="block.subtitle" data-hero-fade class="body-2 text-bark">{{ block.subtitle }}</p>
          <NuxtLink v-if="block.cta" data-hero-fade :to="block.cta.to" :target="block.cta.target" class="btn btn-warm mt-8">{{ block.cta.label }} →</NuxtLink>
        </div>
      </div>
      <div class="mt-6 md:mt-8 lg:mt-0">
        <HeroGallery :photos="block.gallery" />
      </div>
    </div>
  </section>

  <section v-else ref="el" class="relative flex min-h-[calc(100dvh-72px)] flex-col justify-end overflow-hidden bg-sand">
    <div
      data-hero-visual
      class="pointer-events-none mr-[-2%] mt-6 h-[min(46dvh,400px)] self-end md:absolute md:bottom-28 md:right-[max(2.5rem,calc((100%-1200px)/2))] md:mr-0 md:mt-0 md:h-[min(68dvh,660px)]"
    >
      <HeroGarden />
    </div>

    <div class="px-page relative z-10 w-full pb-16 pt-8 md:pt-24">
      <h1 class="h1 max-w-[13ch] text-ink">
        <template v-for="(w, i) in words" :key="i">
          <span class="-mx-[0.08em] -mb-[0.14em] inline-block overflow-hidden px-[0.08em] pb-[0.14em] align-bottom">
            <span data-hero-word class="inline-block origin-bottom-left" :class="{ 'italic text-sun-deep': w.em }">{{ w.word }}</span>
          </span>{{ ' ' }}
        </template>
      </h1>
      <div class="mt-8 flex flex-wrap items-end justify-between gap-6">
        <p data-hero-fade class="body-2 max-w-lg text-bark">{{ block.subtitle }}</p>
        <NuxtLink v-if="block.cta" data-hero-fade :to="block.cta.to" :target="block.cta.target" class="btn btn-warm">{{ block.cta.label }} →</NuxtLink>
      </div>
    </div>
  </section>
</template>
