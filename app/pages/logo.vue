<!--
  Prévia da animação da logo (LogoTreeGrow). Página de teste: não está no menu
  nem linkada, então o prerender (crawlLinks) não a publica.
-->
<script setup lang="ts">
useSeoMeta({ title: 'Logo animada (prévia)', robots: 'noindex' })
const logo = ref<{ play: () => void } | null>(null)
</script>

<template>
  <div>
    <section class="px-page grid min-h-[calc(100dvh-72px)] place-items-center bg-sand py-16">
      <div class="flex w-full flex-col items-center gap-10">
        <div class="w-[min(80vw,520px)]">
          <LogoTreeGrow ref="logo" :delay="1.3" />
        </div>
        <button class="btn btn-primary" @click="logo?.play()">Repetir animação</button>
      </div>
    </section>
  </div>
</template>
