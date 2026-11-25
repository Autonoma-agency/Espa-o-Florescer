import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

// Scroll suave (Lenis) sincronizado com o ticker do GSAP/ScrollTrigger,
// mesma combinação observada no bundle do site estudado.
export default defineNuxtPlugin((nuxtApp) => {
  gsap.registerPlugin(ScrollTrigger)

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // Rolagem bem suave: lerp baixo (a página "desliza" até parar) e cada giro
  // da roda anda um pouco menos. Touch fica nativo (mais natural no celular).
  const lenis = reduced ? null : new Lenis({ lerp: 0.065, wheelMultiplier: 0.85, smoothWheel: true, syncTouch: false })

  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(time => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
  }

  // A cada troca de página: volta ao topo (ou vai até a âncora do link, ex.:
  // /sobre#duvidas) e recalcula gatilhos.
  // A âncora só existe depois da transição (out-in) da página nova, então
  // procura por ela por até ~2 s.
  function goToHash(tries = 20) {
    const hash = window.location.hash
    if (!hash) return
    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (!target) {
      if (tries > 0) setTimeout(() => goToHash(tries - 1), 100)
      return
    }
    const top = target.getBoundingClientRect().top + window.scrollY - 96
    if (lenis) lenis.scrollTo(top, { duration: 1.2 })
    else window.scrollTo({ top })
  }

  nuxtApp.hook('page:finish', () => {
    lenis?.scrollTo(0, { immediate: true })
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      goToHash()
    })
  })

  return { provide: { gsap, ScrollTrigger, lenis } }
})
