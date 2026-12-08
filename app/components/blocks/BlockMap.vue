<!--
  Endereço + mapa do Google Maps (embed sem chave de API). À esquerda, o
  endereço em linhas (o `text` do bloco, separado por " · ") e as ações
  (abrir no Maps, copiar endereço); à direita, o mapa com as cores puxadas
  para a paleta da areia, que voltam ao normal ao passar o mouse.
  O mapa embutido marca as coordenadas de `center` (um pino só); `address`
  é usado no link "Como chegar" e no "Copiar endereço".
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

// O embed usa as coordenadas: buscando pelo endereço, o Google mostrava um
// pino para cada resultado (salas, empresas do prédio). Com lat,lng, um só pino.
const embedUrl = computed(() =>
  `https://maps.google.com/maps?q=${props.block.center.lat},${props.block.center.lng}&z=${props.block.zoom ?? 16}&hl=pt-BR&output=embed`)

// Abre no app/site do Google Maps (no celular, já oferece a rota).
const openUrl = computed(() => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query.value)}`)

// Primeira parte do texto vira o nome do local; o resto, as linhas do endereço.
const lines = computed(() => (props.block.text ?? '').split(' · ').map(s => s.trim()).filter(Boolean))

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined
async function copyAddress() {
  try {
    await navigator.clipboard.writeText(props.block.address ?? lines.value.join(', '))
    copied.value = true
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => { copied.value = false }, 2200)
  }
  catch {}
}
onBeforeUnmount(() => clearTimeout(copyTimer))
</script>

<template>
  <section ref="el" class="px-page bg-sand-100 pb-16 max-sm:pb-8">
    <!-- Cartão na areia escura, em contraste com o fundo claro da página. -->
    <div class="card !border-sand-400 !bg-sand grid overflow-hidden p-3 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div class="flex flex-col px-7 pb-8 pt-11 max-sm:px-3 max-sm:pt-7">
        <FillTitle :text="block.title" />

        <address v-if="lines.length" data-reveal class="mt-8 not-italic">
          <p class="flex items-start gap-3">
            <!-- Pino -->
            <svg class="mt-1 size-5 shrink-0 text-sun-deep" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
              <circle cx="12" cy="10" r="2.4" />
            </svg>
            <span class="font-serif text-xl leading-snug text-ink">{{ lines[0] }}</span>
          </p>
          <ul class="mt-4 space-y-1.5 border-l border-sand-500/50 pl-[2.0625rem] text-bark">
            <li v-for="line in lines.slice(1)" :key="line" class="text-[0.9375rem] leading-relaxed">{{ line }}</li>
          </ul>
        </address>

        <div data-reveal class="mt-auto flex flex-wrap gap-3 pt-10">
          <a :href="openUrl" target="_blank" rel="noopener" class="btn btn-primary">
            {{ block.linkLabel ?? 'Abrir no mapa' }} →
          </a>
          <button type="button" class="btn btn-outline" @click="copyAddress">
            <span aria-live="polite">{{ copied ? 'Endereço copiado ✓' : 'Copiar endereço' }}</span>
          </button>
        </div>
      </div>

      <div data-reveal class="group/map relative min-h-[26rem] overflow-hidden rounded-xl ring-1 ring-sand-400/60 max-md:mt-2 max-sm:min-h-80">
        <iframe
          :src="embedUrl"
          :title="`Mapa: ${block.title.replace(/\*/g, '')}`"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          class="absolute inset-0 size-full border-0 [filter:grayscale(.55)_sepia(.35)_saturate(.9)_contrast(.95)] transition-[filter] duration-700 group-hover/map:[filter:none]"
        />
        <!-- Vinheta suave nas bordas para o mapa "assentar" no cartão. -->
        <span aria-hidden="true" class="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_0_1px_rgba(255,255,255,.35),inset_0_0_40px_rgba(79,66,44,.18)] transition-opacity duration-700 group-hover/map:opacity-0" />
      </div>
    </div>
  </section>
</template>
