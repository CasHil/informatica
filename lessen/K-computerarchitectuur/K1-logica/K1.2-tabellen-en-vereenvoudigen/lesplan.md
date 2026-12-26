# Lesplan K1.2: Waarheidstabellen en formules korter maken

Zes formules die er allemaal anders uitzien. Tweetallen werken ze uit, en dan blijken er steeds twee dezelfde kolom te hebben: ze doen precies hetzelfde. Dan kun je dus de kortste kiezen. De leerlingen leren met de regels van De Morgan een formule korter te schrijven, en controleren met een tabel of de uitkomst echt gelijk is gebleven.

| | |
| --- | --- |
| **Code** | K1.2 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K1 Booleaanse algebra |
| **Eindtermen** | K1 (rekenen met formules uit de Booleaanse algebra) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K1.1 AND, OR en NOT: rekenen met waar en onwaar |
| **Volgende les** | K2.1 Logische poorten: een formule als schakeling |
| **Voorkennis** | AND, OR, NOT, waarheidstabel, 1 en 0, tussenkolommen, voorrang NOT, AND, OR en haakjes (K1.1); binair tellen (C4.1); `and`, `or`, `not` en `for`-lussen in Python (D1.6, D1.8) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de waarheidstabel van een formule met drie variabelen **maken**, en zeggen dat n variabelen 2 tot de macht n rijen geven (toepassen). Je laat het zien door de acht rijen met tussenkolommen in te vullen en het aantal rijen bij vier of vijf variabelen te noemen.
2. met een waarheidstabel **bepalen** of twee formules gelijk zijn (analyseren). Je laat het zien door de laatste kolommen te vergelijken en de rij te noemen waarin ze verschillen.
3. een formule **vereenvoudigen** met De Morgan en de dubbele ontkenning (toepassen). Je laat het zien door de kortere formule op te schrijven, met bij elke stap de regel.

De doelen komen pas op slide 6, na het zoeken naar paren: de klas ontdekt eerst zelf dat formules die er anders uitzien hetzelfde kunnen doen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag uit K1.1 | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Zes formules, de tabel per kolom open | Opdracht 1 in tweetallen, zoekt de paren |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Controle van begrip | 7 | Wisbordvraag: zijn deze twee gelijk? | Schrijft op |
| 0:14 | Voordoen: drie variabelen | 8 | Bouwt de tabel met acht rijen op | Voorspelt rijen en kolommen |
| 0:19 | Controle van begrip | 9 | Wisbordvraag: rijen bij vier variabelen | Schrijft op |
| 0:20 | Uitleg: De Morgan | 10 | Geeft de paren uit opdracht 1 een naam | Zegt de regels na |
| 0:22 | Voordoen | 11 | Schrijft een formule hardop om | Zegt de regelnamen mee |
| 0:25 | Controle van begrip | 12 | Wisbordvraag over omschrijven | Schrijft op |
| 0:27 | Uitleg: bewijs met een tabel | 13 | Bewijst de regel opname | Voorspelt |
| 0:30 | Begeleide inoefening | 14 en 15 | Doet voor, doet samen, laat los | Werkblad opdracht 3 |
| 0:36 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten, en de klas voorspelt elke kolom.

> **Loopt de les uit?** Sla slide 13 over, want opdracht 4 vraagt hetzelfde. Kort het zelfstandig werken in tot opdracht 4 of 6a. Sla controle 1, 5 en 6 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welke formule geeft 1 bij A = 0 en B = 1? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`NOT A AND B`).
- A: het NOT vergeten. C: NOT B niet uitgerekend. D: A en B verwisseld.

Vraag daarna mondeling: "Je telt binair: 010, 011. Wat komt daarna?" Goed is `100`. Wie `020` of `012` zegt, rekent met tientallen: tel dan samen hardop van 000 tot 011. Dat tellen heb je nodig voor de acht rijen op slide 8.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Formules die er anders uitzien, kunnen hetzelfde doen | Namen |
| 1 | 5 | Dezelfde laatste kolom: de formules zijn gelijk | Regels |
| 2 | 8 | Drie variabelen geven acht rijen: 2 tot de macht n | Een tabel met vier variabelen |
| 3 | 10 en 11 | De Morgan en de dubbele ontkenning | De andere regels |
| 4 | 13 | Een regel bewijs je met een tabel | De rest van de regelkaart |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 10 niets over De Morgan.

1. Slide 3: "Zes formules. Welke doen precies hetzelfde?" In tweetallen maakt de een kolom a, b en c van opdracht 1, de ander d, e en f.
2. De tweetallen vergelijken hun kolommen en zoeken de paren.
3. Slide 4: klik de kolommen een voor een open. De klas controleert de eigen kolom.
4. Een leerling zegt de regel: dezelfde laatste kolom, dus hetzelfde gedrag. Pas daarna slide 5 met het woord "gelijk".

Helpende vragen: "Zien ze er hetzelfde uit?" en "In welke rij weet je zeker dat ze verschillen?"

**Slide 10, 2 minuten.** Wijs terug naar de paren a en d, b en f van slide 4. Zeg hardop: "Het NOT gaat naar binnen, en AND wordt OR." Sluit af met moment 3 op het wisbordje (De Morgan).

**Slide 13, 3 minuten.** De klas voorspelt de kolom van `A AND (A OR B)` en vergelijkt hem met A. Vraag daarna op het wisbordje: "Zijn twee rijen controleren genoeg om te bewijzen dat een regel klopt, ja of nee?" (Nee: alle rijen moeten gelijk zijn.)

**Verbinding:** op slide 8 koppel je de rijen aan binair tellen uit C4.1. Op slide 10 wijs je terug naar de paren uit opdracht 1.

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** `(A AND B) OR NOT C`. Laat eerst voorspellen hoeveel rijen er komen.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "De rijen tellen binair op, van 000 tot 111. Elke extra variabele verdubbelt het aantal: 2, 4, 8. Dus 2 tot de macht n." |
| 2 | "A AND B: alleen in de laatste twee rijen zijn A en B allebei 1." |
| 3 | "NOT C: waar C 0 is, wordt het 1." |
| 4 | "Nu de OR van die twee kolommen: 1 0 1 0 1 0 1 1." |

**Slide 11, 3 minuten.** `NOT (A AND NOT B)` omschrijven.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Er staat een NOT voor een haakje, dus De Morgan." |
| 1 | "Het NOT gaat naar binnen en de AND wordt een OR: NOT A OR NOT NOT B. Het NOT bij B komt erbij." |
| 2 | "NOT NOT B is gewoon B. Er staat nu NOT A OR B." |
| 3 | "Klopt het? NOT (A AND NOT B) is 1 1 0 1, en NOT A OR B ook." |

Zeg erbij: "Elke stap heeft een regel. Kun je een stap niet benoemen, schrijf hem dan niet op." Sluit af met moment 4 op het wisbordje (vereenvoudigen).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Zijn `NOT (A AND B)` en `NOT A AND NOT B` gelijk? | C (nee, rij 01 en 10) | 2 | Leg de twee kolommen naast elkaar |
| 2 | 9 | Rijen bij vier variabelen | A (16) | 1 | Laat de acht rijen zien en verdubbel samen |
| 3 | 10 | Wordt `NOT (A OR B)` met De Morgan gelijk aan `NOT A OR NOT B`? | Nee | 3 | Wijs op slide 10 aan: het NOT gaat naar binnen én OR wordt AND |
| 4 | 11 | Mag je bij vereenvoudigen een NOT weglaten zonder regel? | Nee | 3 | Wijs de kolom Regel aan: bij elke stap hoort een regel van de kaart |
| 5 | 12 | `NOT (NOT A OR B)` omgeschreven | D (`A AND NOT B`) | 3 | Doe het stap voor stap op het bord, met regels |
| 6 | 15 | `NOT (A OR NOT B)` korter | B (`NOT A AND B`) | 3 | Opdracht 3 klassikaal met `NOT (NOT A AND B)` |

Wat een fout antwoord betekent:

- Moment 1, A: oordeelt op het uiterlijk. B of D: kijkt naar de rijen die wel gelijk zijn. Zeg: "Eén rij anders is genoeg."
- Moment 2, B (8): telt twee op in plaats van te verdubbelen. C (12): telt vier op.
- Moment 3, Ja: vergeet AND en OR om te wisselen bij De Morgan.
- Moment 4, Ja: ziet vereenvoudigen als gokken in plaats van omschrijven met regels.
- Moment 5, A: de dubbele ontkenning vergeten. B: AND niet omgewisseld. C: de verkeerde variabele omgedraaid.
- Moment 6, A: variabelen verwisseld. C: AND niet omgewisseld. D: het NOT weggehaald zonder regel.

**Slides 14 en 15, 6 minuten: werkblad opdracht 3.**

1. Jij doet de eerste stap op het bord: "NOT voor een haakje, dus De Morgan: NOT A AND NOT NOT B."
2. Samen: vraag "Welke regel past op NOT NOT B?" De klas zegt de volgende stap: NOT NOT B is B, dus `NOT A AND B`.
3. Iedereen vult alleen de tabel van 3b in. Daarna moment 6 op het wisbordje.

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als moment 6 goed ging.

De route staat op de slide: havo maakt opdracht 2, 4 en 6a, vwo opdracht 5, 6a en 6c. De eerste twee minuten werkt iedereen alleen. De regelkaart op het werkblad mag iedereen gebruiken. Wie klaar is, maakt opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | Zes formules, drie paren | samen | samen |
| 2 | vastzetting | Tabel met drie variabelen | in de les | overslaan |
| 3 | vastzetting | Samen korter schrijven | samen | samen |
| 4 | vastzetting | Is `A OR (A AND B)` gelijk aan `A`? | in de les | overslaan |
| 5 | verdieping | De verdeelwet met acht rijen | extra | in de les |
| 6a | vastzetting | `NOT (NOT A AND NOT B)` korter | in de les | in de les |
| 6b | vastzetting | Gelijkheid bewijzen met een tabel | huiswerk | overslaan |
| 6c | verdieping | Dezelfde gelijkheid met de regels | overslaan | in de les |
| 7 | synthese | Gelijkheid controleren met Python | huiswerk | huiswerk |

Huiswerk: havo ongeveer 15 minuten (6b en 7), vwo ongeveer 12 minuten (7 en wat nog niet af is). Opdracht 7 vraagt een computer met Python.

Wie bij moment 6 onder de balk zat, doet eerst met jou opdracht 3 nog een keer. Vraag tijdens het rondlopen: "Hoe controleer je je tabel?" (opdracht 2, 4 en 5) of "Hoe weet je dat je korte formule klopt?" (opdracht 6).

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Hoeveel rijen heeft een tabel met vijf variabelen? (doel 1, antwoord 32)
2. Zijn `A OR (A AND B)` en `A` gelijk? Hoe weet je dat? (doel 2, antwoord: ja, de kolommen zijn in elke rij gelijk)
3. Schrijf `NOT (NOT A AND B)` korter. (doel 3, antwoord `A OR NOT B`)

Na de les: vraag 1: 32 … %, 10 … %, 25 … %, anders … %. Vraag 2: ja met de tabel als reden … %, ja zonder reden … %, nee … %. Vraag 3: `A OR NOT B` … %, anders … %. Heeft minder dan 80% vraag 1 of 3 goed, begin K2.1 dan met één opgave: acht rijen invullen, of omschrijven met De Morgan.

**Slide 18.** Vooruitblik: een formule wordt een schakeling, en een kortere formule is een kleinere schakeling.

## Differentiatie havo/vwo

- **Havo:** twee en drie variabelen, De Morgan en de dubbele ontkenning, gelijkheid bewijzen met een tabel.
- **Vwo:** ook de verdeelwet (opdracht 5) en omschrijven zonder tabel (opdracht 6c). Acht rijen zijn alle mogelijkheden, dus een tabel is een bewijs.
- **Sneller klaar:** opdracht 7 in de les.
- **Meer steun nodig:** vul eerst de tabel in en schrijf daarna pas om, met de regelkaart ernaast.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Gelijk | gelijk | Twee formules zijn gelijk als hun laatste kolom in elke rij dezelfde is | `NOT (A AND B)` en `NOT A OR NOT B` | `NOT (A AND B)` en `NOT A AND NOT B` |
| De Morgan | De Morgan | Een NOT voor een haakje gaat naar binnen, en AND en OR wisselen | `NOT (A OR B)` wordt `NOT A AND NOT B` | `NOT (A OR B)` wordt `NOT A OR NOT B` |
| Vereenvoudigen | vereenvoudigen | Een formule korter schrijven, met een regel per stap | `NOT (NOT A OR B)` wordt `A AND NOT B` | Een stap zonder regel |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Eén rij gelijk is genoeg | Moment 1, B of D | "Eén rij anders is genoeg" (slide 7) | Leg de kolommen naast elkaar | [Herman e.a. (2008)](https://doi.org/10.1145/1404520.1404527), §4.7 (proof by incomplete enumeration) |
| Bij De Morgan blijft de operator hetzelfde | Moment 3 of 5, B | Zeg op slide 10 hardop: "AND wordt OR" | Slide 4: a en b hebben verschillende kolommen | [Longino (2006)](https://zilles.web.engr.illinois.edu/papers/digital_concepts.msthesis.pdf), §4.2.2 (Complement and DeMorgan's law) |
| Een paar rijen is genoeg als bewijs | Vult maar twee rijen in | Slide 13: altijd alle rijen | Een bewijs heeft alle rijen | [Herman e.a. (2008)](https://doi.org/10.1145/1404520.1404527), §4.7 (proof by incomplete enumeration) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling (met de regelkaart).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python voor opdracht 7 (mag thuis).
- De regels heten naar Augustus De Morgan. Spreek met je sectie af of het schoolexamen de naam vraagt.
