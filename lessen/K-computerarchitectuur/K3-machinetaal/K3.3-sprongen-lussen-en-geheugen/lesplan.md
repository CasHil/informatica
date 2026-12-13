# Lesplan K3.3: Sprongen, lussen en het geheugen in machinetaal

| | |
| --- | --- |
| **Code** | K3.3 |
| **Domein** | K Computerarchitectuur, subdomein K3 Machinetaal |
| **Eindtermen** | K3 (een eenvoudig programma in machinetaal schrijven aan de hand van een instructieset) |
| **Niveau** | alleen vwo (havo slaat deze les over) |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K3.2 Programmeren in machinetaal (havo en vwo) |
| **Volgende les** | K4.3 Sneller dan één instructie tegelijk (vwo) |
| **Voorkennis** | de oefenmachine van K3.1 en K3.2: twintig cellen, elke instructie een getal (opcode en operand), de instructiekaart, een geheugenplan en een tijdelijke cel ([K3.1](../K3.1-de-instructieset/lesplan.md), [K3.2](../K3.2-programmeren-in-machinetaal/lesplan.md)); ophalen, decoderen, uitvoeren, A en de teller (E1.3, [lesplan](../../../E-architectuur/E1-decompositie/E1.3-ophalen-en-uitvoeren/lesplan.md)); `while` en een tellende lus (D1.7, [lesplan](../../../D-programmeren/D1-ontwikkelen/D1.7-while/lesplan.md)) |

**Aansluiting.** Deze les gebruikt de machine, de getallen en `machine.py` van K3.1 en K3.2, en voegt één instructie toe: `SPRING0 n` (opcode 10, dus 1008 is `SPRING0 8`). In K3.1 kreeg `MAAL` op een andere chip ook opcode 10; zeg op slide 7 dat elke chip zijn eigen getallen kiest. Havo slaat deze les over.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **voorspellen** welke cel de machine na `SPRING0` (10nn) uitvoert, als A nul is en als A niet nul is (toepassen). Je laat het zien door bij een cel en een waarde van A de volgende cel te noemen.
2. een lus in machinetaal **aanvullen** met de vier delen test, aftellen, werk en terug (toepassen). Je laat het zien door de somlus aan te vullen, uit te voeren en te zeggen welke instructie herhaalt en welke stopt.
3. **uitleggen** welke cellen een programma mag gebruiken voor gegevens, en wat er misgaat als `BEWAAR` een cel van het programma overschrijft (begrijpen). Je laat het zien in twee zinnen.

De doelen komen pas op slide 6: de klas bedenkt eerst zelf dat de machine "soms springen" nodig heeft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: wat doet 504? | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Vraagt hoe je 1000 keer optelt, toont de lus zonder test | Werkblad opdracht 1 in tweetallen |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: SPRING0 | 7 en 8 | Zet `SPRING0` op de kaart, wisbordvraag | Schrijft een letter op |
| 0:15 | Voordoen | 9 | Voert het productprogramma uit | Voorspelt de teller bij elke sprong |
| 0:21 | Uitleg: vier delen | 10 en 11 | Zet de lus naast Python, wisbordvraag | Wijst de delen aan |
| 0:24 | Uitleg: het geheugen | 12 tot 14 | Toont de indeling en de fout met `BEWAAR 7`, wisbordvraag | Voorspelt wat er misgaat |
| 0:28 | Begeleide inoefening | 15 en 16 | Doet cel 0 en 1 voor, cel 2 en 3 samen | Werkblad opdracht 2 |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:45 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 6 minuten, en de klas voorspelt bij elke sprong de teller.

> **Loopt de les uit?** Ga in het voordoen snel door ronde 2 (de klas voorspelt alleen de sprongen) en laat slide 13 over aan opdracht 4b. Laat de klas bij opdracht 2 alleen de woorden schrijven, niet de getallen. Kort het zelfstandig werken in tot opdracht 3 of 5. Sla controle 4, controle 6 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** In cel 2 staat 504. Welke cel haalt de machine daarna op? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (cel 4). 504 is `SPRING 4`.
- A (cel 3): vergeet de sprong.
- B (cel 2): denkt dat de machine blijft staan.
- D (cel 5): leest de opcode als celnummer.

Heeft minder dan 80% het goed, splits 5 | 04 op het bord en teken de teller: eerst 2, dan 4. Vraag daarna mondeling: "`n = 2`, dan `while n > 0:` met `n = n - 1` erin. Hoe vaak gebeurt `n = n - 1`?" Twee keer (D1.7). En: "Welke instructie herhaalt iets in de machine?" Een `SPRING` terug.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | De machine moet kunnen stoppen op grond van een getal | De naam `SPRING0` |
| 1 | 7 | `SPRING0 n` springt alleen als A nul is, en laat A met rust | Andere voorwaarden (alleen opdracht 5e) |
| 2 | 10 | Een lus heeft vier delen: test, aftellen, werk, terug | Geneste lussen, `for` |
| 3 | 12 en 13 | Programma en gegevens staan in één geheugen; jij kiest de cellen | Registers, stapels |

**Slides 3 tot 5, 8 minuten.** Zeg niets over wat er in cel 1 moet.

1. Slide 3: "Reken 4 keer 2 uit: dat past. Nu 1000 keer 2. Hoe?" Een leerling noemt `SPRING` terug.
2. Slide 4: "In cel 1 staat 700, dat is `TEL #0`: plus 0, er gebeurt niets." Een lege cel kan niet, want 0 is `STOP`. Tweetallen doen werkblad opdracht 1a: vier rondes.
3. Slide 5: klik ronde voor ronde. Uitkomst 4, 8, 12, 16; aantal 1, 0, -1, -2.
4. Vraag: "Na welke ronde had de machine moeten stoppen?" (na ronde 2, aantal 0) en "Wat moet cel 1 doen?" Vat samen: "Cel 1 moet alleen springen als het getal nul is."

**Slide 7, 2 minuten.** Voeg `SPRING0 n` (opcode 10) toe aan de kaart en sluit af met moment 1 op het wisbordje (voorwaardelijke sprong).

**Slide 10, 2 minuten.** Eén deel per klik: test (113, 1008), aftellen (314, 413), werk (112, 215, 412), terug (500). Vraag dan bij de Python-regels: "Welke regel is de test? Welke het werk? En terug?" Terug doet Python zelf, aan het eind van het blok. Sluit af met moment 3 op het wisbordje (lus).

**Slides 12 en 13, 3 minuten.**

1. Slide 12: "Cel 0 tot en met 8 is het programma, 12 tot en met 15 de gegevens, de rest is vrij. Wie bepaalt dat? Ik. Voor de machine zijn het allemaal getallen."
2. Slide 13: "In cel 6 staat nu 407, `BEWAAR 7`. Wat gebeurt er?" Laat de klas voorspellen: loopt door, stopt of loopt vast?
3. Klik door. "`BEWAAR 7` schrijft 4 in cel 7, waar `SPRING 0` stond. De machine haalt 4 op als instructie, en 4 is geen instructie."

**Verbinding:** op slide 10 staat de lus naast `while` uit D1.7.

## Voordoen (hardop denken)

**Slide 9, 6 minuten.** Het productprogramma met `SPRING0 8` in cel 1: 4 keer 2. Eén klik per instructie, 19 klikken. Zeg bij elke klik het getal, de opcode en de operand. Laat voor elke 1008 en 500 voorspellen waar de teller heen gaat.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "113: `LAAD 13`. A wordt 2, het aantal." |
| 2 | "1008: opcode 10, `SPRING0 8`. Is A nul? Nee, dus gewoon naar cel 2. Dit is de test." |
| 3 | "314: `AFTREK 14`. 2 min 1 is 1." |
| 4 | "413: `BEWAAR 13`. Het nieuwe aantal terug in cel 13." |
| 5 | "112: `LAAD 12`, de uitkomst tot nu toe: 0." |
| 6 | "215: `TEL 15`, plus 4. A is 4." |
| 7 | "412: `BEWAAR 12`, de nieuwe uitkomst." |
| 8 | "500: `SPRING 0`. Altijd springen. Ronde één is klaar." |
| 9 tot 16 | "Zelfde cellen, nieuwe getallen. Springt 1008 nu? A is 1, dus nee." Na ronde twee: aantal 0, uitkomst 8. |
| 17 | "`LAAD 13`. A is 0." |
| 18 | "`SPRING0 8`. A is 0, dus nu wel! De teller wordt 8." |
| 19 | "Cel 8: 0, `STOP`. Cel 12 bevat 8. Negentien instructies uit een programma van negen." |

Zeg twee keer: "`SPRING0` kijkt alleen naar A. Het verandert A niet." Dat heeft de klas nodig bij opdracht 2. Haakt iemand af, ga dan terug naar de kaart op slide 7 en zet de teller op het bord.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Is `500` (`SPRING 0`) een voorwaardelijke sprong? | Nee | 1 | Wijs `SPRING` en `SPRING0` naast elkaar aan: `500` springt altijd |
| 2 | 8 | A is 0, in cel 3 staat 1009. Welke cel volgt? | D (cel 9) | 1 | Slide 9, klik 2 en 18 naast elkaar; daarna met A is 5 |
| 3 | 10 | Is een programma van negen instructies zonder `SPRING` terug een lus? | Nee | 2 | Wijs de vier delen aan: zonder sprong terug herhaalt niets zich |
| 4 | 11 | Het aantal begint op 5. Hoe vaak wordt 215 uitgevoerd? | A (5) | 2 | Slide 9: bij 2 was het twee keer |
| 5 | 14 | Welke cel is veilig voor een nieuw getal? | C (cel 10) | 3 | Slide 12: wat staat er in cel 7, en in cel 10? |
| 6 | 16 | Wat staat er na afloop in cel 12? | B (6) | 1 en 2 | Loop opdracht 2 samen na, ronde voor ronde |

Wat een fout antwoord betekent:

- Moment 1, Ja: ziet het verschil tussen altijd springen (`SPRING`) en soms springen (`SPRING0`) nog niet.
- Moment 2, A (cel 4): leest 1009 als `LAAD 9`, of denkt dat er bij nul niet gesprongen wordt. B (cel 3): de machine blijft staan. C (cel 10): neemt de opcode als celnummer.
- Moment 3, Ja: noemt elk lang programma een lus, ook zonder herhaling.
- Moment 4, B (6): telt de laatste test mee als werk. C (1): ziet één ronde. D (4): denkt dat de lus bij 1 stopt.
- Moment 5, A (cel 13): daar staat het aantal. B (cel 7): dat is een instructie. D (cel 15): daar staat het getal 4.
- Moment 6, A (3): alleen de eerste ronde. C (9): drie keer 3. D (0): de beginwaarde.

**Slides 15 en 16, 7 minuten: werkblad opdracht 2.** De instructiekaart ligt erbij.

1. Jij doet cel 0 en 1 voor: "Een lus begint met de test. `LAAD 13` is 113, `SPRING0 8` is 1008. A is nog steeds n."
2. Samen cel 2 en 3, het werk: vraag "Wat staat er nu nog in A, en welke instructie telt de som daarbij op?" (`TEL 12` is 212, `BEWAAR 12` is 412.)
3. Iedereen vult cel 4 tot en met 7 alleen in. Wie de getallen niet haalt, schrijft eerst de woorden.
4. Klik de goede cellen op slide 15. Daarna moment 6 op slide 16.

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als controle 5 en 6 goed gingen. Anders maak je eerst opdracht 2 samen af en kort je in tot opdracht 3 en 4a. In de les is geen computer nodig.

De route staat op de slide: basis maakt opdracht 3 en 4, verdieping opdracht 4 en 5. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 6a op papier.

| Opdracht | Soort | Inhoud | Basis | Verdieping |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | De lus zonder test uitvoeren | samen | samen |
| 2 | vastzetting | De somlus aanvullen | samen | samen |
| 3 | vastzetting | 7 × 3 per ronde, instructies tellen | in de les | overslaan |
| 4 | verdieping | Twee fouten: stopt nooit, overschrijft zichzelf | in de les | in de les |
| 5 | verdieping | Delen door steeds af te trekken | huiswerk | in de les |
| 6 | synthese | `machine.py`: uitvoeren en `DEEL` maken | huiswerk | huiswerk |

Huiswerk: opdracht 6 (computer, ongeveer 15 minuten), basis ook opdracht 5 (op papier, hoogstens 10 minuten). Deel `machine.py` uit via de leeromgeving; de leerling hoeft de code niet te lezen.

Wie bij controle 5 of 6 onder de 80% zat, doet eerst met jou opdracht 3, met alleen de kolommen aantal en uitkomst. Vraag tijdens het rondlopen: "Wat is je volgende stap?" (opdracht 3) of "Hoe controleer je dat?" (opdracht 4 en 5: voer het uit en schrijf per ronde aantal en uitkomst op).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. A is 0 en in cel 4 staat 1009. Welke cel haalt de machine daarna op? (doel 1, antwoord cel 9)
2. Een lus heeft een `SPRING` terug en een `SPRING0` vooruit. Wat doet elk van de twee? (doel 2)
3. Een programma vult cel 0 tot en met 8 en bevat `BEWAAR 3`. Wat kan er misgaan? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1: cel 9 … %, cel 4 of 10 … %. Vraag 2: goed … %, "SPRING0 herhaalt" … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, begin K4.3 dan met één minuut slide 10 van deze les.

**Slide 19, 1 minuut.** Vooruitblik: een lus van negen instructies voerde er 19 uit. Elke instructie kost drie stappen (ophalen, decoderen, uitvoeren). Hoeveel stappen is dat? Daarmee begint K4.3 (antwoord 57).

## Differentiatie havo/vwo

- **Havo:** slaat deze les over. K3.1, K3.2 en de eindopdracht K4.2 dekken de eindterm K3.
- **Vwo, basis:** de lus uitvoeren en aanvullen (opdracht 2 en 3) en twee fouten vinden (4).
- **Vwo, verdieping:** delen door steeds af te trekken (opdracht 5). Ontdekken dat `SPRING0` alleen op nul test, zodat 13 gedeeld door 4 nooit stopt, en zelf een sprong bedenken die dat oplost (5e).
- **Sneller klaar:** opdracht 6a op papier (42, na 51 instructies).
- **Meer steun nodig:** opdracht 2 met de eerste vier cellen al ingevuld, of opdracht 3 met alleen aantal en uitkomst.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Voorwaardelijke sprong | `SPRING0` | De teller wordt n, maar alleen als A nul is | 1008 als A nul is | 500, dat altijd springt |
| Lus | lus | Een stuk programma dat zich herhaalt: test, aftellen, werk, terug | De somlus van slide 15 | Negen instructies die één keer lopen |
| Vrije cel | vrije cel | Een cel die niet bij het programma of de gegevens hoort | Cel 10 | Cel 7 van het productprogramma |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `SPRING0` springt als A niet nul is | Moment 2, A | Laat op slide 9 bij elke sprong voorspellen | Slide 9, klik 2 en 18: nul is klaar, dus springen | hypothese |
| 1008 is `LAAD 8` | Moment 2, A; schrijft 108 | Zeg op slide 7 dat de opcode 10 is | De opcode is alles vóór de laatste twee cijfers | hypothese |
| `SPRING0` verandert A | Laadt A opnieuw in opdracht 2 | Zeg op slide 9 twee keer dat `SPRING0` alleen kijkt | Laat A voor en na de sprong zien | hypothese |
| De lus stopt vanzelf | Vergeet `SPRING0` of het bewaren van het aantal | Slide 5 laat zien dat hij doorloopt | Opdracht 4a: de lus stopt nooit | hypothese |
| Programma en gegevens staan apart | Bewaart het aantal in een programmacel | Slide 12: één geheugen | Jij bepaalt welke cel wat is | hypothese |
| `BEWAAR` is altijd veilig | Moment 5, B | Laat slide 13 eerst voorspellen | Slide 13: cel 7 was een instructie | hypothese |
| De processor kent `for` | Denkt dat er een tel-instructie is | Slide 10 zet de vier delen naast Python | Python schrijft dezelfde vier delen voor je | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling (met de instructiekaart op de achterkant).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- `machine.py` (bij de bestanden van deze les), voor opdracht 6: de machine van K3.2 met `SPRING0` en het programma `PRODUCT`. De meldingen, zoals "na 2000 stappen nog niet gestopt: zit er een lus in?", komen uit het bestand zelf; alleen de opmaak van de traceback verschilt per Python-versie.
- `SPRING0` is een eigen instructie van deze machine. Echte processors hebben vergelijkbare sprongen, zoals "spring als de uitkomst nul is".
