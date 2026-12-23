// The start of a domain page and of a lesson plan: the eindtermen as a list with a link to SLO,
// the prior knowledge as a list with a link to each lesson, and the written introduction.
// Everything here turns text into HTML; scripts/site.mjs reads the files and places the result.

export interface Eindterm { naam: string, tekst: string, url: string }
export type Eindtermen = Record<string, Eindterm>

const CODE = /^([A-R]\d)\b/
const LESCODE = /\b(?:[A-Z]\d|[SP]|UX\d)\.\d+\b/g

const escaped = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Code, tags and entities may hold brackets, commas and semicolons that don't separate items.
function verberg(html: string): { tekst: string, terug: (s: string) => string } {
  const bewaard: string[] = []
  const tekst = html.replace(/<code>[\s\S]*?<\/code>|<[^>]+>|&#?\w+;/g, (m) => {
    bewaard.push(m)
    return `\uE000${bewaard.length - 1}\uE001`
  })
  return { tekst, terug: (s) => s.replace(/\uE000(\d+)\uE001/g, (_, i: string) => bewaard[Number(i)] ?? '') }
}

// Split where `grens` (a sticky pattern) matches outside brackets.
function splits(tekst: string, grens: RegExp): string[] {
  const delen: string[] = []
  let diepte = 0
  let begin = 0
  for (let i = 0; i < tekst.length; i += 1) {
    if (tekst[i] === '(') diepte += 1
    else if (tekst[i] === ')') diepte = Math.max(0, diepte - 1)
    if (diepte > 0) continue
    grens.lastIndex = i + 1
    const m = grens.exec(tekst)
    if (!m) continue
    delen.push(tekst.slice(begin, i + 1))
    begin = i + 1 + m[0].length
    i = begin - 1
  }
  return [...delen, tekst.slice(begin)].map((d) => d.trim()).filter(Boolean)
}

// "B1 (standaardalgoritme herkennen), D2 (code lezen)" -> [{ code: 'B1', les: 'standaard…' }, …].
// Names between code and brackets, "met C5 als voorkennis" and closing sentences are left out.
export function eindtermenVanLes(cel: string): { code: string, les: string }[] {
  const { tekst, terug } = verberg(cel)
  return splits(tekst.replace(/,? met [^()]* als voorkennis/g, ''), /(?:[,;] | en |,? met een eerste blik op )(?=[A-R]\d\b)/y)
    .flatMap((deel) => {
      const code = deel.match(CODE)?.[1]
      if (!code) return []
      const open = deel.indexOf('(')
      return [{ code, les: open < 0 ? '' : terug(deel.slice(open + 1, deel.lastIndexOf(')'))) }]
    })
}

export function eindtermenLijst(cel: string, bron: Eindtermen): string {
  const items = eindtermenVanLes(cel).map(({ code, les }) => {
    const term = bron[code]
    if (!term) throw new Error(`eindterm ${code} staat niet in eindtermen.json`)
    return `<li><a href="${term.url}" rel="noopener">${code} ${escaped(term.naam)}</a>${les ? `<span>${les}</span>` : ''}</li>`
  })
  return `<ul class="termen-les">${items.join('')}</ul>`
}

// Lesson codes become links, except inside an existing link or code.
export function linkLessen(html: string, bestaat: (code: string) => boolean): string {
  return html.split(/(<a\b[\s\S]*?<\/a>|<code>[\s\S]*?<\/code>|<[^>]+>)/).map((deel, i) =>
    (i % 2 ? deel : deel.replace(LESCODE, (c) => (bestaat(c) ? `<a href="/les/${c}/">${c}</a>` : c)))).join('')
}

// One item per piece of prior knowledge: the first sentence is a list, separated by ";" or by a
// comma after brackets. Every later sentence ("Vwo, opdracht 5: …") stays whole.
export function voorkennisLijst(cel: string): string {
  const { tekst, terug } = verberg(cel)
  const [eerste = '', ...zinnen] = splits(tekst, /(?<=\.)\s+(?=[A-Z])/y)
  const items = [...splits(eerste.replace(/\.$/, ''), /;\s+|(?<=\)),\s+/y), ...zinnen]
  if (items.length < 2) return cel
  return `<ul>${items.map((d) => `<li>${terug(d.replace(/^en /, ''))}</li>`).join('')}</ul>`
}

// The introduction stands between the title of a lesson plan and its table.
export function introVanLesplan(md: string): string {
  return md.match(/^# [^\n]*\n([\s\S]*?)(?=^\||^## )/m)?.[1]?.trim() ?? ''
}

// domein.md: the title, the introduction, "## Voor je begint" and a "## <unit>" per unit.
export function leesDomein(md: string): { intro: string, delen: Map<string, string> } {
  const [voor = '', ...rest] = md.split(/^## /m)
  const delen = new Map(rest.map((d) => {
    const [kop = '', ...regels] = d.split('\n')
    return [kop.trim(), regels.join('\n').trim()]
  }))
  return { intro: voor.replace(/^# .*\n/, '').trim(), delen }
}
