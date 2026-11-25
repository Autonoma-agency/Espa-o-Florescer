<!--
  Logo do Espaço Florescer animada (ou só a árvore, com `treeOnly`): a árvore cresce da base do tronco para as
  pontas dos galhos, cada coração brota quando o galho chega até ele e o
  nome entra letra a letra pelo arco; o "Saúde e bem estar" fecha.

  Como funciona:
  - O SVG é a logo vetorizada (assets/logo). O tronco+galhos é um caminho só
    (cor #8F6B2A), revelado por uma máscara de círculos posicionados ao longo
    do esqueleto da árvore (assets/logo/tree-growth.json, gerado por
    logo/tree_skel.py). Cada círculo cresce no instante `t` = distância pelo
    galho desde a base, então a revelação "sobe" pelos galhos.
  - Corações: cada caminho colorido ganha um <g> e aparece com escala, no
    tempo do ponto do galho mais próximo dele.
  - Letras: caminhos dourados; os de cima (arco) entram em ordem de ângulo,
    os de baixo (slogan) no fim.
  Com movimento reduzido, mostra a logo pronta.
-->
<script setup lang="ts">
import raw from '~/assets/logo/espaco-florescer-logo.svg?raw'
import points from '~/assets/logo/tree-growth.json'

// `treeOnly`: só a árvore (sem o nome e o slogan), com o viewBox recortado nela.
// `contain`: o SVG ocupa a caixa inteira do pai (encaixa pela altura também).
const props = withDefaults(defineProps<{ autoplay?: boolean, duration?: number, delay?: number, treeOnly?: boolean, contain?: boolean }>(), {
  autoplay: true, duration: 2.4, delay: 0.2, treeOnly: false, contain: false,
})
const emit = defineEmits<{ done: [] }>()

const NS = 'http://www.w3.org/2000/svg'
const TREE = '#8F6B2A'
const TEXT = '#D7B520'
const svgMarkup = raw.replace(/<title>[\s\S]*?<\/title>/, '').replace(/ width="\d+" height="\d+"/, ` class="${props.contain ? 'block size-full' : 'block h-auto w-full'}"`)

const host = ref<HTMLElement | null>(null)
const ready = ref(false)
let tl: gsap.core.Timeline | null = null
let parts: { tree: SVGGElement, mask: SVGMaskElement, circles: SVGCircleElement[], hearts: { g: SVGGElement, t: number }[], arc: SVGGElement[], tagline: SVGGElement[] } | null = null

function wrap(el: SVGGraphicsElement) {
  const g = document.createElementNS(NS, 'g')
  el.parentNode!.insertBefore(g, el)
  g.appendChild(el)
  return g
}

function setup() {
  const svg = host.value!.querySelector('svg')!
  const paths = [...svg.querySelectorAll('path')]
  const treePath = paths.find(p => p.getAttribute('fill')?.toUpperCase() === TREE)!
  const allText = paths.filter(p => p.getAttribute('fill')?.toUpperCase() === TEXT)
  let heartPaths = paths.filter(p => p !== treePath && !allText.includes(p))
  if (props.treeOnly) {
    allText.forEach(p => p.remove())
    // Sobras coloridas da vetorização perto do texto (fora da copa) saem junto.
    const tb = treePath.getBBox()
    const tt = treePath.transform.baseVal.consolidate()?.matrix
    const x0 = tb.x + (tt?.e ?? 0) - 60
    const x1 = x0 + tb.width + 120
    const y0 = tb.y + (tt?.f ?? 0) - 90
    heartPaths = heartPaths.filter((p) => {
      const b = p.getBBox()
      const m = p.transform.baseVal.consolidate()?.matrix
      const cx = b.x + b.width / 2 + (m?.e ?? 0)
      const cy = b.y + b.height / 2 + (m?.f ?? 0)
      const inside = cx > x0 && cx < x1 && cy > y0
      if (!inside) p.remove()
      return inside
    })
  }
  const text = props.treeOnly ? [] : allText
  // A máscara vai num <g> sem transform: no próprio caminho ela herdaria o
  // translate dele e os círculos (em coordenadas do viewBox) sairiam do lugar.
  const tree = wrap(treePath)

  // Máscara de crescimento do tronco e galhos.
  const id = `tree-grow-${Math.random().toString(36).slice(2, 8)}`
  const defs = document.createElementNS(NS, 'defs')
  const mask = document.createElementNS(NS, 'mask')
  mask.setAttribute('id', id)
  mask.setAttribute('maskUnits', 'userSpaceOnUse')
  const vb = svg.viewBox.baseVal
  ;['x', 'y', 'width', 'height'].forEach((k, i) => mask.setAttribute(k, String([vb.x, vb.y, vb.width, vb.height][i])))
  const circles = points.map((p) => {
    const c = document.createElementNS(NS, 'circle')
    c.setAttribute('cx', String(p.x))
    c.setAttribute('cy', String(p.y))
    c.setAttribute('r', '0')
    c.setAttribute('fill', '#fff')
    mask.appendChild(c)
    return c
  })
  defs.appendChild(mask)
  svg.insertBefore(defs, svg.firstChild)
  tree.setAttribute('mask', `url(#${id})`)

  // Coração brota quando o galho mais próximo chega nele.
  const hearts = heartPaths.map((p) => {
    const b = p.getBBox()
    const m = p.transform.baseVal.consolidate()?.matrix
    const cx = b.x + b.width / 2 + (m?.e ?? 0)
    const cy = b.y + b.height / 2 + (m?.f ?? 0)
    let best = points[0]!
    let bestD = Infinity
    for (const pt of points) {
      const d = (pt.x - cx) ** 2 + (pt.y - cy) ** 2
      if (d < bestD) { bestD = d; best = pt }
    }
    // Só a árvore: pedaço longe de qualquer galho é sobra da vetorização.
    if (props.treeOnly && bestD > 70 ** 2) { p.remove(); return null }
    return { g: wrap(p), t: best.t }
  }).filter(h => h !== null)

  // Letras: arco em cima (ordem de ângulo em volta do centro), slogan embaixo.
  const treeBox = tree.getBBox()
  const treeBottom = treeBox.y + treeBox.height
  const cx0 = vb.x + vb.width / 2
  const cy0 = vb.y + vb.height * 0.62
  const letters = text.map((p) => {
    const b = p.getBBox()
    const m = p.transform.baseVal.consolidate()?.matrix
    const x = b.x + b.width / 2 + (m?.e ?? 0)
    const y = b.y + b.height / 2 + (m?.f ?? 0)
    return { g: wrap(p), x, y, angle: Math.atan2(y - cy0, x - cx0) }
  })
  const arc = letters.filter(l => l.y < treeBottom).sort((a, b) => a.angle - b.angle).map(l => l.g)
  const tagline = letters.filter(l => l.y >= treeBottom).sort((a, b) => a.x - b.x).map(l => l.g)

  parts = { tree, mask, circles, hearts, arc, tagline }

  // Só a árvore: recorta o viewBox na árvore + corações (com folga).
  if (props.treeOnly) {
    const b = svg.getBBox()
    const pad = 12
    // Sem folga embaixo: a base do tronco encosta no fim da caixa.
    svg.setAttribute('viewBox', `${b.x - pad} ${b.y - pad} ${b.width + pad * 2} ${b.height + pad}`)
  }
  // Encaixado na caixa: alinha pela base (o tronco fica no fim da caixa).
  if (props.contain) {
    svg.setAttribute('preserveAspectRatio', 'xMidYMax meet')
  }
}

function play() {
  if (!parts) return
  const { $gsap } = useNuxtApp()
  tl?.kill()
  const { tree, mask, circles, hearts, arc, tagline } = parts
  const D = props.duration
  const t0 = props.delay
  tree.setAttribute('mask', `url(#${mask.id})`)

  tl = $gsap.timeline({
    onComplete: () => {
      // Pronto: tira a máscara para o contorno da árvore ficar nítido.
      tree.removeAttribute('mask')
      emit('done')
    },
  })
  points.forEach((p, i) => {
    tl!.fromTo(circles[i]!, { attr: { r: 0 } }, { attr: { r: p.r }, duration: 0.5, ease: 'power2.out' }, t0 + p.t * D)
  })
  hearts.forEach(({ g, t }) => {
    tl!.fromTo(g,
      { scale: 0.3, rotation: -30, opacity: 0, transformOrigin: '50% 80%' },
      { scale: 1, rotation: 0, opacity: 1, duration: 0.6, ease: 'back.out(2.4)' },
      // Junto com a chegada do galho: a borda do coração foi vetorizada no
      // mesmo caminho do tronco e apareceria sozinha como um contorno.
      Math.max(t0, t0 + t * D - 0.08))
  })
  if (arc.length) tl.fromTo(arc, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.05 }, t0 + D * 0.35)
  if (tagline.length) tl.fromTo(tagline, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.025 }, t0 + D + 0.3)
}

onMounted(() => {
  setup()
  ready.value = true
  if (prefersReducedMotion()) { parts?.tree.removeAttribute('mask'); emit('done'); return }
  if (props.autoplay) play()
})
onBeforeUnmount(() => tl?.kill())

defineExpose({ play })
</script>

<template>
  <!-- Escondido até a montagem, para não piscar a logo pronta antes de crescer. -->
  <!-- Só a árvore é decorativa (o nome já está na página). -->
  <div
    ref="host" v-bind="treeOnly ? { 'aria-hidden': 'true' } : { 'role': 'img', 'aria-label': 'Espaço Florescer — Saúde e Bem Estar' }"
    :class="[ready ? 'opacity-100' : 'opacity-0', { 'size-full': contain }]" v-html="svgMarkup"
  />
</template>
