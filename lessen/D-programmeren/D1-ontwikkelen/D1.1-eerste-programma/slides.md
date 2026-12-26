---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.1 Je eerste programma in Python"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Je eerste programma in Python

Kun jij voorspellen wat de computer doet?

<!--
Les D1.1. Vorige les: van probleem naar stappenplan (S.2). Volgende les: variabelen (D1.2).
Klaarleggen: wisbordjes en stiften, werkblad D1.1 (één per leerling), briefjes voor het exit-ticket.
Iedereen logt bij binnenkomst in. Daarna gaat het scherm dicht of uit, tot slide 16. Controleer vooraf of de editor start op de leerlingcomputers en of het Python 3.10 of nieuwer is.
-->

---
clicks: 1
---

# Een robot krijgt een stappenplan met een fout. Wat nu?

<Keuze :opties="['Hij snapt wat je bedoelt', 'Hij doet precies wat er staat', 'Hij slaat de foute stap over', 'Hij vraagt het aan jou']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit S.2, de robot op het rooster.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie A kiest, denkt dat een robot meedenkt zoals een mens. Vraag: "Wat deed de robot vorige les met het foute stappenplan van Sam? Zei hij er iets van?"
Brug: "Vandaag is de robot een echte computer. Jullie schrijven het stappenplan."
Tweede vraag mondeling, uit S.1: "Hoe loste de computer de puzzel met de wolf, de geit en de kool op?" (hij probeerde volgens vaste stappen alles, zonder de puzzel te begrijpen). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---

# Zo bouwen we aan programmeren

- Eerst: opdrachten in volgorde (vandaag)
- Dan: onthouden, invoer en rekenen
- Dan: kiezen en herhalen
- Daarna: functies, lijsten en een eigen programma

Elke les bouwt voort op de vorige.

<!--
OVERZICHT (0:02 tot 0:03). De voorstructurering: wat deze reeks lessen oplevert en hoe ze samenhangen.
Ik lees de vier regels voor en zeg: "Vandaag is stap één. Elke les bouwt op de vorige, dus wat je nu leert, gebruik je elke les daarna."
Ik laat het kort: niemand hoeft dit te onthouden.
-->

---

# Vijf opdrachten liggen door elkaar

Werkblad opdracht 1, in tweetallen. `print` zet tekst op het scherm. Zet ze in een volgorde die klopt. Schrijf de letters op je wisbordje.

<Timer :minuten="3" />

<!--
ONTDEKKEN (0:03 tot 0:06). Computers dicht. Ik leg niets uit over print of aanhalingstekens.
De leerlingen zien voor het eerst Python. Ze mogen gokken wat print doet.
Na de volgorde (1a) schrijft iedereen bij 1b op wat er precies op het scherm komt, letter voor letter.
Loop rond en kijk bij 1b: wie schrijft de aanhalingstekens of het woord print mee op? Die leerlingen vraag ik zo.
Wisbordjes omhoog met de volgorde. Goed is B D E A C.
-->

---

# Wat komt er op het scherm?

<Stroken />

<!--
ONTDEKKEN (0:06 tot 0:10). Bedien deze slide in het venster dat de klas ziet.
Ronde 1: ik klik de volgorde aan die de meeste bordjes laten zien (B D E A C). Voordat ik op "Voer uit" klik, voorspelt de klas: "Wat staat er straks op de eerste regel van het scherm? Schrijf het precies op." Ik zeg waarop de klas moet letten: wat er wel in de code staat en niet op het scherm komt. Dan uitvoeren.
Vraag: "Wat staat er wel in de code en niet op het scherm?" (print, haakjes, aanhalingstekens) Een leerling verklaart het verschil.
Ronde 2 (Opnieuw): ik klik een foute volgorde aan, bijvoorbeeld C A E D B. "Geeft de computer een foutmelding?" Uitvoeren: nee, hij zet de mop gewoon door elkaar neer.
Vraag: "Waarom verbetert de computer de volgorde niet?" Een leerling zegt het in eigen woorden.
Iedereen schrijft nu 1c op.
-->

---
layout: statement
build: words
---

# De computer doet <Marker>precies</Marker> wat er staat

<!--
(0:10 tot 0:11) De ontdekking in één zin, net door een leerling gezegd.
Nu krijgt het een naam: zo'n rij opdrachten heet een programma. De taal is Python.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Precies voorspellen wat op het scherm komt
- Zelf een programma typen en uitvoeren
- Een fout vinden en herstellen

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de stroken: de leerlingen hebben het idee dan al zelf gevonden.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: elke app, elk spel en elke website is een programma. Alles wat we dit jaar bouwen, begint met opdrachten in de goede volgorde.
-->

---
clicks: 3
---

<script setup>
const code1 = `print("Hoi!")
print("Ik ben een computer.")
print("Ik doe wat jij zegt.")`
const stappen1 = [
  { regel: 1, uit: 'Hoi!', zeg: 'Ik begin bovenaan. print: zet op het scherm wat tussen de aanhalingstekens staat.' },
  { regel: 2, uit: 'Ik ben een computer.', zeg: 'Regel 1 is klaar. Ik ga één regel omlaag. Elke print begint op een nieuwe regel.' },
  { regel: 3, uit: 'Ik doe wat jij zegt.', zeg: 'Weer één omlaag. Na regel 3 staat er niets meer: het programma stopt.' },
]
</script>

# Een programma loopt van boven naar beneden

<CodeSpoor :code="code1" :stappen="stappen1" zonder-geheugen />

<!--
UITLEG stap 1 en VOORDOEN (0:12 tot 0:16). Eén nieuw idee: de computer voert regel voor regel uit, van boven naar beneden, en print zet tekst op het scherm.
Ik speel de computer en denk hardop. Voor elke klik vraag ik: "Wat komt er nu bij op het scherm?"
Klik 1: "Ik ben de computer. Ik begin altijd bovenaan, bij regel 1. Er staat print. Dat betekent: zet iets op het scherm. Wat? Alles tussen de aanhalingstekens. De aanhalingstekens zelf laat ik weg: die vertellen mij alleen waar de tekst begint en waar hij ophoudt."
Klik 2: "Regel 1 is klaar. Ik kijk niet vooruit en niet terug, ik ga één regel omlaag. Weer print. Ik begin op een nieuwe regel op het scherm."
Klik 3: "Eén omlaag. Hetzelfde werk. Daarna is er geen regel meer, dus ik stop."
Nieuwe woorden, pas nu: programma, opdracht, uitvoeren, uitvoer. Tekst tussen aanhalingstekens heet in Python een string; ik zeg vandaag gewoon tekst.
CONTROLE 1, wisbordje: "Is het plan 'zet Hoi op het scherm' in je hoofd al een programma, ja of nee?" (nee: een programma bestaat uit uitgeschreven opdrachten die een computer kan uitvoeren).
-->

---
clicks: 1
---

# Wat zet dit programma op het scherm?

```python
print("Doei")
print("Hoi")
```

<Keuze :opties="['Hoi<br>Doei', 'Doei<br>Hoi', '&quot;Doei&quot;<br>&quot;Hoi&quot;', 'Doei Hoi']" :goed="1" />

<!--
CONTROLE 2 (0:16 tot 0:18). Wisbordjes, tegelijk omhoog. Goed: B.
A: de leerling denkt dat de computer er iets logisch van maakt. Terug naar de stroken: de foute volgorde gaf ook geen foutmelding.
C: de leerling denkt dat de aanhalingstekens bij de tekst horen. Terug naar slide 8, klik 1.
D: de leerling weet nog niet dat elke print op een nieuwe regel begint.
Heeft minder dan 80% het goed, dan laat ik nog één voorbeeld op het bord zien (print("A") en print("B")) voordat ik verder ga.
-->

---
clicks: 3
---

<script setup>
const code2 = `print("Ik ben", "Sam")
print("Ik ben")
print("Sam")`
const stappen2 = [
  { regel: 1, uit: 'Ik ben Sam', zeg: 'Eén print met twee stukken tekst. De komma zet ze naast elkaar, met een spatie ertussen.' },
  { regel: 2, uit: 'Ik ben', zeg: 'Nu één stuk tekst. Dat komt op een nieuwe regel.' },
  { regel: 3, uit: 'Sam', zeg: 'Een nieuwe print, dus weer een nieuwe regel.' },
]
</script>

# Een komma zet twee stukken tekst naast elkaar

<CodeSpoor :code="code2" :stappen="stappen2" zonder-geheugen />

<!--
UITLEG stap 2 (0:18 tot 0:20). Eén nieuw idee: print kan meer stukken tekst tegelijk krijgen, met een komma ertussen.
Eerst voorspellen: "Regel 1 heeft een komma. Wat denk je dat er op het scherm komt?" Ik zeg waar de klas op let: de spatie tussen de stukken en de nieuwe regel bij elke print. Dan klikken, en een leerling verklaart waarom "Ik ben" en "Sam" nu onder elkaar staan.
Klik 1: "Ik zie twee stukken tekst, met een komma ertussen. Ik zet ze achter elkaar op dezelfde regel. Tussen de stukken zet ik zelf een spatie. De komma zelf laat ik niet zien: die staat buiten de aanhalingstekens."
Klik 2 en 3: het verschil met twee losse prints. "Dezelfde woorden, maar nu op twee regels."
Wat er niet bij komt: getallen en rekenen in print (D1.2 en D1.4).
-->

---
clicks: 1
---

# Wat zet deze regel op het scherm?

```python
print("Dag", "Yara", "!")
```

<Keuze :opties="['Dag Yara !', 'DagYara!', 'Dag, Yara, !', '&quot;Dag&quot; &quot;Yara&quot; &quot;!&quot;']" :goed="0" />

<!--
CONTROLE 3 (0:20 tot 0:22). Wisbordjes. Goed: A, met een spatie voor het uitroepteken.
B: de leerling vergeet dat de komma een spatie geeft.
C: de leerling denkt dat de komma bij de tekst hoort. Vraag: "Staat de komma binnen of buiten de aanhalingstekens?"
D: aanhalingstekens meegeprint, zie controle 2.
Pas na de klik, voor wie het goed had: "Schrijf eronder hoe je Dag Yara! zonder die spatie krijgt." (zet het uitroepteken in de tekst: "Yara!")
-->

---
clicks: 1
---

# Eén aanhalingsteken is weg. Wat gebeurt er?

```python
print("Klop klop.")
print("Wie is daar?)
print("Boe.")
```

<Keuze :opties="['Alleen regel 2 valt weg', 'De computer vult het teken zelf in', 'Regel 1 werkt, daarna stopt het', 'Er komt geen enkele regel op het scherm']" :goed="3" />

<!--
UITLEG stap 3 (0:22 tot 0:24). Eerst voorspellen op het wisbordje, dan klikken. Dit is geen controle: de meesten kiezen A of C en dat is prima.
Goed is D. Python leest eerst het hele programma door. Ontbreekt er een aanhalingsteken of een haakje, dan kan hij het niet lezen en begint hij niet eens.
Vraagt iemand of dat bij elke fout zo is? Nee, bij sommige fouten begint Python wel. Vwo zoekt dat uit in opdracht 5d en 5e.
"Een mens leest hier overheen. De computer niet: hij weet niet waar de tekst ophoudt."
Wat krijg je dan wel? Een foutmelding. Die staat op de volgende slide.
-->

---
clicks: 3
---

# Een foutmelding zegt waar en wat er mis is

<FoutLezen />

<!--
UITLEG stap 3, vervolg (0:24 tot 0:26). Eén nieuw idee: een foutmelding lees je in drie stappen. Eén klik per stap.
Klik 1: "Ik schrik niet van de Engelse tekst. Ik zoek eerst een getal: line 2. De fout zit in regel 2, of vlak daarvoor."
Klik 2: "Dan het pijltje. Dat wijst naar de plek waar Python vastliep: hier begint een tekst."
Klik 3: "De laatste regel zegt wat er mis is. Unterminated string: een tekst die niet is afgesloten. Ik zoek dus een aanhalingsteken dat ontbreekt."
Zeg erbij: een foutmelding is hulp, geen straf. Iedere programmeur krijgt ze elke dag.
De tekst van de melding hoort bij Python 3.10 en nieuwer. Python 3.9 en ouder zegt hier "EOL while scanning string literal" en zet het pijltje aan het eind van de regel. Controleer vooraf welke versie op school draait.
-->

---
class: cols-2-slide
clicks: 1
---

<script setup>
const melding = `  File "mop.py", line 3
    print("Boe."
         ^
SyntaxError: '(' was never closed`
</script>

# In welke regel zit de fout, en wat ontbreekt er?

<div class="cols-2">
<div>

```python
print("Klop klop.")
print("Wie is daar?")
print("Boe."
print("Boe wie?")
```

</div>
<div>

<Scherm :tekst="melding" />

</div>
</div>

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Regel 3: het haakje sluiten ontbreekt.

</div>

<!--
CONTROLE 4 (0:26 tot 0:28). Schrijf op je wisbordje: het regelnummer en het teken dat ontbreekt. Tegelijk omhoog, dan klikken.
Goed: regel 3, een haakje sluiten.
Wie regel 4 schrijft, kijkt naar de code en niet naar de melding: wijs "line 3" aan.
Wie "aanhalingsteken" schrijft, leest de laatste regel niet: "( was never closed" gaat over een haakje.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide en lees ik de drie stappen nog eens hardop.
Let op bij Python 3.9 en ouder: daar meldt Python deze fout pas een regel later (line 4, "invalid syntax"). Vandaar: "in die regel of vlak daarvoor."
-->

---
clicks: 4
---

<script setup>
const code3 = `# Een mop van Sam
print("Klop klop.")
# print("Wie is daar?")
print("Boe.")  # het antwoord`
const stappen3 = [
  { regel: 1, zeg: 'Deze regel begint met een hekje. Hij is voor mensen. Ik sla hem over.' },
  { regel: 2, uit: 'Klop klop.', zeg: 'Geen hekje: dit voer ik uit.' },
  { regel: 3, zeg: 'Weer een hekje. Ook al staat er print achter: ik sla de regel over.' },
  { regel: 4, uit: 'Boe.', zeg: 'Ik voer de print uit. Wat na het hekje komt, lees ik niet.' },
]
</script>

# Een regel met een hekje is voor mensen

<CodeSpoor :code="code3" :stappen="stappen3" zonder-geheugen />

<!--
UITLEG stap 4 (0:28 tot 0:30). Eén nieuw idee: commentaar. Alles na een # op die regel slaat de computer over.
Eerst voorspellen op het wisbordje: "Hoeveel regels komen er op het scherm?" (2). Dan klikken.
Waarvoor gebruik je het? Bovenaan zetten wat het programma doet en van wie het is. En een regel tijdelijk uitzetten zonder hem weg te gooien.
CONTROLE 5 is deze voorspelling. Wie 3 of 4 schrijft, denkt dat print altijd wordt uitgevoerd. Klik 3 nog eens.
Sluit af met een nieuw voorbeeld op het wisbordje: "Wat komt er op het scherm bij print("A") # print("B")?" (alleen A).
-->

---

# Zo voer je een programma uit

1. Open de editor (bijvoorbeeld Thonny)
2. Typ het programma
3. Bewaar het bestand
4. Klik op uitvoeren

Werkblad opdracht 2. Lukt het? Help dan je buur.

<!--
BEGELEIDE INOEFENING (0:30 tot 0:35). Nu gaan de computers open. De eerste drie minuten zijn de vaste startroutine.
Ik doe (1 min): ik laat op het grote scherm de vier stappen zien in de editor van school (bijvoorbeeld Thonny: groene knop of F5). Ik wijs aan waar de code staat en waar de uitvoer komt. Ik laat ook zien in welke map we bewaren: één map Informatica, voor alle lessen.
Wij doen (2 min): iedereen typt opdracht 2a over en voert uit. Wie uitvoer ziet, steekt een duim op. Ik wacht tot ik bijna alle duimen zie; wie klaar is, helpt de buur.
Jij doet (2 min): opdracht 2b tot en met 2d. Haal zelf een aanhalingsteken weg, voer uit, lees de melding, herstel.
CONTROLE 6, wisbordje: "Welk regelnummer stond in jouw foutmelding?" (2)
Heeft minder dan 80% een werkend programma, dan doe ik 2a nog één keer voor en zet ik tweetallen achter één computer (bestuurder typt, navigator let op fouten).
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 3a, 3b, 4 en 5a tot 5c
- Vwo: 3c, 3d, 4, 5 en 6
- De eerste twee minuten werk je alleen
- Vast? Lees een hint, dan je buur

Klaar? Opdracht 7. Thuis: afmaken, en opdracht 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 4 en 6 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; wat niet af is, doe je thuis) en klaar (opdracht 7).
Eerst voorspellen op papier, dan pas typen en uitvoeren.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden of nog geen werkend programma hadden. Wie bij controle 4 of 6 fout had, doet eerst met mij een voorbeeld op het bord: het laatste haakje van regel 1 weg, de melding lezen, herstellen.
Bij een foutmelding help ik niet meteen. Ik vraag: "Welk regelnummer staat er? Wat zegt de laatste regel?" Over de aanpak vraag ik: "Hoe weet je dat je voorspelling klopt, voordat je typt?"
Opdracht 6 (het visitekaartje) is voor havo huiswerk, vwo begint eraan in de les.
-->

---
class: cols-2-slide
---

# Laat zien wat je meeneemt

<div class="cols-2">
<div>

```python
print("Tot", "morgen")
# print("Doei")
print("Sam")
```

</div>
<div>

1. Wat komt er op het scherm?
2. In een ander programma meldt Python `line 4`, `unterminated string`. Wat doe je?
3. Schrijf één regel code die `Ik ben Noor` laat zien.

</div>
</div>

<!--
EXIT-TICKET (0:45 tot 0:49). Computers dicht. Op een briefje, naam erop, inleveren bij de deur.
1: Tot morgen en daaronder Sam (doel 1). 2: in regel 4 het ontbrekende aanhalingsteken zoeken en erbij zetten (doel 3). 3: bijvoorbeeld print("Ik ben Noor") of print("Ik ben", "Noor") (doel 2).
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 goed, dan loop ik bij de ophaalvraag van D1.2 de vier antwoorden één voor één langs.
-->

---
layout: end
---

# Hoe onthoudt een programma iets?

Volgende les: variabelen

<!--
VOORUITBLIK (0:49 tot 0:50). Tot nu toe staat alle tekst vast in de code. Volgende les geven we een waarde een naam, zodat het programma hem kan onthouden en veranderen.
-->
