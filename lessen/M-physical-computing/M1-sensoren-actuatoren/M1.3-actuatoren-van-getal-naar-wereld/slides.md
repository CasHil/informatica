---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "M1.3 Actuatoren: licht, geluid en beweging aansturen"
info: Informatica havo/vwo, keuzethema M Physical computing, subdomein M1 Sensoren en actuatoren.
layout: cover
---

# Actuatoren

Hoe zet een getal in de wereld iets aan?

<!--
Les M1.3. Vorige les: M1.2 Sensoren, van de wereld naar een getal. Volgende les: M1.4 Meetfouten, ruis en ijken.
Klaarleggen: micro:bits met USB-kabels (of de simulatie met sim_microbit.py en start.py uit M1.1), werkblad M1.3, wisbordjes, exit-tickets. Wie een ledje met weerstand op pin1 heeft, mag hem aansluiten; het hoeft niet.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
sensor = 767
procent = round(sensor * 100 / 1023)
print(procent)
```

<Keuze :opties="['25', '50', '75', '100']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit M1.2: omrekenen van de ruwe waarde naar procent. Dit is een traceervraag.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C. 767 * 100 / 1023 = 74,98, afgerond 75. Wie B kiest, neemt het midden van de schaal.
Wie dit niet kan nalopen, rekent straks de dimmer ook niet goed om: bij het voordoen doe ik dan eerst één rekenstap extra op het bord.
Vraag mondeling, uit D1.8: "Welke getallen geeft range(3)?" (0, 1 en 2). Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Dat heb ik bij opdracht 2c nodig.
Vervolgvraag mondeling: "En andersom: de sensor is een lamp, ik wil 75 procent. Welk getal zou dat zijn?" Ik laat de klas gokken. Dat is de les van vandaag, de andere kant op.
-->

---
layout: statement
---

# Hoe maak je een lamp half zo fel?

De schakelaar kent alleen aan en uit. Bedenk samen een idee.

<!--
ONTDEKKEN (0:04 tot 0:06). Ik zeg nog niets over snelheid of PWM.
De klas denkt één minuut na in tweetallen, op papier of in het hoofd: "Je hebt een lamp en een schakelaar. De schakelaar kent alleen aan en uit. Hoe laat je de lamp half zo fel branden?"
Ik verzamel twee of drie ideeën op het bord: een tweede lamp, een gloeilamp met weerstand, "heel snel knipperen". Ik beoordeel ze niet.
-->

---

# Heel snel aan en uit

<Pwm />

<!--
ONTDEKKEN (0:06 tot 0:11). Bedien deze slide in het venster dat de klas ziet. Eerst voorspelt de klas: "Wat zie je als het lampje de helft van de tijd aan is, heel snel?"
Ik zet de knop op Vertraagd en de schuif op 50. De klas ziet het knipperen en het signaal erboven (hoog is aan). Dan zet ik de knop op Echt snel: de lamp lijkt half zo fel. Daarna zet ik de schuif op 25 en 75: het blijft kloppen.
De klas let op het signaal erboven en op de lamp. Een leerling verklaart wat het oog doet.
Ik vraag: "Wat doet je oog hier?" (het neemt het gemiddelde.) "Wat verandert er als de lamp een deel van de tijd langer aan is?"
Ik noem het signaal nog niet bij zijn naam.
-->

---
layout: statement
build: words
---

# Een deel van de tijd aan: de <Marker>inschakelduur</Marker>

<!--
ONTDEKKEN (0:11). De ontdekking in één zin. Het hele trucje heet pulsbreedtemodulatie, afgekort pwm: de breedte van de puls bepaalt het gemiddelde. De micro:bit doet dit voor je.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De volgorde aan, wachten, uit bepalen
- Een percentage omzetten in een pinwaarde
- Een lichtwaarde omrekenen naar een pinwaarde

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Ik noem ze na de ontdekking.
Waarom dit ertoe doet: een computer kent alleen getallen. Om iets in de wereld te laten gebeuren, zet je een getal om in licht, geluid of beweging. Dat is de andere helft van de keten van M1.1.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria; ik kom er bij het exit-ticket op terug.
Doel 1 wordt gecontroleerd bij controle 1, doel 2 bij controle 2 en 3 en in het exit-ticket, doel 3 bij controle 4, 5 en 6. Alle drie zitten ook in het exit-ticket.
-->

---
class: code-compact
clicks: 3
---

# Aan en uit: een getal naar een pin

```python {all|3|4|5}
from microbit import *

pin1.write_digital(1)
sleep(2000)
pin1.write_digital(0)
```

<!--
UITLEG stap 1 (0:12 tot 0:15). Eén nieuw idee: op een pin sluit je een actuator aan. Een 1 zet hem aan, een 0 zet hem uit.
Klik 0: "Dit zijn drie opdrachten, van boven naar beneden."
Klik 1: "write_digital(1): pin1 aan. Digitaal, net als de knop in M1.2: twee waarden."
Klik 2: "sleep(2000): twee seconden wachten. De pin blijft intussen aan: een pin onthoudt zijn stand tot je hem verandert."
Klik 3: "write_digital(0): pin1 uit."
Ik zeg: "Denk aan het display in M1.1: een lampje blijft aan tot het programma iets anders zegt."
Veiligheid: een pin geeft weinig stroom. Een motor of een grote lamp hoort via een driverbordje of een transistor. Leerlingen sluiten nooit zelf iets aan zonder dat ik het heb gezien. Bron: micro:bit developer documentation, Edge connector and pinout.
Wat er niet bij komt: hoe het ledje of de zoemer werkt, en weerstanden.
-->

---
clicks: 1
---

# De lamp moet 2 seconden branden. Welke volgorde?

<Keuze :opties="['aan, uit, wacht 2 s', 'wacht 2 s, aan, uit', 'uit, wacht 2 s, aan', 'aan, wacht 2 s, uit']" :goed="3" />

<!--
CONTROLE 1 (0:15 tot 0:16). Doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Goed: D. Eerst aan, dan wachten terwijl hij aan blijft, dan uit.
Wie A kiest, schakelt aan en direct uit: de lamp brandt niet merkbaar. Wie B kiest, wacht voordat er iets gebeurt. Wie C kiest, begint met uit.
Heeft minder dan 80% het goed, dan laat ik slide 7 nog eens zien, klik voor klik. De klas laat met de arm zien wat de pin doet.
-->

---
clicks: 4
---

# Tussen aan en uit: 0 t/m 1023

<div style="display: grid; grid-template-columns: 430px 200px 1fr; row-gap: 18px; align-items: center; margin-top: 24px">
<code style="font-size: 26px; font-weight: 700; background: none; padding: 0">pin1.write_analog(0)</code>
<b v-click style="font-size: 26px; background: var(--c-sage); border-radius: 6px; padding: 6px 14px; text-align: center">0%</b>
<span v-after style="font-size: 24px; padding-left: 16px">uit</span>
<code style="font-size: 26px; font-weight: 700; background: none; padding: 0">pin1.write_analog(256)</code>
<b v-click style="font-size: 26px; background: var(--c-sage); border-radius: 6px; padding: 6px 14px; text-align: center">25%</b>
<span v-after style="font-size: 24px; padding-left: 16px">een kwart van de tijd aan</span>
<code style="font-size: 26px; font-weight: 700; background: none; padding: 0">pin1.write_analog(512)</code>
<b v-click style="font-size: 26px; background: var(--c-sage); border-radius: 6px; padding: 6px 14px; text-align: center">50%</b>
<span v-after style="font-size: 24px; padding-left: 16px">de helft van de tijd aan</span>
<code style="font-size: 26px; font-weight: 700; background: none; padding: 0">pin1.write_analog(1023)</code>
<b v-click style="font-size: 26px; background: var(--c-sage); border-radius: 6px; padding: 6px 14px; text-align: center">100%</b>
<span v-after style="font-size: 24px; padding-left: 16px">altijd aan</span>
</div>

<!--
UITLEG stap 2 (0:16 tot 0:20). Eén nieuw idee: write_analog(waarde) schakelt snel aan en uit; de waarde bepaalt hoe lang hij aan is. Dezelfde schaal als read_analog in M1.2.
Eerst voorspelt de klas: ze schrijft op wat bij 256 en bij 512 hoort. Dan klik ik, rij voor rij.
Klik 1: 0 is nooit aan. Klik 2: 256 is een kwart van 1023, dus een kwart van de tijd aan. Klik 3: 512 is de helft. Klik 4: 1023 is altijd aan.
Ik zeg: "Het is dezelfde schaal als de sensor, maar nu de andere kant op: van procent naar waarde. Waarde is procent keer 1023 gedeeld door 100."
Wat er niet bij komt: de snelheid van het schakelen en de eigenschap van servo's.
-->

---
clicks: 1
---

# De lamp moet op 75% branden. Welke waarde?

<Keuze :opties="['75', '767', '750', '1023']" :goed="1" />

<!--
CONTROLE 2 (0:20 tot 0:22). Doel 2.
Goed: B. 75 * 1023 / 100 = 767,25, afgerond 767.
Wie A kiest, schrijft het percentage zelf als waarde: dat is 7 procent van de schaal. Wie C kiest, denkt dat 1000 het maximum is. Wie D kiest, neemt het maximum.
Heeft minder dan 80% het goed, dan laat ik slide 9 nog een keer zien en rekenen we 25% en 50% samen na.
CONTROLE 3 (mondeling op wisbordjes, doel 2): "Zet write_analog(512) de halve spanning op de pin, ja of nee?" Goed: nee. De pin staat steeds helemaal aan of uit, de helft van de tijd (de inschakelduur).
-->

---

# Het licht bepaalt de lamp

<script setup>
import MicrobitSim from '../M1.1-een-computer-die-voelt-en-beweegt/components/MicrobitSim.vue'
const programma = (inv) => ({ pin1: Math.round((255 - inv.licht) * 1023 / 255) })
</script>

<MicrobitSim :programma="programma" :invoer="['licht']" :uitvoer="['pin1']" />

<!--
UITLEG stap 3, deel 1 (0:22 tot 0:25). Bedien deze slide in het venster dat de klas ziet. Eén nieuw idee: van sensor naar actuator met een omrekening ertussen.
Eerst voorspelt de klas: "Het wordt donker. Wat moet de lamp doen?" (feller). De klas let op de balk bij licht 0 en bij licht 255. Ik schuif het licht omlaag en omhoog. De klas zegt wat de balk doet en een leerling verklaart waarom het omgekeerd gaat.
Ik vraag: "Bij licht 255 is de balk leeg, bij licht 0 vol. Welke formule hoort daarbij?" Ik laat ze zoeken voordat we naar de volgende slide gaan.
Dit is een dimmer die de lamp feller maakt in het donker: de keten van M1.1 met een omrekening ertussen.
-->

---
clicks: 4
---

# Van lichtwaarde naar pinwaarde

<script setup>
const code = `licht = display.read_light_level()
donker = 255 - licht
waarde = round(donker * 1023 / 255)
pin1.write_analog(waarde)`
const stappen = [
  { regel: 1, vars: { licht: 51 }, zeg: 'De sensor geeft 51. Dat is vrij donker.' },
  { regel: 2, vars: { donker: 204 }, zeg: '255 min 51 is 204: hoe donker het is.' },
  { regel: 3, vars: { waarde: 818 }, zeg: '204 keer 1023 gedeeld door 255 is 818,4. Afgerond: 818.' },
  { regel: 4, uit: 'pin1: analoog 818 van 1023 (80%)', zeg: 'Schrijf 818 naar de pin: de lamp brandt op 80 procent.' },
]
</script>

<CodeSpoor :code="code" :stappen="stappen" />

<!--
VOORDOEN, hardop denken (0:25 tot 0:29). Eén klik per stap.
Ik loop de code regel voor regel na en noem de waarden hardop. Haakt iemand af, dan ga ik een klik terug.
Klik 1: "De sensor geeft 51 van maximaal 255. Dat is vrij donker."
Klik 2: "De lamp moet feller worden als het donkerder wordt. Dus ik draai het om: 255 min 51 is 204. Dat is hoe donker het is."
Klik 3: "Nu van de schaal van de sensor naar de schaal van de pin: keer 1023, gedeeld door 255. 204 keer 1023 gedeeld door 255 is 818,4. Afronden: 818."
Klik 4: "Dat getal gaat naar de pin. 818 van 1023 is 80 procent: een donkere kamer geeft een felle lamp."
Ik zeg: "Het patroon: eerst omdraaien als het omgekeerd moet, dan keer het nieuwe maximum, gedeeld door het oude maximum."
Wat er niet bij komt: een nette functie (werkblad, opdracht 4) en ruis (M1.4).
-->

---
clicks: 1
---

# licht is 255. Wat schrijft het programma naar de pin?

<Keuze :opties="['0', '255', '818', '1023']" :goed="0" />

<!--
CONTROLE 4 (0:29 tot 0:30). Doel 3. De klas houdt de wisbordjes tegelijk omhoog.
Goed: A. donker = 255 - 255 = 0, dus waarde = 0: de lamp is uit bij het felste licht.
Wie D kiest, draait de richting om (licht is 0). Wie B kiest, schrijft het licht door zonder om te rekenen. Wie C kiest, rekent met 51 van de vorige slide.
Heeft minder dan 80% het goed, dan laat ik slide 12 nog eens zien, bij klik 2, met de getallen 255 en 0.
CONTROLE 5 (mondeling op wisbordjes, doel 3): "Een lamp die bij licht onder 100 helemaal aan gaat en anders uit: is dat een dimmer, ja of nee?" Goed: nee. Dat is aan of uit met een drempel; een dimmer rekent de sensorwaarde om naar tussenstanden.
-->

---
class: cols-2-slide
---

# Wij doen het samen, dan jij

<div class="cols-2">
<div>

**Bouw de dimmer**

1. Open `start.py` (van je docent)
2. Typ eronder de regels van opdracht 1
3. Zet ze in `while True`, met `sleep(200)`, en start
4. Verander het licht (hand erop, of de simulatie). Geen ledje op pin1? Zet `print(waarde)` in de lus.

</div>
<div>

**Jij doet**

Werkblad, opdracht 1: wat schrijft jouw programma naar de pin als het licht 128 is?

Schrijf het getal op je wisbordje. Vast? Lees een hint onderaan.

</div>
</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:30 tot 0:36). Ik doe: ik zet de vier regels van slide 12 in een while True-lus met sleep(200) en start hem. Op de micro:bit: ledje op pin1 als dat aangesloten is; anders zie je alleen de waarde in de uitvoer als je print(waarde) toevoegt. In de simulatie staat er een regel in de uitvoer: "pin1: analoog 818 van 1023 (80%)".
Wij doen: één tweetal bedenkt een licht en voorspelt de waarde; bij aarzeling vraag ik: "Hoeveel is 255 min het licht?" Jij doet: iedereen schrijft de waarde bij licht 128 op het wisbordje en houdt het op mijn teken omhoog.
Goed: 509. donker = 255 - 128 = 127, 127 * 1023 / 255 = 509,49, afgerond 509. Wie 513 of 514 schrijft, rekent met 128 in plaats van 127: de min is verkeerd gelezen. Wie 512 schrijft, neemt het midden van de pinschaal en rekent niet om.
Ik ga pas verder als ongeveer 80% het goed heeft.
-->

---

# Werk nu zelf verder

- Maak opdracht 1 tot en met 4
- Werk eerst twee minuten zonder hulp
- Vast? Lees een hint onderaan
- Nog vast? Vraag je buur, dan mij

Thuis havo: 5. Thuis vwo: 6. Klaar? Begin daaraan.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 6 goed ging.
Tijdsindeling: opdracht 1 (waarde berekenen, op papier) 2 minuten; opdracht 2 (aan, wacht, uit; programmeren) 3 minuten; opdracht 3 (percentages naar waarden, rekenen) 2 minuten; opdracht 4 (de dimmer als functie, Python) 3 minuten; opdracht 5 en 6 zijn huiswerk of extra.
Ik zeg de zes punten: wat (opdracht 1 tot en met 4, thuis 5 of 6), hoe (alleen; 2 en 4c met je buur; de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint onderaan het blad, dan je buur, dan ik), het werk (ik kijk mee; thuis havo opdracht 5, vwo opdracht 6, en wat niet af is) en klaar (begin vast aan je huiswerk).
Wie bij controle 4 of 6 onder de 80% zat, werkt eerst met mij aan opdracht 1.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Wat is je volgende stap?" of "Hoe controleer je dat?".
-->

---

# Wat neem je mee uit deze les?

1. Wat doet `pin1.write_digital(0)`?
2. Welke waarde geeft 30% met `write_analog`? Hoe lang staat de pin dan aan?
3. Het licht is 170. Wat schrijft de dimmer naar de pin?

<!--
EXIT-TICKET (0:46 tot 0:50). De klas schrijft de antwoorden op een briefje met naam erop en levert het in bij de deur.
Antwoorden: 1 (doel 1) pin1 gaat uit (of: zet de spanning uit). 2 (doel 2) 307 (30 * 1023 / 100 = 306,9, dus 307), en 30% van de tijd aan. 3 (doel 3) donker = 85, 85 * 1023 / 255 = 341.
Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 3, dan begint M1.4 met één omrekenvoorbeeld. Is het bij vraag 2 minder dan 80%, dan begint M1.4 met één opgave: 50% van 1023 is welk getal?
-->

---
layout: end
---

# Mag je een sensorgetal geloven?

Volgende les: meetfouten

<!--
AFSLUITING (0:49). Vooruitblik op M1.4. We hebben tot nu toe gedaan alsof elke meting precies klopt. Maar een sensor schommelt, en dat verandert hoe je een drempel kiest.
-->
