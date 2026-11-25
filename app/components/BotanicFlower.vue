<!--
  Flor em SVG (usar dentro de um <svg>). Nasce fechada e abre pétala a pétala
  quando um ancestral recebe a classe `is-on` (ver "Botânica" no main.css).
-->
<script setup lang="ts">
const props = withDefaults(defineProps<{
  petals?: number
  shape?: keyof typeof PETAL_PATHS
  color: string
  center: string
  inner?: string
  delay?: number
}>(), { petals: 8, shape: 'long', delay: 0 })

const step = computed(() => 360 / props.petals)
</script>

<template>
  <g class="bloom" :style="{ '--d': `${delay}ms` }">
    <g v-for="i in petals" :key="i" :transform="`rotate(${(i - 1) * step})`">
      <path data-petal :d="PETAL_PATHS[shape]" :fill="color" :style="{ '--i': i - 1 }" />
    </g>
    <template v-if="inner">
      <g v-for="i in petals" :key="`in-${i}`" :transform="`rotate(${(i - 0.5) * step}) scale(0.6)`">
        <path data-petal :d="PETAL_PATHS[shape]" :fill="inner" :style="{ '--i': petals + i - 1 }" />
      </g>
    </template>
    <circle data-center r="7" :fill="center" :style="{ '--i': petals }" />
  </g>
</template>
