# Lesplan D1.8: Herhalen met for en range

Wat zou `for i in range(5)` doen? De klas gokt en is verbaasd: het begint bij 0, de 5 komt er niet in voor en toch zijn het vijf getallen. Daarna leggen de leerlingen dit naast de lus uit de vorige les en strepen ze weg wat `range` nu zelf doet. Aan het eind bouwen ze een totaal op in een lus en kiezen ze per probleem tussen `for` en `while`.

| | |
| --- | --- |
| **Code** | D1.8 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: herhaling met een vast aantal rondes) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.7 Herhalen met while |
| **Volgende les** | D1.9 Practicum: een raadspel programmeren |
| **Voorkennis** | de tellus met `while`: start, voorwaarde en stap, een spoortabel invullen, een lus die stopt als er iets gebeurt (D1.7); `x = x + 1` met "eerst rechts uitrekenen" (D1.2); `input()` en `int()` (D1.3); `%` (D1.4); `if`, `elif`, `else` (D1.5, D1.6) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **voorspellen** welke getallen `range(n)`, `range(start, stop)` en `range(start, stop, stap)` opleveren (toepassen). Je laat het zien door die getallen op te schrijven.
2. **kiezen** tussen `for` en `while` (toepassen). Je laat het zien door bij een situatie het goede woord op te schrijven, en bij `for` de lus met de juiste `range`.
3. een lus waarin een totaal wordt opgebouwd met de hand **uitvoeren** (toepassen). Je laat het zien door een spoortabel met `i` en `totaal` in te vullen en de uitvoer op te schrijven.

De doelen komen pas op slide 6: de klas ziet eerst zelf dat `range` drie regels van de tellus overneemt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een tellus met `while` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Laat een onbekend programma gokken, zet het naast de tellus | Gokt de uitvoer, zoekt de verdwenen regels |
| 0:09 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:10 | Uitleg: `range(n)` | 7 | Getallenlijn, één klik per getal | Zegt het volgende getal |
| 0:13 | Controle van begrip | 8 | Wisbordvraag | Schrijft op |
| 0:15 | Uitleg: de start | 9 | Getallenlijn `range(2, 7)` | Voorspelt, kijkt dan |
| 0:18 | Uitleg: de stap | 10 | Getallenlijn `range(1, 10, 3)` | Voorspelt, kijkt dan |
| 0:21 | Controle van begrip | 11 en 12 | Wisbordvraag, dan instellen op de getallenlijn | Schrijft op, zegt wat je instelt |
| 0:24 | Voordoen | 13 | Speelt de computer bij een totaal | Zegt mee vanaf klik 7 |
| 0:29 | Controle van begrip | 14 | Wisbordvraag | Schrijft op |
| 0:31 | Uitleg: `for` of `while` | 15 | De regel, wisbordvraag | Kiest |
| 0:33 | Begeleide inoefening | 16 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: 5 minuten, en vanaf klik 7 zegt de klas mee.

> **Loopt de les uit?** Sla eerst het instellen op slide 12 over, daarna slide 15; die keuze komt terug bij de start van D1.9 (het raadspel). Sla het totaal (slide 13 en 14) en het exit-ticket nooit over; laat bij tijdnood vraag 4 van het exit-ticket weg.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat zet de tellus met `i = 0` en `while i < 3` op het scherm? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (0 1 2).
- B (1 2 3): de startwaarde niet gelezen. C (0 1 2 3): `<` gelezen als "tot en met". D (stopt nooit): de stap niet gezien.

Vraag daarna mondeling:

- "Wijs aan: de start, de voorwaarde, de stap." Regel 1, 2 en 4.
- Uit S.2 (de les met de robot): "Bij het vierkant stond `herhaal 4 keer:`. Hoe vaak werd het blok uitgevoerd?" Vier keer. Dat is straks `range(4)`.

Dezelfde lus staat op slide 4 naast de `for`-lus. Wie hier 0 1 2 zegt, heeft straks ook de verklaring voor `range(3)`.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Eén regel met `range` doet het werk van start, voorwaarde en stap | Namen, start of stap tussen de haakjes |
| 1 | 7 | `range(n)` levert n getallen: 0 tot en met n - 1. De stop doet niet mee | Waarom computers bij 0 beginnen (D1.13, lijsten) |
| 2 | 9 | Met twee getallen kies je de start | De stap |
| 3 | 10 | Het derde getal is de stap | Een negatieve stap (vwo, opdracht 6) |
| 4 | 13 | Een totaal staat vóór de lus op 0 en groeit elke ronde | `+=`, gemiddelde, grootste of kleinste |
| 5 | 15 | Weet je vooraf hoe vaak, dan `for`; tot er iets gebeurt, dan `while` | `break`, `for` over tekst of lijsten (D1.14, D1.15) |

Stap 1 tot en met 3 zijn hetzelfde plaatje met telkens één getal erbij. In deze les loopt `for` alleen over `range`.

**Slides 3 tot 5, 6 minuten.** Leg tot slide 5 niets uit over `for` en `range`.

1. Slide 3: `for i in range(5):` met `print(i)`. "Je kent for en range niet. Gok toch wat er op het scherm komt." Turf de antwoorden; je verwacht vooral 1 2 3 4 5.
2. Klik: 0, 1, 2, 3, 4. Laat de klas zeggen wat vreemd is: het begint bij 0, de 5 komt er niet in, en toch zijn het vijf getallen. Leg nog niets uit.
3. Slide 4: links de tellus van vorige les, rechts het nieuwe programma. Tweetallen, één minuut: "Welke regels van links hoef je rechts niet meer te typen? Waar zijn ze gebleven?"
4. Een leerling wijst de start, de voorwaarde en de stap aan. Vraag door: "Waar staat de 5 van links rechts?" (tussen de haakjes) "En de 0 en de + 1?" (die doet `range` zelf) "Waarom wordt de 5 niet geprint?" (links staat `i < 5`)
5. Slide 5: één regel doet het werk van drie. Nu pas de namen: een `for`-lus, en `range` levert de getallen.

**Verbinding:** op slide 4 verdwijnen de start, de voorwaarde en de stap van de tellus uit D1.7 in `range`.

**Slides 7, 9 en 10, 9 minuten: de getallenlijn.** Zeg bij elke range dezelfde drie zinnen:

1. "Waar begin ik?" (de dichte stip)
2. "Hoe groot is mijn stap?" (het boogje)
3. "Waar houd ik op, zonder dat getal mee te nemen?" (het open rondje)

Op slide 7 zegt de klas elk getal hardop vóór je klikt. Op slide 9 en 10 schrijft iedereen eerst de getallen op het wisbordje.

| Slide | Wat je zegt bij de laatste klik |
| --- | --- |
| 7 | "Het volgende getal zou 5 zijn. Dat is de stop, het open rondje: die doet niet mee. Ik tel vijf stippen. Het getal tussen de haakjes is het aantal rondes." |
| 9 | "Het volgende zou 7 zijn, weer de stop. Wil ik de 7 erbij, dan is de stop 8." Vraag op het wisbordje: "Hoe schrijf je 1 tot en met 10 met `range`?" (`range(1, 11)`). |
| 10 | "1, 4, 7. Het volgende zou 10 zijn, de stop. Start, stop en stap: dezelfde drie onderdelen als bij de tellus, nu op één regel." |

**Slide 15, 2 minuten.** De regel: "Weet je vooraf hoe vaak? Dan for. Moet het doorgaan tot er iets gebeurt? Dan while." Daarna moment 5. Laat daarna drie keer kiezen met de hand (duim omhoog voor `for`, vuist voor `while`): de tafel van 7 printen (`for`), sparen tot je 100 euro hebt (`while`), tien sommen vragen (`for`).

## Voordoen (hardop denken)

**Slide 13, 5 minuten.** Je rekent 1 + 2 + 3 + 4 uit en speelt de computer. Zeg vooraf het plan: "Ik maak een vakje totaal, met 0 erin. Dan laat ik i langs 1, 2, 3 en 4 lopen, en elke keer tel ik i bij het totaal op." Zeg elke ronde dezelfde twee zinnen:

1. "Wat zat er in totaal?"
2. "Wat komt erbij?"

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "Ik begin met 0. Deze regel staat boven de lus, dus hij draait één keer." |
| 2 | 2 | "range(1, 5). Waar begin ik? Bij 1. i wordt 1." |
| 3 | 3 | "Eerst rechts uitrekenen. Wat zat er in totaal? 0. Wat komt erbij? 1. Samen 1." |
| 4 | 2 | "Terug naar boven. for geeft i het volgende getal: 2." |
| 5 | 3 | "Wat zat er in totaal? 1. Wat komt erbij? 2. Samen 3." |
| 6 | 2 | "Het volgende getal: 3." |
| 7 | 3 | "Wat zat er in totaal? 3. Wat komt erbij? 3. Samen 6." |
| 8 | 2 | "Het volgende getal: 4." |
| 9 | 3 | "Wat zat er in totaal? 6. Wat komt erbij? 4. Samen 10." |
| 10 | 2 | "Het volgende getal zou 5 zijn, de stop. De getallen zijn op, dus de lus is klaar. Ik hoef geen vraag te stellen zoals bij while." |
| 11 | 4 | "In totaal zit 10. Klopt dat? 1 plus 2 plus 3 plus 4 is 10." |

Vanaf klik 7 zegt de klas de twee zinnen mee. Haakt iemand af, ga dan terug naar klik 1 en laat een leerling het totaal van de vorige ronde noemen. Vraag na klik 11: "Waarom staat `totaal = 0` boven de lus en niet erin?" Dan begint het totaal elke ronde opnieuw. Zeg erbij dat `totaal = totaal + i` werkt zoals `x = x + 1` uit D1.2.

**Slide 16, 1a.** "Wat is de start? i = 0, dus 0. De voorwaarde is i kleiner dan 4. De 4 doet niet mee, dus de stop is 4. De stap is 1. Start 0 en stap 1 hoef ik niet op te schrijven: range(4)."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Wat print `for i in range(5): print(i)`? Gok | 0 1 2 3 4 | 1 | Geen norm: de verrassing is de bedoeling |
| 2 | 8 | Hoe vaak komt Hoi op het scherm bij `range(4)`? | B (4 keer) | 1 | Terug naar slide 7: tel de stippen |
| 3 | 11 en 12 | Welke range levert 2, 4, 6, 8? | B (`range(2, 10, 2)`) | 1 | Op slide 12 twee extra voorbeelden instellen |
| 4 | 14 | Totaal met `range(3)` en `+ 10` | C (30) | 3 | Spoortabel op het bord met `i` en `totaal` |
| 5 | 15 | Om een wachtwoord vragen tot het klopt: welke lus? | B (`while`) | 2 | Komt terug bij de start van D1.9 |
| 6 | 16 | De regel met `for` van opdracht 1c | `for i in range(5, 50, 5):` | 2 | 1c samen op het bord |

Wat een fout antwoord betekent:

- Moment 2, A (3 keer): de stop weggelaten en bij 1 begonnen. C (5 keer): 0 tot en met 4 geteld. D: denkt dat er niets gebeurt als `i` niet in het blok staat.
- Moment 3, A: de stop doet niet mee, dus dit levert 2, 4, 6. C: de stap vergeten. D: het tweede getal als stap gelezen.
- Moment 4, A (10): denkt dat het totaal elke ronde opnieuw begint. B (20): twee rondes geteld. D (3): de rondes geteld.
- Moment 5, A: "je telt pogingen, dus for". Tellen kan ook in een `while` (D1.7, het wachtwoord in opdracht 5c); het gaat erom of je vooraf weet hoe vaak.
- Moment 6, `range(5, 45, 5)`: de laatste stap van de stop afgetrokken. `range(5, 50)`: de stap vergeten. `range(50, 5, 5)`: start en stop omgedraaid.

**Slide 12.** De getallenlijn die je zelf bedient; hij staat op antwoord A van moment 3. Klik op "Alles" (2, 4, 6) en zet de stop op 10. Is er tijd, vraag dan: "Welke range levert 4, 8, 12, 16?" en stel het antwoord in, bijvoorbeeld `range(4, 17, 4)`. De lijn loopt tot 20.

**Slide 16, 4 minuten: werkblad opdracht 1.** Drie tellussen herschrijven als `for`.

1. Lus a schrijf jij op het bord; de klas zegt voor.
2. Lus b in tweetallen. Vraag bij wie twijfelt: "Doet 10 nog mee bij `<= 10`?"
3. Lus c alleen. Daarna de regel met `for` op het wisbordje (moment 6).

## Zelfstandig werken

**Slide 17, 9 minuten.** Begin pas als moment 4 en 6 goed gingen. Anders doe je 1c op het bord en maakt iedereen alleen opdracht 2a (havo) of 3a (vwo).

De slide geeft de route: havo maakt opdracht 2, 3 en 4a, vwo opdracht 3, 4 en 6a. De eerste twee minuten werkt iedereen alleen. Wie vastloopt, leest eerst een hint onderaan het werkblad. Wie klaar is, maakt 4e, opdracht 7 of 8. Opdracht 3, 4b tot en met 4e, 6 en 7 zijn op de computer.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Een tellus herschrijven als `for` | samen | samen |
| 2 | vastzetting | Welke getallen levert een range, en andersom | in de les | overslaan |
| 3 | vastzetting en verdieping | De tafel van 7, daarna een tafel naar keuze | in de les | in de les |
| 4 | vastzetting en verdieping | Een totaal: spoortabel, som tot 100, even getallen, gemiddelde | a in de les, b tot d thuis | a tot d in de les |
| 5 | verdieping | Zes situaties: `for` of `while`? | huiswerk | huiswerk |
| 6 | verdieping | Aftellen met een negatieve stap | extra | a in de les, b en c thuis |
| 7 | verdieping | Een lus in een lus: een tabel van tafels | extra | huiswerk |
| 8 | verdieping | Andere rijen maken met `range(5)` | extra | extra |

Huiswerk: havo maakt 4b tot en met 4d en opdracht 5 (ongeveer 15 minuten), vwo opdracht 5, 6b, 6c en 7 (ongeveer 20 minuten). Wie thuis geen Python heeft, schrijft de programma's op papier.

Wie moment 4 of 6 fout had, begint met jou aan 3a. Vraag "Wat is je volgende stap?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 4). Veel gezien:

- `range(1, 10)` voor 1 tot en met 10;
- de dubbele punt vergeten;
- `range(10)` voor de tafel, zodat hij bij 0 keer 7 begint;
- `totaal = 0` in het blok.

Opdracht 7 leg je niet klassikaal uit; een lus in een lus komt terug bij D1.17 (lijst van dictionaries).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur.

1. Wat leveren `range(4)` en `range(3, 9, 2)`? (doel 1, 0 1 2 3 en 3 5 7)
2. Schrijf als `for`: 1 tot en met 5. (doel 2, `for i in range(1, 6):` met `print(i)`)
3. Wat print het programma op de slide? `totaal = 0`, `for i in range(1, 4):`, in het blok `totaal = totaal + i`, daarna `print(totaal)`. (doel 3, 6)
4. Tien sommen vragen: `for` of `while`? (doel 2, `for`)

Na de les: vraag 1 goed … %, 1 2 3 4 bij `range(4)` … %. Vraag 2 `range(1, 6)` … %, `range(1, 5)` of `range(5)` … %. Vraag 3 6 … %, 10 of 4 … %. Vraag 4 `for` … %. Heeft minder dan 80% vraag 4 goed, neem dan bij de start van D1.9 een minuut extra voor de regel. Heeft minder dan 80% vraag 1 goed, geef opdracht 2 dan als extra huiswerk aan vwo.

**Slide 19, 1 minuut.** Vooruitblik: kiezen, herhalen tot er iets gebeurt en een vast aantal keer herhalen komen volgende les samen in één spel.

## Differentiatie havo/vwo

- **Havo:** ranges lezen en schrijven op papier (opdracht 2) hoort bij de basis. Een negatieve stap en een lus in een lus zijn extra.
- **Vwo:** slaat opdracht 2 over, maakt opdracht 4 in de les en werkt met een negatieve stap (opdracht 6). Opdracht 7 is een voorproefje van een lus in een lus.
- **Sneller klaar:** 4e (het gemiddelde), opdracht 7 of 8.
- **Meer steun nodig:** laat bij elke range een getallenlijn tekenen, met een dichte stip voor de start en een open rondje voor de stop. Bij opdracht 3 staat het programma klaar op de range na.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| For-lus | `for`-lus | Een lus die langs de getallen van een `range` loopt | `for i in range(5):` | `while i < 5:` |
| Range | `range` | Levert de getallen van de start tot vóór de stop, met een stap | `range(1, 10, 3)` levert 1, 4, 7 | `range(5)` met de 5 erbij |
| Totaal | totaal | Een vakje dat vóór de lus op 0 staat en elke ronde groeit | `totaal = totaal + i` | `totaal = 0` in het blok |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `range(5)` levert 1 tot en met 5 | Het meest gegokte antwoord op slide 3 | Laat eerst gokken, zet dan slide 4 ernaast | Slide 4: links staat `i = 0` en `i < 5` | [Alzahrani en Vahid (2021)](https://peer.asee.org/36814.pdf), tabel 8, 'For loop is not inclusive' |
| De stop doet mee | A bij moment 3; `range(1, 10)` voor 1 tot en met 10 | Laat elke range voorspellen met het open rondje | "Tot en met 10 is stop 11" | [Alzahrani en Vahid (2021)](https://peer.asee.org/36814.pdf), tabel 8, 'For loop is not inclusive'; [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.2 (5)(b)(i)(A), over `<` en `<=` in lusvoorwaarden |
| Met `i = i + 1` in het blok sla je rondes over | Schrijft `i = i + 1` in een `for`-lus | Zeg dat `for` elke ronde zelf het volgende getal pakt | De volgende ronde krijgt `i` gewoon het volgende getal | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 32 en 34 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Per leerling een wisbordje, een stift en een briefje voor het exit-ticket.
- Een computer met Python (bijvoorbeeld Thonny) per leerling, voor opdracht 3, 4, 6, 7 en 8.
- Slide 12 is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
