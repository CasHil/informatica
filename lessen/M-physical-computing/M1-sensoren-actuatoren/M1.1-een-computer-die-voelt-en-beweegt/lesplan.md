# Lesplan M1.1: Physical computing: een computer die voelt en beweegt

Een schuifdeur gaat open als jij eraan komt. Wat merkt die deur, en wat doet hij? De leerlingen stellen die twee vragen ook bij een rookmelder en een thermostaat, en vinden overal hetzelfde: merken, beslissen, doen, en opnieuw. Daarna krijgen ze een kleine computer die dat ook kan. Aan het eind schrijven ze een programma dat een knop leest en de lampjes laat reageren.

| | |
| --- | --- |
| **Code** | M1.1 |
| **Domein** | M Physical computing, subdomein M1 Sensoren en actuatoren |
| **Eindtermen** | M1 (sensoren en actuatoren herkennen en functioneel beschrijven) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen: dit is de eerste les van keuzethema M (de kern is klaar) |
| **Volgende les** | M1.2 Sensoren: meten met een computer |
| **Voorkennis** | `while True` (D1.7); `if`, `elif` en `else` (D1.5, D1.6); een functie aanroepen met een punt, zoals `lijst.append(...)` (D1.13); `import` (D1.21); een programma met de hand volgen (D1.7) |

Deze les legt alleen de begrippen en de opstelling vast. Getallen uit een sensor komen in M1.2, een actuator aansturen in M1.3, ruis en ijken in M1.4. M1.2 en M1.3 gebruiken de keten, de drie namen, `start.py` en de simulatie uit deze les.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een apparaat uit het dagelijks leven **aanwijzen** wat de sensor is en wat de actuator (begrijpen). Je laat het zien door ze bij een apparaat op te schrijven.
2. op een micro:bit **noemen** welke onderdelen sensor zijn en welke actuator (onthouden). Je laat het zien door van allebei er een op te schrijven.
3. een Python-programma van vier tot acht regels **schrijven** dat een knop leest en daarmee de lampjes (het display) bestuurt (toepassen). Je laat het zien door het op een micro:bit of in de simulatie te laten werken.

De doelen komen pas op slide 7: de klas ontdekt eerst zelf dat elk apparaat iets merkt en iets doet.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over `while True`, daarna het overzicht van het thema | Schrijft een letter op |
| 0:04 | Ontdekken | 4 tot 6 | Schuifdeurvraag, twee kolommen op het bord, de keten klik voor klik | Schrijft per apparaat op wat het merkt en doet |
| 0:11 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: drie namen | 8 tot 10 | De thermostaat, drie wisbordvragen | Schrijft op |
| 0:17 | Uitleg: de micro:bit | 11 en 12 | Sensoren en actuatoren op het bordje, een wisbordvraag | Voorspelt, schrijft op |
| 0:22 | Voordoen | 13 en 14 | Denkt hardop bij het knopprogramma, bedient de simulatie | Voorspelt wat het display doet |
| 0:28 | Begeleide inoefening | 15 en 16 | Wisbordvraag, daarna opdracht 1 samen opstarten | Schrijft opdracht 1 in tweetallen |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij wie aarzelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: 5 minuten, met een klik per denkstap.

> **Loopt de les uit?** Sla de simulatie op slide 14 over. Opdracht 4 en 5 worden dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat doet `while True: print("hoi")`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (blijft hoi printen).
- A: de leerling ziet niet dat `True` altijd waar is.
- C: de leerling denkt dat een lus zonder einde een fout is. Je stopt hem zelf.
- D: de leerling denkt dat de computer zelf op een klik wacht. Een lus die blijft kijken, heb je straks juist nodig.

Wie A of C kiest, kan een lus nog niet nalopen: neem dan op slide 13 extra tijd voor `while True`. Daarna mondeling, met de code op het bord: `x = 7`, `if x > 10: print("a")`, `elif x > 5: print("b")`, `else: print("c")`. "Wat print dit?" Antwoord: b. Wie "b en c" zegt, ziet `elif` nog niet als één keten; dat komt terug op slide 15.

**Slide 3, 1 minuut.** Lees de vier lessen van het thema voor. Gebruik de woorden sensor en actuator nog niet.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 6 | Een apparaat merkt iets, beslist, doet iets en kijkt opnieuw | Namen |
| 1 | 8 | Drie namen: sensor, microcontroller, actuator | Hoe een sensor of actuator werkt |
| 2 | 11 | De micro:bit is een microcontroller met sensoren en actuatoren | Ze allemaal programmeren |
| 3 | 13 en 14 | Een knop lezen en de lampjes besturen in een lus | Getallen uit een sensor |

**Slides 4 tot 6, 7 minuten.** Zeg tot slide 6 niets over sensoren.

1. Slide 4: "Een schuifdeur gaat open als jij eraan komt. Hoe weet hij dat?" Tweetallen schrijven in 2 minuten bij de schuifdeur, een rookmelder en een thermostaat op wat het apparaat merkt en wat het doet.
2. Zet twee kolommen op het bord, "merkt" en "doet", en vul ze met wat de klas noemt.
3. Slide 5: laat de klas eerst voorspellen wat er in het tweede blok komt. Klik dan blok voor blok. Bij klik 4 komt de pijl terug: "De deur kijkt niet één keer, hij blijft kijken. Net als `while True`."
4. Slide 6: "Merken, beslissen, doen, en weer van voren af aan." Nu krijgt elk deel een naam.

Helpende vragen: "Wat moet de deur weten voordat hij opengaat?" en "Wat gebeurt er als de deur maar één keer kijkt?"

**Slide 8, 2 minuten.** Laat de klas de thermostaat uitleggen bij klik 1 tot 4. Bij klik 5 komen de namen: "Een sensor merkt iets, een actuator doet iets. Daartussen zit een kleine computer die beslist: de microcontroller."

**Slide 11, 3 minuten.** Laat de klas eerst voorspellen welke onderdelen sensor zijn. Klik 1 toont de sensoren, klik 2 de actuatoren, klik 3 de pinnen. Een leerling legt uit waarom de knop een sensor is.

**Verbinding:** op slide 13 koppel je elke regel aan een blok van de deur op slide 5. De pijl terug is `while True`, de sensor is `button_a.is_pressed()`, de actuator is `display.show`.

## Voordoen (hardop denken)

**Slide 13, 5 minuten.** Het knopprogramma, één klik per denkstap. Noem steeds dezelfde drie woorden: sensor, besluit, actuator. Kan een leerling de volgende regel niet voorspellen, ga dan een klik terug en laat iemand de regel in eigen woorden zeggen.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Dit is het hele programma. Ik zoek de sensor, het besluit en de actuator." |
| 1 | "Eerst zeg ik dat ik de micro:bit-dingen wil gebruiken: knoppen, lampjes en `sleep`." |
| 2 | "`while True`: de micro:bit moet blijven kijken. Net als de pijl terug bij de deur." |
| 3 | "`button_a.is_pressed()` is de sensor. Het antwoord is ja of nee. Met `if` maak ik er een besluit van." |
| 4 | "Is hij ingedrukt, dan toon ik een blij gezicht. Dat is de actuator." |
| 5 | "Anders maak ik het display leeg. Ook de actuator, met een andere uitvoer." |
| 6 | "`sleep(100)`: een tiende seconde rust. Sneller kijken is niet nodig." |

Zeg bij klik 1 in één zin dat `from microbit import *` betekent: "neem alle namen uit de micro:bit-bibliotheek mee".

**Slide 14, 1 minuut.** Bedien de simulatie in het venster dat de klas ziet. Vraag eerst: "Wat zie ik als ik A indruk? En als ik loslaat?" Druk dan, en laat een leerling uitleggen waarom het display leeg wordt (de `else`).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Een rookmelder piept. Wat is de actuator? | A (de zoemer) | 1 | Slide 8 nog eens, klik voor klik |
| 2 | 10 | Welke is een sensor? | C (de knop van een lift) | 1 | Vraag per optie: "Merkt het iets of doet het iets?" |
| 3 | 10 | Mondeling: is de zoemer van een rookmelder de microcontroller, ja of nee? | Nee | 1 | "De zoemer doet iets (actuator); de chip ertussenin beslist (microcontroller)" |
| 4 | 12 | Je wilt een ventilator laten draaien. Wat heb je nodig? | B (pinnen, via een driverbordje) | 2 | Slide 11 nog eens, klik 3 |
| 5 | 15 | A en B tegelijk ingedrukt: wat zie je? | A (een blij gezicht) | 3 | Op het bord: B in en A los, daarna allebei |
| 6 | 16 | Laat je buur zien dat knop A een blij gezicht geeft | Het programma werkt | 3 | Zoek samen de fout (zie hieronder) |

Wat een fout antwoord betekent:

- Moment 1, B (de rook): de leerling wijst de oorzaak aan, niet het onderdeel.
- Moment 1, C: voelen en doen lopen door elkaar. Vraag: "Maakt de sensor geluid?"
- Moment 1, D: de leerling wijst de microcontroller aan. Die beslist, maar doet niets in de wereld.
- Moment 2, A, B of D: de leerling wijst een actuator aan.
- Moment 3, Ja: de leerling haalt de microcontroller en de actuator door elkaar. De microcontroller beslist; de zoemer voert uit.
- Moment 4, A: de leerling denkt dat de micro:bit zelf een motor heeft.
- Moment 4, C: invoer en uitvoer lopen door elkaar.
- Moment 5, B: de leerling leest van onder naar boven. C: de leerling denkt dat de computer niet kiest; een `if`-`elif`-`else` kiest altijd één tak.
- Moment 6, het programma doet niets of altijd hetzelfde: meestal ontbreekt `()` achter `is_pressed`, een dubbele punt of de inspringing. Lees de foutmelding of het display samen.

**Slide 16, 5 minuten: werkblad opdracht 1.**

1. Jij doet het voor: open de editor. Op de micro:bit: python.microbit.org, verbinden, "Send to micro:bit" (nakijken). In de simulatie: Thonny met `start.py` en `sim_microbit.py` in dezelfde map.
2. Samen met de klas vul je de eerste twee rijen van de tabel in (1a). Vraag bij aarzeling: "Welke voorwaarde bekijkt de computer als eerste?" Eén tweetal doet stap 3 en 4 van de editor hardop voor; de klas leest mee.
3. Alle tweetallen maken opdracht 1 af: eerst de rest voorspellen, dan uitvoeren en vergelijken. De een typt en zegt hardop wat er gebeurt, de ander let op fouten. Na vijf minuten wisselen ze.
4. Moment 6: loop langs en tel hoeveel tweetallen een werkend programma hebben.

## Zelfstandig werken

**Slide 17, 11 minuten.** Begin pas als moment 5 en 6 goed gingen. Anders maak je opdracht 1 eerst samen af en duurt het zelfstandig werken 8 minuten.

Iedereen maakt opdracht 2 en 3; daarna havo opdracht 4 en vwo opdracht 5. Opdracht 2a is op papier, opdracht 2b en 3 in tweetallen. De eerste twee minuten werkt iedereen zonder hulp. Wie klaar is, maakt opdracht 3b. Opdracht 6 is huiswerk, samen met wat niet af is.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Voorspellen en testen: knop A en B | 5 | samen | samen |
| 2 | vastzetting | Onderzoeken en herstellen: zonder `else` | 3 | in de les | in de les |
| 3a | vastzetting | Programma aanpassen en testen (`YES` en `NO`) | 5 | in de les | in de les |
| 3b | synthese | Eigen gezicht met `set_pixel` | extra | wie klaar is | wie klaar is |
| 4 | verdieping | Drie apparaten: sensor, besluit, actuator | 3 | in de les | huiswerk |
| 5 | verdieping | `is_pressed` en `was_pressed` | 3 | overslaan | in de les |
| 6 | synthese | Zelf een slim apparaat bedenken | 15 | huiswerk | huiswerk |

Lukt het een tweetal na 3 minuten nog niet om de micro:bit te laten draaien, laat het dan in de simulatie werken. Ga eerst naar de tweetallen die bij moment 6 aarzelden; zij beginnen met jou aan opdracht 2. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 2) of "Wat is je volgende stap?" (opdracht 3).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Een straatlantaarn gaat aan als het donker wordt. Noem de sensor en de actuator. (doel 1; lichtsensor en lamp)
2. Noem een sensor en een actuator van de micro:bit. (doel 2; bijvoorbeeld knop A en de 25 lampjes)
3. Schrijf de voorwaarde `if ......:` zodat bij knop B een verdrietig gezicht komt. (doel 3; `if button_b.is_pressed():`)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Heeft minder dan 80% vraag 3 goed, herhaal dan aan het begin van M1.2 de knopregel (haakjes en dubbele punt). Is vraag 1 of 2 onder de 80%, vraag dan in M1.2 bij de nachtlamp naar de sensor én de actuator.

**Slide 19.** Vooruitblik: een knop geeft ja of nee, maar een lichtsensor geeft een getal. Dat is M1.2.

## Differentiatie havo/vwo

- **Havo:** opdracht 4 in de les, opdracht 5 overslaan. Het besluit mag in gewone woorden.
- **Vwo:** opdracht 5 in de les: `is_pressed()` (nu ingedrukt?) tegenover `was_pressed()` (sinds de vorige keer?). Het besluit schrijft vwo als Python-voorwaarde.
- **Sneller klaar:** opdracht 3b, een eigen gezicht met `set_pixel`.
- **Meer steun nodig:** opdracht 1 met slide 13 ernaast; open de editor de eerste keer samen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Sensor | sensor | Het onderdeel dat iets in de wereld merkt en er een signaal van maakt | De knop van een lift | De rook (die merkt de sensor) |
| Actuator | actuator | Het onderdeel dat iets doet in de wereld | De zoemer van een rookmelder | De rooksensor |
| Microcontroller | microcontroller | De kleine computer die beslist wat er gebeurt | De chip in een rookmelder | De zoemer |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De sensor (of de motor) beslist wat er gebeurt, niet de microcontroller | Moment 1, B | Noem op slide 8 steeds het onderdeel | "Welk onderdeel merkt het?" | [Mioduser e.a. (1996)](https://doi.org/10.1016/0747-5632(96)00014-3), p. 377 |
| `is_pressed` zonder `()` werkt ook | Het display is altijd blij | De code van opdracht 1 laat `()` zien | Zonder haakjes roep je niets aan; de voorwaarde is altijd waar | [progmiscon.org (Chiodini e.a., 2021)](https://progmiscon.org/misconceptions/Python/ParenthesesOnlyIfArgument/), Python-misconceptie ParenthesesOnlyIfArgument |
| Het display wordt vanzelf leeg als de voorwaarde niet meer klopt | Opdracht 2a fout | Opdracht 2a: eerst zonder `else` voorspellen | Een lampje blijft aan tot het programma iets anders zegt | [Sorva (2012)](https://aaltodoc.aalto.fi/server/api/core/bitstreams/6f1c730e-019e-42ed-9833-aae9b7c541ac/content), bijlage A, nr. 3 (Ragonis en Ben-Ari, 2005) |
| Een `if` wordt vanzelf uitgevoerd zodra de voorwaarde waar wordt, de lus is niet nodig | Programma zonder `while True` | Slide 5, klik 4: de pijl terug | De lus is het kijken | [Sorva (2012)](https://aaltodoc.aalto.fi/server/api/core/bitstreams/6f1c730e-019e-42ed-9833-aae9b7c541ac/content), bijlage A, nr. 25 (Pea, 1986) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Eén micro:bit met USB-kabel per tweetal. Test vooraf een kwartier met een echte micro:bit en de editor van de school.
- [start.py](materiaal/start.py) en [sim_microbit.py](materiaal/sim_microbit.py) op het gedeelde station, zodat elk tweetal ook zonder micro:bit kan werken (zie hieronder).
- Slide 14 is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.

### De opstelling: micro:bit met MicroPython

- Voor deze les is een micro:bit v1 genoeg. De luidspreker, de microfoon en het aanraakgevoelige logo zitten alleen op de v2 (bron: Micro:bit Educational Foundation, Hardware features overview, https://microbit.org/get-started/features/overview/, geraadpleegd 2026-12-07). M1.2 en M1.3 hebben geen v2 nodig.
- Editor: python.microbit.org. Overzetten met WebUSB werkt in Chrome en Edge; in andere browsers download je een `.hex`-bestand en sleep je dat naar het station `MICROBIT` (bron: Micro:bit Educational Foundation, Python Editor user guide, https://microbit.org/get-started/user-guide/python-editor/, geraadpleegd 2026-12-07). Mu en Thonny werken ook (bron: Thonny Wiki, MicroPython (BBC micro:bit), https://github.com/thonny/thonny/wiki/MicroPython, geraadpleegd 2026-12-07).
- Een pin levert standaard 0,5 mA en hoogstens 5 mA. Een motor of een groot lampje sluit je dus nooit direct op een pin aan; daar hoort een driverbordje of transistor tussen (M1.3) (bron: micro:bit developer documentation, Power supply & Edge connector, https://tech.microbit.org/hardware/power-supply/, geraadpleegd 2026-12-07).
- Licht meet de micro:bit met de lampjes zelf (`display.read_light_level()`, 0 tot en met 255). De temperatuur komt van de chip (`temperature()`, in graden Celsius) en is niet erg nauwkeurig, want de chip wordt zelf ook warm (bron: BBC micro:bit MicroPython docs, https://microbit-micropython.readthedocs.io/en/v2-docs/display.html, geraadpleegd 2026-12-07).

### De simulatie: afspraken voor het hele thema (M1.1 tot en met M2.8)

De simulatie heeft dezelfde namen als de echte micro:bit, zodat elke les ook zonder hardware kan.

1. **Python-module `sim_microbit.py`**. Leerlingen zetten `start.py` bovenaan hun programma:

   ```python
   try:
       from microbit import *
   except ImportError:
       from sim_microbit import *
       import sim_microbit as sim
       # Alleen in de simulatie: hier stel je de wereld in.
   ```

   Dezelfde namen als op de micro:bit: `sleep(ms)`, `running_time()`, `button_a` en `button_b` (`is_pressed()`, `was_pressed()`, `get_presses()`), `display` (`show`, `scroll`, `clear`, `set_pixel`, `get_pixel`, `read_light_level`), `Image` (`HEART`, `HAPPY`, `SAD`, `YES`, `NO`), `temperature()`, `accelerometer` (`get_x`, `get_y`, `get_z`), `pin0`, `pin1`, `pin2` (`read_analog`, `read_digital`, `write_analog`, `write_digital`, `set_analog_period`) en `music.pitch`.

   Anders dan op de echte micro:bit:
   - De tijd is nagebootst: `sleep(100)` wacht niet echt, de klok loopt 100 ms door. Elke run is daardoor gelijk.
   - Een programma met `while True` stopt na `sim.stop_na` ms nagebootste tijd (standaard 10 000) met "simulatie klaar".
   - De wereld stel je in via `sim`: `sim.wereld.temperatuur`, `sim.wereld.licht`, `sim.wereld.pin[0]`, `sim.wereld.versnelling` (een getal of een functie van de tijd in ms) en `button_a.script([(van, tot), ...])`.
   - Een proces (zoals een kamer met verwarming in M2) koppel je met `sim.zet_wereld(proces)`; dat object heeft `stap(ms)`, `analoog(pin)` en `digitaal_schrijf(pin, waarde)`.
   - Display en pinnen schrijven alleen een regel als er iets verandert.
   - Zonder `sleep` in de lus blijft de simulatie niet hangen: elke 200 aanroepen van een sensor of het display tellen als 1 ms.
   - `display.show` en `display.scroll` kosten in de simulatie geen tijd; op de micro:bit scrolt een tekst langzaam.
   - Alleen in de simulatie bestaan `sim`, `sim.wereld`, `sim.stop_na`, `sim.stil`, `sim.echte_tijd`, `sim.zet_wereld` en `button_a.script`. Zet ze achter `except ImportError`, anders breekt het programma op de micro:bit.

2. **De simulatie in de dia's** (zoals op slide 14) laat de klas op het scherm zien wat een programma doet: je bedient een knop of schuifregelaar en ziet meteen wat de lampjes, pinnen of zoemer doen.
