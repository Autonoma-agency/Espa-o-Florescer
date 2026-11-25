<!--
  Jardim do hero: hastes crescem de baixo para cima, as folhas se abrem e
  as flores florescem em sequência. Depois, um balanço leve e contínuo.
-->
<script setup lang="ts">
import type { FlowerStyle, Point } from '~/utils/botanic'

interface Stem {
  p: Point[]
  stroke: string
  leaves: number[]
  flower?: FlowerStyle & { scale: number }
}

const BASE_Y = 520
const stems: Stem[] = [
  { p: [[190, BASE_Y], [180, 440], [90, 400], [96, 300]], stroke: '#87815f', leaves: [0.38, 0.62], flower: { petals: 8, shape: 'long', color: '#d2ae1d', center: '#ffe684', scale: 1.15 } },
  { p: [[230, BASE_Y], [236, 400], [150, 320], [170, 170]], stroke: '#b5b7a7', leaves: [0.3, 0.52], flower: { petals: 10, shape: 'long', color: '#ffe684', center: '#99801b', scale: 1.5 } },
  { p: [[275, BASE_Y], [262, 380], [322, 260], [300, 110]], stroke: '#b5b7a7', leaves: [0.24, 0.46, 0.68], flower: { petals: 6, shape: 'round', color: '#efe7d9', inner: '#dfd8c8', center: '#ffd21f', scale: 1.75 } },
  { p: [[252, BASE_Y], [258, 450], [226, 400], [234, 335]], stroke: '#b5b7a7', leaves: [0.5] },
  { p: [[320, BASE_Y], [330, 420], [400, 360], [392, 250]], stroke: '#b5b7a7', leaves: [0.4, 0.66], flower: { petals: 5, shape: 'round', color: '#ffd21f', center: '#efe7d9', scale: 1.35 } },
]

const garden = stems.map((stem, i) => {
  const delay = i * 170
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
onMounted(() => { timer = setTimeout(() => { on.value = true }, 1200) })
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <svg viewBox="40 0 410 540" class="block h-full w-auto max-w-full" :class="{ 'is-on': on }" fill="none" aria-hidden="true">
    <!-- Arco: a "janela" de onde o jardim cresce. -->
    <path class="bloom-arch" d="M150 520V155a125 125 0 0 1 250 0v365Z" fill="#5b5e3c" />

    <g v-for="(stem, i) in garden" :key="i" class="sway" :style="{ transformOrigin: `${stem.base[0]}px ${stem.base[1]}px`, animationDelay: `${-i * 1.3}s` }">
      <path class="bloom-stem" :d="stem.d" pathLength="1" :stroke="stem.stroke" stroke-width="2.5" stroke-linecap="round" :style="{ '--d': `${stem.delay}ms` }" />

      <g v-for="(leaf, j) in stem.leafItems" :key="j" :transform="`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotate}) scale(0.95)`">
        <path class="bloom-leaf" :d="LEAF_PATH" :fill="stem.stroke" :style="{ '--d': `${leaf.delay}ms` }" />
      </g>

      <g :transform="`translate(${stem.top[0]} ${stem.top[1]})`">
        <g v-if="stem.flower" :transform="`scale(${stem.flower.scale})`">
          <BotanicFlower v-bind="stem.flower" :delay="stem.delay + 1500" />
        </g>
        <!-- Haste sem flor: um botão ainda fechado. -->
        <g v-else class="bloom" :style="{ '--d': `${stem.delay + 1500}ms` }">
          <g transform="rotate(-20)"><path data-petal :d="PETAL_PATHS.long" fill="#ffd21f" style="--i: 0" /></g>
          <g transform="rotate(20)"><path data-petal :d="PETAL_PATHS.long" fill="#ffd21f" style="--i: 1" /></g>
          <path data-petal :d="PETAL_PATHS.long" fill="#ffe684" style="--i: 2" />
        </g>
      </g>
    </g>
  </svg>
</template>
