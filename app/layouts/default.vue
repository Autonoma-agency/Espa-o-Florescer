<script setup lang="ts">
const { data: common } = await useCommon()
</script>

<template>
  <div>
    <PageLoader />
    <SiteHeader v-if="common" :menu="common.mainMenu" :cta="common.headerCta" />
    <main class="relative pt-[72px]">
      <slot />
      <ScrollVine />
    </main>
    <SiteFooter v-if="common" :common="common" />
  </div>
</template>
