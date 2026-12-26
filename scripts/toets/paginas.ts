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

const rij = (s: Soort) => `<li data-soort="${s}"><b class="soort s-${s}">${s}</b><span class="soort-naam">${SOORTNAAM[s]}</span>
<span class="stappen"><button type="button" data-stap="-1" aria-label="Een ${s}-vraag minder">−</button><button type="button" data-stap="1" aria-label="Een ${s}-vraag toevoegen">+</button></span>
<span class="meter" aria-hidden="true"><span class="s-${s}"></span></span><span class="soort-deel"><b class="soort-nu"></b> <span class="soort-doel"></span></span></li>`

function schakel(naam: string, kop: string, keuzes: readonly (readonly [string, string])[], aan: string): string {
  const vakken = keuzes.map(([waarde, tekst]) => `<label><input type="radio" name="${naam}" value="${waarde}"${waarde === aan ? ' checked' : ''}><span>${tekst}</span></label>`)
  return `<fieldset><legend>${kop}</legend><div class="schakel">${vakken.join('')}</div></fieldset>`
}

const KIEZER = `<dialog id="kiezer" class="kiezer" aria-labelledby="kiezer-titel"><div class="kiezer-kop"><h2 id="kiezer-titel"></h2><button type="button" id="kiezer-sluit" class="sluit">Sluiten</button><p id="kiezer-uitleg"></p></div>
<div id="kiezer-rol" class="kiezer-rol"><form id="kiezer-filter" class="kiezer-filter">${schakel('soort', 'Soort vraag', [['', 'Alle <small data-aantal=""></small>'], ...SOORTEN.map((s) => [s, `${s} <small data-aantal="${s}"></small>`] as const)], '')}
<label>Onderdeel<select name="unit"></select></label><label>Zoeken<input type="search" name="zoek" placeholder="zoekboom" autocomplete="off"></label></form>
<p id="kiezer-leeg" role="status" hidden>Geen vragen gevonden. Kies een andere soort of een ander onderdeel.</p><ul id="kiezer-lijst"></ul></div></dialog>`

function maakPagina(domeinen: readonly Toetsdomein[], site: Site): void {
  const keuzes = domeinen.map((d) => `<option value="${d.letter}">${attribuut(d.letter)} ${attribuut(d.naam)}</option>`).join('')
  site.schrijf('/toetsen/maken/', site.pagina({
    titel: `Toets samenstellen | ${site.titel}`,
    beschrijving: 'Stel een toets informatica samen en zie meteen hoe de punten over RTTI verdeeld zijn.',
    klasse: 'toets maker',
    kopExtra: `${STIJL}<link rel="stylesheet" href="/toetsen/maker.css">\n<script type="module" src="/toetsen/maker.js"></script>\n`,
    inhoud: `<section class="paneel"><p class="pad"><a href="/toetsen/">Alle toetsen</a></p><h1>Toets samenstellen</h1>
<p class="lead">Kies de stof en de tijd. Je krijgt meteen een hele toets, en daarna pas je aan wat je wilt.</p></section>
<noscript><p>Zet JavaScript aan om een toets samen te stellen.</p></noscript>
<form id="wens" class="wens"><label>Domein<select name="domein">${keuzes}</select></label>
${schakel('niveau', 'Niveau', [['havo', 'havo'], ['vwo', 'vwo']], 'havo')}
${schakel('minuten', 'Minuten', ['25', '45', '60', '90'].map((m) => [m, m] as const), '45')}
<fieldset class="wens-units"><legend>Onderdelen</legend><div id="units"></div></fieldset></form>
<div class="werkplek"><aside class="verdeling"><h2>Verdeling</h2><p id="telling" aria-live="polite"></p><p id="tekort" hidden>Voeg vragen of onderdelen toe om de tijd te vullen.</p>
<ul class="soorten" id="soorten">${SOORTEN.map(rij).join('')}</ul><p id="advies" aria-live="polite"></p>
<div class="maker-acties"><button type="button" class="knop vol" data-doe="toets">Toets afdrukken</button><button type="button" class="knop rand" data-doe="model">Antwoorden afdrukken</button></div>
<div class="maker-links"><button type="button" class="tekstknop" data-doe="link">Link kopiëren</button><button type="button" class="tekstknop" data-doe="nieuw">Andere vragen</button><button type="button" class="tekstknop" data-doe="volgorde">Volgorde van de lessen</button></div>
<details><summary>Toetsmatrijs</summary><div class="tabel-raam"><table id="matrijs"></table></div></details>
<details><summary>Over de richtlijn</summary><p>De richtlijn geldt voor de bovenbouw en komt uit een <a href="https://www.fisme.science.uu.nl/woudschotennatuurkunde/verslagen/Vrsl2013/werkgroepen/wg_8/vraagtypes%20RTTI%20en%20percentages.pdf" rel="noopener">werkgroep over RTTI</a> op de Woudschotenconferentie. Voor I is het de rest tot 100%.</p></details></aside>
<section class="vel" aria-label="Je toets"><textarea id="toets-titel" class="toets-titel" aria-label="Titel van de toets" rows="1" maxlength="80"></textarea><p class="naamregel">Naam: ........................................ Klas: ............</p><p id="druk-feiten"></p>
<ol class="toetsvragen" id="vragen"></ol><button type="button" id="erbij" class="erbij">Vraag toevoegen</button></section></div>
<div id="onderbalk" class="onderbalk"><button type="button" class="naar-verdeling" data-doe="verdeling"><span class="rtti-balk" aria-hidden="true">${SOORTEN.map((s) => `<span class="s-${s}"></span>`).join('')}</span><span id="onderbalk-feiten"></span></button><button type="button" class="knop vol" data-doe="toets">Afdrukken</button></div>
<div id="melding" class="melding-balk" role="status" hidden><span id="melding-tekst"></span><button type="button" id="terug">Ongedaan maken</button></div>
${KIEZER}`,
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
  for (const n of ['toets.css', 'maker.css']) copyFileSync(join(HIER, n), join(uit, n))
  for (const n of ['keuze', 'kiezer', 'maker', 'onderdelen', 'slepen']) writeFileSync(join(uit, `${n}.js`), browserBestand(n))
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
