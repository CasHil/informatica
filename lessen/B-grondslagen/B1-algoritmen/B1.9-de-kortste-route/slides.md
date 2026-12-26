---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B1.9 De kortste route vinden"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B1 Algoritmen.
layout: cover
---

# De kortste route vinden

Hoe vindt een routeplanner de snelste weg?

<!--
Les B1.9, de laatste les van B1 voor havo. Vorige les: klopt een algoritme altijd? (B1.8). Volgende les: B2.1 voor havo, B1.10 (hoe snel groeit het aantal stappen?) voor vwo; volgens de voorgestelde volgorde allebei in leerjaar 5.
Klaarleggen: wisbordjes en stiften, werkblad B1.9 (één per leerling), exit-tickets, potlood en gum.
-->

---
clicks: 1
---

# Bij één invoer is de uitkomst fout. Wat weet je?

Het algoritme slaagde eerst voor honderd tests.

<Keuze :opties="['Het klopt voor alle andere invoer', 'Het is waarschijnlijk fout', 'Het is zeker fout', 'Je weet nog niets zeker']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B1.8: één tegenvoorbeeld is genoeg. Iedereen schrijft een letter op en houdt het bordje tegelijk omhoog. Daarna klik ik.
Goed is C. Wie D kiest, denkt aan geslaagde tests (die bewijzen niets), maar bij een tegenvoorbeeld is het wel bewezen. Wie A kiest, kijkt naar de honderd tests die slaagden. Wie B kiest, weet dat er iets mis is, maar ziet niet dat één tegenvoorbeeld al een bewijs is.
Vervolgvraag: "Waarvoor gebruikt een routeplanner een algoritme?" Zo meteen zoeken we er zelf een.
Tweede vraag mondeling, uit D1.7. Schrijf op het bord: x = 10, while x > 4: x = x - 3. "Welke waarde heeft x als de lus klaar is?" (vier). Wie zeven zegt, stopt na één ronde. Wie één zegt, trekt door tot onder de vier. Een tabel stap voor stap bijhouden heb ik straks nodig.
Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
-->

---

# Wat is de kortste route van A naar F?

De getallen zijn minuten. Schrijf je route en de tijd op.

<Kaart :kaart="1" />

<!--
ONTDEKKEN (0:03 tot 0:05). De getallen zijn minuten fietsen. Tweetallen, twee minuten: "Zoek de kortste route. Schrijf op hoe je het deed en hoe lang het duurt."
Ik loop rond en luister: de meesten proberen een paar routes. Wie kiest steeds de kortste kant? Ik noteer wie wat deed.
Nog geen namen: knoop, kant en gewicht komen straks (slide 8). Tot dan zeg ik "kruising" en "weg".
-->

---
clicks: 5
---

# Steeds de kortste weg: klopt dat?

<Kaart :kaart="1" modus="gulzig" />

<!--
ONTDEKKEN (0:05 tot 0:07). Wie koos in zijn tweetal steeds de kortste weg? Ik laat dat zien, klik voor klik.
De klas voorspelt eerst: "Hoe lang wordt het als je steeds de kortste kant neemt?" Dan klik ik: 3, 2, 3 en 6, samen 14.
Klik 5: er is een route van 11 (A, B, C, E, F). Wie had die? Dit is een tegenvoorbeeld, zoals in B1.8: steeds de kortste weg nemen geeft niet altijd de kortste route.
De klas let op welke kant bij elke kruising wordt gekozen. Een leerling verklaart: "Waarom ging het mis?" Bij C ging het naar D (3), maar E (4) was de slimmere keuze.
Verbinding: dit is het tegenvoorbeeld uit B1.8, nu voor "steeds de kortste weg".
-->

---
clicks: 11
---

# Van welke kruising weet je het zeker?

<Kaart :kaart="1" modus="dijkstra" />

<!--
ONTDEKKEN (0:07 tot 0:12). Bedien deze slide klik voor klik. Bij elke "vast"-klik (2, 4, 6, 8, 10) stel ik eerst de vraag: "Van welke kruising weet je nu zeker hoe ver hij is?" De klas schrijft het op of zegt het, en let op de afstand bij elke kruising. Een leerling verklaart waarom.
Klik 0: A is 0. Klik 1: de buren van A: B krijgt 3, C krijgt 6. Vraag: welke weet je zeker? B (3): elke andere weg naar B is minstens 6. Klik 2: B ligt vast.
Klik 3: vanaf B: C wordt 5, korter dan 6, en D krijgt 10. Vraag: welke weet je zeker? C (5): rechtstreeks vanuit A is het 6, vanuit B is het 5, en elke omweg loopt eerst langs D, en D is al 10 ver. Klik 4: C ligt vast.
Klik 5 en 6: D wordt 8, E wordt 9; D ligt vast. Klik 7 en 8: F krijgt 14; E ligt vast. Klik 9: F wordt 11, korter. Klik 10: F ligt vast. Klik 11: de route.
Ik zeg nog niet "Dijkstra" en ook niet "afstandstabel". De klas zegt de regel in eigen woorden: "De dichtstbijzijnde die nog niet vastligt, ligt vast."
-->

---
layout: statement
build: words
clicks: 1
---

# De dichtstbijzijnde nieuwe kruising ligt <Marker>vast</Marker>

<!--
ONTDEKKEN (0:12 tot 0:13). De ontdekking in één zin, zojuist door een leerling gezegd. Ik wijs op het verschil met slide 4: daar koos je de kruising het dichtst bij waar je staat, hier de kruising het dichtst bij het begin. Ik zeg dat hardop; "dichtstbijzijnde" betekent vanaf nu altijd: de kleinste afstand vanaf A. Nu krijgt het een naam: het algoritme van Dijkstra, genoemd naar de Nederlandse informaticus Edsger Dijkstra (bedacht in 1956, gepubliceerd in 1959).
Wat het algoritme doet: steeds de kruising vastzetten die de kleinste afstand vanaf het begin heeft en nog niet vastligt, en de afstanden van de kruisingen ernaast bijwerken.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De kortste route vinden met een tabel
- Uitleggen waarom de kortste kant kan mislukken
- Een kaart als graaf beschrijven

</Stagger>

<!--
DOELEN (0:13 tot 0:14). Na de ontdekking, zodat de doelen niets verklappen. Waarom dit ertoe doet: routeplanners, het internet en de bezorger van een webwinkel zoeken de kortste route in zo'n kaart.
Doel 1 controleer ik bij controle 2, 3 en 5, doel 2 bij controle 4 en op het exit-ticket, doel 3 bij controle 1 en op het exit-ticket.
-->

---
layout: default
class: cols-2-slide
clicks: 3
---

# Een graaf: knopen, kanten en gewichten

<div class="cols-2">
<div>

Een tekening van punten met lijnen ertussen heet een graaf.

<Stagger :at="1">

- Knoop: een kruising of plaats
- Kant: een weg tussen twee knopen
- Gewicht: het getal bij een kant

</Stagger>

</div>
<div>

<Kaart :kaart="1" :breed="420" />

</div>
</div>

<!--
UITLEG stap 1 (0:14 tot 0:16). Eén nieuw idee: de woorden voor wat jullie al deden. Bij klik 1 wijs ik een knoop aan, bij klik 2 een kant en bij klik 3 een gewicht (hier minuten).
Knopen met kanten ertussen heten een graaf. In deze les staat er bij elke kant een gewicht. Gewichten kunnen ook kilometers of euro's zijn. Twee knopen met een kant ertussen heten buren.
Het woord afstand betekent in deze les altijd hoe ver een knoop van het begin ligt, nooit het getal bij één kant.
Hoe een programma zo'n graaf opslaat, is hier niet nodig. Hier tekenen we de graaf en rekenen we met de hand; meer is niet nodig.
-->

---
clicks: 1
---

# Hoe lang is de route A, C, E, F?

<Kaart :kaart="1" :breed="500" />

<Keuze :opties="['11', '12', '10', '13']" :goed="1" />

<!--
CONTROLE 1 en 1b (0:16 tot 0:17), doel 3. Wisbordjes, tegelijk omhoog. Ik tel de gewichten op: 6 + 4 + 2 = 12.
Wie 11 kiest, geeft de kortste route in plaats van deze. Wie 10 of 13 kiest, rekent fout of leest een gewicht verkeerd: wijs de kanten één voor één aan.
CONTROLE 1b (wisbordje): "Ik teken kaart 1 opnieuw. De knopen staan op andere plekken, de kanten en gewichten blijven gelijk. Is het nog dezelfde graaf? Ja of nee." Goed: ja, alleen de knopen, kanten en gewichten tellen, niet de plek op de tekening.
Heeft minder dan 80% het goed, reken dan samen nog een route uit, bijvoorbeeld A, B, D, F (3 + 7 + 6 = 16).
-->

---
clicks: 11
---

# Zet de dichtstbijzijnde vast, werk de buren bij

<Kaart :kaart="2" modus="dijkstra" tabel />

<!--
VOORDOEN, hardop denken (0:17 tot 0:24). Nieuwe kaart, nu met de afstandstabel. De klas let op welke afstand verbetert; een leerling verklaart waarom D bij klik 5 verbeterd wordt. Drie vragen die ik steeds stel: "Wie ligt vast?" "Wat zijn de buren?" "Is het via mij korter?"
Klik 0: "A is het begin, afstand 0, en vast. De rest is onbekend."
Klik 1: "Buren van A zijn de knopen met een kant naar A. B is 0 + 3 = 3, C is 0 + 5 = 5, D is 0 + 7 = 7. Ik schrijf de afstand en via A op."
Klik 2: "Wie ligt nu vast? De kleinste afstand van de rest: B met 3." Klik 3: "Buren van B: E is 3 + 9 = 12. Nieuw, dus ik schrijf het op."
Klik 4: "De kleinste van wat niet vastligt: C met 5." Klik 5: "Buren van C: D wordt 5 + 1 = 6, korter dan 7, dus ik verbeter D en via wordt C. E wordt 5 + 3 = 8, korter dan 12: verbeterd."
Klik 6 en 7: D (6) ligt vast; F wordt 6 + 4 = 10. Klik 8 en 9: E (8) ligt vast; F via E is 13, niet korter. Klik 10: F (10) ligt vast. Klik 11: de route A, C, D, F, afgelezen via de kolom via, van achter naar voren.
Zeg na klik 5: "Wie vooruit wil, maakt de tabel nu zelf af. Klik 6 tot en met 11 is dan de controle."
Ik zeg bij klik 5 met zoveel woorden: een afstand die ik eerder opschreef, kan ik nog verbeteren zolang de knoop niet vastligt.
-->

---
clicks: 1
---

# Welke knoop zet je nu vast?

Schrijf de naam van één knoop op.

| knoop | afstand | via | vast |
| --- | --- | --- | --- |
| A | 0 | · | ja |
| B | 3 | A | ja |
| C | 5 | A | |
| D | 7 | A | |
| E | 12 | B | |
| F | · | · | |

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 10px">

C: de kleinste afstand (5) van wat nog niet vastligt.

</div>

<style>
table td, table th { padding: 2px 34px 2px 0; font-size: 22px; }
table { margin-top: 2px; width: auto; }
</style>

<!--
CONTROLE 2 en 2b (0:24 tot 0:26), doel 1. Wisbordjes, tegelijk omhoog. Geen meerkeuze: de knopen heten zelf A tot en met F, dus iedereen schrijft de naam van de knoop op. De tabel is de stand van de voordoen-slide na klik 3.
Goed is knoop C: 5 is de kleinste afstand van wat nog niet vastligt.
Wie B schrijft, kiest een knoop die al vastligt. Wie D schrijft, pakt de volgende buur van A of leest de tabel van boven naar beneden zonder te vergelijken. Wie E schrijft, pakt de knoop die het laatst is bijgewerkt of die met de grootste afstand. Wie F schrijft, wil meteen naar het einddoel.
CONTROLE 2b (wisbordje): "Na klik 1 heeft D afstand 7, via A. Ligt D vast? Ja of nee." Goed: nee, D ligt pas vast als hij de kleinste afstand heeft van wat nog niet vastligt.
Heeft minder dan 80% het goed, ga dan op slide 10 terug naar klik 4 en zeg de regel hardop: kleinste afstand van wat nog niet vastligt.
-->

---
clicks: 1
---

# X ligt vast op 5. Welke afstand krijgt Y?

De kant tussen X en Y heeft gewicht 4. Y heeft nu afstand 11.

<Keuze :opties="['9', '11', '4', '15']" :goed="0" />

<!--
CONTROLE 3 en 3b (0:26 tot 0:27), doel 1. Wisbordjes, tegelijk omhoog. Via X is het 5 + 4 = 9, dat is korter dan 11: Y wordt 9, via X.
Wie B kiest, vergeet te vergelijken. Wie C kiest, neemt alleen het gewicht. Wie D kiest, telt 11 + 4.
CONTROLE 3b (wisbordje): "X ligt vast met afstand 5 en de kant X–Y heeft gewicht 4. Is 4 de afstand van Y? Ja of nee." Goed: nee, de afstand telt alle kanten vanaf het begin, het gewicht is één kant.
Heeft minder dan 80% het goed, ga dan op slide 10 terug naar klik 5 en vraag: "is het via mij korter?"
-->

---
layout: default
class: cols-2-slide
clicks: 4
---

# Waarom ligt de dichtstbijzijnde vast?

<div class="cols-2">
<div>

<Kaart :kaart="1" modus="dijkstra" :stap="3" :breed="430" />

</div>
<div>

<Stagger :at="1">

- C heeft 5, de kleinste afstand
- Rechtstreeks vanuit A of B: niet korter
- Elke omweg loopt eerst langs D
- D is al 10 ver, dus langer

</Stagger>

</div>
</div>

<!--
UITLEG stap 2 (0:27 tot 0:29). Eén nieuw idee: waarom je de kleinste afstand mag vastzetten. Dit is de zin die na elke ronde waar blijft (B1.8): alle knopen die vastliggen, hebben hun echte kortste afstand. Verbinding: de zin van vorige les, nu voor de knopen die vastliggen.
Stand: A en B liggen vast; C heeft 5 en D heeft 10. Eerst stel ik de vraag, dan pas klik ik: "Kan er nog een kortere weg naar C bestaan?" Twee leerlingen proberen het.
Klik 2: de wegen die rechtstreeks uit een vaste knoop komen, zijn al meegeteld: vanuit A is het 6, vanuit B is het 3 + 2 = 5. Klik 3 en 4: elke andere weg naar C moet eerst het vaste gebied uit, naar een knoop die nog niet vastligt. Dat kan hier alleen D zijn, en D is al 10 ver.
Hardop: "Een omweg naar C loopt eerst langs een andere knoop die nog niet vastligt. Die knoop is minstens zo ver als C, want C had de kleinste afstand. En daarna wordt de weg alleen maar langer. Dus niets is korter dan 5."
Vraag: "Bij welk soort gewicht klopt deze redenering niet?" Geef geen antwoord: vwo zoekt het uit in opdracht 3.
-->

---
clicks: 1
---

# Welke knoop mag je nu vastzetten, en waarom?

Alleen het begin ligt vast. P heeft afstand 4, Q heeft 6, R heeft 9.

<Keuze :opties="['Q, want hij ligt in het midden', 'R, want hij is het verst', 'P, want elke andere weg is minstens 6', 'Geen: je moet eerst alles weten']" :goed="2" />

<!--
CONTROLE 4 (0:29 tot 0:31), doel 2. Wisbordjes, tegelijk omhoog. De knopen heten hier P, Q en R, zodat de letter op het wisbordje (A tot en met D) niet verward wordt met de naam van een knoop.
Goed is C (knoop P): elke andere weg naar P begint met een stuk naar Q (6) of R (9), dus is minstens 6.
Wie A of B kiest, kiest om een reden die niets met de afstand te maken heeft. Wie D kiest, ziet niet dat de kleinste afstand genoeg is.
Heeft minder dan 80% het goed, laat dan slide 13 nog een keer zien, met de vraag "Waar zou een kortere weg moeten beginnen?"
-->

---
clicks: 1
---

# Samen: kaart 3 op het werkblad

Maak de afstandstabel af. Ronde 1 en 2 doen we samen.

<Kaart :kaart="3" :breed="520" />

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Hoe ver is F van A? Schrijf het getal op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:31 tot 0:37), doel 1. Werkblad opdracht 1. Ik zeg eerst: de tabel op het werkblad is die van slide 10, maar nu krijgt elke ronde een eigen regel. Zo kun je terugzien welke afstand je hebt verbeterd.
Ronde 1 en 2 doe ik op het bord en de klas zegt mee: A vast, B is 5 en D is 2; D vast, B wordt 4 (verbeterd) en E wordt 6. Ronde 3 en 4 in tweetallen. Ronde 5 en 6 alleen.
Na de tabel schrijft de klas de afstand van F op het wisbordje. Goed: 9 (route A, D, E, F). Wie 11 schrijft, geeft de afstand van C, de knoop die het laatst vast kwam. Wie 15 schrijft, nam steeds de kortste kant (A, D, B, C, F). Wie 16 schrijft, nam A, B, C, F en heeft B niet verbeterd.
Heeft minder dan 80% het goed, maak dan samen de tabel rij voor rij op het bord af.
-->

---
layout: default
class: cols-2-slide
---

# Nu jij: werk alleen verder op het werkblad

<div class="cols-2">
<div>

- Havo: opdracht 2
- Vwo: opdracht 2a, 2b en 3
- Eerste twee minuten: geen hulp
- Vast? Hint, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Maak opdracht 4a. Thuis havo: de rest van 2, en 4. Thuis vwo: de rest van 3, 4a en 5.

</div>

<Timer :minuten="8" />

</div>
<div>

<Kaart :kaart="4" :breed="440" />

</div>
</div>

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:45). Kaart 4 staat op de slide, voor opdracht 2. Ik begin pas als controle 2, 3 en 5 goed gingen. De klas werkt op papier.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 4a).
Wie bij controle 2, 3 of 5 onder de 80% zat, werkt eerst met mij aan de eerste rondes van opdracht 2. Ik loop eerst langs de leerlingen die bij controle 5 niet het goede getal hadden en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Huiswerk havo: de rest van opdracht 2 en opdracht 4 (ongeveer 15 minuten). Vwo: de rest van opdracht 3, opdracht 4a en 5 (ongeveer 20 minuten). Opdracht 6 is extra en heeft een computer nodig.
-->

---
layout: default
class: cols-2-slide
---

# Laat zien wat je meeneemt

<div class="cols-2">
<div>

1. Wat zijn op een metrokaart de knopen, kanten en gewichten?
2. Waarom is van A naar D steeds de kortste kant fout?
3. Welke afstand geeft Dijkstra aan D, en via welke knoop?

</div>
<div>

<Kaart :kaart="5" :breed="420" />

</div>
</div>

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Vraag 2 en 3 gaan over de kaart op de slide (A-B 1, B-D 9, A-C 2, C-D 3).
Antwoorden. 1 (doel 3): knopen zijn de stations, kanten de verbindingen, gewichten de reistijden. 2 (doel 2): steeds de kortste kant geeft A, B, D = 10, maar A, C, D = 5. 3 (doel 1): D = 5 via C (via B was het 10).
Ik noteer per antwoord het percentage. Ik sorteer de briefjes na de les op vraag 2: wie "het kost meer" schrijft zonder voorbeeld, heeft het tegenvoorbeeld nog niet begrepen. Is bij een vraag minder dan 80% goed, dan begin ik de volgende les met één wisbordvraag van dat soort.
-->

---
layout: end
---

# Hoe snel is dit eigenlijk?

Hierna: datastructuren. Vwo eerst: groei vergelijken

<!--
AFSLUITING (0:49). Vooruitblik. Dit is de laatste gezamenlijke les van B1. Voor vwo volgt B1.10, waar ze uitrekenen hoe snel het aantal routes groeit als je alle routes zou proberen (opdracht 5 is de aanloop). Daarna gaat de reeks voor iedereen verder met B2, datastructuren. Volgens de voorgestelde volgorde is dat allemaal in leerjaar 5.
-->
