<!--
  Dálias ilustradas do hero (substituem as do vídeo).
  viewBox 1600×900 = mesma proporção do fundo (16:9); o chão começa em y≈634.
  `xMaxYMax slice` faz o SVG se comportar como object-cover preso à direita e
  embaixo, então o buquê fica sempre no canto direito, atrás da foto.
  Animação: hastes se desenham, folhas abrem, e cada dália abre anel a anel
  (classes .bloom/.bloom-stem/.bloom-leaf/.sway do main.css). Depois, balanço
  contínuo e um parallax leve com o mouse (duas camadas).
-->
<script setup lang="ts">
import type { Point } from '~/utils/botanic'

interface Flower { x: number, y: number, r: number, rot: number, squash: number, base: number, layer: 0 | 1 }
interface Bud { x: number, y: number, r: number, base: number, layer: 0 | 1 }

const BASE_Y = 910
const flowers: Flower[] = [
  { x: 1365, y: 175, r: 92, rot: -10, squash: 0.9, base: 1330, layer: 0 },
  { x: 1525, y: 320, r: 100, rot: 15, squash: 0.88, base: 1450, layer: 1 },
  { x: 1268, y: 420, r: 80, rot: -20, squash: 0.85, base: 1290, layer: 0 },
  { x: 1490, y: 612, r: 106, rot: 8, squash: 0.9, base: 1470, layer: 1 },
  { x: 1592, y: 92, r: 72, rot: 25, squash: 0.9, base: 1560, layer: 0 },
  { x: 1385, y: 792, r: 88, rot: -5, squash: 0.86, base: 1400, layer: 1 },
  { x: 1032, y: 150, r: 62, rot: -25, squash: 0.85, base: 1180, layer: 0 },
  { x: 22, y: 612, r: 86, rot: 20, squash: 0.9, base: 70, layer: 1 },
]
const buds: Bud[] = [
  { x: 1180, y: 118, r: 24, base: 1250, layer: 0 },
  { x: 1255, y: 52, r: 19, base: 1300, layer: 0 },
  { x: 1582, y: 470, r: 24, base: 1520, layer: 1 },
  { x: 950, y: 255, r: 21, base: 1150, layer: 0 },
  { x: 1322, y: 600, r: 21, base: 1360, layer: 1 },
  { x: 1120, y: 330, r: 19, base: 1210, layer: 0 },
]

// Anéis de pétalas, de fora para dentro: quantidade, comprimento e largura
// (frações do raio), cor da ponta e gradiente da base.
// Dália: muitos anéis de pétalas curtas e arredondadas, cada vez mais
// fechadas e alaranjadas para o centro (o miolo é de pétalas, não um disco).
const RINGS = [
  { n: 18, len: 1, w: 0.25, grad: 'dp0', crease: true },
  { n: 16, len: 0.86, w: 0.24, grad: 'dp1', crease: true },
  { n: 15, len: 0.71, w: 0.23, grad: 'dp2', crease: false },
  { n: 13, len: 0.56, w: 0.21, grad: 'dp3', crease: false },
  { n: 11, len: 0.41, w: 0.19, grad: 'dp4', crease: false },
  { n: 8, len: 0.26, w: 0.16, grad: 'dp5', crease: false },
]

// Pétala com ponta arredondada (não pontuda, como a de margarida).
function petal(L: number, W: number) {
  const f = (n: number) => Math.round(n * 10) / 10
  return `M0 0C${f(-W)} ${f(-L * 0.2)} ${f(-W)} ${f(-L * 0.78)} ${f(-W * 0.38)} ${f(-L)}Q0 ${f(-L * 1.05)} ${f(W * 0.38)} ${f(-L)}C${f(W)} ${f(-L * 0.78)} ${f(W)} ${f(-L * 0.2)} 0 0Z`
}

function stem(base: number, x: number, y: number): Point[] {
  return [[base, BASE_Y], [base, Math.round((BASE_Y + y) / 2 + 60)], [Math.round(x + (base - x) * 0.3), y + 120], [x, y]]
}

const garden = computed(() => {
  const fl = flowers.map((f, i) => {
    const delay = 250 + i * 150
    const p = stem(f.base, f.x, f.y)
    return {
      ...f,
      delay,
      bloomAt: delay + 1100,
      d: cubicPath(p),
      leaves: [0.38, 0.62].map((t, j) => {
        const at = cubicAt(p, t)
        return { x: at.x, y: at.y, rotate: Math.round(at.angle + ((i + j) % 2 ? 50 : -50)), s: 1.3 + ((i + j) % 3) * 0.2, d: delay + 500 + t * 800 }
      }),
      rings: RINGS.map((ring, k) => ({
        ...ring,
        path: petal(f.r * ring.len, f.r * ring.w),
        angles: Array.from({ length: ring.n }, (_, m) => Math.round((m + (k % 2) * 0.5) * (360 / ring.n) * 10) / 10),
        k,
      })),
      dots: Array.from({ length: 18 }, (_, m) => {
        const a = m * 137.5 * Math.PI / 180
        const rr = f.r * 0.16 * Math.sqrt((m + 0.5) / 18)
        return { x: Math.round(Math.cos(a) * rr * 10) / 10, y: Math.round(Math.sin(a) * rr * 10) / 10 }
      }),
    }
  })
  const bd = buds.map((b, i) => {
    const delay = 400 + i * 170
    return { ...b, delay, bloomAt: delay + 1200, d: cubicPath(stem(b.base, b.x, b.y)) }
  })
  return { fl, bd }
})

const LEAF = 'M0 0C18-16 52-22 84-6C58 12 24 16 0 0Z'
const VEIN = 'M2 0C30-4 56-6 80-5'

const root = ref<SVGSVGElement | null>(null)
const on = ref(false)
let timer: ReturnType<typeof setTimeout>

onMounted(() => {
  if (prefersReducedMotion()) { on.value = true; return }
  // Espera a cortina do PageLoader subir.
  timer = setTimeout(() => { on.value = true }, 1150)

  // Parallax leve com o mouse: camada de trás anda menos que a da frente.
  if (!window.matchMedia('(pointer: fine)').matches) return
  const { $gsap } = useNuxtApp()
  const layers = [0, 1].map(l => root.value!.querySelector(`[data-layer="${l}"]`)!)
  const movers = layers.map((el, l) => ({
    x: $gsap.quickTo(el, 'x', { duration: 1.4, ease: 'power3.out' }),
    y: $gsap.quickTo(el, 'y', { duration: 1.4, ease: 'power3.out' }),
    k: l ? 16 : 8,
  }))
  const onMove = (e: MouseEvent) => {
    const nx = e.clientX / window.innerWidth - 0.5
    const ny = e.clientY / window.innerHeight - 0.5
    movers.forEach(m => { m.x(nx * m.k); m.y(ny * m.k * 0.6) })
  }
  window.addEventListener('mousemove', onMove, { passive: true })
  onBeforeUnmount(() => window.removeEventListener('mousemove', onMove))
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <svg
    ref="root" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice"
    class="block size-full" :class="{ 'is-on': on }" fill="none" aria-hidden="true"
  >
    <defs>
      <!-- Pétala: base mais alaranjada, ponta mais clara. Um tom por anel. -->
      <linearGradient id="dp0" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#c47e00" /><stop offset=".45" stop-color="#f7bd17" /><stop offset="1" stop-color="#ffd84a" /></linearGradient>
      <linearGradient id="dp1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#bd7600" /><stop offset=".5" stop-color="#f5b412" /><stop offset="1" stop-color="#ffd23a" /></linearGradient>
      <linearGradient id="dp2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#b56e00" /><stop offset=".55" stop-color="#f0a90d" /><stop offset="1" stop-color="#ffcb2e" /></linearGradient>
      <linearGradient id="dp3" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#a86400" /><stop offset=".6" stop-color="#e99d0a" /><stop offset="1" stop-color="#fcc12a" /></linearGradient>
      <linearGradient id="dp4" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#9a5a00" /><stop offset="1" stop-color="#eda512" /></linearGradient>
      <linearGradient id="dp5" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8a4f00" /><stop offset="1" stop-color="#e0940c" /></linearGradient>
      <!-- Sombra barata sob cada flor (sem filtro, que pesa no balanço). -->
      <radialGradient id="shade"><stop offset=".55" stop-color="#1f1c10" stop-opacity=".38" /><stop offset="1" stop-color="#1f1c10" stop-opacity="0" /></radialGradient>
      <radialGradient id="bud" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffe06a" /><stop offset="1" stop-color="#d99a0a" /></radialGradient>
    </defs>

    <g v-for="l in [0, 1]" :key="l" :data-layer="l">
      <!-- Botões: haste fina e uma esfera fechada com sépalas. -->
      <g
        v-for="(b, i) in garden.bd.filter(b => b.layer === l)" :key="`b${i}`"
        class="sway" :style="{ transformOrigin: `${b.base}px ${BASE_Y}px`, animationDelay: `${-i * 1.7}s`, animationDuration: '8s' }"
      >
        <path class="bloom-stem" :d="b.d" pathLength="1" stroke="#45602a" stroke-width="4" stroke-linecap="round" :style="{ '--d': `${b.delay}ms` }" />
        <g :transform="`translate(${b.x} ${b.y})`" class="bloom" :style="{ '--d': `${b.bloomAt}ms` }">
          <!-- Sépalas atrás da esfera: só as pontas aparecem dos lados, abraçando o botão. -->
          <g data-petal style="--i: 0">
            <path :d="`M0 ${b.r * 0.55}C${-b.r * 1.15} ${b.r * 0.45} ${-b.r * 1.2} ${-b.r * 0.3} ${-b.r * 0.85} ${-b.r * 0.55}C${-b.r * 0.6} ${-b.r * 0.1} ${-b.r * 0.3} ${b.r * 0.3} 0 ${b.r * 0.55}Z`" fill="#5d7d2c" />
            <path :d="`M0 ${b.r * 0.55}C${b.r * 1.15} ${b.r * 0.45} ${b.r * 1.2} ${-b.r * 0.3} ${b.r * 0.85} ${-b.r * 0.55}C${b.r * 0.6} ${-b.r * 0.1} ${b.r * 0.3} ${b.r * 0.3} 0 ${b.r * 0.55}Z`" fill="#4f6b25" />
          </g>
          <g data-petal style="--i: 1">
            <ellipse cx="0" :cy="-b.r * 0.1" :rx="b.r * 0.82" :ry="b.r * 0.9" fill="url(#bud)" />
            <path :d="`M${-b.r * 0.45} ${-b.r * 0.6}Q0 ${-b.r * 0.2} ${b.r * 0.45} ${-b.r * 0.6}`" stroke="#b77d00" stroke-width="1.4" opacity=".45" />
          </g>
        </g>
      </g>

      <!-- Dálias: haste, folhas e a flor em 4 anéis de pétalas. -->
      <g
        v-for="(f, i) in garden.fl.filter(f => f.layer === l)" :key="`f${i}`"
        class="sway" :style="{ transformOrigin: `${f.base}px ${BASE_Y}px`, animationDelay: `${-i * 1.3}s` }"
      >
        <path class="bloom-stem" :d="f.d" pathLength="1" stroke="#3f5a22" stroke-width="7" stroke-linecap="round" :style="{ '--d': `${f.delay}ms` }" />
        <g v-for="(leaf, j) in f.leaves" :key="j" :transform="`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotate}) scale(${leaf.s})`">
          <g class="bloom-leaf" :style="{ '--d': `${leaf.d}ms` }">
            <path :d="LEAF" fill="#4d6b29" />
            <path :d="VEIN" stroke="#7d9c47" stroke-width="1.2" stroke-linecap="round" />
          </g>
        </g>

        <g :transform="`translate(${f.x} ${f.y}) rotate(${f.rot}) scale(1 ${f.squash})`">
          <ellipse class="bloom-leaf" cx="0" :cy="f.r * 0.12" :rx="f.r * 1.15" :ry="f.r * 1.08" fill="url(#shade)" :style="{ '--d': `${f.bloomAt}ms` }" />
          <g class="bloom" :style="{ '--d': `${f.bloomAt}ms` }">
            <template v-for="ring in f.rings" :key="ring.k">
              <g v-for="(a, m) in ring.angles" :key="m" :transform="`rotate(${a})`">
                <g data-petal :style="{ '--i': ring.k * 2 + (m % 3) }">
                  <path :d="ring.path" :fill="`url(#${ring.grad})`" stroke="#a86400" stroke-width="1" stroke-opacity=".35" />
                  <path v-if="ring.crease" :d="`M0 ${-f.r * ring.len * 0.15}V${-f.r * ring.len * 0.85}`" stroke="#b56f00" stroke-width="1.4" stroke-linecap="round" opacity=".3" />
                </g>
              </g>
            </template>
            <g data-center style="--i: 14">
              <circle :r="f.r * 0.1" fill="#b36a00" />
              <circle v-for="(dot, m) in f.dots" :key="m" :cx="dot.x * 0.6" :cy="dot.y * 0.6" :r="f.r * 0.018" fill="#ffcf3f" opacity=".7" />
            </g>
          </g>
        </g>
      </g>
    </g>
  </svg>
</template>
