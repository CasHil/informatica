---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "G1.3 Het handelsreizigersprobleem: de kortste rondreis"
info: Informatica havo/vwo, keuzethema G Algoritmiek, berekenbaarheid en logica, subdomein G1 Complexiteit.
layout: cover
---

# Het handelsreizigersprobleem

Hoe vind je de kortste rondreis?

<style>
.cover h1 { font-size: 58px !important; }
</style>

<!--
Les G1.3. Vorige les: G1.2 Algoritmen vergelijken op groei. Volgende les: G1.4 Rugzak, rooster en kleuren: meer moeilijke problemen.
Klaarleggen: wisbordjes en stiften, werkblad G1.3 (één per leerling, met de afstandentabel), exit-tickets, rekenmachines.
-->

---
clicks: 1
---

# Bij welke n doen ze evenveel stappen?

X doet 5 · n² stappen. Y doet 400 · n stappen.

<Keuze :opties="['n = 80', 'n = 400', 'n = 2000', 'n = 8']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit G1.2: het kruispunt van twee algoritmen. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: A. 5 · n² = 400 · n geeft n = 80. Controle: 5 · 80 · 80 = 32 000 = 400 · 80.
B: de leerling vergeet de 5. C: de leerling rekent 400 · 5 in plaats van 400 : 5. D: een nul te weinig.
Wie hier twijfelt, deed dat ook op het exit-ticket van G1.2 (P tegen Q).
Tweede vraag, mondeling, uit B1.9: "Je neemt bij elke kruising de kortste kant. Krijg je zo altijd de kortste route?" Nee: het tegenvoorbeeld van B1.9 laat zien dat het fout kan gaan. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Wie ja zegt, denkt dat een goede stap steeds ook het beste eindresultaat geeft; dat heb ik zo nodig bij de regel "steeds naar de dichtstbijzijnde stad". Heeft minder dan 80% het goed, dan vullen we samen n = 10, 80 en 100 in voor beide algoritmen en kijken we waar de getallen gelijk zijn.
-->

---
layout: default
---

# Wat is de kortste rondreis langs vijf steden?

Begin in A, bezoek elke stad één keer en eindig in A. Getallen zijn kilometers. Werkblad: opdracht 0.

| | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| **A** | | 11 | 9 | 3 | 12 |
| **B** | 11 | | 4 | 6 | 13 |
| **C** | 9 | 4 | | 13 | 12 |
| **D** | 3 | 6 | 13 | | 3 |
| **E** | 12 | 13 | 12 | 3 | |

<style>
table { font-size: 22px; }
td, th { padding-top: 4px; padding-bottom: 4px; }
</style>

<!--
ONTDEKKEN (0:03 tot 0:07). Tweetallen, 4 minuten, werkblad opdracht 0 (de tabel staat daar ook). Opdracht: "Vind de kortste rondreis. Schrijf elke rondreis op die je probeert, met de lengte." Ik zeg nog niets over hoeveel rondreizen er zijn.
Alle twaalf rondreizen vanaf A, met lengte: A C B E D: 32 (de kortste). A B C E D: 33. A C B D E: 34. A D B C E: 37. A B D E C: 41. A B C D E: 43. A C E B D: 43. A D C B E: 45. A B E D C: 49. A B E C D: 52. A C D B E: 53. A B D C E: 54.
Wie steeds naar de dichtstbijzijnde stad ging (A, D, E, C, B), kreeg 33: dichtbij, maar niet de beste. Geen oordeel: later in dit thema bekijken we waarom zo'n regel soms goed genoeg is.
Ik loop rond en vraag: "Hoe weet je dat je alle rondreizen hebt?" De leerlingen die systematisch werken, noemen een volgorde (eerst B, dan C, ...). Ik schrijf op het bord hoeveel rondreizen ze elk denken te hebben.
Ik maak er nog geen formule van; die komt op de volgende slide.
-->

---
clicks: 5
---

# Hoeveel rondreizen zijn er?

<Keuzes :n="5" />

<!--
ONTDEKKEN (0:07 tot 0:10). CONTROLE 1 (wisbordje, doel 1): voordat ik klik, vraag ik: "Is A, C, B, E, D (zonder terug naar A) een rondreis langs vijf steden, ja of nee?" Goed: nee, een rondreis gaat langs alle steden én terug naar het begin. Wie ja zegt, vergeet de terugweg naar A.
Eén klik per plek. Bij elke klik zeg ik: "Je staat in A. Hoeveel keuzes heb je voor de eerste stad erna?" De klas schrijft een getal op het wisbordje. Dan klik ik.
Klik 1: vier keuzes (B, C, D of E). Klik 2: drie (één stad is al geweest). Klik 3: twee. Klik 4: één. Het product 4 · 3 · 2 · 1 is 24. Klik 5: maar een rondreis en dezelfde rondreis achterstevoren zijn dezelfde ronde, dus delen we door 2: twaalf rondreizen.
Vergelijk met wat de leerlingen noteerden: "Had je er twaalf? Welke ontbraken er?" Wie 24 had, telde heen en terug dubbel (A C B E D en A D E B C).
Ik zeg waarop de klas let: hoe het aantal keuzes per plek kleiner wordt. Een leerling verklaart waarom ik door 2 deel.
Het product krijgt nog geen naam; die komt na de doelen.
-->

---
clicks: 6
---

# Hoe lang duurt alles proberen?

<RondreisTijd />

<!--
ONTDEKKEN (0:10 tot 0:13). Dezelfde telling voor meer steden. Een computer bekijkt 10⁹ rondreizen per seconde (de rekenafspraak uit G1.1). Bij elke klik voorspelt de klas op het wisbordje: "Hoe lang duurt dit? Seconden, uren, jaren?" Ik kijk niet na.
10 steden: 181 440 rondreizen, minder dan een milliseconde. 15 steden: 43,6 miljard rondreizen, ongeveer 44 seconden. 20 steden: 6,1 · 10¹⁶ rondreizen, ongeveer 704 dagen, bijna twee jaar. 25 steden: bijna 10 miljoen jaar. 30 steden: ruim 10 000 keer de leeftijd van het heelal.
Het aantal steden stijgt met 5, de tijd stijgt van seconden naar miljoenen jaren. Ik zeg waarop de klas let: de eenheid van de tijd (seconden, dagen, jaren). Een leerling verklaart wat hier anders is dan bij 2ⁿ.
Vraag: "Wat is hier anders dan bij 2ⁿ?" De klas merkt dat 2ⁿ per extra stad twee keer zoveel doet, en dat het hier steeds met een groter getal vermenigvuldigt.
Meer zeg ik nu niet; de slide ná de doelen geeft de naam.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Het aantal rondreizen bij n steden uitrekenen
- Bepalen of alles proberen binnen een dag kan
- Uitleggen waarom dit probleem moeilijk is

</Stagger>

<!--
DOELEN (0:13). Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug. Waarom dit ertoe doet: veel echte problemen lijken op dit probleem: bezorgroutes, het boren van gaten in een printplaat, het plannen van een tour. Weten dat een probleem moeilijk is, scheelt maanden zoeken naar een snelle methode die nog niemand gevonden heeft.
Controle: doel 1 bij controle 1, 2 en 5, doel 2 bij controle 3 en het exit-ticket, doel 3 bij controle 4 en het exit-ticket.
-->

---
clicks: 3
---

# n! groeit nog harder dan 2ⁿ

5 · 4 · 3 · 2 · 1 heet 5 faculteit, kort 5!. Bij n steden zijn er (n − 1)! / 2 rondreizen.

<Voorspel :rijen="[
  { code: '5!', uit: '120', bij: '2⁵ is maar 32' },
  { code: '10!', uit: '3 628 800', bij: '2¹⁰ is 1024' },
  { code: '15!', uit: '1 307 674 368 000', bij: '2¹⁵ is 32 768' },
]" :breed="110" />

<style>
:deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 340px 1fr !important; }
</style>

<!--
UITLEG stap 1 (0:14 tot 0:17). Eén nieuw idee: de faculteit n!. Het is het product n · (n − 1) · … · 1. Dat kennen ze van de keuzes op slide 4: 4 · 3 · 2 · 1 is 4!. Bij elke klik voorspelt de klas de uitkomst op het wisbordje.
Bij n steden: (n − 1)! / 2 rondreizen. De min één komt doordat A vastligt, de deling door 2 doordat een rondreis achterstevoren dezelfde is.
Het verschil: 2ⁿ verdubbelt per stap, n! vermenigvuldigt met n. De factor wordt dus steeds groter. Op de ladder van G1.2 staat n! boven 2ⁿ: de steilste sport die we kennen. Bij n = 20 is 2ⁿ ongeveer een miljoen en 20! ongeveer 2,4 · 10¹⁸.
Ik zeg waarop de klas let: hoeveel groter n! is dan 2ⁿ. Een leerling verklaart waarom n! harder groeit.
Wat er niet bij komt: wat de faculteit voor grotere n betekent in formules, en het bewijs dat n! sneller dan elke 2ⁿ groeit (vwo: werkblad opdracht 5e en 5f).
-->

---
clicks: 7
---

# Zeven steden: tel de rondreizen

<Keuzes :n="7" />

<!--
VOORDOEN (0:17 tot 0:20). Ik denk hardop, met één klik per denkstap.
Klik 0: "Zeven steden. Ik begin in A: dat staat vast, want een ronde heeft geen begin. Hoeveel keuzes heb ik voor de eerste stad erna?"
Klik 1: "Zes steden over, dus zes keuzes."
Klik 2: "Één stad is al gebruikt, dus vijf keuzes."
Klik 3: "Vier. Klik 4: drie. Klik 5: twee."
Klik 6: "Nog één stad: één keuze. Ik vermenigvuldig: 6 · 5 · 4 · 3 · 2 · 1 = 720."
Klik 7: "Maar A B C D E F G A en A G F E D C B A zijn dezelfde ronde, alleen achterstevoren. Elke ronde zit er twee keer in. Ik deel door 2: 360 rondreizen."
Ik zeg eerlijk: "Ik stop niet bij de eerste uitkomst. Ik controleer met een kleiner geval: bij vijf steden kwam ik op 12 en dat klopte met onze lijst."
-->

---
clicks: 1
---

# Hoeveel rondreizen zijn er bij 10 steden?

<Keuze :opties="['10!/2', '9!/2', '9!', '10²']" :goed="1" />

<!--
CONTROLE 2 (0:20 tot 0:21). Doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Goed: B. (10 − 1)! / 2 = 9! / 2.
A: de leerling neemt 10! in plaats van 9!, dus vergeet dat A vastligt. C: de leerling vergeet te delen door 2. D: de leerling rekent 10 · 10.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4 en vraag ik: "Hoeveel keuzes heb je voor de eerste stad erna? Wat is het product? Waardoor deel je?"
-->

---
clicks: 1
---

# Is een dag genoeg voor 18 steden?

Er zijn 1,8 · 10¹⁴ rondreizen. De computer bekijkt er 10⁹ per seconde.

<Keuze :opties="['Ja, ongeveer een uur', 'Ja, ongeveer 12 uur', 'Nee, ongeveer 2 dagen', 'Nee, ongeveer 2 jaar']" :goed="2" />

<!--
CONTROLE 3 (0:21 tot 0:22). Doel 2. De klas gebruikt de wisbordjes. Een dag is 8,64 · 10¹³ stappen.
Goed: C. 1,78 · 10¹⁴ rondreizen gedeeld door 10⁹ is 177 844 seconden, ongeveer 2,06 dagen. De grens ligt dus bij 17 steden (ruim 2,9 uur).
A en B: de leerling verwart 10¹⁴ met 10¹³ of rekent in minuten in plaats van seconden. D: de leerling onthoudt dat 20 steden twee jaar duurt (slide 5) en kiest dat.
Heeft minder dan 80% het goed, dan delen we samen op het bord eerst door 10⁹ (aantal seconden) en dan door 86 400 (aantal dagen).
-->

---
clicks: 6
---

# Nakijken is snel, vinden is traag

<Nakijken />

<!--
UITLEG stap 2 (0:22 tot 0:25). Eén nieuw idee: een gegeven rondreis nakijken kost n optellingen; de beste rondreis vinden kost bij alles proberen (n − 1)! / 2 rondreizen. De klas voorspelt eerst: "Hoeveel optellingen kost het om de lengte van deze rondreis te bepalen?"
Dit is een graaf zoals in B1.9: de steden zijn knopen, de afstanden zijn gewichten. Eén klik per kant: 11, 15, 28, 31, 43. De rondreis A B C D E A is 43 km. Vijf optellingen, vijf kanten.
Klik 6: bij 20 steden zijn het 20 optellingen, ook voor een mens met een rekenmachine. Alle rondreizen proberen: 60 822 550 204 416 000.
Ik zeg waarop de klas let: het aantal optellingen. Een leerling verklaart waarom nakijken snel is en vinden niet.
Ik verbind dit met B1.9: dezelfde afstandentabel, nu als graaf.
Dit verschil is de kern van de volgende slide.
-->

---
layout: statement
---

# Voor dit probleem kent niemand een snelle methode

<!--
UITLEG stap 2 (0:25 tot 0:27). De naam: het handelsreizigersprobleem is een klassiek moeilijk probleem. "Klassiek" omdat het al meer dan zestig jaar bekend is; "moeilijk" omdat niemand een methode kent die voor elke invoer snel (polynomiaal) is.
Ik wil eerlijk en precies zijn: er bestaan slimmere methodes dan alles proberen. Een methode met ongeveer n² · 2ⁿ stappen werkt voor 30 steden in een kwartier. Maar 2ⁿ is nog steeds exponentieel: bij 60 steden duurt het ruim honderdduizend jaar. Wat niemand weet, is of er een snelle methode bestaat. Het is ook niet bewezen dat het niet kan. Dat is een open vraag.
Voor bepaalde invoeren zijn heel grote rondreizen wel opgelost, met slimme methodes en veel rekentijd. Dat zegt niets over alle invoeren. Bron: Applegate, Bixby, Chvátal, Cook, Espinoza, Goycoolea, Helsgaun: pla85900 (University of Waterloo, TSP-pagina).
Vwo: de naam voor "nakijken is snel" en "vinden is moeilijk" komt in G1.6 (alleen vwo). Havo hoeft de naam niet te kennen.
Misconceptie: "moeilijk" betekent niet "onmogelijk" en ook niet "een snellere computer lost het wel op".
-->

---
clicks: 1
---

# Welke zin klopt over het handelsreizigersprobleem?

<Keuze :opties="['Nakijken kost net zoveel als vinden', 'Bewezen: er is geen snelle methode', 'Een snellere computer lost het op', 'Nakijken is snel, maar een snelle methode om te vinden is onbekend']" :goed="3" />

<!--
CONTROLE 4 (0:27 tot 0:28). Doel 3. De klas gebruikt de wisbordjes.
Goed: D. Nakijken is n optellingen, en een methode die voor elke invoer snel vindt, is onbekend.
A: de leerling verwart nakijken met alles proberen. B: de leerling denkt dat onbekend hetzelfde is als onmogelijk bewezen. C: de leerling denkt dat de computer het probleem is. Ik verwijs naar slide 5 en G1.2: een computer die 1000 keer sneller is, geeft maar enkele steden extra.
Heeft minder dan 80% het goed, dan laat ik slide 11 opnieuw zien: eerst alleen "nakijken" en dan "vinden", met de getallen 20 en 6 · 10¹⁶ naast elkaar.
-->

---
layout: default
---

# Nu jij: tel de rondreizen

Opdracht 1. Hoeveel rondreizen zijn er? Schrijf het op.

- **a.** 6 steden
- **b.** 8 steden
- **c.** 9 steden

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:28 tot 0:33). Werkblad opdracht 1. Ik doe 1a: "Zes steden. A ligt vast, vijf keuzes erna: 5 · 4 · 3 · 2 · 1 = 120, delen door 2: 60." Wij doen 1b samen op het wisbordje (acht steden): ik help met een vraag ("A ligt vast. Hoeveel keuzes heb je voor de eerste stad erna?") en kom pas daarna uit op 7! / 2 = 2520. Jij doet 1c alleen: negen steden.
Na 1c schrijft iedereen het antwoord op het wisbordje en houdt het op mijn teken omhoog. Goed: 20 160 (8! = 40 320, gedeeld door 2).
Wie 40 320 zegt, vergeet de deling door 2. Wie 362 880 zegt, neemt 9! in plaats van 8! en vergeet dat A vastligt. Ook fout: 81 (9²) of 18.
Heeft minder dan 80% het goed, dan doen we 1c nog een keer klassikaal met de keuzes 8, 7, 6, 5, 4, 3, 2, 1. Het zelfstandig werken wordt dan korter: alleen opdracht 2a en 3.
-->

---
layout: default
---

# Welke opdrachten maak je zelf?

- Havo: opdracht 2a, 2b, 3a tot en met 3d, 4a
- Vwo: opdracht 2a, 3d, 5a tot en met 5c
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Havo 4b, vwo 5d.<br>Thuis havo: 3e, 4b, 4c en 6.<br>Thuis vwo: 2b, 3e, 5d tot en met 5f en 6.

</div>

<Timer :minuten="13" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:46, 13 minuten). Begin pas als controle 4 en 5 goed gingen. Ik zeg wat er op de slide staat en wijs de timer aan. Alles op papier, een rekenmachine mag. De waarden van de faculteiten staan op het werkblad. Ik loop eerst langs de leerlingen die bij controle 4 of 5 twijfelden; wie onder de balk zat, werkt eerst met mij aan opdracht 2a. Ik vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Huiswerk is de rest: havo opdracht 3e, 4b, 4c en 6; vwo opdracht 2b, 3e, 5d tot en met 5f en 6. Voor opdracht 6 is een computer nodig.
-->

---
layout: default
---

# Wat neem je mee uit deze les?

1. Hoeveel rondreizen bij 11 steden?
2. 16 en 19 steden: past het in een dag? (15! ≈ 1,3 · 10¹², 18! ≈ 6,4 · 10¹⁵)
3. Waarom gaat nakijken snel, maar de beste vinden niet?

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur. Vraag 1 is doel 1: 10!/2 = 1 814 400. Vraag 2 is doel 2: 16 steden ongeveer 11 minuten, ja; 19 steden ongeveer 37 dagen, nee. Vraag 3 is doel 3: nakijken is n optellingen, vinden is (n − 1)! / 2 rondreizen en niemand kent een snelle methode.
Na de les sorteer ik op vraag 3. Wie "moeilijk" schrijft zonder "n optellingen tegen veel rondreizen", heeft het contrast nog niet. Die leerlingen krijgen een opmerking op hun briefje en doen thuis opdracht 3e opnieuw.
-->

---
layout: end
---

# Is dit het enige moeilijke probleem?

Volgende les: meer moeilijke problemen

<!--
AFSLUITING (0:49). Vooruitblik: er bestaan er meer, in heel andere vorm: rugzakken, roosters, kleuren. Meer zeg ik niet.
-->
