# Lesplan M2.8: Meer dingen tegelijk doen

| | |
| --- | --- |
| **Code** | M2.8 |
| **Domein** | M Physical computing, subdomein M2 Ontwikkeling |
| **Eindtermen** | M2 (fysieke systemen en processen modelleren met het oog op realtime besturing en daarmee een systeem bouwen dat ze bewaakt en bestuurt) |
| **Niveau** | alleen vwo, met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.7 Soepel regelen |
| **Volgende les** | geen: dit is de laatste les van keuzethema M |
| **Voorkennis** | een lus met `sleep()` die niets ziet, reactietijd en `running_time() - laatste >= periode` voor één taak (M2.3), `is_pressed()` (M1.1), een toestand in code (M2.1, B3.1), `while` en spoortabellen (D1.7), `if` (D1.5), een functie aanroepen (D1.10) |

M2.3 deed één taak met `nu - laatste >= periode` en liet drift zien in opdracht 5b (vwo); meer taken in één lus is het nieuwe idee van deze les. `was_pressed()` kent de klas uit M2.1, maar het verschil met `is_pressed()` bij een korte druk was in M2.3 alleen extra, dus slide 2 legt `is_pressed()` uit in de vraag zelf. M2.7 komt hier niet terug.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** wat een lange `sleep()` of een lange rekentaak kost aan andere taken, en in een tijdlijn aanwijzen welke knopdruk gemist of te laat gezien wordt (begrijpen). Je ziet het bij moment 3, exit-vraag 1 en werkblad opdracht 2b en 2c.
2. een programma met twee of meer taken **schrijven** en lezen waarin elke taak een eigen periode heeft, met `running_time()` en een `laatste`-variabele per taak (toepassen). Je ziet het bij moment 1 en 2, exit-vraag 2 en werkblad opdracht 1 en 3.
3. een taak die lang duurt **opknippen** met een toestand (rust en bezig), zodat de andere taken op tijd blijven reageren (toepassen). Je ziet het bij moment 4, exit-vraag 3 en werkblad opdracht 4a.

De doelen komen pas op slide 7, na het spel: de klas bedenkt eerst zelf "kijk steeds op de klok".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over sleep en een korte knopdruk | Schrijft een letter op |
| 0:04 | Ontdekken | 3 en 4 | Spel "ogen dicht": een leerling is de micro:bit | Speelt, steekt kort een hand op |
| 0:08 | Ontdekken | 5 en 6 | Laat de tijdlijn lopen, vraagt hoe het beter kan | Voorspelt, bedenkt de oplossing |
| 0:12 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:13 | Voordoen: de klok per taak | 8 | Denkt hardop bij de klok van de lamp | Zegt de stappen mee |
| 0:19 | Moment 1 en 2 | 9 en 10 | Twee wisbordvragen | Schrijft het antwoord op |
| 0:22 | Uitleg: elke druk gezien | 11 | Tijdlijn van het programma met klok | Leest de reactietijden af |
| 0:25 | Moment 3 | 12 | Wisbordvraag over het kijkinterval | Schrijft een letter op |
| 0:26 | Uitleg: de trage sensor | 13 tot 15 | Voorspelvraag, tijdlijn, toestandsdiagram | Voorspelt, zegt de toestanden mee |
| 0:31 | Moment 4 | 16 | Wisbordvraag over een rekentaak | Schrijft een letter op |
| 0:32 | Begeleide inoefening | 17 | Spoortabel: ik doe, wij doen, jij doet | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, terugblik op thema M | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 6 minuten, waarin de klas vanaf klik 7 meezegt.

> **Loopt de les uit?** Sla slide 4 en de tweede ronde van het spel over; opdracht 3 en 5 worden huiswerk. Zonder computers lezen de leerlingen bij opdracht 2 de rapporten van de drie programma's (zie Materiaal) en de tijdlijnen op slide 5, 11 en 14. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Een programma doet `sleep(1000)` en kijkt dan met `is_pressed()` naar de knop; je drukt 0,2 seconde. Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (misschien helemaal niet). Tijdens de sleep kijkt het programma niet, en de druk kan voorbij zijn voordat het weer kijkt.
- A (meteen): de leerling denkt dat het programma altijd meekijkt.
- B (na hooguit een seconde): de leerling denkt aan een druk die lang genoeg duurt.
- D (altijd, de micro:bit onthoudt het): de leerling denkt aan `was_pressed()` uit M2.1. Dat onthoudt de druk wel, maar de vraag gaat over `is_pressed()`.

Daarna mondeling, met een naamstokje en drie seconden wachttijd: schrijf `n = 0`, `while n < 3:` en `n = n + 1` op het bord. "Hoe vaak draait de lus, en wat is `n` erna?" Drie keer, en `n` is 3; wie 2 of 4 zegt, loopt de lus niet na met een spoortabel, en dat heb je straks nodig.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Een slapende processor ziet niets, dus kijk steeds op de klok | Code, namen |
| 1 | 8 | Elke taak een eigen `laatste` in één lus, met een korte sleep per ronde | Trage taken, drift |
| 2 | 11 | Daardoor reageert de knop binnen één ronde | Rekentaken |
| 3 | 13 tot 15 | Een trage taak maakt de andere blind; los dat op met een toestand | Interrupts, threads |

**Slide 3 en 4, 4 minuten.** Een leerling is de micro:bit en voert de kaart uit: lamp aan (hand omhoog), ogen dicht en tot twee tellen, lamp uit, ogen dicht en tellen, dan kijken of iemand een hand opsteekt. De klas is de knop en steekt op een eigen moment kort een hand op. Vraag na drie rondes de processor hoeveel handen hij zag en de klas hoeveel er waren.

**Slide 5, 2 minuten.** De tijdlijn van `taken_1_slaap.py`. Laat eerst voorspellen welke van de drie drukken het programma ziet; klik 1 en 2 laten zien dat één druk 797 ms te laat komt, één gemist wordt en één 793 ms te laat komt. Een leerling legt uit waarom de tweede druk gemist wordt.

**Slide 6, 2 minuten.** "Hoe houd je knop en lamp tegelijk in de gaten?" Laat een paar leerlingen hardop zeggen wat de processor moet doen, en klik pas als iemand "op de klok kijken" zegt. Helpende vragen: "Wat moet de processor elke keer doen?" en "Hoe weet jij of de pauze bijna voorbij is?". Zeg erbij dat één processor snel wisselt; het lijkt alleen tegelijk.

**Slide 11, 3 minuten.** De tijdlijn van `taken_2_klok.py`: de drukken worden gezien na 7, 5 en 3 ms. Laat een leerling het verschil met slide 5 uitleggen.

**Slide 13 en 14, 3 minuten.** Slide 13 is een voorspelling, geen controle: hoe lang blijft de knop onopgemerkt als het programma op de sensor wacht? Op slide 14 zien ze de blokken van 750 ms; laat een leerling uitleggen waarom de tweede druk weer gemist wordt.

## Voordoen (hardop denken)

**Slide 8, 6 minuten.** Eén klik per denkstap: de lamp en de knop in dezelfde lus. Koppel de code aan wat de klas uit M2.3 kent: `nu - laatste >= periode`, nu voor meer taken.

| Klik | Wat je zegt |
| --- | --- |
| 1 en 2 | "De lamp wisselt om de 500 ms. Ik onthoud wanneer het voor het laatst was: bij 0." |
| 3 | "Ik kijk op de klok. Nu is het 490." |
| 4 | "490 min 0 is 490. Dat is minder dan 500, dus nog niet aan de beurt." |
| 5 | "Dan kijk ik of de knop is ingedrukt. Nee." |
| 6 | "Korte pauze van 10 ms, en weer kijken." |
| 7 | "Nu is het 500." |
| 8 | "500 min 0 is 500, niet minder dan 500. De lamp is aan de beurt." |
| 9 en 10 | "Wissel de lamp, en onthoud: laatste is nu 500." |
| 11 en 12 | "Is de knop ingedrukt? Ja. Noodstop, in dezelfde ronde." |

Benadruk dat een korte `sleep(10)` geen probleem is, een lange wel. Haken leerlingen af, laat dan een leerling bij een nieuwe `nu` het verschil uitrekenen voordat je klikt.

**Slide 15, 2 minuten.** Eén klik per stap in het toestandsdiagram, zoals in M2.1.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Rust: het programma kijkt elke ronde of er weer gemeten moet worden." |
| 1 | "2000 ms voorbij: ik geef de sensor opdracht en onthoud wanneer." |
| 2 | "Nu is de toestand bezig. Ik slaap niet: ik kijk verder naar lamp en knop." |
| 3 | "Elke ronde: zijn de 750 ms voorbij? Nee? Dan verder." |
| 4 | "Ja: lees de meting en terug naar rust." |

## Begeleide inoefening en controle van begrip

Bij elk moment antwoordt iedereen tegelijk op het wisbordje, en je gaat pas verder bij ongeveer 80% goed. Lukt dat niet, doe dan wat in de laatste kolom staat en geef een extra opgave van hetzelfde soort. Moment 0 is de ophaalvraag op slide 2.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | nu 1340, laatste_knipper 800, KNIPPER 500 | A (lamp wisselt, laatste wordt 1340) | 2 | Slide 8, klik 7 tot en met 10 met deze getallen |
| 1a | 9 | Mondeling: één ronde is 10 ms korte sleep plus de taken. Is de sensortaak van 750 ms één ronde? | Nee, een ronde is één keer langs alle taken met een korte sleep | 2 | Slide 8: tel de stappen van één ronde bij klik 3 tot en met 6 |
| 2 | 10 | Hoeveel laatste-variabelen: lamp om de 500 ms, meting om de 2000 ms, knop elke ronde | B (2) | 2 | Per taak vragen: heeft hij een periode? |
| 3 | 12 | Knop één keer per seconde bekeken: hoe lang moet je drukken? | D (1000 ms) | 1 | Slide 5: waar valt de druk tussen de blikken? |
| 4a | 15 | Mondeling: is `sleep(750)` een toestand? | Nee, `meting_bezig = True` is de toestand; `sleep(750)` blokkeert | 3 | Slide 15: wat onthoudt het programma in "bezig"? |
| 4 | 16 | Taak A rekent 40 ms, kan de knop binnen 30 ms reageren? | B (nee, de knop wacht) | 3 | Slide 14: een rekentaak is net zo goed een blok |

Wat de foute antwoorden zeggen:

- Moment 1, B: het verschil fout uitgerekend of met 1340 vergeleken. C: `laatste_knipper` niet bijgewerkt, dan wisselt de lamp elke ronde. D: twee periodes gezien, maar 540 is maar iets meer dan één.
- Moment 1a, ja: rekent de trage taak mee als ronde; een ronde gaat langs alle taken.
- Moment 2, A: één klok voor alles. C: de knop een klok gegeven, terwijl hij elke ronde bekeken wordt. D: `nu` meegeteld.
- Moment 3, A of B: de leerling denkt dat een druk altijd gezien wordt. C: het slechtste geval gemist, want de druk kan precies tussen twee blikken vallen.
- Moment 4a, ja: ziet de wachttijd als toestand; een toestand onthoudt, een sleep blokkeert.
- Moment 4, A: elke taak een eigen processor. C: de sleep gezien als het probleem, terwijl de rekentijd zelf een blok is. D: `was_pressed()` onthoudt de druk, maar de reactie blijft te laat.

**Slide 17, 4 minuten: werkblad opdracht 1, de spoortabel van de lamp.**

- Ik doe: rij a (nu 490, laatste 0, wisselt niet) staat al ingevuld; loop de vier kolommen langs.
- Wij doen: rij b (nu 500): het verschil is 500, dus wisselen, en `laatste_knipper` wordt 500.
- Jij doet: rij c, d en e alleen. Na rij d houdt iedereen het nieuwe `laatste_knipper` omhoog (1000).

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als rij d bij ongeveer 80% goed is; anders eerst rij d en e klassikaal en 2 minuten korter zelfstandig werken. De slide toont de instructie:

- Wat: basis doet 1f, 1g, 2 en 3a; verdieping doet 1f, 1g, 2 en begint aan 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hoe lang: 10 minuten, met de timer op de slide.
- Hulp: eerst de buur, dan jij.
- Klaar: opdracht 6, of verder met 4 of 5.

| Opdracht | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- |
| 1f, 1g | Een ronde die te laat komt | in de les | in de les | 1 |
| 2a tot en met 2c | Drie programma's draaien en de rapporten lezen | in de les | in de les | 6 (basis), 4 (verdieping) |
| 2d tot en met 2f | Uitleggen wat de programma's verschilt, KNIPPER veranderen | in de les | huiswerk | 1 |
| 3a | Een derde taak toevoegen: de drie stukjes code | in de les | huiswerk | 3 |
| 3b tot en met 3d | Draaien en uitleggen | huiswerk | huiswerk | 5 |
| 4 (verdieping) | De trage sensor met een toestand | niet | 5 in de les, rest huiswerk | 15 |
| 5 (verdieping) | De rondetijd en drift, op papier | niet | huiswerk | 8 |
| 6 (extra) | De taken op de micro:bit | extra | extra | 15 |

Huiswerk is voor basis ongeveer 10 minuten en voor verdieping ongeveer 25 minuten. Opdracht 2, 3 en 4 vragen een computer, opdracht 6 een micro:bit.

Geef feedback op de aanpak, bijvoorbeeld "Hoe controleer je dat dit getal bij dit programma hoort?" of "Wat is je volgende stap?". Wie bij moment 1 of 2 twijfelde, werkt de eerste minuten met jou aan rij b en c van opdracht 1.

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Een programma kijkt elke twee seconden naar een knop. Wat kan het missen? (doel 1)
2. `nu` is 2600, `laatste_knipper` 2000 en `KNIPPER` 500. Wat gebeurt er? (doel 2, goed: de lamp wisselt en `laatste_knipper` wordt 2600)
3. Een sensor heeft 800 ms nodig. Hoe zorg je dat het programma niet wacht? (doel 3)

Noteer na de les per vraag het percentage goed. Typische fouten zijn "een druk van 2 seconden of langer" bij vraag 1, `laatste_knipper` blijft 2000 bij vraag 2 en een kortere `sleep` bij vraag 3. Er komt geen volgende les in dit thema; is vraag 3 onder 80%, geef die leerlingen dan `taken_4_toestand.py` mee en laat ze de twee stappen in woorden opschrijven.

**Slide 19, 1 minuut.** Terugblik op het thema: van sensor naar getal (M1), via een regelkring (M2.2 en M2.7) naar meer taken op één processor.

## Differentiatie havo/vwo

Havo slaat deze les over. Binnen vwo zijn er twee routes:

- **Basisroute:** opdracht 1, 2 en 3. De klok van de lamp volgen, de rapporten lezen en een derde taak toevoegen.
- **Verdiepingsroute:** opdracht 1, 2, 4 en 5. De trage sensor zelf oplossen met een toestand en rekenen aan de langste ronde en drift.
- **Sneller klaar:** opdracht 6 op de micro:bit.
- **Meer steun nodig:** opdracht 1 met rij a, b en c samen op het bord. Bij opdracht 3 kopieert de leerling de stukjes van de lamp uit `taken_2_klok.py` en past ze aan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| De klok van één taak | `laatste` | Het moment waarop een taak voor het laatst aan de beurt was | `laatste_knipper = nu` | `sleep(500)` |
| Eén keer door de lus | ronde | Eén keer langs alle taken, met daarna een korte sleep | 10 ms bij `taken_2_klok.py` | Eén taak die 750 ms duurt |
| Een taak opknippen | toestand | De variabele die onthoudt of de sensor rust of bezig is | `meting_bezig = True` | `sleep(750)` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De computer doet echt twee dingen tegelijk | Zegt "die taak loopt ernaast" | Op slide 6 zeggen dat één processor snel wisselt | Slide 6: het lijkt alleen tegelijk | Hypothese |
| Een sleep mag nooit | Haalt alle `sleep` weg | Op slide 8 zeggen dat een korte sleep prima is | Slide 8: het gaat om de lengte van de sleep | Hypothese |
| `was_pressed()` lost alles op | D bij moment 0 of 4 | Het verschil met `is_pressed()` noemen bij moment 0 | Het onthoudt de druk, maar het programma reageert nog steeds te laat | Hypothese |
| Een wachtende taak kost niets | Denkt dat een trage sensor "op de achtergrond" wacht | Slide 13 eerst laten voorspellen | Slide 14: wachten met sleep blokkeert, wachten met een toestand niet | Hypothese |
| Als de gemiddelde ronde kort is, is het goed | Rekent met 11 ms in plaats van met de langste ronde | Bij opdracht 5 naar de langste ronde vragen | Opdracht 5d: een deadline geldt in het slechtste geval | Hypothese |
| De lamp wisselt precies om de 500 ms | Ziet geen verschil tussen `laatste = nu` en `laatste += periode` | Opdracht 1f en 1g: de gemiste wissel wordt niet ingehaald | Opdracht 5e en 5f: de klok loopt stilletjes achter | Hypothese |

## Materiaal

- De [dia's](slides.md). Slide 5, 11 en 14 hebben klikken; bedien ze in het venster dat de klas ziet.
- Het [werkblad](werkblad.md), één per leerling.
- De rapporten (7000 ms) van opdracht 2, voor als er geen computers zijn en om na te kijken:

    | | taken_1_slaap | taken_2_klok | taken_3_trage_sensor |
    | --- | --- | --- | --- |
    | lamp: aantal wissels | 14 | 13 | 11 |
    | lamp: tijd tussen twee wissels | 500 tot 500 ms | 500 tot 500 ms | 500 tot 1000 ms |
    | knop 2203 tot 3200 ms | gezien na 797 ms (te laat) | gezien na 7 ms (op tijd) | gezien na 567 ms (te laat) |
    | knop 4105 tot 4200 ms | gemist | gezien na 5 ms (op tijd) | gemist |
    | knop 5207 tot 6400 ms | gezien na 793 ms (te laat) | gezien na 3 ms (op tijd) | gezien na 3 ms (op tijd) |

    Met `KNIPPER = 250` in `taken_2_klok.py` wisselt de lamp 27 keer, elke 250 ms, en de knop blijft op tijd (7, 5 en 3 ms).
- Wisbordjes, stiften en briefjes voor het exit-ticket.
- `materiaal/`: `sim_microbit.py` (gelijk aan die van M1.1; gebruik niet de oudere versie uit M2.3), `taken_wereld.py` met de lamp, de trage sensor, de pomp en de knop, en de programma's `taken_1_slaap.py` tot en met `taken_4_toestand.py`. Ze draaien met Python 3.11 of nieuwer, bijvoorbeeld in Thonny, met alles in dezelfde map; het rapport komt na 7 seconden. Alle getallen in de dia's en op het werkblad komen hieruit.
- Let op: in de simulatie loopt de klok alleen bij `sleep()`, dus een lus zonder `sleep` blijft hangen.
- Een micro:bit, alleen voor opdracht 6. De programma's proberen eerst `from microbit import *`; linksboven knippert de lamp, rechtsonder gaat een lampje aan bij knop A. Ze zijn niet op een echt bordje getest.
- Een echte temperatuursensor kan 750 ms nodig hebben: de DS18B20 doet er bij de hoogste resolutie ongeveer zo lang over. In de simulatie is de sensor alleen een getal.
- Leerlingen vragen soms naar interrupts, threads of `uasyncio`. Antwoord: dat is dezelfde gedachte, taken afwisselen, maar dan geregeld door het systeem in plaats van door je eigen lus.
- Bronnen, geraadpleegd 7 december 2026: [BBC micro:bit MicroPython, Buttons](https://microbit-micropython.readthedocs.io/en/v2-docs/button.html) en [Analog Devices, DS18B20](https://www.analog.com/en/products/ds18b20.html).
