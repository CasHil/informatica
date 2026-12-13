# Lesplan C4.4: Beeld, pixels en kleur

| | |
| --- | --- |
| **Code** | C4.4 |
| **Domein** | C Informatie, subdomein C4 Standaardrepresentaties |
| **Eindtermen** | C4 (standaardrepresentaties van getallen en media gebruiken en aan elkaar relateren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C4.3 Negatieve getallen en kommagetallen |
| **Volgende les** | C4.5 Geluid: meten wat je hoort |
| **Voorkennis** | bit, byte en `2 ** n` codes in n bits (C4.1), een kleurcode `#RRGGBB` als drie bytes (C4.2) |

Alle groottes in deze les zijn zonder compressie; hoe een jpg kleiner wordt, komt in C4.6. Spreek af: 1 kB is 1000 bytes, 1 MB is 1 000 000 bytes.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een zwart-witplaatje als rij bits met een breedte **lezen** (toepassen). Je laat het zien door de hoogte uit te rekenen uit het aantal bits en de breedte, en te zeggen waarom je de breedte nodig hebt.
2. het aantal tinten bij n bits per pixel **bepalen** (2 tot de macht n) en de drie bytes van een kleurenpixel noemen (toepassen). Je laat het zien voor 3 en 4 bits, en door rood, groen en blauw te noemen.
3. de grootte van een plaatje zonder compressie **uitrekenen** uit breedte, hoogte en bytes per pixel (toepassen). Je laat het zien voor 100 bij 50 pixels met 3 bytes per pixel.

De doelen komen pas op slide 6: de klas ontdekt eerst zelf dat je naast de bits de breedte moet weten.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over 3 bits | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Laat 64 bits tekenen, klikt breedte 8, 7 en 9 | Tekent in tweetallen, voorspelt |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Controle | 7 | Wisbordvraag: hoe hoog is 48 bits bij breedte 8? | Schrijft een letter op |
| 0:13 | Uitleg: kleurdiepte | 8 en 9 | Toont de bol met 1, 2, 3, 4 en 8 bits | Voorspelt het aantal tinten |
| 0:17 | Uitleg: RGB | 10 tot 12 | Mengt licht, toont drie bytes per pixel | Voorspelt, noemt de bytes |
| 0:23 | Uitleg en voordoen: grootte | 13 en 14 | Toont resolutie, rekent een scherm uit | Zegt de drie vragen mee |
| 0:29 | Controle | 15 | Wisbordvraag: bytes van 100 bij 50 | Schrijft een letter op |
| 0:30 | Begeleide inoefening | 16 | Doet 2a voor, laat dan los | Werkblad opdracht 2 |
| 0:34 | Vector en bitmap | 17 | Zoomt in op vector en bitmap | Voorspelt wat scherp blijft |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:44 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 13 en 14: 6 minuten, met voorspellingen van de klas erin. Het tempo is hoog tussen slide 8 en 15.

> **Loopt de les uit?** Sla slide 17 over (opdracht 7 wordt huiswerk) en slide 13 (het komt terug in opdracht 5d). Kort het zelfstandig werken in tot opdracht 3a, 4a en 5a. Sla moment 1 tot en met 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Hoeveel verschillende codes passen in 3 bits? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (8), want 2 ** 3.
- A (6): de leerling rekent 3 keer 2.
- C (9): de leerling rekent 3 keer 3.
- D (3): de leerling telt de bits in plaats van de codes.

Daarna, mondeling: "Getallen kunnen we in bits zetten. Wat zouden we nog meer in getallen kunnen zetten?" Je hoopt op een plaatje of een foto.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een zwart-witplaatje is een rij bits plus de breedte; elk vakje is een pixel | Kleur, grootte |
| 1 | 8 en 9 | Meer bits per pixel geven meer tinten: 2 tot de macht n | Kleuren, paletten |
| 2 | 10 tot 12 | Een scherm mengt rood, groen en blauw licht; elk een byte | Verf, CMYK |
| 3 | 13 en 14 | Resolutie is breedte bij hoogte; grootte is pixels keer bytes per pixel | Compressie, bestandsformaten |
| 4 | 17 | Een plaatje kan ook een beschrijving van vormen zijn (vector) | SVG schrijven |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over pixels.

1. Slide 3: werkblad opdracht 1 in tweetallen. Ze kleuren de 64 bits in met 8 vakjes per rij, daarna met 7. Luister naar "het wordt een gezichtje" en "hoe weet je hoe breed het moet zijn?".
2. Slide 4: laat voor elke klik voorspellen. Klik 1 en 2: rijen van 8, het gezichtje. Klik 3 en 4: breedte 7 en 9, scheef.
3. Slide 5: de naam pixel. "Een plaatje is bits plus de breedte."

Helpende vragen: "Hoeveel bits staan er in één rij?" en "Wat moet je iemand vertellen die jouw bits krijgt?"

**Slide 8, 4 minuten.** Elke klik voegt een bit per pixel toe aan de bol. De klas zegt vóór elke klik hoeveel tinten het worden. Bij klik 2: "Twee bits geven vier tinten. De bol heeft er meer nodig, dus de computer rondt af. Zo krijg je ringen."

**Slide 10, 3 minuten.** Vraag: "Wat geeft rood licht plus groen licht?" Veel leerlingen zeggen bruin, zoals bij verf. Klik 2 toont geel. Zeg: "Eén lampje per kleur. Alle drie vol is wit, alle drie uit is zwart."

**Slide 11.** Zeg dat de drie bytes dezelfde zijn als de kleurcode `#RRGGBB` uit C4.2.

**Slide 13, 2 minuten.** Laat bij elke klik voorspellen hoeveel pixels het gezichtje krijgt. Sluit af met moment 4 op het wisbordje: "Krijg je door een hogere resolutie ook meer kleuren, ja of nee?" (Nee: resolutie is het aantal pixels; het aantal kleuren hangt af van de kleurdiepte.)

## Voordoen (hardop denken)

**Slide 14, 4 minuten.** Een scherm van 1920 bij 1080 pixels met 3 bytes per pixel. De klas voorspelt eerst hoeveel MB het ongeveer is. Stel elke keer dezelfde drie vragen: "Hoeveel pixels? Hoeveel bytes per pixel? Pixels keer bytes."

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst het aantal pixels: breedte keer hoogte. 1920 keer 1080 is 2 073 600. Ruim twee miljoen vakjes." |
| 2 | "Elke pixel is drie bytes: rood, groen en blauw. Dus keer 3. Dat is 6 220 800 bytes." |
| 3 | "Een megabyte is een miljoen bytes. Dus ongeveer 6,2 MB, voor één plaatje. Zonder compressie." |

Vraag daarna: "Wat gebeurt er met de grootte als ik breedte en hoogte allebei halveer?" Vier keer zo klein, zoals op slide 13: van 32 bij 32 naar 64 bij 64 is vier keer zoveel pixels.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Hoe hoog is een plaatje van 48 bits bij breedte 8? | A (6) | 1 | Slide 4, klik 1: tel rijen van 8 |
| 2 | 9 | Hoeveel tinten geven 4 bits per pixel? | C (16) | 2 | Slide 8: tel 2, 4, 8, 16 |
| 3 | 12 | Welke kleur is (200, 200, 200)? | D (lichtgrijs) | 2 | Slide 11, klik 4: alle drie gelijk is grijs |
| 4 | 13 | Krijg je door een hogere resolutie ook meer kleuren, ja of nee? | Nee | 2 | Wijs op slide 13 aan dat het gezichtje twee kleuren houdt |
| 5 | 15 | Bytes van 100 bij 50 met 3 bytes per pixel? | B (15 000) | 3 | Reken samen 20 bij 10 uit |
| 6 | 16 | Bytes van 20 bij 10 met 3 bytes per pixel? | 600 | 3 | Op het bord: 30 bij 10 (900); daarna alleen 3a, 4a en 5a |
| 7 | 17 | Is een vakantiefoto meestal een vector, ja of nee? | Nee | 3 | Leg nog eens uit: vormen zijn vector, pixels zijn bitmap |

Wat een fout antwoord betekent:

- Moment 1, B (8): de leerling denkt dat een plaatje altijd vierkant is. C (5) of D (40): verkeerd gedeeld of afgetrokken.
- Moment 2, A (4): de bits geteld in plaats van de tinten. B (8): 4 keer 2. D (64): 4 tot de macht 3.
- Moment 3, A (wit): de leerling denkt dat 200 het maximum is. B (geel): rood en groen geven altijd geel. C: niet naar de drie getallen gekeken.
- Moment 4, ja: de leerling verwart resolutie met kleurdiepte. Vraag: "Hoeveel kleuren heeft het gezichtje van 64 bij 64?"
- Moment 5, A (1 500) of C (150 000): een nul te weinig of te veel. D (5 150): opgeteld en de bytes per pixel vergeten.
- Moment 6, 200 of 60: de bytes per pixel vergeten. 30: 20 plus 10.
- Moment 7, ja: de leerling denkt dat vector altijd beter is. Vraag: "Welke losse vormen zie je in een foto van een strand?"

**Slide 16, 4 minuten: werkblad opdracht 2.**

- 2a doe je voor: "Zwart-wit is één bit per pixel, en een byte is acht bits. Dus eerst bits, dan delen door acht." 307 200 bits is 38 400 bytes.
- 2b in tweetallen. Vraag wie vastloopt: "Hoeveel pixels zijn er eerst?" (300 bytes.)
- 2c alleen, daarna moment 6 op het wisbordje: 600 bytes.

**Slide 17, 2 minuten.** Vraag: "Ik zoom in. Wat blijft scherp, links of rechts?" Klik daarna. Een leerling verklaart het verschil: links rekent de computer de vormen opnieuw uit, rechts worden de pixels blokken. Sluit af met moment 7 op het wisbordje: "Is een vakantiefoto meestal een vector, ja of nee?" (Nee: een foto is een bitmap van pixels.)

## Zelfstandig werken

**Slide 18, 8 minuten.** Begin pas als moment 6 goed ging. Anders doe je 2c eerst klassikaal en maakt iedereen alleen 3a, 4a en 5a.

De slide zegt het al: havo maakt 3a tot en met 3c, 4a en 5a, vwo 3b tot en met 3e, 4a, 4b, 5a en 5b. De eerste twee minuten werkt iedereen alleen. Wie klaar is: havo opdracht 7, vwo opdracht 6. Wat niet af is, is huiswerk.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Welk plaatje zit in de bits? | samen (slide 3) | samen (slide 3) |
| 2 | Grootte uitrekenen | samen | samen |
| 3 | Van plaatje naar bits en terug | a tot en met c in de les | b tot en met e in de les |
| 4 | Tinten en RGB | a in de les, c huiswerk | a en b in de les, c en d huiswerk |
| 5 | Hoe groot is een plaatje? | a in de les, b tot en met d huiswerk | a en b in de les, c tot en met e huiswerk |
| 6 | Kleiner maken: kleurdiepte en palet | overslaan | klaar of huiswerk |
| 7 | Vector of bitmap | klaar of huiswerk | klaar of huiswerk |

Wie bij moment 5 of 6 fout zat, begint met jou aan 4a. Loop daarna eerst langs wie twijfelde. Vraag "Wat is je volgende stap?" (opdracht 3 en 4) of "Hoe controleer je dat?" (opdracht 5). Wat je veel ziet: bits en bytes door elkaar, de bytes per pixel vergeten, en breedte en hoogte optellen.

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Vijf vragen op een briefje met naam, inleveren bij de deur:

1. Wat moet je naast de bits weten om een plaatje te tekenen? (doel 1, de breedte)
2. Hoeveel tinten geven 3 bits per pixel? (doel 2, 8)
3. Welke drie kleuren licht maken een pixel, en hoeveel bytes zijn dat? (doel 2, rood, groen en blauw: drie bytes)
4. Hoeveel bytes is 50 bij 20 pixels met 3 bytes per pixel? (doel 3, 3 000)
5. Wat snap je nog niet helemaal?

Na de les: per vraag goed … %. Let bij vraag 4 op 300, 1 000 en 70. Heeft minder dan 80% vraag 4 goed, reken die som dan aan het begin van C4.5 op het bord uit.

**Slide 20, 2 minuten.** Vooruitblik: een plaatje is een rooster van metingen, geluid is één rij metingen. "Wat meet je bij geluid, en hoe vaak per seconde?" Laat een paar antwoorden horen zonder commentaar.

## Differentiatie havo/vwo

- **Havo:** een zwart-witplaatje lezen en tekenen, tinten uitrekenen met 2 tot de macht n, een kleur lezen uit drie getallen, de grootte van een plaatje uitrekenen.
- **Vwo:** daarnaast de breedtes die bij een aantal bits passen (3d en 3e), hoeveel bits je minstens nodig hebt (4b), waarom 24 bits (4d), video (5e) en kleiner maken met kleurdiepte en palet (opdracht 6).
- **Sneller klaar:** havo opdracht 7, vwo opdracht 6 en 7.
- **Meer steun nodig:** schrijf de drie getallen (breedte, hoogte, bytes per pixel) eerst onder elkaar en vermenigvuldig dan twee keer.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Pixel | pixel | Eén vakje van een plaatje, met een eigen kleur | Eén van de 64 vakjes van het gezichtje | De hele rij bits |
| Kleurdiepte | kleurdiepte | Het aantal bits per pixel; dat bepaalt het aantal tinten | 4 bits per pixel geeft 16 tinten | Het aantal pixels |
| Resolutie | resolutie | Het aantal pixels in de breedte en de hoogte | 1920 bij 1080 | Het aantal kleuren |
| Vector | vector | Een plaatje als beschrijving van vormen met coördinaten en kleuren | Een cirkel met midden (50, 50) en straal 34 | Een raster van pixels (bitmap) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De bits alleen zijn genoeg | Vindt bij 1c dat breedte 7 ook klopt | Laat eerst zelf tekenen met 8 en 7 | Slide 4, klik 3 en 4 | hypothese |
| Een plaatje is altijd vierkant | Moment 1, B (8) | Noem ook een breedte die niet gelijk is aan de hoogte | 48 bits bij breedte 8 is 6 hoog | hypothese |
| Rood plus groen licht is bruin | Zegt bruin bij slide 10 | Laat eerst voorspellen | Licht telt op: meer licht is lichter | hypothese |
| Meer pixels is meer kleuren | Moment 4, ja | Noem ze twee aparte keuzes | Slide 13: het gezichtje blijft twee kleuren | hypothese |
| Vergroten maakt altijd blokkerig | "Inzoomen op een logo wordt korrelig" | Laat bij slide 17 eerst voorspellen | Een vector rekent opnieuw uit | hypothese |
| Bits en bytes zijn hetzelfde | 307 200 bij 2a | Zeg bij elke som of het bits of bytes zijn | Zwart-wit is bits: eerst delen door 8 | hypothese |
| Een foto is altijd even groot | "Mijn foto is maar 3 MB" | Zeg bij elke grootte "zonder compressie" | Compressie komt in C4.6 | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling. Het werkblad heeft de roosters voor opdracht 1 en 3.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Slide 17 heeft een inzoomschuif. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- De animaties op slide 10 en 11 tonen echte rood, groen en blauw licht. De andere beelden gebruiken de kleuren van de huisstijl.
