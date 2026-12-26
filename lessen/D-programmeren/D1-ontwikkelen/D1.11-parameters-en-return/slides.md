---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.11 Functies met parameters en return"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Functies met parameters en return

Kan één functie Sam én Noor groeten?

<!--
VOORAF. Les D1.11. Vorige les: functies, een stuk code een naam geven (D1.10). Volgende les: wat een functie wel en niet kan zien (D1.12).
Klaarleggen: wisbordjes en stiften, werkblad D1.11 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Hoe vaak komt Hoi op het scherm?

```python
def groet():
    print("Hoi")

groet()
groet()
```

<Keuze :opties="['0 keer', '1 keer', '2 keer', '3 keer']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.10: definiëren is onthouden, aanroepen is uitvoeren.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: twee aanroepen, dus twee keer.
Wie D kiest, telt de definitie mee als uitvoering. Wie B kiest, denkt dat een functie maar één keer werkt.
Tweede vraag mondeling, uit S.2: "herhaal 3 keer: vooruit, draai links. Hoeveel opdrachten voert de robot uit?" (zes). Je schrijft een stuk één keer op en laat het vaker uitvoeren; een functie doet dat ook. Wie drie zegt, telt de opdrachten één keer: laat die leerling de zes uitschrijven.
Brug: "groet() zegt elke keer precies hetzelfde. Ik wil Sam groeten, en daarna Noor. Moet ik dan twee functies schrijven?" Ik laat de vraag even hangen. Eerst een spel.
-->

---
clicks: 4
---

# Wat doet deze machine met een getal?

<RaadMachine :rijen="[{ in: '3', uit: '6' }, { in: '5', uit: '10' }, { in: '10', uit: '20' }]" />

<!--
ONTDEKKEN (0:03 tot 0:05). Een zwarte doos: er gaat een getal in, er komt een getal uit. Niemand zegt de regel hardop.
Klik 1 en 2: twee voorbeelden. Klik 3: 10 gaat erin. "Wat komt eruit? Schrijf het op je wisbordje." Tegelijk omhoog, dan klik 4: 20.
"Wat is de regel?" Keer twee. Dit kennen ze van wiskunde: bij elke invoer hoort één uitkomst.
-->

---
clicks: 5
---

# En deze machine?

<RaadMachine
  :rijen="[{ in: '2', uit: '5' }, { in: '4', uit: '9' }, { in: '10', uit: '21' }]"
  :code="'def machine(x):\n    return x * 2 + 1'"
/>

<!--
ONTDEKKEN (0:05 tot 0:10). Klik 1 en 2: twee voorbeelden. Klik 3: 10 gaat erin. Wisbordje, tegelijk omhoog, dan klik 4: 21.
Wie 11 of 15 schrijft, heeft een regel die maar bij één voorbeeld past. "Klopt jouw regel ook bij de 4?"
Dan in tweetallen, twee minuten: de een bedenkt een machine, de ander geeft getallen en raadt de regel. Wissel.
Daarna klik 5: de doos gaat open. De klas let op wat er in de doos gebeurt, en een leerling verklaart wat erin zit.
Mijn zin hierbij: "Dit kennen jullie van wiskunde: bij elke invoer hoort één uitkomst."  Er zit een Python-functie in. "Wat herken je?" def en de naam, dat is van vorige les. Nieuw: er staat iets tussen de haakjes, en er staat return.
"Waar gaat het getal naar binnen? Waar komt het eruit?" Laat ze wijzen: bij x erin, bij return eruit. Namen komen zo.
-->

---
layout: statement
---

# Een functie is een machine: <Marker>iets erin, iets eruit</Marker>

<!--
ONTDEKKEN (0:10). De ontdekking in één zin. Vorige les deed een functie elke keer hetzelfde. Vandaag geef je hem iets mee en geeft hij iets terug.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een functie met parameters en return schrijven
- Voorspellen wat een som met aanroep geeft
- Het verschil tussen print en return uitleggen

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na het spel: de leerlingen hebben de machine dan al zelf bediend.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: een functie die iets meekrijgt en iets teruggeeft, kun je overal gebruiken. Je schrijft één keer hoe je iets uitrekent en gebruikt de uitkomst waar je wilt: in een som, in een if, in een andere functie.
-->

---
clicks: 7
---

<script setup>
const codeA = `def groet(naam):
    print("Hoi", naam)

groet("Sam")
groet("Noor")`
const stappenA = [
  { regel: 1, zeg: 'def: ik onthoud de naam groet. Tussen de haakjes staat naam: een vakje dat pas bij een aanroep wordt gevuld.' },
  { regel: 4, zeg: 'Een aanroep, met "Sam" tussen de haakjes. Die waarde neem ik mee naar de functie.' },
  { regel: 1, vars: { naam: '"Sam"' }, zeg: 'De waarde gaat in het vakje naam.' },
  { regel: 2, uit: 'Hoi Sam', zeg: 'Ik kijk in het vakje naam: daar zit "Sam".' },
  { regel: 5, vars: { naam: null }, zeg: 'De functie is klaar en het vakje is weer weg. Nieuwe aanroep, nu met "Noor".' },
  { regel: 1, vars: { naam: '"Noor"' }, zeg: 'Een nieuw vakje naam, nu met "Noor" erin.' },
  { regel: 2, uit: 'Hoi Noor', zeg: 'Dezelfde regel als net, maar in het vakje zit iets anders.' },
]
</script>

# Tussen de haakjes geef je iets mee

<CodeSpoor :code="codeA" :stappen="stappenA" />

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: een parameter is een vakje van de functie dat bij elke aanroep wordt gevuld.
Ik speel de computer, één klik per denkstap:
Klik 1: "`def`: ik onthoud de naam `groet`. Tussen de haakjes staat `naam`: een vakje van de functie. Het is nog leeg."
Klik 2: "Een aanroep. Tussen de haakjes staat `"Sam"`. Die waarde neem ik mee naar de functie."
Klik 3: "Ik spring naar de functie en stop Sam in het vakje `naam`."
Klik 4: "`print("Hoi", naam)`. In het vakje zit Sam: Hoi Sam."
Klik 5: "De functie is klaar en het vakje is weer weg. Volgende regel: weer een aanroep, nu met `"Noor"`."
Klik 6: "Een nieuw vakje `naam`, nu met Noor erin."
Klik 7: "Dezelfde regel als net, maar met iets anders in het vakje: Hoi Noor."
Voor klik 3: "Waar blijft die Sam?" Voor klik 7: "Wat komt er nu op het scherm?"
Twee woorden, na klik 4: de naam tussen de haakjes van de def heet een parameter (naam). De waarde tussen de haakjes van de aanroep heet een argument ("Sam"). Ezelsbrug: de parameter is het vakje, het argument is wat erin gaat.
Dit is het antwoord op de vraag van het begin: één functie, en toch Sam en Noor.
Nog niet: iets teruggeven, en meer dan één parameter.
-->

---
clicks: 1
---

# Wat komt er op het scherm?

```python
def herhaal(woord):
    print(woord, woord)

herhaal("ha")
herhaal("hi")
```

<Keuze :opties="['woord woord', 'ha ha', 'ha ha en dan hi hi', 'ha hi']" :goed="2" />

<!--
CONTROLE 1 (0:14 tot 0:16). Wisbordjes, tegelijk omhoog.
Goed is C: twee aanroepen, elk met een eigen argument.
Wie A kiest, leest de parameter als tekst: woord is een vakje, er staan geen aanhalingstekens omheen. Dat is D1.2.
Wie B kiest, stopt na de eerste aanroep. Wie D kiest, denkt dat de twee argumenten samen in één aanroep gaan.
Heeft minder dan 80% het goed, dan laat ik de vorige slide nog een keer zien, klik 2 tot en met 4. Bij elke klik zegt een leerling wat er in het vakje zit.
CONTROLE 1b, wisbordje: "Is \"ha\" in herhaal(\"ha\") een parameter, ja of nee?" (nee: een argument; de parameter is woord). Wie ja zegt, wisselt het vakje en wat erin gaat om: klik op de vorige slide terug naar klik 3.
-->

---
clicks: 6
---

# return geeft een waarde terug aan de aanroep

<Functiemachine
  naam="dubbel" :params="['x']" :args="['4']"
  :blok="['return x * 2']" :reken="['4 * 2', '8']" terug="8"
  :programma="['print(dubbel(4) + 1)', 'print(8 + 1)', 'print(9)']"
  aanroep="dubbel(4)" uit="9"
/>

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:16 tot 0:20). Eén nieuw idee: return stuurt een waarde terug, en die waarde komt op de plek van de aanroep.
Eerst voorspellen: "Wat print dit programma?" Laat een paar leerlingen antwoorden, reageer nog niet.
Eén klik per denkstap:
Klik 1: "Ik kan `dubbel(4) + 1` nog niet uitrekenen: er staat een aanroep in. Eerst doet de functie haar werk."
Klik 2: "Wat gaat erin? De 4, in het vakje `x`."
Klik 3: "Wat rekent de functie uit? `return x * 2`, en `x` is 4. Dus 4 keer 2."
Klik 4: "Dat is 8. Achter `return` staat nu één waarde."
Klik 5: "Wat komt er terug? De 8, precies op de plek van de aanroep. Er stond `dubbel(4)`, nu staat er 8."
Klik 6: "Nu is het een gewone som: 8 plus 1 is 9. De functie zelf heeft niets geprint; de 9 komt van de `print` in het programma."
De kern zeg ik twee keer: "De aanroep wordt vervangen door de waarde die terugkomt."
Wijs op het scherm: de functie zelf heeft niets geprint. De 9 komt van de print in het programma.
De klas let op waar de 8 terechtkomt. Een leerling verklaart waarom er 9 op het scherm komt. Verbinding met D1.4: daar werd een stuk som vervangen door zijn uitkomst, hier wordt de aanroep vervangen door de waarde.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
def plus_tien(x):
    return x + 10

print(plus_tien(5) * 2)
```

<Keuze :opties="['30', '25', '15', '20']" :goed="0" />

<!--
CONTROLE 2 (0:20 tot 0:22). Wisbordjes, tegelijk omhoog.
Goed is A: plus_tien(5) wordt eerst 15, daarna staat er print(15 * 2).
Wie B kiest, plakt x + 10 in de som zonder eerst uit te rekenen: 5 + 10 * 2. De functie geeft één waarde terug, geen stuk som.
Wie C kiest, vergeet de rest van de regel. Wie D kiest, doet eerst keer twee en geeft 10 aan de functie.
Heeft minder dan 80% het goed, dan schrijf ik op het bord de regel drie keer onder elkaar, zoals de machine het deed: print(plus_tien(5) * 2), print(15 * 2), print(30).
-->

---
clicks: 5
---

# Bij twee parameters telt de volgorde

<Functiemachine
  naam="verschil" :params="['a', 'b']" :args="['10', '3']"
  :blok="['return a - b']" :reken="['10 - 3', '7']" terug="7"
  :programma="['print(verschil(10, 3))', 'print(7)']"
  aanroep="verschil(10, 3)" uit="7"
/>

<!--
UITLEG stap 3 (0:22 tot 0:24). Eén nieuw idee: een functie kan meer vakjes hebben. Het eerste argument gaat in de eerste parameter, het tweede in de tweede.
Klik 2 is de klik waar het om gaat: 10 gaat in a, 3 gaat in b. Python kijkt alleen naar de volgorde, niet naar de namen.
Vraag voor de volgende slide alvast: "En als ik de 10 en de 3 omdraai?"
-->

---
clicks: 1
---

# En als je de argumenten omdraait?

```python
def verschil(a, b):
    return a - b

print(verschil(3, 10))
```

<Keuze :opties="['7', '-7', '13', 'Een foutmelding']" :goed="1" />

<!--
CONTROLE 3 (0:24 tot 0:25). Wisbordjes, tegelijk omhoog.
Goed is B: nu gaat 3 in a en 10 in b, en 3 - 10 is -7.
Wie A kiest, denkt dat de functie zelf weet welke de grootste is, of let niet op de volgorde.
Wie D kiest, denkt dat de argumenten in een vaste volgorde moeten staan.
Wie klaar is: "Wat geeft verschil(verschil(10, 3), verschil(3, 10))?" 14: het wordt verschil(7, -7).
-->

---
clicks: 1
---

# Wat komt er op het scherm?

```python
def groet(naam):
    print("Hoi", naam)

resultaat = groet("Sam")
print(resultaat)
```

<Keuze :opties="['Hoi Sam', 'Twee keer Hoi Sam', 'Hoi Sam en dan None', 'Een foutmelding']" :goed="2" />

<!--
UITLEG stap 4 en CONTROLE 4 (0:25 tot 0:27). Eerst voorspellen op het wisbordje, tegelijk omhoog, dan klikken.
Goed is C. Bijna niemand kiest dit, en dat is de bedoeling: dit is de verrassing van stap 4.
Wie B kiest, denkt dat wat geprint is ook in het vakje resultaat terechtkomt. Dat is de misconceptie waar deze stap om draait.
Wie A kiest, denkt dat het vakje leeg blijft en dat print dan niets laat zien.
None is het woord van Python voor "er is geen waarde". Ik ga niet in discussie, de volgende slide laat het zien.
-->

---
clicks: 5
---

# print laat iets zien, return geeft iets terug

<Functiemachine
  naam="groet" :params="['naam']" :args="['&quot;Sam&quot;']"
  :blok="['print(&quot;Hoi&quot;, naam)']" drukt="Hoi Sam"
  :programma="['resultaat = groet(&quot;Sam&quot;)', 'resultaat = None', 'print(resultaat)']"
  aanroep='groet("Sam")' uit="None"
  :slot="['In het vakje resultaat zit nu None. Dat laat de volgende regel zien.']"
/>

<!--
UITLEG stap 4 (0:27 tot 0:30). Eén nieuw idee: print en return zijn twee verschillende uitgangen. print gaat naar het scherm, voor de mens. return gaat terug naar het programma.
Klik 1: "Rechts van de `=` staat `groet("Sam")`. Eerst de functie."
Klik 2: "Wat gaat erin? Sam, in het vakje `naam`."
Klik 3: "De functie print. Kijk waar dat heen gaat: naar het scherm, niet terug naar het programma."
Klik 4: "Wat komt er terug? Kijk naar de pijl: niets. Er staat geen `return`, dus zet Python `None` op de plek van de aanroep. `None` betekent: er is geen waarde."
Klik 5: "In `resultaat` zit dus `None`, en dat laat de laatste regel zien."
Vraag: "En als er print(resultaat + 1) stond?" Een foutmelding: met None kun je niet rekenen.
De klas let op waar de uitvoer heen gaat en wat er op de pijl terug staat. Een leerling verklaart waarom resultaat None is.
Vuistregel: wil je met de uitkomst verder rekenen, gebruik dan return. De aanroeper beslist of er iets geprint wordt.
-->

---
clicks: 2
---

# Samen: bouw je eigen machines

Werkblad opdracht 1. Eerst lezen, dan een functie aanpassen.

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 24px">

Opdracht 1e: schrijf de uitvoer op je wisbordje.

</div>

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 12px">

Opdracht 1f: en als er in je functie print staat in plaats van return?

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 en 6 (0:30 tot 0:36). Op papier.
1a doe ik voor op het bord en de klas zegt wat ik moet opschrijven (ik doe, jullie helpen): 7, 13 en 14.
1b en 1c in tweetallen (wij doen): plus_drie wordt kwadraat, en de uitkomst 25.
1d tot en met 1f alleen (jij doet): som(a, b) wordt gemiddelde met twee parameters. Dan klikken en 1e op het wisbordje: 7.5.
Wie 10.5 schrijft, vergeet de haakjes: a + b / 2. Dat is D1.4. Wie None schrijft of twee regels, heeft print in de functie gezet.
Ik loop bij 1d langs en kijk of er return staat en geen print.
Heeft minder dan 80% het goed, dan doen we 1d en 1e samen op het bord. Pas daarna gaat de klas zelfstandig werken.
CONTROLE 6, klik 2, één minuut: vraag 1f op het wisbordje. Goed: 7.5 en daaronder None. Dit is doel 3, nu na de uitleg. Wie alleen 7.5 schrijft, denkt dat print en return op hetzelfde neerkomen. Wie twee keer 7.5 schrijft, denkt dat wat geprint is ook terugkomt.
Heeft minder dan 80% het goed, dan laat ik de vorige slide opnieuw zien vanaf klik 3. Dan maakt ook vwo eerst opdracht 2c, 2e en 2f.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 2, 3a-c. Vwo: 4 en 5
- De eerste twee minuten werk je alleen
- Vast? Lees een hint, vraag je buur
- Klaar? Begin aan opdracht 7

Thuis havo: 3d, 3e en 6. Thuis vwo: 3, 6 en de rest van 5.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 5 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint, dan je buur, dan ik), het werk (ik kijk mee; wat huiswerk heet, doe je thuis) en klaar (opdracht 7).
Wie bij controle 5 of 6 fout had, werkt eerst met mij aan opdracht 3a. Tijdens het rondlopen vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 2 en 5 zijn op papier, opdracht 3 en 4 op de computer. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Dit gaat vaak mis: print in de functie waar return moet, de functie aanroepen zonder iets met de uitkomst te doen (er komt dan niets op het scherm), en de argumenten in de verkeerde volgorde.
Huiswerk: opdracht 3d, 3e en 6 (havo, ongeveer 20 minuten), opdracht 3, 6 en de rest van 5 (vwo, ongeveer 30 minuten).
-->

---

# Laat zien wat je meeneemt

1. Schrijf een functie `drievoud(x)` die drie keer x teruggeeft.
2. Wat print `print(drievoud(2) + 1)`?
3. Wat is het verschil tussen print en return?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) def drievoud(x): met daaronder ingesprongen return x * 3. 2) 7. 3) print zet iets op het scherm, return geeft een waarde terug aan het programma, zodat je ermee verder kunt.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 of 3 goed, dan geef ik aan het begin van D1.12 extra tijd aan de ophaalvraag.
-->

---
layout: end
---

# Waar is het vakje x gebleven?

Volgende les: wat een functie wel en niet kan zien

<!--
AFSLUITING (0:49). Vooruitblik op D1.12. Na de aanroep waren de vakjes van de machine weer leeg. Kun je vanuit het programma bij het vakje x? En kan de functie bij de vakjes van het programma?
-->
