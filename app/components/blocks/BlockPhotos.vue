<!--
  Fotos do consultório.
  - layout "strip": faixa de 4 fotos com título ao lado (home, Atendimento).
  - layout "grid": galeria em 2 colunas desencontradas, com legenda.
-->
<script setup lang="ts">
defineProps<{
  block: {
    title?: string
    text?: string
    layout?: 'strip' | 'grid'
    photos: { src: string, alt: string, caption?: string }[]
    cta?: { label: string, to: string, target?: string }
  }
}>()
const el = ref<HTMLElement | null>(null)
useReveal(el)
</script>

<template>
  <section ref="el" class="px-page bg-sand-200 py-28 max-sm:py-16">
    <div v-if="block.title || block.text || block.cta" class="flex flex-wrap items-end justify-between gap-8">
      <div class="max-w-2xl">
        <FillTitle v-if="block.title" :text="block.title" />
        <p v-if="block.text" data-reveal class="body-2 mt-6 max-w-lg text-bark">{{ block.text }}</p>
      </div>
      <NuxtLink v-if="block.cta" data-reveal :to="block.cta.to" :target="block.cta.target" class="btn btn-outline">{{ block.cta.label }} →</NuxtLink>
    </div>

    <!-- Faixa: 4 fotos, as pares descem um pouco para quebrar a linha reta. -->
    <div v-if="block.layout !== 'grid'" class="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6 md:pb-12">
      <figure
        v-for="(p, i) in block.photos" :key="p.src" data-reveal
        class="overflow-hidden rounded-3xl" :class="i % 2 ? 'md:translate-y-12' : ''"
      >
        <img :src="p.src" :alt="p.alt" loading="lazy" class="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]">
      </figure>
    </div>

    <!-- Galeria: 2 colunas, a da direita desencontrada, com legenda. -->
    <div v-else class="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:gap-x-12">
      <figure
        v-for="(p, i) in block.photos" :key="p.src" data-reveal
        :class="i % 2 ? 'sm:translate-y-24' : ''"
      >
        <div class="overflow-hidden rounded-[2rem]">
          <img :src="p.src" :alt="p.alt" loading="lazy" class="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]">
        </div>
        <figcaption v-if="p.caption" class="mt-4 text-sm text-bark">{{ p.caption }}</figcaption>
      </figure>
    </div>
  </section>
</template>
