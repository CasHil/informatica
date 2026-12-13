# Lesplan C4.5: Geluid, meten wat je hoort

| | |
| --- | --- |
| **Code** | C4.5 |
| **Domein** | C Informatie, subdomein C4 Standaardrepresentaties |
| **Eindtermen** | C4 (standaardrepresentaties van getallen en media gebruiken en aan elkaar relateren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C4.4 Beeld: pixels en kleur |
| **Volgende les** | C4.6 Compressie: kleiner zonder verlies, en met |
| **Voorkennis** | bit, byte en `2 ** n` niveaus in n bits (C4.1), de grootte van een plaatje als pixels keer bytes per pixel en kleurdiepte (C4.4), `round` en `range` met stap (D1) |

Deze les volgt C4.4: de samplefrequentie is voor geluid wat de resolutie is voor een plaatje, de bitdiepte wat de kleurdiepte is. Alle groottes zijn zonder compressie; C4.6 gebruikt de cd-getallen van deze les.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de samplefrequentie en de bitdiepte **uitleggen** (begrijpen). Je laat het zien door te zeggen wat elk met het geluid doet, en wat er verandert als de bitdiepte omhoog gaat.
2. de grootte van een geluidsbestand zonder compressie **uitrekenen** uit samples per seconde, bytes per sample, kanalen en seconden (toepassen). Je laat het zien voor 10 seconden telefoongeluid.
3. met de regel "meet meer dan twee keer de hoogste toon" **bepalen** of een samplefrequentie genoeg is (toepassen). Je laat het zien bij een toon van 1 000 Hz, en door te zeggen wat er bij te weinig samples misgaat.

De doelen komen pas op slide 7: de klas ontdekt eerst zelf dat je vaak genoeg moet meten.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de grootte van een plaatje | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 6 | Laat drie lijsten tekenen, klikt A, B en C | Tekent in tweetallen, voorspelt |
| 0:13 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:14 | Controle | 8 | Wisbordvraag: samples in 3 seconden | Schrijft een letter op |
| 0:15 | Uitleg: bitdiepte | 9 en 10 | Toont de trap met 1 tot 4 bits | Voorspelt, schrijft een letter op |
| 0:19 | Voordoen: grootte | 11 en 12 | Rekent een minuut cd-geluid uit | Zegt de vragen mee |
| 0:24 | Uitleg: te weinig samples | 13 en 14 | Toont een toon die er niet was | Telt golven, schrijft een letter op |
| 0:28 | Begeleide inoefening | 15 | Doet 2a voor, laat dan los | Werkblad opdracht 2 |
| 0:32 | Notenschrift en opname | 16 | Zet noten naast een golf | Voorspelt wat elk bewaart |
| 0:34 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:44 | Afsluiting | 18 en 19 | Exit-ticket, open vraag | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 4 minuten, en de klas zegt de vragen mee. Het tempo is hoog tussen slide 9 en 14.

> **Loopt de les uit?** Sla slide 16 over (opdracht 7 wordt huiswerk). Sla eventueel slide 13 en 14 over: zeg de regel dan in één zin op het bord, en opdracht 5 wordt huiswerk. Kort het zelfstandig werken in tot 2d, 3a en 4a. Sla moment 1, 2, 3 en 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Hoeveel bytes is een plaatje van 20 bij 10 pixels met 3 bytes per pixel? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (600).
- A (60): door 10 gedeeld of een stap vergeten.
- B (200): de bytes per pixel vergeten.
- D (30): 20 en 10 opgeteld.

Ging vraag 4 van het exit-ticket van C4.4 slecht, reken die som dan op het bord uit terwijl de klas schrijft.

Daarna twee vragen, mondeling:

- "Welke getallen geeft `range(0, 10, 4)`?" 0, 4 en 8. Dat heb je nodig bij opdracht 6b.
- "Vorige les zetten we een plaatje in getallen. Wat zou je meten om geluid in getallen te zetten?" Laat het open.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Geluid is een rij metingen (samples); hoe vaker je meet, hoe beter | Bitdiepte, grootte |
| 1 | 9 en 10 | Bitdiepte: n bits geven 2 tot de macht n niveaus | Volume, ruis |
| 2 | 11 en 12 | Grootte = samples per seconde × bytes per sample × kanalen × seconden | Compressie, wav en mp3 |
| 3 | 13 en 14 | Te weinig samples geven een toon die er niet was | Het woord aliasing, het bewijs |
| 4 | 16 | Notenschrift beschrijft (zoals een vector), een opname meet (zoals een bitmap) | Noten lezen, MIDI |

Op slide 9 zeg je dat de bitdiepte dezelfde regel volgt als de kleurdiepte uit C4.4. Op slide 6 zeg je dat de samplefrequentie voor geluid is wat de resolutie voor een plaatje is. Hertz kennen de meeste leerlingen van natuurkunde als trillingen per seconde; zeg het anders op slide 6.

**Slides 3 tot 6, 10 minuten.** Zeg tot slide 5 niets over samples of hertz.

1. Slide 3: werkblad opdracht 1 in tweetallen. De een tekent lijst A en B, de ander lijst C. Luister naar "A is een zigzag" en "wat zit er tussen twee punten?".
2. Slide 4: laat voor elke klik voorspellen hoe de lijn wordt. Klik 0: de echte golf. Klik 1 tot 3: lijst A, B en C.
3. Slide 5 en 6: de namen sample (één meting) en samplefrequentie (samples per seconde, in hertz).

Helpende vragen: "Wat weet je niet tussen twee metingen?" en "Hoeveel metingen heb je minstens per golf nodig?"

**Slide 9, 3 minuten.** Elke klik geeft een bit extra. De klas zegt vóór de klik hoeveel niveaus het worden. Bij klik 2: "Twee bits geven vier niveaus. Elke meting wordt afgerond naar het dichtstbijzijnde niveau. Zo wordt de golf een trap."

**Slide 13, 3 minuten.** Vraag: "Hoeveel golven zie je?" Bij klik 2 (20 samples per seconde) klopt de toonhoogte nog, maar de vorm is ruw. Bij klik 3 (12 per seconde) zie je 4 golven in plaats van 8. Zeg: "Er zijn maar anderhalve metingen per golf. De lijn springt over golven heen en maakt een trage toon die er niet was. Meet je meer dan twee keer per golf, dan kan dat niet."

## Voordoen (hardop denken)

**Slide 11, 4 minuten.** Een minuut cd-geluid: 44 100 samples per seconde, 16 bits, stereo, 60 seconden. De klas voorspelt eerst: 1, 10 of 100 MB? Stel elke keer dezelfde drie vragen: "Hoeveel samples per seconde? Hoeveel bytes per sample? Hoeveel kanalen en seconden?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst het aantal samples in één seconde: 44 100." |
| 2 | "Elke sample is 16 bits, dat is 2 bytes. 44 100 keer 2 is 88 200 bytes per seconde, voor één kanaal." |
| 3 | "Stereo heeft twee kanalen, links en rechts. Nog keer 2: 176 400 bytes per seconde." |
| 4 | "Een minuut is 60 seconden. 176 400 keer 60 is 10 584 000 bytes. Ongeveer 10,6 MB." |

Vraag daarna: "En in mono?" De helft. "Een liedje van vier minuten?" Ruim 42 MB. Laat die vraag open tot het eind van de les.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Samples in 3 seconden bij 100 per seconde? | B (300) | 1 | Slide 6: tel samen 100, 200, 300 |
| 2 | 10 | Wat verandert er van 8 naar 16 bits? | A (fijner afgerond) | 1 | Slide 9, klik 2 en 4: "meer bits, fijnere trap" |
| 3 | 12 | Bytes van 10 seconden telefoongeluid? | D (80 000) | 2 | Slide 11: schrijf de vier getallen op |
| 4 | 14 | Welke samplefrequentie is te weinig voor 1 000 Hz? | C (1 500 Hz) | 3 | Slide 13, klik 3 en 4: tel samples per golf |
| 5 | 15 | 22 050 Hz, 1 byte, stereo, 5 seconden? | 220 500 | 2 | Op het bord: 11 025 Hz, 1 byte, stereo, 2 seconden (44 100); daarna alleen 2d, 3a en 4a |
| 6 | 16 | Kun je een blaffende hond opslaan als notenschrift, ja of nee? | Nee | 1 | Zet notenschrift (noten) en opname (samples van elke golf) naast elkaar |

Wat een fout antwoord betekent:

- Moment 1, A (103): opgeteld. C (33): gedeeld. D (3 000): een nul te veel.
- Moment 2, B: bitdiepte verward met samplefrequentie. C (luider): meer bits is meer volume. D: denkt aan de seconden.
- Moment 3, A (800 000): een nul te veel. B (8 080): opgeteld. C (640 000): met bits gerekend.
- Moment 4, A of D: niet vergeleken met 2 × 1 000. B (8 000): het getal van de telefoon gepakt.
- Moment 5, 110 250: het tweede kanaal vergeten. 44 100: de seconden vergeten. 441 000: 2 bytes gebruikt.
- Moment 6, ja: de leerling denkt dat notenschrift het geluid zelf bewaart. Vraag: "Welke noot op de balk is een blaf?"

**Slide 15, 4 minuten: werkblad opdracht 2.**

- 2a doe je voor: "Vier getallen: 8 000 keer 1 keer 1 keer 60 is 480 000 bytes."
- 2b in tweetallen. Vraag wie vastloopt: "Welke vier getallen vermenigvuldig je?" (882 000 bytes.)
- 2c alleen, daarna moment 5 op het wisbordje: 220 500 bytes.

**Slide 16, 2 minuten.** Vraag: "Wat bewaart het notenschrift, en wat de opname?" Zeg: "Notenschrift is voor geluid wat een vector is voor een plaatje. Een opname is een bitmap." Sluit af met moment 6 op het wisbordje: "Kun je een blaffende hond opslaan als notenschrift, ja of nee?" (Nee: notenschrift bewaart losse noten, een opname meet elke golf.)

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als moment 5 goed ging. Anders doe je 2c eerst klassikaal en maakt iedereen alleen 2d, 3a en 4a.

De slide zegt het al: havo maakt 2d, 3a, 4a, 4b en 5a, vwo 2e, 3a tot en met 3c, 4b en 4d. De eerste twee minuten werkt iedereen alleen. Wie klaar is, gaat verder met opdracht 5. Wat niet af is, en opdracht 6 (computer nodig), is huiswerk.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Een golf tekenen uit metingen | samen (slide 3) | samen (slide 3) |
| 2 | Samples en bytes uitrekenen | a tot en met c samen, d in de les | a tot en met c samen, e in de les |
| 3 | Bitdiepte | a in de les, d huiswerk | a tot en met c in de les |
| 4 | Hoe groot is geluid? | a en b in de les, e huiswerk | b en d in de les, c en e huiswerk |
| 5 | Hoe vaak moet je meten? | a in de les, b, e en f huiswerk | b tot en met f huiswerk |
| 6 | Python: lijst C voorspellen, aanpassen, grootte, afronden | huiswerk | huiswerk |
| 7 | Notenschrift of opname | extra | extra |

Wie bij moment 4 of 5 fout zat, begint met jou aan 3a. Loop daarna eerst langs wie twijfelde. Vraag "Wat is je volgende stap?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 4 en 5). Wat je veel ziet: het tweede kanaal vergeten, bits en bytes door elkaar, samplefrequentie en bitdiepte verwisseld.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vijf vragen op een briefje met naam, inleveren bij de deur:

1. Wat is de samplefrequentie? (doel 1, het aantal samples per seconde, in hertz)
2. Wat doet een hogere bitdiepte? (doel 1, elke meting wordt fijner afgerond)
3. Wat gebeurt er bij te weinig samples? (doel 3, je krijgt een toon die er niet was)
4. Hoeveel bytes is 3 seconden mono, 8 000 Hz, 1 byte per sample? (doel 2, 24 000)
5. Wat snap je nog niet helemaal?

Na de les: per vraag goed … %. Let bij vraag 4 op 8 000, 3 000 en 192 000. Heeft minder dan 80% vraag 4 goed, reken dan aan het begin van C4.6 een som met vier getallen op het bord uit.

**Slide 19, 2 minuten.** Open vraag: een minuut cd-geluid is ruim 10 MB, een liedje op je telefoon vaak 4 of 5 MB. Hoe kan dat? Laat een paar gokken horen zonder commentaar; C4.6 geeft het antwoord.

## Differentiatie havo/vwo

- **Havo:** samples tellen, niveaus uitrekenen met 2 tot de macht n, de grootte van geluid uitrekenen en de regel "meer dan twee keer" toepassen.
- **Vwo:** daarnaast de tijd tussen twee samples (2e), bits voor een aantal niveaus (3b en 3c), hoeveel minuten in 1 GB passen (4d) en welke valse toon je hoort bij te weinig samples (5c en 5d). Opdracht 6d rekent de trap van slide 9 zelf uit.
- **Sneller klaar:** de rest van opdracht 5, of opdracht 7.
- **Meer steun nodig:** schrijf de vier getallen onder elkaar en vermenigvuldig ze twee aan twee.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Sample | sample | Eén meting van de hoogte van de golf op één moment | Hoogte 3 op tijdstip 5 | De hele golf |
| Samplefrequentie | samplefrequentie | Het aantal samples per seconde, in hertz | 44 100 Hz | Het aantal bits per sample |
| Bitdiepte | bitdiepte | Het aantal bits per sample; dat bepaalt het aantal niveaus | 16 bits geven 65 536 niveaus | Het volume |
| Notenschrift | notenschrift | Welke noten je speelt en hoe lang, zonder het geluid zelf | Vier noten op een notenbalk | Een opname met samples |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Uit een opname lees je zo de noten | Zegt het bij slide 16 | Laat eerst voorspellen wat elke vorm bewaart | Slide 16, klik 3: een opname bewaart de golf | hypothese |
| Samplefrequentie en bitdiepte zijn hetzelfde | Moment 2, B | Zeg steeds "hoe vaak" (tijd) en "hoe fijn" (hoogte) | Slide 4 en 9 naast elkaar | hypothese |
| Meer bits is harder geluid | Moment 2, C | Zeg bij slide 9 dat de golf even hoog blijft | Alleen de trap wordt fijner | hypothese |
| Digitaal geluid is de echte golf | Verbaasd bij slide 4, klik 1 | Laat voor elke klik voorspellen | Alles tussen twee metingen is geraden | hypothese |
| Te weinig samples is alleen minder mooi | Exit-vraag 3: "iets minder scherp" | Laat bij slide 13 golven tellen | Slide 13, klik 3 en 4: een toon die er niet was | hypothese |
| De samplefrequentie is de hoogste toon | "44 100 Hz is de hoogste toon" | Noem steeds het verschil | De hoogste toon is minder dan de helft | hypothese |
| Stereo is twee keer zo goed | "Stereo is hoger" | Noem stereo een factor in de som | Een kanaal erbij is alleen keer 2 | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Ruitjespapier en potloden voor opdracht 1.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 6 (mag thuis). Er staan geen foutmeldingen in deze les.
- Slide 16 heeft een knop **Luister** die de vier noten afspeelt: zet het geluid aan.
- Feiten die kunnen veranderen, met bron:
  - Een cd gebruikt 44 100 Hz, 16 bits en twee kanalen (bron: IEC 60908:1999 (Audio recording – Compact disc digital audio system); Philips & Sony Red Book (1980), https://webstore.iec.ch/, geraadpleegd 2026-12-08).
  - Mensen horen tot ongeveer 20 000 Hz; dat is een grens voor jonge, gezonde oren en wordt met de leeftijd lager. Nakijken: bron, bijvoorbeeld een natuurkundeboek of een nationale gezondheidsinstantie.
  - Een gewone telefoonverbinding meet 8 000 keer per seconde met 8 bits; de goed doorgegeven tonen liggen ruwweg tussen 300 en 3 400 Hz. Nakijken: de exacte getallen verschillen per standaard (smalband, breedband).
