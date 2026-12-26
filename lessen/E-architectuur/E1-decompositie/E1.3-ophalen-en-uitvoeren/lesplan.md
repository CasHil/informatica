# Lesplan E1.3: Hoe een processor je programma uitvoert

De ene leerling is het geheugen, met een blad vol genummerde cellen. De ander is de processor en mag niet meekijken. Samen voeren ze een programma uit dat zelf ook in die cellen staat. Halverwege merken ze dat de processor moet onthouden waar hij gebleven is. Daarna noemen de leerlingen de drie stappen die een processor steeds herhaalt en voorspellen ze wat een sprong doet.

| | |
| --- | --- |
| **Code** | E1.3 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de lagen fysiek, logisch en toepassing, hun componenten en de interactie daartussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.2 Processor en geheugen |
| **Volgende les** | E1.4 Wat doet het besturingssysteem? |
| **Voorkennis** | de fysieke laag (E1.1); adres, inhoud, LEES, SCHRIJF, registers A en B, werkgeheugen en opslag (E1.2, [lesplan](../E1.2-processor-en-geheugen/lesplan.md)); een variabele is een vakje in het geheugen (D1.2, [lesplan](../../../D-programmeren/D1-ontwikkelen/D1.2-variabelen/lesplan.md)); `if`, `elif` en `while` (D1.5 tot en met D1.7) en lijsten met index (D1.13) voor het huiswerk (opdracht 6; daar staat een lijst in een lijst, uitgelegd op het werkblad) en vwo-opdracht 5 |

E1.2 eindigde met "een echte processor haalt zijn opdrachten uit het geheugen"; deze les maakt dat waar. De oefenmachine heeft één rekenvakje (A), terwijl E1.2 er twee had; zeg dat bij slide 4. LAAD is "LEES naar A", BEWAAR is "SCHRIJF A naar". Over echte processors zeg je alleen dat ze hetzelfde principe volgen.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de stappen ophalen, decoderen en uitvoeren in de goede volgorde **noemen** en zeggen wat de teller doet (begrijpen). Je laat het zien door de drie stappen op te schrijven en te zeggen wat de teller doet.
2. een programma van de oefenmachine **uitvoeren** (toepassen). Je laat het zien door bij elke opdracht op te schrijven wat A, de teller en het geheugen worden.
3. **voorspellen** wat een sprong met de teller doet en wat er daarna wordt uitgevoerd (toepassen). Je laat het zien door op te schrijven uit welke cel de volgende opdracht komt.

De doelen komen pas op slide 8, na het spel: de klas heeft de drie stappen dan zelf gedaan.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over SCHRIJF | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Legt het spel uit, loopt rond | Speelt in tweetallen de processor (opdracht 1) |
| 0:13 | Uitleg: teller en drie stappen | 6 en 7 | Vraagt wat ze bijhielden, geeft de namen | Zegt wat hij deed |
| 0:17 | Leerdoelen | 8 | Noemt de drie doelen | Luistert |
| 0:18 | Controle van begrip | 9 | Wisbordvraag over de volgorde | Schrijft een letter op |
| 0:20 | Voordoen | 10 | Voert het programma uit, denkt hardop | Voorspelt de teller |
| 0:25 | Controle van begrip | 11 | Wisbordvraag over de teller | Schrijft een letter op |
| 0:27 | Begeleide inoefening | 12 tot 14 | Doet de sprong voor, laat dan los | Werkblad opdracht 2 |
| 0:35 | Uitleg: Von Neumann | 15 | Laat de onderdelen en de bus zien | Zegt waar programma en getallen staan |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 5 minuten, en de klas voorspelt bij elke opdracht de teller.

> **Loopt de les uit?** Laat ronde 2 van het spel vallen (3 minuten winst). Laat opdracht 3 (havo) of 5 (vwo) vervallen. Sla controle 2 en 4, slide 15 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** A is 9. Wat doet SCHRIJF A naar 4? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (zet 9 op adres 4).
- A: lezen en schrijven omgedraaid.
- C: de leerling rekent met het adres. 4 is een adres, geen getal om mee te rekenen.
- D: de leerling denkt dat schrijven A leegmaakt.

Vraag daarna: "Vorige les gaf ik de opdrachten. Een echte processor krijgt ze niet van mij. Van wie dan?" En uit D1.7: "Wanneer stopt een `while`-lus?" Dat heb je nodig bij STOP en opdracht 5.

Had minder dan 80% vraag 2 van het exit-ticket van E1.2 goed, doe dan eerst op het bord: LEES 1 naar A (op adres 1 staat 3), A = A + A, SCHRIJF A naar 4. Wat staat er op adres 4? (6)

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | De opdrachten staan zelf in het geheugen; je vraagt ze één voor één op | Namen |
| 1 | 6 | De processor houdt A en de teller bij | Hoe de teller in de chip zit |
| 2 | 7 | Elke opdracht gaat in drie stappen: ophalen, decoderen, uitvoeren | Kloksnelheid, meerdere kernen |
| 3 | 12 | SPRING zet de teller ergens anders en slaat zo opdrachten over | Voorwaardelijke sprongen (alleen opdracht 5) |
| 4 | 15 | Programma en gegevens staan in één geheugen, alles gaat over één bus | Cache |

**Slides 3 tot 5, 10 minuten.**

1. Slide 3: zeg de regels. "De een is de processor, de ander het geheugen. Het geheugen houdt een geheugenblad vast; de processor mag dat niet zien. De processor mag maar twee dingen vragen: 'Wat staat er in cel 5?' en 'Zet dit getal in cel 5.' Het programma begint in cel 0. Ga door tot STOP."
2. Slide 4: lees de zes opdrachten voor. Zeg: "Een cel is wat we vorige les een vakje noemden. Deze machine heeft maar één rekenvakje, A, en dat begint op 0." Over SPRING: "Die hebben we later nodig."
3. Slide 5, 7 minuten: ronde 1 met geheugenblad 1 (uitkomst 9), dan wisselen voor ronde 2 met geheugenblad 2 (uitkomst 7). Zeg niets over teller of stappen. Help met: "Hoe weet je welke opdracht de volgende is?"
4. Wie snel klaar is, maakt opdracht 1c en 1d.

**Slide 6, 2 minuten.** Vraag: "Wat stond er op je klad?" Verwacht: een getal om mee te rekenen en een celnummer. Geef de namen: A is het rekenvakje, de **teller** bevat het nummer van de cel met de volgende opdracht.

**Slide 7, 2 minuten.** Vraag bij elke klik wat de klas in het spel deed. Ophalen: de opdracht lezen en de teller één verder zetten. Decoderen: begrijpen wat er staat. Uitvoeren: het doen. "En dan begint hij opnieuw."

**Slide 15, 2 minuten.** Eén idee per klik: het programma en de getallen staan in dezelfde cellen, de besturing haalt de opdracht op, de rekeneenheid rekent, invoer en uitvoer lopen ook via de bus. Op de laatste klik: "Er is maar één bus, dus opdrachten en getallen moeten op elkaar wachten." Dat heet de Von Neumann-bottleneck. Vraag: "Waar staat het programma, en waar de getallen?" Pas het daarna toe op een nieuw geval: "Ik wil dat de machine 8 min 5 uitrekent in plaats van 7 plus 5. Wat verander ik, de machine of het geheugen?" Goed: alleen de inhoud van het geheugen.

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Het programma van het spel, drie klikken per opdracht. Vraag voor klik 1, 4, 7, 10 en 13: "Welke opdracht haal ik op, en waar staat de teller daarna?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Het programma staat in cel 0 tot en met 4, de getallen 7, 5 en 3 in cel 8 tot en met 10. De teller staat op 0." |
| 1 | "Ophalen: ik lees cel 0. Daar staat LAAD 8. Ik zet de teller op 1, dan weet ik waar de volgende staat." |
| 2 | "Decoderen: LAAD 8 betekent: de inhoud van cel 8 gaat naar A." |
| 3 | "Uitvoeren: in cel 8 staat 7, dus A wordt 7." |
| 4 | "Ophalen: de teller staat op 1. In cel 1 staat TEL 9. De teller wordt 2." |
| 5 | "Decoderen: tel de inhoud van cel 9 bij A op." |
| 6 | "Uitvoeren: 7 plus 5 is 12." |
| 7 tot 9 | "Teller 2, cel 2: AFTREK 10. De teller wordt 3. 12 min 3 is 9." |
| 10 tot 12 | "Teller 3, cel 3: BEWAAR 11. De teller wordt 4. Cel 11 krijgt de 9. Alleen hier verandert het geheugen." |
| 13 tot 15 | "Teller 4, cel 4: STOP. De teller wordt 5. De machine houdt op." |

Zeg twee keer: "Ophalen: de teller zegt waar. Decoderen: wat moet ik doen? Uitvoeren: doen." Laat na klik 15 een leerling uitleggen waarom de teller al bij het ophalen één verder gaat.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Wat is de goede volgorde? | D (ophalen, decoderen, uitvoeren) | 1 | Laat per stap een leerling zeggen wat hij in het spel deed |
| 1b | 9 | Is het getal 7 in cel 8 een opdracht? (ja of nee) | Nee | 1 | Vraag: "Wat doet de machine als de teller bij cel 8 komt?" Herhaal: een opdracht staat in het programma |
| 2 | 11 | AFTREK 10 staat in cel 2. Teller na ophalen? | A (3) | 1 en 2 | Klik 7 en 8 van slide 10 nog eens |
| 2b | 11 | Na LAAD 8 is A gelijk aan 7. Is cel 8 dan ook A? (ja of nee) | Nee | 2 | Herhaal: A zit in de processor, cel 8 in het geheugen |
| 3 | 13 | Na SPRING 4: welke cel wordt opgehaald? | C (cel 4) | 3 | Teken de teller op het bord: 2, 3, 4 |
| 4 | 14 | Wat staat er na afloop in cel 9? | A (12) | 2 en 3 | Maak opdracht 2 samen af |

Wat een fout antwoord betekent:

- Moment 1, A of C: uitvoeren of decoderen vóór ophalen. Vraag: "Wat voer je uit als je de opdracht nog niet hebt?"
- Moment 1b, ja: de leerling ziet geen verschil tussen opdrachten en getallen.
- Moment 2b, ja: de leerling verwart het rekenvakje met een cel in het geheugen.
- Moment 2, B (2): de teller blijft staan tot de opdracht klaar is. C (10): het adres uit de opdracht als teller. D (12): A als teller.
- Moment 3, A (cel 3): de sprong vergeten. B (cel 5): één te veel geteld. D (cel 2): naar de SPRING zelf.
- Moment 4, B (50): niet gesprongen. C (6): TEL 7 vergeten. D (0): BEWAAR niet uitgevoerd.

**Slides 12 tot 14, 8 minuten: werkblad opdracht 2.**

1. Doe de eerste drie opdrachten voor, met de tabel op het bord. Bij SPRING 4: "De teller wordt bij het ophalen 3. Uitvoeren: SPRING zet de teller op 4. Na uitvoeren is de teller dus 4, niet 3."
2. Moment 3 op slide 13, daarna terug naar slide 12.
3. BEWAAR 9 samen: de klas zegt wat je opschrijft. Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
4. STOP en vraag b en c alleen. Daarna moment 4.

## Zelfstandig werken

**Slide 16, 8 minuten.** Begin pas als moment 3 en 4 goed gingen.

De slide zegt het al: havo maakt opdracht 3 en 4, vwo opdracht 4 en 5. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 6 (a en c kunnen op papier); die is voor iedereen huiswerk.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Speel de processor | samen | samen |
| 2 | Een programma met een sprong | samen | samen |
| 3 | Drie keer optellen | in de les | overslaan |
| 4 | Een fout vinden, zelf een programma schrijven | in de les | in de les |
| 5 | Een lus, opdrachten en getallen in één geheugen | extra | in de les |
| 6 | De machine in Python | huiswerk | huiswerk |
| 7 | Hoe een computer is gebouwd | extra | extra |

Opdracht 6 gebruikt een lijst in een lijst; het werkblad legt dat in één zin uit en de leerling hoeft het alleen te lezen. Wie bij moment 3 of 4 fout had, begint met jou aan opdracht 3. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 3) of "Hoe controleer je dat?" (opdracht 4).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Noem de drie stappen en zeg wat de teller doet. (doel 1)
2. Cel 0 LAAD 5, cel 1 TEL 5, cel 2 BEWAAR 6, cel 3 STOP; in cel 5 staat 4. Wat komt er in cel 6? (doel 2, antwoord 8)
3. Wat doet SPRING 7 met de teller? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les: vraag 2: 8 … %, 4 … %, 9 … %, anders … %. Wie 4 schrijft, vergeet de TEL; wie 9 schrijft, telt het adres op. Heeft minder dan 80% vraag 2 goed, laat dan aan het begin van E1.4 de klas nog één opdracht in drie stappen uitvoeren.

**Slide 18.** Vooruitblik: op een telefoon draaien tientallen programma's tegelijk op één processor. Wie regelt dat? Dat is de logische laag (E1.4).

## Differentiatie havo/vwo

- **Havo:** programma's uitvoeren (opdracht 2 en 3) en zelf een kort programma schrijven (opdracht 4).
- **Vwo:** in opdracht 5 een lus volgen die nooit stopt, de ontbrekende voorwaardelijke sprong noemen en het risico van opdrachten en getallen in één geheugen uitleggen.
- **Sneller klaar:** opdracht 6 op papier (a en c) of opdracht 7.
- **Meer steun nodig:** vul bij opdracht 3 eerst alleen de kolom A in en daarna de teller.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Rekenvakje | A (accumulator) | Het register waarin de machine rekent | A na LAAD 8 | Cel 8 |
| Teller | teller | Het nummer van de cel met de volgende opdracht | Teller 3 na het ophalen uit cel 2 | Het getal in A |
| Opdracht | opdracht | Eén regel van het programma | TEL 9 in cel 1 | Het getal 7 in cel 8 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De processor "weet" het programma (er zit een slim brein in de computer) | "De computer snapt wat er moet gebeuren" | Het spel met een blad dat de processor niet ziet | Slide 10: voor elke opdracht gaat hij naar het geheugen | [Sorva (2012)](https://drlabratory.github.io/training-course/uploads/2012/08/sorva-thesis-1.pdf), §3.4, blz. 29, over Pea (1986) |
| De teller na een sprong bijhouden gaat mis (een sprong gaat naar de volgende cel) | Moment 3, A of B | Doe de sprong voor met de teller op het bord | SPRING zet de teller op het getal in de opdracht | [Kyriakou e.a. (2023)](https://doi.org/10.15388/infedu.2023.16), §2.1 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling, met de geheugenbladen achteraan).
- Kladpapier per tweetal, wisbordjes en stiften, briefjes voor het exit-ticket.
- Op slide 10 en 15 klik je per stap; terugklikken werkt ook.
- De namen LAAD, TEL, AFTREK, BEWAAR, SPRING en STOP komen niet van een bestaande processor. Echte processors hebben veel meer opdrachten, maar halen op, decoderen en voeren uit op dezelfde manier.
- Geen computer nodig in de les. Opdracht 6 (huiswerk) vraagt Python, bijvoorbeeld Thonny.
