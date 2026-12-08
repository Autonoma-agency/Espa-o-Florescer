<!--
  Chamada final para o WhatsApp ("Vamos conversar?"), no estilo do
  "Entry Point CTA" (21st.dev, ham7a311): o banner inteiro é um link só.
  Ao passar o mouse, o verde-oliva "floresce" a partir do ponto exato por onde
  o cursor entrou e, ao sair, escoa em direção ao ponto de saída. O título
  gigante inverte de cor ao longo da borda dessa varredura.

  Como funciona: o conteúdo é desenhado duas vezes, uma camada clara (base) e
  uma camada oliva por cima, recortada por um `clip-path: circle()`. O GSAP
  anima o raio do círculo; o centro é o ponto de entrada (para crescer) ou o
  de saída (para encolher).
-->
<script setup lang="ts">
// `light`: fundo da seção na areia clara (para páginas cujo corpo é claro).
const props = defineProps<{ block: { title: string, text: string, cta: { label: string, to: string, target?: string }, light?: boolean } }>()
const { data: common } = await useCommon()
const words = computed(() => splitEmphasis(props.block.title))

const link = ref<HTMLElement | null>(null)
const bloom = ref<HTMLElement | null>(null)
const state = { r: 0, x: 0, y: 0 }
let tween: gsap.core.Tween | null = null

function paint() {
  if (bloom.value) bloom.value.style.clipPath = `circle(${state.r}px at ${state.x}px ${state.y}px)`
}

// Ponto do evento dentro do banner (teclado: centro do banner).
function pointOf(e: MouseEvent | FocusEvent) {
  const box = link.value!.getBoundingClientRect()
  if (e instanceof MouseEvent) return { x: e.clientX - box.left, y: e.clientY - box.top, box }
  return { x: box.width / 2, y: box.height / 2, box }
}

// Raio que cobre o banner inteiro a partir de (x, y): até o canto mais longe.
function coverRadius(x: number, y: number, w: number, h: number) {
  return Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 2
}

function enter(e: MouseEvent | FocusEvent) {
  const { $gsap } = useNuxtApp()
  const { x, y, box } = pointOf(e)
  tween?.kill()
  // Já parcialmente coberto (entrou de novo no meio da saída): continua do
  // raio atual, mas recentra no novo ponto de entrada.
  Object.assign(state, { x, y, r: state.r > 0 ? Math.min(state.r, 40) : 0 })
  const r = coverRadius(x, y, box.width, box.height)
  if (prefersReducedMotion()) { state.r = r; paint(); return }
  tween = $gsap.to(state, { r, duration: 0.9, ease: 'power3.out', onUpdate: paint })
}

function leave(e: MouseEvent | FocusEvent) {
  const { $gsap } = useNuxtApp()
  const { x, y, box } = pointOf(e)
  tween?.kill()
  // Recentra no ponto de saída já cobrindo tudo e encolhe até ele.
  Object.assign(state, { x, y, r: coverRadius(x, y, box.width, box.height) })
  paint()
  if (prefersReducedMotion()) { state.r = 0; paint(); return }
  tween = $gsap.to(state, { r: 0, duration: 0.8, ease: 'power3.inOut', onUpdate: paint })
}

onBeforeUnmount(() => tween?.kill())
</script>

<template>
  <section class="px-page pb-28 pt-8 max-sm:pb-16" :class="block.light ? 'bg-sand-100' : 'bg-sand'">
    <!-- Eventos no wrapper (mesma caixa do link): ref de elemento, sem o componente NuxtLink no meio. -->
    <div ref="link" @mouseenter="enter" @mouseleave="leave" @focusin="enter" @focusout="leave">
    <NuxtLink
      :to="block.cta.to" :target="block.cta.target"
      class="group relative block overflow-hidden rounded-3xl border border-sun-200 bg-sun-50 focus-visible:outline-offset-4"
    >
      <!-- Camada base (clara) e camada oliva por cima, recortada pelo círculo. -->
      <div
        v-for="inv in [false, true]" :key="String(inv)"
        :ref="inv ? (el) => { bloom = el as HTMLElement } : undefined"
        :aria-hidden="inv ? 'true' : undefined"
        class="grid gap-10 px-12 py-16 md:gap-14 max-sm:px-6 max-sm:py-10"
        :class="inv ? 'pointer-events-none absolute inset-0 bg-olive-dark text-cream [clip-path:circle(0px_at_0_0)]' : 'text-ink'"
      >
        <h2 class="font-serif text-[clamp(3rem,9vw,9.5rem)] font-normal leading-[0.92] tracking-[-0.03em]">
          <span v-for="(w, i) in words" :key="i" :class="{ italic: w.em, [inv ? 'text-sun' : 'text-sun-deep']: w.em }">{{ w.word }}{{ i < words.length - 1 ? ' ' : '' }}</span>
        </h2>

        <div class="flex flex-wrap items-end justify-between gap-8">
          <div class="flex max-w-md flex-col gap-3">
            <p class="body-2" :class="inv ? 'text-cream/85' : 'text-bark'">{{ block.text }}</p>
            <p class="text-sm" :class="inv ? 'text-cream/70' : 'text-bark'">
              {{ common?.whatsapp.label }} · {{ common?.location }} · ou online
            </p>
          </div>
          <!-- Chamada como texto do próprio banner (sem cara de botão). -->
          <span
            class="inline-flex items-center gap-3 font-serif text-[clamp(1.5rem,2.4vw,2.25rem)] italic leading-none"
            :class="inv ? 'text-sun' : 'text-olive'"
          >
            {{ block.cta.label }}
            <span class="inline-block not-italic transition-transform duration-500 group-hover:translate-x-2">→</span>
          </span>
        </div>
      </div>
    </NuxtLink>
    </div>
  </section>
</template>
