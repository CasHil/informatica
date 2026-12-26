---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.16 Dictionaries: opzoeken op naam"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Dictionaries: opzoeken op naam

Hoe vind je snel het cijfer van één leerling?

<!--
VOORAF. Les D1.16. Vorige les: tekst doorlopen, teken voor teken (D1.15). Volgende les: een lijst van dictionaries (D1.17).
Deel het werkblad pas uit bij slide 13. Bovenaan staat al een dictionary.
Klaarleggen: wisbordjes en stiften, werkblad D1.16 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Wat zet dit programma op het scherm?

```python
namen = ["Sam", "Noor", "Daan", "Yara"]
print(namen[2])
```

<Keuze :opties="['Noor', 'Daan', 'Yara', 'Een foutmelding']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.13: een element opvragen met zijn index, en de index begint bij 0.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B. Wie A kiest, telt vanaf 1. Wie C kiest, telt vanaf 0 maar telt één te ver. Wie D kiest, denkt dat index 2 niet bestaat of dat er een naam tussen de haken moet.
Vervolgvraag, mondeling: "Welke index heeft Yara?" Index 3. "Hoe weet je dat?" Je moet de lijst aflopen en tellen. Dat tellen heb ik zo nodig.
Tweede vraag, mondeling, uit S.1: "In de puzzel van de wolf, de geit en de kool schreef je een toestand op, zoals BWK | G. Wat staat daar?" De boer, de wolf en de kool links van de rivier, de geit rechts. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Een vaste opschrijfwijze waarin je ziet wat bij wat hoort, heb ik straks nodig bij slide 3.
-->

---
clicks: 4
---

# Welk cijfer heeft Daan?

Schrijf het cijfer op je wisbordje.

<TweeLijsten />

<!--
ONTDEKKEN (0:03 tot 0:07). Twee lijsten: op dezelfde index staan de naam en het cijfer van één leerling.
Voor de eerste klik, op het wisbordje: "Welk cijfer heeft Daan? En hoeveel stappen kostte het je om dat te vinden?" Antwoord: 5.5, in twee stappen.
Klik 1 en 2: de twee stappen. Eerst de index zoeken in namen, dan met die index naar cijfers.
Klik 3: Noor gaat van school. Iemand haalt haar naam weg en vergeet de andere lijst. De namen schuiven op.
Voor klik 4, op het wisbordje: "Welk cijfer geeft het programma nu voor Daan?" Ik zeg waarop de klas let: welk cijfer er staat en of er een foutmelding komt. Dan klikken: 8.0. Dat is het cijfer van Noor. Een leerling verklaart waarom dat gebeurt.
Ik vraag: "Het programma geeft geen foutmelding. Waarom is dat juist erg?" Niemand merkt dat het fout gaat.
-->

---
clicks: 1
---

# Hoe schrijf jij dit op papier op?

```python
namen = ["Sam", "Noor", "Daan", "Yara"]
cijfers = [6.5, 8.0, 5.5, 7.0]
```

Schrijf dit zo op dat een naam en zijn cijfer nooit uit elkaar raken. Doe dat op je wisbordje.

<div v-click>

```text
Sam:  6.5
Noor: 8.0
Daan: 5.5
Yara: 7.0
```

</div>

<!--
ONTDEKKEN (0:07 tot 0:10). Tweetallen, één minuut, op het wisbordje. Ik zeg niets over Python.
Ik loop rond. Bijna iedereen schrijft de naam en het cijfer naast elkaar, met een streepje, een dubbele punt of een pijl ertussen.
Twee bordjes laat ik aan de klas zien. Vraag: "Wat is hier anders dan bij de twee lijsten?" Het cijfer staat bij de naam zelf, niet bij een index.
Vraag: "Noor gaat weg. Wat streep je door?" Eén regel, en de rest blijft kloppen. "Hoe zoek je Daan op?" In één stap: je zoekt zijn naam.
Dan klikken: zo ziet het er bij de meesten uit. Python kan dit bijna letterlijk zo opschrijven.
-->

---
layout: statement
build: words
---

# Bewaar elke waarde bij zijn <Marker>eigen naam</Marker>

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin, net door de klas op de bordjes gezet. Nu de namen.
Zo'n structuur heet in Python een dictionary, Engels voor woordenboek: je zoekt een woord op en vindt wat erbij hoort.
De naam waarop je zoekt, heet de sleutel. Wat erbij hoort, heet de waarde. Samen zijn ze een paar.
In een lijst zoek je met een index. In een dictionary zoek je met een sleutel.
Dit is het antwoord op de vraag waarmee D1.15 eindigde: een telefoonnummer zoek je niet op nummer, maar op naam.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een dictionary maken en erin opzoeken
- Een waarde veranderen of toevoegen
- Uitleggen wanneer je een KeyError krijgt

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de ontdekking: de leerlingen hebben de dictionary dan zelf al op hun bordje geschreven.
Waarom dit ertoe doet: heel veel gegevens zoek je op naam op, niet op index. De prijs van een product, het nummer van een contact, de punten van een speler. Met een dictionary kan dat in één stap, en de naam en de waarde raken nooit uit elkaar.
-->

---
clicks: 4
---

<script setup>
const cijfers4 = [['Sam', '6.5'], ['Noor', '8.0'], ['Daan', '5.5'], ['Yara', '7.0']]
const stappenA = [
  { code: 'cijfers = {"Sam": 6.5, "Noor": 8.0, "Daan": 5.5, "Yara": 7.0}', paren: cijfers4, zeg: 'Accolades. Elk paar is een sleutel, een dubbele punt en een waarde. Tussen de paren staan komma\'s.' },
  { code: 'print(cijfers["Daan"])', zoek: 'Daan', zeg: 'Tussen de rechte haken staat geen index, maar een sleutel. Ik zoek het laatje Daan.' },
  { zoek: 'Daan', uit: '5.5', zeg: 'In dat laatje zit 5.5. Eén stap, en ik hoef niet te weten waar het laatje staat.' },
  { code: 'print(cijfers["Sam"])', zeg: 'Voorspel: wat komt er nu op het scherm?' },
  { zoek: 'Sam', uit: '6.5', zeg: 'Welke sleutel staat er tussen de haken? Sam. Wat zit er in dat laatje? 6.5.' },
]
</script>

# Opzoeken doe je met de sleutel

<Ladekast :stappen="stappenA" />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:12 tot 0:16). Eén nieuw idee: zo schrijf je een dictionary, en zo zoek je erin op.
Het beeld: elk paar is een laatje. Op het laatje staat de sleutel, erin zit de waarde.
Klik 0: "Accolades. Elk paar is een sleutel, een dubbele punt en een waarde." Ik wijs aan: accolades, sleutel, dubbele punt, waarde, komma. De sleutel is hier tekst, dus met aanhalingstekens.
Klik 1: "Tussen de haken staat geen index maar een sleutel. Ik zoek het laatje Daan." Klik 2: "Daarin zit 5.5. Eén stap, en ik hoef niet te weten waar het laatje staat." Klik 3 en 4: "Wat komt er bij Sam op het scherm? 6.5."
Bij elke opzoeking twee vragen hardop: "Welke sleutel staat er tussen de haken?" "Wat zit er in dat laatje?"
Klik 3: de klas zegt de uitkomst voordat ik klik.
Vergelijk met de lijst: namen[2] zoekt met een index, cijfers["Daan"] zoekt met een sleutel. De haken zijn dezelfde.
CONTROLE 1 (wisbordje): "Is [6.5, 8.0, 5.5] een dictionary, ja of nee?" Goed: nee, dat is een lijst (rechte haken, geen sleutels); een dictionary heeft accolades en paren van sleutel en waarde.
Iets veranderen komt in de volgende stap.
-->

---
clicks: 1
---

# Wat zet dit programma op het scherm?

```python
prijzen = {"cola": 2.5, "thee": 2.0, "tosti": 3.5}
print(prijzen["thee"])
```

<Keuze :opties="['2.0', 'thee', '2.5', 'Een foutmelding']" :goed="0" />

<!--
CONTROLE 2 (0:16 tot 0:18). Wisbordjes, tegelijk omhoog. Doel 1.
Goed is A: de sleutel is thee, de waarde die erbij hoort is 2.0.
Wie B kiest, denkt dat je de sleutel terugkrijgt. Wie C kiest, pakt de eerste waarde en kijkt niet naar de sleutel.
Wie D kiest, verwacht een getal tussen de haken, zoals bij een lijst.
Heeft minder dan 80% het goed, dan ga ik terug naar de laatjes en stellen we samen de twee vragen bij prijzen["tosti"].
-->

---
clicks: 5
---

<script setup>
const voor = [['Sam', '6.5'], ['Noor', '8.0'], ['Daan', '5.5'], ['Yara', '7.0']]
const naDaan = [['Sam', '6.5'], ['Noor', '8.0'], ['Daan', '6.0'], ['Yara', '7.0']]
const naTess = [['Sam', '6.5'], ['Noor', '8.0'], ['Daan', '6.0'], ['Yara', '7.0'], ['Tess', '7.5']]
const stappenB = [
  { code: 'cijfers["Daan"] = 6.0', paren: voor, zeg: 'Daan heeft een herkansing gemaakt. Voorspel: wat gebeurt er met de laatjes?' },
  { zoek: 'Daan', zeg: 'Bestaat de sleutel Daan al? Ja.' },
  { paren: naDaan, nieuw: 'Daan', zeg: 'Dan vervangt de nieuwe waarde de oude. De 5.5 is weg.' },
  { code: 'cijfers["Tess"] = 7.5', zoek: 'Tess', zeg: 'Tess is nieuw in de klas. Bestaat de sleutel Tess al? Nee.' },
  { paren: naTess, nieuw: 'Tess', zeg: 'Dan maakt Python een nieuw paar: sleutel Tess, waarde 7.5.' },
  { code: 'print(cijfers["Tess"])', zoek: 'Tess', uit: '7.5', zeg: 'Een sleutel komt maar één keer voor. Toekennen is dus: veranderen of toevoegen.' },
]
</script>

# Toekennen: veranderen of toevoegen

<Ladekast :stappen="stappenB" />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:18 tot 0:22). Eén nieuw idee: met = geef je een sleutel een waarde. Bestaat de sleutel al, dan verandert de waarde. Bestaat hij niet, dan komt er een paar bij.
Bij elke toekenning stel ik hardop dezelfde vraag: "Bestaat de sleutel al?"
Klik 0: "Daan heeft een herkansing gemaakt. Wat gebeurt er met de laatjes?" De klas voorspelt. Klik 1 en 2: "Bestaat de sleutel Daan al? Ja. Dan komt de nieuwe waarde in de plaats van de oude." Een leerling verklaart waarom de 5.5 weg is.
Voor klik 3: "En als de sleutel er niet is?" Laat ze gokken: een fout, of een nieuw laatje. Klik 3 en 4: "Bestaat Tess al? Nee. Python maakt een nieuw paar: Tess, 7.5."
Klik 5: "Een sleutel komt maar één keer voor. Toekennen is dus veranderen of toevoegen."
Dezelfde regel als bij een vakje (D1.2): eerst rechts uitrekenen, dan bewaren. Alleen is het vakje nu een laatje met een sleutel.
Een paar weghalen komt hier niet aan bod; dat staat op het werkblad bij opdracht 7.
-->

---
clicks: 1
---

# Hoe ziet speler er na deze regels uit?

```python
speler = {"naam": "Noor", "levens": 3}
speler["levens"] = 2
speler["punten"] = 10
```

<Keuze :opties="['3 paren, levens is 2', '4 paren, twee keer levens', '3 paren, levens is 5', 'Een foutmelding']" :goed="0" />

<!--
CONTROLE 3 (0:22 tot 0:24). Wisbordjes, tegelijk omhoog. Doel 2.
Goed is A: levens bestond al en wordt 2, punten is nieuw. Samen naam, levens en punten.
Wie B kiest, denkt dat een toekenning altijd een paar toevoegt. Een sleutel komt maar één keer voor.
Wie C kiest, telt 3 en 2 op: er staat geen plus, de oude waarde verdwijnt.
Wie D kiest, denkt dat je een sleutel die niet bestaat niet mag toekennen. Dat mag juist wel.
Let op wat hier anders is dan bij de cijfers: deze dictionary beschrijft één ding, een speler. De sleutels zijn zijn eigenschappen. Ik benoem dat in één zin. Volgende les bouwen we daarop verder.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide en laat ik klik 1 tot en met 4 opnieuw zien.
-->

---
clicks: 4
---

<script setup>
const vijf = [['Sam', '6.5'], ['Noor', '8.0'], ['Daan', '6.0'], ['Yara', '7.0'], ['Tess', '7.5']]
const codeIn = `if "Finn" in cijfers:
    print(cijfers["Finn"])
else:
    print("Finn staat er niet in")`
const stappenC = [
  { code: 'print(cijfers["Finn"])', paren: vijf, zeg: 'Finn zit niet in deze klas. Voorspel: wat doet Python?' },
  { zoek: 'Finn', zeg: 'Ik zoek het laatje Finn. Sam, Noor, Daan, Yara, Tess. Het is er niet.' },
  { zoek: 'Finn', fout: 'KeyError: \'Finn\'', zeg: 'Python stopt met een KeyError. Key betekent sleutel: deze sleutel bestaat niet.' },
  { code: codeIn, regel: 1, zoek: 'Finn', wis: true, zeg: 'Daarom vraag ik het eerst. Zit de sleutel Finn in cijfers? Het antwoord is True of False. Hier: False.' },
  { regel: 4, uit: 'Finn staat er niet in', zeg: 'Dus het blok onder else. Geen fout, en het programma loopt gewoon door.' },
]
</script>

# En als de sleutel niet bestaat?

<Ladekast :stappen="stappenC" />

<!--
UITLEG stap 3 en VOORDOEN, hardop denken (0:24 tot 0:28). Eén nieuw idee: opzoeken met een sleutel die niet bestaat geeft een KeyError, en met in vraag je eerst of de sleutel er is.
Klik 0: iedereen schrijft een voorspelling op het wisbordje. De klas let op wat Python doet: een fout, 0, niets of een nieuw laatje. Veel leerlingen verwachten 0, niets, of een nieuw laatje (dat gebeurde net bij Tess). Dit is een voorspelling, geen controle. Na klik 2 verklaart een leerling in eigen woorden waarom Python stopt.
Klik 1: "Ik zoek het laatje Finn. Het is er niet." Klik 2: "Python stopt met een KeyError. Key betekent sleutel." Ik lees de fout zoals in D1.1: de laatste regel zegt wat er mis is, en noemt de sleutel.
De link met D1.13: een index die niet bestaat gaf een IndexError. Een sleutel die niet bestaat geeft een KeyError. Hetzelfde soort fout.
Het verschil met de vorige slide zeg ik hardop: "Toekennen aan een sleutel die er niet is, mag: dan komt hij erbij. Opzoeken met een sleutel die er niet is, mag niet."
Voor klik 3, wie vooruitloopt: "En cijfers["Finn"] = cijfers["Finn"] + 1? Wel of geen fout?" Een KeyError: Python zoekt eerst rechts op.
Klik 3: "Daarom vraag ik het eerst. Het antwoord is True of False. Hier False." Klik 4: "Dus het blok onder else. Geen fout."
Bij klik 3 en 4: het woord in. Het woord in kennen ze uit de for-regel (D1.14); hier stelt het een vraag met True of False als antwoord, net als == of <.
Let op: in kijkt naar de sleutels, niet naar de waarden. Dat komt terug in opdracht 2d.
-->

---
clicks: 1
---

# Wat zet dit programma op het scherm?

```python
punten = {"Sam": 12, "Noor": 9}
if "Daan" in punten:
    print(punten["Daan"])
else:
    print("onbekend")
```

<Keuze :opties="['onbekend', '0', 'KeyError', 'Daan']" :goed="0" />

<!--
CONTROLE 4 (0:28 tot 0:30). Wisbordjes, tegelijk omhoog. Doel 3.
Goed is A: de sleutel Daan zit er niet in, de voorwaarde is False, dus het blok onder else.
Wie C kiest, ziet niet dat regel 3 wordt overgeslagen: de vraag met in voorkomt de fout juist.
Wie B kiest, denkt dat een sleutel die er niet is de waarde 0 heeft. Wie D kiest, leest de voorwaarde als een opdracht om Daan te printen.
Vervolgvraag, mondeling: "Ik haal de if en de else weg en laat alleen regel 3 staan. Wat gebeurt er?" Een KeyError.
Heeft minder dan 80% het goed, dan spelen we het programma regel voor regel na op het bord, met de laatjes erbij.
-->

---
clicks: 1
---

# Samen: de voorraad van de kantine

Werkblad opdracht 1. Schrijf na elke stap op hoe de dictionary eruitziet.

```python
voorraad = {"appel": 12, "banaan": 7, "koek": 20}
```

<div v-click>

Opdracht 1c: schrijf de uitvoer op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:30 tot 0:36). Op papier.
1a: ik teken de laatjes op het bord en vul in, en de klas zegt wat ik moet opschrijven (ik doe, jullie helpen). Bij elke regel de vraag: "Bestaat de sleutel al?"
1b: in tweetallen (wij doen). Let op de regel met appel: eerst rechts uitrekenen (12 - 1), dan bewaren.
1c: alleen (jij doet). Dan klikken en op het wisbordje: de uitvoer.
Goed: 10 11. peer zit er niet in, dus het blok onder else maakt het paar. appel is 11 sinds opdracht 1b.
Wie "KeyError" schrijft, denkt dat voorraad["peer"] = 10 een opzoeking is. Wie "10 12" schrijft, vergeet de verandering uit 1b. Wie alleen "10" schrijft, leest de laatste regel als deel van het else-blok.
Heeft minder dan 80% het goed, dan doen we 1c samen op het bord. Pas daarna gaat de klas zelfstandig werken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, dan 3a en 3b
- Vwo: opdracht 3a en 3b, dan 5a en 5b
- Eerste twee minuten: geen hulp
- Vast? Lees een hint, vraag je buur

Klaar? Opdracht 7. Thuis havo: 3c tot en met 3e en 4. Thuis vwo: 3c tot en met 3e, 4, 5c en 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Ik begin pas als controle 4 en 5 goed gingen.
Opdracht 2 en 5a zijn op papier. Opdracht 3 en 5b zijn op de computer. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Dit gaat vaak mis: ronde haken in plaats van rechte, de aanhalingstekens om de sleutel vergeten (dan zoekt Python een variabele: NameError), en een hoofdletter die niet klopt.
Ik zeg wat er op de slide staat en wijs de timer aan. Wat niet af is, en wat huiswerk is, doe je thuis.
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2a of 3a. Ik vraag bij het rondlopen "Wat is je volgende stap?" of "Hoe controleer je dat?".
Huiswerk havo, ongeveer 20 minuten: 3c tot en met 3e, en 4. Huiswerk vwo, ongeveer 30 minuten: 3c tot en met 3e, 4, 5c en 6.
Wat van de route niet af is, komt bij het huiswerk.
-->

---

# Laat zien wat je meeneemt

<div class="cols-2">
<div>

1. Hoe ziet `punten` er nu uit?
2. Je zoekt `punten["Yara"]` op. Wat gaat er mis? Hoe voorkom je dat?
3. Je bewaart de prijs van elk product. Lijst of dictionary?
4. Wat snap je nog niet?

</div>
<div>

```python
punten = {"Sam": 3, "Noor": 5}
punten["Sam"] = 4
punten["Daan"] = 1
```

</div>
</div>

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) {"Sam": 4, "Noor": 5, "Daan": 1}: Sam is veranderd, Daan is erbij gekomen. 2) Een KeyError, want de sleutel Yara bestaat niet. Voorkomen: eerst vragen met if "Yara" in punten. 3) Een dictionary: je zoekt op de naam van het product, niet met een index.
Na de les noteer ik per antwoord het percentage. Wie twee keer Sam opschrijft, denkt dat een toekenning altijd een paar toevoegt. Heeft minder dan 80% vraag 1 goed, dan teken ik bij de start van D1.17 bij de ophaalvraag de laatjes op het bord.
-->

---
layout: end
---

# En als je van elke leerling meer wilt weten?

Volgende les: een lijst van dictionaries

<!--
AFSLUITING (0:49), terwijl je de briefjes ophaalt. Vooruitblik op D1.17. Bij een naam hoort nu één waarde. Maar een leerling heeft ook een klas, en een speler heeft levens en punten. Volgende les: dictionaries in een lijst.
-->
