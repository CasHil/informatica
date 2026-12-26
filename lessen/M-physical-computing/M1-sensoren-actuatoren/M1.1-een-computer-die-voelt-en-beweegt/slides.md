---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "M1.1 Physical computing: een computer die voelt en beweegt"
info: Informatica havo/vwo, keuzethema M Physical computing, subdomein M1 Sensoren en actuatoren.
layout: cover
---

# Een computer die voelt en beweegt

Wat heeft een schuifdeur met een rookmelder te maken?

<!--
Les M1.1, de eerste les van thema M. Vorige les: geen (de kern is klaar). Volgende les: M1.2 Sensoren, van de wereld naar een getal.
Klaarleggen: micro:bits met USB-kabels (één per tweetal), werkblad M1.1, start.py en sim_microbit.py op het gedeelde station, wisbordjes, exit-tickets.
Zorg dat de editor al open staat op de computers en dat minstens één micro:bit al is aangesloten en getest.
-->

---
clicks: 1
---

# Wat doet dit programma?

```python
while True:
    print("hoi")
```

<Keuze :opties="['Eén keer hoi printen', 'Blijft hoi printen', 'Geeft een foutmelding', 'Print hoi tot je klikt']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.7: de lus die blijft doorlopen. Dit is een traceervraag.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. `True` is altijd waar, dus de lus stopt nooit; je stopt hem zelf (D1.7).
Wie A of C kiest, kan een lus nog niet nalopen: bij het voordoen neem ik dan extra tijd voor while True.
Wie D kiest, denkt dat de computer zelf op een klik wacht. Dat is precies wat we straks nodig hebben: een lus die blijft kijken.
Vervolgvraag mondeling: "Welk woord gebruik je om te kiezen tussen twee dingen?" (if/else, D1.5). Dat gebruiken we vandaag ook.
Tweede vraag mondeling, uit D1.6, met de code op het bord: x = 7, if x > 10: print("a"), elif x > 5: print("b"), else: print("c"). "Wat print dit?" (b). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie "b en c" zegt, ziet elif nog niet als één keten; dat heb ik bij controle 5 nodig.
-->

---

# Na vier lessen bouw je iets dat voelt en doet

- Les 1: onderdelen en je eerste programma
- Les 2: van wereld naar getal
- Les 3: van getal naar wereld
- Les 4: hoe betrouwbaar is een meting?

<!--
VOORKENNIS, overzicht (0:03 tot 0:04). Dit is de eerste les van het thema, dus ik laat zien wat de vier lessen opleveren en hoe ze samenhangen: eerst de onderdelen, dan de wereld naar een getal, dan een getal naar de wereld, en tot slot hoe ver je een meting mag geloven.
Ik lees de vier punten voor, zonder de woorden sensor en actuator: die ontdekt de klas zo meteen zelf.
Aan het eind kun je een systeem beschrijven en programmeren dat iets merkt en iets doet. Daarna gaan we door naar de schuifdeur.
-->

---
layout: statement
---

# Een schuifdeur gaat open als jij eraan komt

Schrijf in tweetallen op: wat merkt de deur, en wat doet hij? Doe dat ook bij een rookmelder en een thermostaat.

<!--
ONTDEKKEN (0:04 tot 0:07). Ik zeg nog niets over sensoren.
De klas werkt twee minuten in tweetallen, op papier. Ze kiezen de schuifdeur en nog twee apparaten (een rookmelder, een thermostaat).
Per apparaat schrijven ze twee dingen op: wat merkt het? En wat doet het?
Ik loop rond en verzamel op het bord twee kolommen, "merkt" en "doet", met wat de klas noemt. Nog geen woorden als sensor of actuator.
-->

---
clicks: 4
---

# Wat merkt de deur, en wat doet hij?

<Keten :blokken="['Iemand loopt naar de deur', 'Hij merkt beweging', 'Beweging? Dan open!', 'De motor trekt de deur open']" :zonder-namen="true" />

<!--
ONTDEKKEN (0:07 tot 0:10). De klas voorspelt eerst wat in het tweede blok moet staan. Dan klik ik, één blok per klik.
De klas let op wat er per klik verschijnt en waar de pijl terug naartoe gaat. Na klik 4 verklaart een leerling waarom de deur steeds opnieuw kijkt.
Ik wijs op de twee kolommen op het bord: ze zitten er allebei in. Tussen "merkt" en "doet" zit steeds een besluit.
Klik 4: de pijl terug. De deur kijkt niet één keer, maar blijft kijken. Ik koppel dit aan de lus van de eerste slide: while True.
Ik vraag: "Waar zit het besluit?" Antwoord: in een computer, een klein programma.
-->

---
layout: statement
build: words
---

# Merken, beslissen, <Marker>doen</Marker>, en weer van voren af aan

<!--
ONTDEKKEN (0:10). De ontdekking in één zin, net door de klas gevonden. Nu krijgt elk deel een naam.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Bij een apparaat sensor en actuator aanwijzen
- Sensor en actuator op de micro:bit noemen
- Een programma schrijven dat een knop leest

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Ik noem ze na de ontdekking, zodat die niet verklapt wordt.
Waarom dit ertoe doet: bijna elk apparaat om je heen heeft dit: een auto, een wasmachine, een slimme lamp. Dit thema leert je zulke systemen bouwen en besturen.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria; ik kom er bij het exit-ticket op terug.
Doel 1 wordt gecontroleerd bij controle 1, 2 en 3, doel 2 bij controle 4, doel 3 bij controle 5 en 6 en in het exit-ticket.
-->

---
clicks: 5
---

# Drie delen, drie namen

<Keten :blokken="['De kamer wordt kouder', 'Temperatuur is 17 graden', 'Onder 19? Dan aan!', 'De verwarming gaat aan']" terug="en meten we weer opnieuw" />

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: drie namen. Eerst laat ik de klas de thermostaat uitleggen (klik 1 tot 4).
Klik 5: de namen. Sensor: merkt iets in de wereld en maakt er een signaal van. Microcontroller: een kleine computer die beslist. Actuator: doet iets in de wereld.
Wat er nog niet bij komt: hoe een sensor dat doet (M1.2) en hoe een actuator dat doet (M1.3).
Ik zeg: "Een sensor voelt, een actuator beweegt (of licht op, of piept). Daartussen zit een computer."
-->

---
clicks: 1
---

# Een rookmelder piept. Wat is de actuator?

<Keuze :opties="['De piepende zoemer', 'De rook', 'De rooksensor', 'Het programma in de chip']" :goed="0" />

<!--
CONTROLE 1 (0:14 tot 0:15). De klas houdt de wisbordjes tegelijk omhoog. Doel 1.
Goed: A. De actuator doet iets in de wereld: de zoemer maakt geluid.
Wie B kiest, wijst de oorzaak aan, niet het onderdeel: de rook is wat de sensor voelt.
Wie C kiest, verwart voelen met doen (de rooksensor voelt). Wie D kiest, wijst de microcontroller aan: die beslist, maar beweegt niets.
Heeft minder dan 80% het goed, dan laat ik slide 8 nog een keer zien, klik per klik.
-->

---
clicks: 1
---

# Welke is een sensor?

<Keuze :opties="['Het lampje van een fiets', 'De motor van een deur', 'De knop van een lift', 'De luidspreker van een telefoon']" :goed="2" />

<!--
CONTROLE 2 (0:15 tot 0:17). Doel 1.
Goed: C. Een knop voelt dat jij drukt. De rest doet iets: licht, beweging, geluid.
Wie A, B of D kiest, wijst een actuator aan. Ik vraag: "Wat doet het in de wereld?" Dan zien ze dat het iets doet en niets voelt.
Een knop vinden leerlingen vaak vreemd als sensor: "Hij is toch gewoon een knop?" Hij maakt van jouw druk een signaal, dus hij is een sensor.
CONTROLE 3 (mondeling op wisbordjes, doel 1): "Is de zoemer van een rookmelder de microcontroller, ja of nee?" Goed: nee. Wie ja schrijft, haalt microcontroller en actuator door elkaar: de zoemer doet iets (actuator), de chip ertussenin beslist (microcontroller).
-->

---
clicks: 3
---

# De micro:bit heeft alles aan boord

<MicrobitBord />

<!--
UITLEG stap 2 (0:17 tot 0:20). Eén nieuw idee: dit kleine bord is de microcontroller, met sensoren en actuatoren erop.
Eerst voorspelt de klas welke sensoren erop zitten. De klas let op wat er per klik verschijnt en bij welke groep het hoort. Een leerling verklaart waarom de knop een sensor is. Klik 1: sensoren (knoppen, temperatuur, licht, bewegen en kompas). Klik 2: actuatoren (25 lampjes, luidspreker). Klik 3: de pinnen.
Licht meet de micro:bit met de lampjes zelf. Bron: BBC micro:bit MicroPython docs, Display (display.read_light_level).
De v1 heeft geen luidspreker, geen microfoon en geen aanraakgevoelig logo. Die zitten alleen op de v2.
De pinnen zijn bedoeld voor wat je zelf aansluit. Daar komt M1.3 op terug.
Wat er nog niet bij komt: hoe je ze programmeert, behalve de knop en de lampjes.
-->

---
clicks: 1
---

# Je wilt een ventilator laten draaien. Wat heb je nodig?

<Keuze :opties="['Alleen de micro:bit', 'Ventilator op de pinnen, via een driverbordje (een tussenbordje dat de motor stroom geeft)', 'Een knop erbij', 'Niets, hij draait vanzelf']" :goed="1" />

<!--
CONTROLE 4 (0:20 tot 0:22). Doel 2.
Goed: B. De ventilator is een actuator die je zelf aansluit op de pinnen. Een pin kan een motor niet direct voeden: daar hoort een driverbordje tussen. Bron: micro:bit developer documentation, Edge connector and pinout.
Wie A kiest, denkt dat de micro:bit zelf een motor heeft. Alleen de lampjes en de luidspreker zitten erop.
Een driverbordje is een klein bordje tussen de pin en de motor. Het geeft de motor genoeg stroom; dat leg ik er even bij uit.
Wie C kiest, verwart invoer met uitvoer: een knop voelt, een ventilator beweegt.
Wie D kiest, vergeet dat een computer alleen doet wat het programma zegt.
Heeft minder dan 80% het goed, dan laat ik slide 11 nog eens zien, bij klik 3.
-->

---
class: code-compact
clicks: 6
---

# Zo leest de micro:bit een knop

```python {all|1|3|4|5|6-7|8}
from microbit import *

while True:
    if button_a.is_pressed():
        display.show(Image.HAPPY)
    else:
        display.clear()
    sleep(100)
```

<!--
VOORDOEN, hardop denken (0:22 tot 0:28). Eén klik per denkstap.
Klik 0 (alles): "Dit is het hele programma. Ik zoek de sensor, het besluit en de actuator."
Klik 1: "Eerst zeg ik dat ik de micro:bit-dingen wil gebruiken: knoppen, lampjes en sleep."
Klik 2: "while True: de micro:bit moet blijven kijken, dus een lus die nooit stopt. Hetzelfde als bij de deur: het pijltje terug."
Klik 3: "button_a.is_pressed(): dat is de sensor. Het antwoord is ja of nee. Dit is het merken. Met if maak ik er een besluit van."
Klik 4: "Is hij ingedrukt, dan toon ik een blij gezicht. Dat is de actuator."
Klik 5: "Anders maak ik het display leeg. Dat is ook de actuator, met een andere uitvoer."
Klik 6, bij sleep(100): "Even een tiende seconde rust. Zonder dit rekent de micro:bit zo snel als hij kan, en dat is niet nodig."
Ik zeg: sensor, besluit, actuator, in dezelfde volgorde als bij de deur.
-->

---

# Probeer het: druk op A

<script setup>
const HAPPY = [0,0,0,0,0, 0,9,0,9,0, 0,0,0,0,0, 9,0,0,0,9, 0,9,9,9,0]
const programma = (inv) => ({ leds: inv.a ? HAPPY : Array(25).fill(0) })
</script>

<MicrobitSim :programma="programma" :invoer="['a']" />

<!--
VOORDOEN (vervolg). Bedien deze slide in het venster dat de klas ziet. Dit is de simulatie: dezelfde programma-uitleg, zonder micro:bit.
Eerst voorspelt de klas: "Wat zie ik als ik A indruk?" De klas let op het display bij A in en bij A uit. Dan zet ik A aan en weer uit. Een leerling verklaart waarom het display leeg wordt bij loslaten (de else). Het display van de echte micro:bit onthoudt het laatste plaatje: het wordt pas leeg als het programma dat zegt, hier met de `else` (zie werkblad, opdracht 2a).
Ik zeg: "Ik doe nu niets met een knop. Ik zet de invoer, het programma beslist, de uitvoer volgt."
-->

---
clicks: 1
---

# A en B zijn tegelijk ingedrukt. Wat zie je?

```python
if button_a.is_pressed():
    display.show(Image.HAPPY)
elif button_b.is_pressed():
    display.show(Image.SAD)
else:
    display.clear()
```

<Keuze :opties="['Een blij gezicht', 'Een verdrietig gezicht', 'Beide na elkaar', 'Niets']" :goed="0" />

<!--
CONTROLE 5 (0:28 tot 0:30). Doel 3. De klas houdt de wisbordjes tegelijk omhoog.
Goed: A. De computer loopt van boven naar beneden, de eerste voorwaarde die waar is wordt uitgevoerd, en de rest van de if-elif-else wordt overgeslagen (D1.6).
Wie B kiest, leest van onder naar boven of denkt dat B belangrijker is.
Wie C kiest, denkt dat de computer niet kiest. Een if-elif-else kiest altijd één tak.
Wie D kiest, ziet niet dat A al waar is.
Heeft minder dan 80% het goed, dan geef ik nog één voorbeeld op het bord, met B ingedrukt en A los.
-->

---
class: cols-2-slide
---

# Wij doen het samen, dan jij

<div class="cols-2">
<div>

**Zo start je**

1. Open de editor
2. Plak de regels uit `start.py` (van je docent)
3. Zet het programma eronder
4. Start op de micro:bit of computer

</div>
<div>

**Jij doet**

Werkblad, opdracht 1: voorspel eerst wat het display toont, start het programma en vergelijk.

Laat het zien aan je buur. Vast? Lees een hint onderaan.

</div>
</div>

<!--
BEGELEIDE INOEFENING (0:30 tot 0:35). Ik doe: ik doe op het bord de eerste twee stappen met de editor voor (micro:bit: open python.microbit.org en klik op "Send to micro:bit"; simulatie: Thonny of een andere editor met start.py en sim_microbit.py in dezelfde map).
Wij doen: samen vullen we de eerste twee rijen van opdracht 1a in; bij aarzeling vraag ik: "Welke voorwaarde bekijkt de computer als eerste?" Daarna doet één tweetal stap 3 en 4 hardop voor. Jij doet: alle tweetallen maken opdracht 1 af (eerst voorspellen, dan starten en vergelijken).
CONTROLE 6 (einde): "Laat je buur zien dat A een blij gezicht geeft." Ik loop langs de tweetallen en tel bij hoeveel het werkt. Ik ga pas naar zelfstandig werken als ongeveer 80% het doet. Anders zoek ik eerst met de rest samen de fout (meestal: inspringing of een ontbrekende dubbele punt).
-->

---

# Werk nu zelf verder

- Maak eerst opdracht 2 en 3a
- Daarna maakt havo 4 en vwo 5
- Werk eerst twee minuten zonder hulp
- Vast? Lees een hint onderaan

Klaar? Maak 3b en 7. Thuis havo: 6. Thuis vwo: 4 en 6.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 6 goed ging.
Tijdsindeling: opdracht 2 (onderzoeken en herstellen zonder else) 3 minuten; opdracht 3 (programma aanpassen, hardware of simulatie) 5 minuten; opdracht 4 (havo, tabel invullen) 3 minuten of opdracht 5 (vwo) 3 minuten. Opdracht 6 is huiswerk.
Ik zeg de zes punten: wat (opdracht 2 en 3a, daarna havo 4 of vwo 5), hoe (opdracht 2a alleen op papier, opdracht 2b en 3 in je tweetal; de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint onderaan het blad, dan je buur, dan ik), het werk (ik kijk mee; thuis havo opdracht 6, vwo 4 en 6, en wat niet af is) en klaar (opdracht 3b, een eigen gezicht, daarna opdracht 7).
Wie bij controle 5 of 6 onder de 80% zat, werkt eerst met mij aan opdracht 2.
Ik loop eerst langs de tweetallen die bij controle 6 aarzelden en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
-->

---

# Wat neem je mee uit deze les?

1. Een straatlantaarn gaat aan als het donker wordt. Noem de sensor en de actuator.
2. Noem een sensor en een actuator van de micro:bit.
3. Schrijf: `if ......:` zodat bij knop B een verdrietig gezicht komt.

<!--
EXIT-TICKET (0:46 tot 0:50). De klas schrijft de antwoorden op een briefje met naam erop en levert het in bij de deur.
Antwoorden: 1 sensor: lichtsensor, actuator: lamp (doel 1). 2 bijvoorbeeld knop A en de 25 lampjes (doel 2). 3 `if button_b.is_pressed():` (doel 3).
Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 3, dan begin ik M1.2 met één extra herhaling van de knopregel. Is het minder dan 80% bij vraag 1 of 2, dan vraag ik aan het begin van M1.2 bij de nachtlamp naar de sensor én de actuator.
-->

---
layout: end
---

# Hoe wordt een lichtstand een getal?

Volgende les: sensoren

<!--
AFSLUITING (0:49). Vooruitblik op M1.2: een knop geeft ja of nee, maar een lichtsensor geeft een getal. Wat doe je daarmee?
-->
