---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.13 Lijsten: veel waarden in één variabele"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Lijsten

Dertig cijfers, en je wilt er één zien. Hoe?

<!--
VOORAF. Les D1.13. Vorige les: wat een functie wel en niet kan zien (D1.12). Volgende les: door een lijst lopen (D1.14).
Klaarleggen: wisbordjes en stiften, werkblad D1.13 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
Uit D1.12, alleen als het daar nodig bleek: veel briefjes met 100 bij vraag 1 van het exit-ticket, dan begin ik met dat programma en de twee kaders op het bord (3 minuten, zie het lesplan). Is de vwo-instructie van D1.12 vervallen, dan zet ik de dia's van D1.12 klaar op slide 17 voor het zelfstandig werken.
-->

---
clicks: 1
---

# Welke getallen levert range(5)?

<Keuze :opties="['1 2 3 4 5', '0 1 2 3 4', '0 1 2 3 4 5', 'Alleen 5']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.8. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: range begint bij 0 en de stop doet niet mee. Vijf getallen, van 0 tot en met 4.
Wie A kiest, telt vanaf 1. Wie C kiest, laat de stop meedoen. Wie D kiest, ziet range als één getal.
Tweede vraag mondeling, uit S.2: "Een vakje op het raster van de robot heette bijvoorbeeld C3. Waarom wijst zo'n naam precies één vakje aan?" (een letter en een nummer samen). Wie "gewoon omdat het zo heet" zegt, vraag ik wat er gebeurt als twee vakjes dezelfde naam hadden.
Brug: "In D1.8 zei ik: computers tellen vanaf 0, en bij lijsten komt dat goed uit. Vandaag zie je waarom." Deze vijf getallen komen straks terug onder de vakjes.
-->

---

# Hoe print je het cijfer met dat nummer?

```python
cijfer1 = 7
cijfer2 = 5
cijfer3 = 8
cijfer4 = 6
cijfer5 = 9
nummer = int(input("Welk cijfer? "))
```

Werkblad, opdracht 1. In tweetallen, drie minuten.

<!--
ONTDEKKEN (0:03 tot 0:08). Werkblad, opdracht 1, in tweetallen. Vijf cijfers in vijf vakjes. De gebruiker typt een nummer, het programma moet dat cijfer printen.
a: maak het af met wat je kent. Dat wordt een rij if en elif: bij 1 print cijfer1, bij 2 print cijfer2. b: en bij dertig leerlingen? c: bedenk zelf hoe je "het cijfer met dit nummer" zou willen typen.
Ik loop rond en zeg niets over lijsten. Vragen die helpen: "Wat staat er steeds opnieuw?" "Wat is het enige dat verschilt tussen de takken?" (het nummer achter de naam).
Na drie minuten: twee tweetallen schrijven hun eigen schrijfwijze van c op het bord. Ik verwacht cijfer(nummer), cijfer + nummer, cijfer_nummer, "cijfer nummer". Ik vraag: "Wat hebben jullie ideeën gemeen?" Eén naam, en een nummer erbij.
-->

---
clicks: 1
---

# Ik typ 1. Wat komt er op het scherm?

```python
cijfers = [7, 5, 8, 6, 9]
nummer = int(input("Welk cijfer? "))
print(cijfers[nummer])
```

<div v-click>

```text
Welk cijfer? 1
5
```

</div>

<!--
ONTDEKKEN (0:08 tot 0:10). Zo schrijft Python het idee van de klas: één naam, de vijf cijfers tussen rechte haken, en het nummer tussen rechte haken achter de naam. Drie regels, ook bij dertig cijfers.
Voorspellen op het wisbordje: "Ik typ 1. Wat print dit?" Tegelijk omhoog. Geen norm: dit is een voorspelling. Ik verwacht vooral 7.
Dan klikken: 5. De klas let op welk element bij nummer 1 hoort; een leerling zegt wat opvalt. "Wie had 7?" Ik laat de klas zelf zeggen wat er vreemd is: nummer 1 geeft het tweede cijfer. "Wat moet ik typen om de 7 te krijgen?" 0.
Ik leg nog niet uit waarom. Wel de link met de ophaalvraag: ook range begon bij 0.
-->

---
layout: statement
---

# Eén naam, en een <Marker>nummer</Marker> dat je kunt uitrekenen

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin, net door de klas gezegd. Nu de namen: de rij heet een lijst, een waarde in de lijst heet een element, het nummer van de plek heet de index. "Plek 2" en "index 2" betekenen hetzelfde; ik gebruik ze allebei.
Het nummer mag een variabele of een som zijn. Dat kon met cijfer1 tot en met cijfer5 niet, en daarom was die rij if en elif nodig.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een element opvragen met de index
- De laatste index vinden met len
- Voorspellen hoe de lijst verandert

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de ontdekking: de klas heeft "naam plus nummer" dan zelf bedacht.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: bijna alle gegevens komen in rijen. De cijfers van een klas, de berichten in een chat, de nummers in een afspeellijst. Met een lijst bewaar je ze onder één naam, en met een index pak je er precies één uit.
-->

---
clicks: 5
---

<script setup>
const codeI = `cijfers = [7, 5, 8, 6, 9]
print(cijfers[0])
print(cijfers[3])
plek = 1
print(cijfers[plek + 1])`
const stappenI = [
  { regel: 1, rijen: { cijfers: [7, 5, 8, 6, 9] }, zeg: 'Eén naam, cijfers, met een rij van vijf vakjes. Onder elk vakje staat de index.' },
  { regel: 2, wijs: { cijfers: 0 }, uit: '7', zeg: 'Index 0: ik sta bij het begin en doe nul stappen opzij. Daar zit 7.' },
  { regel: 3, wijs: { cijfers: 3 }, uit: '6', zeg: 'Index 3: vanaf het begin drie stappen opzij. Daar zit 6.' },
  { regel: 4, vars: { plek: 1 }, zeg: 'Een gewoon vakje plek. Er gaat 1 in.' },
  { regel: 5, wijs: { cijfers: 2 }, uit: '8', zeg: 'Eerst uitrekenen wat er tussen de haken staat: 1 + 1 is 2. Twee stappen opzij: 8.' },
]
</script>

# De index telt de stappen vanaf het begin

<LijstSpoor :code="codeI" :stappen="stappenI" />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:12 tot 0:16). Eén nieuw idee: de index zegt hoeveel vakjes je opschuift vanaf het begin van de lijst. Het eerste element is nul stappen ver, dus index 0.
Ik speel de computer, één klik per denkstap:
Klik 1: "Rechte haken: een lijst. Eén naam, `cijfers`, en een rij van vijf vakjes. Onder elk vakje zet ik hoeveel stappen het van het begin af ligt."
Klik 2: "`cijfers[0]`: nul stappen opzij, ik blijf bij het begin. Daar zit 7. Daarom begint de index bij 0."
Klik 3: "`cijfers[3]`: drie stappen opzij. Daar zit 6. Let op: dat is het vierde element."
Klik 4: "Een gewoon vakje `plek`, met 1 erin."
Klik 5: "Tussen de haken staat een som. Die reken ik eerst uit: 1 plus 1 is 2. Twee stappen opzij: 8. De index mag een variabele of een som zijn. Dat wilden jullie net."
Bij elke regel met haken dezelfde twee vragen: "Hoeveel stappen opzij?" "Wat zit daar?"
Voor klik 2: "Welk vakje is cijfers[0]?" Voor klik 3 zegt de klas het antwoord hardop. Voor klik 5: "Wat rekent de computer eerst uit?"
Na klik 5: de indexen onder de vakjes zijn 0 1 2 3 4. Dat is precies range(5) van de ophaalvraag (verbinding met D1.8). De klas let op het aantal stappen; een leerling verklaart waarom cijfers[0] het eerste element is.
Nog niet: negatieve indexen en stukken uit een lijst.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
dieren = ["kat", "hond", "vis", "muis"]
print(dieren[2])
```

<Keuze :opties="['hond', 'vis', 'muis', 'kat, hond']" :goed="1" />

<!--
CONTROLE 1 (0:16 tot 0:18). Wisbordjes, tegelijk omhoog.
Goed is B: index 2 is twee stappen vanaf het begin. kat is 0, hond is 1, vis is 2. In een lijst mag ook tekst zitten.
Wie A kiest, telt vanaf 1. Dat is de fout die ik hier wil vangen. Wie C kiest, telt vanaf 1 en schuift daarna nog twee op, of gokt het eind. Wie D kiest, leest de 2 als een aantal: de eerste twee.
Heeft minder dan 80% het goed, dan zet ik vier leerlingen voor de klas als lijst. Ik wijs de eerste aan: "Hoeveel stappen vanaf het begin?" Nul.
CONTROLE 1b, wisbordje: "`cijfer1`, `cijfer2` en `cijfer3`: is dat een lijst, ja of nee?" (nee: drie losse variabelen met elk een eigen naam). CONTROLE 1c, wisbordje: "Is de hele lijst `[7, 5, 8]` een element van die lijst, ja of nee?" (nee: een element is één waarde in de lijst).
-->

---
clicks: 5
---

<script setup>
const codeL = `cijfers = [7, 5, 8, 6, 9]
print(len(cijfers))
laatste = len(cijfers) - 1
print(cijfers[laatste])
print(cijfers[5])`
const stappenL = [
  { regel: 1, rijen: { cijfers: [7, 5, 8, 6, 9] }, zeg: 'Dezelfde lijst: vijf vakjes, index 0 tot en met 4.' },
  { regel: 2, uit: '5', zeg: 'len telt de vakjes. Het zijn er 5.' },
  { regel: 3, vars: { laatste: 4 }, zeg: 'De index begint bij 0, dus de laatste is één minder dan de lengte: 5 - 1 is 4.' },
  { regel: 4, wijs: { cijfers: 4 }, uit: '9', zeg: 'Vier stappen opzij: het laatste vakje. Daar zit 9.' },
  { regel: 5, wijs: { cijfers: 5 }, fout: 'IndexError: list index out of range', zeg: 'Vijf stappen opzij: daar is geen vakje. Python stopt met een IndexError.' },
]
</script>

# Het laatste element heeft index len min 1

<LijstSpoor :code="codeL" :stappen="stappenL" />

<!--
UITLEG stap 2 (0:18 tot 0:22). Eén nieuw idee: len geeft het aantal elementen, en omdat de index bij 0 begint, heeft het laatste element index len - 1.
Klik 1: "Dezelfde lijst: vijf vakjes."
Klik 2: "`len` is het Engelse length. De computer telt de vakjes: 5."
Klik 3: "De index van het laatste vakje is niet 5. De indexen lopen van 0 tot en met 4: altijd één minder dan de lengte."
Klik 4: "Vier stappen opzij: het laatste vakje, met 9. Dit werkt bij elke lijst."
Klik 5: "`cijfers[5]`: vijf stappen opzij, en daar is geen vakje. Python stopt met `IndexError: list index out of range`. Kijk dan naar twee dingen: hoe lang is de lijst, en welke index vroeg ik?"
Voor klik 2: "Wat is de lengte van deze lijst?" Voor klik 3: "En welke index heeft het laatste vakje?" Ik benadruk het verschil: 5 vakjes, maar de laatste index is 4.
Voor klik 5 voorspellen, hardop: "De lijst heeft vijf elementen. Wat is cijfers[5]?" Veel leerlingen zeggen 9.
De klas let op de stippellijn en een leerling verklaart waarom Python stopt.
Klik 5: het vakje met de stippellijn bestaat niet. IndexError: de index valt buiten de lijst (out of range). Ik lees de melding voor van achter naar voren, zoals in D1.1.
Bij een IndexError kijk je naar twee dingen: hoe lang is de lijst, en welke index vroeg je?
-->

---
clicks: 1
---

# Een lijst heeft 8 elementen. Welke index heeft het laatste?

<Keuze :opties="['7', '8', '9', 'Dat hangt van de elementen af']" :goed="0" />

<!--
CONTROLE 2 (0:22 tot 0:24). Wisbordjes, tegelijk omhoog.
Goed is A: de indexen lopen van 0 tot en met 7. Dat zijn er acht.
Wie B kiest, neemt de lengte als laatste index: dat is precies de IndexError van net. Wie C kiest, telt er één bij op in plaats van af. Wie D kiest, haalt index en element door elkaar: de index hangt alleen af van de plek.
Vervolgvraag mondeling: "En wat gebeurt er bij index 8?" IndexError.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 3 en 4. Samen schrijven we de indexen onder een lijst van acht op het bord.
Wie klaar is: "Een lijst heeft 9 elementen. Welke index heeft het middelste? Schrijf de som op met len." 4, met len(lijst) // 2.
-->

---
clicks: 4
---

<script setup>
const codeV = `cijfers = [7, 5, 8]
cijfers[1] = 6
cijfers[0] = cijfers[0] + 1
print(cijfers)`
const stappenV = [
  { regel: 1, rijen: { cijfers: [7, 5, 8] }, zeg: 'Een lijst met drie vakjes.' },
  { regel: 2, rijen: { cijfers: [7, 6, 8] }, zeg: 'Links van de = staat een vakje van de lijst. Eén stap opzij, en daar gaat 6 in. De 5 is weg.' },
  { regel: 3, rijen: { cijfers: [8, 6, 8] }, zeg: 'Eerst rechts: in vakje 0 zit 7, plus 1 is 8. Dan links: de 8 gaat in vakje 0.' },
  { regel: 4, uit: '[8, 6, 8]', zeg: 'print laat de hele lijst zien, met de rechte haken erbij.' },
]
</script>

# Een vakje in een lijst kun je overschrijven

<LijstSpoor :code="codeV" :stappen="stappenV" />

<!--
UITLEG stap 3 (0:24 tot 0:26). Eén nieuw idee: lijst[index] is een vakje zoals elk ander. Staat het links van de =, dan gaat er een nieuwe waarde in.
Voor klik 2: "Welk vakje verandert, en wat gebeurt er met de 5?" Die is weg, net als bij een gewone variabele in D1.2.
Voor klik 3: "Wat doet de computer eerst?" Eerst rechts uitrekenen, dan links bewaren. Dit is x = x + 1 uit D1.2, nu met een vakje van de lijst. Dat is de verbinding met D1.2.
De rest van de lijst blijft staan. De lijst is niet langer geworden.
-->

---
clicks: 5
---

<script setup>
const codeA = `scores = []
scores.append(12)
scores.append(30)
print(scores)
print(len(scores))`
const stappenA = [
  { regel: 1, rijen: { scores: [] }, zeg: 'Twee rechte haken met niets ertussen: een lege lijst. De naam is er, vakjes nog niet.' },
  { regel: 2, rijen: { scores: [12] }, zeg: 'scores punt append: zet 12 achteraan de lijst erbij. Er komt een vakje met 12.' },
  { regel: 3, rijen: { scores: [12, 30] }, zeg: 'Nog een keer. Het nieuwe vakje komt weer achteraan, met index 1.' },
  { regel: 4, uit: '[12, 30]', zeg: 'De lijst heeft nu twee elementen.' },
  { regel: 5, uit: '2', zeg: 'len telt mee: de lengte is nu 2.' },
]
</script>

# Met append komt er achteraan een vakje bij

<LijstSpoor :code="codeA" :stappen="stappenA" />

<!--
UITLEG stap 4 (0:26 tot 0:29). Eén nieuw idee: een lijst kan groeien. append zet één element achteraan, en de lengte wordt één groter.
Nieuw is ook de schrijfwijze met de punt. Ik zeg het voor als een zin: "scores, zet 12 achteraan." Eerst de lijst, dan de punt, dan wat de lijst moet doen.
De klas voorspelt waar het nieuwe vakje komt en een leerling verklaart waarom daar.
Voor klik 2: "Hoe lang is de lege lijst?" 0. Voor klik 3: "Waar komt de 30, en welke index krijgt hij?"
Na klik 5: zo bouw je een lijst op als je vooraf niet weet wat erin komt, bijvoorbeeld met input in een lus (opdracht 4).
Nog niet: elementen weghalen of ertussen zetten, sorteren. Wie vraagt of scores[0] = 12 ook werkt bij een lege lijst: probeer het straks uit. Het geeft een IndexError, want vakje 0 bestaat nog niet.
-->

---
clicks: 1
---

# Hoe ziet de lijst er aan het eind uit?

```python
rij = [4, 8]
rij.append(3)
rij[0] = 10
print(rij)
```

<Keuze :opties="['[10, 8, 3]', '[4, 8, 3]', '[10, 4, 8, 3]', '[3, 10, 8]']" :goed="0" />

<!--
CONTROLE 3 (0:29 tot 0:31). Wisbordjes, tegelijk omhoog.
Goed is A: de 3 komt achteraan, daarna gaat er 10 in vakje 0. De 4 is weg.
Wie B kiest, denkt dat rij[0] = 10 niets doet of slaat de regel over. Wie C kiest, denkt dat een toekenning een vakje toevoegt in plaats van overschrijft. Wie D kiest, laat append vooraan toevoegen.
Heeft minder dan 80% het goed, dan teken ik de lijst op het bord en werk ik hem regel voor regel bij. Een leerling zegt wat ik moet opschrijven.
-->

---
clicks: 1
---

# Samen: teken de lijst op het werkblad

Opdracht 2. Schrijf na elke regel op hoe de lijst eruitziet.

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 24px">

Opdracht 2c: schrijf de lijst van de laatste regel op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:31 tot 0:37). Op papier.
2a doe ik voor op het bord en de klas zegt wat ik moet opschrijven (ik doe, jullie helpen): na elke regel teken ik de vakjes opnieuw, met de indexen eronder. Uitvoer 8 en 4.
2b in tweetallen (wij doen): een lijst met namen. Uitvoer Daan en ['Yara', 'Noor', 'Daan']. Python laat tekst in een lijst zien met enkele aanhalingstekens; dat betekent hetzelfde.
2c alleen (jij doet). Dan klikken en op het wisbordje: de lijst die geprint wordt. Goed: [6, 2, 3, 3].
Wie [6, 2, 3, 4] schrijft, telt het nieuwe vakje al mee bij len. Wie [1, 2, 3, 3] schrijft, slaat de toekenning aan rij[0] over. Wie [4, 2, 3, 3] schrijft, pakt bij rij[2] het element met index 1.
Heeft minder dan 80% het goed, dan doen we 2c samen op het bord. Pas daarna gaat de klas zelfstandig werken.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 3, 4a-c. Vwo: 4a-c, dan 6
- De eerste twee minuten werk je alleen
- Vast? Lees een hint, vraag je buur
- Klaar? Begin aan opdracht 7

Thuis havo: 4d, 5a-d en 7a-g. Thuis vwo: 4d, 5 en de rest van 6.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 4 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint, dan je buur, dan ik), het werk (ik kijk mee; wat huiswerk heet, doe je thuis) en klaar (opdracht 7).
Wie bij controle 3 of 4 fout had, werkt eerst met mij aan opdracht 3. Tijdens het rondlopen vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 3 is op papier, opdracht 4 op de computer, opdracht 6 eerst op papier en dan op de computer. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Dit gaat vaak mis bij opdracht 4: de lege lijst in de lus zetten (dan blijft er één element over), en boodschappen[3] voor het laatste element.
Huiswerk havo, ongeveer 25 minuten: opdracht 5a tot en met 5d en opdracht 7a tot en met 7g. Huiswerk vwo, ongeveer 25 minuten: opdracht 4d, 5 en de rest van 6; 7 is voor vwo extra.
Uit D1.12, alleen als de vwo-instructie daar verviel: de vwo-groep komt eerst drie minuten bij het bord voor slide 17 van D1.12 en doet daarna alleen opdracht 4. Het huiswerk voor vwo staat dan in het lesplan.
-->

---

# Laat zien wat je meeneemt

<div class="cols-2">
<div>

1. Wat is `letters[1]` hiernaast? Waarom niet "a"?
2. Een lijst heeft 12 elementen. Welke index heeft het laatste? En index 12?
3. Wat komt er uit `print(rij)`?
4. Wat snap je nog niet?

</div>
<div>

```python
letters = ["a", "b", "c"]

rij = [2, 4]
rij.append(6)
rij[1] = 5
print(rij)
```

</div>
</div>

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) b. De index telt de stappen vanaf het begin, dus "a" heeft index 0. 2) Index 11. Index 12 bestaat niet: IndexError. 3) [2, 5, 6].
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 of 2 goed, dan doe ik bij de ophaalvraag van D1.14 over len en de laatste index één extra voorbeeld op het bord.
-->

---
layout: end
---

# En als je alle cijfers wilt optellen?

Volgende les: door een lijst lopen

<!--
AFSLUITING (0:49). Vooruitblik op D1.14. Je kunt nu één element pakken. Voor het gemiddelde van dertig cijfers wil je ze allemaal langs. Dertig regels met een index? Volgende les laat je een lus dat doen.
-->
