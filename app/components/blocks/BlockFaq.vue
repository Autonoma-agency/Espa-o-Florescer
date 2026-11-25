<script setup lang="ts">
// Dúvidas frequentes (seção da página Sobre; âncora #duvidas = id do bloco).
// Layout em duas colunas inspirado no "FAQ Two Column" (21st.dev / hirael faq-05):
// intro à esquerda, accordion de abertura única à direita, divisória vertical.
defineProps<{
  block: { id: string, title: string, eyebrow?: string, intro?: string, items: { q: string, a: string }[] }
}>()

const open = ref<number | null>(0)
const toggle = (i: number) => { open.value = open.value === i ? null : i }
</script>

<template>
  <section :id="block.id" class="px-page scroll-mt-24 bg-sand-100 py-28 max-sm:py-16">
    <div class="mx-auto grid w-full max-w-[1200px] grid-cols-1 border-y border-sand-300 md:grid-cols-[5fr_7fr] md:border-x">
      <div class="flex flex-col gap-5 border-b border-sand-300 px-6 pt-12 pb-8 md:border-b-0 md:border-e md:px-10 md:py-16">
        <div class="md:sticky md:top-28 flex flex-col gap-5">
          <span v-if="block.eyebrow" class="eyebrow text-sun-deep">{{ block.eyebrow }}</span>
          <FillTitle :text="block.title" />
          <p v-if="block.intro" class="max-w-sm leading-relaxed text-bark">{{ block.intro }}</p>
        </div>
      </div>

      <div class="flex flex-col justify-center px-6 py-4 md:px-10 md:py-8">
        <div v-for="(item, i) in block.items" :key="item.q" class="border-b border-sand-300 last:border-b-0">
          <h3 class="flex">
            <button
              :id="`${block.id}-q-${i}`"
              type="button"
              class="group flex flex-1 cursor-pointer items-center justify-between gap-6 py-5 text-left font-medium text-ink transition-colors hover:text-olive"
              :aria-expanded="open === i"
              :aria-controls="`${block.id}-a-${i}`"
              @click="toggle(i)"
            >
              <span class="group-hover:underline underline-offset-4 decoration-parchment">{{ item.q }}</span>
              <svg
                class="size-4 shrink-0 text-sun-deep transition-transform duration-300"
                :class="{ 'rotate-180': open === i }"
                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
              ><path d="m6 9 6 6 6-6" /></svg>
            </button>
          </h3>
          <div
            :id="`${block.id}-a-${i}`"
            role="region"
            :aria-labelledby="`${block.id}-q-${i}`"
            class="grid transition-[grid-template-rows] duration-300 ease-out"
            :class="open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
          >
            <div class="overflow-hidden" :inert="open !== i">
              <p class="max-w-[600px] pb-5 leading-relaxed text-bark">{{ item.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
