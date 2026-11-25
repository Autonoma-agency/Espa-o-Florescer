<script setup lang="ts">
defineProps<{ block: { title: string, items: { id: string, title: string, text: string }[] } }>()
const list = ref<HTMLElement | null>(null)
useReveal(list)
</script>

<template>
  <section class="px-page bg-sand py-28 max-sm:py-16">
    <FillTitle :text="block.title" class="max-w-[18ch]" />
    <div ref="list" class="mt-16 grid gap-6 md:grid-cols-3">
      <article
        v-for="item in block.items" :key="item.id" data-reveal
        class="card card-lift flex flex-col p-8"
      >
        <span class="font-serif text-6xl leading-none text-sage" aria-hidden="true">“</span>
        <blockquote class="quote mt-2 border-l-[3px] border-sun-strong pl-4 text-2xl text-ink">{{ item.title }}</blockquote>
        <p class="mt-6 text-bark">{{ item.text }}</p>
      </article>
    </div>
  </section>
</template>
