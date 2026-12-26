# Werkblad I3.2: Eindopdracht: een AI-toepassing bouwen en beoordelen

Namen: ............................................  Klas: ..............

**Dit leer je.** Je bouwt zelf een programma dat van voorbeelden leert, en onderzoekt hoe goed het is.

Inleverdata (de docent vult in): mijlpaal 2 op ............ , mijlpaal 3 op ............ , alles ingeleverd op ............ , gesprek op ............ .

## De opdracht

Je bouwt een toepassing met een model dat je zelf traint. Daarna beoordeel je hem. Je levert in:

1. het programma (met je data),
2. het beoordelingsverslag (sjabloon hieronder),
3. je logboek.

Je eigen voorbeelden zijn je trainingsdata. De voorbeelden van een ander tweetal zijn je testdata, net als in het vorige practicum.

Je werkt in een tweetal. Het logboek is voor ieder apart. Het gesprek met de docent voer je als tweetal, en ieder krijgt een eigen cijfer voor de uitleg. Hoe zwaar de opdracht meetelt voor je schoolexamen, staat in het PTA (programma van toetsing) van je school.

## Waarvoor krijg je punten?

Verwacht wordt niveau 2. Dat is een 7.

| Onderdeel | Punten | Dit laat je zien op niveau 2 |
| --- | --- | --- |
| Probleem en keuze | 10 | de drie vragen beantwoord, je keuze uitgelegd |
| Data | 15 | genoeg eigen voorbeelden, waar ze vandaan komen, wat er ontbreekt |
| Werking | 20 | antwoord met zekerheid, "weet ik niet zeker" bij twijfel, leesbare code met een zin boven elke functie |
| Testen | 15 | score op eigen data en op die van een ander tweetal, en wat het verschil zegt |
| Fouten | 10 | minstens één fout verklaard |
| Vooroordelen en grenzen | 15 | wie het model kan benadelen, waarvoor je het niet gebruikt, wie nakijkt |
| Logboek (alleen) | 5 | bijgehouden, met alle hulp erin |
| Je code uitleggen (alleen) | 10 | wat een regel doet en waarom hij er staat |

Voor vwo gelden ook de extra eisen in de kolom "vwo".

## Stap 1: kies een route

**Route A: tekeningen.** Je gebruikt je eigen `leer.py` en `voorbeelden.txt` uit het vorige practicum. Kies twee letters of tekens en maak eigen tekeningen. Schrijf een programma dat een tekening vraagt en zegt welke letter het is, hoe zeker het model is, of "weet ik niet zeker". Een voorbeeld is `herken_tekening.py`.

**Route B: berichten.** Je gebruikt `model.py` en `tekst.py`; de docent geeft je die bestanden, met de voorbeeldprogramma's. Kies twee onderwerpen, bijvoorbeeld sport en school, of eten en muziek. Schrijf elk bericht als `onderwerp|bericht`, bijvoorbeeld `sport|we trainen om vijf uur`, en train het model. `tekst.py` zoekt de 40 woorden die het vaakst voorkomen. Voor elk van die woorden krijgt een bericht een 1 als het woord erin staat, en anders een 0. Dat zijn de invoeren van het model. Schrijf een programma dat een bericht vraagt en zegt bij welk onderwerp het hoort. Een voorbeeld is `herken_bericht.py`.

**Eigen idee.** Dat mag, als je data uit getallen of tekst bestaan, je hetzelfde model gebruikt en je idee door de drie vragen komt. Laat het eerst aan de docent zien.

## Stap 2: maak je plan (in de les)

Dit deel is het planblad. Het is mijlpaal 1.

**Probleem in één zin:** ........................................................................

**De drie vragen** (uit de les "Wanneer gebruik je AI?"):

| vraag | antwoord |
| --- | --- |
| 1 Kun je de regel opschrijven? | |
| 2 Zijn er veel goede voorbeelden? Van wie komen ze? | |
| 3 Wat kost een verkeerde uitkomst, en wie wordt erdoor geraakt? | |
| Conclusie: regels, model of mens (met hulp van een model)? | |

**Je plan in vier regels:**

1. Probleem en keuze: ........................................................................
2. Data: wij maken ...... voorbeelden per soort (letter of onderwerp); ...... voorbeelden per soort van een ander tweetal gebruiken we voor de test. Vraag er minstens 4 per soort, over dezelfde letters of onderwerpen.
3. Test: we noteren de score op onze trainingsdata én op de testdata van een ander tweetal, en verklaren minstens één fout.
4. Grens: als het model niet zeker is, dan ........................................................................

**Planning.** Havo werkt thuis ongeveer 3 uur, vwo ongeveer 4 uur. Vul in wie wat doet en wanneer.

| stap | wie | wanneer | tijd |
| --- | --- | --- | --- |
| Data maken | | | havo 45, vwo 60 minuten |
| Model en toepassing bouwen | | | 45 minuten |
| Testen op andermans data | | | havo 30, vwo 45 minuten |
| Verslag schrijven | | | havo 60, vwo 75 minuten |

## De mijlpalen

| Mijlpaal | Wat de docent ziet | Paraaf en datum |
| --- | --- | --- |
| 1 Plan goedgekeurd | planblad met de drie vragen, vier regels en planning | |
| 2 Het model werkt | eigen data, model getraind, de toepassing geeft antwoord én zekerheid, "weet ik niet zeker" werkt | |
| 3 Getest | score op eigen en andermans data, minstens één fout verklaard | |
| 4 Ingeleverd en besproken | verslag, programma, data en logboek ingeleverd, gesprek geweest | |

## Eisen aan je programma

| | havo | vwo |
| --- | --- | --- |
| Data | minstens 8 voorbeelden per soort (letter of onderwerp), eigen werk | minstens 12 voorbeelden per soort (letter of onderwerp), eigen werk |
| Toepassing | vraagt een invoer, geeft een antwoord met zekerheid, zegt "weet ik niet zeker" | hetzelfde, en je onderzoekt wat er gebeurt bij een andere drempel (het getal waarbij het programma "weet ik niet zeker" zegt) |
| Test | score op eigen en andermans data, minstens één fout verklaard | hetzelfde, plus een verwarringstabel (telt per letter of onderwerp hoe vaak het model goed en fout zat) en één verbetering met een meting |
| Vooroordeel | één groep of soort invoer die het model kan benadelen, met bewijs of een onderbouwde verwachting | analyse met cijfers: score per groep, en een voorstel voor toezicht door een mens |

## Stap 3: maak je data en je programma

**a.** Zet `model.py`, `tekst.py`, `leer.py` en het voorbeeldprogramma van je route in één map. Neem alleen wat bij je route hoort.

**b.** Zet je eigen voorbeelden in het databestand. Haal de voorbeelden die er al in stonden weg.

| route | jouw data | data van het andere tweetal |
| --- | --- | --- |
| A | `voorbeelden.txt` | `test.txt` |
| B | `berichten_voorbeeld.txt` | `berichten_test.txt` |

**c.** Draai het voorbeeldprogramma (`herken_tekening.py` of `herken_bericht.py`). Typ een invoer en kijk wat het zegt.

**d.** Verander de zinnen die het programma op het scherm zet, zodat ze bij jouw toepassing passen.

> **Drempel.** `DREMPEL_ONZEKER = 0.3` betekent: tussen 0,3 en 0,7 zegt het programma "weet ik niet zeker".

## Stap 4: test en zoek een fout

**a.** Lees de score op je trainingsdata en op de testdata. Route A: draai `leer.py`. Route B: draai `herken_bericht.py`.

**b.** Kies één fout. Bekijk de gewichten en schrijf op welk vakje of woord de fout veroorzaakt. Route A: `leer.py` laat de gewichten zien. Route B: zet onder de regel met `model.train` deze regels.

```python
    for woord, gewicht in zip(woordenlijst, gewichten):
        print(woord, round(gewicht, 2))
```

## Stap 5: schrijf je verslag

Schrijf per kop een korte tekst. Havo schrijft ongeveer een A4, vwo anderhalf. Zet er cijfers en tabellen in waar dat kan. Het verslag heet ook het beoordelingsverslag.

**1. Probleem en keuze.** Welk probleem lost je toepassing op? Beantwoord de drie vragen. Waarom een model en geen regels?

**2. De data.** Hoeveel voorbeelden per soort (letter of onderwerp)? Wie maakte ze? Wat zit er niet in (wie of wat ontbreekt)?

**3. De toepassing.** Wat doet het programma, stap voor stap? Wat doet het bij "weet ik niet zeker", en bij welke drempel?

**4. De test.** De score op je trainingsdata en op de testdata (andermans data), in een tabel. Wat zegt het verschil? Kent je model vooral zijn eigen voorbeelden (overfitten)? (vwo: verwarringstabel)

**5. Fouten.** Welke fout maakt het model? Welk gewicht of welk kenmerk verklaart dat? Wat heb je geprobeerd, en wat gebeurde er? (vwo: de meting)

**6. Vooroordelen en grenzen.** Wie of wat benadeelt het model? Hoe weet je dat? Waarvoor zou je het model niet gebruiken? Wie moet er kunnen nakijken en herstellen?

**7. Terugblik.** Wat ging goed? Wat doe je de volgende keer anders? Welke hulp had je (ook van een chatbot), en waarvoor?

## Stap 6: zeker en toch fout (extra)

**a.** Zoek een invoer waarbij je model heel zeker is, maar fout zit. Schrijf de invoer en de zekerheid op.

**b.** Leg met de gewichten uit hoe dat kan.

**c.** Kan "weet ik niet zeker" zulke fouten altijd voorkomen? Leg uit.

## Hulp van een chatbot

Je mag een chatbot gebruiken om iets uitgelegd te krijgen of een foutmelding te begrijpen. Daarbij gelden vier regels.

1. Alles wat je inlevert, kun je uitleggen. In het gesprek wijst de docent regels in je programma aan.
2. Schrijf in je logboek en in kop 7 welke hulp je kreeg en waarvoor.
3. Je data maak je zelf. Berichten of tekeningen van een chatbot tellen niet als eigen data.
4. Je verslag schrijf je zelf. Een chatbot mag zinnen nakijken, niet het verslag schrijven.

## Controleer je werk voor je inlevert

Zet een vinkje als het klopt.

- [ ] De score op de testdata (andermans data) staat in het verslag, naast die op je trainingsdata.
- [ ] Minstens één fout is verklaard met een gewicht of een kenmerk.
- [ ] De herkomst van de data staat erbij, en wat ontbreekt.
- [ ] Het programma zegt "weet ik niet zeker" als het model twijfelt.
- [ ] Er staat een grens in het verslag: waarvoor niet gebruiken, en wie moet kunnen nakijken.
- [ ] Je kunt elke regel code uitleggen, ook als een chatbot hielp.
- [ ] Het logboek is bijgehouden en de hulp staat erin.

## Logboek

Ieder houdt een eigen logboek bij.

| datum | wat deed ik | wat deed mijn partner | welke hulp (ook chatbot) |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Stap 2, hint 1.** Stel bij elk idee de eerste vraag: kun je de regel zelf opschrijven?
- **Stap 2, hint 2.** Schrijf eerst de twee letters of onderwerpen op. Vraag dan welk tweetal er voorbeelden bij wil maken.
- **Stap 3, hint 1.** Foutmelding? Lees de laatste regel. Staat daar een bestandsnaam, kijk dan of dat bestand in de map staat.
- **Stap 3, hint 2.** Kijk in het databestand of elk voorbeeld dezelfde vorm heeft als de voorbeelden die erin stonden.
- **Stap 4, hint 1.** Geen fout? Maak zelf een lastige invoer, zoals een letter in een hoek of een bericht over allebei.
- **Stap 4, hint 2.** Kijk alleen naar de vakjes die zwart zijn, of de woorden die in het bericht staan. Welke gewichten zijn groot?
- **Stap 5, hint 1.** Begin bij kop 4: zet de twee scores in een tabel. Schrijf er één zin onder.
- **Stap 6, hint 1.** Bouw een invoer uit vakjes of woorden met een groot gewicht voor de verkeerde kant.
