<script setup lang="ts">
defineProps<{ menu: { label: string, to: string }[], cta: { label: string, to: string, target?: string } }>()
const open = ref(false)
const route = useRoute()
watch(() => route.path, () => { open.value = false })

// Some ao rolar para baixo e volta ao rolar para cima, para dar espaço à leitura.
const hidden = ref(false)
const scrolled = ref(false)
let lastY = 0
function onScroll() {
  const y = window.scrollY
  scrolled.value = y > 8
  if (Math.abs(y - lastY) < 6) return
  hidden.value = y > lastY && y > 240 && !open.value
  lastY = y
}
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

// Na home, o header fica verde (cor da parede do vídeo do hero) até a página rolar;
// depois, o fundo bege translúcido das outras páginas.
const overlay = computed(() => route.path === '/' && !scrolled.value && !open.value)
// No Atendimento o hero (galeria) é da areia clara: o header acompanha.
const light = computed(() => route.path === '/atendimento')
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-30 border-b transition-[translate,border-color,box-shadow,background-color,color] duration-500 ease-out"
    :class="[
      hidden ? '-translate-y-full' : 'translate-y-0',
      scrolled ? 'border-parchment shadow-soft' : 'border-transparent',
      overlay ? 'bg-[#45402a] text-cream' : light ? 'bg-sand-100/90 text-ink backdrop-blur' : 'bg-sand/90 text-ink backdrop-blur',
    ]"
  >
    <div class="px-page flex h-[72px] items-center gap-8">
      <NuxtLink to="/" aria-label="Início" class="transition-colors" :class="overlay ? 'text-cream' : 'text-olive'">
        <SiteLogo />
      </NuxtLink>

      <nav class="ml-auto hidden gap-7 text-sm font-medium lg:flex">
        <NuxtLink
          v-for="item in menu" :key="item.to" :to="item.to"
          class="transition-colors"
          :class="overlay ? 'text-cream/85 hover:text-sun' : 'text-bark hover:text-olive'"
          :exact-active-class="`${overlay ? '!text-cream' : '!text-olive'} underline decoration-sun-strong decoration-2 underline-offset-8`"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <NuxtLink :to="cta.to" :target="cta.target" class="btn btn-warm ml-auto max-sm:hidden lg:ml-0">{{ cta.label }}</NuxtLink>

      <button class="ml-auto p-2 sm:ml-0 lg:hidden" :aria-expanded="open" aria-label="Menu" @click="open = !open">
        <span class="block h-[1.5px] w-6" :class="overlay ? 'bg-cream' : 'bg-olive'" />
        <span class="mt-1.5 block h-[1.5px] w-6" :class="overlay ? 'bg-cream' : 'bg-olive'" />
      </button>
    </div>

    <nav v-if="open" class="px-page flex flex-col gap-4 pb-8 pt-2 lg:hidden">
      <NuxtLink v-for="item in menu" :key="item.to" :to="item.to" class="font-serif text-3xl text-olive">{{ item.label }}</NuxtLink>
      <NuxtLink :to="cta.to" :target="cta.target" class="btn btn-warm mt-2 self-start">{{ cta.label }}</NuxtLink>
    </nav>
  </header>
</template>
