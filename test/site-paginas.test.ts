import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
const REPO = join(import.meta.dirname, '..')
import { after, test } from 'node:test'
import { maakProefsite } from './proefsite.ts'

const site = maakProefsite()
after(site.weg)
const run = site.bouw('--zonder-dia', '--zonder-pdf')

const les = site.pagina('/les/B1.1/')
const home = site.pagina('/')
const vis = site.pagina('/visualisaties/B1.1/spoor/')
const heeft = (html: string, ...stukken: string[]) => { for (const stuk of stukken) assert.ok(html.includes(stuk), `ontbreekt: ${stuk}`) }
const heeftNiet = (html: string, ...stukken: string[]) => { for (const stuk of stukken) assert.ok(!html.includes(stuk), `hoort er niet te staan: ${stuk}`) }
const deel = (html: string, naam: string) => html.split('<div class="deel" ').find((d) => d.startsWith(`data-deel="${naam}"`)) ?? ''
const alle = (html: string, re: RegExp) => [...html.matchAll(re)].map((m) => m[1])
const huidig = (pad: string) => alle(site.pagina(pad).split('</header>')[0] ?? '', /<a href="([^"]+)" aria-current="page">/g)

test('de bouw slaagt en noemt een les die niet in curriculum.md staat', () => {
  assert.equal(run.status, 0, run.log)
  assert.match(run.log, /niet in curriculum\.md staan \(niet op de site\): Z1\.1\n/)
  assert.match(run.log, /pagina's: 6 lessen, 4 domeinen, 1 bestanden/)
  assert.equal(site.bestaat('dist/site/les/Z1.1'), false)
})

test('home: domeinen met Start voorop en dan op letter, per groep, met het aantal lessen per niveau', () => {
  assert.deepEqual(alle(home, /<a href="\/domein\/(\w+)\/">/g), ['s', 'b', 'k', 'ux'])
  heeft(home, 'Start<small>1 les, havo en vwo</small>', 'Grondslagen<small>havo 2 lessen, vwo 3</small>', '6 lessen van 50 minuten', 'een werkblad en de antwoorden', '2 visualisaties om mee te spelen')
  const [groep1 = '', groep2 = ''] = home.split('<h3>Groep 1</h3>')[1]?.split('<h3>Groep 2</h3>') ?? []
  heeft(groep1, '/domein/k/')
  heeft(groep2, '/domein/ux/')
})

test('home: het zoeken vindt elke les op code, titel, vaste term en visualisatie, en een titel breekt het script niet af', () => {
  const json = home.match(/id="les-data">(.*?)<\/script>/)?.[1] ?? ''
  const lessen: string[][] = JSON.parse(json)
  assert.deepEqual(lessen.map(([code]) => code), ['B1.1', 'B1.2', 'B2.1', 'S.1', 'K1.1', 'UX1.1'])
  assert.deepEqual(lessen[0], ['B1.1', 'Tellen & zo', 'B1.1 Tellen & zo Slim zoeken Grondslagen binair zoeken Zoeken </script> Kubus', ''])
  assert.deepEqual(lessen.map((l) => l[3]), ['', '', 'vwo', '', '', ''])
})

test('domein: intro, voorbereiding met links, eindtermen van SLO en lessen per unit', () => {
  const b = site.pagina('/domein/b/')
  heeft(b, '<h1><span class="code">B</span> Grondslagen</h1>', 'Kernprogramma, havo 2 lessen, vwo 3', '<p>Intro van B.</p>', 'Neem <a href="/les/B1.2/">B1.2</a> mee.', '<h2>B1 Slim zoeken</h2><div class="unit-intro"><p>Over zoeken.</p>', '<h2>B2 Rijen</h2><ul class="lijst">', '<span class="naam">Drie</span><span class="niveau">vwo</span>', '>B1 bij SLO</a>')
  heeftNiet(b, 'Een zin over B.', '<span class="naam">Twee</span><span class="niveau">')
  const k = site.pagina('/domein/k/')
  heeft(k, 'Keuzethema, groep 1, 1 les, havo en vwo')
  heeftNiet(k, 'Voor je begint')
  assert.deepEqual(alle(b, /<li><span class="letter">(\w+)<\/span>/g), ['B1', 'B2', 'B3', 'B4'])
  assert.deepEqual(alle(site.pagina('/domein/s/'), /<li><span class="letter">(\w+)<\/span>/g), ['A2'])
  assert.deepEqual(alle(site.pagina('/domein/ux/'), /<li><span class="letter">(\w)\d<\/span>/g).filter((l) => l !== 'P'), [])
  heeft(site.pagina('/domein/ux/'), 'P1 bij SLO')
})

test('domein: elke eindterm staat met naam, tekst en link zoals SLO hem schrijft, met bron en datum', () => {
  const slo = JSON.parse(readFileSync(join(REPO, 'eindtermen.json'), 'utf8'))
  const b1 = slo.eindtermen.B1
  const b = site.pagina('/domein/b/')
  heeft(b, `<h3>${b1.naam}</h3>`, `<p><a href="${b1.url}" rel="noopener">B1 bij SLO</a></p>`, `<a href="${slo.bron}" rel="noopener">handreiking schoolexamen van SLO</a>, geraadpleegd op ${slo.geraadpleegd}.`)
  assert.ok(b.includes(b1.tekst.slice(0, 40)), 'de tekst van de eindterm staat op de pagina')
  assert.ok(b.indexOf('<h2>Voor je begint</h2>') < b.indexOf('<h2>Eindtermen</h2>'), 'voorbereiding komt voor de eindtermen')
  assert.equal(b.split('<h2>Eindtermen</h2>').length, 2)
})

test('les: kop, knoppen, visualisaties en buren', () => {
  heeft(les, '<title>B1.1 Tellen &amp; zo: lesplan | Informatica havo/vwo</title>', '<a href="/domein/b/">B Grondslagen</a>', '/</span> B1 Slim zoeken</p>', '<p class="feiten">havo en vwo, 50 minuten</p>', 'href="/dia/B1.1/">Dia\'s openen', 'href="/les/B1.1/werkblad-B1.1.pdf" download', '<a href="/visualisaties/B1.1/kubus/">Kubus</a>', '<span></span><a href="/les/B1.2/" rel="next">')
  assert.equal(les.split('Inleiding van B1.1').length, 2, 'de inleiding staat er precies één keer')
  const twee = site.pagina('/les/B1.2/')
  heeft(twee, 'href="/les/B1.1/" rel="prev"><small>Vorige les</small>', 'href="/les/B2.1/" rel="next"><small>Volgende les</small>')
  heeftNiet(twee, 'Zelf proberen</p>', 'Bestanden bij deze les')
  heeft(site.pagina('/les/B2.1/'), '<p class="feiten">vwo, 50 minuten</p>')
  heeft(site.pagina('/les/UX1.1/'), 'rel="prev"', '</a><span></span></nav>')
})

test('les: elk tabblad heeft een eigen adres en toont alleen zijn eigen deel', () => {
  for (const [pad, naam] of [['', 'lesplan'], ['werkblad/', 'werkblad'], ['antwoorden/', 'antwoorden']] as const) {
    const html = site.pagina(`/les/B1.1/${pad}`)
    heeft(html, `<body class="${naam}">`, `href="/les/B1.1/${pad}" data-deel="${naam}"`)
    assert.deepEqual(alle(html, /data-deel="(\w+)" data-titel="[^"]*" aria-current="page"/g), [naam])
    assert.deepEqual(alle(html, /<div class="deel" data-deel="(\w+)">/g), [naam])
    assert.deepEqual(alle(html, /<div class="deel" data-deel="(\w+)" hidden>/g), ['lesplan', 'werkblad', 'antwoorden'].filter((n) => n !== naam))
  }
})

test('lesplan: feiten, inhoud met materiaal na de leerdoelen, tijdlijn en slidelabels', () => {
  const plan = deel(les, 'lesplan')
  assert.deepEqual(alle(plan, /<dt>([^<]+)<\/dt>/g), ['Eindtermen bij SLO', 'Niveau', 'Voorkennis'])
  heeft(plan, '<li>tellen (<a href="/les/B1.1/">B1.1</a>)</li><li>lussen (Z9.9)</li>')
  const inhoud = ['leerdoelen', 'materiaal', 'lesverloop-in-een-oogopslag', 'uitleg', 'uitleg-2', 'begrippen']
  assert.deepEqual(alle(plan, /<li><a href="#([^"]+)">/g), inhoud)
  assert.deepEqual(alle(plan, /<section class="lp-deel" id="([^"]+)"/g), inhoud)
  heeft(plan, '<span class="tijd">0:00</span><div class="stap"><p class="fase">Start <span class="chip">slide 2</span></p><p><span class="wie">Docent</span> Vraagt iets</p><p><span class="wie">Leerling</span> Schrijft iets</p>', '<span class="chip">slides 3 tot 5</span>')
  heeft(plan, '<span class="chip">Slide 8</span><span class="chip zacht">6 min</span> Leg uit.', '<span class="chip">Slides 9 en 10</span> Leg meer uit.', '<span class="chip">Slides 11 tot en met 13</span><span class="chip zacht">4 min</span> Oefen samen.', '<div class="tabel" tabindex="0"')
})

test('lesplan: links gaan naar de site, en wat niet op de site staat blijft als tekst staan', () => {
  heeft(les, '<a href="/les/B1.1/werkblad/#opdracht-1">werkblad</a>', '<a href="/dia/B1.1/">dia</a>', '<a href="/les/B1.1/antwoorden/">antwoord</a>', '<a href="/les/B1.2/">volgende</a>', '<a href="/les/B1.1/zoek.py">python</a> weg onderdeel <a href="/bronnen/">bronnen</a>', '\nbuiten ', '<a href="https://example.org/" rel="noopener">web</a> repo</p>')
  heeft(site.pagina('/bronnen/'), '<a href="/#domeinen">Alle lessen</a>')
  assert.match(run.log, /bestaan \(weggelaten\):\n.*B1\.1-tellen\/lesplan\.md: bestaat-niet\.py\n/)
  heeft(les, '<a href="/les/B1.1/zoek.py" download>')
  assert.equal(site.pagina('/les/B1.1/zoek.py'), 'print(1)')
  heeftNiet(les, 'verkennen.json')
})

test('les: niets van binnenuit en geen script uit een les komt op de site', () => {
  heeft(les, '<span class="nakijken">nog niet gecontroleerd:</span> dit is een claim. Zin erna.</p>', 'staat één bewering die nog niet met een bron is gecontroleerd', '&lt;script&gt;alert(1)&lt;/script&gt;', '&lt;b onclick=', 'H<sub>2</sub>O')
  heeftNiet(les, '[open:', 'vraag aan mezelf', 'Gemaakt door', '<script>alert(1)')
  heeftNiet(deel(site.pagina('/les/B1.2/'), 'lesplan'), 'class="melding"')
})

test('werkblad en antwoorden: opdrachten als blok, letters als vraag, uitleg over RTTI', () => {
  heeft(deel(les, 'werkblad'), '<section class="wb-opdracht" id="opdracht-1"', '<span class="letterbol" aria-label="Vraag a">a</span> Reken uit.')
  heeft(deel(les, 'antwoorden'), 'het niveau (RTTI)', 'Opdracht 1 (R): 42')
  heeftNiet(deel(les, 'werkblad'), 'RTTI')
})

test('visualisatie: gegevens voor de verkenner, tekst, vragen en de weg terug naar les en dia', () => {
  assert.deepEqual(JSON.parse(vis.match(/id="vis-data">(.*?)<\/script>/)?.[1] ?? ''), { id: 'B1.1/spoor', stappen: 4, onderschriften: ['Begin', 'Stap <code>1</code>'] })
  heeft(vis, '<h1>Zoeken &lt;/script&gt;</h1>', 'Kijk <strong>goed</strong>.', '<dt>Rij</dt><dd>Vakjes.</dd>', '<div class="vraag">Wat nu?</div><details><summary>Wat zie je?</summary><div>Dit.</div>', '<p>Halveren helpt.</p>', '<a href="/dia/B1.1/#/2">', '<span></span><a href="/visualisaties/B1.1/kubus/" rel="next">', '<script type="module" src="/visualisaties/assets/app.js">', 'href="/visualisaties/assets/app.css"')
  const kubus = site.pagina('/visualisaties/B1.1/kubus/')
  heeft(kubus, 'rel="prev"', '<a href="/dia/B1.1/">')
  heeftNiet(kubus, 'Wat zie je?', 'Waar het om gaat', 'Wat je moet weten')
  const index = site.pagina('/visualisaties/')
  heeft(index, '<h2>In 3D</h2><ul class="lijst"><li data-zoek="kubus b1.1 tellen &amp; zo">', 'Grondslagen<small>2 visualisaties</small>')
  assert.deepEqual(alle(index, /id="domein-(\w+)"/g), ['b'])
  assert.equal(site.pagina('/visualisaties/assets/app.js'), 'go()')
})

test('de kop wijst op elke pagina het deel van de site aan waar je bent', () => {
  for (const pad of ['/', '/les/B1.1/', '/domein/b/']) assert.deepEqual(huidig(pad), ['/'], pad)
  for (const pad of ['/visualisaties/', '/visualisaties/B1.1/spoor/']) assert.deepEqual(huidig(pad), ['/visualisaties/'], pad)
  assert.deepEqual(huidig('/lesmodel/'), ['/lesmodel/'])
  for (const pad of ['/bronnen/', '/404.html']) assert.deepEqual(huidig(pad), [], pad)
})

test('lesmodel, lettertypen, sitemap en regels voor de server', () => {
  const model = site.pagina('/lesmodel/')
  heeft(model, '<h1>Zo werken ze</h1><p class="lead">Waarom.</p>', '<figure class="golf">', '<svg', '<p>Daarna.</p>')
  heeftNiet(model, '[figuur')
  const css = site.pagina('/site.css')
  assert.deepEqual(alle(css, /src:url\((\/fonts\/[^)]+)\)/g), ['/fonts/bricolage-grotesque-800.woff2', '/fonts/figtree-400.woff2', '/fonts/figtree-600.woff2', '/fonts/figtree-700.woff2'])
  for (const pad of alle(css, /src:url\((\/fonts\/[^)]+)\)/g)) assert.ok(site.bestaat(`dist/site${pad}`), pad)
  const kaart = alle(site.pagina('/sitemap.xml'), /<loc>https:\/\/informatica\.cashil\.dev([^<]+)<\/loc>/g)
  for (const pad of kaart) assert.ok(site.bestaat(`dist/site${pad}index.html`), pad)
  assert.equal(kaart.length, 3 + 4 + 6 * 2 + 3)
  heeft(site.pagina('/robots.txt'), 'Sitemap: https://informatica.cashil.dev/sitemap.xml')
  heeft(site.pagina('/_redirects'), '/vis/* /visualisaties/:splat 301')
  heeft(site.pagina('/_headers'), 'X-Content-Type-Options: nosniff')
})
