<!--
  "Prazer, sou a Katarine" (topo da página Sobre): foto à esquerda e, à
  direita, título e texto. No mobile empilha: foto em cima, texto embaixo.

  Moldura da foto (camadas, de trás para a frente):
  - um "sol" amarelo nascendo atrás do arco e uma grade de pontinhos;
  - o arco oliva com degradê e uma segunda linha de arco por dentro;
  - a foto recortada, com a cabeça passando do topo do arco;
  - o narciso da trepadeira no canto inferior esquerdo;
  - um cartão com a árvore da logo, nome e CRP.
  Parallax leve com o mouse.
-->
<script setup lang="ts">
defineProps<{
  block: {
    eyebrow?: string
    title: string
    paragraphs: string[]
    // `cut`: fração da altura da foto escondida embaixo (para cortar na
    // cintura uma foto de corpo inteiro). 0 = foto inteira.
    photo: { src: string, alt: string, cut?: number }
    cta?: { label: string, to: string, target?: string }
    // Bloco no topo da página: título vira o h1.
    h1?: boolean
  }
}>()
const { data: common } = await useCommon()
const el = ref<HTMLElement | null>(null)
const frame = ref<HTMLElement | null>(null)
useReveal(el)

onMounted(() => {
  if (prefersReducedMotion()) return
  const { $gsap } = useNuxtApp()
  const root = frame.value!
  // Parallax com o mouse nos wrappers [data-move]. (A entrada é o reveal
  // padrão do site, no bloco inteiro.)
  let off = () => {}
  if (window.matchMedia('(pointer: fine)').matches) {
    const movers = [...root.querySelectorAll<HTMLElement>('[data-move]')].map(m => ({
      k: Number(m.dataset.move),
      x: $gsap.quickTo(m, 'x', { duration: 1.2, ease: 'power3.out' }),
      y: $gsap.quickTo(m, 'y', { duration: 1.2, ease: 'power3.out' }),
    }))
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      movers.forEach(m => { m.x(nx * m.k); m.y(ny * m.k * 0.6) })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    off = () => window.removeEventListener('mousemove', onMove)
  }
  onBeforeUnmount(() => off())
})
</script>

<template>
  <!-- overflow-x-clip: os enfeites da moldura passam da borda no celular. -->
  <section ref="el" class="px-page grid items-center gap-16 overflow-x-clip bg-sand pb-24 pt-16 md:grid-cols-[4fr_6fr] lg:gap-24 max-sm:gap-10 max-sm:pb-16 max-sm:pt-8">
    <!-- z-index 0 (inline, vence a regra `main section > *`): a coluna da foto
         fica abaixo da trepadeira, para o narciso aparecer na frente da foto. -->
    <!-- No celular, foto um pouco menor: o título entra já na primeira tela. -->
    <div data-reveal class="relative mx-auto w-[min(100%,360px)] md:mx-0 max-sm:w-[76%]" style="z-index: 0">
      <div ref="frame" class="relative aspect-[4/5]">
        <!-- Sol nascendo atrás do arco. -->
        <div data-move="-14" class="absolute right-[-9%] top-[6%] w-[40%]">
          <div class="aspect-square rounded-full bg-[radial-gradient(circle_at_35%_35%,#ffe684,#ffd21f_55%,#ecbd00)] shadow-[0_0_60px_10px_rgba(255,210,31,.25)]" />
        </div>
        <!-- Grade de pontinhos. -->
        <div data-move="-8" class="absolute bottom-[16%] left-[-12%] w-[34%]">
          <div class="aspect-square bg-[radial-gradient(#5b5e3c_1.6px,transparent_1.8px)] bg-[length:14px_14px] opacity-40" />
        </div>

        <!-- Arco oliva com uma segunda linha de arco por dentro. -->
        <div data-move="5" class="absolute inset-x-0 bottom-0 top-[10%]">
          <div class="relative size-full overflow-hidden rounded-t-full bg-gradient-to-b from-[#6a6d46] to-olive-dark">
            <div class="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(255,210,31,.22),transparent)]" />
            <div class="absolute inset-[5%] bottom-[-2%] rounded-t-full border border-cream/25" />
          </div>
        </div>

        <!-- Foto: o clip corta só embaixo (na base do arco); a cabeça sai por cima. -->
        <div data-move="10" class="absolute inset-0">
          <div class="absolute inset-0 [clip-path:inset(-60%_-60%_0_-60%)]">
            <img
              :src="block.photo.src" :alt="block.photo.alt" loading="lazy"
              class="absolute bottom-0 left-1/2 w-auto max-w-none drop-shadow-[0_18px_30px_rgba(31,28,16,.3)]"
              :style="{ height: `${108 / (1 - (block.photo.cut ?? 0))}%`, translate: `-50% ${(block.photo.cut ?? 0) * 100}%` }"
            >
          </div>
        </div>

        <!-- Ponto de partida da trepadeira (ScrollVine): o narciso que desce
             pela página nasce aqui, no canto inferior esquerdo da foto. -->
        <!-- Na quina inferior esquerda do arco: a flor fica presa ao card e o
             cabo desce por baixo dele, sem passar por cima da foto. -->
        <span data-vine-start class="absolute bottom-0 left-0 size-px" aria-hidden="true" />

        <!-- Cartão com a árvore da logo, nome e CRP. -->
        <!-- No celular encosta na borda da moldura e encolhe, para caber na tela. -->
        <div data-move="22" class="absolute bottom-[8%] right-[-12%] max-sm:right-[-14%]">
          <div class="flex items-center gap-3 rounded-2xl bg-cream/95 py-3 pl-3 pr-5 shadow-[0_16px_32px_-10px_rgba(31,28,16,.4)] backdrop-blur max-sm:gap-2.5 max-sm:py-2.5 max-sm:pl-2.5 max-sm:pr-4">
            <span class="grid size-11 place-items-center rounded-xl bg-sun-100 max-sm:size-9">
              <img src="/logo-arvore.svg" alt="" class="h-8 w-auto max-sm:h-6">
            </span>
            <span class="leading-tight">
              <span class="block font-serif text-lg text-ink max-sm:text-base">{{ common?.professional ?? 'Katarine Santiago' }}</span>
              <span class="block text-xs text-bark">Psicóloga · {{ common?.crp }}</span>
            </span>
          </div>
        </div>
      </div>
    </div>

    <div>
      <p v-if="block.eyebrow" data-reveal class="eyebrow text-olive">{{ block.eyebrow }}</p>
      <FillTitle :text="block.title" :tag="block.h1 ? 'h1' : undefined" class="mt-4" />
      <div class="mt-8 flex max-w-xl flex-col gap-5">
        <p v-for="(p, i) in block.paragraphs" :key="i" data-reveal class="body-2 text-bark">{{ p }}</p>
      </div>
      <NuxtLink v-if="block.cta" data-reveal :to="block.cta.to" :target="block.cta.target" class="btn btn-primary mt-10">{{ block.cta.label }} →</NuxtLink>
    </div>
  </section>
</template>
