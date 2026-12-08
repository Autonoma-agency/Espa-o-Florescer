<!--
  Rodapé no formato do "Footer section" (21st.dev, Spectrum UI): quatro colunas
  (marca, links rápidos, atendimento e contato com ícones redondos) e uma barra
  inferior. Adaptado para a Kat: sem botão de tema e sem newsletter. O aviso de
  emergência (CVV/SAMU) fica sempre visível antes da barra inferior.
-->
<script setup lang="ts">
defineProps<{ common: any }>()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative overflow-hidden bg-olive-deep text-cream">
    <!-- No celular: marca em cima e as colunas de links duas a duas. -->
    <div class="px-page grid grid-cols-2 gap-x-6 gap-y-10 py-20 lg:grid-cols-[1.35fr_1fr_1.2fr_1fr] lg:gap-10 max-sm:py-14">
      <!-- Marca: logo e frase curta. -->
      <div class="relative max-lg:col-span-2">
        <!-- Brilho suave atrás do título. -->
        <div class="pointer-events-none absolute -left-16 -top-20 size-72 rounded-full bg-sun/10 blur-3xl" aria-hidden="true" />
        <div class="relative">
          <!-- Logo maior que a do header: árvore e o nome em duas linhas. -->
          <span class="inline-flex items-center gap-4">
            <img src="/logo-arvore.svg" alt="" width="80" height="78" class="h-20 w-auto">
            <span class="font-serif text-3xl font-medium leading-[1.05] tracking-[-0.01em]">Espaço<br>Florescer</span>
          </span>
          <p class="mt-6 max-w-xs text-sm leading-relaxed text-cream/70">
            Psicoterapia para adolescentes e adultos, presencial em Praia Grande ou online.
          </p>
        </div>
      </div>

      <!-- Links rápidos. -->
      <nav aria-label="Rodapé">
        <h3 class="font-semibold">Navegar</h3>
        <ul class="mt-5 flex flex-col gap-3 text-sm text-cream/75">
          <li v-for="item in common.mainMenu" :key="item.to">
            <NuxtLink :to="item.to" class="transition-colors hover:text-sun">{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- Atendimento: onde, como e quando. -->
      <div>
        <h3 class="font-semibold">Atendimento</h3>
        <ul class="mt-5 flex flex-col gap-3 text-sm text-cream/75">
          <li>{{ common.location }}</li>
          <li>Presencial e online</li>
          <li>Segunda a sábado, com horário marcado</li>
        </ul>
      </div>

      <!-- Contato: ícones redondos (Instagram e WhatsApp). -->
      <div>
        <h3 class="font-semibold">Contato</h3>
        <div class="mt-5 flex gap-3">
          <a
            v-for="s in common.socials" :key="s.href" :href="s.href" target="_blank" rel="noopener" :aria-label="s.label" :title="s.label"
            class="grid size-10 place-items-center rounded-full border border-cream/20 text-cream/85 transition-colors hover:border-sun hover:bg-sun hover:text-ink"
          >
            <svg viewBox="0 0 24 24" class="size-[18px]" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
            </svg>
          </a>
          <a
            :href="common.whatsapp.href" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp"
            class="grid size-10 place-items-center rounded-full border border-cream/20 text-cream/85 transition-colors hover:border-sun hover:bg-sun hover:text-ink"
          >
            <svg viewBox="0 0 24 24" class="size-[18px]" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 21l1.65-3.8A9 9 0 1 1 8 20.4Z" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
            </svg>
          </a>
        </div>
      </div>
    </div>

    <!-- Aviso de emergência + barra inferior. -->
    <div class="px-page">
      <p class="max-w-[720px] border-l-[3px] border-sun pl-4 text-sm leading-relaxed text-cream" role="note">{{ common.emergencyNotice }}</p>
      <div class="mt-10 flex flex-col gap-3 border-t border-cream/15 py-8 text-xs text-cream/60 md:flex-row md:items-center md:justify-between">
        <p>© {{ year }} {{ common.legalName }} · CNPJ {{ common.cnpj }}</p>
        <p>{{ common.professional }}, Psicóloga · {{ common.crp }}</p>
      </div>
    </div>
  </footer>
</template>
