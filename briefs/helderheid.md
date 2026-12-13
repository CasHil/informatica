# Brief: helderheidsronde

Casper (12 december 2026): leerlingen en docenten die deze lessen gebruiken, mogen op geen enkel moment twijfelen wat er van ze gevraagd wordt. Duidelijkheid gaat boven alles. Teksten en opdrachten gaan terug naar het minimum dat nodig is, en lezen prettig.

Het voorbeeld is B1.3 (`lessen/B-grondslagen/B1-algoritmen/B1.3-binair-zoeken/`). Lees daar eerst `werkblad.md`, `antwoorden.md`, `lesplan.md` en `verkennen.json`; zo ziet het eruit als het klaar is. Lees daarna `lesmodel.md` (vooral "Helderheid") en `briefs/natuurlijk-nederlands.md`.

## Werkwijze per les

1. Lees de hele les: `lesplan.md`, `slides.md` (met de notities), `werkblad.md`, `antwoorden.md`, `verkennen.json`.
2. Herschrijf het werkblad volgens de regels hieronder. Schrap wat niet nodig is.
3. Pas `antwoorden.md` aan op het nieuwe werkblad: dezelfde nummers en letters, elk antwoord nagerekend. Draai alle code (Python 3.11+) en reken elk getal na.
4. Pas `slides.md` aan waar het naar opdrachten verwijst (nummers, routes, huiswerk) en waar een slide de regels hieronder breekt.
5. Herschrijf het lesplan volgens de regels hieronder.
6. Kort de teksten in `verkennen.json` in.
7. Draai `python3 scripts/check_lessen.py`. Bij een gewijzigde slide of component: `node scripts/kiek.mjs <code>`; bij een gewijzigde `verkennen.json`: `node scripts/vis-test.mjs <code>`.

Verander niets aan de inhoud van de les: dezelfde leerdoelen, dezelfde ontdekking, dezelfde voorbeelden en getallen, tenzij die fout zijn. Componenten (`.vue`) blijven zoals ze zijn, behalve tekst die erin staat.

## Werkblad (de leerling leest)

- **Eén handeling per vraag.** Elke vraag (`**a.**`) vraagt één ding, met een werkwoord vooraan: "Vul de tabel in.", "Wat print deze regel?", "Leg uit waarom …". Twee dingen vragen mag alleen als ze direct samenhangen ("Wat gaat er mis? En waarom gaat het bij 23 wel goed?").
- **Kop zegt wat je doet.** `## Opdracht 3: hoeveel vergelijkingen?`, niet `## Opdracht 3: voorspellen`. Een opdracht die niet voor iedereen is, krijgt dat in de kop: `(vwo)`, `(havo)` of `(extra)`.
- **Geen labels voor de docent.** Geen "(traceren)", "(vastzetting)", "(T1)", "(schrijven, huiswerk)" op het werkblad. Die horen in het lesplan of in `antwoorden.md`.
- **Geen hulpkaart** met reflectievragen. Hulp die de leerling echt nodig heeft (een regel, een formule, een voorbeeld) staat in een kader vlak boven of in de opdracht: `> **Zo werkt één ronde.** …`. Hoogstens twee kaders per werkblad.
- **Alles staat erop.** De lijst, de code, de tabel om in te vullen. Geen verwijzing naar een slide of naar "de les" als de leerling daar iets uit moet halen dat niet op het blad staat. Wil je dat de leerling iets invult, geef dan een tabel of een stippellijn.
- **Geen "verzonnen".** Een verzonnen app, persoon of dataset is gewoon een app, persoon of dataset. Schrap "(verzonnen)", "een verzonnen …", "de testers zijn verzonnen" en dergelijke overal: werkblad, slides, notities, lesplan, antwoorden, `verkennen.json` en tekst in componenten. Een lesplan mag één keer zeggen dat geen echte merken of personen gebruikt zijn, als dat ertoe doet.
- **Minder is meer.** Hoogstens zeven opdrachten. Schrap een opdracht die hetzelfde oefent als een andere, en een deelvraag die alleen herhaalt. Een extra oefening voor wie het lastig vindt, wordt een voorbeeld dat de docent op het bord doet (zet dat in het lesplan).
- **Eén woord per begrip**, en hetzelfde woord als op de slides en in de visualisatie ("index", niet afwisselend "plek" en "index").
- **Korte zinnen.** Hoogstens twee zinnen uitleg vóór een vraag. Geen inleidingen als "In deze opdracht ga je …".

## Lesplan (de docent leest)

De elf vaste koppen en de koptabel blijven (`check_lessen.py`). Daarbinnen:

- **Spreek de docent aan** met "je" of in de gebiedende wijs: "Stel de vraag.", "Ga pas verder als …". Niet "ik". (De sprekersnotities in `slides.md` blijven in de ik-vorm: dat is de tekst van de docent zelf.)
- **Elk deel dat bij slides hoort, begint met** `**Slide 8, 6 minuten.**` of `**Slides 3 tot 5, 8 minuten.**`, met daarna wat er gebeurt. De site maakt daar labels van.
- **Hoogstens drie zinnen per alinea.** Een reeks stappen is een genummerde lijst, losse punten een opsomming.
- **Wat de docent zegt, staat tussen aanhalingstekens**, als gesproken Nederlands.
- **Tabellen alleen waar ze helpen**: het lesverloop, de stappen van de uitleg, het hardop denken per klik, de controlemomenten, de opdrachten, de begrippen en de misconcepties. Cellen zijn kort: hoogstens een regel of twaalf woorden.
- **Het lesverloop** is een tabel `Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet` (de site maakt er een tijdlijn van). Daaronder de regel over het langste stuk uitleg, en wat vervalt bij tijdgebrek als kader: `> **Loopt de les uit?** …`.
- **Niets dubbel.** Wat in een tabel staat, staat niet nog eens in de tekst eronder. Geen verantwoording ("Dat is een bewuste keuze …") tenzij de docent iets anders zou doen zonder die uitleg; dan één zin.
- **Materiaal** is een lijst van wat er klaar moet liggen, met de externe bronnen als laatste punt.
- Mikpunt: ongeveer de helft van de huidige lengte, zonder iets weg te laten wat de docent nodig heeft om de les te geven.

## Slides

- Kop hoogstens tien woorden, tekst onder de kop hoogstens dertig woorden, lijsten hoogstens vier punten (zie `AGENTS.md` en `../slidev-brand/DESIGN.md`).
- Een opdracht-slide zegt precies wat de leerling doet, met de opdrachtnummers van het nieuwe werkblad.
- Geen "verzonnen", geen verwijzing naar een hulpkaart.

## Visualisaties (`verkennen.json`)

- `intro`: hoogstens drie korte zinnen. Wat je ziet, en wat je doet (met de knopnaam vet).
- Elke `vraag` vraagt één ding. Elk `antwoord` is hoogstens drie zinnen.
- `kern`: hoogstens twee zinnen.
- Geen metatekst over de site of de visualisatie zelf (zie `AGENTS.md`).

## Taal

Nederlands volgens `lesmodel.md` (Taal) en `briefs/natuurlijk-nederlands.md`. Lees elke zin die een leerling leest hardop: zou een docent het zo zeggen tegen een klas van vijftien?

## Klaar als

- `python3 scripts/check_lessen.py` slaagt.
- Elk antwoord in `antwoorden.md` hoort bij een vraag op het werkblad, en andersom.
- Elke verwijzing naar een opdracht (slides, notities, lesplan) klopt met het nieuwe werkblad.
- Er staat nergens meer "verzonnen" (behalve als het onderwerp van de les zelf).
- Nagelopen in de schermafbeeldingen van `kiek.mjs` en `vis-test.mjs` als je slides of `verkennen.json` hebt aangepast.
