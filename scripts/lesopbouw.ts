export const zonderTags = (html: string) => [...html.matchAll(/(?:^|>)([^<]*)/g)].map((m) => m[1]).join('')

export const ditLeerJe = (werkblad: string) => werkblad.match(/^\*\*Dit leer je\.\*\* (.+)$/m)?.[1] ?? ''

const HINT = /<li>\s*(?:<p>)?<strong>([^<]+), hint (\d+)\.<\/strong>\s*([\s\S]*?)(?:<\/p>)?\s*<\/li>/g

const begintMet = (kop: string, naam: string) => kop.startsWith(naam) && !/^[a-z0-9]/.test(kop.slice(naam.length))

const EINDE: Record<string, RegExp> = { h2: /<h3[^>]*>Extra|<\/section>/, h3: /<h[23]|<\/section>/, p: /<p><strong>|<blockquote|<h[23]|<\/section>/ }

function plekVoorHints(html: string, onderdeel: string) {
  const naam = onderdeel.toLowerCase()
  const zonderLetter = naam.replace(/(\d)[a-z]+$/, '$1')
  const koppen = [...html.matchAll(/<(h[23])[^>]*>([\s\S]*?)<\/\1>|<p><strong>([^<]*)<\/strong>/g)].map((m) => ({ niveau: m[1] ?? 'p', tekst: zonderTags(m[2] ?? m[3]).trim().toLowerCase(), na: m.index + m[0].length }))
  const kop = koppen.find((k) => k.niveau === 'h2' && begintMet(k.tekst, naam))
    ?? koppen.find((k) => begintMet(k.tekst, naam))
    ?? koppen.find((k) => begintMet(k.tekst, zonderLetter))
    ?? koppen.find((k) => naam === 'extra' && k.tekst.includes('(extra)'))
  if (!kop) return -1
  const einde = html.slice(kop.na).search(EINDE[kop.niveau])
  return einde < 0 ? -1 : kop.na + einde
}

type Hint = { onderdeel: string; nummer: string; tekst: string }

const hintHtml = (h: Hint, naam: string) => `<details class="hint"><summary>${naam}</summary><p>${h.tekst}</p></details>`

export function hintsBijOpdrachten(html: string, waar: string) {
  const begin = html.search(/<section [^>]*id="hints"/)
  if (begin < 0) return html
  const einde = html.indexOf('</section>', begin) + '</section>'.length
  const blok = html.slice(begin, einde)
  const hints: Hint[] = [...blok.matchAll(HINT)].map(([, onderdeel, nummer, tekst]) => ({ onderdeel, nummer, tekst }))
  const punten = blok.match(/<li>/g)?.length ?? 0
  if (hints.length !== punten) throw new Error(`${waar}: ${punten - hints.length} hint(s) niet als "**Opdracht 2, hint 1.** …" geschreven`)
  let rest = html.slice(0, begin)
  const los: Hint[] = []
  for (const [onderdeel, bij] of Map.groupBy(hints, (h) => h.onderdeel.replace(/(\d)[a-z]+$/, '$1'))) {
    const plek = plekVoorHints(rest, bij[0].onderdeel)
    if (plek < 0) { los.push(...bij); continue }
    const lijst = bij.map((h) => hintHtml(h, `Hint ${h.nummer}${h.onderdeel === onderdeel ? '' : ` bij ${h.onderdeel.slice(onderdeel.length)}`}`)).join('')
    rest = `${rest.slice(0, plek)}<div class="hints" role="group" aria-label="Hints bij ${onderdeel}">${lijst}</div>${rest.slice(plek)}`
  }
  const over = los.length ? `<section class="wb-opdracht hints-los" aria-labelledby="hints-los-kop"><h2 id="hints-los-kop">Hints</h2><div class="hints">${los.map((h) => hintHtml(h, `${h.onderdeel}, hint ${h.nummer}`)).join('')}</div></section>` : ''
  return rest + over + blok.replace('class="', 'class="hints-papier ') + html.slice(einde)
}

const ALTIJD_OPEN = new Set(['leerdoelen', 'materiaal', 'lesverloop-in-een-oogopslag'])

export const vouwDeel = (html: string, id: string) => {
  if (ALTIJD_OPEN.has(id)) return html
  const kop = html.match(/^<h2[\s\S]*?<\/h2>/)?.[0]
  return kop ? `<details class="lp-vouw"><summary>${kop}</summary>${html.slice(kop.length)}</details>` : html
}

export function metFeiten(voor: string, delen: string) {
  const [, kop, rest] = voor.match(/^(\s*<h1>[\s\S]*?<\/h1>)?([\s\S]*)$/) ?? []
  const feiten = rest?.trim() ? `<details class="lp-vouw lp-feiten"><summary><h2>Eindtermen en voorkennis</h2></summary>${rest}</details>` : ''
  const eersteVouw = delen.search(/<section [^>]*><details class="lp-vouw">/)
  const plek = eersteVouw < 0 ? delen.length : eersteVouw
  return (kop ?? '') + delen.slice(0, plek) + feiten + delen.slice(plek)
}

const eersteSlide = (chip: string) => zonderTags(chip).match(/\d+/)?.[0]

export function koppelTijdlijn(html: string) {
  const bekend = new Set<string>()
  const metAnkers = html.replace(/<p class="moment">(<span class="chip">[^<]*<\/span>)/g, (heel, chip) => {
    const slide = eersteSlide(chip)
    if (!slide || bekend.has(slide)) return heel
    bekend.add(slide)
    return `<p class="moment" id="slide-${slide}">${chip}`
  })
  return metAnkers.replace(/(<p class="fase">[^<]*(?:<(?!span class="chip")[^>]*>[^<]*)*)<span class="chip">([^<]*)<\/span>/g, (heel, voor, chip) => {
    const slide = eersteSlide(chip)
    return slide && bekend.has(slide) ? `${voor}<a class="chip" href="#slide-${slide}">${chip}</a>` : heel
  })
}

const gemiddeld = (getallen: number[]) => getallen.reduce((a, b) => a + b, 0) / Math.max(1, getallen.length)
const LANGE_CEL = 14

function metKoppen(rij: string, koppen: string[]) {
  let kolom = -1
  return rij.replace(/<td([^>]*)>([\s\S]*?)<\/td>/g, (_, attrs, cel) => `<td${attrs} data-kop="${koppen[++kolom] ?? ''}">${cel ? `<div>${cel}</div>` : ''}</td>`)
}

export function stapelTabellen(html: string) {
  return html.replace(/<div class="tabel"([^>]*)><table>([\s\S]*?)<\/table><\/div>/g, (heel, attrs, binnen) => {
    const koppen = [...binnen.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => zonderTags(m[1]))
    const cellen = [...binnen.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => zonderTags(m[1]).length)
    if (koppen.length < 3 || koppen.some((k) => !k) || gemiddeld(cellen) < LANGE_CEL) return heel
    const rijen = binnen.replace(/<tr>[\s\S]*?<\/tr>/g, (rij: string) => metKoppen(rij, koppen))
    return `<div class="tabel stapel"${attrs}><table>${rijen}</table></div>`
  })
}

export function splitsVraag(intro: string) {
  const [, vraag, rest] = intro.match(/^((?:(?![.!?]\s).)+\?)\s+([\s\S]+)$/) ?? []
  return vraag ? { vraag, rest } : { vraag: '', rest: intro }
}

export function koppelInhoud(html: string, anker: (tekst: string) => string) {
  const gelinkt = new Set([...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]))
  const metIds = html.replace(/<(h[23])>([\s\S]*?)<\/\1>/g, (heel, niveau, kop) => {
    const id = anker(zonderTags(kop))
    return gelinkt.delete(id) ? `<${niveau} id="antwoord-${id}">${kop}</${niveau}>` : heel
  })
  return metIds.replace(/href="#([^"]+)"/g, 'href="#antwoord-$1"')
}
