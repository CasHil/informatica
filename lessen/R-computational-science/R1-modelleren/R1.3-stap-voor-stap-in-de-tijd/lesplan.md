# Lesplan R1.3: Een model laten lopen: stap voor stap in de tijd

Laat een bal vallen. Na één seconde is hij 4,9 meter lager, maar wie het in één grote stap uitrekent, komt op nul. Met twee stappen gaat het al beter, met honderd bijna goed. De klas ziet het antwoord dichterbij kruipen. De leerlingen voorspellen wat een kleinere stap oplevert en wat hij kost, en rekenen een paar stappen na met plaats en snelheid tegelijk.

| | |
| --- | --- |
| **Code** | R1.3 |
| **Domein** | R Computational science (keuzethema), subdomein R1 Modelleren |
| **Eindtermen** | R1 (aspecten van een andere wetenschap modelleren in computationele termen: de tijd in stappen, twee toestanden), R2 (een simulatie bouwen en gebruiken: de tijdstap als keuze), D1 (een lus met twee variabelen schrijven) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R1.2 Een model maken: van metingen naar regels |
| **Volgende les** | R1.4 Toeval in een model |
| **Voorkennis** | de modelregel `temp = temp - factor * (temp - kamer)` en de woorden toestand en modelregel (R1.2); model, aanname, simulatie en instelling (R1.1); `for` met `range` (D1.8); `while` (D1.7); kommagetallen, `round()` en het afrondverschil (C4.3); een verdubbelproef en het tellen van stappen (B1.7) |

**Nieuw woord: tijdstap.** Het model van een vallende bal heeft twee toestanden: plaats en snelheid. De regels van de bal zijn gegeven; er wordt niets afgeleid uit natuurkunde. De echte afstand na 1 seconde (4,9 meter, zonder luchtweerstand) is de maatstaf. R2.5 en R2.7 bouwen voort op "reken met de waarden van het begin van de stap" en op `dt = 1 / stappen` in plaats van steeds 0,1 bij de tijd optellen.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **voorspellen** wat er gebeurt als de tijdstap tien keer kleiner wordt: tien keer zoveel stappen en een ongeveer tien keer kleinere fout (toepassen). Je laat het zien bij controle 3 en exit-ticket vraag 1.
2. een simulatie met twee toestanden (plaats en snelheid) twee tot vier rondes **narekenen**, met de waarden van het begin van de stap (toepassen). Je laat het zien bij controle 5, 6 en 8 en exit-ticket vraag 2.
3. in een Python-lus de tijdstap **aanpassen** via het aantal stappen (toepassen). Je laat het zien bij controle 7 en exit-ticket vraag 3.

De doelen komen pas op slide 6: de klas ziet eerst zelf dat de tijdstap het antwoord verandert.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de modelregel van de thee | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Regels van de bal, stappen van 1 en 0,5 s, de demo | Rekent in tweetallen, voorspelt, controle 1 |
| 0:13 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: wat kost een kleinere stap | 7 en 8 | Rij voor rij voorspellen, controle 2 en 3 | Voorspelt, schrijft op |
| 0:18 | Voordoen | 9 en 10 | Denkt hardop bij de lus, controle 4 en 5 | Zegt mee vanaf klik 6 |
| 0:24 | Uitleg: de volgorde | 11 en 12 | Zegt de regel, controle 6 | Schrijft op |
| 0:27 | Controle van begrip | 13 | De tijdstap aanpassen in code (controle 7) | Schrijft op |
| 0:29 | Begeleide inoefening | 14 | Ik doe, wij doen, jij doet | Werkblad opdracht 1c, controle 8 |
| 0:34 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 5 minuten, en de klas zegt vanaf klik 6 mee.

> **Loopt de les uit?** Laat in de demo (slide 4) alleen 1, 2 en 10 stappen zien, sla slide 7 over (zeg de tien-keer-regel mondeling) en kort het zelfstandig werken in tot 7 minuten met alleen opdracht 2. Sla controle 7 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** `temp = 80`, `kamer = 20`, `factor = 0.1`: wat is `temp` na één stap? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (74): 80 min 0,1 keer 60.
- A (72): 10% van 80; de factor hoort bij het verschil met de kamer.
- C (76): 0,1 keer 40.
- D (60): het verschil met de kamer.

Daarna: "Dit was één stap van 5 minuten. Waarom 5 minuten? Mocht dat ook anders?" En mondeling, uit B1.7: "Een lineair algoritme doet bij 100 getallen 100 stappen. Hoeveel bij 200?" Twee keer zoveel; dat heb je nodig op slide 7.

Heeft minder dan 80% het goed, reken de som dan eerst in drie stappen voor op het bord: verschil, daling, nieuw getal.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Hoe kleiner de **tijdstap**, hoe dichter het antwoord bij de echte waarde | De kosten, code |
| 1 | 7 | Tien keer kleinere tijdstap: tien keer zoveel stappen, tien keer kleinere fout | Waarom de fout zo groot is (vwo, opdracht 4) |
| 2 | 9 | Twee toestanden (plaats, snelheid) veranderen samen in één lus | Een derde toestand, functies |
| 3 | 11 | In één stap reken je met de waarden van het begin van de stap | Betere rekenmethodes |

**Slides 3 tot 5, 10 minuten.**

1. Slide 3: lees de regels voor. Tweetallen rekenen hoe ver de bal in 1 seconde valt, met stappen van 1 seconde en van 0,5 seconde (werkblad opdracht 1a). Verwacht: 0 meter en 2,45 meter. "0 meter? Dat kan niet!"
2. Slide 4: klik 1 en 2 stappen; de klas zegt wat ze zelf hadden. Laat 10 stappen voorspellen op het wisbordje (4,41), dan 100 stappen (4,85).
3. Vraag: "Wat valt je op?" Hoe kleiner de stap, hoe dichter bij de gele lijn van 4,9. "Komen we er ooit precies op?" Nee; je kiest een stap die goed genoeg is.
4. Slide 5 geeft het woord tijdstap. Vraag op het wisbordje: "Een simulatie van 1 minuut draait in 60 rondes. Is 60 de tijdstap, ja of nee?" (controle 1).

Helpende vragen: "Waarom valt de bal in de eerste stap niets?" (de snelheid is nog 0) en "Wat verandert er als je de stap halveert?"

**Slide 7, 2 minuten.** Laat rij voor rij voorspellen: 10, 100, 1000 stappen. Zeg: "Dit is de verdubbelproef van B1.7, nu met een tien keer kleinere tijdstap. Tien keer zo nauwkeurig kost tien keer zoveel werk." Vraag op het wisbordje: "Een weermodel voorspelt 18 graden en de thermometer meet 20 graden. Is 20 graden de fout, ja of nee?" (controle 2).

**Slide 11, 2 minuten.** De regel in één zin: "In één stap reken je met de waarden van het begin van de stap. Daarom eerst de plaats, dan de snelheid." Slide 12 laat zien wat er gebeurt als je de regels omdraait.

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** De lus met 2 stappen, in 12 klikken. Zeg de waarden van plaats en snelheid hardop.

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "De zwaartekracht, 9,8. Een instelling." |
| 2 | 2 | "Twee stappen in 1 seconde. Ook een instelling." |
| 3 | 3 | "De tijdstap is 1 gedeeld door 2: een halve seconde. Zo past hij altijd bij het aantal stappen." |
| 4 | 4 | "Toestand 1: de plaats. De bal is nog niet gevallen." |
| 5 | 5 | "Toestand 2: de snelheid. Die is 0." |
| 6 | 6 | "Ronde 1 van 2." |
| 7 | 7 | "Eerst de plaats, met de snelheid van het begin van de stap: 0 keer 0,5 is 0." |
| 8 | 8 | "Dan de nieuwe snelheid: 0 plus 9,8 keer 0,5 is 4,9." |
| 9 | 6 | "Ronde 2 van 2." |
| 10 | 7 | "De plaats, met de snelheid van het begin van deze ronde: 4,9 keer 0,5 is 2,45." |
| 11 | 8 | "Dan de nieuwe snelheid: 4,9 plus 4,9 is 9,8." |
| 12 | 9 | "Gevallen na 1 seconde: 2,45 meter. Dat zagen we ook in de demo." |

Vraag bij klik 7: "Welke snelheid gebruik ik, de oude of de nieuwe?" De oude. Vraag na klik 5 op het wisbordje: "Is `g` een toestand van dit model, ja of nee?" (controle 4). Haakt iemand af, laat dan de tabel van slide 3 zien en ga een klik terug.

Zeg bij klik 3 ook waarom je `1 / stappen` uitrekent en niet steeds 0,1 bij de tijd optelt: kommagetallen zijn een benadering (C4.3), en dan stopt de lus soms een ronde te laat.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 5 | Een simulatie van 1 minuut draait in 60 rondes. Is 60 de tijdstap, ja of nee? | Nee | 1 | Zeg: 60 is het aantal stappen, de tijdstap is 1 seconde |
| 2 | 7 | Een weermodel voorspelt 18 graden, de meting is 20 graden. Is 20 graden de fout, ja of nee? | Nee | 1 | Reken het verschil uit: 20 min 18 is 2 graden, dát is de fout |
| 3 | 8 | Tijdstap 100 keer kleiner: hoeveel stappen? | A (100 keer zoveel) | 1 | Slide 7: leg 10 en 100 stappen naast elkaar |
| 4 | 9 | Is `g = 9.8` een toestand van dit model, ja of nee? | Nee | 2 | Wijs op slide 9 aan welke twee getallen elke ronde veranderen |
| 5 | 10 | Na ronde 2: plaats en snelheid? | B (2,45 en 9,8) | 2 | Slide 9, klik 6 tot 11, met twee vakjes hardop |
| 6 | 12 | Regels omgedraaid, `stappen = 1`: wat print het? | C (9.8) | 2 | Samen doorrekenen met de vakjes plaats en snelheid |
| 7 | 13 | Welke regel verander je voor stappen van 0,001 s? | D (`stappen = 1000`) | 3 | Slide 9, klik 2 en 3: waar komt de tijdstap vandaan? |
| 8 | 14 | Maan, 4 stappen: plaats na stap 3? | 0,3 | 2 | Stap 3 samen in een tabel: stap, plaats, snelheid |

Wat een fout antwoord betekent:

- Moment 1, ja: de leerling haalt het aantal stappen en de grootte van één stap door elkaar.
- Moment 2, ja: de leerling noemt de echte meting de fout, niet het verschil tussen model en meting.
- Moment 3, B (10 keer): de leerling denkt aan de fout, niet aan het aantal stappen. C (2 keer): verdubbelen in plaats van vermenigvuldigen. D (100 erbij): optellen in plaats van vermenigvuldigen.
- Moment 4, ja: de leerling haalt een vaste instelling (`g`) en een toestand die elke ronde verandert door elkaar.
- Moment 5, A (0 en 4,9): de waarden na ronde 1. C (4,9 en 9,8): de plaats met de nieuwe snelheid gerekend. D (2,45 en 4,9): de snelheid van ronde 1.
- Moment 6, A (0): de leerling rekent met het gewone programma. B (4.9): het gemiddelde, maar de computer middelt niet. D (19.6): de snelheid twee keer geteld.
- Moment 7, A (`dt = 0.001`): de lus draait dan nog steeds 10 keer. B: de zwaartekracht verandert. C: `range` wil een geheel getal en geeft een `TypeError`.
- Moment 8, 0,4 of 0,6: de nieuwe snelheid voor de plaats gebruikt. 1,2: de snelheid in plaats van de plaats.

**Slide 14, 5 minuten: werkblad opdracht 1c.** Een bal op de maan: `g = 1.6`, 4 stappen van 0,25 seconde. De snelheid wordt elke stap 0,4 groter.

- Stap 1 doe jij: "Plaats: oude snelheid 0 keer 0,25 is 0. Dan de snelheid: 0 plus 0,4."
- Stap 2 in tweetallen: plaats 0 plus 0,4 keer 0,25 is 0,1. Snelheid 0,8.
- Stap 3 alleen, op het wisbordje: moment 8. Plaats 0,1 plus 0,8 keer 0,25 is 0,3.

## Zelfstandig werken

**Slide 15, 11 minuten.** Begin pas als moment 8 goed ging; doe anders eerst stap 4 van opdracht 1c klassikaal. Alles in de les gaat op papier met een rekenmachine.

De slide geeft de route: havo maakt opdracht 2 en 3, vwo opdracht 2, 4a, 4c en 4d. Iedereen maakt eerst opdracht 1 af. Klaar? Havo opdracht 4, vwo opdracht 3 en 4b. Opdracht 6 (met een computer) is extra voor thuis.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Aarde (in de ontdekking) en maan (samen) | in de les | in de les |
| 2 | Hoe lang duurt 20 meter vallen? | in de les | in de les |
| 3 | Hoe groot is de fout? | in de les | huiswerk |
| 4 | Waar komt de fout vandaan? | extra | a, c, d in de les, b thuis |
| 5 | De val in Python | huiswerk (15 min) | huiswerk (15 min) |
| 6 | 20 meter vallen op de maan | extra | extra |

Huiswerk: havo ongeveer 15 minuten, vwo ongeveer 35 minuten.

Loop eerst langs wie bij de wisbordjes twijfelde. Bij opdracht 2a vergeten leerlingen vaak dat de bal in de eerste stap 0 meter valt. Vraag dan: "Staat de bal na stap 1 al beneden?"

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Op een briefje met naam, inleveren bij de deur:

1. De tijdstap wordt 10 keer kleiner. Wat gebeurt er met het aantal stappen en met de fout? (doel 1)
2. `g = 1.6`, 2 stappen in 1 seconde: wat is de plaats na stap 2? (doel 2, antwoord 0,4)
3. Een programma begint met `stappen = 10` en `dt = 1 / stappen`. Wat verander je voor stappen van 0,01 s? (doel 3, antwoord: `stappen = 100`)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2: 0,4 … %, 0,8 … % (de snelheid), 1,2 … % (volgorde omgedraaid), anders … %. Vraag 3: `stappen` … %, `dt` … %, anders … %. Heeft minder dan 80% vraag 2 goed, reken dan aan het begin van R1.4 eerst één maanstap voor op het bord.

**Slide 17.** Vooruitblik: "De bal valt elke keer hetzelfde. Maar wat als het toeval meespeelt?"

## Differentiatie havo/vwo

- **Havo:** het effect van een kleinere tijdstap voorspellen, twee toestanden narekenen, één regel in de code aanpassen.
- **Vwo:** ook uitleggen waarom de fout 4,9 gedeeld door het aantal stappen is (opdracht 4b, thuis: de som 0 + 1 + … + (n − 1) uit B1.5 en B1.7), en zien dat het gemiddelde van de twee volgordes hier precies klopt (opdracht 4c en 4d).
- **Sneller klaar:** havo opdracht 4, vwo opdracht 3 en 4b. Thuis: opdracht 6, met een computer.
- **Meer steun nodig:** teken bij opdracht 1c de tabel met drie kolommen (stap, plaats, snelheid) voor op het bord en doe stap 2 samen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Tijdstap | tijdstap | De tijd die één ronde van de lus verder gaat | 0,5 seconde bij twee stappen in 1 seconde | Het aantal stappen |
| Toestand | toestand | Een getal dat je bijhoudt en dat elke stap verandert | Plaats en snelheid van de bal | `g` (blijft gelijk) |
| Fout | fout | Het verschil tussen het model en de echte waarde | 4,9 min 4,41 is 0,49 | De snelheid van de bal |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De computer laat geen onzin toe (hij rekent precies en is onfeilbaar) | Verbaasd over 0 meter (slide 3) | Laat voorspellen voor je de uitkomst toont | De uitkomst hangt af van de tijdstap | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 4 |
| De volgorde in de lus maakt niet uit | Moment 5, C; moment 6, A | Vraag bij klik 7: "De oude of de nieuwe snelheid?" | Slide 12: omgedraaid geeft 9,8 in plaats van 0 | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 23 |
| Een lus met een kommagetal als teller is veilig | Schrijft `while tijd < 1` | Zeg bij slide 9 waarom `1 / stappen` | Tel stappen; een kommagetal is een benadering (C4.3) | [Horváth en Verhoeff (2003)](https://doi.org/10.15388/infedu.2003.03), par. 4, voorbeeld 'Count down' |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, een rekenmachine per leerling.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 5 en 6; mag thuis. Slide 13, antwoord C, noemt `TypeError: 'float' object cannot be interpreted as an integer` (Python 3.11 en nieuwer; oudere versies geven vrijwel dezelfde tekst).
- De valversnelling is ongeveer 9,81 m/s² op aarde en 1,62 m/s² op de maan; de les rekent met 9,8 en 1,6, als gegeven.
- Slide 4 is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
