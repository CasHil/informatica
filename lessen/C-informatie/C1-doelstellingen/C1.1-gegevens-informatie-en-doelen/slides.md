---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C1.1 Gegevens, informatie en waarvoor je ze verwerkt"
info: Informatica havo/vwo, domein C Informatie, subdomein C1 Doelstellingen.
layout: cover
transition: fade
---

# Wat doe je met gegevens?

Gegevens, informatie en doelen

<!--
Les C1.1. Vorige les: D2.6 Elkaars code beoordelen. Volgende les: C2.1 Welke gegevens zitten er in deze situatie?
Klaarleggen: wisbordjes en stiften, werkblad C1.1 (één per leerling, opdracht 1 staat bovenaan), exit-tickets.
Geen computer nodig. Alles in deze les kan op papier.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
bonnen = [{"product": "kaas", "prijs": 2.5},
          {"product": "appel", "prijs": 0.8},
          {"product": "thee", "prijs": 1.2}]
print(bonnen[2]["prijs"])
```

<Keuze :opties="['0.8', '2.5', '1.2', 'KeyError']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit D1.17: eerst de kaart (index), dan de sleutel.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Wie 0.8 kiest, begint bij 1 te tellen: de eerste kaart heeft index 0. Wie 2.5 kiest, pakt de eerste kaart.
Zeg erbij: dit zijn drie kassabonnen. Waar zijn gegevens zoals deze voor? Dat is de vraag van vandaag.
-->

---
clicks: 4
---

# Dezelfde acht rijen, vier mensen

<KantineDoelen />

<!--
ONTDEKKEN (0:04 tot 0:11). De acht rijen staan ook op het werkblad, opdracht 1.
Eerst laat ik de klas lezen. Elk tweetal schrijft bij elke persoon één werkwoord: wat doet die persoon met de rijen? Drie minuten.
Daarna klik ik per persoon: eerst vraag ik wat ze opschreven, dan onthul ik het antwoord. De gele rijen zijn de rijen die iemand nodig heeft.
Ik zeg nog niets over "doelen". Vragen die helpen: "Heeft de beheerder alle rijen nodig? En Noor?" "Wat is anders aan de kassa?"
Let op de kassa: die doet iets zonder dat een mens kijkt.
-->

---
layout: statement
build: words
---

# De rijen blijven gelijk. Wat je ermee <Marker>wilt</Marker>, verandert.

<!--
ONTDEKKEN (0:11 tot 0:12). Een leerling zegt in eigen woorden wat de vier mensen verschillend deden.
Dit is het idee van de les: het doel bepaalt wat je met gegevens doet.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Gegevens en informatie uit elkaar houden
- Het doel van een verwerking noemen
- In één situatie meer doelen herkennen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen staan na de ontdekking, omdat de klas het idee dan zelf gevonden heeft.
Waarom dit ertoe doet: wie een programma of database ontwerpt, begint met de vraag waarvoor de gegevens zijn.
Elk doel komt terug in een controlemoment en in het exit-ticket.
-->

---
clicks: 1
class: cols-2-slide
---

# Gegevens zijn losse feiten, informatie beantwoordt een vraag

<div class="cols-2">
<div>

**Gegevens**

`10:15  thee  1,20`

</div>
<div v-click>

**Informatie**

Noor kocht om 10:15 thee voor 1,20.

</div>
</div>

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: gegevens tegenover informatie.
Hardop: "Links staat een rij uit de kantine. Dat zijn gegevens: feiten zonder vraag. Noor had een vraag: wat kocht ik om 10:15? Het antwoord op haar vraag is informatie."
Zeg erbij: dezelfde rij kan voor de ene persoon informatie zijn en voor een ander niets betekenen. Informatie hangt af van wie de vraag stelt.
Wat er nog niet bij komt: hoe je gegevens ordent of opslaat. Dat komt in de lessen hierna.
-->

---
clicks: 1
---

# Welke regel is informatie voor Noor?

Zij wil weten wat ze om 10:15 kocht.

<Keuze :opties="['10:15', 'Thee, 1,20', '1,20', 'kaas, appel, thee, ham']" :goed="1" />

<!--
CONTROLE 1 (0:16 tot 0:17). Wisbordjes, tegelijk omhoog. Doel 1.
Goed: B. Het beantwoordt haar vraag. A is een los gegeven (een tijd), C is een los gegeven (een prijs), D is een lijst gegevens zonder verband met haar vraag.
Wie A of C kiest, ziet nog niet dat informatie bij een vraag hoort. Vraag: "Wat weet Noor na dit antwoord dat ze eerst niet wist?"
Minder dan 80% goed: nog één voorbeeld met de beheerder (de acht rijen worden "Kaas is favoriet").
-->

---
clicks: 4
---

# Gegevens verwerk je met vier doelen

<Stagger :at="1">

- Bewaren: het blijft bestaan
- Terugvinden: de juiste rij pakken
- Samenvatten: tellen en vergelijken
- Besturen: het gegeven zet iets in gang

</Stagger>

<!--
UITLEG stap 2 (0:17 tot 0:19). Eén klik per doel. Koppel elk doel aan een persoon van de ontdekking:
boekhouder (bewaren), Noor (terugvinden), beheerder (samenvatten), kassa (besturen).
Zeg: "Samenvatten is het doel waarbij gegevens informatie worden. Maar bij elk doel levert verwerking informatie op."
Niet in deze les: waar de gegevens staan en hoe ze over een netwerk gaan. Dat hoort bij andere domeinen.
-->

---
clicks: 3
---

# Welk doel heeft de thermostaat?

<Ontleed situatie="De thermostaat meet 17 graden. Ingesteld is 20. De verwarming gaat aan." :rijen="[
  { vraag: 'Wat zijn de gegevens?', antwoord: '17 graden en 20 graden' },
  { vraag: 'Wat gebeurt er met de gegevens?', antwoord: 'Ze worden vergeleken: 17 is lager dan 20' },
  { vraag: 'Wat wil iemand ermee?', antwoord: 'Besturen: de verwarming aan' },
]" />

<!--
VOORDOEN, hardop denken (0:19 tot 0:22). Eén klik per denkstap. Ik stel dezelfde drie vragen bij elke situatie.
Klik 1: "Eerst de gegevens. Ik zoek de feiten: 17 graden gemeten, 20 graden ingesteld."
Klik 2: "Wat gebeurt er mee? De thermostaat zet ze naast elkaar. 17 is lager dan 20."
Klik 3: "Wat wil iemand ermee? Niemand kijkt: het resultaat zet de verwarming aan. Dus besturen. Is het ook bewaren? Alleen als hij het opslaat. Dat staat er niet, dus nee."
Zeg: "Ik kies het doel dat in de zin gebeurt, niet het doel dat ik me erbij kan voorstellen."
-->

---
clicks: 1
---

# Een app toont je stappen per week

Welk doel is dat?

<Keuze :opties="['Bewaren', 'Terugvinden', 'Besturen', 'Samenvatten']" :goed="3" />

<!--
CONTROLE 2 (0:22 tot 0:23). Wisbordjes, tegelijk omhoog. Doel 2.
Goed: D. De app telt stappen bij elkaar en laat een totaal zien.
Wie A kiest, denkt aan het opslaan van de stappen: dat gebeurt ook, maar de zin gaat over het tonen van het totaal.
Wie B kiest, denkt aan opzoeken van één dag. Wie C kiest: er gebeurt niets automatisch door het totaal.
Minder dan 80% goed: nog een voorbeeld hardop met de drie vragen van de vorige slide.
-->

---
clicks: 4
---

# Een muziekapp doet alle vier tegelijk

<Ontleed situatie="Vier dingen die een muziekapp doet." :rijen="[
  { vraag: 'Je afspeellijst staat er morgen nog.', antwoord: 'Bewaren' },
  { vraag: 'Je zoekt het nummer Zomer.', antwoord: 'Terugvinden' },
  { vraag: 'Aan het eind van het jaar: jouw top 5.', antwoord: 'Samenvatten' },
  { vraag: 'Is de lijst op, dan speelt de app iets nieuws.', antwoord: 'Besturen' },
]" />

<!--
UITLEG stap 3 en voordoen (0:23 tot 0:26). Eén nieuw idee: één situatie heeft meerdere doelen, en elke zin hoort bij één doel.
Hardop bij elke zin: "Welk werkwoord zit erin? Staat er 'staat er morgen nog' : dan blijft het bestaan. Zoekt iemand een rij? Telt of vergelijkt iets? Gaat er iets vanzelf?"
Zeg: "De gegevens zijn dezelfde: nummers, titels, tijden. Het doel verandert per zin."
-->

---
clicks: 1
---

# Drie zinnen over een fietsenstalling

1. De app slaat elke rit op.
2. De app toont je kilometers per maand.
3. Is de stalling vol, dan opent het hek niet.

<div v-click="1" class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

1 bewaren, 2 samenvatten, 3 besturen

</div>

<!--
CONTROLE 3 (0:26 tot 0:27). Schrijf op je wisbordje drie woorden, voor zin 1, 2 en 3. Op mijn teken tegelijk omhoog. Doel 3.
Goed: bewaren, samenvatten, besturen. Klik dan.
Wie bij zin 2 "terugvinden" schrijft, verwart een totaal met het opzoeken van één rij. Vraag: "Zoekt de app één rit, of telt hij ze allemaal?"
Wie bij zin 3 "bewaren" schrijft, ziet de vol-melding niet als actie. Vraag: "Wie opent het hek?"
Minder dan 80% goed: zin voor zin hardop met de drie vragen, voor ik de klas laat werken.
-->

---

# Samen: opdracht 2 op het werkblad

- a en b doe ik met jullie samen
- c en d doe je alleen, daarna wisbordje

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:27 tot 0:32). Werkblad opdracht 2: vier zinnen, bij elke zin het doel.
Ik doe a (De bieb bewaart wie welk boek leent): drie vragen hardop, doel bewaren.
Wij doen b (Je zoekt het chatbericht van gisteren): klas zegt de drie vragen mee, doel terugvinden.
Jij doet c (De app toont je uren per week) en d (Het zonnescherm sluit bij harde wind) alleen. Wisbordje: twee woorden, tegelijk omhoog.
Goed: c samenvatten, d besturen. Verder als ongeveer 80% het goed heeft. Anders opdracht 3 niet starten: eerst c en d klassikaal.
-->

---

# Nu jij: werk alleen verder

- Havo: opdracht 3 en 4
- Vwo: opdracht 3 en 5
- Klaar? Opdracht 6

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:32 tot 0:44). Alleen starten als controle 4 goed ging.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Opdracht 3 kost ongeveer 4 minuten, opdracht 4 ongeveer 5 minuten, opdracht 5 ongeveer 7 minuten. Wat niet af is: huiswerk.
-->

---

# Laat zien wat je meeneemt

1. Wat is het verschil tussen gegevens en informatie?
2. Welk doel: "De kantine telt de verkochte broodjes"?
3. Noem bij een fietsenverhuur twee doelen met een gegeven.

<!--
EXIT-TICKET (0:44 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Doelen 1, 2 en 3.
Antwoord 2: samenvatten. Antwoord 3: bijvoorbeeld bewaren (wie fiets 14 leende) en terugvinden (waar staat fiets 14?).
Ik sorteer de briefjes na de les op vraag 3. Dat bepaalt hoe ik C2.1 begin.
-->

---
layout: end
---

# Welke gegevens zitten erin?

Volgende les: gegevens vinden in een situatie

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op C2.1: vandaag kregen jullie de gegevens kant en klaar. De volgende les moet je ze zelf vinden in een verhaal.
-->
