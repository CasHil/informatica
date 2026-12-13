# Brief: herschrijfronde (december 2026)

Twee doelen, per les:

1. **De opbouw uit [Zo werken de lessen](../zo-werken-de-lessen.md) zie je terug in de les zelf**: een semantische golf in de uitleg, conceptcheckvragen bij elk kernbegrip, ik doe, wij doen, jij doet met steun die afbouwt, zelfstandig werk dat bij het niveau past, en in programmeerlessen PRIMM.
2. **Niets intern.** Docenten en leerlingen zien het lesplan, het werkblad, de teksten van de visualisaties en de sprekersnotities (presentatorweergave). De repository, de prompts en de bestanden zien ze nooit. Ze weten ook niet hoe de lessen gemaakt zijn, en hoeven dat niet te weten.

## Lees eerst

1. [`zo-werken-de-lessen.md`](../zo-werken-de-lessen.md), helemaal: dit is wat docenten over de opbouw lezen.
2. [`lesmodel.md`](../lesmodel.md): "Ontdekken en beeld" (semantische golf), "Uitleg, controle en zelfstandig werken" (conceptcheckvragen, differentiatie), "Lezen, uitleggen, schrijven" (PRIMM), "Taal" en "Helderheid".
3. [`briefs/helderheid.md`](helderheid.md): die regels blijven gelden. Wat je toevoegt, is kort.
4. Het voorbeeld B1.3 (`lessen/B-grondslagen/B1-algoritmen/B1.3-binair-zoeken/`).

## Werkwijze per les

Lees de hele les: `lesplan.md`, `slides.md` met de notities, `werkblad.md`, `antwoorden.md` en `verkennen.json`. Werk dan deze punten af.

### A. Niets intern

Draai `python3 scripts/check_lessen.py` en los elke melding "interne verwijzing" van jouw les op. Daarnaast, ook als de check het niet ziet:

- **"De dia's"**, nooit "het deck", "Slidev" of `slides.md` in zichtbare tekst. Een Markdown-link `[dia's](slides.md)` mag: de site maakt er een link van.
- **Geen bestandsnamen** van het project: geen `.md`, `.vue`, `.ts`, `.css`, geen `components/`, geen namen van componenten. Zeg wat de docent ziet: "de animatie op slide 6". Materiaal dat de docent downloadt of uitdeelt (`bouw.py`, `kaarten.pdf`, `raster.svg`) mag bij naam, want dat staat bij de les onder "Bestanden bij deze les". Een `.md` die als uitdeelmateriaal dient (zoals `kaarten.md`): link ernaar met gewone woorden ("de [kaartjes](kaarten.md)").
- **Geen commando's, paden of werkwijzen** van de makers: geen `npm run`, `tooling/`, "draai kiek", "het beeld hangt alleen aan het kliknummer".
- **Geen `curriculum.md`**: noem de les met code en titel ("de vwo-lessen O2.4 en O1.5"), of "het examenprogramma".
- **Geen verwijzing naar de antwoorden.** Die staan niet op de site. Heeft de docent een uitkomst nodig om de les te geven, zet die dan in het lesplan zelf ("Goed: Blauw 30, Groen 6, Rood 20").
- **Niets over hoe de les gemaakt is**: geen AI, model, prompt, ronde, maker, datum van een keuze, "bewust", "uit eigen kennis opgesteld" of "zonder de bronnen te openen". Een bronnenlijst blijft een bronnenlijst. Een `nakijken`-markering bij een bewering laat je staan.
- De rij `| **Gemaakt door** |` in de koptabel blijft zoals hij is: de site laat hem weg.

### B. De opbouw zichtbaar maken

Geef de theorie geen naam in de les: geen "semantische golf", "PRIMM" of "scaffolding" in het lesplan, op het werkblad of op een slide. Die namen staan op de uitlegpagina. De les laat het zien in wat de docent en de leerling doen.

1. **Semantische golf.** Loop "Uitleg in kleine stappen" na. Elke stap die een vakterm of regel invoert, eindigt met een nieuw, concreet geval waarop de klas hem toepast: een wisbordvraag, een tweede voorbeeld of een korte opdracht. Ontbreekt dat, voeg dan één korte regel toe in het lesplan en dezelfde zin in de sprekersnotities van die slide. Geen nieuwe slides.
2. **Conceptcheckvragen.** Elke rij van de tabel `Begrippen` heeft een controle in de les: een `<Keuze>`-vraag of een wisbordvraag die je alleen goed beantwoordt als je het begrip snapt ("Is … een voorbeeld van …, ja of nee?"), gebouwd uit Voorbeeld en Geen voorbeeld. Ontbreekt die, voeg dan een mondelinge wisbordvraag toe als rij in de controletabel van "Begeleide inoefening en controle van begrip", met het goede antwoord en wat een fout antwoord betekent. Heeft een gewone les (geen practicum of eindopdracht) geen tabel `Begrippen`, maak die dan (twee tot vier rijen, de termen die de slides al gebruiken).
3. **Ik doe, wij doen, jij doet.** Gaat de les van voordoen meteen naar zelfstandig werken, zet dan in het lesplan een "wij doen"-stap ertussen: één opgave samen, op wisbordjes, met hulp als vraag ("Wat weet je nu al?"), niet als antwoord. Gebruik een opgave die er al is.
4. **Steun die afbouwt, uitdaging die past.** Op het werkblad kan iedereen de eerste opdracht maken na de begeleide inoefening. Daarna wordt de steun minder (voorbeeld, aanvullen, leeg) en de opdracht moeilijker. Havo en vwo hebben elk iets dat uitdaagt, en er is iets voor wie klaar is. Verschuif of verander alleen als dat nu niet klopt; hoogstens zeven opdrachten.
5. **Programmeerlessen** (domein D en elke les waarvan het werkblad code laat lezen of schrijven): per nieuwe constructie eerst voorspellen (wat komt er op het scherm?), dan uitvoeren en vergelijken, dan regel voor regel onderzoeken, dan een werkend programma aanpassen of fouten eruit halen, dan pas zelf een leeg programma maken. Minstens één aanpasopdracht vóór de eerste lege opdracht. Zet opdrachten in die volgorde als dat nodig is.

Pas na een wijziging alles aan wat ernaar verwijst: opdrachtnummers op slides en in notities, `antwoorden.md` (elk antwoord nagerekend, code gedraaid met Python 3.11+), het lesverloop.

### C. Wat niet verandert

De leerdoelen, de ontdekking, de voorbeelden, getallen en code (tenzij fout), het aantal klikken en de `clicks:`-waarden, de indices van `<Keuze>`, de elf koppen van het lesplan en de totale 50 minuten. Componenten (`.vue`) blijven zoals ze zijn.

## Controleer

- `python3 scripts/check_lessen.py` meldt niets meer voor jouw lessen.
- Heb je zichtbare slidetekst gewijzigd: `node scripts/kiek.mjs <code>` en kijk naar de schermafbeeldingen. Heb je `verkennen.json` gewijzigd: `node scripts/vis-test.mjs <code> --stil`.
- Lees elke zin die je schreef hardop: zou een docent het zo zeggen?

## Verslag

Hoogstens 150 woorden: per les één regel (wat je veranderde onder A en B), en wat je zag maar niet kon oplossen.
