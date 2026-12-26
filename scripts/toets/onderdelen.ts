import type { Vraag } from './keuze.ts'

export interface BankVraag extends Vraag { vraag: string, antwoord: string }

const PADEN = {
  greep: 'M9 5h.01M15 5h.01M9 12h.01M15 12h.01M9 19h.01M15 19h.01',
  op: 'M12 19V5m-6 6 6-6 6 6',
  neer: 'M12 5v14m6-6-6 6-6-6',
  weg: 'M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3',
}
type Icoon = keyof typeof PADEN

export const vind = <E extends HTMLElement>(keuze: string, binnen: ParentNode = document): E => {
  const el = binnen.querySelector<E>(keuze)
  if (!el) throw new Error(`${keuze} ontbreekt op de pagina`)
  return el
}

export const puntenTekst = (n: number): string => `${n} ${n === 1 ? 'punt' : 'punten'}`

export const vloeiend = (): boolean => !matchMedia('(prefers-reduced-motion: reduce)').matches

export function maak<K extends keyof HTMLElementTagNameMap>(soort: K, klasse = '', tekst = ''): HTMLElementTagNameMap[K] {
  const el = document.createElement(soort)
  el.className = klasse
  el.textContent = tekst
  return el
}

export function knop(tekst: string, klasse: string, doe?: () => void): HTMLButtonElement {
  const el = maak('button', klasse, tekst)
  el.type = 'button'
  if (doe) el.addEventListener('click', doe)
  return el
}

export function icoonKnop(icoon: Icoon, naam: string, doe?: () => void): HTMLButtonElement {
  const el = knop('', `icoon ${icoon}`, doe)
  el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PADEN[icoon]}"/></svg>`
  el.setAttribute('aria-label', naam)
  el.title = naam
  return el
}

export const soortLabel = (v: Vraag): HTMLElement => maak('b', `soort s-${v.soort}`, v.soort)

export function vraagTekst(v: BankVraag): HTMLElement {
  const el = maak('div', 'vraag-tekst')
  el.innerHTML = v.vraag
  return el
}

export function antwoordBlok(v: BankVraag): HTMLElement {
  const el = maak('details', 'model')
  el.innerHTML = v.antwoord
  el.prepend(maak('summary', '', 'Antwoord'))
  return el
}

export function lesLink(v: Vraag): HTMLAnchorElement {
  const el = maak('a', 'les-link', `Les ${v.les}`)
  el.href = `/les/${v.les}/`
  el.target = '_blank'
  return el
}

export function schuif(lijst: HTMLElement, verander: () => void): void {
  const rijen = () => [...lijst.children] as HTMLElement[]
  const eerst = new Map(rijen().map((r) => [r, r.getBoundingClientRect().top]))
  verander()
  if (!vloeiend()) return
  for (const r of rijen()) {
    const oud = eerst.get(r)
    const verschil = oud === undefined ? 0 : oud - r.getBoundingClientRect().top
    if (oud === undefined) r.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' })
    else if (verschil) r.animate([{ transform: `translateY(${verschil}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' })
  }
}
