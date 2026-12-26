# Lesplan C4.3: Negatieve getallen en kommagetallen in de computer

Een teller van acht lampjes staat op nul en telt er één af. Wat zie je dan? Allemaal enen, en dat blijkt de computer te gebruiken voor -1. De tweede verrassing komt uit Python: 0.1 + 0.2 is niet precies 0.3. De leerlingen lezen en schrijven negatieve getallen als byte, leggen uit waar dat kleine verschil vandaan komt en vergelijken kommagetallen op een veilige manier.

| | |
| --- | --- |
| **Code** | C4.3 |
| **Domein** | C Informatie, subdomein C4 Standaardrepresentaties |
| **Eindtermen** | C4 (standaardrepresentaties van getallen gebruiken en aan elkaar relateren), D1 (programmacode schrijven: kommagetallen vergelijken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C4.2 Hexadecimale getallen en omrekenen |
| **Volgende les** | C4.4 Hoe een computer beeld opslaat: pixels en kleur |
| **Voorkennis** | binair, bit, byte en `2 ** n` getallen in n bits (C4.1), `float` (D1.3, datatypes), het afrondverschil in `3.3333333333333335` (D1.4, rekenen in Python), de test van `gemiddelde(0.1, 0.2)` (D2.3, testen), `//` en `%` (D1.4) |

Deze les doet gehele getallen met min-teken in 8 bits, en kommagetallen als idee. De indeling van een echte `float` (IEEE 754) valt erbuiten. De les maakt de belofte uit D1.4 en D2.3 waar: waarom `0.1 + 0.2` niet precies `0.3` is.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een byte **omzetten** naar een getal van -128 tot en met 127, en zo'n getal als byte schrijven met twee-complement (toepassen). Je laat het zien door de plekken op te tellen, of door de drie stappen op te schrijven.
2. **uitleggen** waarom een computer 0,1 niet precies kan bewaren, en waarom `0.1 + 0.2` daardoor niet precies `0.3` is (begrijpen). Je laat het zien in één zin.
3. twee kommagetallen in Python veilig **vergelijken** door eerst af te ronden met `round()` (vwo ook met een marge) (toepassen). Je laat het zien door uit vier vergelijkingen de veilige te kiezen.

De doelen komen pas op slide 5: de klas ontdekt eerst zelf dat 11111111 als -1 werkt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over 8 bits | Schrijft een letter op |
| 0:03 | Ontdekken deel 1 | 3 en 4 | Laat de teller aftellen vanaf 0 | Voorspelt de stand |
| 0:08 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:09 | Voordoen: lezen | 6 en 7 | Leest 11111101, dan een wisbordvraag | Zegt mee, schrijft een letter |
| 0:13 | Voordoen: schrijven | 8 en 9 | Schrijft -5, dan een wisbordvraag | Zegt de stappen mee |
| 0:18 | Uitleg: bereik | 10 | Laat de teller omklappen na 127 | Voorspelt |
| 0:20 | Begeleide inoefening | 11 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:23 | Ontdekken deel 2 | 12 en 13 | Laat 0.1 + 0.2 voorspellen, bedient de kaarten | Voorspelt, maakt 0,3 |
| 0:28 | Uitleg: eindeloze breuk | 14 tot 16 | 1/3 en 1/10 houden nooit op, wisbordvraag | Schrijft een letter op |
| 0:32 | Uitleg: veilig vergelijken | 17 en 18 | Rondt af, wisbordvraag | Voorspelt, schrijft een letter |
| 0:35 | Zelfstandig werken | 19 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 20 en 21 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 4 minuten, en de klas zegt de stappen mee. Het tempo is hoog, vooral bij de overstap op 0:23.

> **Loopt de les uit?** Sla slide 10 over (het bereik komt terug in opdracht 2c) en slide 15. Kort het zelfstandig werken in tot opdracht 2 en 5a. Sla moment 4, 5 en 6 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Hoeveel getallen passen in 8 bits? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (256), want 2 ** 8.
- A (8): de leerling telt de bits.
- B (64): de leerling rekent 8 keer 8.
- D (255): de leerling noemt het grootste getal.

Daarna twee vragen, mondeling:

- "Wat is het grootste getal in één byte?" 255. Zeg: "Vandaag gaat de helft van die 256 getallen iets anders betekenen."
- "Welk datatype heeft `0.1` in Python?" `float`. Dat heb je nodig op slide 12.

Ging vraag 2 van het exit-ticket van C4.2 (hexadecimaal) slecht, zet dan eerst samen één hexgetal om naar decimaal.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Een teller onder 0 springt rond: 11111111 werkt als -1 | -128, regels |
| 1 | 6 | Lezen: de eerste plek telt -128 | Schrijven |
| 2 | 8 | Schrijven: zonder min-teken, omdraaien, 1 erbij | Waarom het werkt (vwo) |
| 3 | 10 | Een byte loopt van -128 tot en met 127; daarna klapt hij om | Andere manieren |
| 4 | 14 en 15 | 1/10 is in bits eindeloos; de computer kapt af | De indeling van een `float` |
| 5 | 17 | Rond af voor je vergelijkt; reken geld in centen | `abs()` (vwo, werkblad), `decimal` |

**Slides 3 en 4, 5 minuten.** Zeg tot klik 5 niets over -128 of een min-teken.

1. Laat eerst voorspellen: "De teller staat op 00000000 en telt één af. Wat komt er te staan?"
2. Klik 1: 11111111. "Net een kilometerteller die achteruit rijdt."
3. Vraag vanaf klik 4: "Welk getal zou dit eigenlijk moeten zijn?" Klik 5 toont -1 tot en met -5.
4. Slide 4 geeft het een naam: twee-complement. Zeg dat het voor elke lengte werkt.

Helpende vragen: "Wat staat er na 11111110?" en "Wat moet 11111111 plus 1 geven?"

**Slide 10, 2 minuten.** Laat de klas voorspellen wat er na 127 komt en klik tot -127. Sluit af met moment 3 op het wisbordje: "Geeft 100 plus 50 in een byte met min-teken overloop, ja of nee?" (Ja: 150 is groter dan 127; 100 plus 5 past nog wel.)

**Slides 12 en 13, 5 minuten.**

1. Slide 12: iedereen schrijft op wat `print(0.1 + 0.2)` en `print(0.1 + 0.2 == 0.3)` geven. Klik dan. Zeg: "In code schrijf je een punt, in de uitleg een komma."
2. Slide 13: bedien de kaarten in het venster dat de klas ziet. De klas maakt 0,75 en 0,625; dat lukt precies.
3. Werkblad opdracht 3, twee minuten in tweetallen: "Kom zo dicht mogelijk bij 0,3. Lukt het precies?" Klik daarna **Zo dichtbij mogelijk**: 0,30078125.

Zeg tot het eind van slide 13 niet waarom. Helpende vraag: "Wat als er nog meer kaarten bij komen?" Dichterbij, maar nooit precies.

**Slide 14, 2 minuten.** Zeg: "1/10 is in bits eindeloos, net als 1/3 in decimalen. Dat verklaart de 5 aan het eind van 3.3333333333333335 uit D1.4." Over de verschuivende komma zeg je één zin: de komma staat niet vast, het aantal bits wel.

## Voordoen (hardop denken)

**Slide 6, 3 minuten.** 11111101 lezen, één klik per bit. Zeg bij elke bit dezelfde zin: "Is er een 1? Dan telt de plek mee."

| Klik | Wat je zegt |
| --- | --- |
| 1 | "De eerste plek is niet plus 128, maar min 128. Er staat een 1, dus ik begin op min 128." |
| 2 | "Een 1 bij 64. Min 128 plus 64 is min 64." |
| 3 tot 6 | "Een 1 bij 32: min 32. Bij 16: min 16. Bij 8: min 8. Bij 4: min 4." |
| 7 | "Een 0 bij 2: telt niet mee. Nog steeds min 4." |
| 8 | "Een 1 bij 1: min 3. Dus 11111101 is -3, zoals op de teller." |

Vanaf klik 4 zegt de klas de zin mee.

**Slide 8, 4 minuten.** -5 schrijven, één klik per stap.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik wil -5. Eerst schrijf ik 5 als byte: 00000101." |
| 1 | "Nu draai ik elke bit om: een 0 wordt een 1 en een 1 wordt een 0. Dat is 11111010." |
| 2 | "Dan tel ik er 1 bij: 11111011. Dat is -5." |
| 3 | "Ik controleer altijd: min 128 plus 64 plus 32 plus 16 plus 8 plus 2 plus 1 is min 5. Het klopt." |

Zeg erbij dat dit een recept is; het waarom is voor vwo (opdracht 6). Laat wel 5 + (-5) zien: de negende bit valt weg en er blijft 00000000 over.

Bij de code op slide 12, 15 en 17 zeg je elke uitkomst hardop. Haakt iemand af, ga dan terug naar de kaarten op slide 13.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welk getal is 11110000? | B (-16) | 1 | Slide 6 opnieuw met 11110000 |
| 2 | 9 | Hoe schrijf je -6 als byte? | A (11111010) | 1 | Op het bord: -3 (11111101), teruglezen |
| 3 | 10 | Geeft 100 plus 50 in een byte met min-teken overloop, ja of nee? | Ja | 1 | Wijs op slide 10 aan dat het bereik bij 127 stopt |
| 4 | 11 | Schrijf -20 als byte | 11101100 | 1 | Op het bord: -9; daarna alleen opdracht 2 |
| 5 | 16 | Waarom is `0.1 + 0.2` niet precies `0.3`? | C | 2 | Slide 14 opnieuw, klik 3 tot en met 6 |
| 6 | 18 | Welke vergelijking is veilig? | B (`round`) | 3 | Slide 17 opnieuw, dan samen `0.1 * 3 == 0.3` |

Wat een fout antwoord betekent:

- Moment 1, A (240): gelezen als gewoon getal. C (-112): de eerste bit als min-teken, de rest gewoon gelezen. D (-15): een rekenfout.
- Moment 2 en 4: B of 11101011 is omgedraaid zonder de 1 erbij. C of 10010100 is alleen een 1 vooraan gezet. D of 00010100 is het min-teken vergeten.
- Moment 3, nee: de leerling denkt aan het bereik tot 255 van een gewoon getal. Vraag: "Wat is het grootste positieve getal in een byte met min-teken?"
- Moment 5, A: "Python heeft een bug." B: Python bewaart wel kommagetallen, maar sommige bij benadering. D: groot en klein verward met precies.
- Moment 6, A: rechtstreeks vergelijken geeft False. C: `int` maakt er 0 van. D: het verschil is ongeveer 5,6 · 10⁻¹⁷, niet 0.

**Slide 11, 3 minuten: werkblad opdracht 1.**

- 1a (11111110) doe je op het bord; de klas zegt mee. Antwoord -2.
- 1b (10110000) in tweetallen. Vraag wie vastloopt: "Welke plek staat helemaal links, en telt die mee?" Antwoord -80.
- 1c en 1d alleen, daarna moment 4 op het wisbordje. Antwoord 11101100.

## Zelfstandig werken

**Slide 19, 11 minuten.** Begin pas als moment 4, 5 en 6 goed gingen. Ging het niet goed, doe dan eerst 1c klassikaal en laat iedereen alleen opdracht 2 maken.

De slide noemt per route wat in de les gebeurt. De eerste twee minuten werkt iedereen alleen; daarna eerst een hint, dan de buur, dan jij. Wie klaar is, begint aan het huiswerk.

Huiswerk, ongeveer 20 minuten (vwo 25): havo 5b, 5d, 5e en 7; vwo 5d, 5e, 6c, 6d en 7. Ook wat in de les niet af kwam, hoort erbij. Opdracht 7 heeft een computer nodig. Wie die thuis niet heeft, voorspelt 7b, schrijft 7c op papier en doet 7a en 7d later op school.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Lezen en schrijven | samen | samen |
| 2 | Omzetten, bereik, overloop | in de les | alleen 2b |
| 3 | Kommagetallen met kaarten | samen (slide 13) | samen (slide 13) |
| 4 | Wanneer past een getal precies? | in de les | overslaan |
| 5 | Veilig vergelijken, geld in centen | 5a in de les, rest huiswerk | 5a tot en met 5c in de les, rest huiswerk |
| 6 | Waarom het recept werkt, 16 en 32 bits, 0,1 in bits | overslaan | 6a en 6b in de les, rest huiswerk |
| 7 | Python: `format`, `bijna_gelijk` | huiswerk | huiswerk |

Wie bij moment 4, 5 of 6 fout zat, begint met jou aan opdracht 2a. Loop daarna eerst langs wie twijfelde. Vraag "Hoe controleer je dat?" (opdracht 2: teruglezen) of "Wat is je volgende stap?" (opdracht 4 en 5). Wat je veel ziet: het min-teken vergeten, en omdraaien zonder de 1 erbij.

## Afsluiting (exit-ticket)

**Slide 20, 3 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Zet 11110110 om naar een getal. (doel 1, antwoord -10)
2. Schrijf -9 als byte. (doel 1, antwoord 11110111)
3. Waarom is 0.1 + 0.2 niet precies 0.3? (doel 2: 0,1 is in bits eindeloos, de computer kapt af)
4. Hoe vergelijk je kommagetallen veilig? (doel 3: eerst afronden met `round()`)

Na de les: vraag 1 goed … %. Vraag 2: 11110111 … %, 11110110 … %, anders … %. Vraag 3 goed … %. Vraag 4 `round()` … %, `==` … %. Heeft minder dan 80% vraag 3 goed, teken dan in C4.4 een minuut 1/3 in decimalen naast 0,1 in bits.

**Slide 21, 1 minuut.** Vooruitblik: een plaatje is ook een rij getallen. Hoeveel bits heeft één puntje minstens nodig?

## Differentiatie havo/vwo

- **Havo:** bytes lezen en schrijven met het recept, het bereik -128 tot en met 127, uitleggen waarom 0,1 niet past, vergelijken met `round()`. Geen bewijs, geen `abs()`.
- **Vwo:** daarnaast waarom het recept werkt (opdracht 6a en 6b), het bereik van 16 en 32 bits, 0,1 in bits met verdubbelen (6d) en vergelijken met een marge (`abs()`, 5c en 7c).
- **Sneller klaar:** de rest van opdracht 5, vwo ook 6c en 6d.
- **Meer steun nodig:** leg 20 eerst gewoon neer met de kaarten 128 tot en met 1 uit C4.1, en schrijf dan pas -20.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Min-teken in een byte | twee-complement | Een byte waarvan de eerste plek -128 telt | 11111110 is -2 | 11111110 als 254 |
| Overloop | overloop | Een uitkomst buiten het bereik, waardoor de teller omklapt | 127 plus 1 geeft -128 | 100 plus 5 in een byte |
| Kommagetal in de computer | kommagetal | Een getal met een komma, bewaard in een vast aantal bits, vaak bij benadering | 0.1 | 3 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De eerste bit is alleen een min-teken | Moment 1, C (-112) | Noem op slide 6 elke plek met zijn waarde | De eerste plek telt -128, de rest gewoon | [Herman e.a. (2011)](https://doi.org/10.1080/08993408.2011.611712), samenvatting (alleen de samenvatting gelezen) |
| Omdraaien is genoeg | Moment 2, B; moment 4, 11101011 | Zeg het recept altijd in drie stappen | Slide 8, klik 2; laat 5 + (-5) zien | [Herman e.a. (2011)](https://doi.org/10.1080/08993408.2011.611712), samenvatting (alleen de samenvatting gelezen) |
| Een byte past op elk getal | Moment 3, nee; opdracht 2d: "128" | Laat op slide 10 eerst voorspellen | Na 127 komt -128 | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 19 (Doukakis e.a., 2007) |
| Kommagetallen rekenen in de computer als echte getallen: 0,3 past precies | "0,3 is toch klein" bij slide 13 | Laat eerst 0,75 en 0,625 maken | Alleen breuken met een macht van 2 onder de streep passen | [Horváth en Verhoeff (2003)](https://www.infedu.vu.lt/journal/INFEDU/article/638), inleiding en §4 (Count down) |
| `==` is genoeg bij kommagetallen | Moment 6, A | Toon op slide 17 de vergelijking pas na het afronden | Eerst afronden | [Horváth en Verhoeff (2003)](https://www.infedu.vu.lt/journal/INFEDU/article/638), §4 (Count down) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling. Deel het uit bij slide 11: eerder verklapt het de ontdekking.
- Per leerling een wisbordje met stift en twee briefjes (slide 12 en exit-ticket).
- Computers met Python voor opdracht 7 (mag thuis). De uitvoer `0.30000000000000004` en `0.10000000000000000555` is hetzelfde in elke Python 3 op een gewone computer.
- Slide 13 is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
