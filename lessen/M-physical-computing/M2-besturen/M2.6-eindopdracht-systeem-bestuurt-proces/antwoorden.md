# Antwoorden M2.6: Eindopdracht besturing 3: toets en demo

Hier staat alles wat je nodig hebt om de eindopdracht te beoordelen. Alle uitkomsten komen uit `draai_scenarios.py` met de uitwerkingen van M2.5 (gedraaid op 13 december 2026).

1. [De uitkomsten van de toets](#de-uitkomsten-van-de-toets) en wat leerlingen vaak tegenkomen
2. [De controlemomenten en het exit-ticket](#de-controlemomenten-en-het-exit-ticket)
3. [Het beoordelingsmodel](#het-beoordelingsmodel): acht onderdelen met niveaus en weging, en hoe het cijfer wordt berekend
4. [Individueel beoordelen in een tweetal](#individueel-beoordelen-in-een-tweetal), met de lijst voor de regelvragen
5. [De demoronde, het logboek en het reflectieformulier](#de-demoronde-het-logboek-en-het-reflectieformulier)
6. [Eigen werk, plagiaat en AI-hulp](#eigen-werk-plagiaat-en-ai-hulp)

## De uitkomsten van de toets

De uitwerkingen uit M2.5 (`oplossing_kamer.py`, `oplossing_plantenbak.py`, `oplossing_slagboom.py`) halen alle eisen op alle drie de scenario's. Hun uitkomst per scenario staat in de [antwoorden van M2.5](../M2.5-besturing-programmeren-en-testen/antwoorden.md).

Wat leerlingen met een ander programma vaak zien, gedraaid:

| Programma | Uitkomst | Wat het zegt |
| --- | --- | --- |
| Kamer, ronde 6000 | K1 valt in scenario 0 (2,8 s) en in scenario 1 (16,8 s) | De ronde is te lang voor de regeling; de reactie-eis van M2.4 (ronde hoogstens 5000) was een bovengrens, niet de beste keuze |
| Kamer, ronde 3000 | alles goed | Past |
| Kamer, `ONDER = BOVEN = 20` | K2 valt in scenario 0 (115) | Geen marge: de verwarming wisselt steeds |
| Kamer, 19,9 en 20,1 | K2 valt in scenario 0 (95) | Een marge van 0,2 graad is te krap voor de ruis |
| Kamer zonder `fout`-tak | K3 valt in scenario 2 (150,0 s aan) | De sensorfout wordt gezien als "te koud" |
| Plantenbak, ronde 8000 | B2 valt in scenario 1 (16,0 s) | De pomp draait te lang door voor de volgende blik |
| Plantenbak, ronde 10000 | B1 en B2 vallen in scenario 1 | De ronde is te lang bij warm weer |
| Plantenbak, `ONDER = BOVEN = 40` | B3 valt (174 en 300) | Geen marge |
| Plantenbak, 30 en 60 | B1 en B2 vallen in scenario 0 en 1 | De marge is zo groot dat de grenzen van de eis worden geraakt |
| Slagboom, ronde 2000 | S2 valt in scenario 1 (3900 ms) | Op de oefendag ging het goed (3000); een andere dag laat het zien |
| Slagboom, ronde 1500 | alles goed | Past: 3500 min 2000 |
| Slagboom, boom vaste tijd open | S1 en S3 vallen (botsingen) | De boom sluit terwijl een auto doorrijdt |

**De eindbalans van een goed werkblad (kamer).**

| eis | bewezen met | uitkomst | gehaald? | bekend gebrek |
| --- | --- | --- | --- | --- |
| K1 temperatuur binnen de marge | scenario 0 en 1 | 0,0 s en 0,0 s | ja | geen |
| K2 omschakelingen | scenario 0 en 1 | 21 en 7 | ja | geen |
| K3 sensorfout | scenario 2 | 0,0 s | ja | de verwarming blijft uit tot de sensor weer bruikbaar is; een echte opstelling meldt dat nog niet aan een gebruiker |

Die laatste kolom is wat "eerlijk" betekent: ook als alle eisen gehaald zijn, kan de leerling zeggen wat het systeem niet doet.

**Als het proces een eis echt niet haalt.** Voorbeeld: een leerling kiest voor de kamer een eigen scenario met `buiten=0`. Dan is de verwarming te zwak om 20 graden te houden (bij 20 graden verliest de kamer meer warmte dan de verwarming levert). K1 kan dan niet gehaald worden, wat de ronde ook is. Dat is een goed gebrek om op te schrijven: de eis en het proces passen niet bij elkaar. Een leerling die dat zegt, begrijpt het model.

**Stap 5, extra.** (I) Ja. Voorbeeld: een kamer met `buiten=4`. De verwarming is dan te zwak: de kamer komt niet boven 18,8 graden. K1 gaat fout, welke `RONDE`, `ONDER` of `BOVEN` je ook kiest. Het programma bepaalt alleen wanneer de verwarming aan staat, niet hoe sterk ze is. Elk ander voorbeeld met zo'n uitleg is goed.

## Niveau per opdracht (RTTI)

| Opdracht | Niveau |
| --- | --- |
| Stap 1, voorspellen en de toets op alle scenario's | (T1) |
| Stap 2, verbeteren | (T2) |
| Stap 3, de eindbalans | (I) |
| Stap 4, de proef voor de demo | (T2) |
| Stap 5 (vwo), een eigen scenario | (I) |
| Reflectieformulier, vraag 1 tot en met 4 | (I) |
| Reflectieformulier, vraag 5 | (I) |

## De controlemomenten en het exit-ticket

| Moment | Slide | Goed | Fout betekent |
| --- | --- | --- | --- |
| Ophaalvraag | 2 | C (de sensor geeft opeens 0) | A: een verstoring van buiten, geen storing; B: een toegestane invoer; D: een instelling |
| 0 (mondeling) | 4 | Nee: `RONDE = 2000` mist dag 2 | Ja: één goede dag is genoeg; wijs op de 3,9 s |
| 1 | 9 | B (de eis en het zoekgebied bepalen) | A: wegwerpen wat werkt; C: de toets aanpassen; D: de eis verlagen om te passen |
| 2 | 11 | D (een proef: voorspel, draai, vergelijk) | A: voorlezen; B: de besturing overslaan; C: iets nieuws bouwen |
| 3 | 12 | A (het gebrek met eis, scenario en getal) | B: weglaten; C: vaag; D: de fout bij de toets zoeken |

**Het exit-ticket.**

1. (T1) Eén verandering met de eis die viel en het getal erna, bijvoorbeeld "RONDE van 2000 naar 1500: S2 ging van 3900 naar 2400". (doel 2) Veelgemaakte foute antwoorden: twee veranderingen genoemd, of geen getal erbij ("het werkt nu").
2. (I) Omdat een andere dag andere aankomsten, een andere buitentemperatuur of een storing kan hebben, waardoor een eis alsnog valt. (doel 1) Veelgemaakt fout antwoord: "het was toeval" zonder te zeggen wat er op een andere dag anders is.
3. (T2) Een voorspelling met een getal en wat de toets zei. (doel 3) Veelgemaakt fout antwoord: een voorspelling zonder getal, of achteraf opgeschreven.
4. Eigen antwoord.

## Het beoordelingsmodel

Het practicum levert één cijfer per leerling op. Hoe zwaar dat cijfer meetelt, staat in het PTA van de school en niet hier.

Er zijn acht onderdelen. Elk onderdeel krijgt een niveau van 0 tot en met 3. Niveau 2 is wat je van elke leerling verwacht.

| # | Onderdeel | Eindterm | Weging | Samen of alleen | Waar je het ziet |
| --- | --- | --- | --- | --- | --- |
| 1 | Eisen en model | M2, A1 | 15 | samen | werkblad M2.4, mijlpaal 1 |
| 2 | Opstelling en ijking | M1, M2 | 10 | samen | werkblad M2.4, mijlpaal 2, het programma |
| 3 | Werking | M2, D1 | 20 | samen | het programma, `draai_scenarios.py` scenario 0, mijlpaal 3 |
| 4 | Realtime: de ronde | M2 | 10 | samen | de som op werkblad M2.4, `RONDE` in het programma, de testtabel |
| 5 | Testen en de storing | M2, A1 | 15 | samen | testtabel van M2.5, de toets op scenario 1 en 2, de eindbalans |
| 6 | Samenwerken en proces | A3 | 10 | alleen | de logboeken, het mijlpalenoverzicht, de tops en tips |
| 7 | De eigen besturing uitleggen | M2, A3 | 15 | alleen | de regelvragen bij mijlpaal 4 en 5, reflectievraag 2 |
| 8 | Demo en terugblik | A1, A3 | 5 | alleen | de demoronde, het reflectieformulier |
| | **Totaal** | | **100** | 70 samen, 30 alleen | |

### De niveaus

| Onderdeel | 0 Nog niet | 1 Begin | 2 Op niveau | 3 Sterk |
| --- | --- | --- | --- | --- |
| **1 Eisen en model** (15) | Geen eisen of alleen wensen; geen diagram | Eisen deels meetbaar (getal, grens of moment ontbreekt), diagram zonder voorwaarden op alle pijlen, of regelkring onvolledig | Minstens drie eisen met getal, grens en moment, waarvan één met een deadline. Diagram met voorwaarden op elke pijl; bij kamer en plantenbak ook `fout`. Regelkring volledig, met een verstoring | Als 2, en het model klopt met de eindversie van het programma: toen het programma veranderde, is het diagram bijgewerkt |
| **2 Opstelling en ijking** (10) | Geen aansluiting en geen ijking | Aansluiting beschreven, maar ijking ontbreekt, is ver ernaast (kamer buiten 18 tot 22, plantenbak buiten 9 tot 11) of de actuatortijd is niet gemeten | Aansluiting beschreven; ijkfactor binnen de marge, met het gemiddelde van meerdere metingen; de omzetting staat in het programma (slagboom: actuatortijd 2000 ms gebruikt in de ronde) | Als 2, en de leerling legt uit wat ruis met de ijking doet en wat er bij echte hardware anders moet (transistor of relais voor de actuator) |
| **3 Werking** (20) | Het programma start niet, of geen enkele eis van scenario 0 is goed | Minstens de helft van de eisen van scenario 0 is goed, of de sensorfout wordt niet afgevangen | Alle eisen van scenario 0 zijn goed; de code volgt het diagram (toestand, `if`/`elif`, actie) | Als 2, en de code is leesbaar: constanten met namen, commentaar waar nodig, geen herhaling; een buitenstaander ziet na een minuut wat het doet |
| **4 Realtime** (10) | De ronde is willekeurig | De ronde is berekend, maar de som komt niet overeen met `RONDE` in het programma; of de reactie-eis ontbreekt | De ronde volgt uit deadline min actuator, staat in het programma, en de reactie-eis (S2, K3 of B4) is gehaald | Als 2, en de testtabel laat zien dat een te lange ronde faalt (bijvoorbeeld 2000 bij de slagboom, 6000 bij de kamer) en wat de ronde met andere eisen doet |
| **5 Testen en de storing** (15) | Geen testtabel, of scenario 1 en 2 niet gedraaid | Testtabel met alleen gewone gevallen, of verwachtingen achteraf; scenario 1 of 2 gedraaid maar niet verwerkt | Minstens zes tests met soorten en verwachting vooraf; scenario 1 en 2 gedraaid; een fout verbeterd met één verandering tegelijk; eindbalans ingevuld | Als 2, en de eindbalans noemt bekende gebreken eerlijk en precies (eis, scenario, getal, poging); alle eisen zijn goed of het gebrek is met reden gelaten |
| **6 Samenwerken en proces** (10, alleen) | Het logboek is leeg; mijlpalen gemist zonder afspraak | Het logboek is deels ingevuld; geen afspraken bijgesteld | Het logboek is elke les ingevuld, met wat de partner deed en de gebruikte hulp. Mijlpalen gehaald of afgesproken. Heeft zelf minstens één stuk van de besturing getypt. Tops en tips bruikbaar | Als 2, en stuurt bij: een concreet moment waarop de planning is aangepast; de terugblik op de samenwerking is concreet |
| **7 De eigen besturing uitleggen** (15, alleen) | Kan aangewezen regels niet uitleggen | Zegt wat er staat, maar niet waarvoor het dient | Legt in eigen woorden uit wat een regel doet en waarom hij er staat, ook in code die de partner typte | Als 2, en voorspelt wat er gebeurt als de regel verandert of als de ronde of de grens verschuift |
| **8 Demo en terugblik** (5, alleen) | Geen demo en geen reflectieformulier | Leest voor, of het formulier heeft alleen algemene zinnen | Doet een voorbereide proef met een voorspelling vooraf. Het formulier zegt wat werkt, wat niet en een verbeterpunt | Als 2, en de terugblik noemt een concreet moment en wat de leerling daardoor anders gaat doen; de tops en tips voor anderen zijn bruikbaar |

**Havo en vwo.** Het model is hetzelfde; het verschil zit in de verwachting bij onderdeel 4 en 5. Havo: één ronde bepaald en de som uitgelegd; het ronde-onderzoek is geen eis. Vwo: een ronde-onderzoek met drie waarden, en bij onderdeel 5 een eigen scenario (werkblad, stap 5) om op niveau 3 uit te komen. Een havoleerling die die extra's doet, mag niveau 3 halen.

**Onderdeel 7** bepaal je zo: het gemiddelde van de regelvragen bij mijlpaal 4 en 5. Komt dat op een half uit, dan bepaalt reflectievraag 2 of je naar boven of naar beneden afrondt.

### Het cijfer berekenen

Punten per onderdeel = weging × niveau : 3. Het cijfer = 1 + 9 × (totaal aantal punten : 100), afgerond op één decimaal.

| Alles op niveau | Punten | Cijfer |
| --- | --- | --- |
| 1 | 33,3 | 4,0 |
| 2 | 66,7 | 7,0 |
| 3 | 100 | 10,0 |

De grens voor een 5,5 ligt bij 50 punten.

**Voorbeeld: één tweetal, twee cijfers.** Het product krijgt voor onderdeel 1 tot en met 5 de niveaus 2, 2, 3, 1 en 2. Dat is 10 + 6,7 + 20 + 3,3 + 10 = 50,0 punten, voor beide leerlingen.

| | Onderdeel 6 | Onderdeel 7 | Onderdeel 8 | Individuele punten | Totaal | Cijfer |
| --- | --- | --- | --- | --- | --- | --- |
| Leerling A | 3 (10) | 2 (10) | 2 (3,3) | 23,3 | 73,3 | 7,6 |
| Leerling B | 1 (3,3) | 1 (5) | 2 (3,3) | 11,7 | 61,7 | 6,6 |

(Nagerekend: A: 50,0 + 23,3 = 73,3; cijfer 1 + 9 × 0,733 = 7,6. B: 50,0 + 11,7 = 61,7; cijfer 1 + 9 × 0,617 = 6,55, afgerond 6,6.) Leerling B had hetzelfde systeem, hield het logboek half bij en kon de regels wel voorlezen en niet uitleggen. Dat scheelt een punt.

### Voorwaarden

- **Wie de eigen besturing niet kan uitleggen, krijgt nog geen cijfer.** Staat onderdeel 7 na twee regelvragen op niveau 0, dan volgt eerst het gesprek hieronder. Wat de leerling daarna nog niet kan uitleggen, telt voor die leerling niet mee bij onderdeel 3, 4 en 5.
- **Niet op tijd ingeleverd:** de laatste versie die er wel is (M2.5 of M2.6) wordt beoordeeld. Voor te laat inleveren zonder geldige reden gelden de regels van de school.
- **Een partner valt uit:** de ander werkt door en wordt niet benadeeld. De afwezige leerling doet de regelvragen en het reflectieformulier later. Het product telt voor beiden, als uit het logboek en de regelvragen blijkt dat beiden eraan gewerkt hebben.
- **Wie alleen werkte,** wordt met hetzelfde model beoordeeld. Bij onderdeel 6 vervalt "wat de partner deed"; het mijlpalenoverzicht en de tops en tips blijven.

## Individueel beoordelen in een tweetal

Het risico van werken in tweetallen is dat één leerling het werk doet en de ander het cijfer krijgt. De opzet vangt dat op vier plekken op:

1. **De regelvragen** bij mijlpaal 4 (M2.5) en mijlpaal 5 (vandaag): elke leerling krijgt een eigen vraag, de ene over een regel die de ander typte.
2. **Het logboek**: elke les schrijft elke leerling op wat die zelf deed en wat de partner deed. Twee logboeken die elkaar tegenspreken zijn een reden voor een vraag.
3. **De exit-tickets** van M2.4 tot en met M2.6: individueel, over de eigen besturing.
4. **Het reflectieformulier**, vraag 2 en 3: de uitleg van een regel van de partner, en ieders beeld van de samenwerking.

### De lijst voor de regelvragen

Eén regel per leerling. Vul hem in tijdens het aftekenen.

| Leerling | Tweetal | Mijlpaal 1 | Mijlpaal 2 | Mijlpaal 3 | Mijlpaal 4 | Regelvraag 1 (0 tot 3) | Mijlpaal 5 | Regelvraag 2 (0 tot 3) | Mijlpaal 6 | Gesprek nodig? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | | | |

Voorbeelden van regelvragen voor vandaag, per soort (zie ook M2.5): rondleiding ("Laat de storing zien en wijs de regels aan die hem opvangen"), een regel ("Waarom staat de test op `fout` bovenaan?"), wat-als ("Wat gebeurt er met K1 als de ronde 6000 wordt? Voorspel, dan draaien"), een kleine verandering ("Laat de verwarming ook uitgaan boven 25 graden"; "Laat de pomp nooit langer dan 8 s achter elkaar draaien").

## De demoronde, het logboek en het reflectieformulier

**De demoronde.** Twee tweetallen samen; elk laat in vier minuten een proef zien. Loop rond, luister mee en geef per leerling een niveau voor onderdeel 8:

- Een voorspelling vooraf, met een getal: anders niveau 1.
- Draaien en vergelijken met de toets; klopt het niet, dan een verklaring: niveau 2.
- Beide partners aan het woord; de proef raakt een eis of een scenario dat ze zelf verbeterd hebben: niveau 3 kan.
- Een goede top: "Jullie proef liet zien dat de kamer bij een sensorfout meteen uitgaat." Een goede tip: "Bij de storing duurde het even; ik had een kortere ronde verwacht." Niet bruikbaar: "leuk gedaan", "kan beter".

**Het logboek en het mijlpalenoverzicht lezen.** Kijk naar: elke les ingevuld; "wat deed mijn partner" in beide logboeken hetzelfde verhaal; mijlpalen op tijd of met een afspraak; een moment waarop het tweetal bijstuurde (bijvoorbeeld: een deel van de testtabel werd huiswerk). Een logboek dat alleen "gewerkt aan programma" zegt, is niveau 1.

**Het reflectieformulier lezen.**

| Vraag | Goed antwoord bevat | Signaal |
| --- | --- | --- |
| 1 Wat werkte goed? | Een concreet moment ("bij het draaien van scenario 1 zagen we dat de ronde te lang was") | Alleen "alles ging goed" |
| 2 Uitleg van een regel van de partner | Wat de regel doet en waarom, passend bij de code | Een uitleg die niet bij de code past; leest voor |
| 3 Samenwerking | Wat je zelf deed, wat de partner deed, wat anders | Alleen algemene woorden |
| 4 Eerste verbeterpunt | Een concreet punt met reden | "Meer tijd" |
| 5 Robuust | Noemt scenario 1 en 2 en wat ze lieten zien | Beschrijft de simulatie zonder de les te noemen |

## Eigen werk, plagiaat en AI-hulp

De regels voor de leerlingen staan sinds M2.4 op het werkblad: hulp vragen om iets te begrijpen mag, code van een ander of een AI-hulp neem je niet over, en je kunt elke regel uitleggen. De volledige uitwerking (keuze vooraf over AI-hulp, signalen, het mondelinge gesprek en wat de opzet al voorkomt) staat in de [antwoorden van D1.25](../../../D-programmeren/D1-ontwikkelen/D1.25-practicum-afronden/antwoorden.md#eigen-werk-plagiaat-en-ai-hulp). Voor dit practicum gelden dezelfde keuzes; de regels van de school gaan voor.

Signalen die bij dit practicum passen (elk is een reden voor een vraag, geen bewijs):

- De code gebruikt dingen die we niet hebben gehad (klassen, `try` en `except`, `import threading`, `asyncio`, lijsten van tuples met een `for` ertussen).
- De code volgt het diagram niet: toestanden in het programma die niet in het model staan.
- De ronde in het programma komt niet uit de som van M2.4 (zonder dat dat in het logboek staat).
- Twee tweetallen leveren dezelfde besturing in, met dezelfde namen en dezelfde fouten.
- Een sprong tussen het programma van M2.5 en dat van M2.6 zonder bijgewerkte testtabel.

**Het mondelinge gesprek** (vijf minuten, één leerling, het eigen programma open, de partner niet erbij): rondleiding, een regel, wat-als, een kleine verandering. De kleine verandering is de belangrijkste: wie het zelf bouwde, weet binnen een halve minuut welke regel er moet veranderen. Hulpmiddelen die beweren te herkennen of een tekst door een AI is geschreven, gelden niet als bewijs.
