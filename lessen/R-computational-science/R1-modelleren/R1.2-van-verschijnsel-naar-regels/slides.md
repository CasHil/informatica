---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R1.2 Een model maken: van metingen naar regels"
info: Informatica havo/vwo, keuzethema R Computational science, subdomein R1 Modelleren.
layout: cover
---

# Een model maken

Hoe warm is je thee over een half uur?

<!--
Les R1.2. Vorige les: R1.1 Modellen en simulaties: de werkelijkheid nabouwen Volgende les: R1.3 Een model laten lopen: stap voor stap in de tijd.
Ik leg klaar: wisbordjes en stiften, werkblad R1.2 (één per leerling), exit-tickets, rekenmachine of telefoon-rekenmachine.
-->

---
clicks: 1
---

# Wat is een model?

<Keuze :opties="['Een kleine kopie van een ding', 'Een nagebouwd stukje werkelijkheid met alleen wat je vraag nodig heeft', 'Een programma dat de waarheid voorspelt', 'Een tabel met metingen']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit R1.1. Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B. Wie A kiest, denkt aan een maquette. Wie C kiest, denkt dat een simulatie de toekomst kent: het model is zo goed als zijn aannames. Wie D kiest, verwart model met metingen: die gebruiken we vandaag juist om het model te maken.
Vervolgvraag, mondeling: "Wat stond in de vijver bovenaan het programma?" Instellingen. Vandaag vragen we: waar komt de som zelf vandaan?
Tweede vraag mondeling, uit D1.8, aan een leerling die ik met een naamstokje kies: "Hoe vaak draait een for-lus met range(6)?" (zes keer). Een tweede leerling herhaalt het antwoord. Ik heb dat straks nodig bij de lus met zes stappen.
-->

---

# Hoe warm is de thee na 30 minuten?

| minuten | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| graden | 80 | 74 | 69 | 64 | 59 | 55 | ? |

De kamer is 20 graden. Schrijf een getal op.

<!--
ONTDEKKEN (0:03 tot 0:06). Een kopje thee, elke 5 minuten gemeten met een thermometer.
Iedereen schrijft een getal op het wisbordje voor 30 minuten en zegt in tweetallen hoe hij eraan komt. Ik tel niet wie gelijk heeft.
Waarschijnlijke antwoorden: 50 (elke stap 5 graden) of 51 of 52 (de daling wordt kleiner). Ik vraag: "Waarom niet gewoon steeds 5 eraf?" De dalingen zijn 6, 5, 5, 5, 4: niet gelijk.
Ik zeg nog niets over modellen of regels. Het antwoord op 30 minuten bewaar ik voor slide 11.
-->

---
clicks: 4
---

# Waar zit het patroon?

Welke kolommen lijken op elkaar?

<Afkoeling />

<!--
ONTDEKKEN (0:06 tot 0:11). Eén klik per kolom. Bij elke klik stel ik eerst een vraag, dan klik ik.
Bij klik 1: de daling per stap. 6, 5, 5, 5, 4. Ik vraag: "Wordt de daling groter of kleiner? Waarom zou dat zijn?" Een warmer kopje geeft meer warmte af.
Bij klik 2: het verschil met de kamer, begin van de stap min 20. 60, 54, 49, 44, 39. Ik vraag: "Welke twee kolommen lijken op elkaar?" Daling en verschil gaan allebei omlaag.
Bij klik 3: daling gedeeld door verschil. 0,10, 0,09, 0,10, 0,11, 0,10. Ik vraag: "Wat valt je op?" Steeds ongeveer 0,1. Metingen zijn afgerond op hele graden, dus 0,09 en 0,11 horen erbij.
Bij klik 4: de blauwe cirkels zijn wat je krijgt als je steeds 10% van het verschil laat afgaan. De punten vallen er bijna op.
De klas let hierop: welke twee kolommen op elkaar lijken. Na klik 3 verklaart een leerling waarom het steeds ongeveer 0,1 is.
Hint voor wie vastloopt: eerst de daling, dan "waar zou die van afhangen?", dan delen.
-->

---
layout: statement
build: words
---

# De temperatuur daalt per stap met <Marker>10%</Marker> van het verschil

<!--
BEGRIPPEN (0:11 tot 0:12). De ontdekking in één zin, uit de leerlingen zelf. "Niet de temperatuur zelf, maar het verschil met de kamer bepaalt hoeveel het daalt."
Een verschijnsel (de thee koelt af) is nu omgezet in een regel. Dat is vandaag het doel: van meting naar regel.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De factor uit daling en verschil berekenen
- Toestand en modelregel noemen
- De temperatuur na één stap narekenen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na de ontdekking: de klas heeft net zelf een regel uit metingen gehaald.
Waarom dit ertoe doet: elk model in dit thema, van een epidemie tot een weermodel, begint met een regel die iemand uit metingen of uit natuurwetten heeft gehaald.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Controle: doel 1 bij controle 6, doel 2 bij controle 1, 2, 3 en 5, doel 3 bij controle 4. Alle drie staan ze in het exit-ticket.
-->

---
clicks: 1
---

# De <Marker>toestand</Marker> is wat verandert

<RegelDelen fase="toestand" />

<!--
UITLEG stap 1 en CONTROLE 1 (0:13 tot 0:15). Eén nieuw woord: toestand. Eerst laat ik de regel zonder kleur zien. Ik vraag: "Welk getal in deze regel verandert na elke stap?" Dan klik ik.
De temperatuur is de toestand: het getal dat je bijhoudt. In R1.1 was dat het aantal vissen.
De regel zelf is code: temp = temp - factor * (temp - kamer). Ik lees hem voor als zin: "De nieuwe temperatuur is de oude temperatuur, min de factor keer het verschil met de kamer."
Wisbordvraag (controle 1, doel 2): "Een fles water loopt leeg door een gaatje. Is de grootte van het gaatje de toestand, ja of nee?" Goed is nee: het gaatje blijft gelijk, de hoeveelheid water in de fles is de toestand.
Dat doe ik hier niet: meer dan één toestand tegelijk (dat komt in R1.3).
-->

---
clicks: 2
---

# De <Marker>modelregel</Marker> zegt hoe de toestand verandert

<RegelDelen fase="modelregel" />

<!--
UITLEG stap 2 (0:15 tot 0:17). Eén nieuw woord: modelregel. Let op: het woord "regel" betekent bij code een regel in je programma. Hier bedoel ik de regel van het model; die staat toevallig in één regel code.
Bij klik 1: factor en kamer zijn vast: instellingen, bekend uit R1.1. Ik zeg: "Dit zijn de getallen die je kunt kiezen."
Bij klik 2: de hele regel is de modelregel: hoe de toestand in één stap van oud naar nieuw gaat.
Ik zeg erbij: toestand, instellingen en modelregel samen zijn het model van de thee. Meer heeft dit model niet.
-->

---
clicks: 1
---

# Kopje van 40 graden. Hoeveel daalt het in de volgende stap?

De kamer is 20 graden en de factor is 0,1.

<Keuze :opties="['0,1', '4', '2', '20']" :goed="2" />

<!--
CONTROLE 2 (0:17 tot 0:19). Doel 2. Alle wisbordjes gaan tegelijk omhoog.
Goed is C: de daling is factor keer het verschil, 0,1 keer (40 min 20) is 2. Het nieuwe getal is dan 38.
Wie A kiest, geeft alleen de factor. Wie B kiest, rekent 10% van 40: de factor hoort bij het verschil met de kamer, niet bij de temperatuur. Wie D kiest, geeft het verschil zelf.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 8, zeg ik de regel nog een keer als zin en reken ik één voorbeeld op het bord uit met een kopje van 30 graden (daling 1).
-->

---
clicks: 1
---

# Een dunne mok koelt sneller af. Wat verander je?

<Keuze :opties="['De factor wordt groter', 'De kamer wordt kouder', 'De modelregel wordt een andere som', 'De begintemperatuur wordt lager']" :goed="0" />

<!--
CONTROLE 3 (0:19 tot 0:20). Doel 2. Alle wisbordjes gaan tegelijk omhoog, daarna klik ik.
Goed is A: dezelfde modelregel, een andere instelling. De dunne mok geeft warmte sneller af, dus een grotere factor.
Wie B kiest, verwart de kamer met de mok. Wie C kiest, past het model aan in plaats van de instelling (zie R1.1). Wie D kiest, past het begin aan: de eerste daling wordt dan kleiner, maar de factor blijft gelijk, dus de dunne mok is niet nagebootst.
Daarna op slide 11 zien we het effect.
-->

---

# Welke factor past bij de metingen?

<ModelLijn />

<!--
UITLEG stap 3 (0:20 tot 0:22). Ik bedien deze slide in het venster dat de klas ziet. Eerst voorspelt de klas, dan klik ik.
De punten zijn dertien metingen tot 60 minuten, de blauwe lijn is het model. Ik begin op 0,1: de lijn gaat vrijwel door alle punten. Na 60 minuten 37 graden, gemeten ook 37.
De klas let hierop: of de blauwe lijn door de punten gaat. Een leerling verklaart waarom de lijn bij 0,2 te snel zakt.
Ik klik op 0,2: de dunne mok. De lijn zakt veel te snel (24 graden na een uur). Dan klik ik op 0,05: de lijn zakt te langzaam (52 graden).
Ik vraag: "Welke factor past?" 0,1. Bij 35 minuten is de meting 48 en het model 49: of dat goed genoeg is, onderzoeken we later in dit thema, niet vandaag.
Dan ga ik terug naar slide 3 en vraag ik: "Wie had 52 voorspeld?" De meting bij 30 minuten is 52. Het model komt bij elke meting tot en met 30 minuten op dezelfde hele graden uit.
Ik zeg: "De factor kun je dus aflezen uit metingen. Dat deden we net met de kolom daling gedeeld door verschil."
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
UITLEG stap 4 (0:22 tot 0:26). Doel 3. Eén klik per denkstap; ik zeg de zin op de slide hardop. Ik loop de code regel voor regel na en zeg de waarden hardop. Haakt iemand af, dan laat ik de tabel van slide 4 weer zien en ga ik een klik terug.
Bij klik 1 tot 3: de toestand en de twee instellingen, drie vakjes. Bij klik 4: de lus, stap 1. Bij klik 5: de modelregel, dezelfde zin als net. Bij klik 6: de uitvoer, 5 minuten en 74 graden.
Per klik zeg ik: "De toestand begint op 80 graden." "De kamer is 20 graden, een instelling." "De factor is 0,1, uit de tabel." "Stap 1 van 6, elke stap is 5 minuten." "80 min 0,1 keer 60 is 74." "Laat zien: 5 minuten, 74 graden." "Dezelfde regel, nu vanaf 74: 68,6." "Zo door tot stap 6: 52 graden."
Bij klik 7: tweede stap, 68,6 in het geheugen. Bij klik 8: de rest in één keer. Het geheugen toont 51.89: Python bewaart meer cijfers.
Dat doe ik nog niet: de stapgrootte veranderen (R1.3), het afrondverschil van kommagetallen uitleggen (C4.3: 0.1 is niet precies in bits; round() ruimt de uitvoer op).
-->

---
clicks: 1
---

# Wat is temp na één stap?

`temp = 60`, `kamer = 20`, `factor = 0.5`

<Keuze :opties="['30', '40', '50', '20']" :goed="1" />

<!--
CONTROLE 4 (0:26 tot 0:27). Doel 3. Alle wisbordjes gaan tegelijk omhoog. Het gaat alleen om de regel temp = temp - factor * (temp - kamer).
Goed is B: 60 min 0,5 keer 40 is 40. Wie A kiest, deelt 60 door 2: de factor hoort bij het verschil, niet bij de temperatuur. Wie C kiest, trekt 0,5 keer 20 af in plaats van 0,5 keer 40: het verschil is 60 min 20, niet 20. Wie D kiest, geeft de daling (20) in plaats van het nieuwe getal.
Heeft minder dan 80% het goed, dan reken ik de som in drie stappen op het bord uit: verschil, daling, nieuw getal.
-->

---
clicks: 1
---

# Een emmer lekt 10% van het water per minuut

Welke modelregel past?

<Keuze :opties="['water = water - 0.1', 'water = 0.1 * water', 'water = water - 10', '<span class=whitespace-nowrap>water = water - 0.1 * water</span>']" :goed="3" />

<!--
CONTROLE 5 (0:27 tot 0:29). Doel 2. Alle wisbordjes gaan tegelijk omhoog. Nieuw verschijnsel, dezelfde bouw: de daling hangt af van de toestand zelf (er is geen kamer).
Goed is D: elke minuut gaat 10% van wat erin zit weg. De toestand is het water.
Wie A kiest, trekt 0,1 liter af: een vaste hoeveelheid, niet 10%. Wie B kiest, houdt alleen 10% over: dan is 90% weg. Wie C kiest, trekt 10 liter af, ook een vaste hoeveelheid.
Ik vraag erbij: "Wat is hier de toestand, wat is de instelling?" Het water, en de 0,1.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 8, schrijf ik de zin "nieuw is oud min 10% van oud" op en vul ik de code in.
-->

---
clicks: 3
---

# Samen: welke factor hoort bij deze chocolademelk?

Begin 70 graden, kamer 20 graden. Gemeten: 70, 60, 52, 46, 41.

<Voorspel :rijen="[
  { code: 'van 70 naar 60', uit: '0,20', bij: 'ik doe' },
  { code: 'van 60 naar 52', uit: '0,20', bij: 'wij doen' },
  { code: 'van 52 naar 46', uit: '0,19', bij: 'jij doet' },
]" :breed="300" />

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:29 tot 0:34). Doel 1. Werkblad opdracht 1: de tabel invullen.
Nu deel ik het werkblad uit, niet eerder: bovenaan staat hoe je de factor vindt.
Ik doe: stap 1. "70 naar 60: daling 10. Verschil met de kamer vóór de stap: 70 min 20 is 50. 10 gedeeld door 50 is 0,20." Dan klik ik (klik 1).
Wij doen: stap 2 in tweetallen. 60 naar 52: daling 8, verschil 40, dat is 0,20. Bij klik 2.
Jij doet: stap 3 alleen. 52 naar 46: daling 6, verschil 32. Iedereen zet het getal op het wisbordje en houdt het tegelijk omhoog (6 : 32 = 0,1875, afgerond 0,19). Bij klik 3. Alles tussen 0,18 en 0,20 is goed.
Conclusie: de factor is ongeveer 0,2.
Veelgemaakte fouten: 0,23 (de leerling gebruikt het verschil na de stap: 46 min 20 is 26), 0,12 (gedeeld door 52, de temperatuur zelf) en 6 (niet gedeeld). Ik vraag: "Welk verschil: vóór of na de stap?" Vóór.
Heeft minder dan 80% het goed, dan doe ik stap 3 klassikaal met de tabelkolommen van slide 4.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 1 afmaken, 2a-d, 3a-c
- Vwo: 1 afmaken en opdracht 2
- Twee minuten alleen. Vast? Hint, buur, docent
- Klaar? Havo 4, vwo 3

Thuis havo: 3d en 5. Thuis vwo: 3, 4 en 5.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:44). Begin pas als controle 6 voor ongeveer 80% goed ging; anders maak ik eerst opdracht 1 af en doe ik 2a klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint achter op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; opdracht 5 doe je thuis) en klaar (havo opdracht 4, vwo opdracht 3).
Wie bij controle 6 onder de 80% bleef, werkt eerst met mij aan opdracht 1. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?". Alles in de les kan op papier met een rekenmachine; opdracht 5 (Python) is huiswerk, net als opdracht 3d, en voor vwo opdracht 3 en 4.
Opdracht 6 (zelf meten) duurt een halfuur en is extra voor thuis.
-->

---

# Wat neem je mee uit deze les?

1. De daling is 3, het verschil 30. Factor?
2. Noem de toestand en de modelregel van de thee
3. Wat doet `temp = temp - 0.2 * (temp - 20)` bij temp = 50?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:44 tot 0:49). Ze schrijven het op een briefje met hun naam en leveren dat bij de deur in.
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
