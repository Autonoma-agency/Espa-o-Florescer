<!--
  Foto da Kat no hero, numa moldura em arco (o motivo de arco do site):
  - arco oliva atrás dela, com a cabeça "saindo" pelo topo;
  - um arco só de contorno amarelo, deslocado, para dar profundidade;
  - selo redondo girando ("Psicóloga · CRP · TCC") e uma etiqueta
    "Presencial e online" flutuando.
  Entrada animada depois da cortina do PageLoader e parallax leve com o
  mouse (cada camada anda um pouco diferente). Ocupa a caixa do pai
  (altura), com a base da foto encostada embaixo.
-->
<script setup lang="ts">
const props = defineProps<{ src: string, alt: string, badge?: string, chip?: string }>()
const root = ref<HTMLElement | null>(null)
const badgeText = computed(() => props.badge ?? 'Psicóloga • CRP 06/109865 • TCC • ')

onMounted(() => {
  if (prefersReducedMotion()) return
  const { $gsap } = useNuxtApp()
  const el = root.value!
  const q = (s: string) => el.querySelector(s)
  const ctx = $gsap.context(() => {
    $gsap.timeline({ delay: 1.2, defaults: { ease: 'expo.out' } })
      .from(q('[data-arch]'), { scaleY: 0, transformOrigin: '50% 100%', duration: 1.2 })
      .from(q('[data-outline]'), { opacity: 0, x: -24, y: 24, duration: 1.2 }, 0.15)
      .from(q('[data-photo]'), { yPercent: 14, opacity: 0, duration: 1.3 }, 0.3)
      .from(q('[data-badge]'), { scale: 0, rotation: -120, duration: 1.1, ease: 'back.out(1.6)' }, 0.8)
      .from(q('[data-chip]'), { x: 40, opacity: 0, duration: 0.9 }, 1)
  }, el)

  // Parallax com o mouse: camadas de trás andam menos.
  let off = () => {}
  if (window.matchMedia('(pointer: fine)').matches) {
    // Wrappers *-move: o parallax mexe neles; a entrada anima o elemento de dentro.
    const layers = [['[data-outline-move]', -10], ['[data-arch-move]', 6], ['[data-photo-move]', 12], ['[data-badge-move]', 22], ['[data-chip-move]', 18]] as const
    const movers = layers.map(([s, k]) => ({ k, x: $gsap.quickTo(q(s), 'x', { duration: 1.2, ease: 'power3.out' }), y: $gsap.quickTo(q(s), 'y', { duration: 1.2, ease: 'power3.out' }) }))
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      movers.forEach(m => { m.x(nx * m.k); m.y(ny * m.k * 0.6) })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    off = () => window.removeEventListener('mousemove', onMove)
  }
  onBeforeUnmount(() => { off(); ctx.revert() })
})
</script>

<template>
  <div ref="root" class="relative aspect-[4/5] h-full">
    <!-- Contorno amarelo deslocado (profundidade). Wrapper -move: parallax; interno: entrada. -->
    <!-- (Sem classes de translate: o GSAP as zera ao animar; o deslocamento vem do inset.) -->
    <div data-outline-move class="absolute bottom-[2%] left-[12%] right-[-4%] top-[8%]">
      <div data-outline class="size-full rounded-t-full border-2 border-sun/70" />
    </div>

    <!-- Arco oliva atrás da foto. -->
    <div data-arch-move class="absolute inset-x-[6%] bottom-0 top-[14%]">
      <div data-arch class="size-full overflow-hidden rounded-t-full bg-gradient-to-b from-[#6a6d46] to-olive-dark">
        <!-- Brilho suave no topo do arco. -->
        <div class="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(255,210,31,.22),transparent)]" />
      </div>
    </div>

    <!-- Foto recortada: a cabeça passa do topo do arco. -->
    <div data-photo-move class="absolute inset-0">
      <div data-photo class="absolute inset-0 flex items-end justify-center">
        <img :src="src" :alt="alt" class="h-full w-auto max-w-none drop-shadow-[0_18px_30px_rgba(31,28,16,.35)]">
      </div>
    </div>

    <!-- Selo redondo girando. -->
    <div data-badge-move class="absolute left-[-6%] top-[30%] w-[30%]">
      <div data-badge class="relative aspect-square">
        <svg viewBox="0 0 100 100" class="size-full animate-[spin_22s_linear_infinite] motion-reduce:animate-none" aria-hidden="true">
          <circle cx="50" cy="50" r="49" fill="#ffd21f" />
          <defs><path id="badge-circle" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" /></defs>
          <text fill="#2a2a1c" font-size="8.6" font-weight="600" letter-spacing="1.6" style="text-transform: uppercase; font-family: inherit">
            <textPath href="#badge-circle">{{ badgeText }}</textPath>
          </text>
        </svg>
        <!-- Miolo fixo: uma florzinha. -->
        <svg viewBox="-20 -20 40 40" class="absolute inset-[30%] size-[40%]" aria-hidden="true">
          <g v-for="i in 6" :key="i" :transform="`rotate(${i * 60})`"><ellipse cx="0" cy="-9" rx="5" ry="9" fill="#5b5e3c" /></g>
          <circle r="5" fill="#f6eedf" />
        </svg>
      </div>
    </div>

    <!-- Etiqueta flutuando. -->
    <div data-chip-move class="absolute right-[-10%] top-[52%]">
      <div data-chip class="flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-xs font-semibold text-ink shadow-soft">
        <span class="size-2 rounded-full bg-[#7aa33a]" />
        {{ chip ?? 'Presencial e online' }}
      </div>
    </div>
  </div>
</template>
