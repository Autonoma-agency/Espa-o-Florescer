<!-- Título que "acende" palavra a palavra durante o scroll. -->
<script setup lang="ts">
const props = defineProps<{ text: string, tag?: string, plain?: boolean }>()
const el = ref<HTMLElement | null>(null)
const words = computed(() => splitEmphasis(props.text))
useReveal(el, 'fill')
</script>

<template>
  <component :is="tag ?? 'h2'" ref="el" :class="{ h2: !plain }">
    <span v-for="(w, i) in words" :key="i" data-word class="inline-block" :class="{ 'italic text-sun-deep': w.em }">{{ w.word }}&nbsp;</span>
  </component>
</template>
