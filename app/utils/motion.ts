// Quem pede menos movimento no sistema vê o conteúdo já no estado final.
export const prefersReducedMotion = () =>
  import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches
