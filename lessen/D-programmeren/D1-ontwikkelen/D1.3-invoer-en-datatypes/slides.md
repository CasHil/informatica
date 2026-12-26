---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.3 Invoer van de gebruiker en datatypes"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Invoer en datatypes

Wat doet je programma met wat jij typt?

<!--
VOORAF. Les D1.3. Vorige les: variabelen (D1.2). Volgende les: rekenen in Python (D1.4).
Iedereen logt bij binnenkomst in. Daarna gaat het scherm dicht of uit, tot slide 18.
Klaarleggen: wisbordjes en stiften, werkblad D1.3 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Wat komt er op het scherm?

```python
a = 5
b = a
a = a + 1
print(a, b)
```

<Keuze :opties="['6 6', '6 5', '5 5', '5 6']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.2: een variabele is een vakje met een naam, en b = a kopieert de waarde.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Wie A kiest, denkt dat b aan a vastzit: teken de twee vakjes op het bord en loop de regels na.
Brug: "Tot nu toe stonden alle waarden al in het programma. Vandaag mag de gebruiker iets intypen."
Tweede vraag mondeling, uit S.2: "Wat deed de robot als er een fout in je stappenplan stond?" (hij deed precies wat er stond). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---

# Je typt 15. Wat komt er op het scherm?

```python
leeftijd = input("Leeftijd? ")
dubbel = leeftijd + leeftijd
print("Dubbel:", dubbel)
```

`input` laat de vraag zien en bewaart wat je typt in het vakje.

Schrijf je voorspelling op je wisbordje.

<!--
ONTDEKKEN (0:03 tot 0:06). Eén ding vertel ik vooraf: "input() zet de vraag op het scherm, wacht tot je iets typt en op Enter drukt, en geeft terug wat je typte."
Regel 2 leg ik niet uit: leeftijd + leeftijd lezen ze zelf als "twee keer de leeftijd".
Iedereen schrijft de voorspelling op, tegelijk omhoog. De meesten schrijven "Dubbel: 30". Ik zeg nog niet wie gelijk heeft.
Ik turf op het bord hoeveel leerlingen 30 zeggen en hoeveel iets anders.
Ik zeg waar de klas straks op let: de aanhalingstekens om 15 in het vakje.
-->

---
clicks: 3
---

# Kijk goed wat er in het vakje komt

<script setup>
const code = `leeftijd = input("Leeftijd? ")
dubbel = leeftijd + leeftijd
print("Dubbel:", dubbel)`
const stappen = [
  { regel: 1, uit: 'Leeftijd?', in: '15', vars: { leeftijd: '"15"' }, zeg: 'De vraag komt op het scherm. Ik typ 15 en druk op Enter. Wat valt je op aan het vakje?' },
  { regel: 2, vars: { dubbel: '"1515"' }, zeg: 'Wat doet de plus hier? Niet optellen: de twee stukken komen achter elkaar.' },
  { regel: 3, uit: 'Dubbel: 1515', zeg: 'Geen 30. Praat een minuut met je buur: hoe komt dit?' },
]
</script>

<CodeSpoor :code="code" :stappen="stappen" />

<!--
ONTDEKKEN (0:06 tot 0:10). Eén klik per stap. Wie wil, draait het programma eerst echt in Python: zelfde uitkomst.
Klik 1: de vraag staat op het scherm, ik typ 15 erachter. Ik wacht en vraag "Wat valt je op aan het vakje?" Er staan aanhalingstekens om 15. Vorige les stond er 15 zonder.
Voor klik 2 vraag ik opnieuw om een voorspelling: "Wat komt er in het vakje dubbel?"
Na klik 3: een minuut in tweetallen: "Hoe komt dit?" Daarna zegt een leerling het in eigen woorden. Ik luister naar: "de computer ziet 15 als tekst", "hij plakt ze aan elkaar".
Ik geef het nog geen naam.
-->

---
layout: statement
build: words
---

# Voor de computer is "15" <Marker>geen getal</Marker>

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin, net door een leerling gezegd.
"15" met aanhalingstekens is tekst: twee tekens achter elkaar, een 1 en een 5. 15 zonder is een getal waar je mee kunt rekenen.
En: input() geeft altijd tekst terug, ook als je cijfers typt. De computer weet niet wat jij bedoelt.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Met input() iets aan de gebruiker vragen
- Voorspellen wat + met twee waarden doet
- Tekst omzetten in een getal met int()

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de proef: de leerlingen hebben het verschil tussen tekst en getal dan zelf gezien.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: bijna elk programma krijgt gegevens van buiten, van een gebruiker, een bestand of een website. Die komen binnen als tekst. Wie het type niet kent, krijgt 1515 in plaats van 30.
-->

---

# Elke waarde heeft een type

| type | wat het is | voorbeelden |
| --- | --- | --- |
| `str` | tekst | `"Sam"`  `"15"` |
| `int` | heel getal | `15`  `-3` |
| `float` | kommagetal (met een punt) | `1.75`  `15.0` |

<p class="les-bijschrift">Er is ook nog <code>bool</code>. Dat type komt later.</p>

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: de computer houdt bij elke waarde bij wat voor soort waarde het is. Dat heet het type.
str komt van string, een rij tekens. int van integer, heel getal. float is een kommagetal.
Let op: Python schrijft een punt, geen komma: 1.75. En "15" met aanhalingstekens is tekst, ook al staan er cijfers in.
15.0 is een float, ook al is het een heel getal: de punt maakt het verschil.
Nog niet: bool noem ik alleen als naam. Geen afrondfouten bij floats.
-->

---
clicks: 3
---

# Met type() vraag je het type op

<script setup>
const code = `print(type("15"))
print(type(15))
print(type(1.5))`
const stappen = [
  { regel: 1, uit: "<class 'str'>", zeg: 'Aanhalingstekens, dus tekst: str.' },
  { regel: 2, uit: "<class 'int'>", zeg: 'Geen aanhalingstekens, geen punt: een heel getal, int.' },
  { regel: 3, uit: "<class 'float'>", zeg: 'Een punt erin: een kommagetal, float.' },
]
</script>

<CodeSpoor :code="code" :stappen="stappen" zonder-geheugen />

<!--
UITLEG stap 2 (0:14 tot 0:16). Eerst voorspellen, dan klikken: bij elke regel zegt de klas hardop het type. Ik zeg waar ze op let: aanhalingstekens en de punt. Een leerling verklaart waarom 15 een int is en "15" een str.
"class" in de uitvoer betekent hier gewoon: soort. Lees het als "het type is str".
type() is je gereedschap als je twijfelt: zet print(type(leeftijd)) in je programma en je ziet wat er in het vakje zit.
CONTROLE 1, wisbordje: "In leeftijd = 15: is leeftijd het type van de waarde, ja of nee?" (nee: leeftijd is de naam van de variabele, het type is int).
-->

---
clicks: 1
---

# Wat is het type van "3.5"?

<Keuze :opties="['int', 'float', 'str', 'bool']" :goed="2" />

<!--
CONTROLE 2 (0:16 tot 0:17). Wisbordjes, tegelijk omhoog.
Goed is C: er staan aanhalingstekens omheen, dus het is tekst.
Wie B kiest, kijkt naar wat erin staat en niet naar de aanhalingstekens. Vraag: "Waar zie je aan dat iets tekst is?"
Heeft minder dan 80% het goed, laat dan drie waarden op het bord zien (4, "4", 4.0) en zeg samen het type erbij.
-->

---
clicks: 5
---

# Wat + doet, hangt af van het type

<PlusProef />

<!--
UITLEG stap 3 (0:17 tot 0:20). Eerst voorspellen, dan klikken. Ik zeg waar de klas op let: of het vakje gevuld (tekst) of open (getal) is. Na proef 3 verklaart een leerling waarom Python stopt. Elke proef verschijnt met een vraagteken, de klik erna toont de uitkomst.
Proef 1 (klik 1): 5 + 3, twee getallen. Dat kenden we: 8.
Proef 2 (klik 2 en 3): "5" + "3", twee teksten. Python plakt ze aan elkaar: "53". Dit is wat er net met 1515 gebeurde.
Proef 3 (klik 4 en 5): "5" + 3, een tekst en een getal. Laat de klas kiezen: 8, "53" of iets anders? Python kiest niet en stopt met een TypeError.
Het gevulde vakje is tekst, het open vakje een getal.
Nog niet: andere tekens dan +. Die komen in D1.4.
-->

---
clicks: 1
---

# Wat laat print("2" + "2") zien?

<Keuze :opties="['4', '22', '2 2', 'een foutmelding']" :goed="1" />

<!--
CONTROLE 3 (0:20 tot 0:21). Wisbordjes, tegelijk omhoog.
Goed is B: twee teksten worden aan elkaar geplakt. print laat de aanhalingstekens niet zien.
Wie A kiest, denkt dat Python de cijfers in de tekst herkent. Terug naar proef 2.
Wie C kiest, denkt aan print met een komma: print("2", "2") geeft wel 2 2.
Wie D kiest, haalt het door elkaar met tekst plus getal.
-->

---
clicks: 1
---

# Tekst plus getal: Python stopt

```python
leeftijd = input("Leeftijd? ")
leeftijd = leeftijd + 1
print("Volgend jaar:", leeftijd)
```

<div v-click>

```text
TypeError: can only concatenate str (not "int") to str
```

Python zegt: ik kan alleen tekst aan tekst plakken, niet een int.

</div>

<!--
VOORDOEN (0:21 tot 0:23). Het programma dat ik eigenlijk wilde: je leeftijd volgend jaar. Ik loop de code regel voor regel na en noem de waarden en het type hardop.
Voor de klik: "Ik typ 15. Wat gebeurt er op regel 2?" Laat een leerling het zeggen.
Daarna zeg ik: "In het vakje zit "15", tekst. Tekst plus een getal kan Python niet."
Klik: de foutmelding. Lezen zoals in D1.1: onderaan staat wat er mis is. TypeError: het type klopt niet. Concatenate is aan elkaar plakken.
"Wat heb ik nodig?" Een manier om van de tekst "15" het getal 15 te maken.
-->

---
clicks: 4
---

# Maak van de tekst eerst een getal

<script setup>
const code = `tekst = input("Leeftijd? ")
leeftijd = int(tekst)
leeftijd = leeftijd + 1
print("Volgend jaar:", leeftijd)`
const stappen = [
  { regel: 1, uit: 'Leeftijd?', in: '15', vars: { tekst: '"15"' }, zeg: 'input() geeft tekst terug. In het vakje zit "15", met aanhalingstekens.' },
  { regel: 2, vars: { leeftijd: 15 }, zeg: 'int() maakt van de tekst "15" het getal 15. Zie je het verschil tussen de vakjes?' },
  { regel: 3, vars: { leeftijd: 16 }, zeg: 'Nu zit er een getal in het vakje, dus de plus telt op: 15 + 1 is 16.' },
  { regel: 4, uit: 'Volgend jaar: 16', zeg: 'Precies wat ik wilde.' },
]
</script>

<CodeSpoor :code="code" :stappen="stappen" />

<!--
VOORDOEN, hardop denken (0:23 tot 0:26). Eén klik per denkstap. Bij elke regel vraag ik: "Wat zit er in het vakje? Welk type is dat?" Vanaf klik 3 antwoordt de klas.
Klik 1: "Ik typ 15. In het vakje tekst zit "15", een str. Daar kan ik niet mee rekenen."
Klik 2: "int(tekst) geeft het getal 15. Dat gaat in een nieuw vakje, leeftijd. Het vakje tekst is niet veranderd."
Klik 3: "In leeftijd zit 15, een int. Nu telt de plus gewoon op: 16."
Klik 4: "Print laat 16 zien. Precies wat ik wilde."
Klik 2 is de kern: twee vakjes naast elkaar, "15" met aanhalingstekens en 15 zonder. int() maakt een nieuwe waarde, het vakje tekst blijft zoals het was.
Vraag bij klik 2: "Wat is het type van tekst? En van leeftijd?" (str en int).
Vraag bij klik 3 eerst om een voorspelling.
-->

---

# Korter: zet int() om input() heen

```python
tekst = input("Leeftijd? ")
leeftijd = int(tekst)
```

Dat mag ook in één regel:

```python
leeftijd = int(input("Leeftijd? "))
```

Python werkt van binnen naar buiten: eerst `input()`, dan `int()`.

<!--
VOORDOEN (0:26 tot 0:27). Geen nieuw idee, alleen een kortere schrijfwijze. Zo staat het in bijna elk programma.
Ik lees de regel van binnen naar buiten voor: "Vraag de leeftijd. Dat geeft tekst. Maak daar een heel getal van. Stop dat in het vakje leeftijd."
Let op de twee haakjes aan het eind: één sluit input, één sluit int.
CONTROLE 4, wisbordje: "Verandert y = int(x) het vakje x, ja of nee?" (nee: int() geeft een nieuwe waarde terug, in x blijft tekst zitten).
-->

---

# Omzetten kan drie kanten op

| je schrijft | je krijgt | type |
| --- | --- | --- |
| `int("15")` | `15` | `int` |
| `float("2.50")` | `2.5` | `float` |
| `str(15)` | `"15"` | `str` |

<!--
UITLEG stap 5 (0:27 tot 0:29). Hetzelfde idee als int(), nu in alle richtingen. De naam van het type is ook de naam van de omzetter.
float() gebruik je als de gebruiker een kommagetal typt, zoals een prijs of een lengte. Met een punt: 2.50.
str() maakt van een getal weer tekst. Dat heb je nodig als je een getal aan een tekst wilt plakken.
Nog niet: wat er gebeurt als de gebruiker "vijftien" typt (opdracht 4c en, voor vwo, opdracht 5).
Loopt de les uit: alleen float() noemen. str() komt dan in opdracht 7.
-->

---
clicks: 1
---

# De gebruiker typt 2.50. Wat maakt er een getal van?

`prijs = input("Prijs? ")`

<Keuze :opties="['int(prijs)', 'float(prijs)', 'str(prijs)', 'type(prijs)']" :goed="1" />

<!--
CONTROLE 5 (0:29 tot 0:30). Wisbordjes, tegelijk omhoog.
Goed is B: 2.50 is een kommagetal, dus float.
Wie A kiest, weet dat er een getal moet komen maar let niet op de punt. int("2.50") geeft een foutmelding (ValueError).
Wie C kiest, draait de richting om: prijs is al tekst.
Wie D kiest, verwart opvragen met omzetten.
Heeft minder dan 80% het goed, ga dan terug naar de tabel en vraag bij elke rij: "wat gaat erin, wat komt eruit?"
-->

---
clicks: 1
---

# Samen: wat zit er in de vakjes?

Werkblad opdracht 1. De gebruiker typt steeds 8.

```python
x = input("Getal? ")
y = int(x)
x = x + x
y = y + 1
print(x, y)
```

Klaar? Havo: opdracht 2. Vwo: voorspel 5a.

<div v-click>

Opdracht 1c: schrijf op je wisbordje wat dit programma print.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:30 tot 0:36). Op papier, nog geen computer.
1a doe ik voor op het bord met vakjes, de klas zegt voor. 1b in tweetallen. 1c alleen: dat is het programma op deze slide.
Dan klikken en op het wisbordje: wat print 1c? Goed: 88 9.
Wie 16 9 schrijft, denkt dat int(x) het vakje x zelf verandert. int(x) maakt een nieuwe waarde, die gaat in y. In x zit nog steeds "8".
Wie 88 81 schrijft, telt bij y tekst op.
Heeft minder dan 80% het goed, doe dan 1c samen met vakjes op het bord en laat daarna pas zelfstandig werken beginnen.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 2, 3 en 4
- Vwo: 3, 4 en 5
- De eerste twee minuten werk je alleen
- Vast? Lees een hint, dan je buur

Klaar? Opdracht 7. Thuis havo: 4 en 6. Thuis vwo: 5 en 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 5 en 6 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; de laatste opdracht van je route en opdracht 6 doe je thuis) en klaar (opdracht 7).
Wie bij controle 5 of 6 fout had, schrijft opdracht 4 eerst met mij in twee regels. Over de aanpak vraag ik: "Hoe controleer je dat?" of "Wat is je volgende stap?"
Opdracht 3 en 4 zijn op de computer. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Veel gezien: de tweede haak vergeten bij int(input("...")), en een komma typen in plaats van een punt.
De laatste opdracht van je route hoeft niet af: havo maakt opdracht 4 thuis af, vwo opdracht 5. Opdracht 6 is huiswerk voor iedereen.
-->

---

# Laat zien wat je meeneemt

1. Noor typt 12 bij `x = input("Getal? ")`. Welk type heeft `x`, en wat print `print(x + x)`?
2. Schrijf de code die een leeftijd vraagt en er een heel getal van maakt.
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoord 1: str, en er komt 1212 op het scherm. Antwoord 2: leeftijd = int(input("Leeftijd? ")), of in twee regels.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 goed, dan loop ik bij de ophaalvraag van D1.4 de antwoorden langs en vraag ik welk type in het vakje zit.
-->

---
layout: end
---

# Hoeveel uur is 200 minuten?

Volgende les: rekenen met Python

<!--
AFSLUITING, terwijl ik de briefjes ophaal. Vooruitblik op D1.4. Je programma kan nu getallen vragen. Tot nu toe kunnen we alleen optellen. Volgende les: de rest van de rekenmachine.
-->
