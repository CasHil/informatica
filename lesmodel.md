# Lesmodel: hoe elke les is opgebouwd

Elke les in deze map volgt hetzelfde model. Het combineert twee dingen: ontdekkend en visueel leren zoals in de video's van 3Blue1Brown, en zes principes van expliciete instructie. Dit bestand is de norm voor wie een les schrijft of naloopt, mens of AI.

## De zes principes

| # | Principe | Wat het betekent in een les | Waar je het terugziet |
| --- | --- | --- | --- |
| 1 | **Voorkennis activeren** | De les begint met iets wat de leerling al weet of heeft meegemaakt: een ophaalvraag uit een eerdere les, of een ervaring van buiten school. | Lesplan: "Voorkennis activeren". Deck: de eerste slide na de titel. |
| 2 | **Heldere leerdoelen** | Twee of drie doelen, concreet en meetbaar ("Aan het eind van deze les kan de leerling …"), plus één zin over waarom het ertoe doet. Elk doel wordt in de les gecontroleerd. | Lesplan: "Leerdoelen". Deck: slide "Na deze les kun je …". |
| 3 | **Kleine stappen** | Nieuwe stof komt in stappen met elk één nieuw idee. Tussen twee stappen doet de leerling iets. Het lesplan zegt per stap ook wat er bewust nog niet bij komt. | Lesplan: "Uitleg in kleine stappen" (tabel). |
| 4 | **Voordoen, hardop denken** | De docent lost een voorbeeld op en zegt daarbij wat hij denkt. Het lesplan geeft de zinnen letterlijk. | Lesplan: "Voordoen (hardop denken)". Deck: een stap-voor-stap-animatie, één klik per denkstap. |
| 5 | **Begeleide inoefening en controle van begrip** | De klas oefent onder begeleiding (ik doe, wij doen, jij doet). De docent controleert of iedereen het snapt met wisbordjes, gerichte vragen of een exit-ticket. De norm: verder als ongeveer 80% het goed heeft. Het lesplan zegt wat de foute antwoorden betekenen en wat je dan doet. | Lesplan: "Begeleide inoefening en controle van begrip". Deck: slides met `<Keuze>`. |
| 6 | **Zelfstandig werken** | Pas als de begeleide inoefening goed gaat, werken leerlingen alleen. Zo oefenen ze geen fouten in. Havo en vwo hebben een eigen route. | Lesplan: "Zelfstandig werken". Werkblad. |

## Ontdekken en beeld

- **Eerst het probleem, dan de naam.** Een les opent waar het kan met een vraag, een spel of een verrassing waar de leerling zelf het idee in ontdekt. De vakterm komt daarna.
- **De leerdoelen mogen na de ontdekking komen**, als ze de ontdekking anders zouden verklappen. Ze staan altijd vóór de uitleg.
- **Elke les heeft minstens één beeld dat het idee draagt**: een animatie of een interactief onderdeel dat de docent bedient en waar de klas op reageert. Geen plaatje ter versiering.
- **Eerst voorspellen, dan kijken.** Voor de docent een animatie afspeelt, zegt de klas wat er gaat gebeuren.
- **Beweging legt uit.** Een animatie laat een volgorde, een verandering of een verband zien. Wat stilstaat net zo duidelijk is, staat stil.

## Vaste onderdelen per les

Een les is een map `lessen/<domein>/<unit>/<code>-<naam>/` met:

| Bestand | Inhoud |
| --- | --- |
| `slides.md` | Het Slidev-deck. Elke slide heeft sprekersnotities met de fase en de tijd. |
| `components/` | Vue-onderdelen die alleen bij deze les horen (animaties, interactieve demo's). |
| `lesplan.md` | Het lesplan met de vaste koppen hieronder. |
| `werkblad.md` | Opdrachten voor de leerling: begeleide inoefening, zelfstandig werk per niveau, extra. |
| `antwoorden.md` | Uitwerkingen van alle opdrachten en het exit-ticket, met veelgemaakte fouten. |

Het lesplan heeft altijd deze koppen, in deze volgorde:

1. `## Leerdoelen`
2. `## Lesverloop in één oogopslag`
3. `## Voorkennis activeren`
4. `## Uitleg in kleine stappen`
5. `## Voordoen (hardop denken)`
6. `## Begeleide inoefening en controle van begrip`
7. `## Zelfstandig werken`
8. `## Afsluiting (exit-ticket)`
9. `## Differentiatie havo/vwo`
10. `## Misconcepties`
11. `## Materiaal`

Onder `## Zelfstandig werken` staat ook wat huiswerk is en hoe lang dat ongeveer duurt, en onder `## Lesverloop in één oogopslag` wat vervalt als de les uitloopt. De controlemomenten zijn genummerd; de sprekersnotities gebruiken dezelfde nummers.

Bovenaan staat een tabel met code, domein, eindtermen, niveau, duur, vorige en volgende les en voorkennis. `scripts/check_lessen.py` controleert dit.

## Tijdsverdeling van een les van 50 minuten

| Fase | Richttijd |
| --- | --- |
| Voorkennis activeren | 3 tot 5 min |
| Ontdekken | 5 tot 10 min |
| Leerdoelen | 1 tot 2 min |
| Uitleg en voordoen, afgewisseld met controle van begrip | 12 tot 15 min |
| Begeleide inoefening | 5 tot 8 min |
| Zelfstandig werken | 10 tot 15 min |
| Afsluiting met exit-ticket | 3 tot 5 min |

Practicumlessen en projectlessen wijken hiervan af; het lesplan zegt dan waarom.

## Taal

Casper vond veel zinnen stroef (december 2026). Een taalronde over domein B, met Onze Taal en de Woordenlijst als norm, vond steeds dezelfde fouten. Schrijf meteen zo:

- **Geen kommaschakels.** Twee hoofdzinnen krijgen een punt, puntkomma, dubbele punt of "en", "want", "dus" ertussen. Fout: "De kleinste gaat erachter, die wijzer schuift door."
- **Een bijzin vooraan krijgt een komma voor de hoofdzin** ("Wat overblijft, is een terminal"). Geen komma tussen onderwerp en werkwoord in een gewone zin.
- **Docentnotities zijn hele zinnen met "ik".** Niet "Klas zegt voor", "Alleen starten als …", "Minder dan 80% goed: slide 4" of een kale infinitief. Wel "De klas zegt het mee", "Begin pas als …", "Heeft minder dan 80% het goed, laat dan slide 4 nog eens zien."
- **Citaten van de docent klinken als gesproken Nederlands** tegen vijftienjarigen, niet als een vertaling.
- **Koppen en lijstpunten blijven kort, maar zijn natuurlijke zinsdelen** met lidwoord: "Het ergste geval", niet "Ergste geval"; "Dat kan, maar …", niet "Kan, maar …".
- **"Dezelfde" of "hetzelfde"**, nooit een kaal "zelfde". De/het-woorden en "die/dat" kloppen.
- **"Voordat"** als voegwoord, niet "voor ik klik". **"Vóór"** met accent als het voorzetsel verwarring geeft.
- **Aaneen:** veelgemaakt, zoekapp, woordenboekapp, klikgestuurd, hulpvragen. **Met streepje:** havo-leerling, vwo-route.
- **Geen leenvertalingen:** "begroting" voor tijd (wel "tijdsindeling"), "Tijdsom" (wel "Samen:" of "Totale tijd:"), "op alfabet" (wel "in alfabetische volgorde"), "buurman" voor een kaart (wel "buur"), "het eerst/het laatst" voor volgorde (wel "als eerste/als laatste"), "steekt op" zonder lijdend voorwerp (wel "houdt het bordje omhoog").
- **Een getal rekent niet:** "wordt eerst uitgerekend". Een zin heeft een onderwerp: "Daarom staat Python alleen … toe".
- **Getallen onder de tien voluit in lopende tekst**, nooit een zin met een cijfer beginnen. Code en uitvoer van code blijven precies zoals ze zijn.

## Checklist voor de reviewer

Een les is klaar als alle punten kloppen.

**Principes**

- [ ] De les opent met een ophaalvraag of ervaring die bij de nieuwe stof hoort, en iedereen moet antwoorden.
- [ ] Er zijn twee of drie leerdoelen, elk met een werkwoord dat je kunt waarnemen, en een "waarom".
- [ ] Elk leerdoel wordt in de les gecontroleerd en komt terug in het exit-ticket of het werkblad.
- [ ] Elke uitlegstap heeft één nieuw idee. Er staan nooit twee nieuwe begrippen op één slide.
- [ ] Het voordoen heeft uitgeschreven hardop-denkzinnen.
- [ ] Er zijn minstens drie controlemomenten waarbij iedereen antwoordt, met de goede antwoorden, de betekenis van foute antwoorden en een vervolgactie.
- [ ] De goede antwoorden van opeenvolgende `<Keuze>`-vragen hebben niet steeds dezelfde letter.
- [ ] Elk leerdoel is na de uitleg gecontroleerd met een moment waarbij iedereen antwoordt of in het exit-ticket. Een voorspelling vóór de uitleg telt niet.
- [ ] Zelfstandig werken begint pas na een controlemoment, en het lesplan zegt wat je doet als dat tegenvalt.
- [ ] De minuten van het zelfstandig werken zijn per opdracht en per route begroot, met opstarten van de computer meegeteld.

**Ontdekken en beeld**

- [ ] De leerling ontdekt het kernidee voordat het een naam krijgt.
- [ ] Er is minstens één animatie of interactief onderdeel dat het idee draagt.
- [ ] Het beeld is hetzelfde bij vooruit klikken, terug klikken en direct naar de slide springen.

**Inhoud**

- [ ] De eindtermen in het lesplan bestaan in `curriculum.md` en passen bij wat de les doet.
- [ ] Alles is vakinhoudelijk juist. Code is uitgevoerd, antwoorden zijn nagerekend.
- [ ] Het verschil tussen havo en vwo is benoemd.
- [ ] De les sluit aan op de vorige en de volgende les in `curriculum.md`.
- [ ] Wat de les belooft over de volgende les (bespreken, aftekenen, terugkomen op) staat ook echt in het lesplan van die les.

**Vorm**

- [ ] Nederlands, korte zinnen, "je" en "jij" voor de leerling.
- [ ] De taal volgt de regels onder "Taal": geen kommaschakels, notities in hele zinnen, geen leenvertalingen.
- [ ] Elke slide is één bewering of één vraag. De koptekst is een zin van hoogstens tien woorden.
- [ ] Een slide die naar "regel N" verwijst, toont regelnummers bij de code.
- [ ] De tijden in het lesplan tellen op tot de lesduur.
- [ ] De controlemomenten hebben in de sprekersnotities hetzelfde nummer als in het lesplan.
- [ ] Het lesplan zegt wat vervalt als de les uitloopt, en hoeveel huiswerk elke route ongeveer is.
