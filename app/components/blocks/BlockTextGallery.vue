<script setup lang="ts">
defineProps<{ block: { title: string, items: { id: string, title: string, text: string }[] } }>()
const list = ref<HTMLElement | null>(null)
useReveal(list)

// Cada card num tom claro de uma das três cores da paleta.
const tones = [
  'border-sand-300 bg-sand-50',
  'border-olive-200 bg-olive-50',
  'border-sun-200 bg-sun-50',
]
</script>

<template>
  <section class="px-page bg-sand-100 py-28 max-sm:py-16">
    <FillTitle :text="block.title" class="max-w-[18ch]" />
    <!-- No celular, trilho horizontal (um cartão e a ponta do próximo). -->
    <div ref="list" class="rail mt-16 grid gap-6 md:grid-cols-3 max-md:mt-10 max-md:flex">
      <article
        v-for="(item, i) in block.items" :key="item.id" data-reveal
        class="card-lift flex flex-col rounded-2xl border p-8 max-md:p-6"
        :class="tones[i % tones.length]"
      >
        <span class="font-serif text-6xl leading-none text-sage max-md:text-5xl" aria-hidden="true">“</span>
        <blockquote class="quote mt-2 border-l-[3px] border-sun-strong pl-4 text-2xl text-ink max-md:text-xl">{{ item.title }}</blockquote>
        <p class="mt-6 text-bark max-md:mt-4 max-md:text-[0.9375rem]">{{ item.text }}</p>
      </article>
    </div>
  </section>
</template>
