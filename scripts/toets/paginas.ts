import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { join } from 'node:path'
import { minutenVoor, puntenPerSoort, SOORTEN, totaal, verdelingVan, type Soort } from './keuze.ts'
import { FIGUUR, type Domein, type Toetsdomein } from './bank.ts'
import type { BankVraag, Oefentoets } from './vragen.ts'

interface Pagina { titel: string, beschrijving: string, klasse: string, kopExtra?: string, inhoud: string }

export interface Site {
  uit: string
  titel: string
  render: (markdown: string) => string
  pagina: (p: Pagina) => string
  schrijf: (pad: string, html: string) => void
}

const HIER = import.meta.dirname
const STIJL = '<link rel="stylesheet" href="/toetsen/toets.css">\n'

export const SOORTNAAM: Record<Soort, string> = {
  R: 'Reproductie: herhalen wat in de les is behandeld',
  T1: 'Toepassen zoals geoefend in de les',
  T2: 'Toepassen in een nieuwe situatie',
  I: 'Inzicht: beredeneren en beoordelen',
}

const attribuut = (s: string): string => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const puntenTekst = (n: number): string => `${n} ${n === 1 ? 'punt' : 'punten'}`
const toetsPad = (d: Domein, t: Oefentoets): string => `/toetsen/${d.slug}/${t.niveau}-${t.nummer}/`

function metFiguren(markdown: string, render: Site['render']): string {
  const figuren: string[] = []
  const tekst = markdown.replace(FIGUUR, (_, alt: string, bestand: string) => {
    figuren.push(`<img class="figuur" src="/toetsen/figuren/${bestand}" alt="${attribuut(alt)}">`)
    return `FIGUUR${figuren.length - 1}FIGUUR`
  })
  return render(tekst).replace(/<p>FIGUUR(\d+)FIGUUR<\/p>/g, (_, i: string) => `<p>${figuren[Number(i)]}</p>`)
}

const modelHtml = (v: BankVraag, site: Site): string => metFiguren(v.antwoord.replace(/^- \((\d+)\) /gm, (_, n: string) => `- **${puntenTekst(Number(n))}:** `), site.render)

export function verdelingHtml(vragen: readonly BankVraag[]): string {
  const per = puntenPerSoort(vragen)
  const deel = verdelingVan(vragen)
  return `<div class="rtti"><div class="rtti-balk" aria-hidden="true">${SOORTEN.map((s) => `<span class="s-${s}" style="flex-grow:${per[s]}"></span>`).join('')}</div>
<ul class="rtti-uitleg">${SOORTEN.map((s) => `<li><span class="stip s-${s}"></span><b>${s}</b> ${SOORTNAAM[s]}<span class="rtti-deel">${Math.round(deel[s])}%</span></li>`).join('')}</ul></div>`
}

function oefenPagina(d: Toetsdomein, t: Oefentoets, site: Site): void {
  const vragen = t.vragen.flatMap((id) => d.bank.find((v) => v.id === id) ?? [])
  const punten = totaal(vragen)
  const lijst = vragen.map((v, i) => `<li class="toetsvraag"><div class="vraag-kop"><h2>Vraag ${i + 1}</h2><span>${puntenTekst(v.punten)}</span></div>
<div class="vraag-tekst">${metFiguren(v.vraag, site.render)}</div>
<details class="model"><summary>Antwoord</summary>${modelHtml(v, site)}<p class="herhaal">Herhaal les <a href="/les/${v.les}/">${v.les}</a> als dit niet lukte.</p></details></li>`).join('\n')
  site.schrijf(toetsPad(d, t), site.pagina({
    titel: `Oefentoets ${d.naam} ${t.niveau} ${t.nummer} | ${site.titel}`,
    beschrijving: `Oefentoets informatica ${t.niveau} over ${d.naam}, met antwoorden: ${vragen.length} vragen, ${puntenTekst(punten)}.`,
    klasse: 'toets',
    kopExtra: STIJL,
    inhoud: `<section class="paneel"><p class="pad"><a href="/toetsen/">Alle toetsen</a></p>
<h1>Oefentoets ${attribuut(d.naam)} ${t.nummer}</h1>
<p class="feiten">${t.niveau}, ${vragen.length} vragen, ${puntenTekst(punten)}, ongeveer ${minutenVoor(punten)} minuten</p>
<p class="lead">Maak de toets op papier en kijk pas daarna de antwoorden na.</p></section>
<ol class="toetsvragen">${lijst}</ol>
<section class="blok"><h2>Verdeling van de punten</h2>${verdelingHtml(vragen)}</section>`,
  }))
}

export function toetsLijst(d: Toetsdomein | undefined, kop: string): string {
  if (!d) return ''
  const regels = d.toetsen.map((t) => `<li><a href="${toetsPad(d, t)}"><span class="naam">Oefentoets ${t.nummer} voor ${t.niveau}</span></a></li>`)
  return `<section class="blok"><h2>${attribuut(kop)}</h2><ul class="lijst">${regels.join('')}</ul></section>`
}

function overzicht(domeinen: readonly Toetsdomein[], site: Site): void {
  site.schrijf('/toetsen/', site.pagina({
    titel: `Toetsen | ${site.titel}`,
    beschrijving: 'Oefentoetsen informatica voor havo en vwo met antwoorden, en een toetsmaker die de verdeling over RTTI laat zien.',
    klasse: 'toets',
    kopExtra: STIJL,
    inhoud: `<section class="paneel"><p class="pad"><a href="/">Alle lessen</a></p><h1>Toetsen</h1>
<p class="lead">Oefen met een hele toets of stel er zelf een samen.</p>
<div class="acties"><a class="knop vol" href="/toetsen/maken/">Toets samenstellen</a></div></section>
${domeinen.map((d) => toetsLijst(d, `${d.letter} ${d.naam}`)).join('\n')}`,
  }))
}

const rij = (s: Soort) => `<li data-soort="${s}"><span class="stip s-${s}"></span><span class="soort-naam"><b>${s}</b> ${SOORTNAAM[s]}</span>
<span class="soort-deel"></span><span class="stappen"><button type="button" data-stap="-1" aria-label="Een ${s}-vraag minder">−</button><button type="button" data-stap="1" aria-label="Een ${s}-vraag meer">+</button></span></li>`

function maakPagina(domeinen: readonly Toetsdomein[], site: Site): void {
  const keuzes = domeinen.map((d) => `<option value="${d.letter}">${attribuut(d.letter)} ${attribuut(d.naam)}</option>`).join('')
  site.schrijf('/toetsen/maken/', site.pagina({
    titel: `Toets samenstellen | ${site.titel}`,
    beschrijving: 'Stel een toets informatica samen en zie meteen hoe de punten over RTTI verdeeld zijn.',
    klasse: 'toets maker',
    kopExtra: `${STIJL}<script type="module" src="/toetsen/maker.js"></script>\n`,
    inhoud: `<section class="paneel"><p class="pad"><a href="/toetsen/">Alle toetsen</a></p><h1>Toets samenstellen</h1>
<p class="lead">Kies de stof en de tijd. Pas daarna de vragen aan.</p></section>
<noscript><p>Zet JavaScript aan om een toets samen te stellen.</p></noscript>
<form id="wens" class="wens"><label>Domein<select name="domein">${keuzes}</select></label>
<label>Niveau<select name="niveau"><option value="havo">havo</option><option value="vwo">vwo</option></select></label>
<label>Tijd<select name="minuten"><option value="25">25 minuten</option><option value="45" selected>45 minuten</option><option value="60">60 minuten</option><option value="90">90 minuten</option></select></label>
<fieldset><legend>Onderdelen</legend><div id="units"></div></fieldset></form>
<section class="blok verdeling"><h2>Verdeling van de punten</h2><p id="telling" aria-live="polite"></p>
<div class="rtti"><div class="rtti-balk" id="balk" aria-hidden="true">${SOORTEN.map((s) => `<span class="s-${s}"></span>`).join('')}</div>
<ul class="rtti-uitleg" id="soorten">${SOORTEN.map(rij).join('')}</ul></div>
<p class="onder">De richtlijn geldt voor de bovenbouw en komt uit een <a href="https://www.fisme.science.uu.nl/woudschotennatuurkunde/verslagen/Vrsl2013/werkgroepen/wg_8/vraagtypes%20RTTI%20en%20percentages.pdf" rel="noopener">werkgroep over RTTI</a> op de Woudschotenconferentie. Voor I is het de rest tot 100%.</p>
<details><summary>Toetsmatrijs</summary><div class="tabel-raam"><table id="matrijs"></table></div></details></section>
<div class="acties maker-acties"><button type="button" class="knop vol" data-doe="toets">Toets afdrukken</button><button type="button" class="knop rand" data-doe="model">Antwoorden afdrukken</button><button type="button" class="knop rand" data-doe="nieuw">Andere vragen</button><button type="button" class="knop rand" data-doe="link">Link kopiëren</button></div>
<section class="blok"><div class="druk-kop"><h2 id="toets-titel">Toets</h2><p class="naamregel">Naam: ........................................ Klas: ............</p><p id="druk-feiten"></p></div><ol class="toetsvragen" id="vragen"></ol></section>`,
  }))
}

function browserBestand(naam: string): string {
  return stripTypeScriptTypes(readFileSync(join(HIER, `${naam}.ts`), 'utf8')).replaceAll(".ts'", ".js'")
}

export function bouwToetsen(map: string, domeinen: readonly Toetsdomein[], site: Site): void {
  if (!domeinen.length) return
  const uit = join(site.uit, 'toetsen')
  mkdirSync(join(uit, 'figuren'), { recursive: true })
  mkdirSync(join(uit, 'bank'), { recursive: true })
  for (const n of readdirSync(join(map, 'figuren'))) copyFileSync(join(map, 'figuren', n), join(uit, 'figuren', n))
  copyFileSync(join(HIER, 'toets.css'), join(uit, 'toets.css'))
  for (const n of ['keuze', 'maker']) writeFileSync(join(uit, `${n}.js`), browserBestand(n))
  for (const d of domeinen) {
    const vragen = d.bank.map((v) => ({ ...v, vraag: metFiguren(v.vraag, site.render), antwoord: modelHtml(v, site) }))
    writeFileSync(join(uit, 'bank', `${d.letter}.json`), JSON.stringify({ naam: d.naam, units: d.units, vragen }))
    for (const t of d.toetsen) oefenPagina(d, t, site)
  }
  overzicht(domeinen, site)
  maakPagina(domeinen, site)
}

export const toetsPaden = (domeinen: readonly Toetsdomein[]): string[] =>
  (domeinen.length ? ['/toetsen/', '/toetsen/maken/', ...domeinen.flatMap((d) => d.toetsen.map((t) => toetsPad(d, t)))] : [])
