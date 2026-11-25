<!--
  Mapa interativo do Google Maps (embed sem chave de API) com o pino do
  consultório. Com `address`, o Google busca o endereço e mostra o cartão do
  local; sem ele, usa as coordenadas de `center`.
-->
<script setup lang="ts">
const props = defineProps<{
  block: {
    title: string
    text?: string
    center: { lat: number, lng: number }
    // Zoom do Google Maps (15 = bairro, 17 = quarteirão).
    zoom?: number
    linkLabel?: string
    address?: string
  }
}>()

const el = ref<HTMLElement | null>(null)
useReveal(el)

const query = computed(() => props.block.address ?? `${props.block.center.lat},${props.block.center.lng}`)

const embedUrl = computed(() =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query.value)}&z=${props.block.zoom ?? 16}&hl=pt-BR&output=embed`)

// Abre no app/site do Google Maps (no celular, já oferece a rota).
const openUrl = computed(() => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query.value)}`)
</script>

<template>
  <section ref="el" class="px-page bg-sand pb-16 max-sm:pb-8">
    <div class="card overflow-hidden">
      <div class="flex flex-wrap items-end justify-between gap-6 px-10 pt-14 max-sm:px-6 max-sm:pt-10">
        <div class="max-w-2xl">
          <FillTitle :text="block.title" />
          <p v-if="block.text" data-reveal class="body-2 mt-6 max-w-lg text-bark">{{ block.text }}</p>
        </div>
        <a data-reveal :href="openUrl" target="_blank" rel="noopener" class="btn btn-outline">
          {{ block.linkLabel ?? 'Abrir no mapa' }} →
        </a>
      </div>

      <div data-reveal class="mt-10 px-4 pb-4">
        <iframe
          :src="embedUrl"
          :title="`Mapa: ${block.title.replace(/\*/g, '')}`"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          class="block h-[28rem] w-full rounded-xl border border-parchment max-sm:h-80"
        />
      </div>
    </div>
  </section>
</template>
