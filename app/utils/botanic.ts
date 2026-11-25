// Geometria compartilhada pelas ilustrações botânicas (jardim do hero e
// trepadeira do scroll). Tudo em coordenadas locais com a base em (0,0).

export type Point = [number, number]

// Folha apontando para +x, presa pela base.
export const LEAF_PATH = 'M0 0C8-9 24-10 34 0C24 9 8 8 0 0Z'

// Pétalas apontando para cima (-y), presas pela base.
export const PETAL_PATHS = {
  long: 'M0 0C-7-9-8-24 0-32C8-24 7-9 0 0Z',
  round: 'M0 0C-14-6-15-24 0-28C15-24 14-6 0 0Z',
} as const

export interface FlowerStyle {
  petals: number
  shape: keyof typeof PETAL_PATHS
  color: string
  center: string
  inner?: string
}

// Ponto e ângulo da tangente (graus) de uma Bézier cúbica em t.
export function cubicAt([p0, p1, p2, p3]: Point[], t: number) {
  const u = 1 - t
  const at = (i: 0 | 1) => u * u * u * p0[i] + 3 * u * u * t * p1[i] + 3 * u * t * t * p2[i] + t * t * t * p3[i]
  const d = (i: 0 | 1) => 3 * u * u * (p1[i] - p0[i]) + 6 * u * t * (p2[i] - p1[i]) + 3 * t * t * (p3[i] - p2[i])
  // Arredonda para o servidor e o navegador gerarem o mesmo SVG (hidratação).
  const round = (n: number) => Math.round(n * 100) / 100
  return { x: round(at(0)), y: round(at(1)), angle: round(Math.atan2(d(1), d(0)) * 180 / Math.PI) }
}

export const cubicPath = ([p0, p1, p2, p3]: Point[]) =>
  `M${p0[0]} ${p0[1]}C${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${p3[0]} ${p3[1]}`

// Aleatório determinístico: o mesmo desenho a cada carregamento.
export function seededRandom(seed: number) {
  let a = seed
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0
    let t = Math.imul(a ^ a >>> 15, 1 | a)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}
