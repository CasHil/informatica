# Lesplan C4.6: Compressie, kleiner zonder verlies en met

| | |
| --- | --- |
| **Code** | C4.6 |
| **Domein** | C Informatie, subdomein C4 Standaardrepresentaties |
| **Eindtermen** | C4 (standaardrepresentaties van getallen en media gebruiken en aan elkaar relateren), B2 (boomstructuur lezen, vwo: een boom bouwen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C4.5 Geluid: meten wat je hoort |
| **Volgende les** | C5.1 Tabellen en verbanden (andere lessenreeks) |
| **Voorkennis** | bit, byte en `2 ** n` (C4.1), een zwart-wit plaatje als rijen pixels van één bit (C4.4), samples per seconde en bits per sample (C4.5), een boom met wortel, kant en blad (B2.3) |

Slide 16 beantwoordt de slotvraag van C4.5: hoe past een liedje van ruim 40 MB als 4 of 5 MB op een telefoon? De les behandelt niet hoe JPEG, mp3 of zip echt werken, en noemt de naam Huffman alleen voor vwo.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een rij van 24 pixels en een rij stukken (run-length) in elkaar **omzetten** (toepassen). Je laat het zien door een rij als stukken te schrijven, 0 6 12 6 terug te zetten naar pixels, en te zeggen bij welk plaatje het niets oplevert.
2. een bitreeks met een codeboom (links 0, rechts 1) **lezen** en uitrekenen hoeveel bits een bericht kost (toepassen; vwo bouwt ook zelf een boom). Je laat het zien door 110010 te lezen en de bits van een weerbericht te tellen.
3. het verschil tussen compressie zonder en met verlies **uitleggen** (begrijpen). Je laat het zien door te zeggen wanneer verlies mag, en bij welk bestand niet.

De doelen komen pas op slide 6: de klas ontdekt eerst zelf dat je stukken kunt tellen in plaats van pixels.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: bits van 24 bij 12 | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Dicteerspel, daarna de stukken van het huis | Dicteert en tekent in tweetallen |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: run-length | 7 en 8 | Begin met wit; wanneer het niet helpt | Schrijft een letter op |
| 0:15 | Begeleide inoefening | 9 | Doet rij a voor, laat dan los | Werkblad opdracht 1 |
| 0:19 | Ontdekken: codes | 10 en 11 | Weerbericht in minder dan 48 bits | Bedenkt codes in tweetallen |
| 0:23 | Voordoen: de boom | 12 | Leest 1001101110, één klik per bit | Zegt mee vanaf bit 4 |
| 0:26 | Controle | 13 en 14 | Twee wisbordvragen over de boom | Schrijft een letter op |
| 0:29 | Uitleg: met verlies | 15 en 16 | Rondt grijs af, cd tegen mp3 | Voorspelt, rekent na |
| 0:34 | Controle | 17 | Welk bestand mag niet met verlies? | Schrijft een letter op |
| 0:35 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 15 en 16: 5 minuten, met voorspellingen van de klas erin.

> **Loopt de les uit?** Sla slide 16 over (noem het getal in één zin) en doe slide 15 alleen met de knoppen **niet** en **32**. Kort het zelfstandig werken in tot 7 minuten. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Hoeveel bits heeft een zwart-witplaatje van 24 bij 12 pixels? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (288). Zeg: "Onthoud 288. Zo meteen proberen we eronder te komen."
- A (36): opgeteld. Laat zien: 12 rijen van 24.
- C (144): 12 keer 12, of gehalveerd. Vraag: "Hoe lang is een rij?"
- D (24): één rij geteld.

Daarna twee vragen, mondeling:

- "Hoe heet een knoop van een boom zonder kinderen?" Een blad. Dat heb je nodig op slide 12.
- "En als elke pixel 8 bits kreeg, zoals bij grijs?" 2304. Dat heb je nodig op slide 15.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Tel stukken in plaats van pixels: run-length | Bits per getal |
| 1 | 7 tot 9 | Begin met wit, de kleur wisselt per getal; het helpt alleen bij lange stukken | Kleuren |
| 2 | 10 tot 12 | Korte codes voor wat vaak voorkomt; geen code is het begin van een andere | Een boom bouwen (vwo, werkblad) |
| 3 | 15 en 16 | Afronden gooit informatie weg en maakt het kleiner: met verlies | Hoe JPEG of mp3 werkt |

**Slides 3 tot 5, 7 minuten.** Zeg tot slide 5 niets over run-length.

1. Slide 3, 3 minuten in tweetallen: de een dicteert het huis (24 bij 12), de ander tekent het na op kladpapier met hokjes. Elk getal dat je zegt, kost een euro.
2. Loop rond en turf de getallen. Helpende vragen: "Wat zeg je bij een lege rij?" en "Hoe weet je partner dat het eerste getal wit is?"
3. Slide 4: laat eerst voorspellen hoeveel getallen het hele plaatje nodig heeft. Klik dan: 39 getallen. Een getal tot en met 24 past in 5 bits, dus 39 keer 5 is 195 bits tegen 288.
4. Slide 5: de naam. "Een run is een stuk gelijke pixels. Je bewaart de lengtes."

**Slide 8, 2 minuten.** Laat voorspellen welk plaatje groter wordt. Het dambord wordt 1470 bits tegen 288: run-length helpt alleen bij lange stukken.

**Slides 10 en 11, 4 minuten.** Tweetallen, anderhalve minuut: "Bedenk codes van nullen en enen waarmee dit bericht in minder dan 48 bits past." Laat een tweetal voorlezen, bijvoorbeeld zon 0, wolk 1, regen 01. Slide 11: "Wat betekent 0 1 nu? Zon, wolk, of regen?" Daarom mag geen code het begin van een andere zijn.

**Slide 15, 3 minuten.** Bedien de knoppen in het venster dat de klas ziet. Laat bij elke knop voorspellen of het plaatje kleiner wordt en of je het verschil ziet. Zeg: "De afgeronde waarden zijn weg. Je krijgt het origineel nooit meer terug." Sluit af met moment 6 op het wisbordje: "Krijg je het origineel precies terug uit een jpg of mp3, ja of nee?" (Nee: bij compressie met verlies is wat weg is echt weg.)

**Slide 16, 2 minuten.** Haal het cd-getal uit C4.5 terug. Een mp3 is ongeveer elf keer kleiner, en je merkt het verschil nauwelijks.

## Voordoen (hardop denken)

**Slide 9, 2 minuten: rij a.** Rij a is `........####............`.

1. "Ik begin bij wit. Ik tel de punten: acht."
2. "Dan wordt het zwart. Vier hekjes."
3. "Dan weer wit: twaalf punten."
4. "8 plus 4 plus 12 is 24. Dat klopt met de lengte van de rij. Mijn antwoord is 8 4 12."

**Slide 12, 3 minuten.** De boom: zon 0, wolk 10, regen 110, storm 111. Je leest 1001101110, één klik per bit. Stel bij elke bit dezelfde drie vragen: "Welk bit? Welke kant op? Ben ik bij een blad?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Een 1: rechts. Nog geen blad." |
| 2 | "Een 0: links. Wolk. Opschrijven, terug naar de wortel." |
| 3 | "Een 0: meteen een blad. Zon." |
| 4 tot 6 | "1, rechts. 1, rechts. 0, links: regen." |
| 7 tot 9 | "1, 1, 1: storm. Opschrijven, terug naar de wortel." |
| 10 | "Een 0: zon. Het bericht is: wolk, zon, regen, storm, zon." |

Vanaf klik 4 zegt de klas de drie vragen mee. Zeg erbij: "Zon komt het vaakst voor en kost maar 1 bit. Storm komt het minst voor en kost er 3."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Rij 3 5 16: hoeveel zwarte pixels? | C (5) | 1 | Op het bord: 0 4 20, welke kleur heeft het eerste stuk? |
| 2 | 8 | Welk plaatje krijgt na run-length meer bits? | B (dambord) | 1 | Eén rij van het dambord als stukken op het bord |
| 3 | 9 | Rij c als stukken | 6 10 6 2 | 1 | Op het bord: `..####..####..####......` |
| 4 | 13 | Lees 110010 met de boom | A (regen, zon, wolk) | 2 | Slide 12 opnieuw met 110010 |
| 5 | 14 | 14 zon, 6 wolk, 3 regen, 1 storm: hoeveel bits? | B (38) | 2 | Reken samen wolk uit (6 × 2), de rest zelf |
| 6 | 15 | Krijg je het origineel precies terug uit een jpg of mp3, ja of nee? | Nee | 3 | Zet run-length (zonder verlies) naast afronden op slide 15 (met verlies) |
| 7 | 17 | Welk bestand mag niet met verlies? | D (je werkstuk als tekst) | 3 | Nog drie voorbeelden: code, foto, rekenblad |

Wat een fout antwoord betekent:

- Moment 1, A (3): het eerste getal als zwart gelezen. B (8): de twee kleine getallen opgeteld. D (16): het grootste getal gekozen.
- Moment 2, A of C: niet gezien dat het om de lengte van de stukken gaat.
- Moment 3, 6 10 6: het laatste stuk vergeten; controleer of het optelt tot 24.
- Moment 4, B: van rechts naar links gelezen. C: te vroeg gestopt of regen en storm verward. D: niet gezien dat 0 al een blad is.
- Moment 5, A (24): elk uur één bit. C (36): storm één bit gegeven. D (48): nog de vaste code.
- Moment 6, ja: de leerling denkt dat je verlies kunt terugdraaien. Vraag: "Hoe weet de computer welke grijswaarde 112 eerst was?"
- Moment 7, A, B of C: denkt dat alles wat groot is verlies mag hebben. Vraag: "Merk je één letter die anders is?"

**Slide 9, 4 minuten: werkblad opdracht 1.** Rij a doe je voor, rij b doe je samen ("Met welke kleur begint de rij?"), rij c doet iedereen alleen op het wisbordje (moment 3).

## Zelfstandig werken

**Slide 18, 10 minuten.** Begin pas als moment 3, 5 en 7 goed gingen. Anders doe je eerst 1d klassikaal.

De slide zegt het al: havo maakt 2a tot en met 2c, 3a tot en met 3c en 4a, vwo 3a tot en met 3c en 5a tot en met 5d. Wie opdracht 1 lastig vond, begint met 1d. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 6. Wat niet af is, is huiswerk.

Doe voor vwo bij de start één minuut voor aan het bord hoe je een boom bouwt: aantallen 5, 2, 1 en 1. Voeg 1 en 1 samen tot 2, dan 2 en 2 tot 4, dan 4 en 5 tot 9. Links 0, rechts 1: 0, 10, 110, 111.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Rijen als stukken | samen; 1d voor wie het lastig vond | samen; 1d voor wie het lastig vond |
| 2 | Plaatje van 12 bij 6, dambord | a tot en met c in de les, d en e huiswerk | overslaan |
| 3 | Codes lezen en bits tellen | a tot en met c in de les | a tot en met c in de les, d en e huiswerk |
| 4 | Met of zonder verlies, cd en mp3 | a in de les, b tot en met e huiswerk | huiswerk |
| 5 | Een codeboom bouwen | overslaan | a tot en met d in de les, e huiswerk |
| 6 | Run-length in Python | extra | extra |
| 7 | Kan alles kleiner? | overslaan | huiswerk |

Wie bij moment 3, 5 of 7 fout zat, begint met jou aan 1d. Loop daarna eerst langs wie twijfelde. Vraag "Wat is je volgende stap?" (opdracht 1 en 2) of "Hoe controleer je dat?" (opdracht 3 en 4).

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Schrijf 0 6 12 6 als rij van 24 pixels. (doel 1, `######............######`)
2. Lees 1011100 met de boom van zon, wolk, regen en storm. (doel 2, wolk, storm, zon, zon)
3. Wanneer mag compressie verlies hebben? (doel 3, bij foto, geluid en film als je het niet merkt; nooit bij tekst, programma's of getallen)
4. Wat snap je nog niet?

Na de les: per vraag goed … %. Let bij vraag 1 op 6 12 6 (begin met wit vergeten) en bij vraag 2 op losse bits. Heeft minder dan 80% vraag 2 goed, geef dan een extra boomoefening als huiswerk en lees de volgende les samen één bericht.

**Slide 20, 1 minuut.** Vooruitblik: veel gegevens bewaar je in tabellen. Hoe zoek je daar snel precies uit wat je nodig hebt? Dat is C5.1.

## Differentiatie havo/vwo

- **Havo:** run-length lezen en schrijven (opdracht 1 en 2), de boom lezen en bits tellen (opdracht 3), kiezen tussen met en zonder verlies (opdracht 4). De boom is gegeven.
- **Vwo:** opdracht 2 vervalt. In opdracht 5 bouwt vwo zelf een boom: steeds de twee zeldzaamste samenvoegen (het idee van Huffman). Opdracht 7 laat zien dat geen compressie alles kleiner kan maken.
- **Sneller klaar:** opdracht 6, run-length in Python.
- **Meer steun nodig:** opdracht 1d, en slide 7 nog eens met 0 4 20 en 4 6 4 2 8 op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Run-length | run-length | Een rij opschrijven als de lengtes van stukken gelijke pixels | 8 4 12 | Elke pixel apart opschrijven |
| Compressie zonder verlies | zonder verlies | Kleiner maken, en het origineel precies terugkrijgen | Run-length, de codeboom, zip | Een jpg |
| Compressie met verlies | met verlies | Kleiner maken door informatie weg te laten die je nauwelijks mist | Een mp3 | Een zip van een werkstuk |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Compressie maakt altijd kleiner | Moment 2, A of C | Laat het dambord voorspellen | Slide 8: 1470 bits tegen 288 | hypothese |
| Het eerste getal is zwart | Moment 1, A | Noem steeds "begin met wit" | Rij b, waar het eerste getal 0 is | hypothese |
| Een kortere code is altijd beter | Geeft zon 0, wolk 1, regen 01 | Laat de klas zelf codes bedenken (slide 10) | Slide 11: 0 1 kan twee dingen zijn | hypothese |
| Een jpg of mp3 kun je terugzetten | Moment 6, ja | Zeg bij elke compressie of het met of zonder verlies is | Slide 15: het afgeronde is weg | hypothese |
| Met verlies is slecht | "Dat is toch kwijt" | Vraag eerst of je het verschil merkt | Slide 16: je merkt het niet, en het is elf keer kleiner | hypothese |
| Zippen maakt elk bestand kleiner | Vraagt waarom een jpg niet kleiner wordt | Noem het dambord als tegenvoorbeeld | Opdracht 7: niet alles kan kleiner | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, kladpapier met een rooster van 24 bij 12 hokjes voor slide 3, briefjes voor het exit-ticket.
- Slide 15 is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- Computers met Python voor opdracht 6 (mag thuis).
- Het cd-getal: 44 100 samples per seconde × 16 bits × 2 kanalen = 1 411 200 bits per seconde (Red Book, uit C4.5). 128 kbit per seconde is een veelgebruikte bitrate voor mp3, geen vaste regel. Streamingdiensten gebruiken meestal AAC of Ogg Vorbis, bijvoorbeeld 96, 160 of 320 kbit/s bij Spotify en 256 kbit/s AAC bij Apple Music (bron: Spotify Support, Audiokwaliteit; Apple Support, Lossless-audio in Apple Music, https://support.spotify.com/nl/article/audio-quality/, geraadpleegd 2026-12-08).
