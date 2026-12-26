import {
  kiesVragen, minutenVoor, opVolgorde, puntenPerSoort, puntenVoor, RICHTLIJN, SOORTEN, toevalMet, totaal, unitVan, verdelingVan, vervanger,
  type Niveau, type Soort, type Vraag,
} from './keuze.ts'

interface BankVraag extends Vraag { vraag: string, antwoord: string }
interface Bank { naam: string, units: Record<string, string>, vragen: BankVraag[] }

const vind = <E extends HTMLElement>(keuze: string): E => {
  const el = document.querySelector<E>(keuze)
  if (!el) throw new Error(`${keuze} ontbreekt op de pagina`)
  return el
}

const wens = vind<HTMLFormElement>('#wens')
const velden = {
  domein: vind<HTMLSelectElement>('[name=domein]'),
  niveau: vind<HTMLSelectElement>('[name=niveau]'),
  minuten: vind<HTMLSelectElement>('[name=minuten]'),
}
const banken = new Map<string, Bank>()
const toeval = toevalMet(crypto.getRandomValues(new Uint32Array(1))[0] ?? 1)
let bank: Bank = { naam: '', units: {}, vragen: [] }
let gekozen: BankVraag[] = []

const niveau = (): Niveau => (velden.niveau.value === 'vwo' ? 'vwo' : 'havo')
const vakjes = (): HTMLInputElement[] => [...document.querySelectorAll<HTMLInputElement>('#units input')]
const units = (): Set<string> => new Set(vakjes().filter((v) => v.checked).map((v) => v.value))
const inStof = (): BankVraag[] => bank.vragen.filter((v) => units().has(unitVan(v.les)))
const puntenTekst = (n: number): string => `${n} ${n === 1 ? 'punt' : 'punten'}`

function maak<K extends keyof HTMLElementTagNameMap>(soort: K, klasse = '', tekst = ''): HTMLElementTagNameMap[K] {
  const el = document.createElement(soort)
  el.className = klasse
  el.textContent = tekst
  return el
}

function knop(tekst: string, naam: string, doe: () => void): HTMLButtonElement {
  const el = maak('button', 'tekstknop', tekst)
  el.type = 'button'
  el.setAttribute('aria-label', naam)
  el.addEventListener('click', doe)
  return el
}

const zet = (vragen: readonly BankVraag[]): void => {
  gekozen = opVolgorde(vragen, bank.vragen)
  toon()
}

function wissel(oud: BankVraag): void {
  const nieuw = vervanger(oud, { bank: inStof(), gekozen, niveau: niveau() }, toeval)
  if (!nieuw) return
  zet(gekozen.map((v) => (v.id === oud.id ? nieuw : v)))
  vind(`[data-vraag="${nieuw.id}"] button`).focus()
}

function vraagBlok(v: BankVraag, i: number): HTMLLIElement {
  const blok = maak('li', 'toetsvraag')
  blok.dataset.vraag = v.id
  const kop = maak('div', 'vraag-kop')
  kop.append(maak('h3', '', `Vraag ${i + 1}`), maak('span', '', puntenTekst(v.punten)))
  const tekst = maak('div', 'vraag-tekst')
  tekst.innerHTML = v.vraag
  const model = maak('details', 'model')
  model.innerHTML = v.antwoord
  model.prepend(maak('summary', '', 'Antwoord'))
  const regel = maak('div', 'vraag-regel')
  const les = maak('a', '', `Les ${v.les}`)
  les.href = `/les/${v.les}/`
  const ruil = knop('Andere vraag', `Andere vraag in plaats van vraag ${i + 1}`, () => wissel(v))
  ruil.disabled = !vervanger(v, { bank: inStof(), gekozen, niveau: niveau() }, toeval)
  regel.append(maak('b', `soort s-${v.soort}`, v.soort), les, ruil, knop('Weghalen', `Vraag ${i + 1} weghalen`, () => zet(gekozen.filter((g) => g.id !== v.id))))
  blok.append(kop, tekst, regel, model)
  return blok
}

function nogVrij(soort: Soort): BankVraag[] {
  const bezet = new Set(gekozen.map((v) => v.id))
  return inStof().filter((v) => v.soort === soort && v.niveaus.includes(niveau()) && !bezet.has(v.id))
}

function stap(soort: Soort, kant: number): void {
  if (kant < 0) {
    const laatste = gekozen.findLast((v) => v.soort === soort)
    zet(gekozen.filter((v) => v !== laatste))
    return
  }
  const drukte = (v: BankVraag) => gekozen.filter((g) => g.les === v.les).length
  const erbij = nogVrij(soort).map((v) => ({ v, drukte: drukte(v), lot: toeval() })).toSorted((a, b) => a.drukte - b.drukte || a.lot - b.lot)[0]
  if (erbij) zet([...gekozen, erbij.v])
}

function toonVerdeling(): void {
  const per = puntenPerSoort(gekozen)
  const deel = verdelingVan(gekozen)
  const balk = [...vind('#balk').children] as HTMLElement[]
  SOORTEN.forEach((s, i) => {
    balk[i]?.style.setProperty('flex-grow', String(per[s]))
    const rij = vind(`#soorten [data-soort="${s}"]`)
    const tekst = rij.querySelector('.soort-deel')
    if (tekst) tekst.textContent = `${Math.round(deel[s])}% (richtlijn ${RICHTLIJN[niveau()][s]}%)`
    const [min, plus] = rij.querySelectorAll('button')
    if (min) min.disabled = per[s] === 0
    if (plus) plus.disabled = nogVrij(s).length === 0
  })
}

function tabelRij(soort: 'th' | 'td', cellen: string[]): HTMLTableRowElement {
  const tr = maak('tr')
  tr.append(maak('th', '', cellen[0]), ...cellen.slice(1).map((c) => maak(soort, '', c)))
  return tr
}

function toonMatrijs(): void {
  const punten = (naam: string, vragen: BankVraag[]) => {
    const per = puntenPerSoort(vragen)
    return tabelRij('td', [naam, ...SOORTEN.map((s) => String(per[s])), String(totaal(vragen))])
  }
  vind('#matrijs').replaceChildren(
    tabelRij('th', ['Punten', ...SOORTEN, 'Totaal']),
    ...[...units()].map((u) => punten(u, gekozen.filter((v) => unitVan(v.les) === u))),
    punten('Totaal', gekozen),
  )
}

function toon(): void {
  const punten = totaal(gekozen)
  const gevraagd = puntenVoor(Number(velden.minuten.value))
  const feiten = `${gekozen.length} ${gekozen.length === 1 ? 'vraag' : 'vragen'}, ${puntenTekst(punten)}, ongeveer ${minutenVoor(punten)} minuten`
  vind('#telling').textContent = punten < gevraagd - 3 ? `${feiten}. Kies meer onderdelen of voeg vragen toe om de tijd te vullen.` : `${feiten}.`
  vind('#druk-feiten').textContent = `${gekozen.length} vragen, ${puntenTekst(punten)}.`
  vind('#toets-titel').textContent = `Toets ${bank.naam} ${niveau()}`
  vind('#vragen').replaceChildren(...gekozen.map(vraagBlok))
  toonVerdeling()
  toonMatrijs()
  history.replaceState(null, '', `#${new URLSearchParams({ d: velden.domein.value, n: niveau(), m: velden.minuten.value, u: [...units()].join('.'), v: gekozen.map((v) => v.id).join('_') })}`)
}

function trek(): void {
  zet(kiesVragen(inStof(), { niveau: niveau(), punten: puntenVoor(Number(velden.minuten.value)), verdeling: RICHTLIJN[niveau()] }, toeval))
}

function toonUnits(aan?: ReadonlySet<string>): void {
  const namen = [...new Set(bank.vragen.filter((v) => v.niveaus.includes(niveau())).map((v) => unitVan(v.les)))]
  vind('#units').replaceChildren(...namen.map((naam) => {
    const label = maak('label', 'unit')
    const vakje = maak('input')
    vakje.type = 'checkbox'
    vakje.value = naam
    vakje.checked = aan?.has(naam) ?? true
    label.append(vakje, `${naam} ${bank.units[naam] ?? ''}`)
    return label
  }))
}

async function laad(letter: string): Promise<void> {
  const bekend = banken.get(letter)
  if (bekend) {
    bank = bekend
    return
  }
  const antwoord = await fetch(`/toetsen/bank/${letter}.json`)
  if (!antwoord.ok) throw new Error(`De vragen van domein ${letter} zijn niet geladen (${antwoord.status}).`)
  bank = await antwoord.json() as Bank
  banken.set(letter, bank)
}

async function kopieerLink(bron: HTMLElement): Promise<void> {
  await navigator.clipboard.writeText(location.href)
  bron.textContent = 'Link gekopieerd'
  setTimeout(() => { bron.textContent = 'Link kopiëren' }, 2000)
}

function drukAf(wat: string): void {
  const open = wat === 'model'
  for (const d of document.querySelectorAll('details.model')) (d as HTMLDetailsElement).open = open
  document.body.dataset.druk = wat
  window.print()
}

async function begin(): Promise<void> {
  const bewaard = new URLSearchParams(location.hash.slice(1))
  for (const [naam, veld] of [['d', velden.domein], ['n', velden.niveau], ['m', velden.minuten]] as const) {
    const waarde = bewaard.get(naam)
    if ([...veld.options].some((o) => o.value === waarde)) veld.value = waarde ?? ''
  }
  await laad(velden.domein.value)
  const gedeeld = bewaard.get('u')
  toonUnits(gedeeld ? new Set(gedeeld.split('.')) : undefined)
  const ids = new Set(bewaard.get('v')?.split('_'))
  const terug = bank.vragen.filter((v) => ids.has(v.id) && v.niveaus.includes(niveau()))
  if (terug.length) zet(terug)
  else trek()
}

wens.addEventListener('change', async (e) => {
  if (e.target === velden.domein) await laad(velden.domein.value)
  if (e.target === velden.domein || e.target === velden.niveau) toonUnits()
  trek()
})
wens.addEventListener('submit', (e) => e.preventDefault())
vind('#soorten').addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-stap]')
  const soort = SOORTEN.find((s) => s === el?.closest<HTMLElement>('[data-soort]')?.dataset.soort)
  if (el && soort) stap(soort, Number(el.dataset.stap))
})
vind('.maker-acties').addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-doe]')
  const wat = el?.dataset.doe
  if (el && wat === 'link') void kopieerLink(el)
  else if (wat === 'nieuw') trek()
  else if (wat) drukAf(wat)
})

void begin()
