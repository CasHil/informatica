# Brief: lezen als een leerling (voorkennis en houvast)

Casper (17 december 2026): er staat op de site nog tekst die onduidelijk of stroef is voor leerlingen. Loop alles na op wat verwarrend is of wat een leerling nog niet kan weten, en zorg dat de leerling houvast krijgt en weet wat er gebeurt. Het doel van de cursus: informatica zo toegankelijk mogelijk maken.

De vorige rondes (`helderheid.md`, `natuurlijk-nederlands.md`) maakten de teksten korter en natuurlijker. Deze ronde kijkt vanuit één vraag: **kan een havo 4-leerling die alleen de eerdere lessen heeft gehad, dit lezen en doen zonder vast te lopen?**

## Wat de leerling al weet

`python3 scripts/voorkennis.py <code>` geeft per les:

- de woorden die de les zelf uitlegt (de tabel `Begrippen` in het lesplan),
- de vaktermen uit eerdere lessen die de les gebruikt,
- de vaktermen die de les gebruikt **voordat** de les komt die ze uitlegt. Die lijst is je startpunt, niet het hele werk: het script kent alleen de woorden uit de tabellen `Begrippen`.

De volgorde is die van `curriculum.md` ("Voorgestelde volgorde"): S, D, C, B, E, F, P; een keuzethema komt na de hele kern. Een keuzethema kent de andere keuzethema's niet.

## Wat je leest

Alles wat een leerling ziet: `werkblad.md`, de zichtbare tekst van `slides.md` (koppen, lijstpunten, `<Keuze>`-vragen en -opties), Nederlandse tekst in `components/*.vue` en `verkennen.json` (intro, begrippen, onderschriften, opdrachten, antwoorden, kern). `lesplan.md`, de notities en `antwoorden.md` lees je om te snappen wat de les wil, en je past ze alleen aan waar ze een tekst citeren die jij veranderde.

## Waar je op let

1. **Een woord dat de leerling nog niet kent.** Vaktermen, Engelse woorden, afkortingen (CPU, URL, SQL), wiskunde die havo 4 niet heeft gehad (log₂, sigma-notatie, modulo), symbolen (`%`, `//`, `!=`), namen van lessen of codes ("zoals in B1.2") zonder te zeggen wat daar gebeurde. Oplossing, in deze volgorde: vervang het door een woord dat de leerling al kent; of leg het uit bij het eerste gebruik in hoogstens één gewone zin ("een *index*: het nummer van een plek in de lijst, beginnend bij 0"); of, als het een kernbegrip van deze les is, zet het in de tabel `Begrippen` van het lesplan en in `begrippen` van `verkennen.json`.
2. **Een sprong.** De opdracht vraagt een stap die nergens is voorgedaan: een tabel invullen zonder voorbeeldrij, "spoor na" zonder te zeggen hoe, een formule zonder uitleg, een vraag die iets uit een andere les nodig heeft. Oplossing: een ingevulde eerste rij, een kort kader `> **Zo werkt het.** …` (hoogstens twee per werkblad), of een tussenvraag.
3. **Onduidelijk wat je moet doen.** Waar schrijf je het op, hoeveel, in welke vorm, alleen of samen? Verwijzingen als "hierboven", "de vorige", "dit programma" die niet eenduidig zijn. Een vraag met twee mogelijke lezingen.
4. **Stroeve of vreemde tekst.** Lees elke zin hardop: zou een docent dit zo zeggen tegen een klas van vijftien? Vertaald Engels, naamwoordstijl, beeldspraak die niet werkt, zinnen van meer dan twintig woorden, abstracte woorden waar een voorbeeld kan. Zie de checklist in `natuurlijk-nederlands.md`.
5. **Wisselende woorden.** Hetzelfde ding heet op het werkblad anders dan op de slides of in de visualisatie.
6. **Waarom.** Weet de leerling waarom hij dit doet? Een opdracht of slide die zonder aanleiding begint, krijgt een korte aanleiding (één zin), alleen als die echt ontbreekt.

Laat staan wat al goed is. Maak het niet langer dan nodig: een uitleg van één zin, geen alinea. De limieten blijven: kop hoogstens tien woorden, tekst onder een kop hoogstens dertig woorden, lijsten hoogstens vier punten, hoogstens twee zinnen uitleg vóór een vraag.

## Wat je niet doet

- Geen andere leerdoelen, ontdekking, voorbeelden, getallen, code of volgorde van slides, tenzij iets fout is.
- Geen `clicks:`, `v-click`, `:goed`, Vue-logica of CSS aanpassen. Alleen tekst.
- Geen nieuwe opdrachten. Opdrachtnummers en letters blijven gelijk, zodat `antwoorden.md` en het lesplan blijven kloppen.
- Geen git-commando's. Geen berichten aan wie dan ook.

## Logboek

Schrijf elke aanpassing als één regel JSON in `helderheid/voorkennis-<groep>.jsonl`, waarbij `<groep>` de code van de eerste les van je groep is (voeg toe, overschrijf niet):

```json
{"les": "D1.3", "bestand": "werkblad.md", "soort": "woord", "was": "het datatype van x", "wordt": "het type van x", "waarom": "datatype komt pas in B2.2; de les zelf zegt type"}
```

`soort` is een van: `woord`, `sprong`, `opdracht`, `zin`, `wisselend`, `waarom`. Houd `was` en `wordt` kort (het stuk dat veranderde).

## Klaar als

- `python3 scripts/check_lessen.py` slaagt.
- `python3 scripts/voorkennis.py <code>` meldt geen woord meer dat de leerling niet kan kennen, of je hebt het in de les uitgelegd (het script ziet dat niet; noteer het dan in het logboek met soort `woord`).
- Heb je slides of componenten aangepast, dan draai je `node scripts/kiek.mjs <code>` en kijk je de schermafbeeldingen van die slides na; bij een aangepaste `verkennen.json` draai je `node scripts/vis-test.mjs <code>`.
- Je rapport noemt per les het aantal aanpassingen en de twee duidelijkste als "oud -> nieuw".
