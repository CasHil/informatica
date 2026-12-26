---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R1.4 Toeval in een model"
info: Informatica havo/vwo, keuzethema R Computational science, subdomein R1 Modelleren.
layout: cover
---

# Toeval in een model

Wat doe je met wat je niet kunt voorspellen?

<!--
Les R1.4. Vorige les: R1.3 Een model laten lopen: stap voor stap in de tijd. Volgende les: R2.1 Een epidemie simuleren.
Ik leg klaar: een dobbelsteen per leerling of per tweetal (of de dobbelsteenapp op een telefoon; noodoplossing: de rij cijfers op het werkblad), wisbordjes en stiften, werkblad R1.4, exit-tickets.
Op het bord: een lege tabel met de kolommen 0, 1, 2, 3, 4, 5 minuten.
-->

---
clicks: 1
---

# Wat kan random.randint(1, 6) geven?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Alleen 1 tot en met 5', 'Alle getallen van 1 tot en met 6', 'Ook 0 en 7', 'Altijd hetzelfde getal']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit D1.9 en D1.21. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
De 6 doet mee: randint rekent beide grenzen mee (anders dan range). Wie A kiest, denkt aan range(1, 6): dan herhaal ik dat kort.
-->

---
clicks: 1
---

# Wat gebeurt er in elke ronde van de lus van de vallende bal?

<Keuze :opties="['De zwaartekracht wordt groter', 'De tijdstap wordt kleiner', 'De toestand verandert volgens de modelregel', 'De lus begint weer bij nul']" :goed="2" />

<!--
VOORKENNIS (0:02 tot 0:04). Ophalen uit R1.3 en R1.2: toestand, modelregel, instelling.
Goed: C. Wie A kiest, verwart toestand en instelling: de zwaartekracht is een instelling en blijft gelijk. Wie B kiest, haalt de tijdstap erbij: die blijft in een run vast. Wie D kiest, denkt dat de lus opnieuw begint: de toestand wordt doorgegeven.
Brug: "De bal viel elke keer hetzelfde. Maar Sam bij het stoplicht? Vandaag zit er een dobbelsteen in de modelregel."
Mondeling, uit D1.8, aan een leerling die ik met een naamstokje kies: "Wat is totaal na totaal = 0 en dan for i in range(3): totaal = totaal + i?" (3). Een tweede leerling herhaalt het antwoord. Ik heb dat straks nodig bij het herhalen van de ritten.
-->

---
layout: statement
build: lines
clicks: 1
---

# Sam fietst langs vijf stoplichten

Rood bij 1 of 2 op de dobbelsteen. Rood is één minuut wachten. Hoeveel minuten wacht Sam?

<!--
ONTDEKKEN (0:04 tot 0:08). Eerst voorspelt iedereen: ze schrijven één getal op het wisbordje (minuten wachten) en laten het nog niet zien.
Dan rijdt iedereen één rit: vijf keer gooien, waarbij 1 of 2 rood is. De leerlingen tellen de rode lichten: dat is hun uitkomst.
Wie geen dobbelsteen heeft, gebruikt de rij cijfers op het werkblad en begint bij het eigen nummer. Ik zeg nog niets over gemiddelden.
Ik vraag: "Wie zat er met zijn voorspelling goed?" Meestal niemand, of toeval.
-->

---
clicks: 1
---

# Wat zie je aan de uitkomsten van de klas?

Hoe vaak kwam elke uitkomst voor: 0, 1, 2, 3, 4 of 5 minuten?

<div v-click class="les-bijschrift" style="font-size: 26px; color: var(--c-ink); margin-top: 24px">

Kun je zeggen hoe lang de volgende rit duurt?

</div>

<!--
ONTDEKKEN (0:08 tot 0:11). Iedereen houdt zijn uitkomst omhoog en ik turf op het bord (0 tot en met 5 minuten).
Vraag eerst: "Wat valt je op aan de rij?" Verwacht: 1 en 2 komen vaak voor, 5 bijna nooit, iedereen kreeg iets anders.
Ik klik en vraag: "Kun je zeggen hoe lang de volgende rit duurt?" Nee. "En hoeveel van de klas komt op 2?" Ongeveer een derde.
De klas let hierop: welke uitkomsten vaak voorkomen. Een leerling verklaart waarom iedereen iets anders kreeg.
Een rit is niet te voorspellen, de klas als geheel wel een beetje. Hoe zit dat bij nog veel meer ritten? De computer rijdt ze voor ons.
-->

---
clicks: 5
---

# Wat gebeurt er bij veel meer ritten?

<RitenHistogram />

<!--
ONTDEKKEN (0:11 tot 0:14). Eerst voorspelt de klas, dan klik ik. Ik zeg: "Ik laat de computer 1000 ritten rijden. Teken op je wisbordje hoe je denkt dat de balken eruitzien." Pas daarna klik ik.
Bij klik 1: één rit, één balk van 100%. Bij klik 2: vijf ritten. Bij klik 3: 30 ritten, vergelijk met de klas op het bord (die lijkt erop). Bij klik 4: 200. Bij klik 5: 1000.
Bij klik 5 vraag ik: "Wat voor getal staat er nu steeds bij het gemiddelde?" Het gemiddelde blijft rond de 1,7 hangen. De gele driehoek beweegt steeds minder.
Eén rit zegt bijna niets, veel ritten zeggen bijna alles. De ritten komen uit echt Python (random.seed(3)): geen toverij, hetzelfde programma dat ze straks zelf draaien.
-->

---
layout: statement
build: words
---

# Eén rit voorspel je niet. <Marker>Veel ritten</Marker> wel.

<!--
ONTDEKKEN (0:14). De ontdekking in één zin, nu uit de klas zelf. Dit heet een simulatie met toeval; herhaalt de computer het zo vaak, dan heet het een Monte-Carlosimulatie.
Het gemiddelde van veel ritten is wat het model "verwacht". Verder doe ik geen statistiek: geen spreiding, geen kansverdelingen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De regel voor een kans schrijven
- Uitleggen waarom herhalen en gemiddelde nodig zijn
- Uitleggen wat random.seed doet

</Stagger>

<!--
DOELEN (0:14 tot 0:15). De doelen komen na de ontdekking, anders verklappen ze het.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: weer, verkeer, ziektes en beurzen bevatten toeval. Een model zonder toeval zegt dan iets onwaars, en een model met toeval zonder herhalen zegt bijna niets.
-->

---

# Een kans wordt een vergelijking met een getal

```python
import random

random.random()          # getal van 0 tot 1
random.random() < 0.25   # in 25% van de gevallen waar
```

<div style="position: relative; height: 40px; margin-top: 18px; width: 640px; background: var(--c-sage); border-radius: 6px">
<div style="position: absolute; left: 0; top: 0; height: 40px; width: 25%; background: var(--c-sunflower); border-radius: 6px 0 0 6px"></div>
</div>

<!--
UITLEG stap 1 (0:15 tot 0:17). Eén nieuw idee: random.random() geeft een getal van 0 tot 1, alle getallen even waarschijnlijk. Het geel is het stuk onder 0,25: een kwart van de balk, dus een kwart van de gevallen.
Dat doe ik nog niet: hoe de computer dat getal maakt (komt bij stap 3), en andere functies uit random.
Kans 1/3 schrijf je als 1 / 3: Python rekent dat uit, je hoeft het niet af te ronden.
-->

---
clicks: 6
---

# Eén rit, getal voor getal

<RitSpoor />

<!--
VOORDOEN, hardop denken (0:17 tot 0:24). Eén klik per denkstap. Ik loop de code regel voor regel na en zeg de waarden hardop. Haakt iemand af, dan laat ik de balk van slide 9 weer zien en ga ik een klik terug. Ik zeg elke keer dezelfde drie zinnen: "Welk getal komt er?" "Is het kleiner dan een derde?" "Dus rood of groen?"
De getallen zijn met random.seed(1) gemaakt: 0,134  0,847  0,764  0,255  0,495.
Bij klik 0: "Sam fietst weg. De toestand is wachten, en die is nu nul."
Bij klik 1: "Licht 1. De computer trekt 0,134. Is dat kleiner dan een derde, 0,333? Ja. Dus rood: de modelregel telt 1 bij de toestand, wachten wordt 1."
Bij klik 2: "Licht 2. 0,847. Veel groter dan een derde. Groen, ik fiets door."
Bij klik 3: "Licht 3. 0,764. Groen." Bij klik 4: "Licht 4. 0,255. Kleiner dan een derde, rood. Wachten wordt 2."
Bij klik 5: "Licht 5. 0,495. Groen."
Bij klik 6: "Alle lichten gehad. return wachten: de functie geeft 2 terug. Dit was één rit. De volgende rit trekt vijf nieuwe getallen."
Ik benoem: KANS_ROOD en LICHTEN zijn instellingen; de aanname is dat elk licht rood is met kans een derde en de lichten elkaar niet beïnvloeden.
Ik benoem: de getallen onder een derde liggen in het rode stuk. Eén derde van de balk, dus één derde van de lichten is rood.
-->

---
clicks: 1
---

# Welke regel geeft 25% kans?

<Keuze :opties="['random.random() < 25', 'random.random() > 0.25', 'random.random() == 0.25', 'random.random() < 0.25']" :goed="3" />

<!--
CONTROLE 1 (0:24 tot 0:25). Doel 1. Alle wisbordjes gaan tegelijk omhoog, daarna klik ik.
Goed: D. Wie A kiest, gebruikt 25 in plaats van 0,25: random() geeft nooit iets boven 1, dus altijd waar. Wie B kiest, draait het teken om: dat is 75% kans. Wie C kiest, vergeet dat bijna nooit precies 0,25 voorkomt: 0%.
Heeft minder dan 80% het goed, dan haal ik de balk van de vorige slide erbij en leggen we samen B uit: welk stuk van de balk is dat?
-->

---
clicks: 1
---

# Schrijf de regel die 7 van de 10 keer waar is

Op je wisbordje. Alleen de regel met `if`.

<div v-click style="margin-top: 20px">

```python
if random.random() < 0.7:
```

</div>

<!--
CONTROLE 2 (0:25 tot 0:27). Doel 1, nu zelf schrijven. Iedereen schrijft een regel op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: random.random() < 0.7 (of 7 / 10). Veelgemaakte fouten: > 0.7 (dat is 30%), 70 in plaats van 0.7, of een dubbele punt vergeten.
Wie het goed heeft, schrijft er ook een voor "3 van de 10 keer".
-->

---

# Herhaal het model en tel de uitkomsten op

```python
random.seed(3)
totaal = 0
for keer in range(1000):
    totaal = totaal + rit()
print(totaal / 1000)
```

<div v-click style="margin-top: 14px; font-size: 40px; font-weight: 900; color: var(--c-forest)">1.689</div>

<!--
UITLEG stap 2 en CONTROLE 3 (0:27 tot 0:30). Eén nieuw idee: een model herhalen en het gemiddelde nemen. Het is de totaaltelling uit D1.8, met rit() erin.
Ik zeg: "rit() geeft elke keer iets anders. Duizend keer optellen en delen door duizend: het gemiddelde." (random.seed(3) komt nu nog als gegeven regel: dat is stap 3.)
Ik klik: de uitvoer. Bij een andere seed komt iets als 1.66 of 1.71 uit, nooit precies 1,667. Vijf lichten, een derde kans op rood: 5 maal een derde is 1,67. Dat is de verwachting van dit model.
Wisbordvraag (controle 3, doel 2): "Een weermodel met toeval draait één keer en geeft 12 mm regen. Is 12 mm het gemiddelde van het model, ja of nee?" Goed is nee: dat is één uitkomst, voor het gemiddelde herhaal je het model.
Dat doe ik nog niet: hoe zeker het gemiddelde is (spreiding).
-->

---
clicks: 1
---

# Het gemiddelde van 1000 ritten wordt ongeveer…

Er zijn vijf lichten en de kans op rood is 1/3.

<Keuze :opties="['1,7', '3,3', '5', 'Precies 2']" :goed="0" />

<!--
CONTROLE 4 (0:30 tot 0:31). Doel 2. Alle wisbordjes gaan tegelijk omhoog.
Goed: A. 5 lichten maal een derde is ongeveer 1,7. Wie B kiest, rekent 10 lichten. Wie C kiest, denkt dat elk licht rood is. Wie D kiest, verwacht een rond getal bij toeval: het gemiddelde zit er dichtbij, maar is bijna nooit precies 2.
Heeft minder dan 80% het goed, dan ga ik terug naar de balk op slide 10: een derde van de vijf lichten.
-->

---
clicks: 4
---

# Als je het twee keer draait, krijg je dan hetzelfde?

Elke rij: de wachttijden van vier ritten, in minuten.

<Voorspel :rijen="[
  { code: 'rit 1, zonder seed', uit: '0 1 3 1' },
  { code: 'rit 2, zonder seed', uit: '2 1 2 2' },
  { code: 'rit 1, seed(7)', uit: '3 2 3 1' },
  { code: 'rit 2, seed(7)', uit: '3 2 3 1' },
]" :breed="360" />

<!--
UITLEG stap 3 (0:31 tot 0:34). Eén nieuw idee: random.seed. De getallen zijn voorbeelden van vier ritten; op elke computer komen zonder seed andere uit.
Per rij zeg ik: "Voorspel de tweede start." Bij klik 1 en 2 zie je zonder seed twee verschillende reeksen. Bij klik 3 en 4 zie je met random.seed(7) boven in het programma twee keer dezelfde reeks.
"De computer maakt zijn getallen met een formule. Het startgetal heet seed. Dezelfde seed, dezelfde getallen: het lijkt toeval, maar je kunt het herhalen." Wanneer gebruik je het? Bij testen, bij het zoeken naar fouten en om een resultaat aan een ander te laten zien.
Dat doe ik nog niet: hoe de formule werkt.
-->

---
clicks: 1
---

# random.seed(5) staat bovenaan. Je draait het twee keer.

Wat klopt?

<Keuze :opties="['Twee keer andere uitkomsten', 'Alleen de eerste keer toeval', 'Twee keer dezelfde uitkomsten', 'Nu is er geen toeval meer']" :goed="2" />

<!--
CONTROLE 5 (0:34 tot 0:35). Doel 3. Alle wisbordjes gaan tegelijk omhoog.
Goed: C. Wie A kiest, denkt dat toeval altijd verandert. Dan ga ik terug naar slide 15. Wie D kiest, verwart herhaalbaar met voorspelbaar: de uitkomsten blijven niet te voorspellen zonder te draaien; ze zijn alleen herhaalbaar.
Ik maak de brug naar het zelfstandig werken: "Straks draai je het programma met verschillende seeds."
-->

---

# Draai nu zelf het model

- Iedereen: opdracht 1 en 2
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik
- Klaar? Havo 3, vwo 4, dan 5

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Opdracht 2 doe je met z'n tweeën: de bestuurder typt, de navigator denkt mee.

</div>

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 4 en 5 goed gingen; anders doe ik eerst heel opdracht 1 klassikaal.
Eerst doen we licht 1 en 2 van opdracht 1a samen op het wisbordje, met hulpvragen ("Wat is de grens voor rood?", "Is 0,52 kleiner dan 0,3?"). Daarna werken ze zelf verder.
Ik zeg de zes punten: wat (opdracht 1 en 2, daarna de route), hoe (opdracht 1 alleen, opdracht 2 in het tweetal dat ik heb samengesteld, bestuurder en navigator wisselen na drie minuten; de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (havo opdracht 3, vwo opdracht 4, daarna opdracht 5).
Wie bij controle 4 of 5 onder de 80% bleef, werkt eerst met mij aan opdracht 1.
De computer starten kost een minuut of twee. Opdracht 1 is op papier en kan meteen. Opdracht 2 heeft Python nodig.
Opdracht 1 en 2 passen in de tijd (4 plus 6 minuten, met 2 minuten opstarten erbij; de timer staat op 11). Opdracht 3 (havo, 6 minuten) en 4 (vwo, 8 minuten) zijn voor wie klaar is of huiswerk.
Ik loop eerst langs wie bij controle 1 of 2 twijfelde en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
-->

---

# Wat neem je mee uit deze les?

1. Schrijf de regel voor 20% kans
2. Eén rit gaf 4 minuten. Is dat het gemiddelde?
3. Waarom zet je random.seed boven je programma?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Ze schrijven het op een briefje met hun naam en leveren dat bij de deur in.
Antwoorden: 1 random.random() < 0.2 (doel 1). 2 Nee: één rit is toeval, je moet vaak herhalen en het gemiddelde nemen (doel 2). 3 Om dezelfde getallen te krijgen, zodat je een fout of een resultaat kunt herhalen (doel 3).
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan behandel ik aan het begin van R2.1 de ophaalvraag over één keer draaien klassikaal en uitgebreider.
-->

---
layout: end
---

# Volgende les: een epidemie

Een ziekte die zich met toeval verspreidt

<!--
AFSLUITING (0:49). Vooruitblik op R2.1: een ziekte verspreidt zich door toevallige ontmoetingen. Dezelfde ingrediënten: een kans, een regel voor één dag, veel keer herhalen.
-->
