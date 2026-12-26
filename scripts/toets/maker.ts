import {
  advies, kiesVragen, lijktOp, minutenVoor, opVolgorde, puntenPerSoort, puntenVoor, RICHTLIJN, SOORTEN, toevalMet, totaal, unitVan,
  verdelingVan, verplaats, voegIn, vrijeVragen, type Niveau, type Soort,
} from './keuze.ts'
import { openKiezer } from './kiezer.ts'
import { antwoordBlok, icoonKnop, knop, lesLink, maak, puntenTekst, schuif, soortLabel, vind, vraagTekst, type BankVraag } from './onderdelen.ts'
import { sleepbaar } from './slepen.ts'

interface Bank { naam: string, units: Record<string, string>, vragen: BankVraag[] }

const wens = vind<HTMLFormElement>('#wens')
const domein = vind<HTMLSelectElement>('[name=domein]')
const titel = vind<HTMLTextAreaElement>('#toets-titel')
const lijst = vind('#vragen')
const banken = new Map<string, Bank>()
const blokken = new Map<string, HTMLLIElement>()
const toeval = toevalMet(crypto.getRandomValues(new Uint32Array(1))[0] ?? 1)
let bank: Bank = { naam: '', units: {}, vragen: [] }
let gekozen: BankVraag[] = []
let adres = ''
let standaardTitel = ''

const keuze = (naam: string): string => vind<HTMLInputElement>(`[name=${naam}]:checked`, wens).value
const niveau = (): Niveau => (keuze('niveau') === 'vwo' ? 'vwo' : 'havo')
const minuten = (): number => Number(keuze('minuten'))
const units = (): string[] => [...document.querySelectorAll<HTMLInputElement>('#units input:checked')].map((v) => v.value)
const inStof = (): BankVraag[] => bank.vragen.filter((v) => units().includes(unitVan(v.les)))
const vrij = (): BankVraag[] => vrijeVragen(inStof(), gekozen, niveau())

function zetTitel(eigen?: string | null): void {
  standaardTitel = `Toets ${bank.naam} ${niveau()}`
  titel.value = eigen ?? standaardTitel
}

function adresNu(): string {
  const delen = new URLSearchParams({ d: domein.value, n: niveau(), m: String(minuten()), u: units().join('.'), v: gekozen.map((v) => v.id).join('_') })
  if (titel.value !== standaardTitel) delen.set('t', titel.value)
  return `#${delen}`
}

function bewaar(): void {
  adres = adresNu()
  history.replaceState(null, '', adres)
}

let wegTimer = 0
function meld(tekst: string, terug: string): void {
  const melding = vind('#melding')
  vind('#melding-tekst').textContent = tekst
  melding.hidden = false
  melding.dataset.terug = terug
  clearTimeout(wegTimer)
  wegTimer = window.setTimeout(() => { melding.hidden = true }, 8000)
}

function wijzig(tekst: string, vragen: BankVraag[], beweeg = true): void {
  const terug = adres
  gekozen = vragen
  toon(beweeg)
  meld(tekst, terug)
}

const plekVan = (v: BankVraag): number => gekozen.findIndex((g) => g.id === v.id)

function verzet(van: number, naar: number, beweeg = true): void {
  if (naar < 0 || naar >= gekozen.length) return
  const actief = document.activeElement as HTMLElement | null
  wijzig(`Vraag ${van + 1} is nu vraag ${naar + 1}.`, verplaats(gekozen, van, naar), beweeg)
  actief?.focus({ preventScroll: true })
}

function verschuif(v: BankVraag, kant: number): void {
  verzet(plekVan(v), plekVan(v) + kant)
  blokken.get(v.id)?.scrollIntoView({ block: 'nearest' })
}

function naarVraag(v: BankVraag): void {
  const blok = blokken.get(v.id)
  blok?.scrollIntoView({ block: 'center' })
  if (blok) vind('.ruil', blok).focus({ preventScroll: true })
}

function ruil(oud: BankVraag): void {
  openKiezer({
    titel: `Vraag ${plekVan(oud) + 1} vervangen`,
    uitleg: `Nu staat er een ${oud.soort}-vraag van ${puntenTekst(oud.punten)} uit les ${oud.les}.`,
    vragen: lijktOp(oud, vrij()),
    units: bank.units,
    soort: oud.soort,
    kies: (nieuw) => {
      wijzig(`Vraag ${plekVan(oud) + 1} is vervangen.`, gekozen.map((v) => (v.id === oud.id ? nieuw : v)))
      naarVraag(nieuw)
    },
  })
}

function kiesErbij(soort?: Soort): void {
  const drukte = (v: BankVraag) => gekozen.filter((g) => g.les === v.les).length
  openKiezer({
    titel: 'Vraag toevoegen',
    uitleg: advies(gekozen, niveau()),
    vragen: vrij().toSorted((a, b) => drukte(a) - drukte(b)),
    units: bank.units,
    soort,
    kies: (nieuw) => {
      wijzig('De vraag is toegevoegd.', voegIn(gekozen, nieuw, bank.vragen))
      naarVraag(nieuw)
    },
  })
}

function haalWeg(v: BankVraag): void {
  const plek = plekVan(v)
  wijzig(`Vraag ${plek + 1} is weggehaald.`, gekozen.filter((g) => g.id !== v.id))
  const buur = lijst.children[Math.min(plek, gekozen.length - 1)]
  vind(buur ? '.weg' : '#erbij', buur ?? document).focus({ preventScroll: true })
}

function maakBlok(v: BankVraag): HTMLLIElement {
  const blok = maak('li', 'toetsvraag')
  const greep = icoonKnop('greep', 'Versleep deze vraag, of gebruik de pijltjes omhoog en omlaag')
  greep.addEventListener('keydown', (e) => {
    const kant = { ArrowUp: -1, ArrowDown: 1 }[e.key]
    if (!kant) return
    e.preventDefault()
    verschuif(v, kant)
  })
  const kop = maak('div', 'vraag-kop')
  const tekst = vraagTekst(v)
  const punten = maak('span', 'vraag-punten', puntenTekst(v.punten))
  kop.append(greep, maak('h3'), soortLabel(v), maak('p', 'kort', tekst.querySelector('p')?.textContent), punten)
  const regel = maak('div', 'vraag-regel')
  const knoppen = maak('div', 'vraag-knoppen')
  knoppen.append(
    icoonKnop('op', 'Omhoog', () => verschuif(v, -1)),
    icoonKnop('neer', 'Omlaag', () => verschuif(v, 1)),
    icoonKnop('weg', 'Weghalen', () => haalWeg(v)),
    knop('Vervangen', 'ruil', () => ruil(v)),
  )
  regel.append(lesLink(v), knoppen)
  blok.append(kop, tekst, antwoordBlok(v), regel)
  return blok
}

function blokVan(v: BankVraag, i: number): HTMLLIElement {
  const blok = blokken.get(v.id) ?? maakBlok(v)
  blokken.set(v.id, blok)
  vind('h3', blok).textContent = `Vraag ${i + 1}`
  vind('.vraag-knoppen', blok).setAttribute('aria-label', `Vraag ${i + 1}`)
  vind<HTMLButtonElement>('.op', blok).disabled = i === 0
  vind<HTMLButtonElement>('.neer', blok).disabled = i === gekozen.length - 1
  return blok
}

function minder(soort: Soort): void {
  const laatste = gekozen.findLast((v) => v.soort === soort)
  if (laatste) haalWeg(laatste)
}

function toonVerdeling(): void {
  const per = puntenPerSoort(gekozen)
  const deel = verdelingVan(gekozen)
  const vrijNu = vrij()
  for (const s of SOORTEN) {
    const rij = vind(`#soorten [data-soort="${s}"]`)
    rij.style.setProperty('--deel', `${deel[s]}%`)
    rij.style.setProperty('--doel', `${RICHTLIJN[niveau()][s]}%`)
    vind('.soort-nu', rij).textContent = `${Math.round(deel[s])}%`
    vind('.soort-doel', rij).textContent = `richtlijn ${RICHTLIJN[niveau()][s]}%`
    vind<HTMLButtonElement>('[data-stap="-1"]', rij).disabled = per[s] === 0
    vind<HTMLButtonElement>('[data-stap="1"]', rij).disabled = !vrijNu.some((v) => v.soort === s)
    vind(`#onderbalk .s-${s}`).style.flexGrow = String(per[s])
  }
  vind('#advies').textContent = advies(gekozen, niveau())
  vind<HTMLButtonElement>('#erbij').disabled = vrijNu.length === 0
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
    ...units().map((u) => punten(u, gekozen.filter((v) => unitVan(v.les) === u))),
    punten('Totaal', gekozen),
  )
}

function toon(beweeg = true): void {
  const punten = totaal(gekozen)
  const vragen = `${gekozen.length} ${gekozen.length === 1 ? 'vraag' : 'vragen'}`
  const feiten = `${vragen}, ${puntenTekst(punten)}, ongeveer ${minutenVoor(punten)} minuten`
  vind('#telling').textContent = `${feiten}.`
  vind('#tekort').hidden = punten >= puntenVoor(minuten()) - 3
  vind('#onderbalk-feiten').textContent = `${vragen}, ${puntenTekst(punten)}`
  vind('#druk-feiten').textContent = `${vragen}, ${puntenTekst(punten)}.`
  const zet = () => lijst.replaceChildren(...gekozen.map(blokVan))
  if (beweeg) schuif(lijst, zet)
  else zet()
  toonVerdeling()
  toonMatrijs()
  bewaar()
}

function trek(): void {
  gekozen = kiesVragen(inStof(), { niveau: niveau(), punten: puntenVoor(minuten()), verdeling: RICHTLIJN[niveau()] }, toeval)
  toon()
}

function trekOpnieuw(tekst: string): void {
  const terug = adres
  trek()
  meld(tekst, terug)
}

function toonUnits(aan?: readonly string[]): void {
  const namen = [...new Set(bank.vragen.filter((v) => v.niveaus.includes(niveau())).map((v) => unitVan(v.les)))]
  vind('#units').replaceChildren(...namen.map((naam) => {
    const label = maak('label', 'unit')
    const vakje = maak('input')
    vakje.type = 'checkbox'
    vakje.value = naam
    vakje.checked = aan?.includes(naam) ?? true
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

function zetWens(bewaard: URLSearchParams): void {
  if ([...domein.options].some((o) => o.value === bewaard.get('d'))) domein.value = bewaard.get('d') ?? ''
  for (const [naam, sleutel] of [['niveau', 'n'], ['minuten', 'm']] as const) {
    const radio = [...wens.querySelectorAll<HTMLInputElement>(`[name=${naam}]`)].find((r) => r.value === bewaard.get(sleutel))
    if (radio) radio.checked = true
  }
}

function vragenUit(bewaard: URLSearchParams): BankVraag[] {
  const ids = [...new Set(bewaard.get('v')?.split('_') ?? [])]
  return ids.flatMap((id) => bank.vragen.find((v) => v.id === id && v.niveaus.includes(niveau())) ?? [])
}

async function herstel(bron: string): Promise<void> {
  const bewaard = new URLSearchParams(bron.slice(1))
  zetWens(bewaard)
  await laad(domein.value)
  toonUnits(bewaard.get('u')?.split('.'))
  zetTitel(bewaard.get('t'))
  gekozen = vragenUit(bewaard)
  if (gekozen.length || bewaard.has('v')) toon()
  else trek()
}

async function kopieerLink(bron: HTMLElement): Promise<void> {
  await navigator.clipboard.writeText(location.href)
  bron.textContent = 'Link gekopieerd'
  setTimeout(() => { bron.textContent = 'Link kopiëren' }, 2000)
}

function drukAf(wat: string): void {
  for (const d of document.querySelectorAll<HTMLDetailsElement>('#vragen .model')) d.open = wat === 'model'
  document.body.dataset.druk = wat
  window.print()
}

wens.addEventListener('change', async (e) => {
  const eigen = titel.value === standaardTitel ? undefined : titel.value
  const veld = (e.target as HTMLInputElement).name
  if (veld === 'domein') await laad(domein.value)
  if (veld === 'domein' || veld === 'niveau') toonUnits()
  zetTitel(eigen)
  trekOpnieuw('Er staan nieuwe vragen in je toets.')
})
wens.addEventListener('submit', (e) => e.preventDefault())
titel.addEventListener('input', () => {
  if (titel.value.includes('\n')) titel.value = titel.value.replaceAll('\n', ' ')
  bewaar()
})
titel.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return
  e.preventDefault()
  titel.blur()
})
titel.addEventListener('blur', () => {
  if (!titel.value.trim()) zetTitel()
  bewaar()
})
vind('#soorten').addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-stap]')
  const soort = SOORTEN.find((s) => s === el?.closest<HTMLElement>('[data-soort]')?.dataset.soort)
  if (!el || !soort) return
  if (el.dataset.stap === '1') kiesErbij(soort)
  else minder(soort)
})
vind('#erbij').addEventListener('click', () => kiesErbij())
vind('#terug').addEventListener('click', () => {
  const melding = vind('#melding')
  melding.hidden = true
  void herstel(melding.dataset.terug ?? '')
})
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-doe]')
  const wat = el?.dataset.doe
  if (el && wat === 'link') void kopieerLink(el)
  else if (wat === 'volgorde') wijzig('De vragen staan op volgorde van de lessen.', opVolgorde(gekozen, bank.vragen))
  else if (wat === 'verdeling') vind('.verdeling').scrollIntoView()
  else if (wat === 'nieuw') trekOpnieuw('Er staan nieuwe vragen in je toets.')
  else if (wat) drukAf(wat)
})
sleepbaar(lijst, (van, naar) => verzet(van, naar, false))

void herstel(location.hash)
