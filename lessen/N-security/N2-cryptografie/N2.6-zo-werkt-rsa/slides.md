---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "N2.6 Hoe RSA-versleuteling werkt"
info: Informatica havo/vwo, keuzethema N Security, subdomein N2 Maatregelen. Alleen vwo.
layout: cover
---

# Hoe RSA-versleuteling werkt

Iedereen mag jouw slot hebben. Waarom kraakt niemand het?

<!--
Les N2.6, alleen vwo. Vorige les in het thema: N2.5 (eindopdracht). Havo slaat deze les over.
Ik leg klaar: per leerling een wisbordje, een stift, het werkblad N2.6, een briefje voor het exit-ticket en een computer met Python 3.11 of nieuwer. Zelf heb ik ook een computer.
Het werkblad deel ik pas uit op slide 13. Eerder verklapt het de ontdekking. Het beginprogramma moet digitaal te kopiëren zijn.
Tijden in de notities zijn de tijden uit het lesplan; ze tellen op tot 50 minuten.
-->

---
clicks: 1
---

# Wie kan Noors kistje openmaken?

Noor sloot het met Sams open slot.

<Keuze :opties="['Noor zelf', 'Iedereen met het open slot', 'Alleen Sam', 'De meeluisteraar']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:02). CONTROLE 1. Ophalen uit E2.2 en N2.2: publieke en private sleutel, het hangslot.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C. Het slot dichtdoen kan iedereen, openmaken kan alleen wie de sleutel heeft.
Wie A of B kiest, denkt dat wie het slot heeft ook de sleutel heeft: twee verschillende dingen. Wie D kiest, ziet niet dat de meeluisteraar het slot wel heeft maar de sleutel niet.
Heeft minder dan 80% het goed, dan laat ik het hangslot-beeld van E2.2 (open slot en sleutel van Sam) nog één keer zien voordat ik verderga.
Ik stel ook een traceervraag uit D1.15, mondeling: "for letter in "AB": print(letter). Wat staat er op het scherm?" (A en daarna B, onder elkaar). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie dit fout naloopt, kan het programma van opdracht 2 nog niet lezen.
Overgang: "Dat is het beeld. In N2.2 was de valdeur een lijst met namen. Vandaag zie je waar een echt slot van gemaakt is: van getallen."
-->

---
clicks: 1
---

# Wat is 37 % 12?

Je kent % uit de lessen over rekenen in Python.

<Keuze :opties="['1', '3', '12', '25']" :goed="0" />

<!--
VOORKENNIS (0:02 tot 0:04). CONTROLE 2. Ophalen uit D1.4: % geeft de rest bij deling. Dat is de klok waarmee RSA rekent.
Goed: A (37 = 3 × 12 + 1).
Wie B kiest, geeft het aantal keer dat 12 erin past (dat is 37 // 12). Wie C kiest, geeft de deler. Wie D kiest, trekt 12 één keer af en stopt.
Heeft minder dan 80% het goed, dan teken ik een klok van 12 en loop ik 37 uur door: 12, 24, 36, nog één uur. Ik zeg: "de rest is waar de klok staat".
-->

---

# Twee opdrachten, twee minuten

- Kant A: reken 53 × 47 uit.
- Kant B: 2491 is twee priemgetallen keer elkaar. Welke?
- Een priemgetal deel je alleen door 1 en zichzelf.
- Klaar? Steek je hand op.

<Timer :minuten="2" />

<!--
ONTDEKKEN (0:04 tot 0:07). Ik deel de klas in twee helften, zonder uit te leggen dat het twee kanten van hetzelfde is. Ik zeg niet welke opdracht "makkelijk" is.
Een priemgetal is deelbaar door 1 en door zichzelf, niet door iets anders. Kant B mag een rekenmachine gebruiken, maar mag niet zoeken in een lijst op internet.
Ik start de timer en loop rond: Kant A is meestal na een halve minuut klaar (2491). Kant B probeert 2, 3, 5, 7, 11 ... en zit na twee minuten vaak nog te zoeken.
Na twee minuten zeg ik: "Wie is klaar? Hand omhoog." Ik tel per kant. Ik zeg het antwoord van B niet: 47 × 53 = 2491, dus de antwoorden van A en B zijn elkaars begin en eind. Ik laat ze dat zelf zien.
Ik vraag: "Wat viel op?" Ik verwacht: vooruit is snel, terug is traag.
-->

---
clicks: 4
---

# Hoeveel pogingen kost ontbinden?

<EenRichting />

<!--
ONTDEKKEN (0:07 tot 0:12). Ik bedien de slide met klikken. Het beeld hangt alleen af van het kliknummer: vooruit, terug en springen geven hetzelfde beeld.
Rij 1 staat er al: dit is jullie opdracht. Vermenigvuldigen: 4 cijferstappen (2 cijfers maal 2 cijfers). Ontbinden: 46 pogingen, want je deelt door 2, 3, 4 ... tot 47.
De klas let op twee dingen: hoe de balk van het ontbinden groeit en hoe de balk van het vermenigvuldigen. Na elke klik verklaart een leerling, gekozen met een naamstokje, waarom het getal zo groeit.
Voordat ik klik, laat ik de klas voorspellen: "Priemgetallen van 4 cijfers. Hoeveel pogingen?" Op het wisbordje schrijven ze een getal in de goede orde van grootte. Klik 1: 1008. Klik 2 (6 cijfers): 100 002. Klik 3 (8 cijfers): ruim 10 miljoen. De vermenigvuldiging blijft klein: 16, 36, 64.
Ik let op de schaal: elke lijn is 10 keer zoveel. De balk voor ontbinden lijkt langzaam te groeien, maar elke lijn is een factor 10.
Klik 4: bij priemgetallen van 300 cijfers heb je 10 tot de macht 300 pogingen nodig. Een computer die een miljard pogingen per seconde doet, is dan nog 10 tot de macht 291 seconden bezig; het heelal is ongeveer 4 keer 10 tot de macht 17 seconden oud.
Ik zeg eerlijk dat dit de simpelste manier van ontbinden is: delen tot het lukt. Er bestaan slimmere methoden (zeefmethoden) die veel sneller zijn, maar ook die kraken een n van 2048 bit niet. Daarom kiest men zulke grote n.
Ik vraag aan de klas: "Wat zou je met zo'n eenrichtingsstraat kunnen bouwen?" Ik laat twee gokken komen. Ik zeg dan: het slot. "Dit is de som die N2.2 beloofde: de valdeur van een echt slot."
CONTROLE 2b (mondeling, wisbordje ja of nee): "Is 47 × 53 = 2491 uitrekenen ook ontbinden?" Goed: nee, dat is vermenigvuldigen. Nieuw geval om af te sluiten: "Wat kost meer werk: 31 × 37 uitrekenen, of 1147 ontbinden in twee priemgetallen?" Ontbinden.
-->

---

# Na deze les kun je dit

- Uitleggen waarom een open slot veilig is
- Versleutelen en ontsleutelen met de functie pow
- De private sleutel d uitrekenen

Zo zie je dat het slot van HTTPS rekenwerk is, geen magie.

<!--
LEERDOELEN (0:12 tot 0:13). Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug. Waarom: in E2.2 was het slot een plaatje. Nu zien ze dat een computer het echt met getallen doet, en waarom het veilig is.
Doel 1 controleer ik bij controle 5 en in het exit-ticket (vraag 1). Doel 2 bij controle 3 en 4 en in het exit-ticket (vraag 2). Doel 3 bij controle 6 en in het exit-ticket (vraag 3).
Wat er niet in zit: waarom de formule altijd klopt (het bewijs staat bij wiskunde, de stelling van Euler), hoe je grote priemgetallen vindt, en hoe je met RSA een lange tekst versleutelt.
-->

---
clicks: 3
---

# Versleutelen is rekenen met de rest

Je letter is m (A is 1). Het versleutelde getal is c = m ** e % n, met n = 55 (een klok met 55 plekken) en e = 3. Schrijf elke uitkomst eerst zelf op.

<Voorspel :breed="260" :rijen="[
  { code: '8 ** 3 % 55', uit: '17', bij: 'de letter H wordt 17' },
  { code: '5 ** 3 % 55', uit: '15', bij: '125 min twee keer 55' },
  { code: '2 ** 3 % 55', uit: '8', bij: 'blijft onder 55' },
]" />

<!--
UITLEG stap 1 (0:13 tot 0:17). Eén nieuw idee: versleutelen is m tot de macht e, en dan de rest bij n. De klok is n = 55. Alles wat je krijgt, past op de klok.
Eerst laat ik ze voorspellen: bij elke rij schrijven ze op hun wisbordje wat eruit komt en kijken we dan. Ik klik per rij.
Eerste rij hardop: "H is de achtste letter, dus m is 8. Acht tot de derde is 512. 512 gedeeld door 55: negen keer past erin, 495. Rest 17. De H wordt het getal 17."
Python heeft hiervoor een kortere vorm die ik straks gebruik: pow(8, 3, 55). Hetzelfde antwoord, maar bij echte getallen veel sneller, omdat Python onderweg de rest neemt.
n en e samen vormen het open slot. Iedereen mag ze kennen. Hoe je terugkomt, laat ik nog buiten beschouwing.
Nieuw geval om af te sluiten, na controle 3: "Wat is 7 ** 3 % 55, de G?" 343 min 6 maal 55 is 13.
-->

---
clicks: 1
---

# Wat is 9 ** 3 % 55?

Dat is de letter I met hetzelfde slot.

<Keuze :opties="['3', '14', '27', '729']" :goed="1" />

<!--
CONTROLE 3 (0:17 tot 0:19). De klas rekent op papier, schrijft de letter van het antwoord op het wisbordje en houdt het op mijn teken omhoog. Pas daarna klik ik.
Goed: B (9 ** 3 is 729, 13 keer 55 is 715, rest 14).
Wie C kiest, doet 9 maal 3 in plaats van 9 tot de macht 3. Wie D kiest, vergeet de rest bij 55. Wie A kiest, deelt 9 door 3.
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord, 6 ** 3 % 55 (216, rest 51). Ik laat slide 7 nog eens zien.
-->

---
clicks: 7
---

<script setup>
const codeO = `n = 55
e = 3
d = 27
m = 8
c = pow(m, e, n)
terug = pow(c, d, n)
print(c, terug)`
const stappenO = [
  { regel: 1, vars: { n: 55 }, zeg: 'Dit is de klok. Iedereen mag n weten.' },
  { regel: 2, vars: { e: 3 }, zeg: 'Het getal e hoort bij het slot. Ook openbaar.' },
  { regel: 3, vars: { d: 27 }, zeg: 'Dit is de sleutel. Alleen Sam kent hem.' },
  { regel: 4, vars: { m: 8 }, zeg: 'Noor wil de H sturen: m is 8.' },
  { regel: 5, vars: { c: 17 }, zeg: 'Noor doet het slot dicht: pow(8, 3, 55) is 8 ** 3 % 55, dus 8 tot de 3, rest bij 55. Dat geeft 17.' },
  { regel: 6, vars: { terug: 8 }, zeg: 'Sam doet het open met zijn sleutel: 17 tot de 27, rest bij 55. Dat geeft weer 8.' },
  { regel: 7, uit: '17 8', zeg: 'De 17 ging over het internet. De 8 is alleen bij Sam.' },
]
</script>

# Hoe krijgt Sam de letter terug?

<CodeSpoor :code="codeO" :stappen="stappenO" />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:19 tot 0:24). Eén nieuw idee: dezelfde soort som, met een ander getal d, draait het slot terug. Eén klik per stap.
Per klik zeg ik:
Klik 1: "Eerst n. 55. Dat is de klok. Iedereen mag n weten."
Klik 2: "Dan e. 3. Samen met n is dat het open slot. Ook openbaar."
Klik 3: "En d. 27. Dit is de sleutel. Alleen Sam kent die. Waar hij vandaan komt, zien we zo."
Klik 4: "Noor wil de H sturen. H is de achtste letter, dus m is 8."
Klik 5: "Noor doet het slot dicht: 8 tot de derde is 512, rest bij 55 is 17. In Python: pow(8, 3, 55). De 17 gaat over het internet."
Klik 6: "Sam doet het open: 17 tot de 27, rest bij 55. Wat komt eruit? Ik vraag het eerst aan jullie." Daarna klik ik: 8.
Klik 7: "De 17 was onderweg te zien, de 8 niet. Wie alleen het slot heeft, kan van 17 niet terug naar 8."
Ik loop de code regel voor regel na en zeg de waarden hardop. De klas let bij klik 6 op de waarde van terug ten opzichte van m; een leerling verklaart waarom ze gelijk zijn. Haken leerlingen af, dan ga ik terug naar de klok van slide 3 en reken één voorbeeld met de hand.
Voordat ik klik 6 doe, vraag ik: "Wat denken jullie dat er uitkomt?" Het antwoord is 8. Dan vraag ik waarom het niet gewoon een ander getal kan zijn. Dat is het wonder van RSA: d is zo gekozen. Hoe, zien we over een minuut.
Na klik 6: "Waarom 17 tot de 27 niet gewoon met ** doen?" 17 tot de 27 heeft 34 cijfers. Bij echte getallen zijn dat er duizenden. pow neemt de rest onderweg, dus de getallen blijven klein.
Ik zeg erbij: dit werkt voor elke m van 0 tot 54. Dat controleren we op het werkblad (opdracht 2, programma testen).
Nieuw geval om af te sluiten: "Noor stuurde de G en kreeg 13. Sam ontsleutelt de 13 met d = 27 en n = 55. Wat komt eruit?" pow(13, 27, 55) is 7, de G.
-->

---
clicks: 1
---

# Welke twee getallen vormen het open slot?

Alles wat iedereen mag kennen.

<Keuze :opties="['d', 'p en q', 'n en d', 'n en e']" :goed="3" />

<!--
CONTROLE 4 (0:24 tot 0:26). De klas schrijft, de bordjes gaan op mijn teken omhoog, dan klik ik.
Goed: D. Het slot is n en e. De letter c (17) is ook openbaar, maar die is geen onderdeel van de sleutel.
Wie A of C kiest, legt d bij het slot: dan kan iedereen openmaken. Wie B kiest, legt de geheimen bij het slot: p en q verklappen d (dat zien we nu).
Heeft minder dan 80% het goed, dan ga ik terug naar slide 9 en wijs ik de drie variabelen n, e, d aan: twee rechts van "openbaar", één van Sam.
Overgang: "Maar waar komt die 27 vandaan?"
-->

---
clicks: 8
---

<script setup>
const codeD = `p = 5
q = 11
n = p * q
phi = (p - 1) * (q - 1)
e = 3
d = 1
while e * d % phi != 1:
    d = d + 1
print(d)`
const stappenD = [
  { regel: 1, vars: { p: 5 }, zeg: 'Sam kiest twee priemgetallen. Eerst p.' },
  { regel: 2, vars: { q: 11 }, zeg: 'En q. Deze twee houdt hij voor zich.' },
  { regel: 3, vars: { n: 55 }, zeg: 'De klok is het product: 5 maal 11 is 55.' },
  { regel: 4, vars: { phi: 40 }, zeg: 'Phi is 4 maal 10. Hier heb je p en q voor nodig.' },
  { regel: 5, vars: { e: 3 }, zeg: 'e kiest hij zelf, zonder gemeenschappelijke deler met phi.' },
  { regel: 6, vars: { d: 1 }, zeg: 'Hij zoekt d: ik begin bij 1.' },
  { regel: 7, vars: { d: 27 }, zeg: 'De lus probeert 1, 2, 3 ... tot e maal d, rest bij phi, gelijk is aan 1. Bij 27: 81 % 40 = 1.' },
  { regel: 9, uit: '27', zeg: 'Dat is de d van de vorige slide.' },
]
</script>

# Zo reken je d uit p, q en e

<CodeSpoor :code="codeD" :stappen="stappenD" />

<!--
UITLEG stap 3 en VOORDOEN, hardop denken (0:26 tot 0:31). Eén nieuw idee: d hangt aan phi, en phi hangt aan p en q. Eén klik per stap. Per klik zeg ik:
Klik 1: "Sam kiest een priemgetal. 5."
Klik 2: "En een tweede. 11. Die twee houdt hij voor zich."
Klik 3: "De klok is het product: 5 maal 11 is 55."
Klik 4: "Nu phi. 4 maal 10 is 40. Hier heb je p en q voor nodig."
Klik 5: "Dan e. 3. Ik kies hem zelf, maar hij mag geen deler gemeen hebben met 40."
Klik 6: "Nu zoek ik d. Ik begin bij 1."
Klik 7: "De lus probeert 1, 2, 3, tot e maal d, rest bij 40, gelijk is aan 1. Bij 27: 3 maal 27 is 81, en 81 min 2 maal 40 is 1. Stop."
Klik 8: "Dat is de d van de vorige slide. Wie phi niet kent, kan hem niet zo vinden."
Ik zeg bij klik 4: "Phi is (p min 1) maal (q min 1). Zonder p en q kun je phi niet uitrekenen. En zonder phi vind je d niet." Dat is waar het slot op rust.
Ik zeg bij klik 7: de lus zoekt het getal waarbij e maal d, rest bij phi, gelijk is aan 1. Waarom dat d werkt, is wiskunde (de stelling van Euler). Wij controleren het alleen met Python.
Python heeft ook pow(e, -1, phi) dat meteen d geeft. Dat is een uitbreiding voor de verdiepingsroute.
Eén regel over e: het mag geen deler gemeen hebben met phi. Met phi = 40 is e = 5 verboden (5 deelt 40), e = 3 mag.
Nieuw geval om af te sluiten: "p = 3 en q = 19, e = 5. Wat zijn n en phi?" 57 en 36; d is 29, want 5 maal 29 is 145 en 145 min 4 maal 36 is 1.
-->

---
clicks: 1
---

# Wat heeft de aanvaller nog nodig om d te vinden?

Hij ziet n, e en het versleutelde getal.

<Keuze :opties="['p en q', 'n', 'e', 'het versleutelde getal c']" :goed="0" />

<!--
CONTROLE 5 (0:31 tot 0:33). De klas schrijft, de bordjes gaan op mijn teken omhoog, dan klik ik.
Goed: A. Zonder p en q geen phi, zonder phi geen d. Hij moet n eerst ontbinden: dat is de eenrichtingsstraat van de ontdekking. Bij n = 55 is dat in een seconde gedaan, bij een n van 600 cijfers niet.
Wie B, C of D kiest, noemt iets wat de aanvaller al heeft. Ik vraag: "Staat dat in het open slot?" Ja. Het ontbrekende is het geheim.
Heeft minder dan 80% het goed, dan bekijk ik slide 5 nog één keer, klik 3, en vraag ik: "Wat gebeurt er hier bij het ontbinden?"
Doel 1 is hiermee gecontroleerd; het exit-ticket (vraag 1) vraagt het opnieuw.
CONTROLE 5b (mondeling, wisbordje ja of nee): "p = 5 en q = 11. Is phi hetzelfde getal als n?" Goed: nee, n is 55 en phi is 40. Wie ja zegt, rekent phi als p maal q; ik laat n en phi apart opschrijven.
-->

---
clicks: 1
---

# Sam kiest p = 3, q = 17 en e = 3. Wat is d?

Eerst phi. Dan zoek je d met 3 × d % phi = 1.

<Keuze :opties="['3', '7', '11', '32']" :goed="2" />

<!--
BEGELEIDE INOEFENING (0:33 tot 0:38). Eerst op het werkblad opdracht 1: ik doe 1a (n en phi voor p = 3, q = 11: 33 en 20), wij doen 1b (d zoeken: 7, want 3 maal 7 is 21, rest bij 20 is 1), daarna jij doet.
CONTROLE 6. Iedereen rekent zelf: n = 51, phi = 2 maal 16 = 32. Zoek d met 3 maal d, rest bij 32, gelijk aan 1. De klas schrijft, de bordjes gaan op mijn teken omhoog, dan klik ik.
Goed: C (33 % 32 = 1). 
Wie B kiest, nam de d van de vorige sleutel (7): 21 % 32 is 21, niet 1. Wie A kiest, nam e. Wie D kiest, nam phi.
Wie phi verkeerd uitrekent (3 maal 17 is 51, dat is n, geen phi): dat is de grootste vergissing. Ik laat ze n en phi apart opschrijven.
Heeft minder dan 80% het goed, dan doe ik opdracht 1b nog eens klassikaal. Daarna werkt de klas zelfstandig, met opdracht 1c eerst.
-->

---

# Nu jij, kies je route

- Basis doet 1c, 2a, 2b.
- Verdieping doet 2a, 4a-4c.
- De eerste twee minuten werk je alleen.
- Vast? Hint, dan buur, dan ik.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Thuis basis: 1d, 1e, 2c-2h, 3, 4a-4d. Verdieping: 1d, 1e, 2b, <span style="white-space: nowrap">2d-2h</span>, 4d-4f, 5. Klaar? Opdracht 6.

</div>

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 5 en 6 goed gingen. Ging het niet goed, dan doe ik eerst opdracht 1b klassikaal en kort ik de tijd in.
Ik zeg de zes punten: wat (de route), hoe (opdracht 1c alleen, opdracht 2 en 4 in een tweetal met bestuurder en navigator die ik heb samengesteld; de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (de hints onderaan het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 5 of 6 onder de 80% bleef, werkt eerst met mij aan opdracht 1c. Ik vraag onderweg "Hoe controleer je dat?" of "Wat is je volgende stap?".
Basis in de les: 1c (2 minuten), 2a en 2b (5 minuten met opstarten). Verdieping: 2a (3 minuten, het programma draaien) en 4a tot en met 4c (ontbinden en d uitrekenen, 5 minuten). De rest is huiswerk.
Ik loop eerst langs wie bij controle 5 of 6 twijfelde. Waar nodig sluit ik af met: "Wat is p, wat is q, wat is phi?"
Computers: iedereen start Python in de eerste minuut. Wie Python niet snel start, doet 1c op papier.
-->

---

# Wat neem je mee uit deze les?

1. Waarom mag iedereen n en e kennen?
2. n = 33, e = 3. Versleutel m = 4.
3. p = 5, q = 13, e = 5. Is d = 29 goed?

<!--
EXIT-TICKET (0:46 tot 0:49). De klas schrijft de antwoorden op een briefje met naam en levert het in bij de deur. Elk doel komt terug: vraag 1 doel 1 (uitleggen), vraag 2 doel 2 (toepassen), vraag 3 doel 3 (toepassen).
Antwoorden: 1) Er is geen d uit te rekenen zonder p en q, en n ontbinden kost voor grote n te veel werk. 2) 4 tot de 3 is 64, rest bij 33 is 31. 3) phi is 4 maal 12 is 48; 5 maal 29 is 145; 145 % 48 is 1. Ja.
Na de les noteer ik per antwoord het percentage. Is bij vraag 3 minder dan 80% goed, dan doe ik in de eerstvolgende vwo-les opdracht 1c nog een keer met de leerlingen die phi niet konden uitrekenen.
-->

---
layout: statement
---

# Een echte n heeft 617 cijfers

<!--
AFSLUITING (0:49 tot 0:50). Wat wij deden is speelgoed: bij n = 55 is ontbinden in één seconde gedaan. Een echte n van 2048 bit heeft 617 cijfers.
Bovendien versleutelt echte RSA niet letter voor letter (dat is met 26 letters en de open sleutel te kraken door alle letters te versleutelen en te vergelijken, werkblad opdracht 5). RSA versleutelt hooguit een korte sleutel; daarna doet een snel geheimschrift het werk. HTTPS stuurde de sessiesleutel vroeger zo op. Nu spreken browser en server hem af met Diffie-Hellman (E2.2), en zet RSA vooral handtekeningen (N2.3).
Opdracht 6 (omgekeerd gebruiken: met d tekenen, met e controleren) is de handtekening in getallen, die N2.3 als doosje liet zien: als huiswerk voor wie wil. In de taal van N1.5: een te kleine n is de kwetsbaarheid en wie kan ontbinden is de bedreiging. Het gevolg is groot, en de kans wordt snel kleiner naarmate n groter is.
-->
