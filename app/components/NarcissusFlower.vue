<!--
  Narciso amarelo em SVG (visto de cima), desenhado à mão:
  - 6 tépalas pontudas em duas camadas (3 atrás, mais escuras; 3 na frente),
    cada uma com degradê da base à ponta, nervura central e veios finos;
  - coroa (a "trombeta") com borda franzida, em laranja-dourado;
  - garganta escura com miolo verde, estames e pistilo.
  Usado como a flor da ponta da trepadeira (ScrollVine).
-->
<script setup lang="ts">
const id = useId()
const g = (name: string) => `${id}-${name}`

// Tépala: base estreita no centro, barriga larga e ponta fina.
const PETAL = 'M0 -6 C -17 -14 -33 -40 -29 -63 C -26 -79 -12 -90 0 -101 C 12 -90 26 -79 29 -63 C 33 -40 17 -14 0 -6 Z'

// Borda franzida: raio ondulando em volta do círculo (ondas grandes + pequenas).
function ruffle(r: number, waves: number, amp: number, steps = 180) {
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2
    const rr = r + amp * Math.sin(t * waves) + amp * 0.35 * Math.sin(t * waves * 2.5 + 1)
    d += `${i ? 'L' : 'M'}${(Math.cos(t) * rr).toFixed(2)} ${(Math.sin(t) * rr).toFixed(2)}`
  }
  return `${d}Z`
}
const coronaOuter = ruffle(37, 11, 3.2)
const coronaInner = ruffle(30, 11, 2.2)

// Dobras da coroa: linhas do centro até a borda.
const folds = Array.from({ length: 22 }, (_, i) => (i / 22) * 360 + 4)
// Estames em volta do pistilo.
const stamens = Array.from({ length: 6 }, (_, i) => i * 60 + 15)
</script>

<template>
  <svg viewBox="-104 -104 208 208" fill="none" aria-hidden="true">
    <defs>
      <linearGradient :id="g('back')" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#d99a06" />
        <stop offset=".35" stop-color="#f2c418" />
        <stop offset=".85" stop-color="#ffdc3d" />
        <stop offset="1" stop-color="#f5cf2a" />
      </linearGradient>
      <linearGradient :id="g('front')" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#e8a90c" />
        <stop offset=".3" stop-color="#ffd52a" />
        <stop offset=".75" stop-color="#ffe874" />
        <stop offset="1" stop-color="#ffe14f" />
      </linearGradient>
      <!-- Luz lateral: metade da tépala um pouco mais escura (volume). -->
      <linearGradient :id="g('side')" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#b27a00" stop-opacity=".22" />
        <stop offset=".5" stop-color="#b27a00" stop-opacity="0" />
        <stop offset=".5" stop-color="#fff6c4" stop-opacity=".18" />
        <stop offset="1" stop-color="#fff6c4" stop-opacity="0" />
      </linearGradient>
      <radialGradient :id="g('corona')" cx="0" cy="0" r="40" gradientUnits="userSpaceOnUse">
        <stop offset=".35" stop-color="#e57a00" />
        <stop offset=".75" stop-color="#ff9f1a" />
        <stop offset="1" stop-color="#ffbe3b" />
      </radialGradient>
      <radialGradient :id="g('rim')" cx="0" cy="0" r="40" gradientUnits="userSpaceOnUse">
        <stop offset=".7" stop-color="#ffb52e" stop-opacity="0" />
        <stop offset="1" stop-color="#ffd76a" />
      </radialGradient>
      <radialGradient :id="g('throat')" cx="0" cy="0" r="17" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#4d5a12" />
        <stop offset=".45" stop-color="#8a8a14" />
        <stop offset=".8" stop-color="#c76a00" />
        <stop offset="1" stop-color="#e07a00" />
      </radialGradient>
      <!-- Sombra que a coroa faz nas tépalas. -->
      <radialGradient :id="g('shade')" cx="0" cy="0" r="56" gradientUnits="userSpaceOnUse">
        <stop offset=".55" stop-color="#8a5a00" stop-opacity=".35" />
        <stop offset="1" stop-color="#8a5a00" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- Tépalas de trás (entre as da frente). -->
    <g v-for="a in [30, 150, 270]" :key="`b${a}`" :transform="`rotate(${a}) scale(1.02 .98)`">
      <path :d="PETAL" :fill="`url(#${g('back')})`" stroke="#c98d05" stroke-width=".8" stroke-linejoin="round" />
      <path :d="PETAL" :fill="`url(#${g('side')})`" />
      <path d="M0 -10 C 1 -40 -1 -70 0 -94" stroke="#c58a04" stroke-width="1.1" stroke-linecap="round" opacity=".7" />
    </g>

    <!-- Tépalas da frente. -->
    <g v-for="a in [-30, 90, 210]" :key="`f${a}`" :transform="`rotate(${a})`">
      <path :d="PETAL" :fill="`url(#${g('front')})`" stroke="#d9a20a" stroke-width=".8" stroke-linejoin="round" />
      <path :d="PETAL" :fill="`url(#${g('side')})`" />
      <!-- Nervura central e veios finos. -->
      <path d="M0 -10 C 1.2 -40 -1 -70 0 -95" stroke="#d29a06" stroke-width="1.2" stroke-linecap="round" opacity=".75" />
      <path d="M0 -10 C 1.2 -40 -1 -70 0 -95" stroke="#fff3b0" stroke-width=".5" stroke-linecap="round" transform="translate(1.6 0)" opacity=".8" />
      <g stroke="#d6a012" stroke-width=".5" stroke-linecap="round" opacity=".45">
        <path d="M-3 -16 C -12 -36 -18 -58 -14 -82" />
        <path d="M3 -16 C 12 -36 18 -58 14 -82" />
        <path d="M-6 -18 C -20 -38 -27 -56 -24 -72" />
        <path d="M6 -18 C 20 -38 27 -56 24 -72" />
      </g>
    </g>

    <!-- Sombra da coroa sobre as tépalas. -->
    <circle r="56" :fill="`url(#${g('shade')})`" />

    <!-- Coroa: borda franzida, dobras e brilho na borda. -->
    <path :d="coronaOuter" :fill="`url(#${g('corona')})`" stroke="#d96a00" stroke-width=".9" stroke-linejoin="round" />
    <g stroke="#c45f00" stroke-width=".7" stroke-linecap="round" opacity=".55">
      <line v-for="a in folds" :key="a" x1="0" y1="-17" x2="0" y2="-35" :transform="`rotate(${a})`" />
    </g>
    <path :d="coronaOuter" :fill="`url(#${g('rim')})`" />
    <path :d="coronaInner" stroke="#ffcf5c" stroke-width=".8" opacity=".55" />

    <!-- Garganta e miolo. -->
    <circle r="17" :fill="`url(#${g('throat')})`" />
    <g v-for="a in stamens" :key="`s${a}`" :transform="`rotate(${a})`">
      <line x1="0" y1="-2" x2="0" y2="-8" stroke="#e8c45a" stroke-width="1" />
      <ellipse cx="0" cy="-9.5" rx="1.9" ry="3" fill="#ffb81f" stroke="#c97a00" stroke-width=".5" />
    </g>
    <circle r="2.6" fill="#a7b23a" stroke="#6c7a14" stroke-width=".6" />
    <circle cx="-.8" cy="-.8" r=".9" fill="#e4ec9a" opacity=".8" />
  </svg>
</template>
