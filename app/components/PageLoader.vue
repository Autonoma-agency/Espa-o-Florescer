<!-- Tela inicial que sai com animação, como o "common-loader" original. -->
<script setup lang="ts">
const el = ref<HTMLElement | null>(null)
const done = ref(false)

onMounted(() => {
  const { $gsap } = useNuxtApp()
  $gsap.timeline({ onComplete: () => { done.value = true } })
    .from('[data-loader-logo]', { opacity: 0, y: 12, duration: 0.7, ease: 'power2.out' })
    .to(el.value, { yPercent: -100, duration: 0.9, ease: 'power3.inOut', delay: 0.3 })
})
</script>

<template>
  <div v-if="!done" ref="el" class="fixed inset-0 z-[999] grid place-items-center bg-olive text-cream">
    <div data-loader-logo><SiteLogo /></div>
  </div>
</template>
