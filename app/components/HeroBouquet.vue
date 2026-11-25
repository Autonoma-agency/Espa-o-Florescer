<!--
  Buquê do hero: as hastes nascem atrás da foto (base em 300,600) e se abrem
  para os lados e para cima, florescendo em sequência. Pensado para ficar
  sobre o fundo oliva, então hastes e folhas usam tons claros.
-->
<script setup lang="ts">
import type { FlowerStyle, Point } from '~/utils/botanic'

interface Stem {
  p: Point[]
  stroke: string
  leaves: number[]
  flower?: FlowerStyle & { scale: number }
}

const LIGHT = '#d6d6b8'
const SOFT = '#b5b7a7'
const stems: Stem[] = [
  { p: [[270, 600], [250, 480], [120, 430], [40, 330]], stroke: SOFT, leaves: [0.55, 0.8], flower: { petals: 5, shape: 'round', color: '#ffd21f', center: '#f6eedf', scale: 1.5 } },
  { p: [[285, 600], [260, 420], [130, 300], [95, 170]], stroke: LIGHT, leaves: [0.5, 0.72], flower: { petals: 10, shape: 'long', color: '#ffe684', center: '#99801b', scale: 1.7 } },
  { p: [[295, 600], [290, 330], [200, 210], [205, 95]], stroke: SOFT, leaves: [0.62, 0.82], flower: { petals: 6, shape: 'round', color: '#efe7d9', inner: '#dfd8c8', center: '#ffd21f', scale: 1.9 } },
  { p: [[305, 600], [312, 300], [392, 200], [372, 70]], stroke: LIGHT, leaves: [0.7, 0.86], flower: { petals: 8, shape: 'long', color: '#ffd21f', center: '#ffe684', scale: 2.1 } },
  { p: [[310, 600], [330, 360], [440, 230], [470, 60]], stroke: SOFT, leaves: [0.66] },
  { p: [[315, 600], [340, 420], [480, 300], [515, 160]], stroke: LIGHT, leaves: [0.6, 0.8], flower: { petals: 6, shape: 'round', color: '#f6eedf', inner: '#ffe684', center: '#d2ae1d', scale: 1.6 } },
  { p: [[330, 600], [360, 480], [490, 440], [565, 345]], stroke: SOFT, leaves: [0.62, 0.84], flower: { petals: 8, shape: 'long', color: '#d2ae1d', center: '#ffe684', scale: 1.35 } },
]

const garden = stems.map((stem, i) => {
  const delay = i * 140
  return {
    ...stem,
    delay,
    d: cubicPath(stem.p),
    top: stem.p[3]!,
    base: stem.p[0]!,
    leafItems: stem.leaves.map((t, j) => {
      const at = cubicAt(stem.p, t)
      const side = (i + j) % 2 ? 1 : -1
      return { ...at, rotate: at.angle + side * 52, delay: delay + 500 + t * 900 }
    }),
  }
})

const on = ref(false)
let timer: ReturnType<typeof setTimeout>
// Espera a cortina do PageLoader subir.
onMounted(() => { timer = setTimeout(() => { on.value = true }, 1300) })
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <svg viewBox="0 0 600 600" class="block h-full w-full overflow-visible" :class="{ 'is-on': on }" fill="none" aria-hidden="true">
    <g v-for="(stem, i) in garden" :key="i" class="sway" :style="{ transformOrigin: `${stem.base[0]}px ${stem.base[1]}px`, animationDelay: `${-i * 1.1}s` }">
      <path class="bloom-stem" :d="stem.d" pathLength="1" :stroke="stem.stroke" stroke-width="3" stroke-linecap="round" :style="{ '--d': `${stem.delay}ms` }" />

      <g v-for="(leaf, j) in stem.leafItems" :key="j" :transform="`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotate}) scale(1.15)`">
        <path class="bloom-leaf" :d="LEAF_PATH" :fill="stem.stroke" :style="{ '--d': `${leaf.delay}ms` }" />
      </g>

      <g :transform="`translate(${stem.top[0]} ${stem.top[1]})`">
        <g v-if="stem.flower" :transform="`scale(${stem.flower.scale})`">
          <BotanicFlower v-bind="stem.flower" :delay="stem.delay + 1400" />
        </g>
        <!-- Haste sem flor: um botão ainda fechado. -->
        <g v-else class="bloom" transform="scale(1.3)" :style="{ '--d': `${stem.delay + 1400}ms` }">
          <g transform="rotate(-20)"><path data-petal :d="PETAL_PATHS.long" fill="#ffd21f" style="--i: 0" /></g>
          <g transform="rotate(20)"><path data-petal :d="PETAL_PATHS.long" fill="#ffd21f" style="--i: 1" /></g>
          <path data-petal :d="PETAL_PATHS.long" fill="#ffe684" style="--i: 2" />
        </g>
      </g>
    </g>
  </svg>
</template>
