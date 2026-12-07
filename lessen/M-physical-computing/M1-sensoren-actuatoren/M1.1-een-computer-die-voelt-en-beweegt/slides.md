---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "M1.1 Een computer die voelt en beweegt"
info: Informatica havo/vwo, keuzethema M Physical computing, subdomein M1 Sensoren en actuatoren.
layout: cover
transition: fade
---

# Een computer die voelt en beweegt

Physical computing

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
VOORKENNIS (0:00 tot 0:04). Ophalen uit D1.7: de lus die blijft doorlopen.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna klikken.
Goed: B. `True` is altijd waar, dus de lus stopt nooit; je stopt hem zelf (D1.7).
Wie D kiest, denkt dat de computer zelf op een klik wacht. Dat is precies wat we straks nodig hebben: een lus die blijft kijken.
Vervolgvraag mondeling: "Welk woord gebruik je om te kiezen tussen twee dingen?" (if/else, D1.5). Dat gebruiken we vandaag ook.
-->

---
layout: statement
---

# Een schuifdeur gaat open als jij eraan komt

Hoe weet de deur dat jij er bent?

<!--
ONTDEKKEN (0:04 tot 0:07). Zeg nog niets over sensoren.
Opdracht in tweetallen, 2 minuten, op papier: kies de schuifdeur en nog twee apparaten (een rookmelder, een thermostaat).
Schrijf per apparaat twee dingen op: wat merkt het? En wat doet het?
Loop rond. Verzamel op het bord twee kolommen, "merkt" en "doet", met wat de klas noemt. Nog geen woorden als sensor of actuator.
-->

---
clicks: 4
---

# Wat merkt de deur, en wat doet hij?

<Keten :blokken="['Iemand loopt naar de deur', 'Hij merkt beweging', 'Beweging? Dan open!', 'De motor trekt de deur open']" :zonder-namen="true" />

<!--
ONTDEKKEN (0:07 tot 0:10). Eerst voorspellen: de klas zegt wat in het tweede blok moet. Dan klikken, één blok per klik.
Wijs op de twee kolommen op het bord: ze zitten er allebei in. Tussen "merkt" en "doet" zit steeds een besluit.
Klik 4: de pijl terug. De deur kijkt niet één keer, maar blijft kijken. Koppel aan de lus van de eerste slide: while True.
Vraag: "Waar zit het besluit?" In een computer, een klein programma.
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

- Bij een apparaat aanwijzen wat voelt en wat beweegt
- Dat aanwijzen op de micro:bit
- Een programma schrijven dat een knop leest

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Ik noem ze na de ontdekking, zodat die niet verklapt wordt.
Waarom dit ertoe doet: bijna elk apparaat om je heen heeft dit: een auto, een wasmachine, een slimme lamp. Dit thema leert je zulke systemen bouwen en besturen.
Doel 1 wordt gecontroleerd bij controle 1 en 2, doel 2 bij controle 3, doel 3 bij controle 4 en 5 en in het exit-ticket.
-->

---
clicks: 5
---

# Drie delen, drie namen

<Keten :blokken="['De kamer wordt kouder', 'Temperatuur is 17 graden', 'Onder 19? Dan aan!', 'De verwarming gaat aan']" terug="en meten we weer opnieuw" />

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: drie namen. Eerst de thermostaat laten uitleggen door de klas (klik 1 tot 4).
Klik 5: de namen. Sensor: merkt iets in de wereld en maakt er een signaal van. Microcontroller: een kleine computer die beslist. Actuator: doet iets in de wereld.
Wat er bewust niet bij komt: hoe een sensor dat doet (M1.2) en hoe een actuator dat doet (M1.3).
Zeg: "Een sensor voelt, een actuator beweegt (of licht op, of piept). Daar tussen zit een computer."
-->

---
clicks: 1
---

# Een rookmelder piept. Wat is de actuator?

<Keuze :opties="['De piepende zoemer', 'De rook', 'De rooksensor', 'Het programma in de chip']" :goed="0" />

<!--
CONTROLE 1 (0:14 tot 0:15). Wisbordjes, tegelijk omhoog. Doel 1.
Goed: A. De actuator doet iets in de wereld: de zoemer maakt geluid.
Wie B kiest, wijst de oorzaak aan, niet het onderdeel: de rook is wat de sensor voelt.
Wie C kiest, verwart voelen met doen (de rooksensor voelt). Wie D kiest, wijst de microcontroller aan: die beslist, maar beweegt niets.
Minder dan 80% goed: slide 7 nog een keer, klik per klik.
-->

---
clicks: 1
---

# Welke is een sensor?

<Keuze :opties="['Het lampje van een fiets', 'De motor van een deur', 'De knop van een lift', 'De luidspreker van een telefoon']" :goed="2" />

<!--
CONTROLE 2 (0:15 tot 0:17). Doel 1.
Goed: C. Een knop voelt dat jij drukt. De rest doet iets: licht, beweging, geluid.
Wie A, B of D kiest, wijst een actuator aan. Vraag: "Wat doet het in de wereld?" Dan zie je dat het iets doet, niet voelt.
Een knop vinden leerlingen vaak vreemd als sensor: "Hij is toch gewoon een knop?" Hij maakt van jouw druk een signaal, dus hij is een sensor.
-->

---
clicks: 3
---

# De micro:bit heeft alles aan boord

<MicrobitBord />

<!--
UITLEG stap 2 (0:17 tot 0:20). Eén nieuw idee: dit kleine bord is de microcontroller, met sensoren en actuatoren erop.
Eerst de klas laten voorspellen: welke sensoren zitten erop? Klik 1: sensoren (knoppen, temperatuur, licht, bewegen en kompas). Klik 2: actuatoren (25 lampjes, luidspreker). Klik 3: de pinnen.
Licht meet de micro:bit met de lampjes zelf. nakijken: zie lesplan, Materiaal.
Bij v1 geen luidspreker, geen microfoon en geen aanraakgevoelig logo: dat staat bij v2.
De pinnen zijn bedoeld voor wat je zelf aansluit. Daar komt M1.3 op terug.
Wat er bewust niet bij komt: hoe je ze programmeert, behalve de knop en de lampjes.
-->

---
clicks: 1
---

# Je wilt een ventilator laten draaien. Wat heb je nodig?

<Keuze :opties="['Alleen de micro:bit', 'Ventilator op de pinnen, via een driverbordje', 'Een knop erbij', 'Niets, hij draait vanzelf']" :goed="1" />

<!--
CONTROLE 3 (0:20 tot 0:22). Doel 2.
Goed: B. De ventilator is een actuator die je zelf aansluit op de pinnen. Een pin kan een motor niet direct voeden: daar hoort een driverbordje tussen (nakijken: zie lesplan, Materiaal).
Wie A kiest, denkt dat de micro:bit zelf een motor heeft. Alleen de lampjes en de luidspreker zitten erop.
Wie C kiest, verwart invoer met uitvoer: een knop voelt, een ventilator beweegt.
Wie D kiest, mist dat een computer alleen doet wat het programma zegt.
Minder dan 80% goed: slide 10 nog eens, klik 3.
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
Klik 3: "button_a.is_pressed(): dat is de sensor. Het antwoord is ja of nee. Dit is de merkregel, en met if maak ik er een besluit van."
Klik 4: "Is hij ingedrukt, dan toon ik een blij gezicht. Dat is de actuator."
Klik 5: "Anders maak ik het display leeg. Dat is ook de actuator, met een andere uitvoer."
Klik 6, bij sleep(100): "Even een tiende seconde rust. Zonder dit rekent de micro:bit zo snel als hij kan, en dat is niet nodig."
Zeg: sensor, besluit, actuator, in dezelfde volgorde als bij de deur.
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
Eerst voorspellen: "Wat zie ik als ik A indruk?" Dan A aan, A uit. De simulatie onthoudt niets; de echte micro:bit ook niet, tenzij het programma het zegt (zie werkblad, opdracht 2b).
Zeg: "Ik doe nu niets met een knop. Ik zet de invoer, het programma beslist, de uitvoer volgt."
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
CONTROLE 4 (0:28 tot 0:30). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: A. De computer loopt van boven naar beneden, de eerste voorwaarde die waar is wint, en de rest van de if-elif-else wordt overgeslagen (D1.6).
Wie B kiest, leest van onder naar boven of denkt dat B belangrijker is.
Wie C kiest, denkt dat de computer niet kiest. Een if-elif-else kiest altijd één tak.
Wie D kiest, mist dat A al waar is.
Minder dan 80% goed: nog één voorbeeld op het bord, met B ingedrukt en A los.
-->

---
class: cols-2-slide
---

# Wij doen het samen, dan jij

<div class="cols-2">
<div>

**Zo start je**

1. Open de editor
2. Plak de regels uit `start.py`
3. Zet het programma erachter
4. Start op de micro:bit of op de computer

</div>
<div>

**Jij doet**

Werkblad opdracht 1: knop A blij gezicht, knop B verdrietig gezicht, anders leeg.

Laat het zien aan je buur.

</div>
</div>

<!--
BEGELEIDE INOEFENING (0:30 tot 0:35). Ik doe: voor op het bord de eerste twee stappen met de editor (micro:bit: open python.microbit.org, verbind, "Send to micro:bit"; simulatie: Thonny of een andere editor met start.py en sim_microbit.py in dezelfde map).
Wij doen: ik laat één tweetal hardop stap 3 en 4 voordoen. Jij doet: alle tweetallen maken opdracht 1.
CONTROLE 5 (einde): "Laat je buur zien dat A een blij gezicht geeft." Ik loop langs de tweetallen en tel hoeveel het werkt. Alleen naar zelfstandig werken als ongeveer 80% het doet; anders eerst met de rest samen de fout zoeken (meestal: inspringing of een ontbrekende dubbele punt).
-->

---

# Nu jij: werkblad verder

- Opdracht 2: voorspel wat er op het display staat
- Opdracht 3: zet je eigen programma op de micro:bit
- Havo: opdracht 4. Vwo: opdracht 5

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Alleen starten als controle 5 goed ging.
Budget: opdracht 2 (voorspellen, op papier) 3 minuten; opdracht 3 (eigen programma, hardware of simulatie) 5 minuten; opdracht 4 (havo, keten tekenen) 3 minuten of opdracht 5 (vwo) 3 minuten. Opdracht 6 is huiswerk.
Ik loop eerst langs de tweetallen die bij controle 5 aarzelden.
Voor wie klaar is: opdracht 3b (eigen gezicht).
-->

---

# Laat zien wat je meeneemt

1. Een straatlantaarn gaat aan als het donker wordt. Noem de sensor en de actuator.
2. Noem een sensor en een actuator van de micro:bit.
3. Schrijf: `if ......:` zodat bij knop B een verdrietig gezicht komt.

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 sensor: lichtsensor, actuator: lamp (doel 1). 2 bijvoorbeeld knop A en de 25 lampjes (doel 2). 3 `if button_b.is_pressed():` (doel 3).
Ik sorteer de briefjes na de les op vraag 3: dat bepaalt of ik M1.2 begin met één extra herhaling van de knopregel.
-->

---
layout: end
---

# Hoe wordt een lichtstand een getal?

Volgende les: sensoren

<!--
AFSLUITING (0:49). Vooruitblik op M1.2: een knop geeft ja of nee, maar een lichtsensor geeft een getal. Wat doe je daarmee?
-->
