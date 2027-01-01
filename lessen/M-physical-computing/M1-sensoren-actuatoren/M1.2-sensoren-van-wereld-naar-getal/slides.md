---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "M1.2 Sensoren: meten met een computer"
info: Informatica havo/vwo, keuzethema M Physical computing, subdomein M1 Sensoren en actuatoren.
layout: cover
---

# Sensoren: meten met een computer

Hoe donker is donker genoeg voor een lamp?

<!--
Les M1.2. Vorige les: M1.1 Physical computing: een computer die voelt en beweegt. Volgende les: M1.3 Actuatoren.
Klaarleggen: micro:bits en USB-kabels (of de simulatie met sim_microbit.py en start.py uit M1.1), werkblad M1.2, wisbordjes, exit-tickets.
-->

---
clicks: 1
---

# A is niet ingedrukt. Wat zie je op het display?

```python
if button_a.is_pressed():
    display.show(Image.HAPPY)
else:
    display.clear()
```

<Keuze :opties="['Een blij gezicht', 'Niets, het display is leeg', 'Een foutmelding', 'Een verdrietig gezicht']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit M1.1: het knopprogramma. Dit is een traceervraag.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. is_pressed() is onwaar, dus de else draait en het display wordt leeg.
Wie A kiest, leest de if als "altijd". Wie C kiest, ziet een fout waar er geen is. Wie D kiest, haalt een gezicht erbij dat er niet staat. Wie dit niet kan nalopen, kan straks de drempel niet lezen: bij het voordoen neem ik extra tijd per regel.
Vraag mondeling, uit M1.1: "Een nachtlamp gaat aan als het donker wordt. Wat is de sensor en wat de actuator?" (de lichtsensor en de lamp). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
Vraag mondeling, uit D1.4: "Wat geeft 7 / 2 in Python?" (3,5). Dat heb ik straks nodig bij het omrekenen. Wie 3 zegt, haalt / en // door elkaar.
Vervolgvraag mondeling: "Een knop geeft ja of nee. Wat geeft een lichtsensor aan de computer door?" Ik laat de klas naar het antwoord zoeken: een getal. Dat is de les van vandaag.
-->

---

# Onder welk getal gaat de lamp aan?

<DrempelDag />

Schrijf één getal op. 0 is donker, 255 is fel.

<!--
ONTDEKKEN (0:04 tot 0:07). Een lichtsensor in een kamer geeft elk uur een getal, 0 is donker en 255 is fel. Hier zie je één dag.
Iedereen schrijft op het wisbordje: onder welk getal moet de nachtlamp aan? Een getal, geen woord. Op mijn teken tegelijk omhoog.
Ik schrijf de getallen op het bord, laag tot hoog, en kijk naar de spreiding. Ik zeg nog niet wie gelijk heeft.
Ik vraag: "Waarom 20? Waarom 100?" Dan zien ze dat de keuze afhangt van het doel: een leeslamp of een nachtlamp.
-->

---

# Dezelfde dag, een andere grens

<DrempelDag :met-drempel="true" />

<!--
ONTDEKKEN (0:07 tot 0:11). Bedien deze slide in het venster dat de klas ziet. De schuif is de grens, de blauwe staafjes zijn de uren waarop de lamp aan zou gaan.
Ik zet de schuif op de getallen van de klas, een voor een, en vraag steeds: "Is dit wat jullie wilden?"
Bij 20: de lamp gaat laat aan en vroeg uit. Bij 100: de lamp gaat ook aan om 13 uur, midden op de dag, want er trok een wolk voorbij (95). Bij 150: de lamp brandt al om 8 uur en nog om 17 uur.
Ik laat de klas zeggen: "Er is niet één goed getal. Het hangt ervan af wat je wilt."
De klas let op welke staafjes blauw worden. Een leerling verklaart waarom de lamp bij 100 om 13 uur aan gaat.
Bij 13 uur vraag ik: "Is dit een fout van de sensor?" Nee, het getal klopt. De grens bepaalt wat er gebeurt. Over meetfouten gaat M1.4.
-->

---
layout: statement
build: words
---

# Een getal beslist niets. Jij kiest de <Marker>drempel</Marker>.

<!--
ONTDEKKEN (0:11). De ontdekking in één zin, net door de klas gevonden. Nu krijgt de grens een naam: de drempel.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Bij een sensor digitaal of analoog bepalen
- Voorspellen of de lamp aan is
- Een sensorwaarde omrekenen naar procenten

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Ik noem ze na de ontdekking.
Waarom dit ertoe doet: een computer begrijpt alleen getallen. Elke sensor, van een thermostaat tot een telefoon, geeft er één. Wat je ermee doet, bepaal jij met een drempel en een omrekening.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria; ik kom er bij het exit-ticket op terug.
Doel 1 wordt gecontroleerd bij controle 3 en 4, doel 2 bij controle 1, 2 en 6, doel 3 bij controle 5 en 6. Alle drie zijn ook in het exit-ticket.
-->

---
class: code-compact
clicks: 5
---

# Een drempel is een getal in een if

```python {all|3|6|7|8-10|11}
from microbit import *

DREMPEL = 100

while True:
    licht = display.read_light_level()
    if licht < DREMPEL:
        display.show(Image.HEART)
    else:
        display.clear()
    sleep(200)
```

<!--
UITLEG stap 1 (0:13 tot 0:17). Eén nieuw idee: de drempel als getal dat je kiest en een naam geeft.
Ik loop de code regel voor regel na en noem de waarden hardop. Haakt iemand af, dan ga ik een klik terug.
Klik 0: "Dit is het knopprogramma van vorige les, maar nu met een getal in plaats van een knop."
Klik 1: "DREMPEL staat bovenaan met hoofdletters (D1.20): een getal dat ik kan veranderen zonder de rest aan te raken."
Klik 2: "licht is wat de sensor nu zegt: een getal van 0 tot 255. read_light_level() meet met de lampjes van het display."
Klik 3: "licht < DREMPEL: is het getal kleiner dan mijn grens? Dat is het besluit."
Klik 4: "Ja: het lampje (hartje) aan. Nee: display leeg."
Klik 5: "sleep(200): vijf keer per seconde kijken is genoeg."
Wat er niet bij komt: ruis, een lamp die flikkert rond de grens (M1.4).
Het display werkt tegelijk als lamp en als lichtsensor, maar kan dan flikkeren. Bron: Lancaster University micro:bit runtime docs, MicroBitDisplay. Flikkert het, dan laat ik de leerlingen `print(licht)` gebruiken in plaats van het hartje.
-->

---
clicks: 1
---

# DREMPEL is 100 en de sensor geeft 100. Brandt de lamp?

<Keuze :opties="['Aan', 'Dat hangt van de lamp af', 'Foutmelding', 'Uit']" :goed="3" />

<!--
CONTROLE 1 (0:17 tot 0:18). Doel 2. De klas houdt de wisbordjes tegelijk omhoog.
Goed: D. 100 < 100 is onwaar, dus het display blijft leeg. Een waarde gelijk aan de drempel hoort bij de else. Dat is een randgeval (D2.3).
Wie A kiest, leest < als "kleiner dan of gelijk aan". Ik schrijf op het bord: < en <= zijn twee verschillende vragen.
Wie B kiest, denkt dat de lamp zelf iets beslist. Het besluit staat in het programma.
Wie C kiest, ziet geen fout: elk getal mag in een vergelijking. De uitkomst is waar of onwaar, en hier onwaar.
Heeft minder dan 80% het goed, dan geef ik nog één voorbeeld met 99 en 101 op het bord.
CONTROLE 2 (mondeling op wisbordjes, doel 2): "De sensor geeft 80 en je hebt de grens op 100 gezet. Is 80 de drempel, ja of nee?" Goed: nee. Wie ja schrijft, haalt meetwaarde en drempel door elkaar: 80 is wat de sensor meet, 100 is de drempel die jij kiest.
-->

---
clicks: 4
---

# Elke sensor geeft zijn eigen soort getal

<div style="display: grid; grid-template-columns: 430px 220px 1fr; row-gap: 18px; align-items: center; margin-top: 24px">
<code style="font-size: 23px; font-weight: 700; background: none; padding: 0">button_a.is_pressed()</code>
<b v-click style="font-size: 26px; background: var(--c-sage); border-radius: 6px; padding: 6px 14px; text-align: center">True of False</b>
<span v-after style="font-size: 24px; padding-left: 16px">digitaal</span>
<code style="font-size: 23px; font-weight: 700; background: none; padding: 0">pin0.read_digital()</code>
<b v-click style="font-size: 26px; background: var(--c-sage); border-radius: 6px; padding: 6px 14px; text-align: center">0 of 1</b>
<span v-after style="font-size: 24px; padding-left: 16px">digitaal</span>
<code style="font-size: 23px; font-weight: 700; background: none; padding: 0">display.read_light_level()</code>
<b v-click style="font-size: 26px; background: var(--c-sage); border-radius: 6px; padding: 6px 14px; text-align: center">0 t/m 255</b>
<span v-after style="font-size: 24px; padding-left: 16px">analoog</span>
<code style="font-size: 23px; font-weight: 700; background: none; padding: 0">pin0.read_analog()</code>
<b v-click style="font-size: 26px; background: var(--c-sage); border-radius: 6px; padding: 6px 14px; text-align: center">0 t/m 1023</b>
<span v-after style="font-size: 24px; padding-left: 16px">analoog</span>
</div>

<!--
UITLEG stap 2 (0:18 tot 0:22). Eén nieuw idee: digitaal is twee waarden, analoog is veel waarden. Eerst voorspelt de klas: ze schrijft voor elke rij het bereik op een papiertje. Dan klik ik.
Klik 1: een knop is ingedrukt of niet. Klik 2: read_digital() geeft 0 of 1, hetzelfde idee voor een pin. Klik 3: de lichtsensor van de micro:bit geeft 256 verschillende waarden, 0 tot en met 255. Klik 4: read_analog() geeft 1024 verschillende waarden, 0 tot en met 1023.
Klik 1 tot 4 laten elke keer de uitkomst en het woord ernaast zien.
Ik zeg: "Digitaal: twee waarden. Analoog: een heel bereik. De computer zet een spanning om in een getal; hoe fijner de stappen, hoe nauwkeuriger."
Wat er niet bij komt: hoe die omzetting werkt (alleen voor vwo, opdracht 7). En ruis, dat komt in M1.4.
Bereik van read_light_level(): 0 tot 255; van read_analog(): 0 tot 1023. Bron: BBC micro:bit MicroPython docs, Input/Output Pins & Display.
-->

---
clicks: 1
---

# Welk getal kan pin0.read_digital() niet geven?

<Keuze :opties="['0', '1', '512', 'Alle drie kunnen']" :goed="2" />

<!--
CONTROLE 3 (0:22 tot 0:23). Doel 1.
Goed: C. Digitaal is 0 of 1. 512 hoort bij read_analog().
Wie D kiest, ziet het verschil tussen digitaal en analoog nog niet. Dan ga ik terug naar slide 9, klik 2 en 4.
Wie A of B kiest, heeft de vraag omgedraaid gelezen ("welk kan wel"). Ik lees de vraag dan hardop voor.
CONTROLE 4 (mondeling op wisbordjes, doel 1): "Is knop A een analoge sensor, ja of nee?" Goed: nee. Een knop heeft maar twee waarden (digitaal); een analoge sensor geeft een heel bereik.
-->

---

# Van 0 tot 1023 naar 0 tot 100

<script setup>
import MicrobitSim from '../M1.1-een-computer-die-voelt-en-beweegt/components/MicrobitSim.vue'
const programma = (inv) => ({ tekst: `pin0 = ${inv.pin0}, procent = ${Math.round(inv.pin0 * 100 / 1023)}` })
</script>

<MicrobitSim :programma="programma" :invoer="['pin0']" :uitvoer="['tekst']" pin0-naam="draaiknop (pin0)" />

<!--
UITLEG stap 3, deel 1 (0:23 tot 0:25). Bedien deze slide in het venster dat de klas ziet. Eén nieuw idee: je rekent het getal om naar iets wat jij begrijpt.
Eerst voorspelt de klas: "De draaiknop staat op 512. Hoeveel procent?" De klas let op de uitvoer bij elke schuifstand. Dan zet ik de schuif op 512; een leerling verklaart hoe 512 bij 50 komt. Daarna 0, 1023 en een getal van de klas.
Ik leg uit: 0 hoort bij 0 procent, 1023 bij 100 procent, en alles ertussen verdeel je gelijkmatig.
Wat er niet bij komt: een andere eenheid dan procent (graden: werkblad opdracht 6), en ijken met twee punten (M1.4).
-->

---
clicks: 3
---

# De formule in drie regels

<script setup>
const code = `waarde = pin0.read_analog()
procent = round(waarde * 100 / 1023)
print(procent)`
const stappen = [
  { regel: 1, vars: { waarde: 512 }, zeg: 'De sensor geeft 512.' },
  { regel: 2, vars: { procent: 50 }, zeg: '512 keer 100 is 51200, gedeeld door 1023 is bijna 50,05. Afgerond: 50.' },
  { regel: 3, uit: '50', zeg: 'Print het getal.' },
]
</script>

<CodeSpoor :code="code" :stappen="stappen" />

<!--
VOORDOEN, hardop denken (0:25 tot 0:28). Eén klik per stap, ik denk hardop mee.
Klik 1: "De sensor geeft 512. Dat is een getal tussen 0 en 1023, maar wat zegt dat mij?"
Klik 2: "Ik wil procent. Eerst keer 100: dat geeft 51200. Dan delen door het grootste getal dat de sensor kan geven, 1023: bijna 50,05. Afronden met round: 50."
Ik zeg: "Waarde delen door het maximum is een deel van het geheel. Keer 100 maakt er procent van."
Klik 3: "Dat is een halve draai van de knop, dus 50 procent. Klopt met wat ik net zag."
Let op: delen met / geeft een kommagetal (D1.4); round maakt er een heel getal van.
-->

---
clicks: 1
---

# De sensor geeft 256. Hoeveel procent is dat ongeveer?

<Keuze :opties="['25%', '10%', '50%', '256%']" :goed="0" />

<!--
CONTROLE 5 (0:28 tot 0:30). Doel 3. De klas houdt de wisbordjes tegelijk omhoog.
Goed: A. 256 is een kwart van 1024 (net iets meer dan een kwart van 1023, zo'n 25,02 procent). round(256 * 100 / 1023) = 25.
Wie B kiest, deelt door 10 (zoals "van 1023 naar 100"). Wie C kiest, ziet 256 als de helft van 512 en vergeet dat de schaal tot 1023 loopt: 256 is een kwart van de schaal.
Wie D kiest, schrijft de waarde over zonder om te rekenen.
Heeft minder dan 80% het goed, dan ga ik naar slide 11 en zet ik de schuif op 256.
-->

---
class: cols-2-slide
---

# Wij doen het samen, dan jij

<div class="cols-2">
<div>

**Meet jouw licht**

1. Start het programma van opdracht 1
2. Leg je hand op het display
3. Schrijf het laagste en hoogste getal op
4. Kies een drempel daartussen

</div>
<div>

**Jij doet**

Werkblad, opdracht 1: meet jouw licht en kies een drempel. Vast? Lees een hint onderaan.

Schrijf op je wisbordje wat jouw sensor in het donker geeft.

</div>
</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:30 tot 0:36). Ik doe: ik laat zien waar print(licht) staat en open de uitvoer (micro:bit: na "Send to micro:bit" klik ik op "Show serial"; simulatie: gewoon in de uitvoer). Bron: micro:bit support, Python Editor serial console.
Wij doen: één tweetal laat zijn getal zien met en zonder hand. Samen kiezen we een drempel ertussen; ik vraag: "Welk getal ligt ertussen, en wanneer wil je dat de lamp aangaat?"
Jij doet: iedereen meet, past DREMPEL aan, test opnieuw en schrijft op het wisbordje: het getal met de hand erop. Op mijn teken houden ze het bordje omhoog. In de simulatie speelt de dag uit opdracht 1 af: dan schrijft iedereen het laagste getal uit de uitvoer op (2).
Goed: een getal dicht bij 0 (in de simulatie: het getal dat de uitvoer geeft). Wie een getal boven de 150 heeft, houdt de hand niet voor de lampjes of de sensor werkt niet. Daarna kiezen ze een drempel en lopen we langs hun keuze.
Ik ga pas verder als ongeveer 80% een bruikbaar getal heeft.
-->

---

# Werk nu zelf verder

- Maak opdracht 2 tot en met 5
- Werk eerst twee minuten zonder hulp
- Vast? Lees een hint onderaan
- Nog vast? Vraag je buur, dan mij

Thuis: 4c, en havo 6 of vwo 7. Klaar? Begin daaraan.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 6 goed ging.
Tijdsindeling: opdracht 2 (de dag met een drempel, papier) 3 minuten; opdracht 3 (digitaal of analoog) 1 minuut; opdracht 4a en 4b (omrekenen) 3 minuten, 4c is huiswerk; opdracht 5 (lamp_aan en het randgeval) 3 minuten. Opdracht 6 (havo, graden) en 7 (vwo, stapgrootte) zijn huiswerk.
Ik zeg: opdracht 2 tot en met 5, alleen; de eerste twee minuten zonder hulp; vast, eerst een hint onderaan het blad, dan je buur, dan ik; thuis 4c, havo opdracht 6, vwo opdracht 7, en wat niet af is; klaar, dan begin je daar alvast aan.
Wie bij controle 5 of 6 onder de 80% zat, werkt eerst met mij aan opdracht 2b.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Wat is je volgende stap?" of "Hoe controleer je dat?".
-->

---

# Wat neem je mee uit deze les?

1. Welk bereik heeft `pin0.read_analog()`?
2. DREMPEL is 60 en de sensor geeft 59. Lamp aan of uit? Waarom?
3. De sensor geeft 341. Hoeveel procent is dat?

<!--
EXIT-TICKET (0:46 tot 0:50). De klas schrijft de antwoorden op een briefje met naam erop en levert het in bij de deur.
Antwoorden: 1 (doel 1) 0 tot en met 1023, analoog. 2 (doel 2) aan: 59 < 60 is waar. 3 (doel 3) 33 procent: 341 * 100 / 1023 = 33,3.
Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 2, dan begint M1.3 met één herhaling van < en <=. Is het bij vraag 3 minder dan 80%, dan begint M1.3 met één omrekenvoorbeeld.
-->

---
layout: end
---

# Hoe gaat een getal naar een lamp?

Volgende les: actuatoren

<!--
AFSLUITING (0:49). Vooruitblik op M1.3. Nu weten we hoe de wereld een getal wordt. De andere kant op: hoe maak je van een getal licht, geluid of beweging?
-->
