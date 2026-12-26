---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.12 Scope: welke variabelen een functie kan zien"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Scope: welke variabelen een functie kan zien

De functie rekent iets uit. Waar blijft het antwoord?

<!--
VOORAF. Les D1.12. Vorige les: parameters en return (D1.11). Volgende les: lijsten (D1.13).
Klaarleggen: wisbordjes en stiften, werkblad D1.12 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
def dubbel(x):
    return x * 2

getal = dubbel(5)
print(getal + 1)
```

<Keuze :opties="['11', '10', 'None', '12']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.11: de aanroep wordt vervangen door de waarde die terugkomt.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is A: dubbel(5) wordt 10, die gaat in getal, en 10 + 1 is 11.
Wie C kiest, haalt print en return door elkaar: deze functie heeft een return. Wie D kiest, telt eerst 1 op en verdubbelt dan.
Tweede vraag mondeling, uit S.1: "Je schreef daar een toestand op, zoals WK | BG. Wat zegt zo'n toestand?" (wie er op dat moment waar staat: een momentopname). Vandaag tekenen we ook een momentopname: welke vakjes bestaan er op dit punt? Wie "de oplossing" zegt, vraag ik: "Was dat één moment, of de hele weg?"
Brug: "Tijdens de aanroep zat er een 5 in het vakje x. Waar is dat vakje nu? Kan regel 5 erbij?" Laat de vraag hangen.
-->

---
clicks: 1
---

# Twee keer leeftijd: wat komt er op het scherm?

Werkblad, opdracht 1a tot en met 1c. Voorspel met je buur.

<div class="cols-2">
<div>

```python
def feest():
    leeftijd = 16
    print("Binnen:", leeftijd)

leeftijd = 15
feest()
print("Buiten:", leeftijd)
```

</div>
<div v-click>

```text
Binnen: 16
Buiten: 15
```

</div>
</div>

<!--
ONTDEKKEN (0:03 tot 0:08). Eerst het werkblad: opdracht 1a tot en met 1c, in tweetallen, drie minuten. De leerlingen voorspellen de uitvoer van drie programma's. Dit is het eerste. Ik zeg niets over lokaal of globaal.
Daarna hier: "Wie had Buiten: 16?" Handen. Dan klikken.
De verrassing: de functie zet leeftijd op 16, en toch is hij buiten nog 15. "Hoe kan dat?" Ik verzamel ideeën en reageer nog niet.
-->

---
clicks: 1
---

# Kan het programma bij totaal?

<div class="cols-2">
<div>

```python
def bereken():
    totaal = 3 + 4

bereken()
print(totaal)
```

</div>
<div v-click>

```text
NameError: name 'totaal'
is not defined
```

</div>
</div>

<!--
ONTDEKKEN (0:08 tot 0:09). Het tweede programma. "Wie had 7?" Handen. Dan klikken.
Een foutmelding op regel 5: Python kent de naam totaal niet. De functie heeft hem wel uitgerekend. "Waar is die 7 gebleven?"
-->

---
clicks: 1
---

# Wordt de score 11?

<div class="cols-2">
<div>

```python
def verhoog(x):
    x = x + 1

score = 10
verhoog(score)
print(score)
```

</div>
<div v-click>

```text
10
```

</div>
</div>

<!--
ONTDEKKEN (0:09 tot 0:11). Het derde programma. "Wie had 11?" Handen. Dan klikken.
Nu de regel. Werkblad, vraag d: schrijf in één zin op wat deze drie programma's gemeen hebben. Eén minuut, in tweetallen. Twee tweetallen lezen hun zin voor.
Ik luister naar: "wat in de functie gebeurt, blijft in de functie", "de functie heeft eigen variabelen", "buiten kun je er niet bij".
-->

---
layout: statement
---

# Een functie heeft zijn <Marker>eigen vakjes</Marker>

Ze bestaan alleen zolang de functie bezig is.

<!--
ONTDEKKEN (0:11). De regel van de leerlingen in één zin. Nu krijgt het een naam: een vakje van een functie heet een lokale variabele. Een vakje van het hoofdprogramma heet een globale variabele.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De uitvoer voorspellen en de vakjes tekenen
- Een NameError herstellen met return
- Uitleggen hoe een functie gegevens krijgt

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de drie programma's: de leerlingen hebben de regel dan zelf gevonden.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: omdat elke functie zijn eigen vakjes heeft, kun je een functie gebruiken zonder te weten welke namen erin staan. Niets van binnen komt naar buiten. Zo kunnen tien mensen aan één programma werken zonder elkaars variabelen per ongeluk te veranderen.
-->

---
clicks: 7
---

<script setup>
const codeA = `def feest():
    leeftijd = 16
    print("Binnen:", leeftijd)

leeftijd = 15
feest()
print("Buiten:", leeftijd)`
const stappenA = [
  { regel: 1, zeg: 'def: ik onthoud de naam feest. Ik voer het blok niet uit.' },
  { regel: 5, vars: { leeftijd: 15 }, zeg: 'Het hoofdprogramma zijn de regels buiten de def. Daar maak ik een vakje leeftijd. Er gaat 15 in.' },
  { regel: 6, roep: 'feest()', zeg: 'Een aanroep. Bladwijzer bij regel 6. De functie krijgt een eigen kader voor zijn vakjes. Het is nog leeg.' },
  { regel: 2, vars: { leeftijd: 16 }, zeg: 'Een toekenning in de functie: het vakje komt in het kader. Het vakje van het hoofdprogramma blijft 15.' },
  { regel: 3, uit: 'Binnen: 16', zeg: 'Welke leeftijd? De functie kijkt eerst in zijn eigen kader. Daar zit 16.' },
  { regel: 6, terug: true, zeg: 'De functie is klaar. Het kader verdwijnt, met alles wat erin zat.' },
  { regel: 7, uit: 'Buiten: 15', zeg: 'Het hoofdprogramma kijkt in zijn eigen vakjes. Daar zit nog steeds 15.' },
]
</script>

# Bij elke aanroep komt er een tijdelijk kader

<GeheugenSpoor :code="codeA" :stappen="stappenA" />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:12 tot 0:17). Eén nieuw idee: een functie krijgt bij de aanroep een eigen kader met vakjes, en dat kader verdwijnt als de functie klaar is.
Dit is het eerste programma van het werkblad. Ik speel de computer, één klik per denkstap:
Klik 1: "`def`: ik onthoud de naam `feest`. Er komt nog geen vakje bij."
Klik 2: "Ik ben in het hoofdprogramma. Ik maak daar een vakje `leeftijd` met 15."
Klik 3: "Een aanroep: bladwijzer bij regel 6. De functie krijgt een eigen kader. De stippellijn betekent: tijdelijk."
Klik 4: "Ik ben in het kader van `feest`. `leeftijd = 16` is een toekenning, dus ik maak een vakje hier, in dit kader. Het vakje van het hoofdprogramma is nog 15: er zijn nu twee vakjes `leeftijd`."
Klik 5: "Welke `leeftijd` print ik? Ik kijk eerst in mijn eigen kader: 16."
Klik 6: "Het blok is op. Terug naar de bladwijzer. Het kader verdwijnt met alles erin; de 16 is weg."
Klik 7: "Ik ben weer in het hoofdprogramma: `leeftijd` is 15. Nooit veranderd."
Bij elke regel stel ik dezelfde vraag: "In welk kader ben ik nu?" Voor klik 4: "Waar komt dit vakje?" Voor klik 6: "Wat gebeurt er met het kader?"
De klas let op welk kader actief is. Een leerling verklaart na klik 7 waarom leeftijd buiten nog 15 is.
Verbinding: de code links en de kaders rechts zijn twee weergaven van dezelfde toestand.
Na klik 4 staan er twee vakjes met dezelfde naam op het scherm. Dat is het hele idee: twee vakjes, twee plekken.
Na klik 6: daarom gaf het tweede programma een NameError. Het vakje totaal zat in een kader dat al weg was.
Woorden: een vakje in het kader is lokaal, een vakje van het hoofdprogramma is globaal.
Waar je een variabele kunt gebruiken, heet de scope. Dat is het woord uit de titel.
Had je opdracht 1 helemaal goed? Zoek dan nu uit: hoe pas je programma c aan, zodat er 11 komt? Er mag geen print in de functie.
-->

---
clicks: 1
---

# Welke kleur komt er op het scherm?

```python
def maak():
    kleur = "rood"

kleur = "blauw"
maak()
print(kleur)
```

<Keuze :opties="['blauw', 'rood', 'rood en dan blauw', 'Een foutmelding']" :goed="0" />

<!--
CONTROLE 1 (0:17 tot 0:19). Wisbordjes, tegelijk omhoog.
Goed is A: de functie maakt een eigen vakje kleur in zijn kader. Dat verdwijnt. Het vakje van het hoofdprogramma is nooit aangeraakt.
Wie B kiest, denkt dat er maar één vakje kleur is. Terug naar de vorige slide, klik 4: twee vakjes.
Wie C kiest, denkt dat de functie ook print. Wie D kiest, verwart dit met het programma met totaal: hier bestaat kleur wel in het hoofdprogramma.
Heeft minder dan 80% het goed, dan spelen we dit programma op het bord na en tekent een leerling de twee kaders.
CONTROLE 1b, wisbordje: "De functie zet `kleur = \"rood\"`. Is dit vakje `kleur` een globale variabele, ja of nee?" (nee: een lokale variabele, want het ligt in het kader van de functie). Wie ja zegt, noemt elk vakje met die naam globaal: wijs op het kader.
-->

---
clicks: 9
---

<script setup>
const codeB = `def verhoog(x):
    x = x + 1
    return x

score = 10
score = verhoog(score)
print(score)`
const stappenB = [
  { regel: 1, zeg: 'def: ik onthoud de naam verhoog.' },
  { regel: 5, vars: { score: 10 }, zeg: 'Een vakje score bij het hoofdprogramma. Er gaat 10 in.' },
  { regel: 6, roep: 'verhoog()', zeg: 'Eerst rechts van de =. Een aanroep. Wat zit er in score? 10. Die waarde neem ik mee. Bladwijzer, nieuw kader.' },
  { regel: 1, vars: { x: 10 }, zeg: 'De parameter x is een vakje in het kader. Er gaat 10 in: de waarde, niet het vakje score.' },
  { regel: 2, vars: { x: 11 }, zeg: 'x wordt 11. Alleen in het kader. In score zit nog steeds 10.' },
  { regel: 3, geeft: '11', zeg: 'return: de waarde 11 gaat mee terug.' },
  { regel: 6, terug: true, geeft: '11', zeg: 'Het kader verdwijnt. Alleen de 11 komt terug, op de plek van de aanroep.' },
  { regel: 6, vars: { score: 11 }, zeg: 'Nu pas links van de =: de 11 gaat in het vakje score.' },
  { regel: 7, uit: '11', zeg: 'In score zit 11.' },
]
</script>

# Erin via de parameter, eruit via return

<GeheugenSpoor :code="codeB" :stappen="stappenB" />

<!--
UITLEG stap 2 en VOORDOEN (0:19 tot 0:23). Eén nieuw idee: een parameter is ook een lokaal vakje. Er gaat een waarde in, geen vakje. De enige weg terug is return.
Dit is het derde programma van het werkblad, nu gerepareerd: regel 3 is erbij gekomen, en op regel 6 staat score = ervoor.
Klik 1: "`def`: ik onthoud de naam `verhoog`."
Klik 2: "Hoofdprogramma: een vakje `score` met 10."
Klik 3: "Een toekenning, dus eerst rechts. Daar staat een aanroep. In `score` zit 10; die waarde neem ik mee. Bladwijzer, nieuw kader."
Klik 4: "De parameter `x` is een vakje in het kader. Wat gaat erin: het vakje `score`, of de 10? De 10. Net als bij `b = a` in D1.2."
Klik 5: "`x` wordt 11, in het kader van `verhoog`. In `score` zit nog steeds 10."
Klik 6: "`return x`: de 11 gaat mee terug."
Klik 7: "Het kader verdwijnt. Alleen de 11 blijft over, op de plek van de aanroep."
Klik 8: "Nu pas links van de `=`: de 11 gaat in `score`."
Klik 9: "`score` is 11."
Voor klik 4: "Wat gaat er de functie in: het vakje score, of de 10?" Voor klik 5: "Verandert score nu?" Voor klik 7: "Wat blijft er over als het kader weg is?"
De klas voorspelt vooraf wat score wordt en let op de waarde die het kader in gaat en eruit komt. Een leerling verklaart waarom x en score niet gelijk blijven. Verbinding met D1.2: de waarde gaat erin, geen draadje, net als bij b = a.
Na klik 9: "Zonder regel 3 en zonder score = was de 11 samen met het kader verdwenen. Dat zagen jullie net: de score bleef 10."
Vuistregel: een functie krijgt wat hij nodig heeft via zijn parameters, en geeft zijn uitkomst terug met return.
-->

---
clicks: 1
---

# Drie aanroepen: wat print dit?

```python
def tel():
    teller = 0
    teller = teller + 1
    print(teller)

tel()
tel()
tel()
```

<Keuze :opties="['1 2 3', '1 1 1', '0 1 2', '3']" :goed="1" />

<!--
CONTROLE 2 (0:23 tot 0:25). Wisbordjes, tegelijk omhoog.
Goed is B: elke aanroep krijgt een nieuw, leeg kader. De teller van de vorige aanroep is verdwenen.
Wie A kiest, denkt dat het vakje teller blijft bestaan tussen de aanroepen. Dat is de misconceptie die ik hier wil vangen.
Wie C kiest, print voor het optellen. Wie D kiest, denkt dat alleen het eindresultaat geprint wordt.
Heeft minder dan 80% het goed, dan teken ik op het bord drie keer een kader en veeg ik het weer uit.
CONTROLE 2b, wisbordje: "Bestaat het kader van `tel()` nog als de functie klaar is, ja of nee?" (nee: het kader verdwijnt met alles erin). Wie ja zegt, denkt dat het kader tot de volgende aanroep blijft: veeg het weer uit op het bord.
-->

---
clicks: 1
---

# Kan de functie bij het vakje bonus?

```python
bonus = 5

def tel_op(score):
    return score + bonus

print(tel_op(10))
```

<Keuze :opties="['15', '10', '5', 'Een foutmelding']" :goed="0" />

<!--
UITLEG stap 3 en CONTROLE 3 (0:25 tot 0:27). Wisbordjes, tegelijk omhoog. Dit is een echte voorspelvraag: de regel van net zegt het niet.
Goed is A. De functie zoekt bonus eerst in zijn eigen kader. Daar zit hij niet. Dan kijkt Python bij het hoofdprogramma, en daar zit hij wel.
Wie B kiest, denkt dat een onbekende naam nul is. Wie D kiest, past de regel van net consequent toe: goed gedacht, maar kijken naar buiten mag. Andersom niet: het hoofdprogramma kan niet in een kader kijken, want dat is al weg.
Het werkt dus. Is het ook verstandig? Dat komt op de volgende slide.
-->

---
clicks: 1
---

# Buiten lezen kan, maar = maakt een eigen vakje

<div class="cols-2">
<div>

```python
punten = 0

def scoor():
    punten = 10

scoor()
print(punten)
```

</div>
<div v-click>

```text
0
```

De regel punten = 10 maakt een nieuw vakje in het kader van scoor.

</div>
</div>

<!--
UITLEG stap 3 (0:27 tot 0:29). Eén nieuw idee: lezen van een globale variabele kan, er iets in stoppen niet. Een regel met = in een functie maakt een lokaal vakje, ook als er buiten al een vakje met die naam is.
Eerst voorspellen: "Wat print dit?" Hardop, dan klikken: 0. De klas let op het vakje dat bij de toekenning in de functie ontstaat; een leerling verklaart waarom punten 0 blijft. Dit is hetzelfde als het programma met leeftijd.
Python heeft een woord om dit toch te doen: global. Dat gebruiken wij niet. Een functie die stiekem vakjes van het hoofdprogramma verandert, is niet te vertrouwen: je ziet aan de aanroep niet wat hij doet.
Ook het kijken naar buiten van de vorige slide vermijd ik. Aan tel_op(10) zie je niet dat de uitkomst van bonus afhangt. Beter: tel_op(10, bonus).
Vraagt iemand of dit altijd zo is: "Voor een regel naam = ... wel. Bij lijsten komt er volgende les iets bij."
-->

---

# Zo praat een functie met de rest

- Erin: via de parameters
- Eruit: via return
- Eigen vakjes verdwijnen na de aanroep
- Aan de aanroep zie je dan wat de functie gebruikt

<!--
UITLEG, samenvatting (0:29 tot 0:30). De drie stappen, en waarom je zo werkt. Dit staat ook op het werkblad, in het kader bij opdracht 2.
Dit is de reden dat functies zo bruikbaar zijn: je hoeft alleen te weten wat erin gaat en wat eruit komt. Welke vakjes de functie onderweg gebruikt, gaat de rest van het programma niet aan.
-->

---
clicks: 1
---

# Samen: teken de vakjes op het werkblad

Opdracht 2. Vul per moment in wat er in elk vakje zit.

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 24px">

Opdracht 2c: schrijf de uitvoer op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:30 tot 0:36). Op papier.
2a doe ik voor op het bord en de klas zegt wat ik moet opschrijven (ik doe, jullie helpen): twee kaders tekenen, uitvoer 20 15.
2b in tweetallen (wij doen): de wissel uit D1.2 in een functie. Uitvoer 1 2: er is in het hoofdprogramma niets gewisseld.
2c alleen (jij doet). Dan klikken en op het wisbordje: de uitvoer van 2c. Goed: 4 8.
Wie 8 16 schrijft, denkt dat de functie het vakje getal van het hoofdprogramma verandert. Wie 8 8 schrijft, denkt dat alleen de eerste aanroep dat doet. Wie 4 16 schrijft, denkt dat de uitkomst van regel 6 ergens bewaard blijft.
Heeft minder dan 80% het goed, dan doen we 2c samen op het bord met kaders. Pas daarna gaat de klas zelfstandig werken.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 3 en 4. Vwo: eerst bij het bord, dan 4 en 6
- De eerste twee minuten werk je alleen
- Vast? Lees een hint, vraag je buur
- Klaar? Begin aan opdracht 7

Thuis havo: 5a-d en 7. Thuis vwo: 5 en de rest van 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 4 goed ging.
Ik zeg de zes punten: wat (de route; opdracht 3, 4 en 6), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint, dan je buur, dan ik), het werk (ik kijk mee; wat huiswerk heet, doe je thuis) en klaar (opdracht 7).
Wie bij controle 3 of 4 fout had, werkt eerst met mij aan opdracht 3a. Tijdens het rondlopen vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Havo begint meteen. De vwo-leerlingen komen drie minuten bij het bord voor de volgende slide en beginnen daarna aan opdracht 4 en 6.
Opdracht 3 en 6 zijn op papier, opdracht 4 is op de computer. Ik loop na de vwo-instructie eerst langs de leerlingen die bij de wisbordjes twijfelden.
Dit gaat vaak mis bij opdracht 4: wel return toevoegen, maar de waarde bij de aanroep niet opvangen. Dan blijft de NameError.
Huiswerk: opdracht 5 en 7, voor havo zonder 5e tot en met 5g (ongeveer 25 minuten). Vwo maakt opdracht 5 en de rest van 6 (ongeveer 25 minuten); 7 is voor vwo extra.
-->

---
clicks: 12
---

<script setup>
const codeC = `def plus_een(x):
    x = x + 1
    return x

def dubbel_plus_een(x):
    x = x * 2
    return plus_een(x)

print(dubbel_plus_een(5))`
const stappenC = [
  { regel: 1, zeg: 'def: ik onthoud de naam plus_een.' },
  { regel: 5, zeg: 'def: ik onthoud de naam dubbel_plus_een.' },
  { regel: 9, roep: 'dubbel_plus_een()', zeg: 'Een aanroep. Bladwijzer bij regel 9, en een kader.' },
  { regel: 5, vars: { x: 5 }, zeg: 'De parameter x krijgt de waarde 5.' },
  { regel: 6, vars: { x: 10 }, zeg: 'x wordt 10.' },
  { regel: 7, roep: 'plus_een()', zeg: 'Een aanroep terwijl de eerste functie nog bezig is. Tweede bladwijzer, bij regel 7. Tweede kader, bovenop het eerste.' },
  { regel: 1, vars: { x: 10 }, zeg: 'Ook deze functie heeft een parameter x. Het is een ander vakje, in een ander kader.' },
  { regel: 2, vars: { x: 11 }, zeg: 'De bovenste x wordt 11. De x eronder blijft 10.' },
  { regel: 3, geeft: '11', zeg: 'return: de 11 gaat mee terug.' },
  { regel: 7, terug: true, geeft: '11', zeg: 'Het bovenste kader verdwijnt. Terug naar de laatste bladwijzer: regel 7.' },
  { regel: 9, terug: true, geeft: '11', zeg: 'Regel 7 geeft de 11 meteen door. Ook dit kader verdwijnt. Terug naar regel 9.' },
  { regel: 9, uit: '11', zeg: 'Op de plek van de aanroep staat 11.' },
]
</script>

# Vwo: een functie roept een functie aan

<GeheugenSpoor :code="codeC" :stappen="stappenC" :diepte="2" />

<!--
ZELFSTANDIG WERKEN, instructie voor vwo (0:36 tot 0:39). Alleen voor de vwo-groep bij het bord, havo werkt door. Schrijf eerst op het bord: havo 3 en 4, tot 0:46. De klok van de vorige slide houd ik zelf in de gaten.
Eén nieuw idee: als een functie een andere functie aanroept, komt er een kader bovenop. De kaders vormen een stapel: wat er als laatste bij kwam, gaat er als eerste weer af.
Klik 6 is de klik waar het om gaat: twee bladwijzers, twee kaders. Klik 7 en 8: twee vakjes x met een verschillende waarde.
Voor klik 10: "Naar welke bladwijzer ga ik terug?" De laatste.
De klas let op de twee vakjes x; een leerling verklaart welke de bovenste functie gebruikt.
Vooruitblik: een functie mag ook zichzelf aanroepen. Dan krijg je een stapel kaders van dezelfde functie. Dat heet recursie, en dat is les D1.28. Opdracht 6f en 6g laten er alvast een zien.
-->

---

# Laat zien wat je meeneemt

<div class="cols-2">
<div>

1. Wat print het programma hiernaast? Leg uit.
2. In `bereken()` staat<br>`totaal = 3 + 4`. Na de aanroep `bereken()` geeft `print(totaal)` een NameError. Hoe los je dat op?
3. Hoe krijgt een functie zijn gegevens, en hoe komt de uitkomst terug?
4. Wat snap je nog niet?

</div>
<div>

```python
def verander():
    getal = 100

getal = 7
verander()
print(getal)
```

</div>
</div>

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) 7. De functie maakt een eigen vakje getal in zijn kader; dat verdwijnt. Het vakje van het hoofdprogramma verandert niet. 2) Laat de functie de waarde teruggeven met return, en vang hem op bij de aanroep: totaal = bereken(). 3) Erin via parameters, eruit via return.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 goed, dan zet ik aan het begin van D1.13 dit programma met de twee kaders op het bord.
-->

---
layout: end
---

# En als je dertig cijfers wilt bewaren?

Volgende les: lijsten

<!--
AFSLUITING (0:49). Vooruitblik op D1.13. Tot nu toe past er in elk vakje één waarde. Voor een hele klas met cijfers heb je dan dertig vakjes nodig. Volgende les: veel waarden onder één naam.
-->
