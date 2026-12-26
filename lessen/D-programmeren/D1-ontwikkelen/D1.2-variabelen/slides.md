---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.2 Variabelen: waarden onthouden"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Variabelen

Hoe onthoudt een programma iets?

<!--
Les D1.2. Vorige les: je eerste programma (D1.1). Volgende les: invoer van de gebruiker en datatypes (D1.3).
Klaarleggen: wisbordjes en stiften, werkblad D1.2 (één per leerling), briefjes voor het exit-ticket.
Computers blijven dicht tot het zelfstandig werken (slide 16).
-->

---
clicks: 1
---

# Wat zet dit programma op het scherm?

```python
print("Hoi", "Sam")
# print("Doei")
```

<Keuze :opties="['Hoi Sam', 'HoiSam', 'Hoi Sam<br>Doei', '&quot;Hoi&quot; &quot;Sam&quot;']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.1. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: A. De komma geeft een spatie, de regel met het hekje wordt overgeslagen.
B: de spatie van de komma vergeten. C: het hekje vergeten. D: aanhalingstekens meegeprint.
Vervolgvraag mondeling: "Wat moet ik veranderen als het programma Noor moet groeten?" (de tekst in de code). Dat heb ik straks nodig: een waarde die vast in de code staat.
Tweede vraag mondeling, uit S.1: "Wat was een toestand in de puzzel met de wolf, de geit en de kool?" (de situatie op één moment, precies opgeschreven, bijvoorbeeld WK | BG). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---
clicks: 1
---

# Nieuw voor jou: wat komt er op het scherm?

```python
leeftijd = 15
print(leeftijd)
```

<Keuze :opties="['leeftijd', '15', 'leeftijd = 15', 'Een foutmelding']" :goed="1" />

<!--
ONTDEKKEN, voorspelronde 1 (0:03 tot 0:05). Werkblad opdracht 1a. Ik leg niets uit. Gokken mag, niets opschrijven mag niet.
Iedereen schrijft eerst zijn voorspelling op het werkblad, dan de letter op het wisbordje. Dan klikken.
Goed: B. Vraag alleen: "Er staan geen aanhalingstekens om leeftijd. Wat doet Python dan blijkbaar?" Ik geef nog geen naam aan het idee.
Wie A kiest, leest leeftijd als tekst. Dat is logisch na vorige les en komt terug in opdracht 3c.
-->

---
clicks: 1
---

# En nu? De naam score krijgt twee keer een waarde

```python
score = 10
score = 25
print(score)
```

<Keuze :opties="['10', '25', '35', '10 25']" :goed="1" />

<!--
ONTDEKKEN, voorspelronde 2 (0:05 tot 0:07). Werkblad opdracht 1b. Eerst opschrijven, dan het wisbordje, dan klikken.
Goed: B. Vraag: "Waar is de 10 gebleven?" Laat een leerling antwoorden, ik vul niet aan.
A: de leerling denkt dat de eerste waarde blijft. C: de leerling telt op. D: de leerling denkt dat een naam twee waarden kan bewaren.
-->

---
clicks: 1
---

# De lastigste: wat is b aan het eind?

```python
a = 5
b = a
a = 7
print(b)
```

<Keuze :opties="['5', '7', 'a', '12']" :goed="0" />

<!--
ONTDEKKEN, voorspelronde 3 (0:07 tot 0:10). Werkblad opdracht 1c. Dit is de kern van de les.
Eerst opschrijven, dan het wisbordje. Ik tel de bordjes en schrijf de stand op het bord (bijvoorbeeld 9 keer A, 17 keer B). Ik zeg niet wat goed is.
Ik zeg waar de klas op let: wat b is nadat a is veranderd.
Eén minuut in tweetallen: "Overtuig je buur." Daarna nog een keer stemmen. Dan pas klikken.
Goed: A. De meeste klassen kiezen eerst B: ze denken dat b aan a vastzit. Dat is precies de fout die ik wil zien voordat ik iets uitleg.
Vraag na de klik: "b is 5 gebleven, terwijl a 7 werd. Wat heeft b dus gekregen op regel 2?" Een leerling verklaart het verschil met de stemming.
Iedereen schrijft nu 1d op.
-->

---
layout: statement
build: words
---

# b kreeg de <Marker>waarde</Marker> van a, niet a zelf

<!--
(0:10 tot 0:11) De ontdekking in één zin, liefst net door een leerling gezegd.
Nu krijgt het een naam: a, b, score en leeftijd heten variabelen. Hoe het precies werkt, laat ik zo zien met vakjes.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Per regel bijhouden wat elke waarde is
- Uitleggen wat het teken = doet
- Een goede naam voor een variabele kiezen

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de voorspelrondes: anders verklap ik de ontdekking.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: zonder variabelen kan een programma niets onthouden. Geen score, geen naam, geen saldo. Elk programma dat we hierna maken, gebruikt ze.
-->

---
clicks: 4
---

<script setup>
const codeA = `score = 10
print(score)
score = 25
print(score)`
const stappenA = [
  { regel: 1, vars: { score: 10 }, zeg: 'Ik maak een vakje, plak de naam score erop en stop er 10 in.' },
  { regel: 2, uit: '10', zeg: 'Geen aanhalingstekens: score is een naam. Ik kijk in het vakje en laat zien wat erin zit.' },
  { regel: 3, vars: { score: 25 }, zeg: 'Het vakje score bestaat al. Ik stop er 25 in. De 10 is weg.' },
  { regel: 4, uit: '25', zeg: 'Dezelfde regel als regel 2, maar in het vakje zit nu iets anders.' },
]
</script>

# Een variabele is een vakje met een naam

<CodeSpoor :code="codeA" :stappen="stappenA" />

<!--
UITLEG stap 1 en VOORDOEN (0:12 tot 0:15). Eén nieuw idee: een variabele is een vakje in het geheugen met een naam erop. Er past één waarde in.
Ik speel de computer en loop de code regel voor regel na; ik noem de waarden hardop. Voor elke klik: "Wat verandert er: het geheugen of het scherm?"
Verbinding: de vakjes zijn de toestand uit S.1 (WK | BG): toen wat waar stond, nu wat in welk vakje zit.
Klik 1: "Er staat score = 10. Ik maak een vakje in mijn geheugen, plak de naam score erop en stop er 10 in. Op het scherm gebeurt niets."
Klik 2: "print(score). Geen aanhalingstekens, dus score is geen tekst maar een naam. Ik zoek het vakje met die naam, kijk wat erin zit en zet dat op het scherm. De 10 blijft ook gewoon in het vakje."
Klik 3: "Weer score =. Het vakje bestaat al, ik maak geen tweede. Ik stop er 25 in. De 10 is weg, voorgoed."
Klik 4: "Dezelfde regel als regel 2, andere uitvoer. Het hangt af van wat er op dat moment in het vakje zit."
Woorden: variabele, waarde, toekennen. Een getal schrijf je zonder aanhalingstekens.
CONTROLE 1, wisbordje: "Is "score" met aanhalingstekens een variabele, ja of nee?" (nee: met aanhalingstekens is het tekst, geen naam van een vakje).
-->

---
clicks: 4
---

<script setup>
const codeB = `a = 5
b = a
a = 7
print(a, b)`
const stappenB = [
  { regel: 1, vars: { a: 5 }, zeg: 'Vakje a, daar gaat 5 in.' },
  { regel: 2, vars: { b: 5 }, zeg: 'Eerst rechts: wat zit er in a? 5. Dan links: die 5 gaat in een nieuw vakje b.' },
  { regel: 3, vars: { a: 7 }, zeg: 'In vakje a gaat 7. Vakje b blijft 5.' },
  { regel: 4, uit: '7 5', zeg: 'Ik kijk in a en in b en laat beide waarden zien.' },
]
</script>

# Eerst rechts kijken, dan links bewaren

<CodeSpoor :code="codeB" :stappen="stappenB" />

<!--
UITLEG stap 2 en VOORDOEN (0:15 tot 0:18). Eén nieuw idee: de computer leest een toekenning van rechts naar links. Eerst de waarde rechts bepalen, dan links bewaren.
Dit is het programma uit voorspelronde 3. Ik loop de code regel voor regel na en noem de waarden hardop. Voor klik 2: "Wat komt er in het vakje b: de letter a of een getal?"
Klik 1: "a = 5. Vakje a, daar gaat 5 in."
Klik 2: "b = a. Ik begin altijd rechts van de =. Daar staat a. Ik kijk in vakje a: daar zit 5. Dan pas ga ik naar links: ik maak vakje b en stop die 5 erin. Er loopt geen draadje tussen de vakjes. b heeft zijn eigen 5."
Klik 3: "a = 7. Rechts staat 7. Links staat a. In vakje a gaat 7, de 5 is daar weg. Vakje b? Daar staat niets over in deze regel. Dat blijft dus zoals het was."
Klik 4: "Ik kijk in a: 7. Ik kijk in b: 5."
CONTROLE 2, wisbordje: "In a = 5: wat is de waarde, a of 5?" (5: a is de naam van het vakje, 5 is de waarde erin).
-->

---
clicks: 1
---

# Wat zet dit programma op het scherm?

```python
eerste = "Sam"
tweede = eerste
eerste = "Noor"
print(eerste, tweede)
```

<Keuze :opties="['Noor Sam', 'Noor Noor', 'Sam Sam', 'Sam Noor']" :goed="0" />

<!--
CONTROLE 3 (0:18 tot 0:20). Wisbordjes, tegelijk omhoog. Hetzelfde idee als net, nu met tekst als waarde.
Goed: A.
B: de leerling denkt nog dat tweede meeverandert met eerste. Terug naar slide 9, klik 2 en 3.
C: de leerling denkt dat de eerste waarde blijft. Terug naar slide 8, klik 3.
D: de volgorde in print omgedraaid, of gegokt.
Heeft minder dan 80% het goed, dan teken ik twee vakjes op het bord en een leerling vult ze regel voor regel in.
Pas na de klik, voor wie het goed had: "Zet één regel vlak voor de print, zodat er Noor Noor komt. En welke regel geeft Sam Sam?" (tweede = eerste, en eerste = tweede) Intussen help ik wie fout zat.
-->

---
clicks: 3
---

<script setup>
const codeC = `punten = 10
punten = punten + 1
print(punten)`
const stappenC = [
  { regel: 1, vars: { punten: 10 }, zeg: 'Vakje punten, daar gaat 10 in.' },
  { regel: 2, vars: { punten: 11 }, zeg: 'Eerst rechts: in punten zit 10, en 10 + 1 is 11. Dan links: 11 gaat in het vakje punten.' },
  { regel: 3, uit: '11', zeg: 'In het vakje zit nu 11.' },
]
</script>

# Het teken = betekent wordt

<CodeSpoor :code="codeC" :stappen="stappenC" />

<!--
UITLEG stap 3 en VOORDOEN (0:20 tot 0:23). Eén nieuw idee: = is geen "is gelijk aan" zoals bij wiskunde, maar een opdracht: "wordt".
Voor klik 2: "Bij wiskunde is dit onzin: een getal is nooit gelijk aan zichzelf plus 1. Is dit dan een fout?" Ik laat de klas stemmen met een hand omhoog.
Klik 2: "Ik lees het teken = als wordt: punten wordt punten plus 1. Dezelfde volgorde als altijd. Eerst rechts: ik kijk in het vakje punten, daar zit 10. 10 plus 1 is 11. Dan pas links: 11 gaat in het vakje punten. De 10 is weg."
Klik 3: "print laat 11 zien."
Vanaf nu zeggen we in de klas hardop "wordt" als we een = zien.
CONTROLE 4, wisbordje: "Is print(punten) een toekenning, ja of nee?" (nee: print kijkt alleen in het vakje; alleen een regel met = kent een waarde toe).
Wat er niet bij komt: ander rekenwerk dan plus 1 (D1.4).
-->

---
clicks: 1
---

# Wat zet dit programma op het scherm?

```python
beurt = 1
beurt = beurt + 1
beurt = beurt + 1
print(beurt)
```

<Keuze :opties="['1', '2', '3', 'Een foutmelding']" :goed="2" />

<!--
CONTROLE 5 (0:23 tot 0:25). Wisbordjes. Goed: C.
D: de leerling leest = nog als "is gelijk aan" en vindt de regel onmogelijk. Laat hem regel 2 hardop lezen met "wordt".
B: de leerling denkt dat regel 3 niets nieuws doet, of dat rechts de oude 1 nog staat. Vakje tekenen: na regel 2 zit er 2 in.
A: de leerling denkt dat de eerste waarde blijft.
-->

---
class: cols-2-slide
---

# Een goede naam zegt wat er in het vakje zit

<div class="cols-2">
<div>

```python
x = 15
y = "Yara"
z = 3
```

</div>
<div>

```python
leeftijd = 15
naam = "Yara"
aantal_levens = 3
```

</div>
</div>

Een naam bestaat uit letters, cijfers en het lage streepje `_`. Geen spaties, en niet beginnen met een cijfer.

<!--
UITLEG stap 4 (0:25 tot 0:27). Eén nieuw idee: je kiest de naam zelf, binnen een paar regels.
"Beide programma's doen voor de computer hetzelfde. Welke lees jij liever over een maand terug?"
De regels van Python: alleen letters, cijfers en het lage streepje. Geen spaties. Het eerste teken is geen cijfer. Hoofdletters tellen: Score en score zijn twee verschillende vakjes.
Onze afspraak: kleine letters, woorden aan elkaar met een laag streepje, en de naam zegt wat erin zit.
Wat er niet bij komt: woorden die Python zelf al gebruikt (komen vanzelf langs).
-->

---
clicks: 1
---

# Welke naam mag niet in Python?

<Keuze :opties="['speler1', 'aantal_punten', '1e_speler', 'Score']" :goed="2" />

<!--
CONTROLE 6 (0:27 tot 0:29). Wisbordjes. Goed: C, een naam mag niet met een cijfer beginnen.
D: mag wel, maar volgens onze afspraak schrijven we score. Vraag: "Is Score hetzelfde vakje als score?" (nee)
A of B: de leerling denkt dat cijfers of het lage streepje nergens mogen.
Vervolg mondeling: "Verzin een goede naam voor het aantal doelpunten." (doelpunten, aantal_doelpunten)
-->

---
class: code-compact
clicks: 1
---

# Samen: houd de vakjes bij op het werkblad

```python
munten = 4
levens = 3
munten = munten + 1
bonus = munten
munten = 0
print(munten, levens, bonus)
```

<div v-click>

Uitvoer: `0 3 5`

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 7 (0:29 tot 0:34). Werkblad opdracht 2: per regel de waarde van elke variabele in de tabel.
Ik doe: regel 1 en 2 vul ik op het bord in, hardop. "munten wordt 4. levens bestaat nog niet, daar zet ik een streepje."
Wij doen: regel 3 en 4 in tweetallen. Ik vraag een tweetal naar regel 4: "Wat staat er rechts? Wat zit daar op dit moment in?"
Jij doet: regel 5 en 6 alleen. Dan op het wisbordje: wat komt er op het scherm? Tegelijk omhoog, dan klikken.
Goed: 0 3 5. Wie 0 3 0 schrijft, laat bonus meeveranderen met munten. Wie 5 3 5 schrijft, heeft regel 5 overgeslagen. Wie 0 3 4 schrijft, heeft bij regel 4 de oude waarde van munten gepakt.
Heeft minder dan 80% het goed, dan doe ik opdracht 3a klassikaal op het bord voordat we zelfstandig gaan werken.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 3 en 4a
- Vwo: 3b tot 3d, 4c, 4d en 5a tot 5d
- De eerste twee minuten werk je alleen
- Vast? Lees een hint, dan je buur

Lastig? Begin met 3a. Klaar? Vwo eerst 5e, dan 6.
Thuis havo: 4b en 6. Thuis vwo: 4a, 4b en 6.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:43). Begin pas als controle 7 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; wat niet af is, doe je thuis) en klaar (opdracht 6).
Opdracht 3 en 4 zijn op papier. Wie wil controleren, typt het programma daarna over en voert het uit (startroutine uit D1.1).
Ik loop eerst langs de leerlingen die bij controle 3 of 7 fout zaten. Ik laat ze vakjes tekenen en hardop "wordt" zeggen. Wie onder de balk zat, werkt eerst met mij aan opdracht 3a. Over de aanpak vraag ik: "Hoe controleer je dat?" of "Wat is je volgende stap?"
Opdracht 6 (eigen programma op de computer) is huiswerk voor wie er in de les niet aan toekomt.
-->

---

# Kun je a en b omwisselen?

<Wissel />

<!--
NABESPREKEN, wisselpuzzel (0:43 tot 0:46). Bedien deze slide in het venster dat de klas ziet. Vwo heeft de puzzel in opdracht 5 gehad, havo ziet hem nu voor het eerst.
"a moet 8 worden en b moet 3 worden. Ik mag alleen regels gebruiken van de vorm naam = naam. Wat is de eerste regel?"
De klas zegt bijna altijd a = b. Voordat ik klik: "Wat zit er daarna in a? En waar is de 3 dan?" Klikken: de 3 staat in geen enkel vakje meer.
"Stap terug. Hoe redden we de 3 voordat we hem overschrijven?" Een vwo-leerling mag het zeggen: eerst in een derde vakje bewaren (hulp = a, a = b, b = hulp).
Voor het afspelen voorspelt de klas wat er na a = b in a en b zit. Ik zeg waarop de klas let: waar de 3 blijft. Een leerling verklaart waarom de 3 verdwijnt.
Slotzin: "In een vakje past één waarde. Wie iets nieuws in een vakje stopt, is het oude kwijt."
-->

---
class: cols-2-slide
---

# Laat zien wat je meeneemt

<div class="cols-2">
<div>

```python
x = 2
y = x
x = 9
print(x, y)
```

</div>
<div>

1. Wat komt er op het scherm?
2. Wat doet<br>`teller = teller + 1`? Leg uit in één zin.
3. Verzin een goede naam voor het aantal doelpunten.

</div>
</div>

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
1: 9 2 (doel 1). 2: eerst rechts uitrekenen (de waarde van teller plus 1), dan dat in teller bewaren; teller wordt dus 1 hoger (doel 2). 3: bijvoorbeeld doelpunten of aantal_doelpunten (doel 3).
Na de les noteer ik per antwoord het percentage. Wie 9 9 schrijft, denkt dat y aan x vastzit. Heeft minder dan 80% vraag 1 goed, dan teken ik bij de ophaalvraag van D1.3 de twee vakjes op het bord.
-->

---
layout: end
---

# Wie stopt de waarde in het vakje?

Volgende les: invoer van de gebruiker en datatypes

<!--
VOORUITBLIK (0:49 tot 0:50). Vandaag stond elke waarde in de code. Volgende les mag de gebruiker iets intypen, en zien we dat tekst en getallen verschillende soorten waarden zijn.
-->
