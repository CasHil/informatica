import { SOORTEN, totaal, verdelingVan, RICHTLIJN, SPELING, unitVan, type Niveau, type Soort, type Vraag } from './keuze.ts'

export interface BankVraag extends Vraag {
  vraag: string
  antwoord: string
}

export interface Oefentoets {
  domein: string
  niveau: Niveau
  nummer: number
  vragen: string[]
}

const KOP = /^## ((?:[A-Z]\d|[SP]|UX\d)\.\d+)-(\d+) \((R|T1|T2|I), (havo en vwo|havo|vwo)\)$/
const PUNT = /^- \((\d+)\) /gm
const KEUZE = /^- [A-D]\. /gm
const VERWIJZING = /\b(werkblad|instructiekaart|bijlage|vorige vraag)\b/i
const GRENS = { minstens: 28, hoogstens: 32 }

const isSoort = (s: string): s is Soort => (SOORTEN as readonly string[]).includes(s)
const niveausVan = (tekst: string): Niveau[] => tekst.split(' en ').filter((n): n is Niveau => n === 'havo' || n === 'vwo')

export function leesVragen(tekst: string): BankVraag[] {
  return tekst.split(/^(?=## )/m).filter((b) => b.startsWith('## ')).map((blok) => {
    const [kop = '', ...rest] = blok.split('\n')
    const [, les = '', nummer = '', soort = '', niveaus = ''] = kop.match(KOP) ?? []
    if (!isSoort(soort)) throw new Error(`Deze kop klopt niet: "${kop}". Schrijf "## B1.3-2 (T1, havo en vwo)".`)
    const [vraag = '', antwoord = ''] = rest.join('\n').split(/^### Antwoord$/m)
    const punten = [...antwoord.matchAll(PUNT)].reduce((som, m) => som + Number(m[1]), 0)
    return { id: `${les}-${nummer}`, les, soort, niveaus: niveausVan(niveaus), punten, vraag: vraag.trim(), antwoord: antwoord.trim() }
  })
}

function keuzeFouten(v: BankVraag): string[] {
  const keuzes = v.vraag.match(KEUZE)?.length ?? 0
  if (!keuzes) return []
  const goed = v.antwoord.match(/^- \(1\) ([A-D])$/gm)?.length ?? 0
  return [
    ...(keuzes < 3 ? [`${v.id}: een meerkeuzevraag heeft minstens drie keuzes`] : []),
    ...(goed === 1 ? [] : [`${v.id}: een meerkeuzevraag heeft precies één goed antwoord: "- (1) A"`]),
    ...(/bovenstaande|geen van (de|deze)/i.test(v.vraag) ? [`${v.id}: "alle" of "geen van bovenstaande" verklapt het antwoord of toetst iets anders`] : []),
  ]
}

function vraagFouten(v: BankVraag, niveausVanLes: ReadonlyMap<string, readonly Niveau[]>): string[] {
  const les = niveausVanLes.get(v.les)
  return [
    ...(les ? [] : [`${v.id}: les ${v.les} bestaat niet`]),
    ...v.niveaus.filter((n) => les && !les.includes(n)).map((n) => `${v.id}: les ${v.les} is niet voor ${n}`),
    ...(v.vraag ? [] : [`${v.id}: er is geen vraag`]),
    ...(v.vraag.match(VERWIJZING) ?? []).slice(0, 1).map((woord) => `${v.id}: "${woord}" ligt niet bij de toets. Zet in de vraag wat de leerling nodig heeft`),
    ...(v.punten >= 1 && v.punten <= 6 ? [] : [`${v.id}: een vraag levert 1 tot en met 6 punten op, hier ${v.punten}`]),
    ...keuzeFouten(v),
  ]
}

const dubbel = (ids: readonly string[]): string[] => ids.filter((id, i) => ids.indexOf(id) !== i)

export function bankFouten(vragen: readonly BankVraag[], niveausVanLes: ReadonlyMap<string, readonly Niveau[]>): string[] {
  return [
    ...dubbel(vragen.map((v) => v.id)).map((id) => `${id}: dit nummer bestaat twee keer`),
    ...vragen.flatMap((v) => vraagFouten(v, niveausVanLes)),
  ]
}

export function toetsFouten(toets: Oefentoets, bank: readonly BankVraag[]): string[] {
  const naam = `oefentoets ${toets.domein} ${toets.niveau} ${toets.nummer}`
  const perId = new Map(bank.map((v) => [v.id, v]))
  const onbekend = toets.vragen.filter((id) => !perId.get(id)?.niveaus.includes(toets.niveau))
  const vragen = toets.vragen.flatMap((id) => perId.get(id) ?? [])
  const punten = totaal(vragen)
  const echt = verdelingVan(vragen)
  const doel = RICHTLIJN[toets.niveau]
  const units = new Set(bank.filter((v) => v.niveaus.includes(toets.niveau)).map((v) => unitVan(v.les)))
  const gemist = [...units].filter((u) => !vragen.some((v) => unitVan(v.les) === u))
  return [
    ...dubbel(toets.vragen).map((id) => `${naam}: ${id} staat er twee keer in`),
    ...onbekend.map((id) => `${naam}: ${id} bestaat niet voor ${toets.niveau}`),
    ...(punten >= GRENS.minstens && punten <= GRENS.hoogstens ? [] : [`${naam}: ${punten} punten, dat moet ${GRENS.minstens} tot en met ${GRENS.hoogstens} zijn`]),
    ...SOORTEN.filter((s) => Math.abs(echt[s] - doel[s]) > SPELING).map((s) => `${naam}: ${s} is ${Math.round(echt[s])}% van de punten, de richtlijn is ${doel[s]}%`),
    ...gemist.map((u) => `${naam}: geen vraag over ${u}`),
  ]
}

export function overlapFouten(toetsen: readonly Oefentoets[]): string[] {
  return toetsen.flatMap((a, i) => toetsen.slice(i + 1)
    .filter((b) => a.domein === b.domein && a.niveau === b.niveau)
    .flatMap((b) => a.vragen.filter((id) => b.vragen.includes(id)).map((id) => `${id}: staat in oefentoets ${a.nummer} en ${b.nummer} van ${a.domein} ${a.niveau}`)))
}
