export type Waarde = string | number | boolean | null

const WOORDEN = /\b(def|return|if|elif|else|while|for|in|not|and|or|True|False|None|import|from|break|continue|global|class|pass)\b/g

const vet = (tekst: string) => tekst.replace(WOORDEN, '<b>$1</b>')

export const coderegels = (code: string) => code.replace(/\n$/, '').split('\n')

export function kleurPython(regel: string, klas: string) {
  const veilig = regel.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const hekje = [...veilig.matchAll(/"[^"]*"|'[^']*'|#/g)].find(([deel]) => deel === '#')?.index ?? veilig.length
  const voor = veilig.slice(0, hekje)
  const commentaar = veilig.slice(hekje)
  const gekleurd = voor.split(/("[^"]*"|'[^']*')/)
    .map((deel, i) => (i % 2 ? `<span class="${klas}-tekst">${deel}</span>` : vet(deel))).join('')
  return commentaar ? `${gekleurd}<span class="${klas}-commentaar">${commentaar}</span>` : gekleurd
}

export function toonPython(w: unknown) {
  if (w === true) return 'True'
  if (w === false) return 'False'
  return String(w)
}
