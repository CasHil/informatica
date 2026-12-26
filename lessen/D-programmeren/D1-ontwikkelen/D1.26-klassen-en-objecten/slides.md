---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.26 Klassen en objecten"
info: Informatica vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Klassen en objecten

Wat hebben alle spelers in een spel gemeen?

<!--
VOORAF. Les D1.26, alleen vwo. Vorige les: het practicum (D1.25). Volgende les: objecten laten samenwerken (D1.27).
Klaarleggen: wisbordjes en stiften, werkblad D1.26 (één per leerling), briefjes voor het exit-ticket, gele plakbriefjes met "self". Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Wat zet dit programma op het scherm?

```python
def raak(speler):
    speler["levens"] = speler["levens"] - 1

noor = {"naam": "Noor", "levens": 3}
raak(noor)
print(noor["levens"])
```

<Keuze :opties="['3', '2', '1', 'Een foutmelding']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.17: een dictionary per ding, en een functie die er iets mee doet.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is B: de parameter speler is een tweede naamkaartje aan de dictionary van noor. De functie verandert via dat kaartje de inhoud.
Wie A kiest, denkt dat de functie een kopie krijgt. Wie C kiest, telt twee keer af. Wie D kiest, denkt dat een functie de dictionary van het hoofdprogramma niet kan gebruiken.
Vervolgvraag: "Bij welk ding hoort de functie raak?" Bij een speler. "Waar zie je dat aan?" Aan de parameter.
Tweede vraag mondeling, uit C5.1 (een eerdere unit): "Een tabel met leerlingen is een lijst van dictionaries. Wat is dan een rij, en wat is een kolom?" Een rij is één dictionary, dus één ding. Een kolom is één sleutel, dus één eigenschap. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Minder dan 80% goed: de kaart van Noor op het bord met twee naamkaartjes, noor en speler.
-->

---

# Drie spelers. Wat komt er op het scherm?

```python
noor = {"naam": "Noor", "levens": 3}
daan = {"naam": "Daan", "levens": 3}
yara = {"naam": "Yara", "leven": 3}

spelers = [noor, daan, yara]
for speler in spelers:
    raak(speler)
    print(speler["naam"], speler["levens"])
```

Doe met je buur opdracht 1a tot en met 1d.

<!--
ONTDEKKEN (0:03 tot 0:07). Werkblad, opdracht 1, in tweetallen, vier minuten.
a: voorspel de uitvoer. b: op welke regel stopt Python, op welke regel zit de fout? c en d: schrijf een functie maak_speler(naam) waarmee deze fout niet meer kan, en gebruik hem.
Ik zeg niets over klassen. Ik loop rond en kijk wie de tikfout bij Yara ziet.
Vragen die helpen: "Hoe weet je zeker dat de vierde speler ook goed wordt gemaakt?" "Wie controleert dat?"
-->

---
clicks: 1
---

# De melding wijst naar de verkeerde regel

<div class="cols-2">
<div>

```text
Noor 2
Daan 2
KeyError: 'levens'
```

</div>
<div v-click>

Python stopt op regel 2, in `raak`.

De fout is gemaakt op regel 9, bij Yara.

</div>
</div>

<!--
ONTDEKKEN (0:07 tot 0:10). "Wie had drie regels uitvoer?" Handen. Dan de vragen: "Op welke regel stopt Python?" Regel 2. "Op welke regel is de fout gemaakt?" Regel 9. Dan klikken.
"Wat is daar lastig aan?" De melding wijst naar een regel waar niets mis mee is.
Twee tweetallen lezen hun maak_speler voor. Ik schrijf er één op het bord.
Vraag 1e van het werkblad: "Kijk naar raak en leeft. Wat hebben ze gemeen?" Allebei een speler als eerste parameter: het zijn functies van een speler.
-->

---
layout: statement
---

# Eén <Marker>mal</Marker> voor alle spelers, met hun functies erbij

Een mal is een vorm waarmee je steeds hetzelfde maakt, zoals een koekjesvorm.

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking van de klas in één zin: een maker die elke speler gelijk maakt, en de functies die bij een speler horen.
Python heeft daar een vorm voor. Nu krijgt het een naam: de mal heet een klasse, een ding dat je ermee maakt heet een object.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Met één regel een object maken
- Een methode schrijven en self aanwijzen
- Voorspellen wat twee objecten printen

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na het ontdekken: de klas heeft de maker en de gedeelde parameter dan zelf gevonden.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug.
Waarom dit ertoe doet: in het practicum had bijna iedereen dingen met eigenschappen en losse functies. In een groter programma raakt dat uit elkaar. Een klasse zet gegevens en functies op één plek. En append, lower en write blijken methoden te zijn.
-->

---
clicks: 4
---

<script setup>
const oud = `def maak_speler(naam):
    speler = {"naam": naam, "levens": 3}
    return speler

def raak(speler):
    speler["levens"] = speler["levens"] - 1


noor = maak_speler("Noor")
raak(noor)
print(noor["levens"])`
const nieuw = `class Speler:
    def __init__(self, naam):
        self.naam = naam
        self.levens = 3

    def raak(self):
        self.levens = self.levens - 1

noor = Speler("Noor")
noor.raak()
print(noor.levens)`
const paren = [
  { l: [1], r: [1, 2], zeg: 'In een klasse heet jullie maker __init__. Er komt een extra parameter voor: self, de kaart die gevuld wordt.' },
  { l: [2, 3], r: [3, 4], zeg: 'Links krijgt de kaart sleutels. Rechts krijgt hij attributen, eigenschappen van het object: self, een punt, de naam.' },
  { l: [5, 6], r: [6, 7], zeg: 'De functie raak staat nu in de klasse. De parameter speler heet daar self.' },
  { l: [9, 10, 11], r: [9, 10, 11], zeg: 'Maken: de naam van de klasse met haakjes. Aanroepen: eerst de speler, dan een punt.' },
]
</script>

# Een klasse is hetzelfde programma in een andere vorm

<Vertaal :links="oud" :rechts="nieuw" kop-links="Dictionary en losse functies" kop-rechts="Klasse" :paren="paren" />

<!--
UITLEG stap 1 (0:12 tot 0:15). Eén nieuw idee: een klasse is de maker en de functies onder één naam. Links het programma van de klas, rechts hetzelfde als klasse.
Eerst zeg ik: "Links jullie programma, rechts hetzelfde programma als klasse." Voor elke klik vraag ik: "Welke regels rechts horen hierbij?" De klas voorspelt, dan klik ik en lees ik de zin onder de code voor. Bij klik 4 zeg ik erbij: "Eerst de speler en een punt, zoals bij append." Waar de klas op let: welke regels links en rechts hetzelfde doen. Na de laatste klik verklaart een leerling in eigen woorden wat er is veranderd en wat niet.
Woorden: de mal heet een klasse. Een ding dat je ermee maakt, heet een object. Een eigenschap van een object heet een attribuut.
Hoe Python dit uitvoert, komt op de volgende slide. Hier alleen: het is hetzelfde, anders opgeschreven.
Loopt de les uit: klik 3 en 4 doorklikken met "dit komt zo".
-->

---
clicks: 8
---

<script setup>
const codeA = `class Speler:
    def __init__(self, naam):
        self.naam = naam
        self.levens = 3

noor = Speler("Noor")
daan = Speler("Daan")
print(daan.naam, daan.levens)`
const stappenA = [
  { regel: 1, zeg: 'class: Python onthoudt de mal Speler. Er is nog geen enkele speler.' },
  { regel: 6, maak: { id: 'a', klasse: 'Speler' }, zeg: 'Speler met haakjes: Python maakt eerst een nieuwe, lege kaart van de klasse Speler.' },
  { regel: 2, wacht: [6], hang: { self: 'a' }, vars: { naam: '"Noor"' }, zeg: 'Python roept zelf __init__ aan. self hangt aan de nieuwe kaart. naam krijgt de waarde tussen de haakjes.' },
  { regel: 3, wacht: [6], zet: { a: { naam: '"Noor"' } }, zeg: 'self.naam: op de kaart van self komt een attribuut naam, met de waarde van de parameter.' },
  { regel: 4, wacht: [6], zet: { a: { levens: 3 } }, zeg: 'Elke speler begint met 3 levens. Dat staat in de mal: vergeten kan niet meer.' },
  { regel: 6, hang: { self: null, noor: 'a' }, vars: { naam: null }, zeg: '__init__ is klaar. self en naam verdwijnen. De kaart blijft en krijgt het naamkaartje noor.' },
  { regel: 7, maak: { id: 'b', klasse: 'Speler' }, zet: { b: { naam: '"Daan"', levens: 3 } }, hang: { daan: 'b' }, zeg: 'Dezelfde mal, een tweede kaart: eigen naam, eigen levens.' },
  { regel: 8, uit: 'Daan 3', zeg: 'Een attribuut lezen: eerst het object, dan een punt, dan de naam van het attribuut.' },
]
</script>

# Een lege kaart, en `__init__` vult hem

<ObjectSpoor :code="codeA" :stappen="stappenA" />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:15 tot 0:19). Eén nieuw idee: bij het maken van een object maakt Python een lege kaart en vult __init__ hem via self.
Ik speel de computer, één klik per denkstap, en lees elke zin onder de code hardop voor. Vaste vraag: "Aan welke kaart hangt self?"
Klik 3: ik geef één waarde mee en er zijn twee parameters. self vult Python zelf in.
Voor klik 7: "Wat komt er nu bij?" Eerst voorspellen, dan klikken. Waar de klas op let: aan welke kaart hangt self? Na klik 8 verklaart een leerling waarom daan een eigen kaart krijgt.
Na klik 6: __init__ geeft niets terug. Python maakt de kaart en geeft hem zelf af.
Woorden: de kaart is een object, een regel op de kaart een attribuut.
CONTROLE 1 (wisbordje): "Is Speler een klasse of een object? En noor?" Goed: Speler is een klasse (de mal), noor is een object (een kaart). Wie ze omdraait, haalt mal en kaart door elkaar.
-->

---
clicks: 1
---

<script setup>
const code = t => `<code style="font-size: 22px; white-space: nowrap">${t}</code>`
const opties = [
  code('sam = Speler("Sam")'),
  code('sam = Speler(self, "Sam")'),
  code('sam = __init__("Sam")'),
  code('sam = {"naam": "Sam"}'),
]
</script>

# Welke regel maakt een speler met de naam Sam?

<Keuze :opties="opties" :goed="0" />

<!--
CONTROLE 2 (0:19 tot 0:21). Wisbordjes, tegelijk omhoog. Doel 1.
Goed is A: de naam van de klasse met haakjes, en alleen de waarden die na self komen.
Wie B kiest, telt de parameters van __init__: self vult Python zelf in. Wie C kiest, roept de maker zelf aan: je roept de klasse aan, Python roept __init__ aan. Wie D kiest, ziet een object nog als een dictionary.
Minder dan 80% goed: terug naar de vorige slide, klik 2 tot en met 6. Daarna schrijft iedereen de regel voor een speler Yara.
-->

---
clicks: 7
---

<script setup>
const codeB = `class Speler:
    def __init__(self, naam):
        self.naam = naam
        self.levens = 3

    def raak(self):
        self.levens = self.levens - 1

noor = Speler("Noor")
daan = Speler("Daan")
noor.raak()
print(noor.levens, daan.levens)`
const stappenB = [
  { regel: 1, zeg: 'De mal van net, met één functie erbij: raak. Een functie in een klasse heet een methode.' },
  { regel: 9, maak: { id: 'a', klasse: 'Speler' }, zet: { a: { naam: '"Noor"', levens: 3 } }, hang: { noor: 'a' }, zeg: 'Dit ken je: een nieuwe kaart, __init__ vult hem, naamkaartje noor.' },
  { regel: 10, maak: { id: 'b', klasse: 'Speler' }, zet: { b: { naam: '"Daan"', levens: 3 } }, hang: { daan: 'b' }, zeg: 'En een tweede kaart: daan.' },
  { regel: 6, wacht: [11], hang: { self: 'a' }, zeg: 'noor.raak(). Wie staat er voor de punt? noor. Aan die kaart hangt Python het kaartje self.' },
  { regel: 7, wacht: [11], zet: { a: { levens: 2 } }, zeg: 'self.levens: de levens op de kaart van self. 3 min 1 is 2. De kaart van daan blijft zoals hij was.' },
  { regel: 11, hang: { self: null }, zeg: 'De methode is klaar. Het kaartje self verdwijnt. De kaart houdt zijn nieuwe waarde.' },
  { regel: 12, uit: '2 3', zeg: 'Eén mal, twee kaarten, elk met eigen waarden.' },
]
</script>

# Het object voor de punt wordt self

<ObjectSpoor :code="codeB" :stappen="stappenB" klein />

<!--
UITLEG stap 3 en VOORDOEN, hardop denken (0:21 tot 0:25). Eén nieuw idee: bij een aanroep van een methode wordt het object voor de punt self.
Voor klik 1: "Schrijf op wat de laatste regel print." Bij klik 7 kijken we na.
Ik lees elke zin onder de code hardop voor. Vaste vraag bij elke aanroep: "Wie staat er voor de punt?" De klas zegt het voordat ik klik. Waar de klas op let: aan welke kaart hangt self, en welke kaart verandert?
Klik 4: de haakjes zijn leeg, en toch heeft raak een parameter. Die krijgt het object voor de punt.
Na klik 7 verklaart een leerling waarom de kaart van daan niet is veranderd.
Daarna: "Ik typ nu daan.raak(). Aan welke kaart hangt self dan?" Aan die van daan. "En raak(noor)?" Een NameError: de naam raak bestaat alleen in de klasse.
-->

---
clicks: 1
---

# Python voert daan.raak() uit. Wat is self?

<Keuze :opties="['De klasse Speler', 'Het object van noor', 'Het object van daan', 'Niets: de haakjes zijn leeg']" :goed="2" />

<!--
CONTROLE 3 (0:25 tot 0:27). Wisbordjes, tegelijk omhoog. Doel 2.
Goed is C: het object voor de punt.
Wie A kiest, haalt mal en kaart door elkaar. Wie B kiest, heeft onthouden wat er net gebeurde en leest de aanroep niet. Wie D kiest, denkt dat lege haakjes betekenen dat er niets wordt meegegeven.
Minder dan 80% goed: terug naar de vorige slide, klik 4 en 5. Een leerling loopt met een geel plakbriefje "self" naar de goede kaart op het bord.
-->

---
clicks: 1
---

# Twee spelers heten Sam. Wat komt er op het scherm?

```python
a = Speler("Sam")
b = Speler("Sam")
a.raak()
print(b.levens)
```

<Keuze :opties="['2', 'Een foutmelding', 'None', '3']" :goed="3" />

<!--
UITLEG stap 4 en CONTROLE 4 (0:27 tot 0:30). Wisbordjes, tegelijk omhoog. Doel 3. Eén nieuw idee: elk object heeft zijn eigen attributen.
Goed is D: twee keer Speler met haakjes is twee kaarten. Dat op allebei Sam staat, maakt ze niet hetzelfde object.
Wie A kiest, denkt dat dezelfde waarde hetzelfde object betekent. Wie B kiest, denkt dat een naam maar één keer mag. Wie C kiest, haalt een attribuut lezen en een methode zonder return door elkaar.
Na de klik zeg ik de regel: elke keer dat je de klasse aanroept, komt er een nieuwe kaart met eigen attributen.
Minder dan 80% goed: twee kaarten op het bord, elk met een eigen naamkaartje, en regel voor regel nalopen.
-->

---
clicks: 1
---

# Samen: geef de speler twee methoden erbij

Werkblad, opdracht 2.

- 2a: `leeft`, samen op het bord
- 2b: `genees`, met je buur
- 2c: voorspel de uitvoer, alleen

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Schrijf de eerste regel van de uitvoer van 2c op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:30 tot 0:36). Ik doe, wij doen, jij doet.
2a schrijf ik op het bord, hardop: "Een methode staat ingesprongen onder class. De eerste parameter is altijd self. Wat moet eruit komen? True of False. return self.levens > 0."
2b in tweetallen: genees(self, aantal). Eén tweetal leest voor. self vooraan, de eigen parameter erachter. Bij noor.genees(5) geef je alleen de 5 mee.
Na 2b: "En als ik levens = levens + aantal schrijf, zonder self.?" Een foutmelding: levens is dan een gewoon vakje van de methode, en dat is nog leeg.
2c alleen. Dan klikken: de eerste regel van de uitvoer op het wisbordje. Goed: 6 2.
Wie 6 3 schrijft, vergeet dat daan.raak() een andere kaart raakt. Wie 5 2 schrijft, leest genees als een toekenning. Wie 4 2 schrijft, is de 5 kwijt.
Minder dan 80% goed: 2c samen op het bord met twee kaarten, zelfstandig werken inkorten.
-->

---

# Nu jij: werk verder op het werkblad

- Basisroute: opdracht 3, dan 4a
- Verdiepingsroute: opdracht 6a tot en met 6g
- Twee minuten alleen, dan je buur, dan ik
- Klaar? Opdracht 7

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Thuis basis: 4b tot en met 5. Thuis verdieping: 4, 5, 6h en 6i.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 3 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Opdracht 3 is op papier, opdracht 4 en 6 op de computer. Wie bij controle 3 of 5 twijfelde, werkt eerst met mij aan opdracht 3. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Veel gezien: self vergeten als eerste parameter, saldo zonder self. ervoor, __init__ met één streepje, een methode die niet is ingesprongen onder class. Mijn vraag: "Van welke rekening is dit saldo?"
Huiswerk: basisroute 4b tot en met 4d en opdracht 5 (ongeveer 30 minuten), verdiepingsroute opdracht 4, opdracht 5, 6h en 6i (ongeveer 35 minuten). Opdracht 5 heeft iedereen nodig voor D1.27.
-->

---

# Schrijf je antwoorden op een briefje

<div class="cols-2">
<div>

```python
class Hond:
    def __init__(self, naam):
        self.naam = naam
        self.trucs = 0

    def leer(self):
        ...
```

</div>
<div>

1. Maak een hond die Bo heet
2. `leer` telt 1 truc erbij. Schrijf die regel. Wat is self bij `bo.leer()`?
3. Er is ook een hond `mik`. Na twee keer `bo.leer()`: wat is `mik.trucs`?
4. Wat snap je nog niet?

</div>
</div>

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1: bo = Hond("Bo"). 2: self.trucs = self.trucs + 1, en self is het object van bo. 3: 0.
Ik sorteer de briefjes na de les op vraag 2. Wie self nog niet als één object ziet, krijgt bij de ophaalvraag van D1.27 als eerste de beurt.
Na de les noteer ik per antwoord het percentage: vraag 1 goed of fout, vraag 2 goed, zonder self. of "alle honden", vraag 3 de 0, de 2 of anders. Is minder dan 80% goed bij vraag 2, dan stel ik aan het begin van D1.27 de vervolgvraag over self eerst aan de leerlingen die hier vastliepen.
-->

---
layout: end
---

# Kan een object andere objecten vasthouden?

Volgende les: objecten laten samenwerken

<!--
AFSLUITING (0:50). Vooruitblik op D1.27. Eén speler kan nu voor zichzelf zorgen. Maar een spel heeft teams. Een team heeft spelers. Kan een object andere objecten vasthouden?
-->
