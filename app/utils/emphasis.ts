// Marca palavras-chave dos títulos do CMS com *asteriscos* para o
// destaque em itálico do design ("Use italicized treatments sparingly").
// Ex.: 'Pode chegar *sem saber explicar*' -> palavras com `em: true`.
export function splitEmphasis(text: string) {
  let em = false
  return text.split(' ').map((raw) => {
    let word = raw
    if (word.startsWith('*')) { em = true; word = word.slice(1) }
    const current = em
    if (word.endsWith('*')) { em = false; word = word.slice(0, -1) }
    return { word, em: current }
  })
}
