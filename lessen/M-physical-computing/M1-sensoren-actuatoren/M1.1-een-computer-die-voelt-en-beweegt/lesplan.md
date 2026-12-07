# Lesplan M1.1: Een computer die voelt en beweegt

| | |
| --- | --- |
| **Code** | M1.1 |
| **Domein** | M Physical computing, subdomein M1 Sensoren en actuatoren |
| **Eindtermen** | M1 (sensoren en actuatoren herkennen en functioneel beschrijven) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen: dit is de eerste les van keuzethema M (de kern is klaar) |
| **Volgende les** | M1.2 Sensoren: van de wereld naar een getal |
| **Voorkennis** | de lus `while True` (D1.7); `if`, `elif` en `else` (D1.5, D1.6); een functie aanroepen met een punt, zoals `lijst.append(...)` (D1.13); `import` van een bibliotheek (D1.21), zodat `from microbit import *` bekend is als "een bibliotheek openen"; een programma met de hand volgen (spoortabel, D1.7) |

**Aanname over de lessen om deze heen.** M1.2 gaat over hoe een sensor een getal wordt (bereik, drempel, analoog en digitaal). M1.3 gaat over hoe een getal een actuator aanstuurt. M1.4 gaat over ruis en ijken, M2.1 tot en met M2.6 over modelleren, regelen en het eindproject. Daarom stel ik hier alleen de begrippen en de opstelling vast en ga ik niet in op getallen uit een sensor of op regelen. Wat M1.2 en M1.3 van deze les overnemen: de keten, de drie namen, `start.py` en de simulatie (zie Materiaal).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een apparaat uit het dagelijks leven aanwijzen wat sensor is, wat actuator, en welk besluit ertussen zit;
2. op een micro:bit aanwijzen welke onderdelen sensor zijn en welke actuator;
3. een Python-programma van vier tot acht regels lezen en schrijven dat een knop leest en daarmee de lampjes (het display) bestuurt, en dat uitvoeren op een micro:bit of in de simulatie.

Waarom dit ertoe doet: bijna elk apparaat om je heen heeft een computer die iets merkt en iets doet, van een auto tot een slimme lamp. Dit thema leert je zulke systemen bouwen en besturen. Daarvoor heb je eerst de woorden en een werkende opstelling nodig.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen vinden zelf dat elk apparaat iets merkt en iets doet, daarna krijgt elk deel een naam.

## Lesverloop in één oogopslag

Tijden: 4 + 7 + 1 + 5 + 5 + 6 + 7 + 11 + 4 = 50 minuten.

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `while True`, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:04 | Ontdekken | 3, 4, 5 | Schuifdeurvraag, twee kolommen op het bord, daarna de keten klik voor klik | Schrijft per apparaat op wat het merkt en wat het doet |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en controle 1 en 2 | 7, 8, 9 | Drie namen bij de thermostaat, twee wisbordvragen | Schrijft, steekt op |
| 0:17 | Uitleg stap 2 en controle 3 | 10, 11 | De micro:bit als microcontroller met sensoren en actuatoren | Voorspelt, schrijft, steekt op |
| 0:22 | Voordoen | 12, 13 | Leest hardop het knopprogramma, bedient de simulatie | Voorspelt wat de simulatie doet |
| 0:28 | Controle 4 en begeleide inoefening | 14, 15 | Wisbordvraag, daarna ik doe, wij doen, jij doet met opdracht 1 | Opent de editor, schrijft het programma, laat het aan de buur zien (controle 5) |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij de tweetallen die aarzelden | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Loopt de les uit: sla de simulatieslide (13) over en ga direct naar controle 4; opdracht 4 en 5 worden dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit D1.7: wat doet `while True: print("hoi")`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (blijft hoi printen).
- Wie A kiest, ziet niet dat `True` altijd waar is.
- Wie C kiest, denkt dat een lus zonder einde een fout is. Het is een bewuste lus; je stopt hem zelf.
- Wie D kiest, denkt dat de computer zelf op een klik wacht. Dat is precies wat vandaag nodig is: een lus die blijft kijken, zonder dat iemand hem iets vraagt.
- Vervolgvraag mondeling: "Welk woord gebruik je om te kiezen tussen twee dingen?" (`if`, `else`, D1.5).

Daarna de schuifdeur (slide 3): dat haalt voorkennis van buiten school op. Iedereen is weleens door zo'n deur gelopen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Elk apparaat merkt iets, beslist, doet iets en kijkt weer opnieuw (zelf ontdekt) | Nog geen namen |
| 1 | 7 | Drie namen: sensor, microcontroller, actuator | Hoe een sensor of actuator werkt (M1.2 en M1.3) |
| 2 | 10 | De micro:bit is een microcontroller met sensoren en actuatoren aan boord | Hoe je ze allemaal programmeert; alleen knop en lampjes komen aan bod |
| 3 | 12, 13 | Een knop lezen en de lampjes besturen in een lus | Getallen uit een sensor, `sleep` hoeft alleen als "even rust" |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3: "Een schuifdeur gaat open als jij eraan komt. Hoe weet hij dat?" Tweetallen, 2 minuten, op papier. Per apparaat (de schuifdeur, een rookmelder, een thermostaat) twee zinnen: wat merkt het? Wat doet het?
2. Ik zet twee kolommen op het bord, "merkt" en "doet", en vul die met wat de klas noemt. Ik gebruik de woorden sensor en actuator nog niet.
3. Slide 4: vier blokken, één per klik. Eerst laat ik de klas voorspellen wat in het tweede blok moet staan ("hij merkt beweging"). Bij klik 4 verschijnt de pijl terug: de deur kijkt steeds opnieuw. Ik koppel dat aan de lus van de eerste slide.
4. Slide 5: één zin, "merken, beslissen, doen, en weer van voren af aan". Dat is de ontdekking in leerlingentaal.

Ik zeg tot slide 5 niets over sensoren. Vragen die helpen: "Wat moet de deur weten voordat hij open mag?", "Wat gebeurt er als de deur maar één keer kijkt?"

## Voordoen (hardop denken)

**Slide 12, 5 minuten, en slide 13, 1 minuut.** Het knopprogramma. Eén klik per denkstap. Ik zeg elke keer dezelfde drie woorden: sensor, besluit, actuator.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Dit is het hele programma. Ik zoek de sensor, het besluit en de actuator." |
| 1 | "Eerst zeg ik dat ik de micro:bit-dingen wil gebruiken: knoppen, lampjes en `sleep`." |
| 2 | "`while True`: de micro:bit moet blijven kijken, dus een lus die nooit stopt. Net als bij de deur: het pijltje terug." |
| 3 | "`button_a.is_pressed()`: dat is de sensor. Het antwoord is ja of nee. Met `if` maak ik er een besluit van." |
| 4 | "Is hij ingedrukt, dan toon ik een blij gezicht. Dat is de actuator." |
| 5 | "Anders maak ik het display leeg. Dat is ook de actuator, met een andere uitvoer." |
| 6 | "`sleep(100)`: even een tiende seconde rust. Zonder dit rekent de micro:bit zo snel als hij kan, en dat is niet nodig." |

Slide 13: ik bedien de simulatie in het venster dat de klas ziet. Eerst laat ik de klas voorspellen: "Wat zie ik als ik A indruk? En als ik loslaat?" Dan druk ik. Ik zeg: "Ik zet de invoer, het programma beslist, de uitvoer volgt." (De simulatie in het deck doet wat dit programma doet; hij is een Vue-onderdeel, geen Python. Zie Materiaal voor de Python-simulatie die de leerlingen zelf gebruiken.)

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje of laat zien, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Een rookmelder piept. Wat is de actuator? | A (de piepende zoemer) | 1 | Slide 7 nog een keer, klik voor klik |
| 2 | 9 | Welke is een sensor? | C (de knop van een lift) | 1 | Per optie vragen: "Wat doet het in de wereld?" |
| 3 | 11 | Je wilt een ventilator laten draaien. Wat heb je nodig? | B (ventilator op de pinnen, via een driverbordje) | 2 | Slide 10 nog een keer, klik 3 |
| 4 | 14 | A en B tegelijk ingedrukt: wat zie je? | A (een blij gezicht) | 3 | Voorbeeld op het bord: B in, A los, en dan beide |
| 5 | 15 | Laat je buur zien dat knop A een blij gezicht geeft | iedereen heeft een werkend programma | 3 | Eerst samen de fout zoeken (zie hieronder) |

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 1.**

- Ik doe: ik open de editor en laat de eerste twee stappen zien. Micro:bit: python.microbit.org, verbinden, "Send to micro:bit" (nakijken, zie Materiaal). Simulatie: een Python-editor (bijvoorbeeld Thonny) met `start.py` en `sim_microbit.py` in dezelfde map.
- Wij doen: één tweetal doet stap 3 en 4 hardop voor, de klas leest mee.
- Jij doet: alle tweetallen maken opdracht 1 (A blij, B verdrietig, anders leeg). Controle 5: ik loop langs en tel hoeveel tweetallen een werkend programma hebben.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (de rook): de leerling wijst de oorzaak aan. De rook is wat de sensor voelt, geen onderdeel van het apparaat.
- Moment 1, antwoord C (de rooksensor): voelen en doen worden verward. Vraag: "Maakt de sensor geluid?"
- Moment 1, antwoord D: de leerling wijst de microcontroller aan. Die beslist, maar beweegt niets.
- Moment 2, antwoord A, B of D: de leerling wijst een actuator aan. Vraag: "Voelt het iets, of doet het iets?"
- Moment 3, antwoord A: de leerling denkt dat de micro:bit zelf een motor heeft. Alleen de lampjes en (v2) de luidspreker zitten erop.
- Moment 3, antwoord C: invoer en uitvoer worden verward. Een knop voelt, een ventilator beweegt.
- Moment 4, antwoord B: de leerling leest van onder naar boven of denkt dat B voorrang heeft. Laat de computer als een lezer van boven naar beneden zien (D1.6).
- Moment 4, antwoord C: de leerling denkt dat de computer niet kiest. Een `if`-`elif`-`else` kiest altijd één tak.
- Moment 5, het programma doet niets of altijd hetzelfde: meestal ontbreekt `()` achter `is_pressed` (dan is de voorwaarde altijd waar), of een dubbele punt, of inspringing. Laat de foutmelding of het display samen lezen.

## Zelfstandig werken

**Slide 16, 11 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders eerst opdracht 1 klassikaal afmaken en het zelfstandig werken inkorten tot 8 minuten.

Budget (opstarten van de editor zit al in de begeleide inoefening; kost een tweetal dat nog niet draait meer dan 3 minuten, dan doet het alleen de simulatie in opdracht 2 en 3):

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | Voorspellen wat het display doet, op papier | 3 | in de les | in de les |
| 3a | Eigen programma met A, B en leeg, vier knopcombinaties testen | 5 | in de les | in de les |
| 3b | Eigen gezicht met `set_pixel` | extra | wie klaar is | wie klaar is |
| 4 | Drie apparaten ontleden in sensor, besluit en actuator | 3 | in de les | huiswerk |
| 5 | `is_pressed` en `was_pressed`: waarom mist een programma een druk? | 3 | overslaan | in de les |
| 6 | Zelf een slim apparaat bedenken en tekenen | 15 | huiswerk | huiswerk |

Huiswerk: havo ongeveer 15 minuten (opdracht 6, plus 4 als die niet af is), vwo ongeveer 20 minuten (opdracht 6 en 4).

Ik loop eerst langs de tweetallen die bij controle 5 aarzelden. Opdracht 2 kan op papier, opdracht 3 en 3b hebben de micro:bit of een computer nodig.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een straatlantaarn gaat aan als het donker wordt. Noem de sensor en de actuator. (doel 1; antwoord: lichtsensor en lamp)
2. Noem een sensor en een actuator van de micro:bit. (doel 2; bijvoorbeeld knop A en de 25 lampjes)
3. Schrijf de voorwaarde: `if ......:` zodat bij knop B een verdrietig gezicht komt. (doel 3; antwoord: `if button_b.is_pressed():`)

Na de les sorteer ik de briefjes op vraag 3. Bij veel fouten begin ik M1.2 met één herhaling van de knopregel (`()` en de dubbele punt).

Slide 18 is de vooruitblik: een knop geeft ja of nee, maar een lichtsensor geeft een getal. Dat is M1.2.

## Differentiatie havo/vwo

- **Havo:** opdracht 4 (drie apparaten ontleden) in de les; opdracht 5 overslaan. Het besluit mag in gewone woorden ("als het donker is, dan aan").
- **Vwo:** opdracht 5 in de les: het verschil tussen `is_pressed` (nu?) en `was_pressed` (sinds de vorige keer?). Het idee dat een programma een sensor maar af en toe bekijkt, hoort bij de sensor zelf en komt hier voor het eerst in beeld. Het besluit schrijft het vwo in Python-voorwaarden.
- **Sneller klaar (beide):** opdracht 3b, een eigen gezicht met `set_pixel`.
- **Meer steun nodig:** opdracht 1 met de regels van slide 12 ernaast; de eerste keer samen met mij de editor openen.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een sensor is een heel apparaat of de oorzaak (de rook) | Antwoord B bij moment 1 | Vraag: "Welk onderdeel merkt het?" |
| Een knop is geen sensor, want hij is gewoon een knop | Aarzeling bij moment 2 | Hij maakt van jouw druk een signaal voor de computer |
| De micro:bit kan zelf een motor aandrijven | Antwoord A bij moment 3 | Slide 10: motoren komen via de pinnen en een driverbordje |
| `button_a.is_pressed` zonder `()` werkt ook | Het display is altijd blij | Het is een functie: zonder haakjes vraag je niets, en de voorwaarde is altijd waar |
| Het display leegt zichzelf als de knop loskomt | Opdracht 2b fout | Een lampje blijft aan tot het programma iets anders zegt; daarom is er een `else` |
| De computer kijkt één keer en weet het dan | Programma zonder `while True` | Slide 4: het pijltje terug; de lus is het kijken |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- M1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Slides 4, 7 en 10 zijn klikgestuurd. Slide 13 is interactief en hangt niet aan het kliknummer: bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- De bestanden in `materiaal/`: [start.py](materiaal/start.py) (de eerste regels van elk programma in thema M) en [sim_microbit.py](materiaal/sim_microbit.py) (de Python-simulatie).

### De opstelling: micro:bit met MicroPython

Eén micro:bit met een USB-kabel per tweetal. Voor deze les is v1 genoeg. Voor de luidspreker, de microfoon en het aanraakgevoelige logo is v2 nodig (nakijken: welk type de school heeft; de lessen M1.2 en M1.3 gebruiken geen v2-onderdelen als vast onderdeel).

- Editor in de browser: python.microbit.org (nakijken: verbinden en overzetten werkt met WebUSB in Chrome of Edge; in andere browsers download je een `.hex`-bestand en sleep je dat naar het station `MICROBIT`).
- Alternatieven: Mu of Thonny (nakijken: of Thonny het type micro:bit van de school direct ondersteunt en wat de school al geïnstalleerd heeft).
- Het programma start met `from microbit import *`. Voor een programma dat in een lus loopt, hoort `while True:`. Zeg bij slide 12 in één zin dat `from ... import *` betekent "neem alle namen uit de micro:bit-bibliotheek mee" (D1.21 kende alleen `import bibliotheek`).
- Een pin kan weinig stroom leveren (nakijken: de maximale stroom per pin en voor het hele bord). Een motor of een groot lampje sluit je nooit direct op een pin aan: daar hoort een driverbordje of transistor tussen (M1.3).
- Licht meet de micro:bit met de lampjes zelf, niet met een aparte sensor (`display.read_light_level()`, waarde 0 tot 255; nakijken). De temperatuur komt van de chip (`temperature()`, graden Celsius; nakijken: nauwkeurigheid, de chip wordt ook warm van het programma zelf).
- Facts die ik niet kon controleren staan hier met "nakijken:". Controleer ze voor je de eerste keer met de klas werkt: een kwartier met een echte micro:bit.

### De simulatie: afspraken voor de hele thema (M1.1 tot en met M2.8)

De simulatie bestaat uit twee delen met dezelfde namen als de echte micro:bit, zodat elke les zonder hardware kan.

1. **Python-module `sim_microbit.py`** (in `materiaal/`). Leerlingen zetten `start.py` bovenaan hun programma:

   ```python
   try:
       from microbit import *
   except ImportError:
       from sim_microbit import *
       import sim_microbit as sim
       # Alleen in de simulatie: hier stel je de wereld in.
   ```

   Namen die dezelfde zijn als bij de echte micro:bit: `sleep(ms)`, `running_time()`, `button_a` en `button_b` (`is_pressed()`, `was_pressed()`, `get_presses()`), `display` (`show`, `scroll`, `clear`, `set_pixel`, `get_pixel`, `read_light_level`), `Image` (`HEART`, `HAPPY`, `SAD`, `YES`, `NO`), `temperature()`, `accelerometer` (`get_x`, `get_y`, `get_z`), `pin0`, `pin1`, `pin2` (`read_analog`, `read_digital`, `write_analog`, `write_digital`, `set_analog_period`) en `music.pitch`.

   Dit is anders dan op de echte micro:bit:
   - De tijd is nagebootst: `sleep(100)` wacht niet echt, de klok loopt 100 ms door. Elke run is daardoor gelijk.
   - Een programma met `while True` stopt na `sim.stop_na` ms nagebootste tijd (standaard 10 000) met de melding "simulatie klaar".
   - De wereld stel je in via de module, als `sim`: `sim.wereld.temperatuur`, `sim.wereld.licht`, `sim.wereld.pin[0]`, `sim.wereld.versnelling` (een getal of een functie van de tijd in ms) en `button_a.script([(van, tot), ...])`.
   - Een proces (zoals een kamer met verwarming in M2) koppel je met `sim.zet_wereld(proces)`; dat object heeft `stap(ms)`, `analoog(pin)` en `digitaal_schrijf(pin, waarde)`.
   - Display en pinnen schrijven een regel naar het scherm, alleen als er iets verandert.
   - Vergeet een leerling `sleep` in de lus, dan blijft de simulatie niet hangen: elke 200 aanroepen van een sensor of het display zonder `sleep` tellen als 1 ms. Op de echte micro:bit werkt het programma ook zonder `sleep`, alleen veel sneller dan nodig.
   - `display.show` en `display.scroll` kosten in de simulatie geen tijd (op de echte micro:bit wel: een tekst scrolt langzaam).
   - Alleen in de simulatie bestaan: `sim`, `sim.wereld`, `sim.stop_na`, `sim.stil`, `sim.echte_tijd`, `sim.zet_wereld` en `button_a.script`. Gebruik ze achter `except ImportError`, anders breekt het programma op de micro:bit.

2. **Vue-onderdeel `MicrobitSim`** (in `components/`), voor de docent op het scherm. De leerlingen hoeven hem niet te kennen. Het programma schrijf je in de slide als een JavaScript-functie die van de invoer (`a`, `b`, `temperatuur`, `licht`, `pin0`) de uitvoer (`leds`, `pin1`, `zoemer`, `tekst`) maakt. Het onderdeel is bedoeld om te laten zien wat een programma doet voordat de leerlingen het zelf op hun eigen scherm zien. Verplaats hem naar `addon/components/` zodra een tweede les hem nodig heeft (M1.2 en M1.3 laden hem uit deze map).

Verder in `components/`: `Keten.vue` (de keten wereld, sensor, programma, actuator, klikgestuurd) en `MicrobitBord.vue` (de micro:bit met sensoren en actuatoren, klikgestuurd).

Python in deze les is uitgevoerd met de simulatie en `start.py` (Python 3.11+). Er worden geen foutmeldingen getoond, dus er is geen verschil met oudere Python-versies.
