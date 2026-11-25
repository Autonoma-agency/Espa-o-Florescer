<script setup lang="ts">
const { data, error } = await useCmsPage('home')
if (error.value) throw createError({ statusCode: 404, statusMessage: 'Página não encontrada', fatal: true })
</script>

<template>
  <div>
    <!-- Raiz única: a transição de página precisa de um elemento para animar.
         Este comentário fica DENTRO da div: na raiz do template, o Vue (em dev)
         conta o comentário como um segundo nó e a navegação fica em branco. -->
    <BlockRenderer v-if="data" :blocks="data.page.blocks" />
  </div>
</template>
