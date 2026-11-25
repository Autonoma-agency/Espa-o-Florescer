<script setup lang="ts">
defineProps<{ block: { title: string, cta?: { label: string, to: string }, items: { id: string, source: string, title: string, excerpt: string }[] } }>()
const el = ref<HTMLElement | null>(null)
useReveal(el)
</script>

<template>
  <section ref="el" class="px-page bg-sand pb-20 pt-28 max-sm:pt-16">
    <div class="flex flex-wrap items-end justify-between gap-6 border-b border-parchment pb-8">
      <FillTitle :text="block.title" />
      <NuxtLink v-if="block.cta" :to="block.cta.to" class="btn btn-outline shrink-0">{{ block.cta.label }}</NuxtLink>
    </div>
    <ol>
      <li
        v-for="(item, i) in block.items" :key="item.id" data-reveal
        class="grid items-start gap-4 border-b border-parchment py-10 md:grid-cols-[96px_1fr_1fr] md:gap-8"
      >
        <span class="font-serif text-4xl italic text-sun-deep" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
        <div>
          <span class="chip">{{ item.source }}</span>
          <h3 class="h3 mt-3 text-ink">{{ item.title }}</h3>
        </div>
        <p class="max-w-[52ch] leading-relaxed text-bark md:pt-9">{{ item.excerpt }}</p>
      </li>
    </ol>
  </section>
</template>
