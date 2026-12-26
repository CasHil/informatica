---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B1.7 Efficiëntie: hoeveel stappen kost een algoritme?"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B1 Algoritmen.
layout: cover
---

# Efficiëntie: hoeveel stappen kost een algoritme?

Hoe groeit het werk?

<!--
Les B1.7. Vorige les: merge sort (B1.6). Volgende les: klopt een algoritme altijd? (B1.8).
Klaarleggen: wisbordjes en stiften, werkblad B1.7 (één per leerling), exit-tickets, rekenmachines.
Het bestand verdubbelproef.py staat klaar in de digitale leeromgeving (huiswerk).
-->

---
clicks: 1
---

# Binair zoeken in 1000 getallen: hoogstens 10. En in 2000?

Hoeveel vergelijkingen zijn het hoogstens?

<Keuze :opties="['11', '12', '20', '2000']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit B1.3. Iedereen schrijft een letter op en houdt het bordje tegelijk omhoog. Daarna klik ik.
Goed is A: één halvering extra maakt 2000 weer 1000.
Wie C kiest, denkt lineair. Wie D kiest, verwart het met lineair zoeken. Wie B kiest, koppelt verdubbelen nog niet aan precies één halvering.
Vervolgvraag: "En lineair zoeken, van 1000 naar 2000?" Schrijf op het bord: binair +1, lineair × 2.
Tweede vraag mondeling, uit D1.8: "Hoe vaak draait de lus bij for i in range(5)?" (vijf keer: 0 tot en met 4). Tellen hoe vaak iets gebeurt, heb ik straks nodig bij de rondes van selection sort.
Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
-->

---
clicks: 3
---

# Drie onbekende algoritmen. Wat staat er bij 160?

Voorspel de drie getallen. Schrijf ze op.

<Verdubbeltabel />

<!--
ONTDEKKEN (0:04 tot 0:11). Tweetallen, drie minuten: "Voorspel de kolom n = 160. Schrijf erbij hoe je dat deed."
Nog geen woorden als lineair of kwadratisch. Hulpvragen: "Wat gebeurt er met A als n verdubbelt? Deel eens 190 door 45." "Lijkt C op iets wat je kent?"
Ik zeg waarop de klas let: wat er met elke rij gebeurt als n verdubbelt. Een leerling verklaart hoe hij tot zijn voorspelling kwam.
Klik 1: de kolom 160. Wie zat in de buurt? Hoe deed je het?
Klik 2: wat verdubbelen doet: × 4, × 2, + 1.
"Welke algoritmen ken je die zo groeien?" C is binair zoeken, B lineair zoeken. A: wie herkent 45 of 28? Klik 3: de namen.
-->

---
layout: statement
build: words
---

# Verdubbel n en kijk wat er met het <Marker>werk</Marker> gebeurt

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking in één zin. Dit heet een verdubbelproef.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een verdubbeltabel invullen
- Uitleggen hoe het aantal stappen groeit
- Voorspellen welk algoritme wint

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Waarom dit ertoe doet: de hoeveelheid gegevens groeit sneller dan computers sneller worden. Met een verdubbelproef zie je van tevoren wat er bij een miljoen getallen gebeurt, zonder een uur te wachten.
Dit is de belofte uit B1.3: een slimmer idee levert meer op dan een snellere computer.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
-->

---

# Seconden zeggen vooral iets over de computer

Sam sorteert 1000 getallen met selection sort: 2 seconden. Noor doet hetzelfde op haar oude laptop: 6 seconden.

Wie heeft het snellere algoritme? Bedenk ook waarom.

<!--
UITLEG stap 1 (0:13 tot 0:15). Mondeling, een paar leerlingen.
Antwoord: hetzelfde algoritme. De seconden zeggen iets over de laptop.
"Daarom tellen we stappen: vergelijkingen. Die zijn op elke computer hetzelfde: 499 500, bij Sam en bij Noor."
Loopt de les uit, dan sla ik deze slide over en zeg ik deze zin bij het raadsel.
-->

---
clicks: 4
---

# Waarom is het vier keer zoveel werk?

<Driehoek />

<!--
VOORDOEN, hardop denken (0:15 tot 0:21). Eerst: "B is twee keer zoveel, dat snap je wel. Maar waarom is A vier keer zoveel?" De klas voorspelt en let op de breedte en de hoogte van de driehoek.
Klik 0: elke stip is één vergelijking en elke rij is één ronde. 7, 6, 5 ... samen 28.
Klik 1: 16 getallen. Twee keer zo breed, en twee keer zoveel rondes: twee keer zo hoog. 120.
Klik 2: onderin zit precies de driehoek van 8. Klik 3: rechtsboven zit er nog een.
Klik 4: het vierkant van 8 × 8 = 64 is ruim twee driehoeken. Samen zijn het er ongeveer vier.
De naam: vier keer zoveel bij twee keer zo groot heet kwadratisch, zoals de oppervlakte van een vierkant. Twee keer zoveel heet lineair.
Vwo, één zin: 28 is 8 × 7 / 2, in het algemeen n(n − 1)/2, ongeveer de helft van n².
Verbinding: de × 4 bij A in de tabel van het raadsel is nu een driehoek die twee keer zo breed en twee keer zo hoog is. Een leerling verklaart waarom het vier keer zoveel is.
-->

---
clicks: 1
---

# Selection sort: 1000 getallen, ongeveer 500 000. En 2000?

Ongeveer hoeveel vergelijkingen zijn het met 2000 getallen?

<Keuze :opties="['500 001', '1 000 000', '2 000 000', '4 000 000']" :goed="2" />

<!--
CONTROLE 1 en 1b (0:21 tot 0:23), doel 2. Wisbordjes, tegelijk omhoog.
Goed is C: × 4. Precies is het 1 999 000.
Wie B kiest, denkt lineair: dit is de fout om te vangen. Terug naar de driehoek, klik 1 en 4.
Wie A kiest, denkt aan binair zoeken. Wie D kiest, doet × 4 twee keer.
CONTROLE 1b (wisbordje): "Je telt de stappen van lineair zoeken bij één lijst van 500 getallen. Is dat een verdubbelproef? Ja of nee." Goed: nee, bij een verdubbelproef maak je n twee keer zo groot en kijk je wat het aantal stappen doet.
-->

---
clicks: 4
---

# Wat doen de lijnen als n groot wordt?

<Groeigrafiek />

<!--
UITLEG stap 3 (0:23 tot 0:28). Beide assen lopen tot 1000 en staan vast. Voordat ik klik: "Waar gaat deze lijn heen? Wijs maar aan."
Klik 1: "Binair zoeken: bij 1000 getallen 10 vergelijkingen. Zo plat dat je hem bijna niet ziet."
Klik 2, lineair zoeken: een rechte lijn, bij 1000 getallen 1000.
Klik 3, selection sort: eerst voorspellen. Bij 45 getallen 990 vergelijkingen, bij 46 al 1035: uit beeld.
Klik 4: bij n = 1000 zou de grafiek 500 keer zo hoog moeten zijn.
Ik zeg waarop de klas let: de hoogte van elke lijn bij n = 1000. Na klik 3 verklaart een leerling waarom selection sort uit beeld verdwijnt.
Slotzin: "Een snellere computer schuift de lijn een beetje, maar verandert de vorm niet."
-->

---
clicks: 1
---

# X doet 50, 100, 200, 400 stappen. Hoe groeit X?

Dat zijn de stappen bij n = 10, 20, 40 en 80.

<Keuze :opties="['zoals binair zoeken', 'lineair', 'kwadratisch', 'dat kun je niet zeggen']" :goed="1" />

<!--
CONTROLE 2 en 2b (0:28 tot 0:30), doel 2. Wisbordjes, tegelijk omhoog.
Goed is B: elke verdubbeling van n geeft × 2.
Wie C kiest, kijkt naar de verschillen (+50, +100, +200) in plaats van te delen. Wie A kiest, ziet alleen dat er steeds iets bij komt. Wie D kiest, denkt dat je een formule nodig hebt.
CONTROLE 2b (wisbordje): "Y doet 12, 13, 14 stappen bij n = 100, 200, 400. Groeit Y lineair? Ja of nee." Goed: nee, lineair is × 2 bij elke verdubbeling, en hier komt steeds één stap bij.
Heeft minder dan 80% het goed, deel dan op het bord: 100 / 50, 200 / 100.
-->

---
clicks: 1
---

# Samen: maak de verdubbeltabel af

Werkblad opdracht 1. n wordt steeds twee keer zo groot. Wat gebeurt er met de stappen: + 1, × 2 of × 4?

| n | 100 | 200 | 400 | 800 |
| --- | --- | --- | --- | --- |
| lineair zoeken | 100 | | | |
| binair zoeken | 7 | | | |
| insertion sort, ergste geval | 4950 | | | |

<div v-click>

Hoeveel stappen doet insertion sort in het ergste geval bij n&nbsp;=&nbsp;800, ongeveer? Schrijf het op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 3 en 3b (0:30 tot 0:36), doel 1. Lineair zoeken doe ik voor op het bord: 100, 200, 400, 800.
Binair zoeken in tweetallen: 7, 8, 9, 10. Insertion sort alleen: 4950, dan steeds × 4.
Iedereen schrijft het eerst op het wisbordje. Daarna klik ik. Goed: ongeveer 317 000 (alles tussen 300 000 en 320 000). Precies is het 319 600.
Klaar? "Blijf verdubbelen. Bij welke n doet insertion sort in het ergste geval voor het eerst meer dan een miljard stappen?" Antwoord: 51 200.
Wie rond 39 600 uitkomt, rekent × 2. Wie rond 4953 uitkomt, denkt aan binair zoeken.
CONTROLE 3b (wisbordje): "Z doet 5, 10, 20 stappen bij n = 10, 20, 40. Groeit Z kwadratisch? Ja of nee." Goed: nee, kwadratisch is × 4 bij elke verdubbeling, en hier is het × 2.
Heeft minder dan 80% het goed, maak dan de rij samen op het bord, met de pijlen × 4.
-->

---
clicks: 1
---

# K begint hoger dan L. Wie heeft bij n = 80 de minste stappen?

K: 100 stappen bij n = 10, groeit lineair. L: 30 stappen bij n = 10, groeit kwadratisch.

<Keuze :opties="['K', 'L', 'evenveel', 'hangt af van de computer']" :goed="0" />

<!--
CONTROLE 4 (0:36 tot 0:38), doel 3. Wisbordjes, tegelijk omhoog. Rekenen mag op het bordje.
Goed is A. K: 100, 200, 400, 800. L: 30, 120, 480, 1920. Bij n = 20 is L nog zuiniger, vanaf n = 40 niet meer.
Wie B kiest, kijkt alleen naar het begin. Wie C kiest, heeft de rijen niet uitgerekend. Wie D kiest, denkt dat het van de computer afhangt: terug naar Sam en Noor op slide 6.
Heeft minder dan 80% het goed, verdubbel dan de twee rijen samen op het bord.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2a, 2b, 3b–3d, 4a, 4b
- Vwo: opdracht 3c–3f, dan 4
- Eerste twee minuten: geen hulp
- Vast? Hint, dan buur, dan ik

Klaar? Maak opdracht 7.

Thuis havo: 2c, 3e, 3f en 6a. Thuis vwo: 2, 5 en 6.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:47). Ik begin pas als controle 3 en 4 goed gingen. De klas werkt op papier en een rekenmachine mag. Opdracht 7 (voor wie klaar is) vraagt een laptop met Python.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; wat niet af is, doe je thuis) en klaar (opdracht 7).
Wie bij controle 3 of 4 een fout had, werkt eerst met mij aan opdracht 2. Ik loop eerst langs de leerlingen die bij controle 4 antwoord B kozen en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
3a is een voorbeeld. Havo maakt 3b tot en met 3d; 3e en 3f zijn huiswerk.
Huiswerk havo: opdracht 2c, 3e, 3f en 6a (ongeveer 25 minuten). Vwo: opdracht 2, 5 en 6 (ongeveer 33 minuten).
-->

---

# Laat zien wat je meeneemt

1. Bij 500 getallen doet lineair zoeken 500 stappen en binair zoeken 9. Hoeveel doen ze bij 1000 en bij 2000?
2. Selection sort doet 4950 stappen bij n = 100. Ongeveer hoeveel bij 200? Hoe heet die groei, en waarom?
3. K doet 300 stappen bij n = 10 en groeit lineair. L doet er 20 en groeit kwadratisch. Wie wint bij n = 320?

<!--
EXIT-TICKET (0:47 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1000 en 2000; 10 en 11. Ongeveer 19 800 (precies 19 900), kwadratisch: twee keer zoveel rondes en elke ronde twee keer zo lang. K: 9600 tegen 20 480.
Ik noteer per antwoord het percentage. Ik sorteer de briefjes op vraag 3: wie L kiest, kijkt nog naar het begin in plaats van naar de groei. Is bij vraag 1 of 2 minder dan 80% goed, dan begin ik B1.8 met één verdubbelvraag op het bord.
-->

---
layout: end
---

# Snel is mooi. Maar klopt het ook?

Volgende les: klopt een algoritme altijd?

<!--
AFSLUITING (0:49). Eerst de vraag van B1.6 beantwoorden: "En bij een miljoen? Selection sort ruim 8 minuten, merge sort twee honderdste seconde." (opdracht 3)
Vooruitblik op B1.8: we weten nu hoe snel een algoritme is. Maar geeft het ook altijd het goede antwoord, bij elke rij?
-->
