---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B1.10 Hoe snel groeit het aantal stappen?"
info: Informatica vwo, domein B Grondslagen, subdomein B1 Algoritmen.
layout: cover
---

# Hoe snel groeit het aantal stappen?

Wat levert een snellere computer echt op?

<!--
Les B1.10, alleen vwo. Deze les valt in leerjaar 5: B1.7 (stappen tellen) en B1.9 (de kortste route, met voor vwo opdracht 5 over het aantal routes) waren in leerjaar 4. Ik houd er dus rekening mee dat ik de verdubbelproef moet ophalen. Volgende les: B2.1.
Klaarleggen: wisbordjes en stiften, werkblad B1.10 (één per leerling), exit-tickets, rekenmachines.
-->

---
clicks: 1
---

# Hoe groeit het werk van dit algoritme?

Bij n = 10, 20, 40 en 80 doet het 5, 20, 80 en 320 stappen.

<Keuze :opties="['zoals binair zoeken', 'lineair', 'kwadratisch', 'dat kun je niet zeggen']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B1.7: de verdubbelproef. Iedereen schrijft een letter op en houdt het bordje tegelijk omhoog. Daarna klik ik.
Goed is C: elke verdubbeling van n geeft × 4 (5, 20, 80, 320). Wie B kiest, ziet dat het meer wordt, maar deelt niet: 20 / 5 is 4, niet 2. Wie A kiest, ziet "er komt steeds iets bij". Bij binair zoeken komt er steeds één bij, hier steeds meer. Wie D kiest, denkt dat je een formule nodig hebt: de verdubbelproef is juist de manier zonder formule.
B1.7 is lang geleden. Na de klik laat ik één leerling de verdubbelproef navertellen: verdubbel n en kijk wat er met de stappen gebeurt. × 2 is lineair, × 4 is kwadratisch, één erbij is zoals binair zoeken (logaritmisch).
Vervolgvraag: "In B1.7 verdubbelden we n. Vandaag doen we iets anders: n + 1." Daar zeg ik verder niets over.
Tweede vraag mondeling, een traceervraag uit D1.8. Schrijf op het bord: stappen = 0, for i in range(5): for j in range(5): stappen = stappen + 1. "Welke waarde heeft stappen aan het eind?" (25). Wie 10 zegt, telt de twee lussen op. Wie 5 zegt, ziet de binnenste lus niet. Ik heb dit straks nodig bij n² stappen.
Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
-->

---
clicks: 4
---

# Gok: hoe groot mag n zijn in 1 seconde?

<Wacht />

<!--
ONTDEKKEN (0:03 tot 0:07). Eerst stel ik de vraag, dan klik ik. "Een computer doet 1 miljard stappen per seconde. Een algoritme doet n, n², n³ of 2ⁿ stappen. Hoe groot mag n zijn als je 1 seconde wacht?"
Per rij laat ik eerst voorspellen: de tweetallen schrijven een getal op en een paar leerlingen zeggen het hardop. De klas let op hoe de grootste n krimpt van de eerste naar de laatste rij. Dan klik ik.
Klik 1: n: 1 miljard (dat verwachtten ze). Klik 2: n²: 31 622 (wortel van 10⁹). Klik 3: n³: 1000. Klik 4: 2ⁿ: 29. Dat is de verrassing: bijna iedereen gokt veel hoger.
Vraag: "Waarom zo klein?" Een leerling verklaart het: 2¹⁰ is ongeveer 1000, dus 2³⁰ is ongeveer 10⁹. Nog geen naam: ik noem het "2ⁿ".
-->

---
clicks: 4
---

# 1000 keer zo snel: hoe groot wordt n?

<Wacht snel />

<!--
ONTDEKKEN (0:07 tot 0:11). De eerste twee kolommen staan er al. Vóór elke klik voorspelt de klas: "Wat wordt de grootste n nu?" Iedereen schrijft een getal op het wisbordje. De klas let op de kolom van 2ⁿ.
Klik 1: n wordt 1000 keer zo groot (1 biljoen). Klik 2: n² wordt 32 keer zo groot (1 miljoen, wortel van 1000 is 31,6). Klik 3: n³ wordt 10 keer zo groot. Klik 4: 2ⁿ wordt 39: tien erbij.
Vraag: "Zouden jullie voor dit algoritme een computer kopen die 1000 keer zo snel is?" Een leerling verklaart in eigen woorden waarom wel of niet.
-->

---
layout: statement
build: words
clicks: 1
---

# Duizend keer sneller? Bij 2ⁿ kan n maar <Marker>10 groter</Marker>

Een slimmer algoritme wint van een snellere computer.

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking in één zin. Dit kennen ze al: in B1.3 en B1.7 zagen ze dat een slimmer idee meer oplevert dan een snellere computer. Nu zien ze het in zijn sterkste vorm.
Nu krijgt het een naam: bij 2ⁿ groeit het werk exponentieel.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitrekenen hoe groot n mag zijn
- Een formule in O-notatie schrijven
- Uitleggen wat O(n²) precies zegt

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Na de ontdekking, zodat de doelen niets verklappen. Waarom dit ertoe doet: dit is de taal waarin informatici zeggen of een algoritme bruikbaar is voor grote invoer. B1.7 gaf de namen O(n), O(n²) en O(log n); vandaag krijgen ze betekenis, en komt er een soort bij die alles verandert: exponentieel.
Doel 1 controleer ik bij controle 1, 5 en op het exit-ticket, doel 2 bij controle 2 en 3, doel 3 bij controle 4 en op het exit-ticket.
-->

---
clicks: 6
---

# Groeit n met 1, dan verdubbelt het werk

Dat heet **exponentiële** groei.

<Exp />

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw idee: exponentieel. Groei waarbij n + 1 het werk verdubbelt. In B1.7 verdubbelden we n; hier gaat n steeds met 1 omhoog en verdubbelt het werk. Voor elke klik: "Hoe lang duurt deze?" De klas roept het of schrijft het op en let op de tijd bij elke klik. Een leerling verklaart waarom één erbij twee keer zoveel is.
Klik 1 en 2: n = 29 paste nog net in een seconde; 30 geeft 1,1 seconde, 31 geeft 2,1 seconden. Hier zeg ik het hardop: "Eén erbij, twee keer zoveel." Klik 3: n = 40: 18 minuten. Klik 4: n = 50: 13 dagen. Klik 5: n = 60: 37 jaar. Klik 6: n = 100: 4 · 10¹³ jaar, bijna 3000 keer de leeftijd van het heelal (ongeveer 13,8 miljard jaar; bron in het lesplan).
Bij binair zoeken was het precies andersom: n verdubbelen gaf één stap erbij. Exponentieel is het omgekeerde van logaritmisch. Verbinding: B1.3 en deze les als twee kanten van hetzelfde.
-->

---
clicks: 1
---

# n = 40 kost 18 minuten. Hoe lang duurt n = 42?

Het algoritme doet 2ⁿ stappen.

<Keuze :opties="['73 minuten', '20 minuten', '37 minuten', '146 minuten']" :goed="0" />

<!--
CONTROLE 1 en 1b (0:15 tot 0:16), doel 1. Wisbordjes, tegelijk omhoog.
Goed is A: twee erbij is 2 × 2 = 4 keer zoveel: 18,3 × 4 = 73 minuten.
Wie B kiest, telt 2 minuten erbij (lineair denken). Wie C kiest, verdubbelt één keer. Wie D kiest, verdubbelt drie keer in plaats van twee keer.
CONTROLE 1b (wisbordje): "Is n¹⁰ exponentieel? Ja of nee." Goed: nee, bij 2ⁿ staat n in de macht, bij n¹⁰ is n het grondtal en 10 de macht.
Heeft minder dan 80% het goed, ga dan terug naar slide 7, klik 1 en 2: één erbij is twee keer zoveel.
-->

---
clicks: 5
---

# Wat wint bij grote n: n³ of 2ⁿ?

Een macht van n heet **polynomiaal**; 2ⁿ is exponentieel.

<Groei />

<!--
UITLEG stap 2 (0:16 tot 0:20). Eén nieuw idee: bij grote n wint exponentieel van elke macht van n. Beide assen staan vast. Voor elke klik: "Waar gaat deze lijn heen? Wijs maar aan." De klas let op de plek waar 2ⁿ de andere lijnen inhaalt; een leerling verklaart waarom dat gebeurt.
Klik 1 tot en met 3: n, n² en n³ stijgen rustig. Klik 4: 2ⁿ ligt onder n³ en schiet daarna weg: bij n = 13 is hij al uit de grafiek. Klik 5: de grens ligt bij n = 10: 2ⁿ = 1024, n³ = 1000.
De namen: machten van n heten polynomiaal (n, n², n³, ...); 2ⁿ is exponentieel. Bij kleine n kan een exponentieel algoritme prima zijn, bij n = 10 doet het nog niet meer dan n³. Maar uiteindelijk wint exponentieel altijd van polynomiaal: ook van n¹⁰, pas vanaf n = 59 (werkblad opdracht 5).
Hardop: "Bij n³ maakt één erbij steeds minder uit: van 10 naar 11 komt er een derde bij, van 100 naar 101 nog maar 3 procent. Bij 2ⁿ is één erbij altijd een verdubbeling. Daarom haalt 2ⁿ elke macht in."
-->

---
clicks: 1
---

# Welk algoritme groeit bij grote n het snelst?

<Keuze :opties="['100n', '2ⁿ', 'n¹⁰', 'n³ + 5000n²']" :goed="1" />

<!--
CONTROLE 2 en 2b (0:20 tot 0:21), doel 2. Wisbordjes, tegelijk omhoog.
Goed is B: elke macht van n verliest uiteindelijk van 2ⁿ, ook n¹⁰ (vanaf n = 59).
Wie C kiest, ziet dat n¹⁰ bij kleine n hoog is, maar kijkt niet naar grote n. Wie D kiest, laat zich leiden door de grote factor 5000. Wie A kiest, kijkt naar het getal 100 en ziet niet dat 100n lineair is.
CONTROLE 2b (wisbordje): "Is 2ⁿ polynomiaal? Ja of nee." Goed: nee, polynomiaal is een macht van n; bij 2ⁿ staat n in de macht.
Heeft minder dan 80% het goed, ga dan terug naar slide 9, klik 4: "wat gebeurt er na n = 10?"
-->

---
clicks: 4
---

# Bij grote n telt alleen de grootste term

<Term />

<!--
VOORDOEN, hardop denken (0:21 tot 0:26). Eén nieuw idee: de O-notatie als regel. Een algoritme doet 3n² + 5n + 20 stappen. Ik stel mezelf steeds twee vragen: "Welke term wint bij grote n?" "Wat doet de rest?"
Klik 1: n = 10: 3n² = 300, de rest is 70. Totaal 370, ongeveer 3,7 keer n². Klik 2: n = 100: 3n² is bijna alles. Totaal ÷ n² is 3,05. Klik 3: n = 1000: 3,005. Klik 4: n = 10 000: 3,0005.
"De 5n en de 20 worden steeds onbelangrijker. De 3 blijft staan: dat is een vaste factor. Een vaste factor verandert niet wat verdubbelen doet, en dat is wat ik wilde weten."
De regel: houd de grootste term, laat de vaste factor weg. 3n² + 5n + 20 is O(n²). In de O-notatie staat alleen wat bij grote n overblijft.
Ik vergelijk dit met B1.7, opdracht 5e: toen zeiden we al dat de / 2 wegvalt. Nu zien we waarom.
-->

---
clicks: 1
---

# 5n³ + 40n² + 100: welke O-notatie?

<Keuze :opties="['O(n²)', 'O(n⁵)', 'O(2ⁿ)', 'O(n³)']" :goed="3" />

<!--
CONTROLE 3 en 3b (0:26 tot 0:27), doel 2. Wisbordjes, tegelijk omhoog.
Goed is D: de grootste term is 5n³, de 5 valt weg. Wie A kiest, neemt de term met de grootste factor (40). Wie B kiest, telt de machten bij elkaar op (3 + 2). Wie C kiest, noemt de snelste groei die hij kent, terwijl er geen 2ⁿ in de formule staat.
CONTROLE 3b (wisbordje): "Bij n = 10 doet 3n² + 5n + 20 precies 370 stappen. Is 370 de O-notatie? Ja of nee." Goed: nee, de O-notatie noemt de groeiklasse, O(n²), geen aantal stappen.
Heeft minder dan 80% het goed, ga dan terug naar slide 11, klik 4: wat blijft er over bij grote n?
-->

---
clicks: 4
---

# O(n²): vanaf n = 8 hoogstens 4 · n²

Reken 3n² + 5n + 20 uit en vergelijk met 4n².

<Voorspel :rijen="[
  { code: 'n = 7', uit: '202 > 196', bij: 'nog te veel' },
  { code: 'n = 8', uit: '252 ≤ 256', bij: 'eronder' },
  { code: 'n = 9', uit: '308 ≤ 324', bij: 'blijft eronder' },
]" :breed="150" />

<style>
:deep(.vs-rij) { grid-template-columns: 150px 36px 280px 1fr !important; }
:deep(.vs-uit) { white-space: nowrap; }
</style>

<div v-click="4" class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

c = 4 en n₀ = 8: vanaf n₀ hoogstens c · n² stappen.

</div>

<!--
UITLEG stap 4 (0:27 tot 0:31). Eén nieuw idee: wat O precies betekent. Ik denk hardop: "Zojuist zag ik dat het totaal ongeveer 3 keer n² is. Is het ook hoogstens 3 keer n²? Nee: er komt altijd 5n + 20 bij. Dan neem ik een iets grotere factor: 4. Is het hoogstens 4 keer n²? Ik reken het na."
Eerst rekent iedereen n = 7 na op het wisbordje (147 + 35 + 20 = 202, en 4 · 49 = 196), dan klik 1: nog te veel. Dan n = 8 en n = 9 (klik 2 en 3): 252 tegen 256, 308 tegen 324. Klik 4: de zin met c en n₀. "Vanaf 8 blijft het eronder, want n² groeit harder dan 5n + 20."
"Is O(n²)" zegt precies dit: er bestaan een vaste factor c en een grens n₀ waarvoor het aantal stappen vanaf n₀ hoogstens c keer n² is. Hier c = 4 en n₀ = 8. Andere paren mogen ook (c = 5 en n₀ = 5, werkblad opdracht 4b): het gaat erom dat er een paar bestaat.
Dus O zegt niets over kleine n. Daarom kan een O(n²)-algoritme bij kleine n beter zijn dan een O(n)-algoritme (K en L uit B1.7). Verbinding: de betekenis van O naast K en L uit de vorige les van deze unit.
Voor wie doorvraagt: O is een bovengrens. Binair zoeken is ook O(n²), maar dat zegt weinig. We noemen steeds de kleinste klasse die past.
-->

---
clicks: 1
---

# Algoritme P: 100n stappen. Q: n². Wanneer heeft Q meer?

Bij welke n heeft Q meer stappen dan P?

<Keuze :opties="['200', '100', '50', '10']" :goed="0" />

<!--
CONTROLE 4 (0:31 tot 0:32), doel 3. Wisbordjes, tegelijk omhoog. n² > 100n precies als n > 100.
Goed is A: bij n = 200 heeft Q 40 000 stappen en P 20 000. Wie B kiest, vergeet dat ze bij n = 100 gelijk zijn: Q heeft dan niet méér. Wie C of D kiest, ziet niet dat Q bij kleine n minder heeft: bij n = 10 heeft Q 100 en P 1000.
Dit is de les van K en L uit B1.7: de O-notatie zegt iets over grote n, niet over kleine.
Heeft minder dan 80% het goed, schrijf dan samen de twee rijen voor n = 10, 50, 100 en 200 op het bord uit.
-->

---
clicks: 1
---

# Samen: schrijf in O-notatie

Werkblad opdracht 1a. De eerste rij doen we samen.

| stappen | O-notatie |
| --- | --- |
| 5n³ + 2n | |
| n² + 1000n + 50 | |
| 2ⁿ + n⁵ | |

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Een algoritme met 2ⁿ stappen: n = 40 kost 18 minuten. De computer wordt 1024 keer zo snel. Tot welke n kom je nu in 18 minuten? Schrijf het op.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:32 tot 0:37), doel 1 en 2. Werkblad opdracht 1. De eerste rij op het bord (ik doe): grootste term 5n³, factor weg: O(n³). De tweede rij in tweetallen (wij doen): O(n²). De derde rij alleen (jij doet): O(2ⁿ), want 2ⁿ wint van n⁵.
Daarna klik ik en schrijft iedereen het antwoord op opdracht 1b op het wisbordje: 1024 keer sneller is 10 keer verdubbelen (2¹⁰ = 1024), dus 10 erbij: n = 50. Goed: 50.
Wie 1024 × 40 schrijft, denkt lineair. Wie 41 of 42 schrijft, telt niet door: 1024 is tien verdubbelingen.
Heeft minder dan 80% het goed, ga dan terug naar slide 7 en laat de rij 30, 31, 40, 50 zien.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Basis: opdracht 2a, 2b en 3
- Verdieping: 4a, 4b, 5 en de laatste twee rijen van 3a
- Eerste twee minuten: geen hulp
- Vast? Hint, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Maak opdracht 6. Thuis basis: 2c, 2d en 6. Thuis verdieping: 4c–4e, de rest van 5 en 6.

</div>

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:45). Ik begin pas als controle 3, 4 en 5 goed gingen. De klas werkt op papier en een rekenmachine mag.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 3, 4 of 5 onder de 80% zat, werkt eerst met mij aan opdracht 2a (basis) of 3a (verdieping). Ik loop eerst langs de leerlingen die bij controle 4 antwoord B of C kozen en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Huiswerk basis: de rest van opdracht 2 en 3 en opdracht 6 (ongeveer 15 minuten). Verdieping: opdracht 4c tot en met 4e, de rest van 5 en 6 (ongeveer 20 minuten). Opdracht 7 is extra en heeft een computer nodig.
-->

---

# Laat zien wat je meeneemt

1. Een computer wordt 1000 keer zo snel. Wat levert dat op bij 2ⁿ en bij n²?
2. Zet n², 2ⁿ, n en n³ op volgorde van groei. Schrijf 7n³ + 100n in O-notatie.
3. Wat betekent: dit algoritme is O(n²)? Waarom wint O(n) niet bij elke n?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden. 1 (doel 1): bij 2ⁿ ongeveer 10 erbij; bij n² wordt n ongeveer 32 keer zo groot. 2 (doel 2): n, n², n³, 2ⁿ; O(n³). 3 (doel 3): vanaf een zekere n hoogstens een vaste factor keer n²; bij kleine n kan een O(n²)-algoritme minder stappen doen dan een O(n)-algoritme (n² tegenover 100n bij n < 100).
Ik noteer per antwoord het percentage. Ik sorteer de briefjes op vraag 3: wie schrijft dat O(n) altijd wint, ziet niet dat O alleen iets zegt over grote n. Is bij een vraag minder dan 80% goed, dan begin ik de volgende les met één wisbordvraag van dat soort.
-->

---
layout: end
---

# Hoe sla je al die gegevens op?

Volgende les: twee manieren om gegevens op te slaan

<!--
AFSLUITING (0:49). Vooruitblik: B2.1, de eerste les over datastructuren. Hoe je gegevens opslaat, bepaalt hoe snel een algoritme is.
B2.1 volgen havo en vwo allebei; die les bouwt alleen voort op B1.7 en veronderstelt de O-notatie niet.
-->
