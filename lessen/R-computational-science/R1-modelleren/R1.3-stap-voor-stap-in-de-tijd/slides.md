---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R1.3 Een model laten lopen: stap voor stap in de tijd"
info: Informatica havo/vwo, keuzethema R Computational science, subdomein R1 Modelleren.
layout: cover
---

# Een model laten lopen

Hoe ver valt een bal in één seconde?

<!--
Les R1.3. Vorige les: R1.2 Een model maken: van metingen naar regels. Volgende les: R1.4 Toeval in een model.
Ik leg klaar: wisbordjes en stiften, werkblad R1.3 (één per leerling), exit-tickets, rekenmachine.
-->

---
clicks: 1
---

# Wat is temp na één stap?

`temp = 80`, `kamer = 20`, `factor = 0.1`

<Keuze :opties="['72', '74', '76', '60']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit R1.2: de modelregel temp = temp - factor * (temp - kamer). Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: 80 min 0,1 keer 60 is 74. Wie A kiest, neemt 10% van 80: de factor hoort bij het verschil met de kamer. Wie C kiest, rekent 0,1 keer 40. Wie D kiest, geeft het verschil.
Brug: "Dit was één stap van 5 minuten. Vandaag vragen we: waarom 5 minuten? Mocht het ook anders?"
Tweede vraag mondeling, uit B1.7, aan een leerling die ik met een naamstokje kies: "Een lineair algoritme doet bij 100 getallen 100 stappen. Hoeveel bij 200?" (200, twee keer zoveel). Een tweede leerling herhaalt het antwoord. Ik heb dat straks nodig bij slide 7.
-->

---

# Hoe ver is de bal na 1 seconde gevallen?

- Begin: snelheid 0 en plaats 0 (meters gevallen)
- Eerst komt er snelheid × stap bij de plaats
- Dan komt er 9,8 × stap bij de snelheid
- Schrijf op: stappen van 1 en 0,5 seconde

<!--
ONTDEKKEN (0:03 tot 0:07). Een bal wordt losgelaten, zonder luchtweerstand (dat is een aanname, R1.1). De snelheid neemt elke seconde met 9,8 meter per seconde toe: dat is de zwaartekracht.
Ik deel nu het werkblad uit en lees de regels voor. Iedereen rekent zelf, in tweetallen: eerst met stappen van 1 seconde (één stap), dan met stappen van 0,5 seconde (twee stappen). Het werkblad heeft hiervoor een tabel (opdracht 1a). Wie sneller is: stappen van 0,25.
Verwacht: stap 1 s geeft 0 meter (de snelheid begint op 0, dus de eerste stap valt niets), daarna is de snelheid 9,8. Stap 0,5 s geeft 2,45 meter. Leerlingen reageren: "0 meter? Dat kan niet!"
Volgorde in elke stap: eerst de afstand, met de snelheid van het begin van de stap, dan de nieuwe snelheid. Ik zeg dat nu zonder uitleg; de reden komt op slide 11.
-->

---

# Hoe dichtbij komt de computer bij 4,9 meter?

<StapGrootte />

<!--
ONTDEKKEN (0:07 tot 0:12). Ik bedien deze slide in het venster dat de klas ziet. Eerst voorspelt de klas, dan klik ik.
De klas let hierop: hoe dicht het antwoord bij de blauwe lijn komt. Een leerling verklaart waarom 1 stap 0 meter geeft.
Ik zeg: "In het echt valt de bal 4,9 meter in 1 seconde. Dat is de blauwe lijn." Ik klik op 1 stap: 0 meter. Dan klik ik op 2 stappen: 2,45 meter. Dat hebben de leerlingen net zelf uitgerekend, dus ik laat ze het zeggen.
Ik vraag: "Wat gebeurt er met 10 stappen?" Iedereen schrijft een getal op het wisbordje en houdt het tegelijk omhoog. Dan klik ik: 4,41. Ik vraag: "En met 100?" Ik klik: 4,85.
Ik vraag door: "Wat valt je op?" Hoe kleiner de stap, hoe dichter bij 4,9. Maar de antwoorden komen nooit helemaal op 4,9.
Ik vraag: "Is er een stap waarbij het precies klopt?" Nee, bij deze regel niet. Dat is niet erg: je kiest een stap die goed genoeg is. De volgende slides gaan over wat een kleinere stap kost.
-->

---
layout: statement
build: words
---

# Een kleinere <Marker>tijdstap</Marker> geeft een beter antwoord

<!--
BEGRIPPEN en CONTROLE 1 (0:12 tot 0:13). De ontdekking in één woord: de stap in de tijd heet de tijdstap. In het thee-model was de tijdstap 5 minuten, in de bal 1, 0,5 of 0,1 seconde.
"Niet de natuur kiest de tijdstap, dat doe jij als je het model bouwt. De tijdstap is een instelling (R1.1)."
Wisbordvraag (controle 1, doel 1): "Een simulatie van 1 minuut draait in 60 rondes. Is 60 de tijdstap, ja of nee?" Goed is nee: 60 is het aantal stappen, de tijdstap is 1 seconde.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Voorspellen wat een kleinere tijdstap doet
- Plaats en snelheid na twee ronden narekenen
- De regel aanpassen voor een andere tijdstap

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na de ontdekking: de klas heeft zelf gezien dat de tijdstap het antwoord verandert.
Waarom dit ertoe doet: weermodellen, ziektemodellen en spelfysica rekenen allemaal in tijdstappen. Een te grote stap geeft een fout antwoord, een te kleine kost te veel rekentijd.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Controle: doel 1 bij controle 1, 2 en 3, doel 2 bij controle 4, 5, 6 en 8, doel 3 bij controle 7. Alle drie staan ze in het exit-ticket.
-->

---
clicks: 3
---

# Wat kost een kleinere tijdstap?

De echte afstand is 4,9 meter.

<Voorspel :rijen="[
  { code: 'tijdstap 1 s', uit: '1 stap, fout 4,9' },
  { code: 'tijdstap 0,1 s', uit: '10 stappen, fout 0,49' },
  { code: 'tijdstap 0,01 s', uit: '100 stappen, fout 0,049' },
]" :breed="250" />

<style>
:deep(.vs-rij) { grid-template-columns: 240px 30px 400px 1fr !important; }
:deep(.vs-uit) { white-space: nowrap; }
:deep(.vs-code) { font-size: 24px !important; }
:deep(.vs-uit b) { font-size: 24px !important; }
</style>

<!--
UITLEG stap 1 en CONTROLE 2 (0:14 tot 0:17). Eén nieuw idee: wat een kleinere tijdstap kost en oplevert. Per rij voorspelt de klas eerst, daarna klik ik.
Rij 1: tijdstap 1 s, een stap, de bal valt 0 meter: de fout is 4,9. Bij rij 2 vraag ik: "Wat is de fout bij 10 stappen?" 4,9 min 4,41 is 0,49. Rij 3: bij 100 stappen 4,9 min 4,851 is 0,049.
Het patroon: de tijdstap wordt tien keer kleiner, het aantal stappen tien keer groter en de fout ongeveer tien keer kleiner.
De klas let hierop: de kolom met het aantal stappen. Een leerling verklaart wat er met de fout gebeurt.
Ik koppel dit aan B1.7: "Dit is een verdubbelproef: maak n tien keer zo groot en kijk wat het aantal stappen doet." Het aantal stappen is lineair in 1 gedeeld door de tijdstap.
Wisbordvraag (controle 2, doel 1): "Een weermodel voorspelt 18 graden en de thermometer meet 20 graden. Is 20 graden de fout, ja of nee?" Goed is nee: 2 graden is de fout, 20 graden is de meting.
Dat doe ik nog niet: waarom de fout precies zo groeit (vwo doet dat in opdracht 4 van het werkblad).
-->

---
clicks: 1
---

# Tijdstap 100 keer kleiner: wat doet het aantal stappen?

<Keuze :opties="['100 keer zoveel', '10 keer zoveel', '2 keer zoveel', 'Er komen 100 stappen bij']" :goed="0" />

<!--
CONTROLE 3 (0:17 tot 0:18). Doel 1. Alle wisbordjes gaan tegelijk omhoog.
Goed is A: tijdstap 1 s geeft 1 stap, tijdstap 0,01 s geeft 100 stappen. Honderd keer zoveel.
Wie B kiest, rekent met de fout in plaats van met het aantal stappen. Wie C kiest, denkt dat het aantal stappen met de wortel groeit. Wie D kiest, telt erbij op in plaats van te vermenigvuldigen.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 7 en leg ik rij 2 en 3 naast elkaar: 10 stappen en 100 stappen.
-->

---
class: code-compact
clicks: 12
---

# Eén stap in Python

<div class="modelspoor">
<CodeSpoor :code="code" :stappen="stappen" />
</div>

<style>
.modelspoor :deep(.cs) { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr) !important; }
.modelspoor :deep(.cs-code) { font-size: 17px !important; }
.modelspoor :deep(.cs-vak) { min-width: 0; }
.modelspoor :deep(.cs-scherm) { font-size: 16px; line-height: 1.3; padding: 6px 12px; }
</style>

<script setup>
const code = `g = 9.8
stappen = 2
dt = 1 / stappen
plaats = 0
snelheid = 0
for stap in range(stappen):
    plaats = plaats + snelheid * dt
    snelheid = snelheid + g * dt
print(round(plaats, 2))`
const stappen = [
  { regel: 1, vars: { g: 9.8 }, zeg: 'De zwaartekracht: 9,8. Een instelling.' },
  { regel: 2, vars: { stappen: 2 }, zeg: 'Twee stappen in 1 seconde. Ook een instelling.' },
  { regel: 3, vars: { dt: 0.5 }, zeg: 'De tijdstap is 1 gedeeld door 2: een halve seconde.' },
  { regel: 4, vars: { plaats: 0 }, zeg: 'Toestand 1: de plaats. De bal is nog niet gevallen.' },
  { regel: 5, vars: { snelheid: 0 }, zeg: 'Toestand 2: de snelheid is 0.' },
  { regel: 6, vars: { stap: 0 }, zeg: 'Ronde 1 van 2.' },
  { regel: 7, vars: { plaats: 0.0 }, zeg: 'Eerst de plaats, met de snelheid van het begin: 0 keer 0,5 is 0.' },
  { regel: 8, vars: { snelheid: 4.9 }, zeg: 'Dan de nieuwe snelheid: 0 plus 9,8 keer 0,5 is 4,9.' },
  { regel: 6, vars: { stap: 1 }, zeg: 'Ronde 2 van 2.' },
  { regel: 7, vars: { plaats: 2.45 }, zeg: 'De plaats, met de snelheid van het begin van deze ronde: 4,9 keer 0,5 is 2,45.' },
  { regel: 8, vars: { snelheid: 9.8 }, zeg: 'Dan de nieuwe snelheid: 4,9 plus 4,9 is 9,8.' },
  { regel: 9, uit: '2.45', zeg: 'Valafstand na 1 seconde: 2,45 meter. Dat zagen we ook in de demo.' },
]
</script>

<!--
UITLEG stap 2 en CONTROLE 4 (0:18 tot 0:23). Doel 2. Eén klik per denkstap; ik zeg de zin op de slide hardop en de klas zegt mee vanaf klik 6. Ik loop de code regel voor regel na en zeg de waarden van plaats en snelheid hardop. Haakt iemand af, dan laat ik de tabel van opdracht 1a weer zien en ga ik een klik terug. Twee toestanden: plaats en snelheid.
Bij klik 1 tot 3: de instellingen, de tijdstap volgt uit het aantal stappen. Bij klik 4 en 5: de twee toestanden. Wisbordvraag na klik 5 (controle 4, doel 2): "Is g = 9.8 een toestand van dit model, ja of nee?" Goed is nee: g blijft gelijk, alleen plaats en snelheid veranderen elke ronde. Bij klik 6 tot 8: ronde 1. Bij klik 9 tot 11: ronde 2. Bij klik 12: de uitvoer.
Per klik zeg ik: "De zwaartekracht, 9,8, een instelling." "Twee stappen in 1 seconde." "De tijdstap is 1 gedeeld door 2." "De bal is nog niet gevallen." "De snelheid is 0." "Ronde 1 van 2." "Eerst de plaats: 0 keer 0,5 is 0." "Dan de snelheid: 0 plus 9,8 keer 0,5 is 4,9." "Ronde 2." "De plaats: 4,9 keer 0,5 is 2,45." "De snelheid: 4,9 plus 4,9 is 9,8." "Gevallen na 1 seconde: 2,45 meter."
Bij klik 7 vraag ik: "Welke snelheid gebruik ik, de oude of de nieuwe?" De oude, die van het begin van de stap.
Waarom dt = 1 / stappen en niet steeds 0.1 optellen: kommagetallen zijn niet precies (C4.3), na tien keer 0.1 optellen is het resultaat niet precies 1. Zo vermijden we dat.
In Python staat in het geheugen 2.45 en print(round(plaats, 2)) toont 2.45. Bij 10 stappen komt 4.410000000000001 uit; round maakt er 4.41 van.
-->

---
clicks: 1
---

# Nu g = 10: wat geldt na ronde 2?

`stappen = 2`, dus `dt = 0.5`. Geef plaats en snelheid.

<Keuze :opties="['0 en 5', '2,5 en 10', '7,5 en 10', '2,5 en 5']" :goed="1" />

<!--
CONTROLE 5 (0:23 tot 0:24). Doel 2. Alle wisbordjes gaan tegelijk omhoog.
Hetzelfde programma, nu met g = 10 en 2 stappen. Goed is B: plaats 2,5 en snelheid 10.
Wie A kiest, geeft de waarden na ronde 1 (plaats 0, snelheid 5). Wie C kiest, rekent de plaats met de nieuwe snelheid (2,5 en daarna 2,5 plus 5 is 7,5): de volgorde is verkeerd. Wie D kiest, heeft de snelheid van ronde 1 genomen.
Heeft minder dan 80% het goed, dan laat ik slide 9 nog eens zien, klik 6 tot en met 11, en zeg ik de twee vakjes hardop.
-->

---
layout: statement
build: words
---

# Reken met de waarden van het <Marker>begin</Marker> van de stap

<!--
UITLEG stap 3 (0:24 tot 0:26). Eén nieuw idee: de volgorde in de stap. Alle nieuwe waarden hangen af van de toestand aan het begin van de stap. Daarom eerst de plaats (oude snelheid), dan pas de snelheid.
Als je de regels omdraait, gebruik je de nieuwe snelheid voor de afstand: de bal valt dan te ver. Dat is een andere simulatie, met een ander antwoord. De volgende slide laat het zien.
Dit is de modelregel (R1.2) van dit model, nu met twee delen: plaats en snelheid. Ik zeg erbij dat je de volgorde zelf kiest en die keuze moet kunnen verantwoorden. Hier kiezen we de volgorde die bij de regels van slide 3 hoort.
-->

---
clicks: 1
---

# Wat print dit programma met stappen = 1?

<div class="regel-vraag">
<div>

```python {lines:true}
g = 9.8
stappen = 1
dt = 1 / stappen
plaats = 0
snelheid = 0
for stap in range(stappen):
    snelheid = snelheid + g * dt
    plaats = plaats + snelheid * dt
print(round(plaats, 2))
```

</div>
<div>

<Keuze :opties="['0', '4.9', '9.8', '19.6']" :goed="2" />

</div>
</div>

<style>
.regel-vraag { display: grid; grid-template-columns: 560px 1fr; gap: 28px; align-items: start; }
.regel-vraag .slidev-code { font-size: 16px !important; }
.slidev-layout .regel-vraag ol.keuze { grid-template-columns: 1fr; margin-top: 8px; }
</style>

<!--
CONTROLE 6 (0:26 tot 0:27). Doel 2. De twee regels in de lus zijn omgedraaid. Alle wisbordjes gaan tegelijk omhoog.
Goed is C: de snelheid wordt eerst 9,8 en dan valt de bal 9,8 maal 1 is 9,8 meter. De echte afstand is 4,9: het gewone programma geeft 0 (te laag), dit geeft 9,8 (te hoog).
Wie A kiest, rekent met het gewone programma. Wie B kiest, rekent het gemiddelde: dat is precies goed, maar de computer middelt niet. Wie D kiest, telt de snelheid twee keer.
Heeft minder dan 80% het goed, dan reken ik het samen door met de twee vakjes plaats en snelheid.
-->

---
clicks: 1
---

# Je wilt stappen van 0,001 seconde. Wat verander je?

<div class="regel-vraag">
<div>

```python {lines:true}
g = 9.8
stappen = 10
dt = 1 / stappen
plaats = 0
snelheid = 0
for stap in range(stappen):
    plaats = plaats + snelheid * dt
    snelheid = snelheid + g * dt
print(round(plaats, 2))
```

</div>
<div>

<Keuze :opties="['dt = 0.001', 'g = 0.001', 'range(0.001)', 'stappen = 1000']" :goed="3" />

</div>
</div>

<style>
.regel-vraag { display: grid; grid-template-columns: 560px 1fr; gap: 28px; align-items: start; }
.regel-vraag .slidev-code { font-size: 16px !important; }
.slidev-layout .regel-vraag ol.keuze { grid-template-columns: 1fr; margin-top: 8px; }
</style>

<!--
CONTROLE 7 (0:27 tot 0:29). Doel 3. Alle wisbordjes gaan tegelijk omhoog.
Goed is D: 1000 stappen van 0,001 seconde. Dan volgt dt = 1 gedeeld door 1000 vanzelf uit regel 3.
Wie A kiest, past alleen de tijdstap aan: de lus blijft 10 keer draaien en de bal valt maar 0,01 seconde. Wie B kiest, verandert de zwaartekracht. Wie C kiest, krijgt een foutmelding: range wil een geheel getal. (Python 3.11+: TypeError: 'float' object cannot be interpreted as an integer.)
Heeft minder dan 80% het goed, dan ga ik terug naar slide 9, klik 2 en 3, en vraag ik: waar komt de tijdstap vandaan?
-->

---
class: code-compact
clicks: 3
---

# Samen: een bal op de maan

`g = 1.6` en `stappen = 4`, dus tijdstap 0,25 seconde.

<Voorspel :rijen="[
  { code: 'na stap 1: plaats', uit: '0', bij: 'ik doe' },
  { code: 'na stap 2: plaats', uit: '0,1', bij: 'wij doen' },
  { code: 'na stap 3: plaats', uit: '0,3', bij: 'jij doet' },
]" :breed="340" />

<!--
BEGELEIDE INOEFENING en CONTROLE 8 (0:29 tot 0:34). Doel 2. Werkblad opdracht 1c: de tabel voor de maan.
Snelheid na elke stap: 0,4, 0,8, 1,2, 1,6 (elke stap erbij: 1,6 keer 0,25 is 0,4).
Ik doe: stap 1. "Plaats: oude snelheid 0 keer 0,25 is 0. Daarna de snelheid: 0 plus 0,4." Dan klik ik (klik 1).
Wij doen: stap 2 in tweetallen. Plaats is 0 plus 0,4 keer 0,25 is 0,1. Snelheid 0,8. Dan klik ik (klik 2).
Jij doet: stap 3 alleen. Plaats is 0,1 plus 0,8 keer 0,25 is 0,3. Snelheid 1,2. Iedereen zet het getal op het wisbordje en houdt het tegelijk omhoog (CONTROLE 8). Dan klik ik (klik 3).
Veelgemaakte fouten: 0,4 of 0,6 (de leerling gebruikt de nieuwe snelheid voor de plaats: 0,1 + 1,2 maal 0,25 is 0,4), 1,2 (de snelheid in plaats van de plaats).
Heeft minder dan 80% het goed, dan doe ik stap 3 klassikaal, met een tabel met vier kolommen (stap, plaats, snelheid).
Eindresultaat na stap 4: 0,6 meter. Echt: 0,8. Dezelfde fout als op de aarde.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 1 afmaken, 2 en 3
- Vwo: 1 afmaken, 2, 4a, 4c, 4d
- Twee minuten alleen. Vast? Hint, buur, docent
- Klaar? Havo 4c en 4d, vwo 3 en 4b

Thuis havo: 5. Thuis vwo: 3, 4b en 5.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Begin pas als controle 8 voor ongeveer 80% goed ging; anders doe ik eerst opdracht 1 klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint achter op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; opdracht 5 doe je thuis) en klaar (havo 4c en 4d, vwo opdracht 3 en 4b).
Wie bij controle 8 onder de 80% bleef, werkt eerst met mij aan opdracht 1c. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?". De les kan helemaal op papier met een rekenmachine; opdracht 5 (Python) is huiswerk, omdat het opstarten van de computer anders de tijd opeet.
Opdracht 6 vraagt een computer en is extra voor thuis.
-->

---

# Wat neem je mee uit deze les?

1. De tijdstap wordt 10 keer kleiner. Stappen en fout?
2. `g = 1.6`, 2 stappen in 1 seconde. Plaats na stap 2?
3. Een programma begint met `stappen = 10` en `dt = 1 / stappen`. Wat verander je voor stappen van 0,01 s?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Ze schrijven het op een briefje met hun naam en leveren dat bij de deur in.
Antwoorden: 1. Tien keer zoveel stappen, ongeveer tien keer kleinere fout. 2. Snelheid na stap 1: 1,6 maal 0,5 is 0,8; plaats na stap 1 is 0; plaats na stap 2 is 0 plus 0,8 maal 0,5 is 0,4. 3. stappen = 100.
Doel 1 is vraag 1, doel 2 vraag 2, doel 3 vraag 3. Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan reken ik aan het begin van R1.4 eerst één stap van de maan op het bord voor.
-->

---
layout: end
---

# Wat als het toeval meespeelt?

Volgende les: toeval in een model

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op R1.4. "Onze bal valt elke keer precies hetzelfde. Een vis, een deeltje of een mens doet dat niet altijd. Volgende les: toeval in een model."
-->
