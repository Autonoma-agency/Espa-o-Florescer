<script setup lang="ts">
defineProps<{ block: { title: string, plans: { id: string, name: string, price: string, features: string[], cta: { label: string, to: string, target?: string }, highlight?: boolean }[] } }>()
const el = ref<HTMLElement | null>(null)
useReveal(el)
</script>

<template>
  <section ref="el" class="px-page bg-sand py-28 max-sm:py-16">
    <FillTitle :text="block.title" />
    <div class="mt-16 grid gap-6 md:grid-cols-2">
      <article
        v-for="plan in block.plans" :key="plan.id" data-reveal
        class="card-lift flex flex-col rounded-3xl border p-10 max-sm:p-7"
        :class="plan.highlight ? 'border-olive bg-olive text-cream' : 'border-parchment bg-sand-light text-ink'"
      >
        <h2 class="eyebrow" :class="plan.highlight ? 'text-sage-light' : 'text-olive'">{{ plan.name }}</h2>
        <p class="mt-4 font-serif text-[clamp(1.75rem,3vw,2.5rem)] italic leading-tight" :class="plan.highlight ? 'text-sun' : 'text-sun-deep'">{{ plan.price }}</p>
        <ul class="mt-8 flex flex-col gap-3 text-[0.9375rem]" :class="plan.highlight ? 'text-cream/85' : 'text-bark'">
          <li v-for="f in plan.features" :key="f" class="flex gap-3">
            <span class="mt-2.5 size-1.5 shrink-0 rounded-full" :class="plan.highlight ? 'bg-sun' : 'bg-sage'" aria-hidden="true" />
            {{ f }}
          </li>
        </ul>
        <NuxtLink :to="plan.cta.to" :target="plan.cta.target" class="btn mt-10 self-start" :class="plan.highlight ? 'btn-on-dark' : 'btn-primary'">
          {{ plan.cta.label }}
        </NuxtLink>
      </article>
    </div>
  </section>
</template>
