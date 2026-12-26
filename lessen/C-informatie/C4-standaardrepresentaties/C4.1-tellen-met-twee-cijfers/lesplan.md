# Lesplan C4.1: Binaire getallen: tellen met twee cijfers

Vier kaarten met 1, 2, 4 en 8 stippen liggen open of dicht. Welke getallen kun je ermee maken? Tweetallen vinden ze allemaal, van 0 tot en met 15, en merken dat het voor elk getal maar op één manier kan. Pas daarna hoor je het woord binair. Aan het eind zetten de leerlingen getallen tot 255 om en weten ze hoeveel getallen er in n bits passen.

| | |
| --- | --- |
| **Code** | C4.1 |
| **Domein** | C Informatie, subdomein C4 Standaardrepresentaties |
| **Eindtermen** | C4 (standaardrepresentaties van getallen gebruiken en aan elkaar relateren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C3.2 De beste vorm voor je gegevens kiezen |
| **Volgende les** | C4.2 Hexadecimale getallen en omrekenen |
| **Voorkennis** | de waarde van een plek in een gewoon getal (onderbouw wiskunde), `**` voor machten (D1.4), `int()` en tekst tussen aanhalingstekens (D1.3) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een binair getal van hoogstens 8 bits **omzetten** naar decimaal (toepassen). Je laat het zien door de optelling van de waarden van de enen op te schrijven.
2. een getal van 0 tot en met 255 **omzetten** naar binair (toepassen). Je laat het zien door bij elke kaart op te schrijven of hij past en wat er nog bij moet.
3. voor n bits **uitrekenen** hoeveel getallen je kunt maken (2 tot de macht n) en wat het grootste is (toepassen). Je laat het zien voor 6 bits en voor een byte.

De doelen komen pas op slide 8, na het kaartenspel: de klas vindt eerst zelf dat elk getal precies één combinatie van open en dichte kaarten heeft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over plekwaarde, overzicht van C4 | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot 7 | Kaartenspel, geeft daarna de naam bit | Maakt getallen met de kaarten, in tweetallen |
| 0:12 | Leerdoelen | 8 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: binair lezen | 9 en 10 | Leest 1011 hardop, wisbordvraag | Zegt de zin mee |
| 0:18 | Uitleg: omzetten naar binair | 11 en 12 | Zet 13 om, wisbordvraag | Zegt de zin mee |
| 0:25 | Uitleg: bits tellen | 13 en 14 | Verdubbelen, wisbordvraag | Voorspelt |
| 0:29 | Python als controle | 15 | Laat voorspellen | Voorspelt de uitvoer |
| 0:31 | Begeleide inoefening | 16 | Doet 2a voor, 2b samen | Werkblad opdracht 2 |
| 0:37 | Romeins en binair | 17 | Zet 14 in drie schrijfwijzen | Legt het verschil uit |
| 0:38 | Zelfstandig werken | 18 | Loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het omzetten van 13 op slide 11: 4 minuten, en de klas zegt de zin mee.

> **Loopt de les uit?** Sla slide 15 (Python) en slide 17 (Romeins) over, en laat 2b vervallen. Laat bij het zelfstandig werken alleen opdracht 3a en 3b maken. Sla moment 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** In 3407 telt de 4 voor hoeveel? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (400).
- A (4): de leerling kijkt niet naar de plek.
- C (40) of D (4000): de leerling telt de plekken verkeerd.

Vraag daarna: "Waarom is elke plek tien keer zoveel als de plek rechts ervan?" Omdat we tien cijfers hebben. Zeg erbij: "Vandaag hebben we er twee." Vraag ook: "Wat geeft `2 ** 3` in Python?" (8). Dat heb je straks nodig.

**Slide 3, 1 minuut.** Het overzicht van C4: vandaag een getal op een nieuwe manier, daarna meer over getallen, dan beeld en geluid, en aan het eind korter opslaan. Zeg nog niet welke manier het is.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 7 | Elk getal kan op één manier met kaarten van 1, 2, 4 en 8 | Namen, nullen en enen |
| 1 | 9 | Een binair getal lees je door de waarden van de enen op te tellen | De andere richting |
| 2 | 11 | Omzetten: begin bij de grootste kaart, past hij, trek hem af | Delen door 2 (vwo, opdracht 6) |
| 3 | 13 | n bits geven 2 tot de macht n getallen; 8 bits is een byte | Kilobyte, negatieve getallen (C4.3) |
| 4 | 17 | Bij binair bepaalt de plek de waarde, bij Romeins niet | Rekenregels van Romeinse getallen |

**Slides 4 tot 7, 9 minuten.** Zeg tot slide 7 niets over bits, nullen of enen.

1. Slide 4, 1 minuut: leg de spelregel uit en doe er twee voor. 8 en 1 open is 9, 4 en 2 open is 6.
2. Slide 5, 4 minuten: tweetallen maken werkblad opdracht 1. Vraag wie vastloopt: "Waarom die kaart open?"
3. Slide 6, 3 minuten: de klas zegt wat ze vond, jij legt de kaarten. Controleer samen: "Kan 11 ook zonder de 8?" Laat dan voorspellen hoeveel getallen er met een vijfde kaart zijn, en klik op **Kaart erbij**: 32.
4. Slide 7, 1 minuut: geef de namen bit, binair en decimaal.

**Slide 13, 3 minuten.** Vraag eerst: "Met 4 bits zijn het er 16. Hoeveel met 8?" Klik daarna. Wijs bij elke klik naar de rij: 2, 4, 8, 16, tot 256. Zeg bij klik 7: "Acht bits heet een byte. Dat zijn 256 getallen, van 0 tot en met 255, want 0 telt mee." Sluit af met moment 3 op het wisbordje: "Is `1011` een byte, ja of nee?" (Nee: dat zijn vier bits; een byte heeft acht bits.)

**Slide 15, 2 minuten.** Geen nieuw idee, een controle. De klas voorspelt de uitvoer van `bin(13)`; ze kennen 13 van slide 11. Zeg: "Reken eerst zelf, controleer daarna met Python."

**Slide 17, 1 minuut.** Vraag: "Wat is de X in XIV waard, en wat de 1 in 14?" Klik daarna door. Een X is altijd 10; de waarde van de 1 hangt van de plek af. Sluit af met moment 6 op het wisbordje: "Bepaalt bij Romeinse getallen de plek de waarde van elk teken, ja of nee?" (Nee: een X is altijd 10.)

## Voordoen (hardop denken)

**Slide 9, 4 minuten.** 1011 lezen. Zeg bij elke klik: "Is de kaart open of dicht? Telt hij mee?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Een 1: de kaart met 8 is open. Hij telt mee: 8." |
| 2 | "Een 0: de kaart met 4 is dicht. Hij telt niet mee." |
| 3 | "Een 1: de kaart met 2 telt mee." |
| 4 | "Een 1: de kaart met 1 telt mee. 8 plus 2 plus 1 is 11." |

Vanaf klik 3 zegt de klas de zin mee. Zeg erbij: "De bit links telt het zwaarst, net als de 3 in 3407."

**Slide 11, 4 minuten.** 13 omzetten. Zeg bij elke klik: "Past deze kaart in wat er nog bij moet? Zo ja: open, en ik trek hem af."

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Past 8 in 13? Ja, open. 13 min 8 is 5." |
| 2 | "Past 4 in 5? Ja, open. 5 min 4 is 1." |
| 3 | "Past 2 in 1? Nee, dicht. Die 0 schrijf ik ook op." |
| 4 | "Past 1 in 1? Ja, open. Er moet niets meer bij: 1101." |

Controleer daarna hardop: "8 plus 4 plus 1 is 13." Laat de klas dat altijd doen.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Welk getal is 1101? | C (13) | 1 | Slide 9 nog eens met 1101 |
| 2 | 12 | Welk binair getal is 22? | B (10110) | 2 | Zet 19 samen om op het bord |
| 3 | 13 | Is `1011` een byte, ja of nee? | Nee | 3 | Tel de bits van `1011` en vergelijk met acht bits op slide 13 |
| 4 | 14 | Hoeveel getallen met 6 bits? | A (64) | 3 | Terug naar slide 13, klik 6 en 7 |
| 5 | 16 | Zet 37 om naar binair | 100101 | 2 | Doe 2c samen; daarna alleen opdracht 3a en 3b |
| 6 | 17 | Bepaalt bij Romeins de plek de waarde van elk teken, ja of nee? | Nee | 1 | Zet XIV naast 14: X is altijd 10, de 1 in 14 is 10 en in 41 is hij 1 |

Wat een fout antwoord betekent:

- Moment 1, A (3): de leerling telt de enen. B (11): van rechts naar links gelezen. D (1101): gelezen als gewoon getal.
- Moment 2, A (10101 = 21): de laatste 1 op de verkeerde plek. C (11010 = 26): de 8 open in plaats van de 4. D (01101 = 13): achterstevoren.
- Moment 3, ja: de leerling noemt elke bitreeks een byte of verwart bit en byte. Vraag: "Hoeveel bits telt een byte?"
- Moment 4, B (36): 6 keer 6. C (12): 6 keer 2. D (128): een bit te veel.
- Moment 5, 10101: een nul vergeten. 100100: de laatste 1 vergeten.
- Moment 6, ja: de leerling denkt dat elk talstelsel een plekstelsel is. Vraag: "Hoeveel is de X waard in IX en in XI?"

**Slide 16, 6 minuten: werkblad opdracht 2.**

- Doe 2a (6) voor op het bord; de klas zegt mee.
- Doe 2b (19) samen in tweetallen. Vraag wie vastloopt: "Welke kaart is de grootste die in 19 past?"
- De klas doet 2c (37) alleen. Daarna moment 5, en dan klik je.

## Zelfstandig werken

**Slide 18, 8 minuten.** Begin pas als moment 5 goed ging. De eerste twee minuten werkt iedereen alleen; loop eerst langs wie bij de wisbordjes twijfelde.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 3 | Omzetten, en Sam met de enen | in de les | a en b in de les |
| 4 | Bits en bytes | a tot en met c in de les | in de les, d thuis |
| 5 | Controleer met Python | huiswerk | huiswerk |
| 6 | Omzetten door te delen | | a en b in de les, c en d thuis |
| 7 | Romeins of binair | extra | extra |

Wat niet af is, is huiswerk. Vraag tijdens het rondlopen "Hoe controleer je dat?" Let vooral op twee fouten: de enen tellen in plaats van de waarden optellen, en de 0 van een dichte kaart vergeten.

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Zet 10110 om naar decimaal. (doel 1, antwoord: 22)
2. Zet 25 om naar binair. (doel 2, antwoord: 11001)
3. Wat is het grootste getal in één byte? Waarom? (doel 3, antwoord: 255, want 0 telt mee)
4. Wat snap je nog niet helemaal?

Na de les: noteer per vraag hoeveel procent het goed had. Heeft minder dan 80% vraag 2 goed, zet dan aan het begin van C4.2 eerst één getal samen om.

**Slide 20, 1 minuut.** Vooruitblik: "Probeer 11111010 10010101 zonder fout over te schrijven. Lastig, hè? Volgende les schrijf je het korter."

## Differentiatie havo/vwo

- **Havo:** omzetten met de kaarten tot 8 bits, en uitrekenen hoeveel getallen n bits geven. Opdracht 3c hoort bij de basis.
- **Vwo:** ook omzetten door te delen met `//` en `%`, met de uitleg waarom de resten de bits van rechts naar links geven (opdracht 6). En uitrekenen hoeveel bits een aantal mogelijkheden nodig heeft (opdracht 4d).
- **Sneller klaar:** opdracht 7, of de binaire escaperoom.
- **Meer steun nodig:** laat de leerling bij opdracht 3b de kaartenrij van opdracht 2 gebruiken.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Bit | bit | Eén 0 of één 1: een kaart die dicht of open ligt | De eerste 1 in 1011 | Het hele getal 1011 |
| Byte | byte | Acht bits bij elkaar | 10110011 | 1011 (vier bits) |
| Binair getal | binair getal | Een getal met alleen nullen en enen, waarbij de plek de waarde bepaalt | 1101, dat is 13 | 1101 als duizend honderd en één |
| Plekstelsel | plekstelsel | Een talstelsel waarin de plek de waarde van een cijfer bepaalt; het grondtal is het aantal cijfers | Decimaal en binair | Romeinse getallen: wel een talstelsel, maar elk teken heeft een vaste waarde |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het aantal enen bepaalt de waarde | Moment 1, A; opdracht 3c | Slide 9: noem bij elke kaart de waarde | 1000 is meer dan 0111 | [Herman e.a. (2011)](https://doi.org/10.1080/08993408.2011.611712), samenvatting (alleen de samenvatting gelezen) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Als je wilt: vier A4-bladen met 1, 2, 4 en 8 grote stippen, om voor de klas vast te houden.
- Slide 4 en 6 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- De binaire escaperoom (bovenaan deze les, bij Zelf proberen), op een telefoon of computer. Iedereen krijgt een ander lokaalnummer. Zet `?lokaal=22` achter het adres en de hele klas krijgt hetzelfde.
- Python (bijvoorbeeld Thonny) voor opdracht 5 en 6d, thuis.
