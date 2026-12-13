# Brief: visualisaties v2 (duidelijk, speels, verzorgd)

Doel (Casper, 13 december 2026): wie op een visualisatie landt, snapt binnen een paar seconden waar het over gaat, kan meteen iets doen en wil verder klikken. Leerlingen en docenten moeten zin krijgen om informatica te ontdekken. Het moet er verzorgd uitzien, tot in de details.

Lees eerst: `AGENTS.md` (Public site), `briefs/verkennen.md` (het formaat van `verkennen.json`), de header van `scripts/vis-data.mjs`, en `briefs/herschrijven.md` deel A (niets interns op de site). Alles wat een leerling ziet is Nederlands.

Werk in rondes van één domein (B, C, D, ...). Na elke ronde: `python3 scripts/check_lessen.py`, `node scripts/vis-test.mjs <codes> --stil` voor de lessen die je veranderde, en een build met `node scripts/site.mjs --alleen <codes> --zonder-pdf --zonder-dia`. Commit per domein. Niet deployen: dat doet Casper.

Het voorbeeld van hoe het moet: I3.3 "Dalen met twee knoppen" (intro begint met de vraag, eigen proberen apart in een vak met grote knoppen, geen native `<select>` in het podium).

## Pakket 1: elke visualisatie begint met één vraag

Nu begint elke pagina met een lange alinea die drie dingen mengt: wat je ziet, hoe het werkt en welke knop je indrukt. Op een telefoon is dat 300px tekst voordat er iets te zien is.

1. Infrastructuur (eenmalig, eerste ronde):
   - een nieuw verplicht veld `vraag` in `verkennen.json`: één vraag van hoogstens 12 woorden, de vraag die de visualisatie beantwoordt ("Waarom is binair zoeken zo snel?"). Geen antwoord erin weggeven.
   - `scripts/site.mjs` toont `vraag` groot in het paneel onder de titel; de intro wordt kleiner en staat eronder.
   - `scripts/check_lessen.py` eist `vraag` (eindigt op `?`, hoogstens 12 woorden).
   - `briefs/verkennen.md` en de header van `scripts/vis-data.mjs` bijwerken.
2. Per visualisatie:
   - schrijf `vraag`;
   - kort `intro` in tot hoogstens 2 zinnen: wat je ziet en wat je doet. Geen herhaling van de vraag;
   - knopnamen kloppen met de speler: de hoofdknop heet **Start** op het begin en daarna **Volgende**; de teller zegt "Begin" en daarna "Stap 1 van n". Pas intro's en opdrachten aan die "klik op **Volgende**" zeggen bij het begin of "stap 0" noemen (er zijn er honderden; zoek op `Volgende\*\*` en `stap 0`).

## Pakket 2: zelf proberen waar het zin heeft

Van de 773 visualisaties hebben er 132 `instellingen` (dingen die een leerling zelf mag veranderen). De rest is een verhaal om door te klikken. Een visualisatie die je kunt bespelen leert meer.

- Loop per les de visualisaties langs en kies de visualisaties waar een eigen invoer het idee sterker maakt: een eigen getal, woord, lijst, stapgrootte, sleutel, aantal. Niet bij elke visualisatie: alleen als de leerling door te variëren iets ontdekt.
- Voeg `instellingen` toe (formaat in `scripts/vis-data.mjs`) en, als het component de prop nog niet heeft, een prop in het component die in de les zelf de bestaande waarde als standaard houdt. De dia's mogen er niet anders door gaan uitzien.
- Voeg minstens één opdracht toe die de instelling gebruikt ("Zet ... op ... Wat zie je?"), met antwoord.
- Bedieningselementen in een component: grote knoppen of een schakelaar, geen native `<select>` (op een telefoon klein en onbetrouwbaar in het geschaalde podium). Zie `Dal3D.vue` in I3.3.

## Pakket 3: het overzicht om in te bladeren

`/visualisaties/` is nu een lijst van 773 titels. Maak er een overzicht van met plaatjes.

- Laat `scripts/vis-test.mjs` (of een nieuw script) van elke visualisatie een miniatuur maken: de laatste stap, 480 px breed, WebP, in `dist/vis-duim/` met een cache op de invoer zoals de pdf's.
- `scripts/site.mjs` zet ze als kaarten in een raster (2 kolommen op een telefoon, 4 op een breed scherm) met de titel en de `vraag` uit pakket 1. Lazy loading, vaste beeldverhouding zodat niets verspringt.
- Let op de grens van 20.000 bestanden van Cloudflare Pages (nu ongeveer 8.900).

## Pakket 4: kleine afwerking

- I3.3 "Dalen met twee knoppen": de grafiek "De lijn bij deze a en b" toont bij het laden soms geen getallen op de assen, tot je iets aanraakt (SVG-tekst in een container query wordt niet opnieuw getekend). Ook in de les "Stap voor stap dalen" nakijken.
- Lesplan op een telefoon is erg lang (D1.5: 17.000 px). Maak de inhoudsopgave een knop die blijft staan ("Inhoud") en vouw Misconcepties en Materiaal standaard in.
- De startpagina heeft geen haakje: niets laat zien wat deze lessen bijzonder maakt. Zet één levende visualisatie of een rij miniaturen (pakket 3) in of onder het paneel.
