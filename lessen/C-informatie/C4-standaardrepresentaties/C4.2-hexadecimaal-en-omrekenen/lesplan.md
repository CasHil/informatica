# Lesplan C4.2: Hexadecimaal en omrekenen

| | |
| --- | --- |
| **Code** | C4.2 |
| **Domein** | C Informatie, subdomein C4 Standaardrepresentaties |
| **Eindtermen** | C4 (standaardrepresentaties van getallen gebruiken en aan elkaar relateren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C4.1 Tellen met twee cijfers |
| **Volgende les** | C4.3 Negatieve getallen en kommagetallen |
| **Voorkennis** | binair, bit, byte en de kaarten 8, 4, 2, 1 (C4.1), `//` en `%` (D1.4), een tekst als rij tekens met een index (D1.15, alleen opdracht 5c) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een byte **omzetten** van binair naar hexadecimaal en terug, per groepje van vier bits (toepassen). Je laat het zien door de groepjes apart op te schrijven.
2. een hexadecimaal getal van twee tekens **omzetten** naar decimaal en terug (toepassen). Je laat het zien door de berekening op te schrijven: 16 keer het linkse teken plus het rechtse, of `// 16` en `% 16`.
3. een kleurcode `#RRGGBB` **lezen** als drie bytes (toepassen). Je laat het zien door de waarden van rood, groen en blauw op te schrijven.

De doelen komen pas op slide 7: de klas vindt eerst zelf dat vier bits in één teken passen.

Kleuren zijn hier alleen een context om hex te oefenen. Hoe een scherm kleuren mengt, komt in C4.4.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over 1111 | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 6 | 24 bits overschrijven, een korter schrift laten bedenken | Schrijft over, bedenkt een schrift |
| 0:12 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: zestien tekens | 8 en 9 | Toont de tekens, wisbordvraag | Schrijft een letter op |
| 0:17 | Voordoen: bits naar hex | 10 en 11 | Zet 10111100 om, wisbordvraag | Zegt de drie vragen mee |
| 0:23 | Uitleg: hex en decimaal | 12 tot 14 | Rekent 3F en 200 om, wisbordvraag | Voorspelt, zegt mee |
| 0:29 | Uitleg: kleurcodes | 15 | Typt kleurcodes, laat voorspellen | Noemt rood, groen en blauw |
| 0:33 | Begeleide inoefening | 16 | Doet 2a voor | Werkblad opdracht 2 |
| 0:38 | Zelfstandig werken | 17 | Loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 4 minuten, en de klas zegt de drie vragen mee.

> **Loopt de les uit?** Typ op slide 15 alleen #FF8000. Laat bij het zelfstandig werken alleen opdracht 3a en 3c maken; opdracht 4 wordt huiswerk. Sla moment 6 en 7 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Hoeveel is 1111 waard? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (15), want 8 + 4 + 2 + 1.
- A (4): de leerling telt de enen.
- B (8): de leerling kijkt alleen naar de kaart van 8.
- D (16): de leerling haalt het aantal getallen en het grootste getal door elkaar.

Vraag daarna mondeling: "Hoeveel groepjes van vier bits bestaan er?" (16) en "Wat geven `200 // 16` en `200 % 16`?" (12 en 8). Allebei heb je straks nodig.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Vier bits passen in één teken; je hebt zestien tekens nodig | Namen, de tabel |
| 1 | 8 | De tekens 0 tot en met 9 en A tot en met F | Kleine letters, `0x` |
| 2 | 10 | Bits naar hex gaat per groepje van vier | Decimaal |
| 3 | 12 en 13 | Het linkse teken telt 16 keer; terug met `// 16` en `% 16` | Drie of meer tekens (vwo, opdracht 6) |
| 4 | 15 | Een kleurcode is drie bytes, elk twee hextekens | Kleuren mengen, pixels (C4.4) |

**Slides 3 tot 6, 9 minuten.** Zeg tot slide 5, klik 4, niets over hex of letters.

1. Slide 3, 2 minuten: de klas schrijft de 24 bits in 30 seconden over. Tafelgenoten controleren elkaar: hoeveel fouten?
2. Slide 4, 3 minuten: tweetallen maken werkblad opdracht 1a. Verwacht groepjes met een eigen teken, of bytes als gewone getallen (31 29 82).
3. Slide 5, 3 minuten: laat eerst zeggen wat ze bedachten. Klik dan: groepjes van vier, elk groepje als getal, de getallen van 10 en meer hebben twee cijfers, dan één teken per groepje.
4. Slide 6, 1 minuut: geef de naam hexadecimaal, kort hex. Zeg erbij: "Het is hetzelfde getal, alleen korter geschreven."

Helpende vragen: "Waarom vier bits?" en "Wat gaat er mis bij 11511352?"

**Slide 15, 4 minuten.** Vraag eerst: "Wat is #FFFFFF?" Typ het: alles op 255. Daarna #000000 (zwart) en #F2B705 (zonnebloem: 242, 183, 5). Zeg: "De 24 bits van het begin van de les zijn de kleurcode 1F1D52: de kleur van deze slides." Vraag: "Waarom is een kleurcode altijd zes tekens lang?" Sluit af met moment 5 op het wisbordje: "Is `#3C7A0` een geldige kleurcode, ja of nee?" (Nee: een kleurcode heeft altijd zes tekens, twee per byte.)

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** 10111100 omzetten. Stel bij elk groepje dezelfde drie vragen: "Welke kaarten zijn open? Hoeveel is dat? Welk teken is dat?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik zet een streep in het midden: twee groepjes van vier." |
| 2 | "1011: open zijn 8, 2 en 1. Dat is 11. Het teken is B." |
| 3 | "1100: open zijn 8 en 4. Dat is 12, het teken C. Dus BC." |

Vanaf klik 3 zegt de klas de drie vragen mee. Sluit af met moment 2 op het wisbordje: "Is `BC` een ander getal dan `10111100`, ja of nee?" (Nee: hetzelfde getal, korter geschreven.)

**Slide 12, 3 minuten.** 3F naar decimaal. Vraag eerst: "Is 3F groter of kleiner dan 3 plus F?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Links telt zestien keer, want één plek heeft zestien mogelijkheden." |
| 2 | "De 3 is 3 en de F is 15." |
| 3 | "Drie keer zestien is 48, plus 15." |
| 4 | "Samen 63. Met bits: 0011 1111, ook 63." |

**Slide 13, 2 minuten.** 200 naar hex. Noem bij elke klik de waarde hardop.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Hoe vaak past 16 in 200? `200 // 16` is 12: het linkse teken." |
| 2 | "Wat blijft er over? `200 % 16` is 8: het rechtse teken." |
| 3 | "12 is C, en 8 blijft 8." |
| 4 | "C8. Controle: 12 keer 16 is 192, plus 8 is 200." |

Haakt iemand af, zet 200 dan om via bits: 1100 1000, ook C8.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Hoeveel is het teken E waard? | B (14) | 1 en 2 | Terug naar slide 8; tel vanaf tien hardop A tot F |
| 2 | 10 | Is `BC` een ander getal dan `10111100`, ja of nee? | Nee | 1 | Zet 188, `10111100` en `BC` naast elkaar op het bord |
| 3 | 11 | Welke bits horen bij 3F? | A (00111111) | 1 | Zet A5 samen om naar bits |
| 4 | 14 | Zet A5 om naar decimaal | B (165) | 2 | Slide 12 nog eens met A5 |
| 5 | 15 | Is `#3C7A0` een geldige kleurcode, ja of nee? | Nee | 3 | Tel de tekens per kleur: rood, groen, blauw zijn elk twee tekens |
| 6 | 16 | Zet 90 om naar hex (opdracht 2b) | 5A | 2 | Schrijf `90 // 16` en `90 % 16` samen uit |
| 7 | 16 | Hoeveel groen zit er in #3C7A00? (opdracht 2c) | 122 | 3 | Wijs het middelste paar aan, reken 7A uit |

Wat een fout antwoord betekent:

- Moment 1, A (5): de leerling begint bij A = 1. C (13) of D (15): een letter verschoven.
- Moment 2, ja: de leerling denkt dat hex een ander soort getal is. Vraag: "Welk decimaal getal zijn ze allebei?"
- Moment 3, B: de groepjes omgedraaid. C: 3 als 0001 geschreven. D: F gelezen als 1.
- Moment 4, A (105): de leerling zet 10 en 5 achter elkaar; links telt 16 keer, niet 10. C (15): A en 5 opgeteld. D (255): de leerling denkt dat een letter altijd FF is.
- Moment 5, ja: de leerling laat een nul vooraan weg. Vraag: "Hoeveel hextekens heeft één byte?"
- Moment 6, A5: omgedraaid. "5 10": 10 niet omgezet naar één teken.
- Moment 7, 3C of 60: het rode deel. 7: alleen het eerste teken.

**Slide 16, 5 minuten: werkblad opdracht 2.**

- Doe 2a voor op het bord: B3. De klas zegt mee.
- Tweetallen doen 2b. Vraag wie vastloopt: "Hoe vaak past 16 in 90, en wat blijft er over?" Daarna moment 6, en klik 1.
- De klas doet 2c alleen. Daarna moment 7, en klik 2.

## Zelfstandig werken

**Slide 17, 8 minuten.** Begin pas als moment 6 en 7 goed gingen. De eerste twee minuten werkt iedereen alleen; loop eerst langs wie bij de wisbordjes twijfelde.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 3 | Omzetten | de nummers op het werkblad | c en d helemaal |
| 4 | Kleurcodes lezen | a in de les, de rest thuis | a en c in de les, b en d thuis |
| 5 | Controleer met Python | a en b thuis | thuis, ook c |
| 6 | Waarom zestien? | | a in de les, de rest thuis |
| 7 | Hex in het wild | extra | extra |

Wat niet af is, is huiswerk. Vraag tijdens het rondlopen "Hoe controleer je dat?" Let vooral op omgedraaide tekens en weggelaten nullen vooraan.

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Zet 11010100 om naar hex. (doel 1, antwoord: D4)
2. Zet 2F om naar decimaal. (doel 2, antwoord: 47)
3. Hoeveel rood zit er in #FF8000? (doel 3, antwoord: 255)
4. Wat snap je nog niet helemaal?

Na de les: noteer per vraag hoeveel procent het goed had. Heeft minder dan 80% vraag 2 goed, zet dan aan het begin van C4.3 eerst samen één hexgetal om naar decimaal.

**Slide 19, 1 minuut.** Vooruitblik: "Tot nu toe waren alle getallen 0 of groter. Hoe schrijf je met nullen en enen een getal onder nul?"

## Differentiatie havo/vwo

- **Havo:** omzetten tussen bits, hex en decimaal voor één byte, en kleurcodes lezen.
- **Vwo:** ook drie hextekens, waarom het er zestien zijn, en de functie `kleurcode` in Python met `//` en `%` (opdracht 5c en 6).
- **Sneller klaar:** opdracht 7, of opdracht 5 als er een computer is.
- **Meer steun nodig:** laat de leerling bij `//` en `%` eerst omzetten naar bits en dan per groepje naar hex.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Hexadecimaal | hexadecimaal (kort: hex) | Een schrijfwijze met zestien tekens; één teken is vier bits | B3 voor 10110011 | Een ander getal dan het binaire |
| Teken | teken | Een van de zestien tekens 0 tot en met 9 en A tot en met F | E (dat is 14) | E5 (twee tekens) |
| Kleurcode | kleurcode | `#RRGGBB`: drie bytes, elk twee hextekens | #3C7A00 | #3C7A0 (vijf tekens) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Hex is een ander soort getal | Moment 2, ja | Slide 6: dezelfde waarde, korter geschreven | Net als 1101 en 13 | hypothese |
| De plek links telt tien keer | Moment 4, A | Slide 12: eerst voorspellen | Eén plek heeft zestien mogelijkheden | hypothese |
| A is 1, B is 2 | Moment 1, A | Slide 8: eerst 0 tot en met 9 tellen | A is 10, want de cijfers zijn op | hypothese |
| De volgorde van de tekens doet er niet toe | Moment 3, B | Het eerste teken is de eerste vier bits | Links blijft links | hypothese |
| Hex is korter omdat het getal kleiner is | "Het getal wordt kleiner" | Zeg: de schrijfwijze is korter | Het getal blijft gelijk | hypothese |
| De nul in 0F mag weg | Moment 5, ja; F voor 0F | Een byte is altijd twee tekens | Een byte is altijd acht bits, twee tekens | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Slide 15 is interactief: je typt een kleurcode. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- Python (bijvoorbeeld Thonny) voor opdracht 5, thuis.
