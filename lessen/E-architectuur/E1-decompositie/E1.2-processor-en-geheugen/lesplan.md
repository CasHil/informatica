# Lesplan E1.2: Processor en geheugen

Jij bewaart vier getallen in dichte kluisjes, je klas moet ze optellen. De leerlingen zijn de processor: ze hebben twee handen, in elke hand past één getal en ze mogen alleen iets vragen. Wie vaag vraagt, krijgt niets. Zo ontdekken ze waarom elk vakje in het geheugen een adres heeft. Daarna voeren ze opdrachten uit en voorspellen ze wat je kwijt bent als de stroom uitvalt.

| | |
| --- | --- |
| **Code** | E1.2 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de lagen fysiek, logisch en toepassing, hun componenten en de interactie daartussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.1 Een computer in lagen: van app tot chip |
| **Volgende les** | E1.3 Hoe een processor je programma uitvoert |
| **Voorkennis** | de drie lagen: fysieke laag, logische laag, toepassingslaag (E1.1); een variabele is een vakje in het geheugen (D1.2, [lesplan](../../../D-programmeren/D1-ontwikkelen/D1.2-variabelen/lesplan.md)); een byte is acht bits en bewaart een getal van 0 tot en met 255 (C4.1, [lesplan](../../../C-informatie/C4-standaardrepresentaties/C4.1-tellen-met-twee-cijfers/lesplan.md)); een lijst en zijn index (D1.13) |

Vandaag blijft de klas in de fysieke laag. In D1.2 had een vakje in het geheugen een naam; deze les laat zien dat het geheugen zelf alleen nummers kent. E1.3 bouwt verder op LEES, SCHRIJF en rekenen in de processor.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **beschrijven** wat de processor, het werkgeheugen en de opslag doen (begrijpen). Je laat het zien door per onderdeel één taak op te schrijven.
2. opdrachten met een adres en een inhoud (LEES, SCHRIJF, rekenen in de processor) **uitvoeren** en zeggen wat er daarna in het geheugen staat (toepassen). Je laat het zien door na elke opdracht A, B en het geheugen op te schrijven.
3. **voorspellen** wat er verdwijnt en wat blijft als de stroom uitvalt (toepassen). Je laat het zien door te noemen wat je kwijt bent en wat de opslag nog heeft.

De doelen komen pas op slide 6, na het kluisjesspel: de klas ontdekt eerst zelf hoe je met een geheugen praat.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de lagen | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Speelt het geheugen bij de kluisjes | Schrijft in tweetallen vragen op (opdracht 1) |
| 0:12 | Uitleg: adres en inhoud | 5 | Geeft de twee namen | Zegt het in eigen woorden |
| 0:14 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:15 | Controle van begrip | 7 | Wisbordvraag: adres of inhoud? | Schrijft een letter op |
| 0:17 | Voordoen | 8 | Rekent 7 + 5 voor met processor en geheugen | Voorspelt, zegt per klik wat er gebeurt |
| 0:22 | Controle van begrip | 9 | Wisbordvraag over lezen | Schrijft een letter op |
| 0:24 | Uitleg: werkgeheugen en opslag | 10 en 11 | Laat de stroom uitvallen, wisbordvraag | Voorspelt wat blijft |
| 0:29 | Begeleide inoefening | 12 en 13 | Doet regel 1 en 2 voor, laat dan los | Werkblad opdracht 2 |
| 0:35 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten, en de klas zegt per klik wat er gebeurt.

> **Loopt de les uit?** Doe regel 5 tot en met 7 van opdracht 2 klassikaal. Laat opdracht 3 (havo) of 5 (vwo) vervallen. Sla controle 2, 3 en 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** In welke laag zit het werkgeheugen? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (de fysieke laag).
- B: de leerling rekent het geheugen tot de software. Het geheugen is een chip.
- C: de leerling verwart wat in het geheugen staat met het geheugen zelf.
- D: vraag "Kun je het aanraken?" Heeft minder dan 80% het goed, herhaal dan in één minuut de stapel van E1.1.

Vraag daarna mondeling: "Welke index heeft het eerste element van een lijst?" Nul. Dat heb je straks nodig: het eerste vakje heeft adres 0.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Het geheugen kent alleen nummers; je vraagt één vakje per keer | Namen |
| 1 | 5 | Het nummer heet adres, het getal erin inhoud | Hoe Python namen aan adressen koppelt |
| 2 | 8 | De processor rekent in eigen vakjes en praat met het geheugen via LEES en SCHRIJF | Waar de opdrachten vandaan komen (E1.3) |
| 3 | 10 | Werkgeheugen is snel en vergeet, opslag is trager en onthoudt | Hoe een SSD werkt, cache |

**Slides 3 en 4, 9 minuten.** Jij speelt het geheugen met de kluisjes op slide 4.

1. Zeg de regels: "Jij bent de processor, ik ben het geheugen. Je mag mij alleen getallen vragen; ik zeg niets uit mezelf. In elke hand past één getal. Rekenen doe je zelf."
2. De opdracht staat op slide 4: tel kluisje 0 tot en met 3 op en bewaar het totaal in kluisje 9. Tweetallen schrijven in drie minuten hun vragen op (opdracht 1). Zeg alleen: "Hoe weet ik welk getal je bedoelt?"
3. Een tweetal leest zijn vragen voor en jij voert ze uit: LEES is op een kluisje klikken, SCHRIJF is de knop, een getal en kluisje 9. De getallen zijn 14, 9, 23 en 6; het totaal is 52.
4. Vraag: "Hoe wist ik welk getal je wilde?" (het nummer) "Hoeveel vragen had je nodig?" (vijf) "Hoe hield je het tussentotaal vast?" (in een hand of op papier).

Gebruik tot slide 5 de woorden adres, inhoud en register niet.

**Slide 5, 2 minuten.** Geef de namen: het nummer is het **adres**, het getal erin de **inhoud**. Zeg erbij: "In D1.2 gaf Python een vakje een naam, zoals `x`. Het geheugen zelf kent alleen nummers. Bij een lijst heet dat nummer de index." Eén vakje bewaart één byte: een getal van 0 tot en met 255.

**Slides 10 en 11, 5 minuten.** Klik 1: Word gaat als kopie van de opslag naar het werkgeheugen. Klik 2: het verslag ook. Klik 3: de nieuwe alinea staat alleen in het werkgeheugen. Vraag voor klik 4: "Wat is er na de stroomuitval nog?" Zeg erbij dat winkels de opslag vaak "geheugen" noemen; in dit vak zeg je werkgeheugen of opslag.

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Reken 7 + 5 uit en bewaar de uitkomst op adres 6. Vraag voor klik 2: "Wat komt er terug uit vakje 3?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "De processor heeft zelf twee vakjes, A en B. Dat zijn registers: razendsnel, maar er passen er maar een paar." |
| 1 | "LEES 3. Ik stuur het adres 3 naar het geheugen." |
| 2 | "Het geheugen stuurt de inhoud terug: 7. Die staat nu in A. In vakje 3 staat nog steeds 7: lezen maakt niets kapot." |
| 3 | "LEES 4. Weer een adres naar het geheugen." |
| 4 | "5 komt terug in B. Het geheugen heeft niets gerekend." |
| 5 | "A = A + B. Dit doet de processor zelf; er gaat niets naar het geheugen. In A staat 12." |
| 6 | "SCHRIJF A naar 6. Nu stuur ik twee dingen: het adres en de inhoud." |
| 7 | "Vakje 6 is overschreven: de oude 9 is weg. Schrijven wist wat er stond, lezen niet." |

Zeg steeds dezelfde zin: bij lezen "Ik zeg een adres, ik krijg een inhoud", bij schrijven "Ik zeg een adres en een inhoud". Laat na klik 7 een leerling uitleggen waarom lezen niets verandert en schrijven wel.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | LEES 3 geeft 7. Wat is die 3? | B (het adres) | 2 | "LEES 5 geeft 1. Wat is 5, wat is 1?" |
| 1b | 7 | Is de 7 die je terugkrijgt een voorbeeld van een adres? (ja of nee) | Nee | 2 | Vraag: "Wat zei je tegen het geheugen, en wat kreeg je terug?" |
| 2 | 9 | Wat staat na LEES 3 in vakje 3? | C (nog steeds 7) | 2 | Klik 1 en 2 van slide 8 nog eens |
| 3 | 11 | De stroom valt uit. Wat ben je kwijt? | D (wat je niet had opgeslagen) | 1 en 3 | Terug naar slide 10, klik 3 |
| 3b | 11 | Is de SSD van je laptop een voorbeeld van werkgeheugen? (ja of nee) | Nee | 1 | Herhaal: de SSD is opslag en onthoudt; werkgeheugen vergeet |
| 4 | 13 | Wat staat op adres 6 na afloop? | A (7) | 2 | Maak de tabel samen af, regel voor regel |

Wat een fout antwoord betekent:

- Moment 1, A: adres en inhoud omgedraaid. Terug naar slide 5: "Het nummer eronder is het adres."
- Moment 1b, ja: de leerling ziet adres en inhoud als hetzelfde soort getal.
- Moment 1, C: de leerling denkt dat er gerekend wordt. Het geheugen zoekt alleen een vakje.
- Moment 2, A of B: de leerling denkt dat lezen het getal weghaalt. Alleen SCHRIJF overschrijft.
- Moment 3, A: de leerling kent maar één soort geheugen. B: de leerling denkt dat ook de opslag leeg is. C: Word staat in de opslag en komt bij de volgende start terug.
- Moment 3b, ja: de leerling noemt alles "geheugen" en ziet het verschil niet.
- Moment 4, B (5): de laatste SCHRIJF vergeten. C (4): B genomen in plaats van A. D (11): de eerste SCHRIJF genomen.

Vraag na moment 3 mondeling: "Welk onderdeel rekende, welk bewaarde tijdelijk, welk bewaarde blijvend?" (doel 1).

**Slide 12, 5 minuten: werkblad opdracht 2.** Het programma staat op de slide.

1. Doe regel 1 en 2 voor: "LEES 1: op adres 1 staat 9, dus A is 9. LEES 2: op adres 2 staat 2, dus B is 2."
2. Regel 3 en 4 samen: de klas zegt A na regel 3 (11) en wat er op adres 3 komt (11). Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
3. Regel 5 tot en met 7 alleen. Daarna moment 4.

## Zelfstandig werken

**Slide 14, 10 minuten.** Begin pas als moment 3 en 4 goed gingen.

De slide zegt het al: havo maakt opdracht 3 en 4, vwo opdracht 4 en 5. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 6 (a en c kunnen op papier); die is voor iedereen huiswerk, want er is een computer met Python voor nodig.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Jij bent de processor | samen | samen |
| 2 | Een programma uitvoeren | samen | samen |
| 3 | Welk onderdeel? | in de les | overslaan |
| 4 | Een tweede programma uitvoeren en aanpassen | in de les | in de les |
| 5 | Twee getallen omwisselen, waarom niet alles snel | extra | in de les |
| 6 | Het geheugen in Python | huiswerk | huiswerk |

Wie bij moment 3 of 4 fout had, begint met jou aan opdracht 4. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 3) of "Hoe controleer je dat?" (opdracht 4).

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Wat doet de processor, het werkgeheugen en de opslag? (doel 1)
2. LEES 2 naar A (op adres 2 staat 8), A = A + A, SCHRIJF A naar 5. Wat staat op adres 5? (doel 2, antwoord 16)
3. Je typt een verslag en de stroom valt uit. Wat is weg? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les: vraag 2: 16 … %, 8 … %, 4 … %, anders … %. Wie 8 schrijft, mist de optelling; wie 4 schrijft, verdubbelt het adres. Heeft minder dan 80% vraag 2 goed, doe dan aan het begin van E1.3 één extra reeks van drie opdrachten op het bord.

**Slide 16.** Vooruitblik: vandaag gaf jij de opdrachten. Een echte processor haalt ze zelf uit het geheugen. In E1.3 speelt de klas die processor.

## Differentiatie havo/vwo

- **Havo:** de onderdelen herkennen (opdracht 3) en programma's met LEES, SCHRIJF en rekenen uitvoeren (opdracht 2 en 4).
- **Vwo:** in opdracht 5 zelf een programma schrijven (omwisselen lukt alleen als je een van de getallen even ergens anders bewaart) en redeneren waarom niet alles snel geheugen is.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** doe opdracht 2 nog eens samen; leg bij opdracht 3 de drie onderdelen met hun taak op een kaartje.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Adres | adres | Het nummer dat je tegen het geheugen zegt | 3 in "LEES 3" | De 7 die je terugkrijgt |
| Inhoud | inhoud | Het getal dat in een vakje staat | 7 in vakje 3 | Het nummer van het vakje |
| Werkgeheugen | werkgeheugen | Snel geheugen voor wat nu gebruikt wordt, leeg zonder stroom | De kopie van Word die draait | De SSD (dat is opslag) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Geheugen is één ding (werkgeheugen en opslag zijn hetzelfde) | Moment 3, A of B | Zeg altijd werkgeheugen of opslag | Slide 10: het een vergeet, het ander onthoudt | [Kyriakou e.a. (2022)](https://doi.org/10.5220/0011084000003182), §3.7 en tabel 2, nr. 1 |
| Een programma draait vanuit de opslag (de schijf kan het werkgeheugen vervangen) | "Word werkt op de schijf" | Laat klik 1 van slide 10 voorspellen | Slide 10, klik 1: er gaat een kopie naar het werkgeheugen | [Kyriakou e.a. (2022)](https://doi.org/10.5220/0011084000003182), §3.7: 57% en 23% van de studenten in twee studiejaren |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- De kluisjes op slide 4 bedien je zelf; **Opnieuw** zet alles terug. Op slide 8 en 10 klik je per stap; terugklikken werkt ook.
- Geen computer nodig in de les. Opdracht 6 (huiswerk) vraagt Python, bijvoorbeeld Thonny.
