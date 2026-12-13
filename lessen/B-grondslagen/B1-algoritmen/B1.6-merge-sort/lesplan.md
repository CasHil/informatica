# Lesplan B1.6: Verdeel en heers: merge sort

| | |
| --- | --- |
| **Code** | B1.6 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (een oplossingsrichting uitwerken tot een algoritme: verdeel en heers; standaardalgoritme merge sort herkennen en gebruiken; efficiëntie onderzoeken: vergelijkingen tellen tegenover selection sort) |
| **Niveau** | havo en vwo; havo werkt zonder recursie, vwo leest en vult daarnaast de recursieve functie aan |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | B1.5 Twee sorteeralgoritmen vergelijken |
| **Volgende les** | B1.7 Efficiëntie: stappen tellen |
| **Voorkennis** | selection sort en insertion sort, vergelijkingen tellen, selection sort doet op 8 getallen altijd 28 vergelijkingen (B1.4, B1.5); een lijst, een index, `len()` en `append()` (D1.13); `while` met een voorwaarde en een tellus met `i = i + 1` (D1.7); `and` (D1.6); functies met parameters en `return` (D1.10, D1.11); testen met `assert`, gewoon geval en randgeval (D2.3). Alleen vwo: recursie met basisgeval en recursieve stap (D1.28), een stuk uit een tekst met `woord[0:3]` (D1.15, opdracht 5) |

**Aansluiting op B1.4 en B1.5.** Deze les leunt vooral op B1.5. Uit B1.4 gebruik ik alleen de naam selection sort (daar: sorteren door selectie), de woorden ronde, wissel en gesorteerd deel, en het idee dat je met kaarten op tafel sorteert. De kaartjes 1 tot en met 8 komen uit B1.5. Uit B1.5 komen ook het tellen van vergelijkingen, de 28 van selection sort op 8 getallen, en het beste en ergste geval bij sorteren.

**Havo en recursie.** Recursie (D1.28) is alleen voor vwo. Daarom leer ik merge sort in de les als een **procedure** met kaarten en een animatie: splitsen tot rijtjes van één, dan steeds samenvoegen. De code in de les is alleen de samenvoegstap, met een `while`-lus en twee indexen; die kent iedereen. De recursieve functie staat in het werkblad, in de vwo-route (opdracht 4). In de les zeg ik er één zin over op slide 13.

Woorden in deze les: **samenvoegen** (twee gesorteerde rijen worden één gesorteerde rij), **splitsen** (een rij in twee helften knippen), **merge sort**, in het Nederlands sorteren door samenvoegen (de naam van het algoritme; ik schrijf beide namen op het bord, zoals bij selection sort en insertion sort, en zeg daarna merge sort), **verdeel en heers** (de aanpak: knip een groot probleem in kleine stukken die je makkelijk oplost, en zet de oplossingen weer in elkaar). In de code heten de rijen `links`, `rechts` en `uitkomst`, en de indexen `i` en `j`. Dezelfde namen staan in de animatie. Ik zeg "plek" voor de plaats van een kaart; in de code is dat de index.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. twee gesorteerde rijen met de hand **samenvoegen** (toepassen). Je laat het zien door de uitkomst en het aantal vergelijkingen op te schrijven.
2. merge sort met de hand **uitvoeren** op een rij van 8 getallen (toepassen). Je laat het zien door de rijtjes na het splitsen en na elke samenvoegronde op te schrijven.
3. in de functie `samenvoegen` **voorspellen** wat één ronde van de lus doet (begrijpen). Je laat het zien door `i`, `j` en het getal dat erachter gaat te noemen.

De doelen komen op slide 5, na het eerste kaartspel. De tweede ontdekking (een rijtje van één is altijd gesorteerd) volgt op slide 8.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over selection sort, traceervraag over twee wijzers | Schrijft een letter op |
| 0:04 | Ontdekken | 3 en 4 | Twee gesorteerde stapels samenvoegen | Voegt samen met kaarten |
| 0:10 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:11 | Voordoen | 6 | Samenvoegen hardop, met `i` en `j` | Zegt vanaf klik 3 het getal |
| 0:15 | Controle van begrip | 7 | Wisbordvraag: hoeveel vergelijkingen? | Kiest een letter |
| 0:17 | Ontdekken | 8 en 9 | "Waar haal je gesorteerde stapels vandaan?" | Probeert met kaarten |
| 0:21 | Voordoen | 10 | Merge sort als ruit | Zegt de rijtjes voor |
| 0:26 | Controle van begrip | 11 | Wisbordvraag: de rijtjes van vier | Kiest een letter |
| 0:28 | Begeleide inoefening | 12 | Doet het splitsen voor, laat dan los | Werkblad opdracht 1 |
| 0:34 | Uitleg: de code | 13 | Koppelt elke regel aan de animatie | Wijst de regel aan |
| 0:38 | Controle van begrip | 14 | Wisbordvraag over één ronde | Kiest een letter |
| 0:40 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:47 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is de ruit op slide 10: 5 minuten, en de klas zegt de rijtjes voor.

> **Loopt de les uit?** Laat bij opdracht 1 de laatste samenvoeging (tot acht) weg. Kort daarna het zelfstandig werken in: havo maakt opdracht 2c thuis. Sla controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Hoeveel vergelijkingen doet selection sort op 8 getallen? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (28), want 7 + 6 + … + 1.
- A (7): insertion sort op een gesorteerde rij. Vraag: "Welk algoritme doet er 7, en wanneer?"
- B (8): één per getal, zoals lineair zoeken. D (64): alles met alles.

Daarna twee vragen, mondeling:

- "En insertion sort op een omgekeerde rij?" Ook 28. "Kan het met veel minder?"
- `i = 0`, `j = 5`, dan `while i < j:` met `i = i + 1` en `j = j - 1`. "Wat zijn `i` en `j` als de lus stopt?" 3 en 2. Wie 2 en 3 zegt, stopt een ronde te vroeg.

Schreef een leerling op het exit-ticket van B1.5 "even snel", vraag dan: "En als de rij al gesorteerd is?" Insertion sort: 7.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Twee gesorteerde stapels: vergelijk alleen de bovenste kaarten | Namen, code |
| 1 | 6 | Samenvoegen met wijzers `i` en `j`; de rest gaat er zonder vergelijken achter | Splitsen |
| 2 | 8 tot 10 | Splits tot rijtjes van één, voeg dan steeds samen: merge sort | Code, recursie |
| 3 | 13 | Het samenvoegen als `while`-lus | Recursie (vwo, opdracht 4), grote rijen (B1.7) |

**Slides 3 en 4, 6 minuten.** Zeg tot slide 4 niets over een naam.

1. Elk tweetal maakt van de kaartjes 1 tot en met 8 twee open stapels, kleinste boven: 2 5 6 8 en 1 3 4 7. "Maak er één gesorteerde stapel van. Je mag alleen een bovenste kaart pakken."
2. Loop rond. Helpende vragen: "Welke kaart komt als eerste? Hoe weet je dat zeker?" "Moest je naar de kaarten onderin kijken?"
3. Vraag klassikaal: "Hoeveel kaarten moest je steeds bekijken?" Twee, want de bovenste is de kleinste van zijn stapel. "En als één stapel op is?" Dan gaat de rest erachter.
4. Slide 4: dit heet samenvoegen.

**Slides 8 en 9, 4 minuten.** "Samenvoegen werkt alleen met gesorteerde stapels. Mijn kaarten liggen door elkaar. Waar haal ik gesorteerde stapels vandaan?" Tweetallen, twee minuten, met kaarten.

- Zegt iemand "eerst de helften sorteren met selection sort": "Dan doe je nog steeds selection sort. Kan het zonder?"
- Blijft het stil: "Welke stapel is altijd gesorteerd, wat je ook doet?" Een stapel van één kaart.
- Slide 9: "Dus knip tot je losse kaarten hebt, en voeg dan steeds twee rijtjes samen."

**Slide 13, 4 minuten.** Vraag bij elke klik: "Welke zin van de animatie is dit?" Loop `samenvoegen([2, 5], [3, 4])` na en noem de waarden hardop.

| Regels | Wat je zegt |
| --- | --- |
| 2 tot 4 | "De uitkomst is leeg, `i` en `j` wijzen naar het begin." |
| 5 | "Zolang er in allebei nog iets over is. Waarom `<` en niet `<=`? De laatste index is `len - 1`." |
| 6 tot 8 | "Links is kleiner of gelijk: die gaat erachter, `i` schuift door." |
| 9 tot 11 | "Anders gaat rechts erachter, `j` schuift door." |
| 12 | "Na de lus is één rij op. Wat over is, gaat erachter; die twee lussen staan op het werkblad." |

Zeg tegen vwo: "Het splitsen kun je met recursie in een paar regels schrijven. Dat doen jullie in opdracht 4." Haakt iemand af, ga dan terug naar slide 6.

**Verbinding:** op slide 13 hoort elk stuk code bij een zin van de animatie op slide 6. Op slide 10 staat 17 tegenover de 28 van selection sort uit B1.5.

## Voordoen (hardop denken)

**Slide 6, 4 minuten.** Links 4 9 12 20, rechts 3 7 15 18. Zeg elke stap dezelfde twee zinnen: "Welke twee getallen wijzen `i` en `j` aan?" en "De kleinste zet ik erachter, en die wijzer schuift op."

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Allebei gesorteerd. `i` en `j` wijzen naar het eerste getal. De uitkomst is leeg." |
| 1 | "4 of 3? 3 gaat erachter, en `j` schuift op." |
| 2 | "4 of 7? 4 gaat erachter, en `i` schuift op." |
| 3 tot 7 | De klas zegt het getal: 7, 9, 12, 15, 18. "Nu is rechts op." |
| 8 | "De 20 gaat er zonder vergelijken achter. Zeven vergelijkingen voor acht getallen." |

Een leerling legt uit waarom de 20 er zonder vergelijken achter gaat. Vraag dan: "Kan het meer dan zeven zijn?" Nee: hoogstens één minder dan het aantal getallen.

**Slide 10, 5 minuten.** De rij 6 2 8 4 7 1 5 3 als ruit. De klas voorspelt, daarna klik je.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik splits in twee helften. Ik kijk niet naar de getallen, ik knip in het midden." |
| 2 en 3 | "Weer in tweeën, tot losse kaarten. Een rijtje van één is gesorteerd." |
| 4 tot 7 | "6 en 2 samenvoegen: 2 6." De klas zegt de andere paren: 4 8, 1 7, 3 5. |
| 8 en 9 | "2 6 en 4 8: drie vergelijkingen, 2 4 6 8." De klas zegt 1 3 5 7. |
| 10 | "Laatste keer: zeven vergelijkingen. Samen 17. Selection sort deed er 28." |

Een leerling legt na klik 3 uit waarom splitsen niet naar de getallen kijkt. Geef daarna de naam: "Dit heet merge sort, en de aanpak heet verdeel en heers: je knipt een probleem in stukjes die vanzelf opgelost zijn."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | 2 5 9 en 3 4 10 samenvoegen: hoeveel vergelijkingen? | D (5) | 1 | Doe het voor met kaarten, `i` en `j` hardop |
| 2 | 11 | 5 1 7 3 8 2 6 4: welke rijtjes van vier? | A (1 3 5 7 en 2 4 6 8) | 2 | Slide 10, klik 4 tot en met 9 |
| 3 | 12 | Opdracht 1: de twee rijtjes van vier | 3 9 14 21 en 2 7 11 18 | 1 en 2 | Doe de rijtjes van vier samen op het bord |
| 4 | 14 | `links = [2, 5]`, `rechts = [3, 4]`, `i = 1`, `j = 0`. Wat doet de volgende ronde? | B (`append(3)`, `j` wordt 1) | 3 | Slide 13, één ronde met de animatie |

Wat een fout antwoord betekent:

- Moment 1, A (3): alleen de keren geteld dat links kleiner was. B (6): de laatste kaart als vergelijking geteld. C (9): alles met alles vergeleken.
- Moment 2, B: gestopt na de paren. C: op waarde gesplitst in plaats van in het midden; dit is de belangrijkste fout. D: alleen gesplitst.
- Moment 3, 3 14 9 21: rijtjes achter elkaar geplakt in plaats van samengevoegd.
- Moment 4, A: `links[i]` gelezen als het eerste getal. C: de verkeerde wijzer schuift door. D: beide fouten.

**Slide 12, 6 minuten: werkblad opdracht 1.** Merge sort op 14 3 9 21 7 18 2 11.

- Het splitsen en het eerste paar doe jij op het bord: "14 of 3? 3. Eén vergelijking."
- De andere paren en het eerste rijtje van vier in tweetallen.
- De rest alleen. Daarna de twee rijtjes van vier op het wisbordje (moment 3).

## Zelfstandig werken

**Slide 15, 7 minuten.** Begin pas als moment 3 en 4 goed gingen. Alles gaat op papier.

De slide noemt de route: havo maakt opdracht 2a tot en met 2d, vwo opdracht 2c, 2d, 4a en 4b. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Merge sort op acht getallen | samen | samen |
| 2 | verdieping | Samenvoegen met de hand; de gaten in `samenvoegen` | in de les | 2c en 2d in de les |
| 3 | synthese | `samenvoegen` typen en testen met `assert` | huiswerk | huiswerk |
| 4 | verdieping | De recursieve functie | niet | 4a en 4b in de les, 4c tot en met 4e huiswerk, 4f extra |
| 5 | verdieping | Vergelijkingen bij 16 getallen | extra | extra |

Huiswerk: havo opdracht 3 (ongeveer 15 minuten), vwo opdracht 3 en 4c tot en met 4e (ongeveer 25 minuten). Loop eerst langs wie bij moment 2 C koos: die splitst nog op waarde.

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Voeg 1 6 8 en 2 3 9 samen. Hoeveel vergelijkingen? (doel 1, antwoord: 1 2 3 6 8 9, met 5 vergelijkingen)
2. Merge sort op 7 3 5 1. Schrijf de rijtjes na het splitsen en na elke samenvoegronde. (doel 2, antwoord: 7 3 en 5 1; losse kaarten; 3 7 en 1 5; 1 3 5 7)
3. Wat geeft `samenvoegen([1, 4], [2, 3])` terug, en hoe vaak draait de eerste lus? (doel 3, antwoord: `[1, 2, 3, 4]`, drie keer)

Na de les: vraag 1 goed … %, vraag 2 goed … %, op waarde gesplitst … %, vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, laat dan aan het begin van B1.7 de ruit van slide 10 nog eens zien. Wie op waarde splitst, maakt opdracht 1 nog een keer.

**Slide 17.** "17 tegen 28 is mooi, maar wat gebeurt er bij een miljoen getallen? Volgende les: stappen tellen."

## Differentiatie havo/vwo

- **Havo:** merge sort met de hand, en samenvoegen met de hand en in code. Geen recursie. Opdracht 2a hoort bij de basis, omdat je daar de rest-lussen nodig hebt.
- **Vwo:** ook de recursieve functie `samenvoeg_sorteer` (opdracht 4): het basisgeval en twee aanroepen op de helften. Bij 8 getallen zijn dat 15 aanroepen.
- **Sneller klaar:** opdracht 5, de vergelijkingen bij 16 getallen.
- **Meer steun nodig:** laat de leerling bij opdracht 1 en 2a met echte stapels kaartjes werken.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Samenvoegen | samenvoegen | Twee gesorteerde rijen tot één maken door steeds de twee voorste getallen te vergelijken | 2 5 9 en 3 4 10 geeft 2 3 4 5 9 10 | Twee rijen achter elkaar plakken |
| Splitsen | splitsen | Een rij in het midden knippen, zonder naar de getallen te kijken | 6 2 8 4 \| 7 1 5 3 | Klein links, groot rechts |
| Merge sort | merge sort (sorteren door samenvoegen) | Splitsen tot losse getallen, dan steeds samenvoegen | De ruit van slide 10 | Selection sort |
| Verdeel en heers | verdeel en heers | Een probleem in stukjes knippen die vanzelf opgelost zijn, en de stukjes weer samenzetten | Merge sort | Alles in één keer oplossen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Splitsen verdeelt op waarde | Moment 2, C; 1 3 en 5 7 op het exit-ticket | Zeg bij slide 10, klik 1 dat je in het midden knipt | Slide 10, klik 1 | hypothese |
| Je moet elk getal met elk getal vergelijken | Moment 1, C | Laat bij het kaartspel alleen bovenste kaarten pakken | De bovenste kaart is genoeg | hypothese |
| De laatste kaart kost ook een vergelijking | Moment 1, B | Zeg bij slide 6, klik 8 dat er niets meer te vergelijken is | Slide 6, klik 8 | hypothese |
| Na de eerste lus is de functie klaar | Rest-lussen vergeten in opdracht 2c | Laat opdracht 2a met rijen van ongelijke lengte doen | De test met een lege lijst in opdracht 3 | hypothese |
| Merge sort is altijd sneller | Zegt dat bij de afsluiting | Haal het beste geval uit B1.5 op | Op 8 gesorteerde getallen: insertion sort 7, merge sort 12 | hypothese |

## Materiaal

- Het deck (`slides.md`), het [werkblad](werkblad.md) (één per leerling) en de [antwoorden](antwoorden.md).
- Per tweetal de kaartjes 1 tot en met 8 uit B1.5.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 3 en 4 (huiswerk), bijvoorbeeld Thonny. Een mislukte `assert` geeft een `AssertionError`; vóór Python 3.11 ontbreken alleen de dakjes (`^^^^`) onder de regel.
- Unplugged, als alternatief: [Slim tellen](https://www.informaticaunplugged.nl/de-werkvormen/leren-tellen/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-SA 4.0, ongeveer 10 minuten): de klas telt zichzelf in tweetallen, verdeel en heers. Haal de bestanden van hun site.
