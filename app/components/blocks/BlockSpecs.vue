<!--
  Horários da semana como uma linha do tempo: cada dia tem uma barra na escala
  de horas (do primeiro início ao último fim da semana), com a hora de início e
  a de fim escritas nas pontas da barra. No mobile a barra fica fina e o
  horário vai por extenso ao lado do dia. O dia de hoje ganha destaque amarelo
  (só no cliente, para não divergir do HTML do servidor). Linhas cujo valor não
  é "HHh às HHh" aparecem só como texto, sem barra.
-->
<script setup lang="ts">
const props = defineProps<{ block: { title: string, text?: string, rows: [string, string][] } }>()
const el = ref<HTMLElement | null>(null)
useReveal(el)

const WEEK = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']

function parseRange(v: string) {
  const m = v.match(/(\d{1,2})h(\d{2})?\s*(?:às|a|-|–)\s*(\d{1,2})h(\d{2})?/i)
  if (!m) return null
  return {
    from: Number(m[1]) + Number(m[2] ?? 0) / 60,
    to: Number(m[3]) + Number(m[4] ?? 0) / 60,
    fromLabel: `${m[1]!.padStart(2, '0')}h${m[2] ?? ''}`,
    toLabel: `${m[3]!.padStart(2, '0')}h${m[4] ?? ''}`,
  }
}

const rows = computed(() => props.block.rows.map(([day, value]) => ({ day, value, range: parseRange(value) })))

// Escala: do início mais cedo ao fim mais tarde, arredondados para horas pares.
const scale = computed(() => {
  const ranges = rows.value.flatMap(r => (r.range ? [r.range] : []))
  if (!ranges.length) return null
  const min = Math.floor(Math.min(...ranges.map(r => r.from)) / 2) * 2
  const max = Math.ceil(Math.max(...ranges.map(r => r.to)) / 2) * 2
  const ticks = Array.from({ length: (max - min) / 2 + 1 }, (_, i) => min + i * 2)
  return { min, max, ticks }
})

const pct = (h: number) => scale.value ? `${((h - scale.value.min) / (scale.value.max - scale.value.min)) * 100}%` : '0%'

const today = ref('')
onMounted(() => { today.value = WEEK[new Date().getDay()]! })
const isToday = (day: string) => day.toLowerCase() === today.value
</script>

<template>
  <section ref="el" class="px-page bg-sand-100 pb-16 pt-16 max-sm:pb-8 max-sm:pt-10">
    <div class="card !bg-sand-50 grid gap-y-8 px-10 py-10 max-sm:px-5 max-sm:py-8">
      <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <FillTitle :text="block.title" />
        <p v-if="block.text" data-reveal class="body-3 max-w-sm text-muted">{{ block.text }}</p>
      </div>

      <div>
        <!-- Régua de horas (alinhada à coluna das barras). -->
        <div v-if="scale" aria-hidden="true" class="grid grid-cols-[6rem_1fr] gap-x-4 max-md:hidden">
          <div class="relative col-start-2 mb-1 h-4">
            <span
              v-for="t in scale.ticks" :key="t"
              class="absolute top-0 -translate-x-1/2 text-[11px] font-semibold tabular-nums tracking-wide text-muted/70"
              :style="{ left: pct(t) }"
            >{{ String(t).padStart(2, '0') }}h</span>
          </div>
        </div>

        <ul>
          <li
            v-for="r in rows" :key="r.day" data-reveal
            class="grid grid-cols-[6rem_1fr] items-center gap-x-4 rounded-lg py-1.5 max-md:grid-cols-[1fr_auto] max-md:gap-y-2 max-md:py-2.5"
            :class="isToday(r.day) && 'bg-sun-50 ring-1 ring-sun-200 -mx-3 px-3'"
          >
            <span class="flex items-center gap-2">
              <span class="font-serif text-lg tracking-[-0.01em] text-ink">{{ r.day }}</span>
              <span v-if="isToday(r.day)" class="chip !px-1.5 !py-0 !text-[10px] uppercase tracking-[0.08em]">Hoje</span>
            </span>

            <!-- Horário por extenso: só no mobile (no desktop está nas pontas da barra). -->
            <span class="font-serif tabular-nums text-olive md:hidden" :class="!r.range && 'max-md:col-start-2'">{{ r.value }}</span>

            <!-- Trilho com as linhas das horas e a barra do horário. -->
            <span
              v-if="scale && r.range"
              class="relative h-8 rounded-full bg-sand-200/70 max-md:col-span-2 max-md:h-2"
              :aria-label="`${r.day}: ${r.value}`"
            >
              <span
                v-for="t in scale.ticks.slice(1, -1)" :key="t" aria-hidden="true"
                class="absolute inset-y-1.5 w-px bg-sand-400/40 max-md:hidden" :style="{ left: pct(t) }"
              />
              <span
                aria-hidden="true"
                class="absolute inset-y-0.5 flex items-center justify-between rounded-full px-3 text-xs font-semibold tabular-nums max-md:inset-y-0 max-md:px-0"
                :class="isToday(r.day) ? 'bg-sun text-ink' : 'bg-olive text-cream'"
                :style="{ left: pct(r.range.from), width: `calc(${pct(r.range.to)} - ${pct(r.range.from)})` }"
              >
                <span class="max-md:hidden">{{ r.range.fromLabel }}</span>
                <span class="max-md:hidden">{{ r.range.toLabel }}</span>
              </span>
            </span>
            <span v-else class="font-serif text-olive max-md:hidden">{{ r.value }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
