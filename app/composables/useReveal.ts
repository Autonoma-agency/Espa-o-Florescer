import type { Ref } from 'vue'

// Animações de entrada por scroll. `mode: 'fill'` reproduz o efeito de
// título que "acende" palavra por palavra conforme a rolagem.
export function useReveal(target: Ref<HTMLElement | null>, mode: 'fade' | 'fill' = 'fade') {
  onMounted(() => {
    const { $gsap } = useNuxtApp()
    const el = target.value
    if (!el || !$gsap || prefersReducedMotion()) return

    const ctx = $gsap.context(() => {
      if (mode === 'fill') {
        const words = el.querySelectorAll('[data-word]')
        $gsap.fromTo(words, { opacity: 0.14, yPercent: 22 }, {
          opacity: 1,
          yPercent: 0,
          stagger: 0.1,
          ease: 'none',
          // Termina cedo o bastante para títulos no fim da página acenderem por inteiro.
          scrollTrigger: { trigger: el, start: 'top 92%', end: 'bottom 70%', scrub: true },
        })
      }
      else {
        // Dentro de um trilho horizontal (.rail, só no celular) o deslocamento
        // vertical seria cortado pelo overflow do trilho: lá os cartões entram
        // deslizando da direita.
        const items = [...el.querySelectorAll<HTMLElement>('[data-reveal]')]
        const inRail = (n: HTMLElement) => !!n.closest('.rail') && window.matchMedia('(width < 48rem)').matches
        const groups = [
          { nodes: items.filter(n => !inRail(n)), from: { y: 36 } },
          { nodes: items.filter(inRail), from: { x: 48 } },
        ]
        for (const g of groups) {
          if (!g.nodes.length) continue
          $gsap.from(g.nodes, {
            ...g.from,
            opacity: 0,
            duration: 1.2,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          })
        }
      }
    }, el)

    onBeforeUnmount(() => ctx.revert())
  })
}
