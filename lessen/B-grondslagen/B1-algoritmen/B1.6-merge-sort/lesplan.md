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

Aan het eind van deze les kan de leerling:

1. twee gesorteerde rijen met de hand **samenvoegen** tot één gesorteerde rij (toepassen). Je laat het zien door de uitkomst en het aantal vergelijkingen op te schrijven;
2. merge sort met de hand **uitvoeren** op een rij van 8 getallen (toepassen). Je laat het zien door de rijtjes na het splitsen en na elke samenvoegronde op te schrijven;
3. in de functie `samenvoegen` **voorspellen** wat één ronde van de lus doet (begrijpen). Je laat het zien door de waarde van `i` en `j` en het getal dat erachter gaat te noemen. De gaten van de lus aanvullen oefent het werkblad (opdracht 2b); vwo leest en vult daarnaast de recursieve functie `samenvoeg_sorteer` aan (opdracht 4).

Waarom dit ertoe doet: selection sort en insertion sort doen in het ergste geval allebei 28 vergelijkingen voor 8 getallen. Merge sort doet er hoogstens 17, en hoe langer de rij, hoe groter het verschil. Bijna elke programmeertaal sorteert met een algoritme dat op dit idee leunt. En "knip het in stukken die je wel kunt oplossen" werkt ook buiten sorteren.

De doelen komen op slide 5, na het eerste kaartspel. De slide toont per doel het werkwoord en het criterium. Dat is een bewuste keuze: de leerlingen ontdekken het samenvoegen eerst zelf. Het tweede idee (een rijtje van één is altijd gesorteerd) komt pas na de doelen, als tweede ontdekking op slide 8.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over selection sort, wisbordjes, en een traceervraag over twee wijzers in een `while`-lus | Schrijft een letter, steekt op, zegt de waarden |
| 0:04 | Ontdekken 1 | 3, 4 | Twee gesorteerde stapels samenvoegen met kaarten | Voegt samen, zegt welke kaarten je moet bekijken |
| 0:10 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Voordoen | 6 | Denkt hardop bij het samenvoegen, met i en j | Zegt vanaf klik 3 welk getal erachter gaat |
| 0:15 | Controle 1 | 7 | Wisbordvraag: hoeveel vergelijkingen? | Schrijft, steekt op |
| 0:17 | Ontdekken 2 | 8, 9 | Vraag: waar haal je gesorteerde stapels vandaan? | Denkt in tweetallen, probeert met kaarten |
| 0:21 | Uitleg stap 2 | 10 | Merge sort als ruit, eerst voorspellen | Voorspelt elk rijtje, kijkt |
| 0:26 | Controle 2 | 11 | Wisbordvraag: de rijtjes van vier | Schrijft, steekt op |
| 0:28 | Begeleide inoefening, controle 3 | 12 | Laag 1 op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:34 | Uitleg stap 3 | 13 | Koppelt elke regel van `samenvoegen` aan de animatie | Wijst aan welke regel bij welke zin hoort |
| 0:38 | Controle 4 | 14 | Wisbordvraag over één ronde van de lus | Schrijft, steekt op |
| 0:40 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:47 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is merge sort als ruit op slide 10: 5 minuten, waarin de klas de paren en rijtjes voorzegt.

Samen: 4 + 6 + 1 + 4 + 2 + 4 + 5 + 2 + 6 + 4 + 2 + 7 + 3 = 50 minuten.

Loopt de les uit: dan laat ik bij opdracht 1 laag 3 (rijtjes van acht) weg; controle 3 gaat over de rijtjes van vier, en die zijn dan al af. Scheelt dat te weinig, dan wordt het zelfstandig werken korter en wordt opdracht 2b voor havo huiswerk (op papier). Controle 4 en het exit-ticket sla ik nooit over: daar wordt doel 3 gecontroleerd.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit B1.5: hoeveel vergelijkingen doet selection sort op 8 getallen? Iedereen schrijft een letter, op mijn teken tegelijk omhoog.

- Goed antwoord: C (28). Elke ronde bekijkt de hele rest: 7 + 6 + 5 + 4 + 3 + 2 + 1.
- Wie A (7) kiest, denkt aan insertion sort op een gesorteerde rij: het beste geval. Vraag: "Welk algoritme doet er 7, en wanneer?"
- Wie B (8) kiest, telt één vergelijking per getal, zoals bij lineair zoeken.
- Wie D (64) kiest, vergelijkt alles met alles: 8 × 8.
- Vervolgvraag, mondeling: "Insertion sort op een omgekeerde rij?" Ook 28. "Allebei 28 in het ergste geval. Vandaag: kan het met veel minder?"

- Ophaalvraag uit een eerdere unit (D1.7), mondeling en als traceervraag: `i = 0`, `j = 5`, dan `while i < j:` met `i = i + 1` en `j = j - 1` erin. "Welke waarden hebben `i` en `j` als de lus stopt?" `i` is 3 en `j` is 2. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie `i` 2 en `j` 3 zegt, stopt een ronde te vroeg; dat gebruik ik straks bij `i < len(links)` op slide 13.

Leerlingen die op het exit-ticket van B1.5 "even snel" schreven, vraag ik nog één ding terwijl de rest opsteekt: "En als de rij al gesorteerd is?" (insertion sort: 7).

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Twee gesorteerde stapels voeg je samen door alleen de twee bovenste kaarten te vergelijken (zelf ontdekt) | Nog geen namen, geen code |
| 1 | 6 | Samenvoegen met twee wijzers `i` en `j`; als één rij op is, gaat de rest er zonder vergelijken achter | Nog geen splitsen |
| 2 | 8, 9, 10 | Splits tot rijtjes van één (die zijn altijd gesorteerd) en voeg dan steeds samen: merge sort | Geen code, geen recursie |
| 3 | 13 | De samenvoegstap als `while`-lus in Python | Recursie alleen in het werkblad voor vwo; hoe het werk groeit bij grote rijen is B1.7 (daar rekenen de leerlingen uit hoe lang merge sort over een miljoen getallen doet) |

**Verbinding:** op slide 13 wijst de klas bij elk stuk van de functie de zin van de animatie op slide 6 aan (van weergave naar code), en bij slide 10 zet ik 17 tegen 28 (merge sort tegenover selection sort uit B1.5, de vorige les).

Bewust niet in deze les: de recursieve functie in de les zelf (vwo krijgt hem in opdracht 4), het aantal vergelijkingen van merge sort voor grote n (B1.7, opdracht 3), rijen waarvan de lengte geen macht van 2 is (alleen in opdracht 4 voor vwo, met een rij van 4), en het geheugen dat merge sort extra nodig heeft.

**Ontdekken 1 (slide 3 en 4, 6 minuten).**

1. Elk tweetal pakt de kaartjes 1 tot en met 8 van B1.5. Ze maken twee stapels, open, kleinste boven: Noor heeft 2 5 6 8, Daan heeft 1 3 4 7 (staat op slide 3). Opdracht: "Maak er één gesorteerde stapel van. Je mag alleen een bovenste kaart pakken." (2 minuten)
2. Ik loop rond. Vragen die helpen: "Welke kaart komt als eerste op de nieuwe stapel? Hoe weet je dat zo zeker?" "Moest je naar de kaarten onderin kijken?"
3. Klassikaal (3 minuten): "Hoeveel kaarten moest je steeds bekijken?" Twee, de bovenste van elke stapel. "Waarom is dat genoeg?" Omdat elke stapel gesorteerd is: de bovenste is de kleinste van die stapel. Dan: "Wat als één stapel op is?" De rest van de andere stapel gaat erachter, zonder nog te vergelijken.
4. Slide 4 (1 minuut): de zin "Vergelijk alleen de twee bovenste kaarten". Dit heet samenvoegen.

**Ontdekken 2 (slide 8 en 9, 4 minuten).** Na controle 1. Slide 8: "Samenvoegen werkt alleen met gesorteerde stapels. Mijn acht kaarten liggen door elkaar. Waar haal ik gesorteerde stapels vandaan?" Tweetallen, met de kaarten op tafel, 2 minuten.

- Vaak eerste idee: "Eerst de helften sorteren met selection sort." Ik zeg: "Dat kan, maar dan doe je nog steeds selection sort. Kan het zonder ander algoritme?"
- Helpende vraag als het stil blijft: "Welke stapel is altijd gesorteerd, wat je ook doet?" Een stapel van één kaart. En twee stapels van één kun je samenvoegen.
- Slide 9: de zin "Een rijtje van één is altijd gesorteerd". "Dus: knip tot je losse kaarten hebt, en voeg dan steeds twee rijtjes samen."

## Voordoen (hardop denken)

**Slide 6, 4 minuten.** Links is 4 9 12 20, rechts is 3 7 15 18. Eén klik per stap. Elke stap zeg ik dezelfde twee zinnen, zodat de leerlingen het patroon horen: "Welke twee getallen wijzen i en j aan?" en "De kleinste zet ik erachter, en die wijzer schuift een plek op."

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Allebei gesorteerd. i wijst naar het eerste getal van links, j naar het eerste van rechts. De uitkomst is leeg." |
| 1 | "4 of 3? 3 is kleiner. De 3 gaat erachter in de uitkomst. De 3 is nu gebruikt, dus j schuift een plek op: j wordt 1." |
| 2 | "4 of 7? 4 is kleiner. Erachter, en nu schuift i een plek op." |
| 3 | "9 of 7? 7." (vanaf hier zegt de klas het getal voor ik klik) |
| 4 | "9 of 15? 9." |
| 5 | "12 of 15? 12." |
| 6 | "20 of 15? 15." |
| 7 | "20 of 18? 18. Nu is rechts op: j staat voorbij het eind." |
| 8 | "Er is niets meer om mee te vergelijken. De rest van links, de 20, gaat er zo achter. Zeven vergelijkingen voor acht getallen." |

Waarop de klas let: de twee wijzers. Na klik 8 verklaart een leerling waarom de 20 er zonder vergelijken achter gaat. Daarna: "Kan het meer dan zeven zijn?" Nee: elke vergelijking zet één getal in de uitkomst, en het laatste getal gaat er altijd zonder vergelijking achter. "Hoogstens één minder dan het aantal getallen."

**Slide 10, 5 minuten: merge sort als ruit.** De rij 6 2 8 4 7 1 5 3. De klas voorspelt eerst, daarna klik ik. Waarop de klas let: de rijtjes in het midden en onderaan. Na klik 3 verklaart een leerling waarom het splitsen niet naar de getallen kijkt. Ik zeg: "Bovenaan door elkaar, in het midden losse kaarten, onderaan gesorteerd. Splitsen gaat naar beneden, samenvoegen ook, maar dan worden de rijtjes weer langer."

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Splits in twee helften: 6 2 8 4 en 7 1 5 3. Ik kijk nog niet naar de getallen, ik knip gewoon in het midden." |
| 2 | "Elke helft weer in tweeën." |
| 3 | "Losse kaarten. Een rijtje van één is gesorteerd. Nu begint het echte werk." |
| 4 | "Samenvoegen: 6 en 2. Eén vergelijking: 2 6." |
| 5 tot en met 7 | De klas zegt de paren voor: 4 8, 1 7, 3 5. |
| 8 | "2 6 en 4 8 samenvoegen, zoals net: 2 of 4? 2. 6 of 4? 4. 6 of 8? 6. De 8 erachter. Drie vergelijkingen." |
| 9 | De klas zegt het voor: 1 3 5 7, drie vergelijkingen. |
| 10 | "Laatste keer samenvoegen: zeven vergelijkingen. Samen 17. Selection sort deed er 28." |

Nu krijgt het de naam: "Dit heet merge sort, sorteren door samenvoegen, en de aanpak heet verdeel en heers. Je knipt een groot probleem in stukjes die zo klein zijn dat ze vanzelf opgelost zijn, en zet de stukjes slim weer in elkaar."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Links 2 5 9, rechts 3 4 10. Hoeveel vergelijkingen kost samenvoegen? | D (5) | 1 | Samen met de kaarten van een tweetal vooraan, i en j hardop |
| 2 | 11 | Rij 5 1 7 3 8 2 6 4. Welke rijtjes van vier krijg je bij merge sort? | A (1 3 5 7 en 2 4 6 8) | 2 | Slide 10 opnieuw, klik 4 tot en met 9, de klas zegt voor |
| 3 | 12 | Werkblad opdracht 1: de twee rijtjes van vier | 3 9 14 21 en 2 7 11 18 | 1, 2 | Laag 2 samen op het bord |
| 4 | 14 | links = [2, 5], rechts = [3, 4], i = 1, j = 0. Wat doet de volgende ronde van de lus? | B (`append(3)`, j wordt 1) | 3 | Terug naar slide 13, één ronde samen met de animatie van slide 6 |

**Begeleide inoefening (slide 12, 6 minuten), werkblad opdracht 1.** Merge sort met de hand op 14 3 9 21 7 18 2 11.

- Het splitsen doe ik voor op het bord, de klas zegt voor. Daarna het eerste paar samenvoegen: "14 of 3? 3. Eén vergelijking: 3 14." (ik doe)
- De andere drie paren en het eerste rijtje van vier in tweetallen (wij doen).
- Het tweede rijtje van vier en het samenvoegen tot acht alleen (jij doet).
- Na de rijtjes van vier op het wisbordje: beide rijtjes. Pas dan klik ik.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (3): de leerling telt alleen de vergelijkingen waarbij links "wint", of stopt na de eerste drie kaarten.
- Moment 1, antwoord B (6): de leerling telt ook de laatste kaart (10) als vergelijking. Die gaat er zonder vergelijken achter.
- Moment 1, antwoord C (9): de leerling vergelijkt elk getal van links met elk getal van rechts (3 × 3). Dat is precies wat samenvoegen niet hoeft.
- Moment 2, antwoord B: de leerling stopt na de rijtjes van twee.
- Moment 2, antwoord C: de leerling verdeelt de getallen op waarde (klein links, groot rechts) in plaats van op plek. Splitsen kijkt niet naar de getallen. Dat is de belangrijkste fout om hier op te vangen.
- Moment 2, antwoord D: de leerling splitst alleen en voegt niet samen.
- Moment 3, 3 14 9 21 of iets dergelijks: de leerling plakt de rijtjes achter elkaar in plaats van samen te voegen.
- Moment 4, antwoord A: de leerling leest `links[i]` als het eerste getal (2) in plaats van het getal op index 1. Antwoord C: goed getal, maar de verkeerde wijzer schuift door. Wijs naar de regels in het `else`-blok. Antwoord D: beide fouten.

**Uitleg stap 3 (slide 13, 4 minuten).** De functie `samenvoegen`, regel 1 tot en met 11, met regelnummers. Per klik licht een stuk op; bij elk stuk vraag ik: "Welke zin van de animatie is dit?"

Ik loop de code regel voor regel na met `samenvoegen([2, 5], [3, 4])` en noem de waarden hardop: "`i` is 0, `j` is 0. `links[0]` is 2, `rechts[0]` is 3. 2 is kleiner of gelijk, dus 2 gaat erachter en `i` wordt 1." Haken leerlingen af, dan ga ik terug naar de animatie op slide 6 en loop ik één ronde opnieuw na met de waarden.

- Regel 2 tot en met 4: "De uitkomst is leeg, i en j wijzen naar het begin."
- Regel 5: "Zolang er in allebei nog iets over is." Hier zeg ik: "Ik schrijf `i < len(links)`, niet `<=`. Waarom?" De laatste index is `len - 1` (D1.13).
- Regel 6 tot en met 8: "Links is kleiner of gelijk: die gaat erachter, i schuift door."
- Regel 9 tot en met 11: "Anders gaat rechts erachter, j schuift door."
- Regel 12: "Na de lus is één rij op. Wat er over is, gaat erachter. Dat zijn twee kleine lussen; die staan op het werkblad."
- Vwo, één zin: "Het splitsen tot losse kaarten kun je met recursie in een paar regels opschrijven, zoals de trap van D1.28. Dat doen jullie in opdracht 4."

## Zelfstandig werken

**Slide 15, 7 minuten.** Alleen starten als moment 3 en 4 goed gingen. Ging moment 4 slecht, dan speel ik één ronde van de lus samen na met de animatie van slide 6, en wordt opdracht 2b huiswerk.

De instructie telt mee in de zeven minuten en staat ook op de slide:

- Wat: havo opdracht 2a en 2b; vwo opdracht 2b en 4a.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: zeven minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet en wat niet af is, doe je thuis.
- Klaar: opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2a | vastzetting | Samenvoegen met de hand, rijen van ongelijke lengte | in de les | overslaan | 3 |
| 2b | verdieping | De gaten in `samenvoegen` invullen, op papier | in de les | in de les | 4 |
| 3 | synthese | `samenvoegen` typen en testen met `assert` | huiswerk | huiswerk | 15 |
| 4a | verdieping | De recursieve functie: basisgeval en stap invullen | overslaan | in de les | 3 |
| 4b, 4c | verdieping | De aanroepen voor [5, 1, 7, 3] naspelen, aanroepen tellen | overslaan | huiswerk | 10 |
| 5 | verdieping | Vergelijkingen bij 16 kaarten | extra | extra | 5 |

Wat er in zeven minuten past: Havo: 2a (3 minuten) en 2b (4 minuten). Vwo: 2b (4 minuten) en 4a (3 minuten). Alles gaat op papier; in de les gaat geen computer aan.

Huiswerk: havo ongeveer 15 minuten (opdracht 3, inclusief computer opstarten). Vwo ongeveer 25 minuten (opdracht 3, 4b en 4c).

Ik loop eerst langs de leerlingen die bij moment 2 antwoord C kozen: die moeten het splitsen op plek nog zien. Wie bij moment 3 of 4 fout had, werkt de eerste minuten met mij aan de makkelijkste opdracht van de route: 2a (havo) of 2b (vwo). Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2a vraag ik "Hoe controleer je dat?", bij 2b en 4a "Wat is je volgende stap?"

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Voeg 1 6 8 en 2 3 9 samen. Hoeveel vergelijkingen? (doel 1; antwoord: 1 2 3 6 8 9, 5 vergelijkingen)
2. Merge sort op 7 3 5 1. Schrijf de rijtjes na het splitsen en na elke samenvoegronde. (doel 2; antwoord: 7 3 en 5 1; 7, 3, 5, 1; 3 7 en 1 5; 1 3 5 7)
3. Wat geeft `samenvoegen([1, 4], [2, 3])` terug, en hoe vaak draait de eerste `while`-lus? (doel 3; antwoord: `[1, 2, 3, 4]`, drie keer)

Na de les noteer ik per antwoord het percentage. Vraag 1: 5 … %, anders … %. Vraag 2: goed … %, op waarde gesplitst … %, anders … %. Vraag 3: `[1, 2, 3, 4]` en drie … %, anders … %. Is minder dan 80% goed bij vraag 2, dan laat ik aan het begin van B1.7 eerst de ruit van slide 10 van B1.6 zien en splits ik één rij samen op plek. Wie bij het splitsen op waarde verdeelt (1 3 en 5 7), krijgt van mij werkblad opdracht 1 nog een keer mee, met een lege ruit.

Slide 17 is de vooruitblik: 17 tegen 28 is mooi, maar wat gebeurt er bij een miljoen getallen? Volgende les: stappen tellen. (B1.7 komt hierop terug in werkblad opdracht 3 en bij de afsluiting.)

## Differentiatie havo/vwo

- **Havo:** (vastzetting en verdieping) merge sort als procedure met de hand (de ruit), samenvoegen met de hand en in code. Geen recursie: het splitsen gebeurt met de hand, de code doet alleen het samenvoegen. Opdracht 2a (rijen van ongelijke lengte) hoort bij de basis, omdat daar de rest-lussen nodig zijn.
- **Vwo:** (verdieping) daarnaast de recursieve functie `samenvoeg_sorteer` (opdracht 4): het basisgeval (een rijtje van hoogstens één) en de recursieve stap (twee keer zichzelf aanroepen op de helften, dan samenvoegen). Wie in D1.28 de extra opdracht met `fib` heeft gemaakt, kent al een functie die zichzelf twee keer aanroept; daar liep het aantal aanroepen uit de hand, hier niet (opdracht 4c: 15 aanroepen voor 8 getallen). Het werkblad legt `lijst[:midden]` uit met de link naar `woord[0:3]` uit D1.15.
- **Sneller klaar (beide):** opdracht 5 (verdieping), de vergelijkingen voor 16 kaarten. In B1.7 gaat het over die groei.
- **Meer steun nodig:** bij opdracht 1 en 2a mogen de kaartjes op tafel. Samenvoegen met echte stapels is makkelijker dan op papier.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Samenvoegen | samenvoegen | Twee gesorteerde rijen tot één gesorteerde rij maken door steeds de twee voorste getallen te vergelijken | 2 5 9 en 3 4 10 geeft 2 3 4 5 9 10 | Twee rijen achter elkaar plakken |
| Splitsen | splitsen | Een rij in het midden in twee helften knippen, zonder naar de getallen te kijken | 6 2 8 4 \| 7 1 5 3 | Klein links en groot rechts zetten |
| Merge sort | merge sort (sorteren door samenvoegen) | Splitsen tot losse getallen en dan steeds samenvoegen | De ruit van slide 10 | Selection sort |
| Verdeel en heers | verdeel en heers | Een groot probleem in stukjes knippen die vanzelf opgelost zijn, en de oplossingen weer samenzetten | Merge sort | Alles in één keer oplossen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Splitsen verdeelt op waarde (klein links, groot rechts) | Antwoord C bij moment 2; 1 3 en 5 7 op het exit-ticket | Bij klik 1 van slide 10 zeggen dat ik in het midden knip | Klik 1 van slide 10: "Ik kijk nog niet naar de getallen, ik knip in het midden" | Hypothese |
| Bij samenvoegen moet je elk getal met elk getal vergelijken | Antwoord C bij moment 1 | Bij het kaartspel alleen de bovenste kaarten laten pakken | De kaartstapels: je ziet alleen de bovenste kaart, en dat is genoeg | Hypothese |
| De laatste kaart kost ook een vergelijking | Antwoord B bij moment 1 | Klik 8 van slide 6 hardop zeggen: er is niets om mee te vergelijken | Klik 8 van slide 6: er is niets meer om mee te vergelijken | Hypothese |
| Na de lus is de functie klaar | Vergeet de rest-lussen in opdracht 2b; de test met rijen van ongelijke lengte mislukt | Opdracht 2a eerst met rijen van ongelijke lengte laten doen | Opdracht 2a en de test met een lege lijst in opdracht 3 | Hypothese |
| Merge sort is altijd sneller, ook bij een gesorteerde rij | Zegt dat bij de afsluiting | Het beste en ergste geval uit B1.5 ophalen | Insertion sort doet op 8 gesorteerde getallen 7 vergelijkingen, merge sort 12. Het hangt weer van de invoer af (B1.5) | Hypothese |

## Materiaal

- Unplugged-alternatief: [Slim tellen](https://www.informaticaunplugged.nl/de-werkvormen/leren-tellen/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-SA 4.0, ongeveer 10 minuten). Gebruik: de klas telt zichzelf door steeds in tweetallen op te tellen: verdeel en heers in tien minuten; dient doel 2. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- B1.6` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Per tweetal de stapel kaartjes 1 tot en met 8 uit B1.5 (dient doel 1 en 2: samenvoegen en splitsen met echte stapels).
- Wisbordjes en stiften (controle van begrip bij doel 1, 2 en 3), briefjes voor het exit-ticket.
- Computers met Python voor opdracht 3 en 4 (huiswerk), bijvoorbeeld Thonny. Opdracht 3 gebruikt `assert` zoals in D2.3. Een mislukte test geeft een `AssertionError` met het regelnummer; die melding is in Python 3.11 en nieuwer hetzelfde als in oudere versies, alleen de streepjes onder de regel (`^^^^`) ontbreken vóór 3.11.
- Slide 6 en 10 zijn animaties die alleen aan het kliknummer hangen: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
