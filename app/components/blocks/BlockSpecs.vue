<script setup lang="ts">
defineProps<{ block: { title: string, rows: [string, string][] } }>()
const el = ref<HTMLElement | null>(null)
useReveal(el)
</script>

<template>
  <section ref="el" class="px-page bg-sand pb-16 max-sm:pb-8">
    <div class="card px-10 py-14 max-sm:px-6 max-sm:py-10">
      <FillTitle :text="block.title" />
      <dl class="mt-10 border-t border-parchment">
        <div v-for="[k, v] in block.rows" :key="k" data-reveal class="grid grid-cols-2 items-baseline border-b border-parchment py-5">
          <dt class="eyebrow text-bark">{{ k }}</dt>
          <dd class="h3 text-olive">{{ v }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
