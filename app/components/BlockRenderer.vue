<!--
  Mapeia __typename do CMS -> componente, como os "H*Record" do site estudado.
  Adicionar um bloco novo = criar o componente e registrar aqui.
-->
<script setup lang="ts">
import BlockHero from './blocks/BlockHero.vue'
import BlockTextGallery from './blocks/BlockTextGallery.vue'
import BlockAbout from './blocks/BlockAbout.vue'
import BlockNews from './blocks/BlockNews.vue'
import BlockSpecs from './blocks/BlockSpecs.vue'
import BlockPricing from './blocks/BlockPricing.vue'
import BlockFaq from './blocks/BlockFaq.vue'
import BlockContact from './blocks/BlockContact.vue'
import BlockPhotos from './blocks/BlockPhotos.vue'
import BlockIntro from './blocks/BlockIntro.vue'
import BlockMap from './blocks/BlockMap.vue'
import BlockTopics from './blocks/BlockTopics.vue'

defineProps<{ blocks: any[] }>()

const registry: Record<string, Component> = {
  BlockHeroRecord: BlockHero,
  BlockTextGalleryRecord: BlockTextGallery,
  BlockAboutRecord: BlockAbout,
  BlockNewsRecord: BlockNews,
  BlockSpecsRecord: BlockSpecs,
  BlockPricingRecord: BlockPricing,
  BlockFaqRecord: BlockFaq,
  BlockContactRecord: BlockContact,
  BlockPhotosRecord: BlockPhotos,
  BlockIntroRecord: BlockIntro,
  BlockMapRecord: BlockMap,
  BlockTopicsRecord: BlockTopics,
}
</script>

<template>
  <template v-for="block in blocks" :key="block.id">
    <component :is="registry[block.__typename]" v-if="registry[block.__typename]" :block="block" />
  </template>
</template>
