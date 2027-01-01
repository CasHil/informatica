---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C1.1 Gegevens en informatie: wat is het verschil?"
info: Informatica havo/vwo, domein C Informatie, subdomein C1 Doelstellingen.
layout: cover
---

# Gegevens en informatie

Wat doe je eigenlijk met gegevens?

<!--
Les C1.1. Vorige les: D2.6 Elkaars code beoordelen. Volgende les: C2.1 Gegevens herkennen in een situatie
Klaarleggen: wisbordjes en stiften, werkblad C1.1 (één per leerling, dubbelzijdig), exit-tickets.
Opdracht 1 ligt boven. De leerlingen draaien het blad pas om bij opdracht 2 (slide 14).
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
Wie fout zit, loop ik regel voor regel na en ik noem de waarden hardop: bonnen[2] is de derde kaart (thee), daarvan de sleutel "prijs".
Tweede vraag mondeling, uit S.1 (een eerdere unit): "Je schreef een toestand van de puzzel op, zoals WK | BG. Wat staat links van de streep en wat rechts?" Links staat wie aan de ene oever staat, rechts wie aan de andere. Naamstokje, minstens drie seconden wachten, een tweede leerling herhaalt het in eigen woorden.
Zeg erbij: zo'n toestand is een rij gegevens. Dit zijn drie kassabonnen. Waar zijn gegevens zoals deze voor? Dat is de vraag van vandaag.
-->

---

# Zo is domein C opgebouwd

- Eerst: waarvoor verwerk je gegevens?
- Dan: welke gegevens zitten in een situatie?
- Dan: dezelfde gegevens in een andere vorm
- Daarna: getallen, media en tabellen

<!--
OVERZICHT (binnen de vier minuten van het begin, een halve minuut). Unit C1 heeft maar één les, dus dit is het overzicht van domein C.
Vandaag het doel (C1). Dan welke gegevens in een situatie zitten (C2) en dezelfde gegevens in een andere vorm (C3). Daarna getallen, media en tabellen (C4 en C5).
Zeg: "Wat je met gegevens wilt, bepaalt de rest. Daarom beginnen we hier."
-->

---
clicks: 4
---

# Wat doet ieder met deze rijen?

<KantineDoelen />

<!--
ONTDEKKEN (0:04 tot 0:11). De acht rijen staan ook op het werkblad, opdracht 1.
Eerst laat ik de klas lezen. Elk tweetal schrijft bij elke persoon één werkwoord: wat doet die persoon met de rijen? Drie minuten.
Dit is de voorspelling: de klas schrijft eerst, ik laat daarna pas zien.
Daarna klik ik per persoon: eerst vraag ik wat ze opschreven, dan onthul ik het antwoord. De blauwe rijen zijn de rijen die iemand nodig heeft.
De klas let op: welke blauwe rijen heeft elke persoon nodig, en wat doet die persoon ermee? Een leerling verklaart: de rijen blijven gelijk, maar wat de persoon wil is anders.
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

- Uitleggen wat informatie is
- Bij een zin het doel noemen
- Twee doelen vinden, elk met een gegeven

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen staan na de ontdekking, omdat de klas het idee dan zelf gevonden heeft.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria voor het exit-ticket.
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
Nieuw voorbeeld op het wisbordje: "Op het bord staat 19 graden. Is dat een gegeven of informatie?" (Gegeven: er is nog geen vraag.)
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
Zeg bij B: "Dit is geen hele zin, en toch informatie."
Wie A of C kiest, ziet nog niet dat informatie bij een vraag hoort. Vraag: "Wat weet Noor na dit antwoord dat ze eerst niet wist?"
Minder dan 80% goed: nog één voorbeeld met de beheerder (de acht rijen worden "Kaas is favoriet").
-->

---
clicks: 4
---

# Gegevens verwerk je met vier doelen

<Stagger :at="1">

- Bewaren: het blijft bestaan
- Terugvinden: de juiste rij opzoeken
- Samenvatten: tellen en vergelijken
- Besturen: er gebeurt vanzelf iets

</Stagger>

<!--
UITLEG stap 2 (0:17 tot 0:19). Eén klik per doel. Koppel elk doel aan een persoon van de ontdekking:
boekhouder (bewaren), Noor (terugvinden), beheerder (samenvatten), kassa (besturen).
Zeg: "Bij elk doel hoort een vraag van iemand. Het resultaat is dan informatie."
CONTROLE 2 op het wisbordje: "Is 17 graden een doel, ja of nee?" (Nee: dat is een gegeven; het doel is wat je ermee doet.) Wie ja schrijft, vraag ik: "Welk werkwoord gebeurt er bij 17 graden?"
Niet in deze les: waar de gegevens staan en hoe ze over een netwerk gaan. Dat hoort bij andere domeinen.
-->

---
clicks: 3
---

# Welk doel heeft de thermostaat?

<Ontleed situatie="De thermostaat meet 17 graden. Ingesteld is 20. De verwarming gaat aan." :rijen="[
  { vraag: 'Wat zijn de gegevens?', antwoord: '17 graden en 20 graden' },
  { vraag: 'Wat gebeurt er met de gegevens?', antwoord: 'Hij vergelijkt ze: 17 is lager dan 20' },
  { vraag: 'Wat wil iemand ermee?', antwoord: 'Besturen: de verwarming gaat aan' },
]" />

<!--
VOORDOEN, hardop denken (0:19 tot 0:22). Eén klik per denkstap. Ik stel dezelfde drie vragen bij elke situatie.
Klik 1: "Eerst de gegevens. Ik zoek de feiten: 17 graden gemeten, 20 graden ingesteld."
Klik 2: "Wat gebeurt er mee? De thermostaat zet ze naast elkaar. 17 is lager dan 20."
Klik 3: "Wat wil iemand ermee? Niemand kijkt mee: het resultaat zet de verwarming aan. Dus besturen. Is het ook bewaren? Alleen als hij het opslaat. Dat staat er niet, dus nee."
Zeg: "Ik kies het doel dat in de zin gebeurt, niet het doel dat ik me erbij kan voorstellen."
-->

---
clicks: 1
---

# Een app toont je stappen per week

Welk doel is dat?

<Keuze :opties="['Bewaren', 'Terugvinden', 'Besturen', 'Samenvatten']" :goed="3" />

<!--
CONTROLE 3 (0:22 tot 0:23). Wisbordjes, tegelijk omhoog. Doel 2.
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
  { vraag: 'Je lijst staat er morgen nog.', antwoord: 'Bewaren' },
  { vraag: 'Je zoekt het nummer Zomer.', antwoord: 'Terugvinden' },
  { vraag: 'Aan het eind van het jaar zie je jouw top 5.', antwoord: 'Samenvatten' },
  { vraag: 'Is de lijst op, dan speelt de app iets nieuws.', antwoord: 'Besturen' },
]" />

<!--
UITLEG stap 3 en voordoen (0:23 tot 0:26). Eén nieuw idee: één situatie heeft meerdere doelen, en elke zin hoort bij één doel.
Hardop bij elke zin: "Welk werkwoord zit erin? Blijft het bestaan (bewaren)? Zoekt iemand een rij (terugvinden)? Telt of vergelijkt iets (samenvatten)? Gaat er iets vanzelf (besturen)?"
Zeg: "De gegevens zijn dezelfde: nummers, titels, tijden. Het doel verandert per zin."
-->

---
clicks: 1
---

# Fietsenstalling: welk doel hoort bij elke zin?

1. De app slaat elke rit op.
2. De app toont je kilometers per maand.
3. Is de stalling vol, dan opent het hek niet.

<div v-click="1" class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

1 bewaren, 2 samenvatten, 3 besturen

</div>

<!--
CONTROLE 4 (0:26 tot 0:27). Schrijf op je wisbordje drie woorden, voor zin 1, 2 en 3. Op mijn teken tegelijk omhoog. Doel 3.
Goed: bewaren, samenvatten, besturen. Klik dan.
Wie bij zin 2 "terugvinden" schrijft, verwart een totaal met het opzoeken van één rij. Vraag: "Zoekt de app één rit, of telt hij ze allemaal?"
Wie bij zin 3 "bewaren" schrijft, ziet de vol-melding niet als actie. Vraag: "Wie opent het hek?"
Minder dan 80% goed: zin voor zin hardop met de drie vragen, voor ik de klas laat werken.
-->

---

# Samen: opdracht 2 op het werkblad

- a en b doe ik met jullie samen
- c en d doe je alleen, op je wisbordje

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:27 tot 0:32). Werkblad opdracht 2: vier zinnen, bij elke zin het doel.
Ik doe a (De bieb bewaart wie welk boek leent): drie vragen hardop, doel bewaren.
Wij doen b (Je zoekt het chatbericht van gisteren): klas zegt de drie vragen mee, doel terugvinden.
Jij doet c (De app toont je uren per week) en d (Het zonnescherm sluit bij harde wind) alleen. Wisbordje: twee woorden, tegelijk omhoog.
Goed: c samenvatten, d besturen. Verder als ongeveer 80% het goed heeft. Anders opdracht 3 niet starten: eerst c en d klassikaal.
Klaar met c en d? "Bedenk een zin waarbij je tussen twee doelen twijfelt. Leg uit welk doel je kiest."
-->

---

# Nu jij: werk alleen verder

- Havo: opdracht 3 en 4. Vwo: 3 en 5
- Alleen, de eerste twee minuten zonder hulp
- Hulp: eerst je buur, dan ik
- Klaar? Maak opdracht 6

Thuis: wat niet af is. Vwo ook 4 en 5e.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:32 tot 0:44). Begin pas als controle 5 goed ging.
Ik zeg de instructie hardop: wat, hoe, hoe lang (de timer), hulp, en wat je doet als je klaar bent. De eerste twee minuten werkt iedereen zonder hulp.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Opdracht 3 kost ongeveer 4 minuten, opdracht 4 ongeveer 5 minuten, opdracht 5 ongeveer 7 minuten. Vwo maakt opdracht 4 en 5e thuis. Wat niet af is, is huiswerk.
-->

---

# Laat zien wat je meeneemt

1. Wat is het verschil tussen gegevens en informatie?
2. Welk doel hoort bij "De kantine telt de verkochte broodjes"?
3. Een fietsenverhuur heeft gegevens. Noem twee doelen, en bij elk doel een gegeven.

<!--
EXIT-TICKET (0:44 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Doelen 1, 2 en 3.
Doel per vraag: vraag 1 is doel 1, vraag 2 is doel 2, vraag 3 is doel 3.
Antwoord 2: samenvatten. Antwoord 3: bijvoorbeeld bewaren (wie fiets 14 leende) en terugvinden (waar staat fiets 14?).
Na de les noteer ik per antwoord het percentage. Zit een vraag onder de 80%, dan begin ik de volgende les met één extra voorbeeld bij dat doel.
-->

---
layout: end
---

# Welke gegevens zitten erin?

Volgende les: gegevens vinden in een situatie

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op C2.1: vandaag kregen jullie de gegevens kant en klaar. De volgende les moet je ze zelf vinden in een verhaal.
-->
