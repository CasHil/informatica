# Lesplan R1.5: Hoe gevoelig is het model?

Een vijver groeit dicht met algen, en je weet drie getallen niet zo precies: het begin, de groei en het maximum. Welk getal kun je het best nog een keer nameten? Je vwo-leerlingen voorspellen het, maken elk getal tien procent groter en zien dat de ene fout veel harder doorwerkt dan de andere. Aan het eind geven ze een antwoord met een eerlijke marge.

| | |
| --- | --- |
| **Code** | R1.5 |
| **Domein** | R Computational science (keuzethema), subdomein R1 Modelleren |
| **Eindtermen** | R1 (aspecten van een andere wetenschap modelleren in computationele termen), R2 (modellen en simulaties gebruiken om verschijnselen te onderzoeken), D2 (programmacode lezen en aanpassen) |
| **Niveau** | alleen vwo; havo slaat deze les over. Eigen route bij het zelfstandig werken: basis en verdieping |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R1.4 Toeval in een model |
| **Volgende les** | geen vaste volgende les; het thema gaat verder met de simulaties van R2 |
| **Voorkennis** | `for` met `range` (D1.8), functies met parameters en `return` (D1.10, D1.11), `round()` (D2.3, C4.3), en model, aanname, simulatie en instelling (R1.1), toestand en modelregel (R1.2), een lus die de toestand bijwerkt (R1.3), toeval en herhalen (R1.4) |

**Het model.** Algen in een vijver: elke dag komt er een deel bij, en dat deel wordt kleiner naarmate de vijver voller raakt (de factor `1 - n / maximum`). Dat afremmen is een aanname; licht hem in twee zinnen toe en leid hem niet af. Het model heeft geen toeval, dus één run is genoeg. De instellingen zijn start, groei en maximum; zeg niet "parameter" (zie R1.1).

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de gevoeligheid van een model voor één instelling **uitrekenen**: de instelling 10% veranderen, het model opnieuw draaien en het verschil in procenten uitdrukken (toepassen). Je laat het zien bij controle 1, 2 en 6 en exit-ticket vraag 1.
2. **aanwijzen** welke instelling op een gegeven moment het gevoeligst is (toepassen). Je laat het zien bij controle 3 en 4 en exit-ticket vraag 2.
3. een uitkomst als bereik **opschrijven** als een instelling onzeker is, zoals "tussen 525 en 775" (toepassen). Je laat het zien bij controle 5 en exit-ticket vraag 3.

De doelen komen pas op slide 6: de klas ziet eerst zelf dat niet elke 10% even zwaar telt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een lus | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Geeft het algenmodel, bedient de grafiek | Stemt, noemt een percentage |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Voordoen | 7 en 8 | Doet één meting voor, controle 1 en 2 | Zegt mee, schrijft op |
| 0:17 | Uitleg: volgorde van invloed | 9 en 10 | Zet drie percentages op volgorde, controle 3 | Schrijft een letter op |
| 0:20 | Uitleg: het moment telt | 11 tot 13 | Laat gokken, toont dag 30, controle 4 | Gokt, schrijft op |
| 0:24 | Uitleg: een bereik | 14 en 15 | Draait het model twee keer, controle 5 | Voorspelt, schrijft op |
| 0:28 | Begeleide inoefening | 16 | Ik doe, wij doen, jij doet | Werkblad opdracht 1, controle 6 |
| 0:34 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 5 minuten, en de klas zegt de drie stappen zelf.

> **Loopt de les uit?** Sla slide 11 (de gok voor dag 30) over; de klas ontdekt dag 30 dan in opdracht 2. Laat iedereen in het zelfstandig werken alleen opdracht 2 maken. Sla controle 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat is `n` na drie dagen als de lus elke dag 50% van `n` erbij telt? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (33,75): 10, 15, 22,5, 33,75.
- A (15): één dag geteld. B (22,5): een ronde te weinig.
- D (25): drie keer 5 erbij; de leerling ziet niet dat `n` zelf groeit.

Daarna mondeling: "Is `0.1 + 0.2 == 0.3` in Python waar?" Nee, kommagetallen zijn benaderingen. Daarom ronden we de percentages straks af met `round`.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Niet elke instelling telt even zwaar: 10% erbij geeft verschillende veranderingen | De naam, code |
| 1 | 7 | Gevoeligheid meten: één instelling 10% veranderen, opnieuw draaien, verschil in procenten | Een instelling lager maken (werkblad) |
| 2 | 9 | Op volgorde van invloed zetten; de grootte telt, niet het min-teken | Een formule voor gevoeligheid |
| 3 | 11 en 12 | De volgorde hangt af van het moment: dag 12 is anders dan dag 30 | |
| 4 | 14 | Een onzekere instelling geeft een bereik: draai het model twee keer | Statistiek |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over gevoeligheid.

1. Slide 3: laat het model lezen. "De vijver groeit per dag een deel van wat er is, en dat deel wordt kleiner als de vijver voller raakt." Iedereen kiest A, B of C; tel de stemmen op het bord.
2. Slide 4: laat vóór elke klik twee leerlingen een percentage noemen. Klik 1: start +10% geeft 4,3%. Klik 2: groei +10% geeft 18,2%. Klik 3: maximum +10% geeft 5,1%. Klik 4: de volgorde.
3. Een leerling legt uit waarom start maar 4,3% geeft.
4. Slide 5 geeft de naam: gevoeligheid.

Helpende vragen: "Waarom is de uitkomst bij start niet ook 10% hoger?" en "Wat valt je op bij de groei?"

**Slide 9, 1 minuut.** Lees de drie percentages op volgorde voor. "Groei staat bovenaan. Daar telt een fout het zwaarst, dus daar meet ik het nauwkeurigst. Bij start mag ik slordiger zijn."

**Slides 11 en 12, 3 minuten.** Laat eerst gokken welke instelling na 30 dagen het zwaarst telt. Klik dan: na 30 dagen zit de vijver vol, en alleen het maximum telt nog (10,0%).

**Slide 14, 3 minuten.** "Weet je de groei niet precies? Draai het model met 0,45 en met 0,55." Dat geeft 525 en 775 na 12 dagen. "Eén getal doet alsof je meer weet dan je weet. Schrijf: tussen 525 en 775."

**Verbinding:** zeg na klik 4 van slide 7 dat dit dezelfde 18,2 is als de balk van de groei op slide 4.

## Voordoen (hardop denken)

**Slide 7, 5 minuten.** Eén klik per stap. Zeg de waarden hardop (656, 775, 18,2).

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst draai ik het model met de gemeten waarden. Dat is mijn basis: 656." |
| 2 | "Nu maak ik alleen de groei 10% hoger: 0,55. De rest laat ik precies zo, anders weet ik niet wat welk effect deed." |
| 3 | "Hoeveel meer is het? Het verschil delen door de basis, keer 100. Door de basis, want ik vergelijk met waar ik begon." |
| 4 | "Afgerond op één decimaal: 18,2. Groei 10% hoger geeft 18,2% meer algen." |

Laat de klas daarna de drie stappen zelf zeggen: verander één ding, draai opnieuw, deel het verschil door de basis. Vraag op het wisbordje: "Een model geeft met de gewone waarden 400, en met 10% hogere groei 460. Is 460 de basis, ja of nee?" (controle 1). Haakt iemand af, laat dan de balk van slide 4 zien en ga een klik terug.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Gewone waarden geven 400, 10% hogere groei geeft 460. Is 460 de basis, ja of nee? | Nee | 1 | Zeg: de basis is altijd de uitkomst met de onveranderde waarden (400) |
| 2 | 8 | Groei van 200 naar 230: hoeveel procent? | A (15%) | 1 | Voorbeeld op het bord: van 100 naar 120 |
| 3 | 10 | Eén instelling nauwkeuriger meten voor dag 12? | B (groei) | 2 | Terug naar slide 4, klik 4 |
| 4 | 13 | Voorspelling voor dag 60: wat meet je goed? | C (maximum) | 2 | Zet dag 5 en dag 30 naast elkaar |
| 5 | 15 | Maximum 900 tot 1100: bereik op dag 30? | D (900 tot 1100) | 3 | Slide 14, terug tot klik 3 |
| 6 | 16 | Opdracht 1c: percentage van vertrek, en de volgorde | −7,3%; groei, start, vertrek | 1 en 2 | Doe opdracht 1c samen |

Wat een fout antwoord betekent:

- Moment 1, ja: de leerling verwart de basis met de nieuwe uitkomst na het veranderen van een instelling.
- Moment 2, B (30%): niet door de basis gedeeld. C (30): het verschil in plaats van een percentage. D (115%): nieuw gedeeld door oud.
- Moment 3, A (start): denkt dat het begin het meest telt omdat het eerst komt. C (maximum): kiest het grootste getal. D: denkt dat elke fout even zwaar telt.
- Moment 4, B (groei): neemt het antwoord van dag 12 over. D: alles even zwaar.
- Moment 5, A (0 tot 1100): een bereik dat niets zegt. B (precies 1000): geen bereik. C (656 tot 1000): rekent met dag 12.
- Moment 6: wie deelt door 2974 gebruikt de verkeerde basis. Wie 7,3 zonder min-teken schrijft, heeft de volgorde goed maar de richting niet.

**Slide 16, 6 minuten: werkblad opdracht 1.** Het model van een app, met dezelfde aanpak.

- 1a doe jij voor op het bord (start: 10,0%); de klas zegt de stappen.
- 1b in tweetallen (groei: 20,7%).
- 1c alleen (vertrek: −7,3%). Daarna op het wisbordje het percentage en de volgorde: moment 6.

Zeg erbij: het min-teken zegt de richting, de grootte zegt de gevoeligheid.

## Zelfstandig werken

**Slide 17, 12 minuten.** Begin pas als moment 5 en 6 goed gingen; doe anders eerst opdracht 1c klassikaal.

De slide geeft de route: basis maakt opdracht 2 en 3, verdieping opdracht 2, 4 en 5. Opdracht 2 doen leerlingen in tweetallen die jij samenstelt: de bestuurder typt en zegt hardop wat hij doet, de navigator denkt mee; na drie minuten wisselen ze. De rest maken ze alleen. Wie klaar is, begint aan opdracht 6.

| Opdracht | Inhoud | Basis | Verdieping |
| --- | --- | --- | --- |
| 1 | De app: drie percentages en de volgorde | samen | samen |
| 2 | Dag 5, 12 en 30 in Python | in de les | in de les |
| 3 | Een uitkomst als bereik | in de les | overslaan |
| 4 | 1%, 10% en 50% hoger | extra | in de les |
| 5 | Twee instellingen tegelijk | niet | begin in de les, rest thuis |
| 6 | Een kleine fout die groot wordt | huiswerk (15 min) | huiswerk (15 min) |

Huiswerk: basis ongeveer 15 minuten, verdieping ongeveer 25 minuten. De computer opstarten telt mee in de tijd.

Loop eerst langs wie bij de wisbordjes twijfelde. Vraag bij opdracht 2 "Hoe controleer je dat?" en bij opdracht 3 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Op een briefje met naam, inleveren bij de deur:

1. Groei gaat van 50 naar 56. Hoeveel procent is dat? (doel 1, antwoord 12%)
2. Welke instelling is op dag 30 het gevoeligst? (doel 2, antwoord maximum)
3. Na 12 dagen: 399 algen bij groei 0,4 en 870 bij groei 0,6. De groei ligt ertussen. Wat schrijf je op? (doel 3, antwoord "tussen 399 en 870 algen na 12 dagen")

Na de les: vraag 1: 12% … %, 10,7% … % (gedeeld door 56), 6 … %, anders … %. Vraag 2: maximum … %, groei … %, anders … %. Vraag 3: bereik … %, één getal … %, anders … %. Heeft minder dan 80% vraag 3 goed, laat de klas dan aan het begin van de volgende les een model twee keer draaien en de uitkomst als bereik opschrijven.

**Slide 19.** "Meet het gevoeligste getal het nauwkeurigst."

## Differentiatie havo/vwo

Deze les is alleen voor vwo. Binnen vwo zijn er twee routes:

- **Basis:** gevoeligheid meten en op volgorde zetten (opdracht 1 en 2), en een bereik opschrijven (opdracht 3).
- **Verdieping:** opdracht 4 (de gevoeligheid hangt af van hoe groot de verandering is, dus "10%" is een afspraak) en opdracht 5 (de effecten van twee instellingen tellen niet gewoon op).
- **Iedereen thuis:** opdracht 6, een model dat een heel klein verschil in het begin opblaast.
- **Meer steun nodig:** vul bij opdracht 1 samen de basis en één rij in op het bord. Laat de leerling eerst hardop zeggen wat de basis is.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Gevoeligheid | gevoeligheid | Hoeveel procent de uitkomst verandert als je één instelling 10% verandert | Groei 10% hoger geeft 18,2% meer algen | Het verschil in algen zelf (+119) |
| Basis | basis | De uitkomst met de gewone waarden, waarmee je vergelijkt | 656 algen na 12 dagen | De uitkomst na een verandering |
| Bereik | bereik | De laagste en hoogste uitkomst als een instelling onzeker is | Tussen 525 en 775 algen | De beste schatting (656) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het percentage rekenen vanaf de nieuwe uitkomst in plaats van vanaf de basis | Moment 1, ja; moment 2, D | Slide 7, klik 3: "vergeleken met waar ik begon" | Noem eerst de basis | [Cincinatus en Sheffet (2016)](https://ijres.net/index.php/ijres/article/view/825), slot, 'Misconception: If the bigger number is bigger by 32% …' |
| Eén getal is het antwoord | Moment 5, B; exit-ticket vraag 3 | Slide 14: "Eén getal doet alsof je meer weet dan je weet" | Draai het model twee keer | [Volkwyn (2005)](https://open.uct.ac.za/bitstreams/5f1612ec-a1ef-486e-a958-1812ac8d7157/download), hoofdstuk 1, 'point paradigm' en bespreking van Evangelinos e.a. (1998) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 2 tot en met 6.
- Het algenmodel en het app-model zijn bedoeld om mee te rekenen; het zijn geen metingen.
- Slide 4 en 12 tonen hetzelfde algenmodel als opdracht 2.
