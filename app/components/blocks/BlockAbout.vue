<script setup lang="ts">
defineProps<{ block: { eyebrow: string, text: string, paragraphs?: string[], cta?: { label: string, to: string, target?: string } } }>()
const el = ref<HTMLElement | null>(null)
useReveal(el)
</script>

<template>
  <section ref="el" class="px-page grid gap-10 bg-olive bg-[radial-gradient(120%_90%_at_100%_0%,var(--color-olive-500),transparent_60%),radial-gradient(90%_80%_at_0%_100%,var(--color-olive-800),transparent_65%)] py-28 text-cream md:grid-cols-[1fr_3fr] max-sm:py-16">
    <p data-reveal class="eyebrow text-sage-light">{{ block.eyebrow }}</p>
    <div>
      <FillTitle tag="p" plain :text="block.text" class="max-w-[30ch] font-serif text-[clamp(1.625rem,3.2vw,2.625rem)] font-light leading-[1.28] tracking-[-0.015em]" />
      <div v-if="block.paragraphs?.length" class="mt-8 flex max-w-[62ch] flex-col gap-5">
        <p v-for="(p, i) in block.paragraphs" :key="i" data-reveal class="body-2 text-cream/85 max-sm:text-base max-sm:leading-relaxed">{{ p }}</p>
      </div>
      <NuxtLink v-if="block.cta" data-reveal :to="block.cta.to" :target="block.cta.target" class="btn btn-outline-on-dark mt-10">{{ block.cta.label }}</NuxtLink>
    </div>
  </section>
</template>
