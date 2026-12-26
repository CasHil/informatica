import { SOORTEN, unitVan, type Soort } from './keuze.ts'
import { antwoordBlok, knop, lesLink, maak, puntenTekst, soortLabel, vind, vraagTekst, type BankVraag } from './onderdelen.ts'

export interface Aanbod {
  titel: string
  uitleg: string
  vragen: readonly BankVraag[]
  units: Record<string, string>
  soort?: Soort | undefined
  kies: (v: BankVraag) => void
}

const raam = vind<HTMLDialogElement>('#kiezer')
const filter = vind<HTMLFormElement>('#kiezer-filter')
const veld = {
  unit: vind<HTMLSelectElement>('[name=unit]', filter),
  zoek: vind<HTMLInputElement>('[name=zoek]', filter),
}
let aanbod: Aanbod | undefined

const kaal = (tekst: string): string => tekst.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const leesbaar = (html: string): string => kaal(new DOMParser().parseFromString(html, 'text/html').body.textContent)
const soortKeuze = (): string => vind<HTMLInputElement>('[name=soort]:checked', filter).value

function kaart(v: BankVraag, a: Aanbod): HTMLLIElement {
  const el = maak('li', 'kandidaat')
  const kop = maak('div', 'kandidaat-kop')
  kop.append(soortLabel(v), lesLink(v), maak('span', 'kandidaat-punten', puntenTekst(v.punten)))
  const kies = knop('Kies deze vraag', 'knop vol', () => {
    raam.close()
    a.kies(v)
  })
  el.append(kop, vraagTekst(v), antwoordBlok(v), kies)
  return el
}

function toonLijst(): void {
  if (!aanbod) return
  const a = aanbod
  const zoek = kaal(veld.zoek.value.trim())
  const past = a.vragen
    .filter((v) => !veld.unit.value || unitVan(v.les) === veld.unit.value)
    .filter((v) => !zoek || leesbaar(v.vraag).includes(zoek) || kaal(v.les) === zoek)
  for (const s of SOORTEN) vind(`[data-aantal="${s}"]`, filter).textContent = String(past.filter((v) => v.soort === s).length)
  vind('[data-aantal=""]', filter).textContent = String(past.length)
  const soort = soortKeuze()
  const over = past.filter((v) => !soort || v.soort === soort)
  vind('#kiezer-leeg').hidden = over.length > 0
  vind('#kiezer-lijst').replaceChildren(...over.map((v) => kaart(v, a)))
  vind('#kiezer-rol').scrollTop = 0
}

export function openKiezer(nieuw: Aanbod): void {
  aanbod = nieuw
  const start = nieuw.vragen.some((v) => v.soort === nieuw.soort) ? nieuw.soort : ''
  filter.reset()
  vind<HTMLInputElement>(`[name=soort][value="${start}"]`, filter).checked = true
  const namen = [...new Set(nieuw.vragen.map((v) => unitVan(v.les)))].toSorted()
  veld.unit.replaceChildren(new Option('Alle onderdelen', ''), ...namen.map((u) => new Option(`${u} ${nieuw.units[u] ?? ''}`, u)))
  vind('#kiezer-titel').textContent = nieuw.titel
  vind('#kiezer-uitleg').textContent = nieuw.uitleg
  raam.showModal()
  toonLijst()
}

filter.addEventListener('input', toonLijst)
filter.addEventListener('submit', (e) => e.preventDefault())
vind('#kiezer-sluit').addEventListener('click', () => raam.close())
raam.addEventListener('click', (e) => { if (e.target === raam) raam.close() })
