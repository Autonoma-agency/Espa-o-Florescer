// Hover dos botões (.btn): marca onde o mouse entrou/saiu (--x, --y) e o
// diâmetro do círculo que, a partir desse ponto, cobre o botão inteiro (--d).
// O círculo em si é o ::before do .btn (main.css).
export default defineNuxtPlugin(() => {
  function mark(btn: HTMLElement, e: MouseEvent) {
    const r = btn.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    const far = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y))
    btn.style.setProperty('--x', `${x}px`)
    btn.style.setProperty('--y', `${y}px`)
    btn.style.setProperty('--d', `${Math.ceil(far * 2) + 2}px`)
  }
  // mouseover/mouseout borbulham: um listener só serve para todos os botões,
  // inclusive os que entram na página depois (troca de rota).
  const handler = (e: MouseEvent) => {
    const btn = (e.target as Element | null)?.closest?.('.btn') as HTMLElement | null
    if (!btn || btn.contains(e.relatedTarget as Node | null)) return
    mark(btn, e)
  }
  document.addEventListener('mouseover', handler, { passive: true })
  document.addEventListener('mouseout', handler, { passive: true })
})
