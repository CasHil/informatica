# Lesplan K4.1: Waarom chips van telefoon tot supercomputer verschillen

Jij ontwerpt de chip: hoeveel kernen, hoe snel, en hij mag niet te heet worden. In drie rondes kiest de klas voor steeds een ander apparaat en andere taak. De winnaar van de eerste ronde valt later tegen. De leerlingen ontdekken dat er geen beste chip bestaat. Daarna kunnen ze uitleggen waarom chips al jaren meer kernen krijgen in plaats van een hogere snelheid.

| | |
| --- | --- |
| **Code** | K4.1 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K4 Variatie in computerarchitectuur |
| **Eindtermen** | K4 (variatie in computerarchitectuur verklaren uit technologische ontwikkelingen en toepassingsdomeinen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | havo: K3.2 Programmeren in machinetaal; vwo: K3.3 Lussen en geheugen |
| **Volgende les** | havo: K4.2 Eindopdracht; vwo: K4.3 Snellere processors, daarna K4.2 |
| **Voorkennis** | de instructieset en de gedachte dat je wat niet op de kaart staat uit wat er wel op staat bouwt (3 × x met `TEL`; K3.1, [lesplan](../../K3-machinetaal/K3.1-de-instructieset/lesplan.md)); vwo-opdracht 5 van K3.1 (een instructie `MAAL` erbij); de fysieke laag, processor en geheugen (E1.1 tot en met E1.3); transistors en poorten als bouwstenen van een chip (K2); machinecode hoort bij één soort processor (E1.5) |

**Het model.** De chipkiezer is een eenvoudig model, geen meting: tijd = 100 : klok × ((1 − p) + p : kernen) en vermogen = 0,25 × kernen × klok³ (in watt). Het eerste deel is de wet van Amdahl: een deel p van het werk kun je verdelen over kernen, de rest blijft na elkaar. Het tweede deel is een vereenvoudiging: een hogere klok vraagt een hogere spanning en kost daardoor veel meer energie. Zeg dit bij de ontdekking.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. voor een apparaat en een taak een chip **kiezen** (kernen, klok, instructieset) en die keuze verklaren uit de grens (energie, warmte, prijs) en de taak (te verdelen of niet) (toepassen). Je laat het zien met de drie vragen bij een apparaat.
2. **uitleggen** waarom chips sinds ongeveer 2005 meer kernen kregen en geen hogere klok (begrijpen). Je laat het zien in twee zinnen over Moore, warmte en kernen.
3. twee instructiesets **vergelijken** met een voorbeeld: `MAAL` maakt programma's korter en de chip ingewikkelder (analyseren). Je laat het zien met één voordeel en één nadeel.

De doelen komen pas op slide 7: de klas ziet eerst met de chipkiezer dat geen chip overal wint.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over 3 × x, overzicht van het thema | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot 6 | Speelt drie rondes met de chipkiezer | Kiest en voorspelt (opdracht 1) |
| 0:12 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:13 | Voordoen | 8 tot 10 | De drie vragen bij een deurbel, wisbordvraag | Kijkt, schrijft een letter op |
| 0:17 | Uitleg: Moore en warmte | 11 tot 14 | Moore, warmte, kernen; wisbordvraag | Gokt, voorspelt |
| 0:25 | Uitleg: instructiesets | 15 en 16 | Zet `MAAL` naast `TEL`, wisbordvraag | Rekent mee |
| 0:30 | Begeleide inoefening | 17 | Supercomputer samen, rest alleen | Werkblad opdracht 2 |
| 0:34 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:45 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 11 tot en met 13: 6 minuten, met een gok van de klas bij Moore en bij de warmte.

> **Loopt de les uit?** Laat eerst ronde 3 van de chipkiezer vallen. Sla daarna slide 12 over en zeg alleen: "Een dubbele klok vraagt acht keer zoveel vermogen, dus energie per seconde." Kort het zelfstandig werken in: havo alleen opdracht 2, vwo opdracht 3 en 4. Sla controle 1 tot en met 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** Er is geen `MAAL`. Hoe maak je 3 × x? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`LAAD x` en twee keer `TEL x`).
- A: denkt dat wat niet in de instructieset staat, niet kan.
- C: verwart `BEWAAR` met rekenen.
- D: gebruikt een instructie die niet bestaat.

Heeft minder dan 80% het goed, laat slide 15 van K3.1 nog eens zien. Vraag daarna mondeling: "Waarom draait een programma voor een telefoon niet zomaar op een pc?" Machinecode hoort bij één soort processor (E1.5, over machinecode).

**Slide 3, 1 minuut.** Het overzicht: vandaag waarom chips verschillen, daarna voor havo de eindopdracht K4.2 en voor vwo eerst K4.3. Zeg nog niet wat de chipkiezer laat zien.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 6 | De beste chip hangt af van het apparaat en de taak | De formule |
| 1 | 8 en 9 | Drie vragen: grens, te verdelen werk, nodige instructies | Metingen van echte chips |
| 2 | 11 tot 13 | Moore levert transistors, warmte stopt de klok, dus meer kernen | Hoe transistors kleiner worden |
| 3 | 15 | Meer instructies: kortere programma's, ingewikkelder chip | Pijplijnen (K4.3) |

**Slides 4 tot 6, 9 minuten.** De klas ontdekt zelf dat geen chip overal wint.

1. Slide 4: zeg de regels. Een kern is een processor op de chip, de kloksnelheid is het aantal slagen per seconde, en het apparaat bepaalt hoeveel vermogen mag. Het is een model, geen meting.
2. Slide 5: drie rondes van 2 minuten (werkblad opdracht 1). Iedereen schrijft eerst een keuze en een voorspelde tijd op. Voer dan de keuze van een leerling in en klik op **Toon de beste drie**. Een leerling legt uit waarom de winnaar wint.
3. Slide 6: "De beste chip hangt af van de taak en het apparaat."

| Ronde | Apparaat en taak | Beste keuze | Ter vergelijking |
| --- | --- | --- | --- |
| 1 | Telefoon (5 W), goed te verdelen | 16 kernen, 1 GHz: 15,6 | 2 kernen, 2 GHz: 27,5 |
| 2 | Telefoon, bijna alles na elkaar | 2 kernen, 2 GHz: 47,5 | 16 kernen, 1 GHz: 90,6 |
| 3 | Laptop (30 W), bijna alles na elkaar | 1 kern, 4 GHz: 25 | 8 kernen, 2 GHz: 45,6 |

Helpende vragen: "Waarom wint hier de langzame chip?", "Wat doen de andere kernen?" en "Welke chip kies je als je niet weet welk werk komt?"

**Slides 11 tot 13, 6 minuten.**

1. Slide 11, Moore: laat vooraf gokken: "Als het aantal transistors elke twee jaar verdubbelt, hoeveel zijn het er dan in 2022?" Klik door; een leerling vergelijkt de gok met de echte chip. Verdubbelen geeft ongeveer 110 miljard (109 miljard uitgerekend); de echte chip heeft er 80 miljard.
2. Slide 12, warmte: vraag vóór de eerste klik: "Een kern op 2 GHz in plaats van 1 GHz: hoeveel keer zoveel vermogen, dus energie per seconde?" Iedereen schrijft een getal op; het goede antwoord is 8.
3. Slide 13: de conclusie. Meer transistors, maar de klok kan niet verder omhoog, dus komen er meer kernen.

**Slide 15, 4 minuten.** 5 × x zonder en met `MAAL`: zes tegen drie instructies. "`MAAL` kost de chip een vermenigvuldiger, een stapel optellers zoals in K2.2 en K2.4, en duurt langer dan `TEL`. Kost `MAAL` drie slagen, dan is het 6 tegen 5. Kost hij vijf slagen, dan wint het programma zonder `MAAL`."

**Verbinding:** op slide 15 verbind je de machinetaal van K3.1 met wat een instructie de chip kost.

## Voordoen (hardop denken)

**Slide 9, 4 minuten.** Een slimme deurbel, de drie vragen, één klik per vraag.

De zinnen per klik staan in de notities.

Vraag daarna: "Wat kies je anders bij een videodeurbel die live beeld verwerkt?" Meer kernen of een speciale chip voor beeld: dat werk is wel te verdelen.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Thermometer die jaren op een klein batterijtje werkt: wat telt het zwaarst? | C (energie) | 1 | Slide 9, klik 1: eerst de grens |
| 2 | 14 | Alles gaat na elkaar en je verdubbelt de kernen. Wat gebeurt er? | D (bijna niets) | 1 en 2 | Ronde 3: 25 tegen 45,6 |
| 2b | 14 | Zijn acht kernen hetzelfde als één kern met een acht keer zo hoge klok? (ja of nee) | Nee, acht kernen zijn acht processors naast elkaar | 1 en 2 | Slide 12: een hogere klok maakt één kern sneller en kost veel energie; slide 13: kernen werken naast elkaar |
| 3 | 16 | Chip B heeft `MAAL`, chip A niet. Welke zin klopt? | A (korter, ingewikkelder chip) | 3 | De klokslagen op het bord: 6 tegen 5, en 6 tegen 7 |
| 4 | 17 | Supercomputer voor weermodellen: welke chips? | B (veel kernen en grafische chips) | 1 | De drie vragen hardop bij de supercomputer |

Wat een fout antwoord betekent:

- Moment 1, A (klok): denkt dat sneller altijd beter is. B (kernen): kernen helpen niet bij één klein werkje. D (geheugen): een thermometer heeft weinig geheugen nodig.
- Moment 2, A (twee keer zo snel): denkt dat kernen altijd werk verdelen. B: verwart kernen met een tragere chip. C: denkt aan een fout.
- Moment 2b, ja: de leerling ziet een kern niet als een processor en haalt kernen en klok door elkaar.
- Moment 3, B (altijd sneller): vergeet dat `MAAL` langer duurt. C: draait het om. D: denkt dat een nieuwe instructie een oude vervangt.
- Moment 4, A: denkt dat het werk niet te verdelen is. C: neemt de grens van een horloge. D: vergeet dat rekenen kernen vraagt.

**Slide 17, 4 minuten: werkblad opdracht 2.**

1. Jij hebt de deurbel al voorgedaan (slide 9).
2. Eerst de vraag op het wisbordje (moment 4). Vul daarna samen de rij van de supercomputer in: de grens is stroom en koeling, het werk is extreem goed te verdelen, dus heel veel kernen en vaak grafische chips. Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
3. Iedereen doet telefoon, server en thermostaat alleen.

## Zelfstandig werken

**Slide 18, 11 minuten.** Begin pas als controle 3 en 4 goed gingen. Anders maak je eerst opdracht 2 samen af. Alles kan op papier; een rekenmachine mag.

Havo maakt opdracht 2, 3a en 3b, vwo opdracht 3a, 3b, 4 en 5. De eerste twee minuten werkt iedereen alleen, daarna eerst de buur, dan jij. Wie klaar is, maakt opdracht 6 en daarna 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | Drie rondes met de chipkiezer | samen | samen |
| 2 | vastzetting | Chips kiezen voor vier apparaten | in de les | huiswerk |
| 3 | vastzetting | Rekenen met het model | a en b; c huiswerk | a en b; c huiswerk |
| 4 | verdieping | Waarom 64 kernen niet 64 keer zo snel zijn | extra | in de les |
| 5 | verdieping | `MAAL` en klokslagen | extra | in de les |
| 6 | synthese | Moore narekenen, een chip voor een fietsslot | huiswerk | huiswerk |
| 7 | synthese | Wanneer zijn meer kernen even snel als een hoge klok? | extra | extra |

Huiswerk: havo opdracht 3c en 6, vwo 2, 3c en 6, plus wat niet af is (samen 15 tot 20 minuten). Een computer is niet nodig. Wie bij controle 3 of 4 fout had, doet eerst met jou opdracht 2. Vraag tijdens het rondlopen: "Welke van de drie vragen gebruik je nu?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 4 en 5).

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Waarom kregen chips meer kernen in plaats van meer GHz? (doel 2)
2. Noem een taak voor veel kernen en een taak voor één kern. (doel 1)
3. Noem een voordeel en een nadeel van een chip met `MAAL`. (doel 3)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2 goed … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 1 of 2 goed, begin de volgende les dan met een wisbordvraag over de drie vragen bij een nieuw apparaat. Is vraag 3 zwak, zet de klokslagen van `MAAL` (6 tegen 5) nog eens op het bord.

**Slide 20.** Vooruitblik: de eindopdracht (vwo doet eerst K4.3). De leerling kiest een schakeling of een machinetaalprogramma en verantwoordt de keuze met de drie vragen van vandaag.

## Differentiatie havo/vwo

- **Havo:** kiezen en verklaren met de drie vragen, het verband tussen Moore, warmte en kernen, en een extra instructie als voorbeeld. Rij A van opdracht 3 is voorgedaan.
- **Vwo:** daarbovenop rekenen met het model (opdracht 3), de grens van Amdahl (4: hoogstens 1 : (1 − p) keer zo snel) en de klokslagen van `MAAL` (5). Daarmee kan de leerling in K4.2 de verantwoording met getallen onderbouwen.
- **Sneller klaar:** opdracht 6 en daarna 7.
- **Meer steun nodig:** opdracht 3 met ook rij B voorgerekend, of alleen de drie vragen bij de vier apparaten.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Kern | kern | Een processor op de chip | Een telefoonchip met zes kernen | De hele chip |
| Kloksnelheid | kloksnelheid (kort: klok) | Het aantal slagen per seconde van een kern | 2 GHz is twee miljard slagen | Het aantal kernen |
| Instructieset | instructieset | De lijst instructies die een chip kent | `LAAD`, `TEL` en `MAAL` | Het programma zelf |

Voor deze les is geen onderzoek naar misconcepties gevonden.

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling, met de feitenkaart op de achterkant. Deel het uit bij slide 4; dan doen ze alleen opdracht 1.
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines.
- Slide 5 (de chipkiezer) bedien je zelf, in het venster dat de klas ziet.
- **Feiten en bronnen.** Getallen en jaartallen zijn afgerond (geraadpleegd 26 december 2026):
  - Transistors per chip (slide 11): 1971 2300; 1978 29 duizend; 1985 275 duizend; 1993 3,1 miljoen; 2000 42 miljoen; 2006 291 miljoen; 2020 16 miljard; 2022 80 miljard. Bron: Wikipedia, "Transistor count", https://en.wikipedia.org/wiki/Transistor_count.
  - De wet van Moore: G. Moore, "Cramming more components onto integrated circuits", Electronics, 1965 (elk jaar), en 1975 (elke twee jaar).
  - Kloksnelheid: rond 2005 ongeveer 3,5 GHz, daarna nauwelijks hoger (turbo in 2024 tot 6,2 GHz). Bronnen: H. Sutter, "The Free Lunch Is Over", Dr. Dobb's Journal 30(3), maart 2005, https://www.cs.utexas.edu/~lin/cs380p/Free_Lunch.pdf; Intel, specificaties Core i9-14900KS, https://www.intel.com/content/www/us/en/products/sku/237504/specifications.html (geraadpleegd 8 december 2026). De eerste pc's met een chip met twee kernen: Intel, persbericht van 18 april 2005, https://intel.com/pressroom/archive/releases/2005/20050418comp.htm.
  - De feitenkaart geeft ruwe ordes van grootte, geen specificaties van een bepaald apparaat. Supercomputer: nummer 1 van november 2025, El Capitan, heeft 11,3 miljoen kernen, processors op 1,8 GHz en gebruikt 29,7 miljoen watt, https://www.top500.org/lists/top500/2025/11/.
  - Instructiesets: 99% van de smartphones gebruikt Arm (https://www.arm.com/markets/consumer-technologies/smartphones); x86 is de instructieset van de chips van Intel en AMD (https://www.tomshardware.com/tech-industry/semiconductors/how-arm-is-working-its-way-into-pcs-and-data-centers-inside-the-products-and-trends-behind-the-hype); RISC-V is een open standaard (https://en.wikipedia.org/wiki/RISC-V). Wat op welk apparaat zit, is een regel met uitzonderingen.
