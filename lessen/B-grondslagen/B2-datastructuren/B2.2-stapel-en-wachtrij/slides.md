---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B2.2 Stapel en wachtrij"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B2 Datastructuren.
layout: cover
transition: slide-left
---

# Wie moet er eerst uit?

Stapel en wachtrij

<!--
Les B2.2. Vorige les: rij of keten (B2.1). Volgende les: bomen (B2.3).
Klaarleggen: wisbordjes en stiften, werkblad B2.2 (één per leerling), exit-tickets. Computers met Python voor opdracht 7 (extra).
-->

---
clicks: 1
---

# Wat print dit programma?

```python
namen = ["Sam", "Noor", "Daan"]
namen.append("Eva")
print(namen[len(namen) - 1])
```

<Keuze :opties="['Sam', 'Eva', 'Daan', 'Een foutmelding']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Traceervraag uit D1.13. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: na append heeft de lijst vier namen, de laatste index is 3, dat is Eva.
Wie A kiest, pakt index 0 of denkt dat append voorin zet. Wie C kiest, ziet de regel met append over het hoofd en loopt de code niet regel voor regel na. Wie D kiest, gebruikt len(namen) als index: IndexError.
Daarna twee ophaalvragen, mondeling, met een naamstokje en minstens drie seconden wachttijd.
Uit B2.1: "Een keten van 1000, een nieuwe naam voorin: hoeveel stappen?" Twee. "En bij een rij?" 1001. Die telregels heb ik straks weer nodig.
Uit B1.7: "Een algoritme is kwadratisch. De invoer wordt twee keer zo groot. Hoeveel keer zoveel stappen?" Vier.
-->

---
clicks: 8
---

# Twee machines, dezelfde opdrachten. Wat komt eruit?

<Machines soort="raadsel" />

<!--
ONTDEKKEN (0:03 tot 0:09). Twee dichte machines. Ik zeg: "Beide krijgen precies dezelfde opdrachten. Jullie zien alleen wat erin gaat en wat eruit komt."
Klik 1 tot en met 3: erin 1, 2, 3. Voor klik 4: iedereen schrijft twee getallen op het wisbordje: wat komt er uit A, wat uit B? Dit is gokken.
Klik 4: A geeft 3, B geeft 1. "Ze doen niet hetzelfde." Vraag: "Welke regel zou A volgen? En B?" Ik beantwoord dat nog niet.
Klik 5: erin 4. Voor klik 6: de klas schrijft op wat er nu uit A en uit B komt. Nu moeten ze een regel gebruiken. Klik 6: A geeft 4, B geeft 2. Wie beide goed had, heeft de regels gevonden.
Klik 7 en 8: A geeft 2 en 1, B geeft 3 en 4. Samen: A levert 3, 4, 2, 1. B levert 1, 2, 3, 4.
Ik zeg niets over stapels en wachtrijen. Vragen die helpen: "Waarom 4 bij A?" "Wie staat er bij B het langst in de machine?"
Ik zeg waarop de klas let: welk getal als eerste uit A komt en welk uit B, en welke opdracht daarvoor net is geweest. Op de volgende slide verklaart een leerling het verschil.
-->

---
layout: statement
---

# Welke regel volgt elke machine?

Schrijf het in één zin voor A en één voor B.

<!--
ONTDEKKEN (0:09 tot 0:11). Tweetallen, twee minuten, op het wisbordje of op papier. Ik loop rond.
Goede antwoorden: A: het laatste wat erin ging, komt er het eerst uit. B: het eerste wat erin ging, komt er het eerst uit.
Een leerling leest zijn zin voor. Pas dan de volgende slide.
-->

---
clicks: 3
---

# A is een stapel. B is een wachtrij.

<Machines soort="beide" :vanaf="5" />

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking krijgt een naam, en nu zie je ook wat erin zit. We zijn bij de vijfde opdracht van de reeks (erin 4): in de stapel liggen 1, 2 en 4, in de wachtrij 2, 3 en 4.
Een stapel is een stapel borden: je pakt het bovenste, en dat is het laatste dat erop kwam. Een wachtrij is de kassa: wie als eerste komt, gaat als eerste weg.
Klik 1 tot en met 3: de laatste drie keer eruit. Ik laat de klas bij elke klik eerst zeggen wat eruit komt.
Vakterm erbij als geheugensteun, niet leren: LIFO (last in, first out) en FIFO (first in, first out). Je komt het in andere bronnen tegen.
Eindterm B2: dit zijn abstracte datastructuren. We zeggen alleen wat ze doen. Hoe ze gebouwd zijn, komt straks.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Voorspellen: volgorde bij stapel en wachtrij
- Voorspellen: uitvoer van `append` en `pop`
- Tellen en kiezen: stappen per bouw

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, en ik kom er bij het exit-ticket op terug. Waarom dit ertoe doet: in elk programma wacht werk op zijn beurt (een wachtrij), en elk "ongedaan maken" of "terug" is een stapel. Wie dit kent, ziet het overal terug.
Doel 1 gaat over de regels, doel 2 over dezelfde regels in Python op een lijst. Het derde doel is de eindterm B2: dezelfde regel kun je op verschillende manieren bouwen, en die manieren kosten niet evenveel stappen.
-->

---
clicks: 6
---

<script setup>
const code = `stapel = []
stapel.append(7)
stapel.append(2)
x = stapel.pop()
stapel.append(9)
y = stapel.pop()`
const stappen = [
  { regel: 1, rijen: { stapel: [] }, zeg: 'Een lege stapel: een lege lijst.' },
  { regel: 2, rijen: { stapel: [7] }, zeg: 'append zet 7 achteraan. Dat is de bovenkant van de stapel.' },
  { regel: 3, rijen: { stapel: [7, 2] }, zeg: 'De 2 komt erbovenop, achteraan in de lijst.' },
  { regel: 4, rijen: { stapel: [7] }, vars: { x: 2 }, zeg: 'pop haalt het laatste element eruit en geeft het terug. Dat is 2. x wordt 2, de lijst is korter.' },
  { regel: 5, rijen: { stapel: [7, 9] }, zeg: 'De 9 komt erbovenop.' },
  { regel: 6, rijen: { stapel: [7] }, vars: { y: 9 }, zeg: 'pop: het laatste, dus 9. Niet 7: die lag er als eerste op.' },
]
</script>

# Een stapel bouw je met append en pop()

<LijstSpoor :code="code" :stappen="stappen" zonder-uitvoer />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:13 tot 0:16). Eén nieuw idee: pop() haalt het laatste element uit de lijst en geeft het terug. Een stapel op een lijst: erop is append, eraf is pop().
Ik denk hardop, één klik per regel. Bij klik 2: "Vorige les zei iemand: zet de nieuwste achteraan in de rij, dan schuift er niets. Dat doen we hier." Voor klik 4: "Welk getal komt eraf?" De klas zegt het. Voor klik 6 dezelfde vraag.
Ik zeg bij klik 4: "pop doet twee dingen tegelijk: het haalt het element uit de lijst, en het geeft het terug aan x."
Bewust nog niet: pop op een lege lijst (IndexError), pop met een index. Dat laatste komt bij de wachtrij.
-->

---
clicks: 1
---

# Stapel: erop 4, erop 6, eraf, erop 9, eraf, eraf

Welke getallen komen eraf, in volgorde? Schrijf de letter.

<Keuze :opties="['4, 6, 9', '9, 6, 4', '6, 9, 4', '6, 4, 9']" :goed="2" />

<!--
CONTROLE 1 (0:16 tot 0:17), doel 1. Wisbordjes, tegelijk omhoog.
Goed is C: eraf 6 (bovenop), erop 9, eraf 9, eraf 4. De stapel is dan leeg.
Wie A kiest, geeft de volgorde van het erop leggen: dat is de wachtrij-regel. Wie B kiest, legt eerst alles erop en pakt pas daarna af: de tussenliggende opdrachten tellen ook.
Wie D kiest, pakt het eerste en het laatste door elkaar: ik teken de stapel op het bord, getal voor getal.
Heeft minder dan 80% het goed, dan tekenen we de reeks samen op het bord, met een stapel als blokjes.
-->

---
clicks: 6
---

<script setup>
const codeW = `wachtrij = []
wachtrij.append(7)
wachtrij.append(2)
x = wachtrij.pop(0)
wachtrij.append(9)
y = wachtrij.pop(0)`
const stappenW = [
  { regel: 1, rijen: { wachtrij: [] }, zeg: 'Een lege wachtrij: ook een lege lijst.' },
  { regel: 2, rijen: { wachtrij: [7] }, zeg: 'append: 7 sluit achteraan aan.' },
  { regel: 3, rijen: { wachtrij: [7, 2] }, zeg: '2 sluit achter 7 aan.' },
  { regel: 4, rijen: { wachtrij: [2] }, vars: { x: 7 }, zeg: 'pop(0): het element met index 0, de voorste. Dat is 7. Het komt eruit, 2 schuift op naar index 0.' },
  { regel: 5, rijen: { wachtrij: [2, 9] }, zeg: '9 sluit achteraan aan.' },
  { regel: 6, rijen: { wachtrij: [9] }, vars: { y: 2 }, zeg: 'pop(0): de voorste, dus 2. 7 ging eerst, daarna 2.' },
]
</script>

# Een wachtrij bouw je met append en pop(0)

<LijstSpoor :code="codeW" :stappen="stappenW" zonder-uitvoer />

<!--
UITLEG stap 2 en BEGELEIDE INOEFENING, wij doen (0:17 tot 0:20). Eén nieuw idee: pop(0) haalt het voorste element uit de lijst. Dezelfde programma-opbouw als de stapel, één getal anders.
Voor klik 4: de klas zegt wat x wordt (7). Voor klik 6: de klas zegt wat y wordt (2). Daarna: "Wat is het verschil met de vorige slide?" Alleen de 0 tussen de haakjes.
Ik zeg bij klik 4: "Let op wat er met 2 gebeurt: het schuift op. Onthoud dat; het is straks belangrijk."
-->

---
clicks: 1
---

# Wachtrij: erbij 5, erbij 2, eruit, erbij 8, eruit, eruit

Welke getallen komen eruit, in volgorde? Schrijf de letter.

<Keuze :opties="['5, 2, 8', '2, 8, 5', '8, 2, 5', '5, 8, 2']" :goed="0" />

<!--
CONTROLE 2 (0:20 tot 0:21), doel 1. Wisbordjes, tegelijk omhoog.
Goed is A: voorste is 5, dan 2, dan 8. Dezelfde opdrachten bij een stapel zouden 2, 8, 5 geven: antwoord B, de fout waar het om draait.
Wie C kiest, draait alles om. Wie D kiest, pakt de voorste en de laatste door elkaar: ik teken het op het bord.
Heeft minder dan 80% het goed, dan zet ik dezelfde reeks bij de stapel en bij de wachtrij naast elkaar op het bord en wijs ik de verschillen aan.
-->

---
clicks: 4
---

# Eén eruit halen: hoeveel stappen kost dat?

<UitDeRij />

<!--
UITLEG stap 3 (0:21 tot 0:24). Eén nieuw idee: dezelfde regel, andere bouw, andere kosten. Telregels uit B2.1: een element naar een ander vakje zetten is een stap, een wijzer aanpassen is een stap. Eén regel erbij: een element eruit halen is een stap.
Voor elke klik zegt de klas eerst het aantal stappen. Ik zeg waarop de klas let: wat er schuift en wat niet. Na elke klik verklaart een leerling waarom het aantal zo is. Klik 1: stapel, pop(): één stap, het laatste is weg, niets schuift. Klik 2: wachtrij, pop(0): het voorste is weg, één stap. Klik 3: de rest schuift op: nog vier stappen, samen vijf. Dat is B2.1 weer: een rij die opschuift.
Bij 1000 elementen: 1000 stappen per persoon die eruit gaat. Een wachtrij van 1000 afhandelen kost dan ongeveer 500 000 stappen: de klas ziet de verdubbelproef van B1.7 (twee keer zo lang, vier keer zoveel).
Klik 4: een andere bouw: een keten met een kop én een staart. De staart wijst naar de laatste knoop. Eruit: de voorste knoop bekijken en de kop opschuiven: twee stappen. Erbij gaat ook zonder te lopen, dankzij de staart (drie stappen: nieuwe knoop, wijzer van de oude staart, de staart zelf).
Bewust nog niet: hoe je een ringbuffer bouwt, verwijderen midden in de rij. Python heeft dit klaar: collections.deque (zie opdracht 7).
-->

---
layout: statement
---

# De regel staat vast. De bouw kies je.

Stapel en wachtrij zijn **abstract**: ze zeggen wat je kunt doen, niet hoe ze gebouwd zijn.

<!--
UITLEG stap 3, vervolg (0:24 tot 0:25). De kernzin van eindterm B2. Wie een wachtrij gebruikt, hoeft niet te weten of hij op een lijst of op een keten is gebouwd. Wie hem bouwt, kiest de bouw op efficiëntie: hier de keten met kop en staart, of deque.
Een abstracte datastructuur is dus een lijst van bewerkingen met een regel. De bouw is de implementatie. Dat woord hoeven de leerlingen niet te gebruiken; ik zeg "bouw".
-->

---
clicks: 1
---

# Wachtrij van 1000 op een lijst: één keer pop(0)

Hoeveel stappen kost dat? Schrijf de letter.

<Keuze :opties="['1', '2', '999', '1000']" :goed="3" />

<!--
CONTROLE 3 (0:25 tot 0:26), doel 3. Wisbordjes, tegelijk omhoog.
Goed is D: het voorste eruit halen (1) en de 999 anderen een vakje opschuiven. Samen 1000.
Wie C kiest, vergeet het eruit halen zelf. Wie A kiest, denkt aan een stapel. Wie B kiest, denkt aan de keten met kop en staart.
Heeft minder dan 80% het goed, dan doe ik slide 11, klik 2 en 3, opnieuw en telt de klas hardop mee.
-->

---
clicks: 1
---

# Ongedaan maken haalt eerst je laatste streek weg

Welke structuur onthoudt de streken? Schrijf de letter.

<Keuze :opties="['Wachtrij', 'Stapel', 'Allebei', 'Geen van beide']" :goed="1" />

<!--
CONTROLE 4 (0:26 tot 0:28), doel 1 en 3. Wisbordjes, tegelijk omhoog.
Goed is B: de laatste streek moet het eerst eraf. Dat is laatste erin, eerste eruit.
Wie A kiest, denkt "in de volgorde van tekenen". Dan zou ongedaan maken je eerste streek wegvegen.
Vervolgvraag, mondeling: "En printopdrachten van de hele klas?" Wachtrij: wie als eerste klikt, print als eerste. "En de terugknop van een browser?" Stapel.
Een leerling die vraagt of dit ook met een wachtrij kan: nee, want dan verdwijnt je eerste streek eerst.
-->

---
clicks: 1
---

# Samen: opdracht 1 op het werkblad

```python
stapel = [2, 4, 6]
wachtrij = [2, 4, 6]
stapel.pop()
wachtrij.pop(0)
stapel.append(7)
wachtrij.append(7)
print(stapel, wachtrij)
```

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); font-family: var(--f-mono)">

[2, 4, 7] [4, 6, 7]

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:28 tot 0:34). Werkblad opdracht 1: drie programma's.
1a, ik doe: de stapel met erop 3, erop 8, eraf, erop 5, eraf, eraf. Ik schrijf de stapel na elke regel op het bord. Antwoord: 8, 5, 3.
1b, wij doen: dezelfde opdrachten, nu met een wachtrij en pop(0), in tweetallen, twee minuten. Antwoord: 3, 8, 5.
1c, jij doet: dit programma alleen. Na twee minuten schrijft de klas op het wisbordje wat er nu in stapel en in wachtrij staat. Pas daarna klik ik: [2, 4, 7] en [4, 6, 7].
Wie [2, 4, 7] voor beide schrijft, haalt pop(0) en pop() door elkaar: dan ga ik terug naar slide 9.
Wie [4, 6, 7] voor de stapel schrijft, doet pop(0) bij de stapel: dan teken ik de stapel.
Heeft minder dan 80% het goed, dan doen we opdracht 1c samen op het bord, regel voor regel.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, 3 en 4
- Vwo: opdracht 2, 4 en 5
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 7. Ik kijk mee.

</div>

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Ik begin pas als controle 3, 4 en 5 goed gingen. Anders doe ik eerst opdracht 1c klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, op papier, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7, met computer).
Wie bij controle 3, 4 of 5 onder de 80% zat, werkt eerst met mij aan opdracht 2, de makkelijkste. Tijdens het rondlopen vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Tijdsindeling: havo opdracht 2 duurt 4 minuten, opdracht 3 duurt 3 en opdracht 4 duurt 5. Vwo: opdracht 2 duurt 3 minuten, opdracht 4 duurt 3 en opdracht 5 duurt 6.
Ik loop eerst langs de leerlingen die bij controle 2 of 3 twijfelden. Opdracht 6 (omkeren) is huiswerk voor iedereen, opdracht 3 ook voor vwo. Havo slaat opdracht 5 over. Opdracht 7 heeft een computer nodig.
-->

---

# Laat zien wat je meeneemt

1. Stapel `erop 1, 2, eraf, 3, eraf`: wat blijft?
2. Wat print het programma hieronder?
3. Hoeveel stappen kost `pop(0)` bij een lijst van 500?

```python
wachtrij = [5, 7, 9]
wachtrij.append(4)
print(wachtrij.pop(0))
```

Schrijf onderaan wat je nog niet snapt.

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Het programma van vraag 2 staat op de slide.
Vraag 1 (doel 1): erop 1, erop 2, eraf (2), erop 3, eraf (3). Er staat nog 1 in.
Vraag 2 (doel 2): 5. De voorste komt eruit, niet de laatste (dat zou 4 zijn).
Vraag 3 (doel 3): 500 stappen (1 eruit halen en 499 opschuiven). Wie wil, noemt de keten met kop en staart (2 stappen) als betere bouw.
Na de les noteer ik per antwoord het percentage. Wie 4 schrijft bij vraag 2, haalt pop(0) en pop() door elkaar.
-->

---
layout: end
---

# Wat als elke knoop twee volgende heeft?

Volgende les: bomen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op B2.3. In een keten wijst elke knoop naar één volgende. Wat als je knopen twee wijzers geeft? Dan krijg je geen rij maar een boom. Daar gaan we in B2.3 mee aan de slag.
-->
