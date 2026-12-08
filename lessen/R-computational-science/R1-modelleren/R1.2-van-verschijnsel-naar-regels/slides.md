---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R1.2 Van verschijnsel naar regels"
info: Informatica havo/vwo, keuzethema R Computational science, subdomein R1 Modelleren.
layout: cover
transition: slide-left
---

# Van meting naar regel

Een kopje thee koelt af

<!--
Les R1.2. Vorige les: R1.1 Waarom zou je de werkelijkheid nabouwen? Volgende les: R1.3 Stap voor stap in de tijd.
Klaarleggen: wisbordjes en stiften, werkblad R1.2 (één per leerling), exit-tickets, rekenmachine of telefoon-rekenmachine.
-->

---
clicks: 1
---

# Wat is een model?

<Keuze :opties="['Een kleine kopie van een ding', 'Een nagebouwd stukje werkelijkheid met alleen wat je vraag nodig heeft', 'Een programma dat de waarheid voorspelt', 'Een tabel met metingen']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit R1.1. Iedereen schrijft een letter op het wisbordje, op mijn teken tegelijk omhoog. Daarna klikken.
Goed is B. Wie A kiest, denkt aan een maquette. Wie C kiest, denkt dat een simulatie de toekomst kent: het model is zo goed als zijn aannames. Wie D kiest, verwart model met metingen: die gebruiken we vandaag juist om het model te maken.
Vervolgvraag, mondeling: "Wat stond in de vijver bovenaan het programma?" Instellingen. Vandaag vragen we: waar komt de som zelf vandaan?
Tweede vraag mondeling, uit D1.8, aan een leerling die ik met een naamstokje kies: "Hoe vaak draait een for-lus met range(6)?" (zes keer). Een tweede leerling herhaalt het antwoord. Ik heb dat straks nodig bij de lus met zes stappen.
-->

---

# Hoe warm is de thee na 30 minuten?

| minuten | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| graden | 80 | 74 | 69 | 64 | 59 | 55 | ? |

De kamer is 20 graden.

<!--
ONTDEKKEN (0:03 tot 0:06). Een kopje thee, elke 5 minuten gemeten met een thermometer. De getallen zijn verzonnen maar realistisch.
Iedereen schrijft een getal op het wisbordje voor 30 minuten en zegt in tweetallen hoe hij eraan komt. Ik tel niet wie gelijk heeft.
Waarschijnlijke antwoorden: 50 (elke stap 5 graden) of 51 of 52 (de daling wordt kleiner). Vraag: "Waarom niet gewoon steeds 5 eraf?" De dalingen zijn 6, 5, 5, 5, 4: niet gelijk.
Ik zeg nog niets over modellen of regels. Het antwoord op 30 minuten bewaar ik voor slide 12.
-->

---
clicks: 4
---

# Waar zit het patroon?

<Afkoeling />

<!--
ONTDEKKEN (0:06 tot 0:11). Eén klik per kolom. Elke klik eerst vragen, dan klikken.
Klik 1: de daling per stap. 6, 5, 5, 5, 4. Vraag: "Wordt de daling groter of kleiner? Waarom zou dat zijn?" Een warmer kopje geeft meer warmte af.
Klik 2: het verschil met de kamer, begin van de stap min 20. 60, 54, 49, 44, 39. Vraag: "Welke twee kolommen lijken op elkaar?" Daling en verschil gaan allebei omlaag.
Klik 3: daling gedeeld door verschil. 0,10, 0,09, 0,10, 0,11, 0,10. Vraag: "Wat valt je op?" Steeds ongeveer 0,1. Metingen zijn afgerond op hele graden, dus 0,09 en 0,11 horen erbij.
Klik 4: de gele cirkels zijn wat je krijgt als je steeds 10% van het verschil laat afgaan. De punten vallen er bijna op.
Waarop de klas let: welke twee kolommen op elkaar lijken. Na klik 3 verklaart een leerling waarom het steeds ongeveer 0,1 is.
Hint voor wie vastloopt: eerst de daling, dan "waar zou die van afhangen?", dan delen.
-->

---
layout: statement
build: words
---

# Per stap daalt de thee <Marker>10%</Marker> van het verschil

<!--
BEGRIPPEN (0:11 tot 0:12). De ontdekking in één zin, uit de leerlingen zelf. "Niet de temperatuur zelf, maar het verschil met de kamer bepaalt hoeveel het daalt."
Een verschijnsel (de thee koelt af) is nu omgezet in een regel. Dat is vandaag het doel: van meting naar regel.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Factor berekenen uit daling en verschil
- Toestand en modelregel noemen
- Narekenen: temp na één stap

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na de ontdekking: de klas heeft net zelf een regel uit metingen gehaald.
Waarom dit ertoe doet: elk model in dit thema, van een epidemie tot een weermodel, begint met een regel die iemand uit metingen of uit natuurwetten heeft gehaald.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Controle: doel 1 bij controle 5, doel 2 bij controle 1, 2 en 4, doel 3 bij controle 3. Alle drie staan ze in het exit-ticket.
-->

---
clicks: 1
---

# De <Marker>toestand</Marker> is wat verandert

<RegelDelen fase="toestand" />

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw woord: toestand. Eerst de regel zonder kleur. Vraag: "Welk getal in deze regel verandert na elke stap?" Dan klikken.
De temperatuur is de toestand: het getal dat je bijhoudt. In R1.1 was dat het aantal vissen.
De regel zelf is code: temp = temp - factor * (temp - kamer). Lees hem voor als zin: "De nieuwe temperatuur is de oude temperatuur, min de factor keer het verschil met de kamer."
Niet erbij: meer dan één toestand tegelijk (dat komt in R1.3).
-->

---
clicks: 2
---

# De <Marker>modelregel</Marker> zegt hoe de toestand verandert

<RegelDelen fase="modelregel" />

<!--
UITLEG stap 2 (0:15 tot 0:17). Eén nieuw woord: modelregel. Let op: het woord "regel" betekent bij code een regel in je programma. Hier bedoel ik de regel van het model; die staat toevallig in één regel code.
Klik 1: factor en kamer zijn vast: instellingen, bekend uit R1.1. Zeg: "Dit zijn de getallen die je kunt kiezen."
Klik 2: de hele regel is de modelregel: hoe de toestand in één stap van oud naar nieuw gaat.
Ik zeg erbij: toestand, instellingen en modelregel samen zijn het model van de thee. Meer heeft dit model niet.
-->

---
clicks: 1
---

# Kopje van 40 graden. Hoeveel daalt het per stap?

Kamer 20 graden, factor 0,1.

<Keuze :opties="['0,1', '4', '2', '20']" :goed="2" />

<!--
CONTROLE 1 (0:17 tot 0:19). Doel 2. Wisbordjes, tegelijk omhoog.
Goed is C: de daling is factor keer het verschil, 0,1 keer (40 min 20) is 2. Het nieuwe getal is dan 38.
Wie A kiest, geeft alleen de factor. Wie B kiest, rekent 10% van 40: de factor hoort bij het verschil met de kamer, niet bij de temperatuur. Wie D kiest, geeft het verschil zelf.
Minder dan 80% goed: slide 8, de regel nog een keer als zin, en één voorbeeld op het bord met een kopje van 30 graden (daling 1).
-->

---
clicks: 1
---

# Een dunne mok koelt sneller af. Wat verander je?

<Keuze :opties="['De factor wordt groter', 'De kamer wordt kouder', 'De modelregel wordt een andere som', 'De begintemperatuur wordt lager']" :goed="0" />

<!--
CONTROLE 2 (0:19 tot 0:20). Doel 2. Wisbordjes, tegelijk omhoog, daarna klikken.
Goed is A: dezelfde modelregel, een andere instelling. De dunne mok geeft warmte sneller af, dus een grotere factor.
Wie B kiest, verwart de kamer met de mok. Wie C kiest, past het model aan in plaats van de instelling: R1.1, controle 2. Wie D kiest, past het begin aan, dat verandert de snelheid niet.
Daarna op slide 11 zien we het effect.
-->

---

# Welke factor past bij de metingen?

<ModelLijn />

<!--
UITLEG stap 3 (0:20 tot 0:22). Bedien deze slide in het venster dat de klas ziet. Eerst voorspellen, dan klikken.
De punten zijn dertien metingen tot 60 minuten, de gele lijn is het model. Begin op 0,1: de lijn gaat vrijwel door alle punten. Na 60 minuten 37 graden, gemeten ook 37.
Waarop de klas let: of de gele lijn door de punten gaat. Een leerling verklaart waarom de lijn bij 0,2 te snel zakt.
Klik 0,2: de dunne mok. De lijn zakt veel te snel (24 graden na een uur). Klik 0,05: te langzaam (52 graden).
Vraag: "Welke factor past?" 0,1. Bij 35 minuten is de meting 48 en het model 49: of dat goed genoeg is, onderzoeken we later in dit thema, niet vandaag.
Zeg: "De factor kun je dus aflezen uit metingen. Dat deden we net met de kolom daling gedeeld door verschil."
-->

---
class: code-compact
clicks: 8
---

# Nu in Python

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
const code = `temp = 80
kamer = 20
factor = 0.1
for stap in range(1, 7):
    temp = temp - factor * (temp - kamer)
    print(stap * 5, round(temp))`
const stappen = [
  { regel: 1, vars: { temp: 80 }, zeg: 'De toestand begint op 80 graden.' },
  { regel: 2, vars: { kamer: 20 }, zeg: 'De kamer is 20 graden.' },
  { regel: 3, vars: { factor: 0.1 }, zeg: 'De factor is 0,1: dat vonden we in de tabel.' },
  { regel: 4, vars: { stap: 1 }, zeg: 'Stap 1 van 6. Elke stap is 5 minuten.' },
  { regel: 5, vars: { temp: 74.0 }, zeg: 'De modelregel: 80 min 0,1 keer 60 is 74.' },
  { regel: 6, uit: '5 74', zeg: 'Minuten en afgeronde temperatuur: 5 minuten, 74 graden.' },
  { regel: 5, vars: { stap: 2, temp: 68.6 }, zeg: 'Stap 2: dezelfde regel, nu vanaf 74. Dat geeft 68,6.' },
  { regel: 6, vars: { stap: 6, temp: 51.89 }, uit: '10 69\n15 64\n20 59\n25 55\n30 52', zeg: 'Zo door tot stap 6: na 30 minuten 52 graden.' },
]
</script>

<!--
UITLEG stap 4 (0:22 tot 0:26). Doel 3. Eén klik per denkstap; ik zeg de zin op de slide hardop. Ik loop de code regel voor regel na en zeg de waarden hardop. Haakt iemand af, dan laat ik de tabel van slide 4 terugkomen en ga ik een klik terug.
Klik 1 tot 3: de toestand en de twee instellingen, drie vakjes. Klik 4: de lus, stap 1. Klik 5: de modelregel, dezelfde zin als net. Klik 6: de uitvoer, 5 minuten en 74 graden.
Klik 7: tweede stap, 68,6 in het geheugen. Klik 8: de rest in één keer. Het geheugen toont 51.89: Python bewaart meer cijfers.
Terug naar slide 3: "Wie had 52 voorspeld?" De meting zegt 52. Het model komt bij elke meting tot en met 30 minuten op dezelfde hele graden uit.
Bewust niet: de stapgrootte veranderen (R1.3), het afrondverschil van kommagetallen uitleggen (C4.3: 0.1 is niet precies in bits; round() ruimt de uitvoer op).
-->

---
clicks: 1
---

# Wat is temp na één stap?

`temp = 60`, `kamer = 20`, `factor = 0.5`

<Keuze :opties="['30', '40', '50', '20']" :goed="1" />

<!--
CONTROLE 3 (0:26 tot 0:27). Doel 3. Wisbordjes, tegelijk omhoog. Alleen de regel temp = temp - factor * (temp - kamer).
Goed is B: 60 min 0,5 keer 40 is 40. Wie A kiest, deelt 60 door 2: de factor hoort bij het verschil, niet bij de temperatuur. Wie C kiest, trekt 0,5 keer 20 af in plaats van 0,5 keer 40: het verschil is 60 min 20, niet 20. Wie D kiest, geeft de daling (20) in plaats van het nieuwe getal.
Minder dan 80% goed: de som in drie stappen op het bord: verschil, daling, nieuw getal.
-->

---
clicks: 1
---

# Een emmer lekt 10% van het water per minuut

Welke modelregel past?

<Keuze :opties="['water = water - 0.1', 'water = 0.1 * water', 'water = water - 10', 'water = water - 0.1 * water']" :goed="3" />

<!--
CONTROLE 4 (0:27 tot 0:29). Doel 2. Wisbordjes, tegelijk omhoog. Nieuw verschijnsel, dezelfde bouw: de daling hangt af van de toestand zelf (er is geen kamer).
Goed is D: elke minuut gaat 10% van wat erin zit weg. De toestand is het water.
Wie A kiest, trekt 0,1 liter af: een vaste hoeveelheid, niet 10%. Wie B kiest, houdt alleen 10% over: dan is 90% weg. Wie C kiest, trekt 10 liter af, ook een vaste hoeveelheid.
Vraag erbij: "Wat is hier de toestand, wat is de instelling?" Het water, en de 0,1.
Minder dan 80% goed: terug naar slide 8; schrijf de zin "nieuw is oud min 10% van oud" en vul de code in.
-->

---
clicks: 3
---

# Samen: welke factor hoort bij deze chocolademelk?

Begin 70 graden, kamer 20 graden. Gemeten: 70, 60, 52, 46, 41.

<Voorspel :rijen="[
  { code: 'stap 1: 10 : 50', uit: '0,20', bij: 'ik doe' },
  { code: 'stap 2: 8 : 40', uit: '0,20', bij: 'wij doen' },
  { code: 'stap 3: 6 : 32', uit: '0,19', bij: 'jij doet' },
]" :breed="300" />

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:29 tot 0:34). Doel 1. Werkblad opdracht 1: de tabel invullen.
Ik doe: stap 1. "70 naar 60: daling 10. Verschil met de kamer vóór de stap: 70 min 20 is 50. 10 gedeeld door 50 is 0,20." Klik 1.
Wij doen: stap 2 in tweetallen. 60 naar 52: daling 8, verschil 40, dat is 0,20. Klik 2.
Jij doet: stap 3 alleen. 52 naar 46: daling 6, verschil 32. Getal op het wisbordje, tegelijk omhoog (6 : 32 = 0,1875, afgerond 0,19). Klik 3. Alles tussen 0,18 en 0,20 is goed.
Conclusie: de factor is ongeveer 0,2.
Fouten: 0,13 of 0,12 (het verschil na de stap gebruikt: 46 min 20 is 26 is 0,23, of 52 in plaats van 32), 6 (niet gedeeld). Vraag: "Welk verschil: vóór of na de stap?" Vóór.
Minder dan 80% goed: stap 3 klassikaal met de tabelkolommen van slide 4.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 2a tot 2c, 3a tot 3c
- Vwo: 2a tot 2d
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Eerst opdracht 1 afmaken. Klaar? Opdracht 6. Thuis: opdracht 5.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:44). Begin pas als controle 5 voor ongeveer 80% goed ging; anders maak ik eerst opdracht 1 af en doe ik 2a klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; opdracht 5 doe je thuis) en klaar (opdracht 6).
Wie bij controle 5 onder de balk bleef, werkt eerst met mij aan opdracht 1. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?". Alles in de les kan op papier met een rekenmachine; opdracht 5 (Python) is huiswerk, net als opdracht 3d, en voor vwo 3 en 4.
Klaar? Opdracht 6.
-->

---

# Laat zien wat je meeneemt

1. Daling 3, verschil 30. Wat is de factor?
2. Noem de toestand en de modelregel van de thee
3. Wat doet `temp = temp - 0.2 * (temp - 20)` bij temp = 50?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:44 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1. 3 : 30 = 0,1. 2. Toestand: de temperatuur van de thee. Modelregel: nieuwe temperatuur is oude temperatuur min factor keer verschil met de kamer. 3. 50 min 0,2 keer 30 is 44.
Doel 1 is vraag 1, doel 2 vraag 2, doel 3 vraag 3. Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 1, dan reken ik aan het begin van R1.3 eerst een factor op het bord voor.
-->

---
layout: end
---

# Hoe groot mag een stap zijn?

Volgende les: stap voor stap in de tijd

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op R1.3. "Onze stap was 5 minuten. Wat gebeurt er met het antwoord als je stappen van 1 minuut neemt, of van een halfuur? Volgende les onderzoeken we dat, met een vallende bal."
-->
