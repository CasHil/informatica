---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "J1.3 Functies doorgeven: map, filter en reduce"
info: Informatica havo/vwo, thema J Programmeerparadigma's, subdomein J1 Alternatief paradigma.
layout: cover
---

# Functies doorgeven

Drie bijna gelijke functies. Kan dat korter?

<!--
Les J1.3. Vorige les: J1.2 Functioneel. Volgende les: J1.4 Recursie.
Klaarleggen: wisbordjes en stiften, papier, werkblad J1.3 (één per leerling), briefjes voor het exit-ticket, computers voor het zelfstandig werken.
-->

---
clicks: 1
---

# Wat geeft kwadrateer([1, 2, 3])?

```python
def kwadrateer(lijst):
    resultaat = []
    for getal in lijst:
        resultaat.append(getal * getal)
    return resultaat
```

<Keuze :opties="['[1, 2, 3]', '[1, 4, 9]', '14', 'None']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit J1.2: een zuivere functie met een nieuwe lijst. Wisbordjes gaan tegelijk omhoog. Daarna klik ik.
Antwoord B: [1, 4, 9]. A: denkt dat de lijst terugkomt zoals hij was. C: telt de kwadraten op. D: vergeet de return.
Vervolgvraag mondeling: "Verandert deze functie de lijst van de aanroeper?" Nee, zuiver.
Tweede ophaalvraag mondeling, uit D1.14: "In een lus die getallen optelt: met welke waarde begin je het totaal, en wat gebeurt er als je met 1 begint?" Met 0; anders is het totaal steeds 1 te groot. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dit heb ik straks nodig bij de beginwaarde van reduce.
-->

---
clicks: 1
---

# Hoeveel regels verschillen echt?

```python
def verdubbel(lijst):
    resultaat = []
    for getal in lijst:
        resultaat.append(getal * 2)
    return resultaat

def kwadrateer(lijst):
    resultaat = []
    for getal in lijst:
        resultaat.append(getal * getal)
    return resultaat
```

<v-click>

Eén: alleen de regel met `append`.

</v-click>

<!--
ONTDEKKEN (0:03 tot 0:06). Ik vraag: hoeveel van de vier regels in de functie verschillen echt? De functienaam telt niet mee. De klas schrijft het op een wisbordje. Daarna klik ik.
Antwoord 1: alleen de regel met append. De rest kopiëren we steeds. Ik zeg nog niets over doorgeven of map.
-->

---
layout: statement
---

# Schrijf één functie die alle drie kan

`verdubbel`, `kwadrateer` en `plus_een` (telt 1 op)

<!--
ONTDEKKEN (0:06 tot 0:09). Tweetallen, op papier, 3 minuten. Opdracht: schrijf één functie pas_toe. Wat moet je als extra invoer meegeven?
Ik loop rond. Veel leerlingen noemen een getal ("keer 2"). Dan vraag ik: "En bij kwadrateren?" Wie zegt "de rekenstap" of "een functie", laat ik het uitleggen.
Ik verklap nog niets. Dit is de ontdekking.
-->

---

# Zo kan het: geef de rekenstap mee

```python
def pas_toe(lijst, bewerking):
    resultaat = []
    for getal in lijst:
        resultaat.append(bewerking(getal))
    return resultaat

def dubbel(x):
    return x * 2

print(pas_toe([3, 5], dubbel))   # [6, 10]
```

<!--
ONTDEKKEN (0:09 tot 0:11). Ik laat de klas zien dat bewerking(getal) de variabele regel vervangt. Ik vraag: "Welk woord staat achter dubbel? Geen haakjes."
Een leerling vergelijkt dit met wat hij op papier had.
-->

---
layout: statement
build: words
---

# Een functie is ook gewoon een <Marker>waarde</Marker>

<!--
ONTDEKKEN (0:11 tot 0:12). Een leerling zegt het idee in eigen woorden: "Je kunt een functie net zo doorgeven als een getal."
Nu krijgt het een naam, op de volgende slides.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen: `dubbel` is niet `dubbel(5)`
- De uitkomst van map, filter, reduce voorspellen
- Eén regel met filter of map schrijven

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: veel lussen hebben hetzelfde skelet. Als je de rekenstap kunt doorgeven, schrijf je het skelet maar één keer.
-->

---
clicks: 3
---

# Een functie in een vakje

<Voorspel :breed="540" :rijen="[
  { code: 'f = dubbel; f(4)', uit: '8', bij: 'f is een tweede naam' },
  { code: 'pas_toe([1, 2], f)', uit: '[2, 4]', bij: 'f is de functie zelf' },
  { code: 'pas_toe([1, 2], dubbel(3))', uit: 'Fout', bij: 'TypeError: 6 is geen functie' },
]" />

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén idee: zonder haakjes is het de functie zelf, met haakjes is het de uitkomst.
Eerst voorspelt de klas per rij, daarna klik ik. De klas let op de haakjes; een leerling verklaart waarom rij 3 een fout geeft. Klik 3: dubbel(3) is 6, en 6 kan niemand aanroepen: 'int' object is not callable.
-->

---
clicks: 1
---

# Welke aanroep geeft dubbel zelf door?

<Keuze :opties="['<code>pas_toe(l, dubbel())</code>', '<code>pas_toe(l, dubbel(2))</code>', '<code>pas_toe(l, dubbel)</code>', '<code>pas_toe(l, \'dubbel\')</code>']" :goed="2" />

<!--
CONTROLE 1 (0:16 tot 0:17). Wisbordjes gaan tegelijk omhoog. Daarna klik ik. Antwoord C: zonder haakjes.
A en B: haakjes voeren de functie al uit voordat hij wordt doorgegeven. D: tekst is geen functie.
Heeft minder dan 80% het goed, laat dan slide 8 nog eens zien en benadruk ik dat haakjes de functie uitvoeren.
-->

---
clicks: 4
---

# map zet elk element om

<BandSpoor soort="map" naam="dubbel" :fn="(x) => x * 2" :items="[3, 5, 2, 7]" />

Python heeft dit al: `list(map(dubbel, punten))`

<!--
UITLEG stap 2 en VOORDOEN (0:17 tot 0:21). Bij elk element hoort één klik, en ik zeg deze zin. Bedien deze slide in het venster dat de klas ziet.
1 "3 gaat door dubbel: dubbel(3) is 6. Die 6 komt onderaan."
2 "5 gaat door dubbel: 10."
3 "2 wordt 4."
4 "7 wordt 14. Elk element gaat door dezelfde functie. Er komen er evenveel uit als erin gingen, in dezelfde volgorde."
Ik loop de functie regel voor regel na en zeg de waarden hardop. Na klik 4: "Dit is precies jullie pas_toe. Python heeft het al, onder de naam map. list maakt er een gewone lijst van; dat schrijven we er steeds omheen."
-->

---
clicks: 5
---

# filter houdt over wat True geeft

<BandSpoor soort="filter" naam="even" :fn="(x) => x % 2 === 0" :items="[4, 7, 10, 3, 6]" />

`list(filter(even, getallen))`

<!--
UITLEG stap 2 en VOORDOEN (0:21 tot 0:24). Bij elk element laat ik de klas voorspellen: komt het erdoor? Dan klik ik. De klas let op wat onderaan terechtkomt; een leerling verklaart waarom 7 en 3 afvallen.
De functie even zegt ja of nee (True of False).
1 "even(4) is True. Mag erdoor."
2 "even(7) is False. Valt af."
3 "10: True, door."
4 "3: False, af."
5 "6: True. Er komen er drie uit: 4, 10 en 6. Minder dan erin gingen, in dezelfde volgorde."
-->

---
clicks: 3
---

# Wat komt hier uit?

<Voorspel :breed="540" :rijen="[
  { code: 'list(map(dubbel, [1, 2]))', uit: '[2, 4]', bij: 'alles omgezet' },
  { code: 'list(filter(even, [1, 2, 4]))', uit: '[2, 4]', bij: 'alleen True' },
  { code: 'list(map(even, [3]))', uit: '[False]', bij: 'niets valt af' },
]" />

<!--
CONTROLE 2 (0:24 tot 0:27). Eerst alle drie op het wisbordje, dan per klik één antwoord.
Regel 3 is de valkuil: even geeft False terug, en map zet elk element om; er valt niets af. Alleen filter laat elementen vallen.
Heeft minder dan 80% het goed, ga dan terug naar slide 10 en 11 en vraag: wat gaat erin, wat komt eruit?
-->

---
clicks: 4
---

# reduce maakt van alles één waarde

<BandSpoor soort="reduce" naam="plus" :fn="(a, b) => a + b" :items="[3, 5, 2, 4]" :start="0" />

`reduce(plus, getallen, 0)`

De stand is wat er tot nu toe is opgebouwd.

Eerst: `from functools import reduce`

<!--
UITLEG stap 3 en VOORDOEN (0:27 tot 0:31). Eén klik per element. Het eerste getal van de functie is steeds de stand tot nu toe.
1 "De stand begint op 0. plus(0, 3) is 3: de nieuwe stand."
2 "plus(3, 5) is 8."
3 "plus(8, 2) is 10."
4 "plus(10, 4) is 14. Er blijft één waarde over: de stand."
Na klik 4: "Er is één waarde over: de stand." Ik vraag: "Wat gebeurt er met maal en beginwaarde 1?"
-->

---
clicks: 1
---

# Wat geeft deze regel?

```python
def maal(a, b):
    return a * b

reduce(maal, [1, 2, 3, 4], 1)
```

<Keuze :opties="['10', '4', '1', '24']" :goed="3" />

<!--
CONTROLE 3 (0:31 tot 0:32). Wisbordjes gaan tegelijk omhoog. Antwoord D: 1, 2, 6, 24.
A: telt op. B: alleen de laatste. C: alleen de beginwaarde. Heeft minder dan 80% het goed, schrijf dan de stand voor stand uit op het bord.
Daarna controle 3b, mondeling op het wisbordje: "Komt er bij reduce(plus, [3, 5], 0) een lijst uit, ja of nee?" Nee: één waarde, 8. Ja betekent dat de leerling reduce met map en filter verwart; schrijf dan de stand voor stand uit.
-->

---
clicks: 1
---

# Schrijf één regel: de voldoendes

```python
cijfers = [4, 8, 5, 9, 6]

def voldoende(cijfer):
    return cijfer >= 6
```

Schrijf op papier één regel voor alle voldoendes.

<div v-click>

```python
list(filter(voldoende, cijfers))   # [8, 9, 6]
```

</div>

<!--
CONTROLE 4 en BEGELEIDE INOEFENING (0:32 tot 0:36). Ik doe eerst list(map(len, namen)) met ["Sam", "Noor", "Yara"] voor: [3, 4, 4]. len is ook een functie die je doorgeeft.
Daarna bouwen we de regel samen op. Dan schrijft iedereen hem op papier en houdt hem omhoog. Daarna klik ik.
Heeft minder dan 80% het goed, zet dan de drie bouwstenen op het bord: functie, lijst, list eromheen.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 1, 2a en 2b
- Vwo: opdracht 1 en 2a-2c
- Eerst twee minuten zonder hulp
- Vast? Eerst je buur, dan ik

Klaar? Opdracht 6. Thuis havo: rest van 1, 2c, 2d, 3. Vwo: rest van 1, 2d, 4, 5.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:45). Begin pas als controle 3 en 4 goed gingen.
Nu deel ik het werkblad uit. Niet eerder: het kader erop verklapt de ontdekking.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; wat huiswerk heet, doe je thuis) en klaar (opdracht 6).
Opdracht 2 heeft een computer nodig, opstarten telt mee. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Hoe weet je dat je regel de goede lijst geeft?".
In de les typt iedereen van opdracht 1 alleen regel c en d over. Huiswerk: havo de rest van 1, 2c, 2d en 3; vwo de rest van 1, 2d, 4 en 5.
-->

---

# Schrijf dit op een briefje, met naam

```python
def kort(naam):
    return len(naam) <= 3
```

1. Wat is het verschil tussen <code>dubbel</code> en <code>dubbel(5)</code>?
2. Wat geven <code>list(map(dubbel, [1, 2, 3]))</code> en <code>list(filter(even, [1, 2, 3, 4]))</code>?
3. Schrijf één regel: alleen de korte namen uit <code>namen</code>.
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 dubbel is de functie zelf, dubbel(5) is de uitkomst (10). 2 [2, 4, 6] en [2, 4]. 3 list(filter(kort, namen)).
Na de les sorteer ik de briefjes op vraag 1 en noteer ik per antwoord het percentage.
-->

---
layout: end
---

# Kan een functie zichzelf aanroepen?

Volgende les: recursie

<!--
AFSLUITING (0:49). Vooruitblik op J1.4: soms heb je geen lus nodig, omdat een functie zichzelf kan aanroepen.
-->
