<!--
  Trepadeira que desce a página junto com o scroll: a linha se desenha até a
  altura que o leitor alcançou e as folhas e flores brotam conforme ela passa.
  Uma flor (narciso em SVG, NarcissusFlower) vai na ponta da linha, girando conforme
  anda. Se a página tiver um `[data-vine-start]` (hero da home), a linha começa
  ali e a ponta parte exatamente desse ponto; senão, começa abaixo da dobra.
  Fica atrás do conteúdo (ver z-index de `main section > *` no main.css).
-->
<script setup lang="ts">
import type { FlowerStyle, Point } from '~/utils/botanic'

interface Leaf { x: number, y: number, rotate: number, scale: number }
interface Flower { x: number, y: number, scale: number, style: FlowerStyle }

const FLOWERS: FlowerStyle[] = [
  { petals: 8, shape: 'long', color: '#ffd21f', center: '#99801b' },
  { petals: 5, shape: 'round', color: '#ffe684', center: '#d2ae1d' },
  { petals: 10, shape: 'long', color: '#d2ae1d', center: '#ffe684' },
  { petals: 6, shape: 'round', color: '#ffd21f', inner: '#ffe684', center: '#efe7d9' },
]
// A ponta da linha acompanha esta fração da altura da janela.
const LEAD = 0.72
// Com ponto de partida baixo na tela (ex.: foto da Sobre), a flor vai subindo
// até o meio da janela nos primeiros MID_SPAN × altura da janela de scroll.
const MID = 0.5
const MID_SPAN = 0.8
// Giro da flor da ponta, em graus por pixel percorrido na linha.
const SPIN = 0.22
// Giro da flor pelo mouse (só antes do scroll), em graus por pixel movido.
const MOUSE_SPIN = 0.35

const root = ref<HTMLElement | null>(null)
const path = ref<SVGPathElement | null>(null)
const size = reactive({ w: 0, h: 0 })
const model = shallowRef<{ d: string, leaves: Leaf[], flowers: Flower[] }>({ d: '', leaves: [], flowers: [] })
const tip = ref<HTMLElement | null>(null)
const route = useRoute()

// Curvas em S de uma margem à outra, sempre descendo (y monotônico).
// `start`: ponto de partida (em px do container), quando a página define um.
function build(w: number, h: number, start?: Point) {
  const vh = window.innerHeight
  const mobile = w < 768
  const rnd = seededRandom(7)
  const left = w * (mobile ? 0.1 : 0.06)
  const right = w - left
  // Descida por travessia (de uma margem à outra): ~1 tela, para a curva ficar
  // mais em pé e menos diagonal.
  const stepY = Math.max(560, vh * (mobile ? 0.85 : 1.05))

  // Começa logo abaixo da primeira dobra, para não cruzar o título do hero.
  // Em páginas curtas, começa mais cedo para ainda caber uma curva.
  const nodes: Point[] = [start ?? [left + (right - left) * 0.16, Math.min(vh * 0.98, h * 0.35)]]
  let side = 1
  for (;;) {
    const y = nodes.at(-1)![1] + stepY * (0.85 + rnd() * 0.3)
    if (y > h - 70) break
    nodes.push([side > 0 ? right - rnd() * w * 0.05 : left + rnd() * w * 0.05, y])
    side *= -1
  }
  if (nodes.length < 2) return { d: '', leaves: [], flowers: [] }

  let d = `M${nodes[0]![0]} ${nodes[0]![1]}`
  const leaves: Leaf[] = []
  const flowers: Flower[] = []
  nodes.slice(1).forEach((to, i) => {
    const from = nodes[i]!
    // Alças verticais longas: a linha sai e chega quase na vertical.
    const dy = (to[1] - from[1]) * 0.66
    const curve: Point[] = [from, [from[0], from[1] + dy], [to[0], to[1] - dy], to]
    d += `C${curve[1]![0]} ${curve[1]![1]} ${curve[2]![0]} ${curve[2]![1]} ${to[0]} ${to[1]}`

    ;[0.2, 0.42, 0.63, 0.82].forEach((t, j) => {
      const at = cubicAt(curve, t)
      leaves.push({ x: at.x, y: at.y, rotate: at.angle + ((i + j) % 2 ? 58 : -58), scale: (mobile ? 0.6 : 0.85) + rnd() * 0.3 })
    })
    flowers.push({ x: to[0], y: to[1], scale: (mobile ? 0.7 : 1.05) + rnd() * 0.35, style: FLOWERS[i % FLOWERS.length]! })
  })
  return { d, leaves, flowers }
}

onMounted(() => {
  const { $gsap } = useNuxtApp()
  const el = root.value!
  const reduced = prefersReducedMotion()
  let total = 0
  let ys: number[] = [] // y do traço a cada fração do comprimento
  let pts: DOMPoint[] = [] // ponto do traço a cada fração (para a flor da ponta)
  let items: { el: Element, y: number }[] = []
  let lastTop = Number.NaN
  let lead = LEAD
  // Flor da ponta: posição e giro do scroll (atualizados no update) e giro
  // extra do mouse, com inércia (spin persegue spinTarget).
  let tipX = 0
  let tipY = 0
  let tipAt = 0
  let spin = 0
  let spinTarget = 0
  // Caixas das linhas de texto da página (em px do container): quando a flor
  // passa por cima de uma delas, ela desbota e encolhe para não atrapalhar a
  // leitura. Recalculadas a cada rebuild (resize, troca de página).
  let textBoxes: { l: number, t: number, r: number, b: number }[] = []
  let overText = false

  function collectText() {
    const box = el.getBoundingClientRect()
    const range = document.createRange()
    textBoxes = []
    const nodes = document.querySelectorAll('main :is(h1, h2, h3, h4, p, li, dt, dd, blockquote, summary, a, .eyebrow)')
    for (const node of nodes) {
      if (!node.textContent?.trim()) continue
      range.selectNodeContents(node)
      for (const r of range.getClientRects()) {
        if (r.width < 2 || r.height < 2) continue
        textBoxes.push({ l: r.left - box.left, t: r.top - box.top, r: r.right - box.left, b: r.bottom - box.top })
      }
    }
  }

  // A flor (círculo um pouco menor que a imagem) toca alguma linha de texto?
  function hitsText() {
    const rad = (tip.value?.offsetWidth ?? 0) * 0.42
    return textBoxes.some(b => tipX + rad > b.l && tipX - rad < b.r && tipY + rad > b.t && tipY - rad < b.b)
  }

  function layoutOffset(node: HTMLElement) {
    let x = 0
    let y = 0
    for (let n: HTMLElement | null = node; n; n = n.offsetParent as HTMLElement | null) {
      x += n.offsetLeft
      y += n.offsetTop
    }
    return { x, y }
  }

  async function rebuild() {
    size.w = el.clientWidth
    size.h = el.clientHeight
    // Ponto de partida definido pela página (hero da home).
    // Mede pela posição de layout (offsetLeft/Top), que ignora transforms:
    // assim o reveal e o parallax em andamento não deslocam o ponto.
    const anchor = document.querySelector<HTMLElement>('[data-vine-start]')
    let start: Point | undefined
    if (anchor) {
      const a = layoutOffset(anchor)
      const box = layoutOffset(el)
      start = [Math.round(a.x - box.x), Math.round(a.y - box.y)]
    }
    model.value = build(size.w, size.h, start)
    // Com ponto de partida, a ponta começa nele com a página no topo.
    lead = start ? start[1] / window.innerHeight : LEAD
    await nextTick()
    const p = path.value
    total = p ? p.getTotalLength() : 0
    pts = p ? Array.from({ length: 401 }, (_, i) => p.getPointAtLength(total * i / 400)) : []
    ys = pts.map(pt => pt.y)
    if (p) p.style.strokeDasharray = `${total}`
    items = [...el.querySelectorAll('[data-vine-item]')].map(node => ({ el: node, y: Number((node as HTMLElement).dataset.y) }))
    collectText()
    lastTop = Number.NaN
  }

  function placeTip() {
    if (tip.value) tip.value.style.transform = `translate(${tipX}px, ${tipY}px) translate(-50%, -50%) rotate(${tipAt * SPIN + spin}deg)`
  }

  // Antes do scroll (flor ainda no ponto de partida), o mouse gira a flor:
  // cada pixel de movimento soma giro (direita/baixo = horário).
  function onMouseMove(e: MouseEvent) {
    if (tipAt > 1) return
    spinTarget += (e.movementX + e.movementY * 0.5) * MOUSE_SPIN
  }
  function spinTick() {
    if (Math.abs(spinTarget - spin) < 0.01) return
    spin += (spinTarget - spin) * 0.08
    placeTip()
  }

  function update() {
    spinTick()
    const top = el.getBoundingClientRect().top
    if (top === lastTop || !path.value) return
    lastTop = top
    // Fração da janela onde fica a ponta: parte de `lead` e, se começou abaixo
    // do meio, sobe suavemente até o meio. (A subida é mais lenta que o
    // scroll, então a linha nunca recua.)
    const vh = window.innerHeight
    let at = lead
    if (lead > MID) {
      const k = Math.min(1, Math.max(0, window.scrollY / (vh * MID_SPAN)))
      at = lead + (MID - lead) * k * k * (3 - 2 * k)
    }
    const reach = reduced ? Infinity : vh * at - top

    // Comprimento do traço cuja ponta está na altura `reach`.
    let i = ys.findIndex(y => y >= reach)
    if (i < 0) i = ys.length - 1
    const prev = ys[i - 1] ?? ys[0]!
    const frac = i > 0 && ys[i]! > prev ? Math.min(1, Math.max(0, (reach - prev) / (ys[i]! - prev))) : 0
    const drawn = i === 0 ? 0 : total * (i - 1 + frac) / 400
    path.value.style.strokeDashoffset = `${total - drawn}`

    // Flor na ponta da linha (parada no início com movimento reduzido).
    if (pts.length) {
      tipAt = reduced ? 0 : drawn
      const k = Math.min(400, tipAt / total * 400)
      const a = pts[Math.floor(k)]!
      const b = pts[Math.min(400, Math.floor(k) + 1)]!
      const f = k - Math.floor(k)
      tipX = a.x + (b.x - a.x) * f
      tipY = a.y + (b.y - a.y) * f
      placeTip()
      const hit = hitsText()
      if (hit !== overText) {
        overText = hit
        tip.value?.classList.toggle('is-over-text', hit)
      }
    }

    for (const item of items) item.el.classList.toggle('is-on', item.y <= reach - 12)
  }

  let timer: ReturnType<typeof setTimeout>
  const observer = new ResizeObserver(() => {
    clearTimeout(timer)
    timer = setTimeout(rebuild, 150)
  })
  observer.observe(el)
  $gsap.ticker.add(update)
  const mouse = !reduced && window.matchMedia('(pointer: fine)').matches
  if (mouse) window.addEventListener('mousemove', onMouseMove, { passive: true })
  // A trepadeira fica no layout: ao trocar de página, recalcula o caminho
  // (o ponto de partida muda ou some).
  // O timer é só um fallback: com transição de página (out-in), a página nova
  // ainda não está no DOM aos 700 ms; o hook do fim da transição recalcula de novo.
  watch(() => route.path, () => { clearTimeout(timer); timer = setTimeout(rebuild, 700) })
  const nuxtApp = useNuxtApp()
  const later = () => { clearTimeout(timer); timer = setTimeout(rebuild, 50) }
  const offHooks = [nuxtApp.hook('page:transition:finish', later), nuxtApp.hook('page:finish', later)]

  onBeforeUnmount(() => {
    offHooks.forEach(off => off())
    clearTimeout(timer)
    observer.disconnect()
    $gsap.ticker.remove(update)
    if (mouse) window.removeEventListener('mousemove', onMouseMove)
  })
})
</script>

<template>
  <div ref="root" class="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
    <svg v-if="model.d" :width="size.w" :height="size.h" :viewBox="`0 0 ${size.w} ${size.h}`" class="block" fill="none">
      <path ref="path" :d="model.d" stroke="#87815f" stroke-width="1.75" stroke-linecap="round" stroke-dasharray="0 999999" />
      <g
        v-for="(leaf, i) in model.leaves" :key="`leaf-${i}`" data-vine-item :data-y="leaf.y"
        :transform="`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotate}) scale(${leaf.scale})`"
      >
        <path class="bloom-leaf" :d="LEAF_PATH" fill="#87815f" />
      </g>
      <g
        v-for="(flower, i) in model.flowers" :key="`flower-${i}`" data-vine-item :data-y="flower.y"
        :transform="`translate(${flower.x} ${flower.y}) scale(${flower.scale})`"
      >
        <BotanicFlower v-bind="flower.style" />
      </g>
    </svg>
    <div
      v-show="model.d" ref="tip"
      class="group/tip absolute left-0 top-0 aspect-square w-[clamp(96px,12vw,200px)] will-change-transform"
    >
      <!-- Sobre texto (.is-over-text): desbota e encolhe, sem sombra. -->
      <NarcissusFlower
        class="block size-full drop-shadow-[0_8px_14px_rgba(31,28,16,.35)] transition-[opacity,scale,filter] duration-500 ease-out group-[.is-over-text]/tip:scale-[.72] group-[.is-over-text]/tip:opacity-20 group-[.is-over-text]/tip:drop-shadow-none"
      />
    </div>
  </div>
</template>
