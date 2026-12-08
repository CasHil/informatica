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

Aanname over de buren: ik neem aan dat C4.5 (Beeld: pixels en kleur) uitlegt hoe een scherm kleuren mengt, wat een pixel is en wat 24 bits per pixel betekent. Daarom gebruik ik kleuren hier alleen als context om hex te oefenen: een kleurcode is drie bytes, elk als twee hextekens, en ik laat in de les niets zien over mengen of over pixels. Ik neem ook aan dat C4.3 de volgende les is en dat daar negatieve getallen en kommagetallen komen: de afsluiting van deze les kondigt dat aan.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een binair getal van acht bits **omzetten** naar hexadecimaal en andersom, door groepjes van vier bits apart om te zetten (toepassen). Je laat het zien door de groepjes van vier apart op te schrijven;
2. een hexadecimaal getal van twee tekens **omzetten** naar decimaal en andersom, met 16 keer het linkse teken plus het rechtse teken (andersom met `//` en `%` door 16) (toepassen). Je laat het zien door de berekening op te schrijven;
3. een kleurcode `#RRGGBB` **lezen** als drie bytes en de waarde van elk deel (0 tot en met 255) noemen (toepassen). Je laat het zien door voor een kleurcode de drie waarden op te schrijven.

Waarom dit ertoe doet: wie in informatica naar geheugen, bestanden, adressen of kleuren kijkt, ziet hex en geen nullen en enen. Hex is geen ander getal maar een kortere schrijfwijze die je zonder rekenen in bits kunt terugzetten.

De doelen komen op slide 7, na het ontdekken. Dat is een bewuste keuze: de leerlingen vinden zelf dat vier bits in één teken passen, daarna krijgt het een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over 1111, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | 24 bits laten overschrijven, laten verzinnen, groepjes van vier laten zien, naam geven | Schrijft over, verzint een kortschrift, reageert op de groepjes |
| 0:12 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 8, 9 | Toont de zestien tekens, wisbordvraag | Voorspelt, schrijft een letter |
| 0:17 | Uitleg stap 2 en voordoen | 10, 11 | Zet 10111100 om, wisbordvraag de andere kant op | Zegt de drie vragen mee, schrijft een letter |
| 0:23 | Uitleg stap 3 | 12, 13, 14 | Rekent 3F en 200 om, wisbordvraag | Voorspelt, zegt mee, schrijft een letter |
| 0:29 | Uitleg stap 4 | 15 | Bedient de kleurcode en vraagt om voorspellingen | Voorspelt, noemt de delen |
| 0:33 | Begeleide inoefening | 16 | 2a op het bord, 2b en 2c op wisbordje | Werkblad opdracht 2 |
| 0:38 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 4 minuten, waarin de klas de drie vragen meezegt.

De tijden tellen op tot 50 minuten: 3 + 9 + 1 + 4 + 6 + 6 + 4 + 5 + 8 + 4 = 50.

Loopt de les uit: laat op slide 15 de voorbeelden weg (alleen #FF8000 typen), kort het zelfstandig werken in tot opdracht 3a en 3c en maak opdracht 4 huiswerk. Controle 5 en vraag 3 van het exit-ticket blijven staan, zodat doel 3 gecontroleerd blijft. Controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C4.1: hoeveel is 1111 waard? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (15), want 8 + 4 + 2 + 1.
- Wie A (4) kiest, telt het aantal enen. De plek bepaalt de waarde.
- Wie B (8) kiest, kijkt alleen naar de kaart van 8.
- Wie D (16) kiest, haalt het aantal mogelijkheden door elkaar met het grootste getal.
- Vervolgvraag, mondeling: "Hoeveel verschillende groepjes van vier bits bestaan er?" 16, want 2 ** 4 (D1.4). Dat getal heb ik zo nodig bij het ontdekken.
- Tweede vraag, mondeling, uit D1.4: "Wat geven `200 // 16` en `200 % 16` in Python?" 12 en 8. Dat heb ik straks nodig bij slide 13. Wie het niet weet, hoort het antwoord van een buur en ik leg het op slide 13 nog eens uit.
- Was bij vraag 2 van het exit-ticket van C4.1 minder dan 80% goed, dan zet ik vóór de ophaalvraag eerst één getal samen met de klas om naar binair.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Vier bits passen in één teken, en er zijn zestien tekens nodig (zelf ontdekt) | Nog geen namen, geen tabel |
| 1 | 8 | De zestien tekens: 0 tot en met 9 en A tot en met F, met hun waarde | Geen kleine letters, geen `0x` |
| 2 | 10 | Omzetten tussen bits en hex gaat per groepje van vier, los van de rest | Geen decimaal |
| 3 | 12, 13 | Bij twee hextekens telt het linkse teken 16 keer; andersom met `//` en `%` door 16 | Geen drie of meer tekens (vwo, opdracht 6) |
| 4 | 15 | Een kleurcode `#RRGGBB` is drie bytes, elk twee hextekens | Niet hoe kleuren mengen, niet wat een pixel is |

**Verbinding:** op slide 6 zeg ik dat hex dezelfde waarde is als binair en decimaal (drie schrijfwijzen van één getal), en op slide 15 laat ik zien dat de 24 bits van slide 3 deze kleurcode zijn (van de opener naar de toepassing).

**Demo's.** Op slide 5 zegt de klas eerst wat ze zouden doen. Ze letten op de lengte van het resultaat en of je het kunt terugzetten, en een leerling verklaart waarom vier bits. Op slide 12 en 13 voorspelt de klas eerst (groter of kleiner), letten ze op het zestien keer, en verklaart een leerling waarom het linkse teken zwaarder telt. Op slide 15 voorspelt de klas wat `#FFFFFF` is, letten ze op de drie waarden naast de kleur, en verklaart een leerling waarom een kleurcode altijd zes tekens lang is.

Bewust niet in deze les: rekenen in hex (optellen, vermenigvuldigen), octaal, en de kleine letters die Python gebruikt (`0xc8`): dat staat alleen in opdracht 5.

**Ontdekken (slide 3 tot en met 6, 9 minuten).**

1. Slide 3 (2 minuten). De klas schrijft de 24 bits van het scherm over op het wisbordje, in 30 seconden. Daarna wisselen ze met hun tafelgenoot en controleren elkaar: hoeveel fouten? Waar gingen ze mis?
2. Slide 4 (3 minuten). Opdracht 1 op het werkblad, in tweetallen: schrijf dezelfde bits korter op, in een schrift dat je zelf verzint. De tafelgenoot moet het kunnen terugzetten. Ik luister naar de ideeën. Verwacht: groepjes met een eigen teken, of de bytes als gewoon getal (30 58 43). Dat tweede is een goed kortschrift, maar terugzetten kost rekenwerk uit C4.1.
3. Slide 5 (3 minuten). Ik laat de klas eerst zeggen wat ze verzonnen, dan klik ik: groepjes van vier, elk groepje als getal (1, 14, 3, 10, 2, 11), de getallen van 10 en meer zijn lastig (twee cijfers voor één groepje), dan één teken per groepje met de letters.
4. Slide 6 (1 minuut). Pas nu de naam: hexadecimaal.

Ik zeg tot slide 5, klik 4 niets over hex of letters. Vragen die helpen: "Waarom vier bits?" (er zijn dan 16 groepjes, precies zoveel tekens als je nodig hebt), "Wat gaat er mis bij 114310211?"

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** 10111100 omzetten naar hex. Ik zeg bij elk groepje dezelfde drie vragen, zodat de leerlingen het patroon horen: "Welke kaarten zijn open? Hoeveel is dat? Welk teken is dat?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik zet een streep in het midden: twee groepjes van vier bits. Ik begin rechts, en bij een byte komt het altijd precies uit." |
| 2 | "Eerste groepje: 1011. Welke kaarten zijn open? 8, 2 en 1. Hoeveel is dat? 11. Welk teken is dat? B." |
| 3 | "Tweede groepje: 1100. Open zijn 8 en 4. Dat is 12. Welk teken is 12? C. Dus 10111100 is BC. Een byte is altijd twee hextekens." |

Vanaf klik 3 zegt de klas de drie vragen mee.

**Slide 12, 3 minuten.** 3F omzetten naar decimaal. Ik laat eerst voorspellen: "Is 3F groter of kleiner dan 3 plus F?" Daarna één klik per denkstap:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Net als bij 3407 telt de plek links zwaarder. Hier is dat zestien keer, want één plek heeft zestien mogelijkheden. Links telt dus zestien keer, rechts één keer." |
| 2 | "Welk getal hoort bij de tekens? De 3 is 3 en de F is 15." |
| 3 | "Drie keer zestien is 48. Vijftien keer één is 15." |
| 4 | "48 plus 15 is 63. Controle met bits: 3F is 0011 1111, dat is 32 + 16 + 8 + 4 + 2 + 1, ook 63." |

**Slide 13, 2 minuten.** 200 omzetten naar hex. Dit zijn `//` en `%` uit D1.4: dezelfde twee tekens als bij minuten omzetten naar uren. Dit is geen programmeerles, maar de twee rekenregels behandel ik als code: ik loop ze één voor één na en zeg de waarden hardop. Haakt een leerling af, dan zet ik 200 om via bits (11001000, dus 1100 en 1000) en laat ik zien dat dat ook C8 geeft.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Hoe vaak past 16 in 200? `200 // 16` is 12. Dat wordt het linkse teken." |
| 2 | "Wat blijft over? `200 % 16` is 8. Dat wordt het rechtse teken." |
| 3 | "Welke tekens horen erbij? 12 is C, de 8 blijft 8." |
| 4 | "C8. Controle: 12 keer 16 is 192, plus 8 is 200." |

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Hoeveel is het teken E waard? | B (14) | 1, 2 | Terug naar slide 8, klik 2, klas telt hardop A tot F vanaf tien |
| 2 | 11 | Welke bits horen bij hex 3F? | A (00111111) | 1 | Nog één voorbeeld op het bord: A5 naar bits (1010 0101) |
| 3 | 14 | Zet A5 om naar decimaal | B (165) | 2 | Terug naar slide 12, klik 1 tot en met 4 met A5 |
| 4 | 16 | Zet 90 om naar hex (wisbordje, schrijven) | 5A | 2 | Samen nog eens `90 // 16` en `90 % 16` uitschrijven |
| 5 | 16 | Hoeveel groen zit er in #3C7A00? (wisbordje, schrijven) | 122 | 3 | Het middelste paar aanwijzen, dan 7A uitrekenen op het bord |

**Begeleide inoefening (slide 16, 5 minuten), werkblad opdracht 2.**

- 2a (10110011 naar hex): ik schrijf de groepjes op het bord, de klas zegt het mee (ik doe, jullie helpen). Antwoord B3.
- 2b (90 naar hex): in tweetallen (wij doen). Dan moment 4 op het wisbordje, daarna klik 1 voor het antwoord.
- 2c (het groene deel van #3C7A00): alleen (jij doet). Dan moment 5 op het wisbordje, daarna klik 2.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (5): de leerling telt de letters (E is de vijfde) en begint bij A is 1. Antwoord C (13): de leerling begint een te vroeg met tellen. Antwoord D (15): E en F door elkaar.
- Moment 2, antwoord B (11110011): de groepjes staan in de verkeerde volgorde. Antwoord C (00011111): de leerling schrijft 3 als 0001 en vergeet de kaart van 2. Antwoord D (00110001): F is gelezen als 1.
- Moment 3, antwoord A (105): de leerling zet 10 en 5 achter elkaar. De plek links is 16 keer, niet 10 keer. Antwoord C (15): de leerling telt A en 5 op. Antwoord D (255): de leerling denkt dat een teken met een letter altijd FF is.
- Moment 4, antwoord A5: de tekens staan omgedraaid. Antwoord 90: er is niets omgezet. Antwoord "5 10": het getal 10 is niet naar één teken omgezet.
- Moment 5, antwoord 3C of 60: de leerling kijkt naar het rode deel. Antwoord 7: de leerling leest alleen het eerste teken van het paar. Antwoord 10: de leerling leest de A van 7A alleen.

## Zelfstandig werken

**Slide 17, 8 minuten.** Begin pas als moment 4 en 5 goed gingen. Gingen ze niet goed, doe dan eerst 2b en 2c klassikaal en laat iedereen alleen opdracht 3a en 3c doen.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 3 en 4; vwo opdracht 3c, 3d, 4 en 6.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7, of opdracht 5 als de computer er al staat.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3a | vastzetting | Bits naar hex (havo 3 nummers, 1,5 minuut) | in de les | overslaan als opdracht 2 goed ging |
| 3b | vastzetting | Hex naar bits (havo 2 nummers, 1 minuut) | in de les | overslaan als opdracht 2 goed ging |
| 3c | vastzetting | Hex naar decimaal (havo 2 nummers, 1,5 minuut) | in de les | in de les (1,5 minuut) |
| 3d | vastzetting | Decimaal naar hex (havo 2 nummers, 1,5 minuut) | in de les | alle vier (2 minuten) |
| 4 | verdieping | Kleurcodes lezen: a (2 minuten), c (1 minuut), b en d (1 minuut); 4c is een synthese | 4a in de les, de rest huiswerk | 4a en 4c in de les, b en d huiswerk |
| 6 | verdieping | Drie hextekens, waarom zestien (a en b: 3 minuten) | geen | in de les |
| 5 | vastzetting | Python: `hex()` en `int(tekst, 16)`, vwo ook de functie `kleurcode` (5c is een synthese) | huiswerk | huiswerk |
| 7 | verdieping | Hex in het wild | extra | extra |

Haalbaarheid: havo doet 3a tot en met 3d met twee of drie nummers per onderdeel (ongeveer 5,5 minuten) en opdracht 4a (2 minuten); 4b, 4c en 4d zijn huiswerk. Vwo doet 3c en 3d (3,5 minuten), 4a en 4c (3 minuten) en 6a (1,5 minuut); 6b en 6c zijn huiswerk. Opdracht 5 vraagt een computer en is daarom voor beide routes huiswerk.

Huiswerk: havo ongeveer 12 minuten (4b, 4c, 4d en opdracht 5a en 5b), vwo ongeveer 20 minuten (4b, 4d, 6b, 6c en opdracht 5, inclusief 5c).

Wie bij moment 4 of 5 onder de balk bleef, werkt de eerste minuten met mij aan de makkelijkste opdracht (3a) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Hoe controleer je dat?" (terugrekenen), bij opdracht 4 en 6 "Wat is je volgende stap?". Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: de tekens van een omgezet paar omdraaien, en bij hex naar bits de nullen vooraan weglaten.

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Zet 11010100 om naar hex. (doel 1; antwoord: D4)
2. Zet 2F om naar decimaal. (doel 2; antwoord: 47)
3. Hoeveel rood zit er in #FF8000? (doel 3; antwoord: 255)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed (D4) … %, fout … %. Vraag 2: goed (47) … %, fout … %. Vraag 3: 255 … %, anders … %. Is minder dan 80% goed bij vraag 2, dan zet ik aan het begin van C4.3 eerst één hexgetal samen met de klas om naar decimaal, voordat ik de ophaalvraag stel.

Slide 19 is de vooruitblik (1 minuut): tot nu toe zijn alle getallen gehele getallen vanaf 0. Hoe schrijf je met alleen nullen en enen een getal onder nul? Dat is de volgende les, C4.3.

## Differentiatie havo/vwo

- **Havo:** omzetten tussen bits, hex en decimaal voor één byte (twee hextekens) en kleurcodes lezen. Per onderdeel van opdracht 3 twee of drie nummers.
- **Vwo:** daarnaast hex met drie tekens (opdracht 6), de reden dat het er zestien zijn en waarom groepjes van drie of vijf bits slecht bij bytes passen, en de functie `kleurcode` in Python (opdracht 5c) met `//` en `%`.
- **Sneller klaar (beide):** opdracht 7, hex in het wild, en opdracht 5 als de computer er al staat.
- **Meer steun nodig:** opdracht 2 heeft de tabel met de zestien tekens bovenaan en mag bij 3a tot en met 3d ernaast worden gebruikt. Wie vastloopt bij `//` en `%` zet eerst om naar bits en dan per groepje naar hex.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Hexadecimaal | hexadecimaal (kort: hex) | Een schrijfwijze met zestien tekens, waarbij één teken vier bits is | B3 voor 10110011 | Een andere waarde dan het binaire getal |
| Teken | teken | Eén van de zestien tekens 0 tot en met 9 en A tot en met F | E (dat is 14) | E5 (twee tekens) |
| Kleurcode | kleurcode | `#RRGGBB`: drie bytes, elk als twee hextekens | #3C7A00 | #3C7A0 (vijf tekens) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een hexgetal is een ander soort getal | "Is 1F hetzelfde als 31?" | Op slide 6 zeggen: dezelfde waarde, een andere schrijfwijze | Het is dezelfde waarde, net als 1101 en 13 | Hypothese |
| De plek links telt tien keer | Antwoord A bij moment 3 (105) | Op slide 12 eerst laten voorspellen en zeggen dat één plek zestien mogelijkheden heeft | Slide 12: zestien keer, want één plek heeft zestien mogelijkheden | Hypothese |
| A is 1, B is 2 | Antwoord A bij moment 1 | Op slide 8 eerst de cijfers 0 tot en met 9 laten tellen, dan pas de letters | Slide 8, klik 2: A is 10, want de cijfers 0 tot en met 9 zijn op | Hypothese |
| Een teken is dezelfde 4 bits, de volgorde doet er niet toe | Antwoord B bij moment 2 | Zeggen dat het eerste teken de eerste vier bits is | Elk teken heeft zijn eigen plek, links blijft links | Hypothese |
| Hex is korter omdat het kleiner is | Zegt "het getal wordt kleiner" | Zeggen: de schrijfwijze is korter, het getal blijft gelijk | Het getal blijft gelijk, alleen de schrijfwijze is korter | Hypothese |
| Bij 0F kun je de nul weglaten | Schrijft F voor 0F, of 1111 voor 00001111 | Zeggen: een byte is altijd twee tekens | Een byte is altijd twee tekens, acht bits | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C4.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 5, mag thuis. Doel: de omzettingen van doel 2 controleren.
- Slide 15 is interactief (typ een code, of kies een voorbeeld; het dient doel 3) en hangt niet aan het kliknummer. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. Slide 5, 8, 10, 12 en 13 hangen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- De kleuren in het vlak op slide 15 zijn de gegevens zelf (de kleur die de code aangeeft), geen versiering. Doel: de waarden van een kleurcode (doel 3) aan een kleur koppelen.
- `hex()` en `int(tekst, 16)` werken in elke Python 3. Er staan geen foutmeldingen in deze les.
