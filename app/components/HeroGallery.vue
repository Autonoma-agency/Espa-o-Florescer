<!--
  Galeria em acordeão horizontal (inspirada no "Image Gallery" da PrebuiltUI no
  21st.dev): as fotos ficam lado a lado e a ativa se expande. Ativa por hover,
  foco (teclado) ou toque. Começa com a primeira aberta.

  A foto aberta ganha exatamente a largura da proporção da foto (altura × ratio),
  então aparece inteira, sem corte nem "zoom". As fechadas dividem o resto.
-->
<script setup lang="ts">
withDefaults(defineProps<{
  photos: { src: string, alt: string, caption?: string }[]
  // Largura / altura das fotos (as do consultório são 9:16, em pé).
  ratio?: number
}>(), { ratio: 9 / 16 })
const active = ref(0)
</script>

<template>
  <ul class="hero-gallery flex w-full gap-2 md:gap-3" :style="{ '--ratio': ratio }">
    <li
      v-for="(p, i) in photos" :key="p.src"
      data-hero-photo
      class="relative h-full min-w-0 cursor-pointer overflow-hidden rounded-3xl transition-[flex-basis,flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
      :class="active === i ? 'is-open' : 'is-closed'"
      tabindex="0"
      :aria-label="p.alt"
      :aria-current="active === i ? 'true' : undefined"
      @mouseenter="active = i"
      @focus="active = i"
      @click="active = i"
    >
      <img
        :src="p.src" :alt="p.alt" :loading="i ? 'lazy' : 'eager'"
        class="absolute inset-0 size-full object-cover object-center"
      >
      <!-- Véu nas fotos fechadas; legenda só na aberta. -->
      <div
        class="pointer-events-none absolute inset-0 bg-olive-deep/25 transition-opacity duration-500"
        :class="active === i ? 'opacity-0' : 'opacity-100'"
      />
      <p
        v-if="p.caption"
        class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-olive-deep/70 to-transparent px-5 pb-5 pt-16 text-sm text-cream transition-all duration-500 max-sm:hidden"
        :class="active === i ? 'translate-y-0 opacity-100 delay-200' : 'translate-y-3 opacity-0'"
      >
        {{ p.caption }}
      </p>
    </li>
  </ul>
</template>

<style scoped>
.hero-gallery {
  --h: 420px;
  height: var(--h);
}
@media (min-width: 1024px) {
  .hero-gallery { --h: min(calc(100svh - 72px - 6rem), 620px); }
}
.is-open {
  flex: 0 0 calc(var(--h) * var(--ratio));
}
.is-closed {
  flex: 1 1 0;
}
</style>
