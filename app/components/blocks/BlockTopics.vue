<!-- Principais demandas: título à esquerda e, à direita, a lista de temas em duas colunas. -->
<script setup lang="ts">
defineProps<{ block: { eyebrow?: string, title: string, items: { id: string, title: string, text: string }[] } }>()
const el = ref<HTMLElement | null>(null)
useReveal(el)
</script>

<template>
  <section ref="el" class="px-page grid gap-12 bg-sand-200 py-28 lg:grid-cols-[5fr_7fr] lg:gap-16 max-sm:gap-8 max-sm:py-16">
    <div>
      <p v-if="block.eyebrow" data-reveal class="eyebrow text-olive">{{ block.eyebrow }}</p>
      <FillTitle :text="block.title" class="mt-4 max-w-[14ch]" />
    </div>
    <!-- Cartões com fundo: a trepadeira (ScrollVine) passa por trás sem cruzar o texto. -->
    <!-- Duas colunas também no celular, com cartões mais compactos. -->
    <ul class="grid grid-cols-2 gap-5 max-sm:gap-3">
      <li v-for="item in block.items" :key="item.id" data-reveal class="card p-7 max-sm:p-4">
        <!-- hyphens-auto: em telas estreitas, palavras longas quebram com hífen em vez de vazar do cartão. -->
        <h3 class="h3 hyphens-auto text-ink max-sm:!text-[1.0625rem] max-sm:leading-snug">{{ item.title }}</h3>
        <p class="mt-3 leading-relaxed text-bark max-sm:mt-2 max-sm:text-[0.8125rem] max-sm:leading-[1.45]">{{ item.text }}</p>
      </li>
    </ul>
  </section>
</template>
