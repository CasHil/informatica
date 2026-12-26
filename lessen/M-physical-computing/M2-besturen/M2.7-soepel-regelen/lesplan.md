# Lesplan M2.7: Soepel regelen: een kamer op precies 20 graden

De klas is de verwarming. Elke drie minuten kiezen jullie samen hoe hard hij brandt, en in de eerste ronde schiet de temperatuur er flink overheen. In de tweede ronde gaat het beter. Welke regel gebruikten jullie? Vol aan als het koud is, zachter als je in de buurt komt. Je vwo-leerlingen maken daar een formule van en ontdekken waarom de kamer dan toch net geen 20 graden wordt.

| | |
| --- | --- |
| **Code** | M2.7 |
| **Domein** | M Physical computing, subdomein M2 Besturen |
| **Eindtermen** | M2 (fysieke systemen en processen modelleren met het oog op realtime besturing en daarmee een systeem bouwen dat ze bewaakt en bestuurt) |
| **Niveau** | alleen vwo, met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.6 Eindopdracht besturing 3: toets en demo |
| **Volgende les** | M2.8 Meer taken tegelijk op één processor |
| **Voorkennis** | de regelkring en de aan/uit-regelaar `regel(temperatuur)` die slingert (M2.2), `if` en `else` (D1.5), een functie lezen die een waarde teruggeeft (D1.11), een dictionary veranderen (D1.16, alleen opdracht 4) |

Deze les is het vervolg op M2.2: daar slingerde de aan/uit-regelaar tot 21,9 graden en schakelde hij 7 keer in een uur. De kamer in `materiaal/regelaar.py` heeft dezelfde regels en namen (`DOEL`, `BUITEN`, `regel`) als `kamer_wereld.py` van M2.2. Nieuw is dat `regel` een vermogen van 0 tot 100 teruggeeft in plaats van 1 of 0; zeg dat op slide 8 hardop.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. het vermogen van een proportionele regelaar **uitrekenen** uit de meting, het doel en KP, begrensd tussen 0 en 100 procent (toepassen). Je ziet het bij moment 1 en 2, exit-vraag 1 en werkblad opdracht 1.
2. **uitleggen** waarom een proportionele regeling onder het doel blijft, met het evenwicht tussen wat de regelaar vraagt en wat de kamer nodig heeft (begrijpen). Je ziet het bij moment 3, exit-vraag 2 en werkblad opdracht 3c.
3. **voorspellen** wat een grotere of kleinere KP doet met de blijvende afwijking en het doorschieten, en daar een keuze in maken (analyseren). Je ziet het bij moment 4, exit-vraag 3 en werkblad opdracht 2.

De doelen komen pas op slide 6, na het spel: de klas ontdekt eerst zelf de regel "hoe verder van het doel, hoe harder".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over traagheid, mondelinge vraag over een functie | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Laat de klas de regelaar zijn, bedient de demo | Kiest elke 3 minuten een vermogen, zegt de eigen regel |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: aan/uit | 7 | Laat voorspellen, toont de grafiek | Voorspelt waar de lijn eindigt |
| 0:14 | Voordoen: de formule | 8 | Denkt hardop bij de code | Zegt de stappen mee |
| 0:19 | Moment 1 en 2 | 9 en 10 | Twee wisbordvragen | Schrijft het vermogen op |
| 0:22 | Uitleg: evenwicht | 11 tot 13 | Voorspelvraag, grafiek, balken | Voorspelt, volgt de balken |
| 0:28 | Moment 3 | 14 | Wisbordvraag | Schrijft een letter op |
| 0:29 | Moment 4 en uitleg: KP | 15 en 16 | Voorspelvraag, KP-demo | Voorspelt, kijkt |
| 0:34 | Begeleide inoefening | 17 | Opdracht 1: ik doe, wij doen, jij doet | Rekent vermogens uit |
| 0:38 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 7 en 8 samen: 6 minuten, waarin de klas de stappen meezegt.

> **Loopt de les uit?** Sla slide 7 over en kort het zelfstandig werken in tot 6 minuten; opdracht 2c (basis) en 3c (verdieping) worden huiswerk. Zonder computers lezen de leerlingen de getallen van opdracht 2 af op slide 16. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** De verwarming gaat uit bij 20 graden: wat doet de temperatuur daarna? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (stijgt nog even door). De verwarming is nog warm: dat is traagheid.
- A (blijft precies 20): de leerling ziet de verwarming als een knop zonder nawerking.
- C (daalt meteen): de leerling denkt dat uit meteen koud is.
- D (schommelt zonder reden): de leerling kent de oorzaak niet; noem de traagheid.

Daarna mondeling, met een naamstokje en drie seconden wachttijd: schrijf `def plus_tien(x): return x + 10` op het bord en vraag wat `print(plus_tien(5) * 2)` print. Goed is 30. Wie 25 zegt, vervangt de aanroep nog niet door de waarde, en dat heb je straks nodig bij `regel(meting)`.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Hoe verder van het doel, hoe harder (zelf ontdekt) | Geen naam, geen formule |
| 1 | 8 | Vermogen is afwijking maal KP, begrensd tussen 0 en 100 | KP kiezen, blijvende afwijking |
| 2 | 11 tot 13 | De temperatuur blijft onder het doel (evenwicht) | De formule voor de afwijking |
| 3 | 15 en 16 | KP is een afweging | De afwijking wegwerken (opdracht 4) |

**Slide 3 tot 5, 8 minuten.** Op slide 4 start de kamer op 15 graden en kiest de klas samen tien keer een vermogen (0, 25, 50, 75 of 100 procent) voor drie minuten. Meestal gaat ronde 1 mis: te lang vol en te laat remmen, want de verwarming is traag. Vraag voor ronde 2 "Welke regel ga je nu volgen?", en laat op slide 5 eerst twee of drie leerlingen hun regel zeggen voordat je klikt.

Zeg tot slide 5 niets over proportioneel of KP. Helpende vragen: "Waarom nu 50 en net 100?" en "Wat deed je toen je dicht bij 20 kwam?".

**Slide 7, 1 minuut.** De klas voorspelt waar de aan/uit-lijn eindigt en let op het doorschieten. Een leerling legt uit waarom aan/uit steeds door het doel schiet.

**Slide 11 en 12, 3 minuten.** Slide 11 is een voorspelling, geen controle: de meeste leerlingen kiezen "op 20". Op slide 12 zien ze dat de lijn op 19,4 eindigt; laat een leerling zeggen wat er afwijkt van de voorspelling.

**Slide 16, 4 minuten.** Bedien de KP-demo in het venster dat de klas ziet. Klik eerst KP 40 en dan KP 400, zodat de klas de voorspelling van moment 4 kan controleren, en laat een leerling het verschil uitleggen. Zet daarna aan/uit naast KP 400: aan/uit uit M2.2 is een proportionele regelaar met een oneindig grote KP.

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Eén klik per denkstap, bij meting 17 graden en KP 40. Vanaf klik 4 zegt de klas "doel min meting, maal KP, begrenzen" mee.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Het doel staat vast: 20 graden." |
| 2 | "KP is hoeveel procent vermogen ik geef per graad afwijking. Ik kies 40." |
| 3 | "De sensor meldt 17 graden." |
| 4 | "Hoe ver zit ik onder het doel? 20 min 17 is 3. Dat is de afwijking." |
| 5 | "3 graden maal 40 procent per graad is 120 procent." |
| 6 en 7 | "Meer dan 100 kan een verwarming niet. Is 120 groter dan 100? Ja, dus ik maak er 100 van." |
| 8 | "Onder 0 kan ook niet. Is 100 kleiner dan 0? Nee, dus hier verandert niets." |
| 9 | "De regelaar vraagt vol vermogen." |

Zeg erbij dat "afwijking" hier het verschil met het doel is, geen fout in het programma. Haken leerlingen af, laat dan een leerling de stappen zeggen bij meting 19,5 voordat je verder klikt.

**Slide 13, 3 minuten.** Eén klik per kamertemperatuur; de balken tonen wat de regelaar vraagt en wat nodig is om de temperatuur te houden.

| Klik | Wat je zegt |
| --- | --- |
| 1 (18 graden) | "Hij vraagt 80, er is maar 24 nodig. Er komt veel meer warmte bij dan er wegloopt: de kamer wordt warmer." |
| 2 (19 graden) | "Hij vraagt 40, er is 27 nodig. Nog steeds meer erbij." |
| 3 (19,3 graden) | "Hij vraagt 28, er is 27,9 nodig. Gelijk: hier blijft de kamer, 0,7 graden onder het doel." |
| 4 (20 graden) | "Op het doel is de afwijking 0, dus vraagt hij 0. Er is 30 nodig, dus de kamer koelt af." |

Sluit af met: "Een proportionele regelaar heeft een afwijking nodig om iets te doen. Zonder afwijking doet hij niets, dus kan hij de verloren warmte niet aanvullen."

## Begeleide inoefening en controle van begrip

Bij elk moment antwoordt iedereen tegelijk op het wisbordje, en je gaat pas verder bij ongeveer 80% goed. Lukt dat niet, doe dan wat in de laatste kolom staat en geef een extra opgave van hetzelfde soort. Moment 0 is de ophaalvraag op slide 2.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Meting 19,5, KP 40: vermogen | D (20) | 1 | Slide 8 nog eens, de klas zegt de stappen hardop bij 19,5 |
| 1a | 9 | Mondeling: de meting is 19,5 en je krijgt afwijking 0,5. Is dat een fout in het programma? | Nee, het verschil met het doel | 1 | Doel min meting hardop laten zeggen, bij 17 en bij 19,5 |
| 2 | 10 | Meting 15, KP 40: vermogen | C (100) | 1 | Begrenzen op het bord met meting 16 |
| 3 | 14 | KP 10, op 19 graden is 27 nodig: wat doet de kamer? | A (daalt) | 2 | Terug naar slide 13: "Wat vraagt hij, wat is nodig?" |
| 3a | 14 | Mondeling: de kamer start op 17 graden, afwijking 3. Is dat de blijvende afwijking? | Nee, de blijvende afwijking is de afwijking waar vraag en nodig gelijk zijn (bij KP 40: 0,7) | 2 | Slide 13: "Waar zijn vraag en nodig gelijk?" |
| 4 | 15 | KP wordt 200: wat gebeurt er? | B (kleinere afwijking, meer doorschieten) | 3 | Slide 16: eerst KP 40, dan KP 400 |

Wat de foute antwoorden zeggen:

- Moment 1, A (0,5): KP vergeten, de leerling geeft de afwijking terug.
- Moment 1, B (39,5): de afwijking van KP afgetrokken in plaats van vermenigvuldigd.
- Moment 1, C (780): gerekend met de meting zelf (40 maal 19,5), niet met de afwijking.
- Moment 1a, ja: leest afwijking als een fout; zeg: "Afwijking is hier doel min meting, het programma doet wat het moet."
- Moment 2, B (40): KP overgenomen als vermogen.
- Moment 2, D (200): begrenzen vergeten. Zeg: "Een verwarming kan geen 200 procent leveren."
- Moment 3, B (stijgt): de leerling denkt "de verwarming is aan, dus het wordt warmer" en vergelijkt niet met wat nodig is.
- Moment 3, C (blijft op 19): rust is er alleen als vraag en nodig gelijk zijn, en dat is hier bij 17,7.
- Moment 3a, ja: noemt de afwijking aan het begin blijvend; blijvend is wat overblijft als vraag en nodig gelijk zijn.
- Moment 4, A: de leerling denkt dat KP niets uitmaakt. C: omgedraaid. D: sterker verward met trager.

**Slide 17, 4 minuten: werkblad opdracht 1, KP 40.**

- Ik doe: rij a (meting 18, vermogen 80) staat al ingevuld; loop de stappen in één zin langs.
- Wij doen: rij b (19,2) samen op het bord: afwijking 0,8, maal 40 is 32.
- Jij doet: rij c (100), d (0) en e (0) alleen. Na rij c en d houdt iedereen het wisbordje omhoog. Vraag bij rij e: "De kamer is te warm. Wat doet de verwarming?"

## Zelfstandig werken

**Slide 17, 8 minuten.** De route kiest de leerling zo: had je moment 1 tot en met 4 goed? Doe de verdieping. Anders de basis. Begin pas als rij c en e bij ongeveer 80% goed zijn; anders eerst rij e klassikaal en 2 minuten korter zelfstandig werken. De slide toont de instructie:

- Wat: eerst 1f en 1g. Daarna begint basis met opdracht 2, verdieping met opdracht 3.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hoe lang: 8 minuten, met de timer op de slide.
- Hulp: eerst een hint achteraan het werkblad, dan de buur, dan jij.
- Klaar: opdracht 4.

| Opdracht | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- |
| 1f, 1g | Een kleinere KP vergelijken | in de les | in de les | 1 |
| 2a tot en met 2c | KP veranderen in Python, tabel invullen | in de les | huiswerk | 7 |
| 2d tot en met 2g | Aan/uit als grote KP, een KP kiezen | huiswerk | huiswerk | 3 |
| 3a tot en met 3c | Evenwicht met een tabel, op papier | huiswerk | in de les | 7 |
| 3d tot en met 3g | De formule voor de afwijking | niet | huiswerk | 10 |
| 4 (extra) | De afwijking wegwerken met een geheugen | extra | extra | 20 |
| 5 (extra) | De kamer op de micro:bit | extra | extra | 15 |

Huiswerk is voor basis ongeveer 12 minuten en voor verdieping ongeveer 20 minuten. Laat de leerlingen `regelaar.py` mee naar huis nemen of zet het op de gedeelde plek. Opdracht 2 en 4 vragen een computer; zonder computers lezen de leerlingen de getallen van opdracht 2 af op slide 16. Wie thuis geen computer heeft, leest ze af bij de KP-visualisatie van deze les op de site.

Geef feedback op de aanpak, bijvoorbeeld "Hoe controleer je dat dit getal bij deze KP hoort?" of "Wat is je volgende stap?". Wie bij moment 1 of 2 twijfelde, werkt de eerste minuten met jou aan rij b en c van opdracht 1.

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. De meting is 18 en KP is 25. Wat vraagt de regelaar? (doel 1, goed: 50 procent)
2. Waarom blijft de kamer onder het doel? (doel 2)
3. KP gaat van 100 naar 20. Wat gebeurt er met de afwijking en met het doorschieten? (doel 3, goed: de afwijking wordt groter, 0,4 naar 1,3 graden; de kamer schiet niet meer door het doel, hoogste 21,2 naar 19,5)

Noteer na de les per vraag het percentage goed. Typische fouten zijn 25, 2 of 450 bij vraag 1, "de verwarming is te zwak" bij vraag 2 en bij vraag 3 een kleinere afwijking (KP omgedraaid) of niets over het doorschieten. Is vraag 2 onder 80%, begin M2.8 dan met één minuut de balken van slide 13; is vraag 1 onder 80%, geef die leerlingen een rij uit opdracht 1 op het wisbordje.

**Slide 19, 1 minuut.** Vooruitblik: een echte machine regelt niet alleen, hij knippert ook, luistert naar een knop en praat met een scherm. Hoe doet één processor dat tegelijk? Dat is M2.8.

## Differentiatie havo/vwo

Havo slaat deze les over. Binnen vwo zijn er twee routes:

- **Basisroute:** opdracht 1, 2 en 3a tot en met 3c. Het vermogen uitrekenen, grafieken lezen en het evenwicht in een tabel.
- **Verdiepingsroute:** daarnaast opdracht 3d tot en met 3g, de formule e = 30 / (KP + 3) afleiden en gebruiken.
- **Sneller klaar:** opdracht 4, een regelaar met geheugen waarmee de afwijking verdwijnt (het I-deel van een PI-regelaar; de naam hoeven leerlingen niet te kennen). Daarna opdracht 5 op de micro:bit.
- **Meer steun nodig:** opdracht 1 met rij a en b samen en de stappen op het bord, daarna opdracht 2.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Het verschil met het doel | afwijking | Doel min meting | Meting 17 bij doel 20 geeft afwijking 3 | Een fout in het programma |
| Hoe sterk de regelaar reageert | KP | Het aantal procent vermogen per graad afwijking | `KP = 40` | Het vermogen zelf |
| Wat overblijft | blijvende afwijking | De afwijking waarbij vraag en nodig gelijk zijn | 0,7 graden bij KP 40 | De afwijking op het eerste moment |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een hogere instelling (meer vermogen) verwarmt sneller en dus beter | A of C bij moment 4 | Moment 4 eerst laten voorspellen | Slide 16: KP 400 schiet door en lijkt op aan/uit | [Kempton (1986)](https://doi.org/10.1016/S0364-0213(86)80009-X), p. 81 (the valve theory; interview met Bill) |

## Materiaal

- De [dia's](slides.md). Slide 4 en 16 zijn interactief en hangen niet aan de klikken: bedien ze in het venster dat de klas ziet.
- Het [werkblad](werkblad.md), één per leerling. Deel het uit bij slide 17: het kader verklapt de ontdekking. De uitkomsten van opdracht 2 (hoogste temperatuur, laagste na minuut 20, afwijking na 60 minuten) zijn: KP 10: 18,0, 17,3 en 2,3; KP 40: 20,5, 18,9 en 0,6; KP 100: 21,2, 19,3 en 0,4; KP 400: 21,6, 19,7 en 0,1. Aan/uit haalt 21,9. Bij KP 40 is de blijvende afwijking 0,7 (opdracht 3b), met KP 400 komt de kamer het dichtst bij 20 maar schiet hij het verst door.
- Wisbordjes, stiften en briefjes voor het exit-ticket.
- `materiaal/regelaar.py`: de nagebootste kamer met de regelaar, voor Python 3.11 of nieuwer (bijvoorbeeld Thonny). Alle getallen in de dia's en op het werkblad komen hieruit. Hij rekent in hele minuten zonder `sleep` of pinnen, zodat de getallen niet verschuiven door afronding van een ruwe meting.
- `materiaal/microbit_kamer.py`: dezelfde kamer op een micro:bit, voor opdracht 5 en als demonstratie; er is geen sensor of verwarming nodig. Op de computer draait hij met `sim_microbit.py` uit `M1.1/materiaal/` in dezelfde map. Het bestand is niet op een echte micro:bit getest en gebruikt geen f-strings, omdat oudere MicroPython-versies die niet kennen.
- De kamerparameters (buiten 10 graden, verlies 0,03 per graad verschil per minuut, verwarming 0,01 graad per procent, traagheid 0,1) zijn gekozen om de verschillen goed te laten zien; het is geen model van een echte kamer. Er zit geen ruis in de meting.
- Een echte opstelling, alleen als je die wilt bouwen: een temperatuursensor zoals de TMP36 op pin 0 en een verwarmingselement of lampje via `pin1.write_analog(...)` (0 tot en met 1023). Sluit een verwarming nooit rechtstreeks op een pin aan, maar via een transistor of een module met eigen voeding.
- Bronnen, geraadpleegd 7 december 2026: [BBC micro:bit MicroPython, display](https://microbit-micropython.readthedocs.io/en/v2-docs/display.html) en Analog Devices, TMP36-datasheet, https://www.analog.com/media/en/technical-documentation/data-sheets/TMP35_36_37.pdf.
