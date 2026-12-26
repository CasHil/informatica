---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "J1.6 Overerving en polymorfie: klassen uitbreiden"
info: Informatica havo/vwo, keuzethema J Programmeerparadigma's, subdomein J1 Alternatief paradigma.
layout: cover
---

# Overerving en polymorfie

Moet je code kopiëren voor een nieuwe rekening?

<!--
Les J1.6. Vorige les: J1.5 Objectgeoriënteerd. Volgende les: J1.7 Eén programma in drie paradigma's.
Klaarleggen: wisbordjes en stiften, werkblad J1.6 (één per leerling), exit-tickets, de klasse Rekening van J1.5 op papier of op het bord.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
sam = Rekening("Sam", 100)
sam.storten(30)
print(sam.opnemen(200), sam.saldo)
```

<Keuze :opties="['True 130', 'False 100', 'False 130', 'False 230']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit J1.5: de klasse Rekening met storten en opnemen. Hij staat op het bord en bovenaan het werkblad.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Pas daarna klik ik.
Goed is C: na storten is het saldo 130; opnemen(200) is meer dan 130, dus False en het saldo blijft 130. Wie A kiest, vergeet de controle. Wie B kiest, vergeet de storting. Wie D telt de 200 erbij.
Vervolgvraag, mondeling: "Wie is self bij sam.opnemen(200)?" De kaart van sam.
Tweede vraag, mondeling, uit D1.14: "Wat print for x in [2, 5, 7]: print(x + 1)?" (3, 6 en 8). Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
-->

---
layout: statement
---

# Een betaalrekening mag 100 rood staan

Welke regels van Rekening verander je?

<!--
ONTDEKKEN (0:04 tot 0:08). Op het bord of scherm staat de klasse Rekening van J1.5 (init, storten, opnemen), met regelnummers. De bank wil een nieuwe soort: een Betaalrekening mag tot 100 negatief. De opdracht in tweetallen (werkblad Ontdekken a en b): maak een kopie van Rekening, noem hem Betaalrekening, en onderstreep welke regels je moet veranderen.
Ik verwacht dat bijna iedereen alleen de if van opnemen onderstreept (hoeveel regels is dat?). Dan de volgende vraag: "Nu een Spaarrekening: je mag per keer niet meer dan 50 opnemen." Weer één regel.
Ik zeg nog niets over overerving. Vragen die helpen: "Hoeveel regels blijven hetzelfde?" "Wat gebeurt als de bank wil dat storten alleen positieve bedragen toestaat?"
-->

---
clicks: 3
---

# Drie keer bijna dezelfde code

<Kopieen />

<!--
ONTDEKKEN (0:08 tot 0:11). Bij elke klik voorspelt de klas eerst, en daarna zegt ze wat ze ziet.
Klik 0: drie klassen, elk met init, storten en opnemen. Klik 1: alleen opnemen is anders (geel). Klik 2: de bank verandert storten. Dat moet op drie plekken, en vergeet je er één, dan zijn de rekeningen niet meer gelijk. Klik 3: wat als de twee nieuwe klassen alleen opschrijven wat anders is, en de rest van Rekening overnemen?
Ik vraag de klas: "Wat zou Python moeten kunnen om dat te doen?" Een klasse die zegt: ik ben een Rekening, behalve dat.
De klas let op welke regels in de drie klassen gelijk zijn. Een leerling verklaart waarom een verbetering in storten op drie plekken moet.
-->

---
layout: statement
build: words
---

# Een soort rekening is een <Marker>Rekening</Marker> met één verschil

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking van de klas in één zin. Nu krijgt het een naam: overerving. Een subklasse erft alles van de bovenklasse en schrijft alleen op wat anders is.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een klasse maken die van een andere erft
- Voorspellen welke methode Python uitvoert
- In één zin uitleggen wat polymorfie is

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na de ontdekking: de klas heeft het idee dan zelf gevonden.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug.
Waarom dit ertoe doet: zonder overerving kopieer je code en moet je elke verbetering op meerdere plekken doen. Met overerving kan een programma met allerlei soorten dingen werken zonder te weten welke soort het voor zich heeft. In J1.7 zie je wat dat oplevert.
-->

---
clicks: 2
---

<script setup>
const klassen = [
  { naam: 'Rekening', methoden: ['__init__', 'storten', 'opnemen'] },
  { naam: 'Betaalrekening', van: 'Rekening', methoden: [] },
]
const aanroepen = [
  { tekst: 'noor = Betaalrekening("Noor", 20)', klasse: 'Betaalrekening', methode: '__init__', uit: 'noor heeft saldo 20' },
  { tekst: 'noor.storten(10)', klasse: 'Betaalrekening', methode: 'storten', uit: 'saldo 30' },
]
</script>

<style>
.slidev-layout pre.shiki, .slidev-layout .slidev-code { font-size: 16px !important; padding: 8px 14px !important; }
</style>

# Een subklasse erft alles

Betaalrekening is de subklasse van de bovenklasse Rekening. Dit heet overerving.

```python
class Betaalrekening(Rekening):
    pass
```

<Zoekweg :klassen="klassen" :aanroepen="aanroepen" />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:13 tot 0:18). Eén nieuw idee: tussen haakjes achter de naam staat de bovenklasse, en een subklasse kan alles wat de bovenklasse kan. Python zoekt een methode eerst in de klasse van het object en gaat daarna omhoog.
Klik 1: "noor = Betaalrekening(...). Python zoekt __init__. Staat die in Betaalrekening? Nee, die klasse is leeg. Dan omhoog naar Rekening: daar staat hij. Die wordt uitgevoerd, en noor krijgt eigenaar en saldo."
Klik 2: "noor.storten(10). Dezelfde zoekweg: eerst Betaalrekening, daar niet, dan Rekening. Het saldo wordt 30."
Het woord pass betekent hier: deze klasse heeft zelf niets.
Ik wijs op wat er niet staat: geen enkele methode in Betaalrekening, en toch werkt het. De haakjes zeggen: erft van Rekening.
-->

---
clicks: 1
---

# Geen eigen storten. Wat doet noor.storten(10)?

<Keuze :opties="['Een AttributeError: de methode ontbreekt', 'Python gebruikt storten van Rekening', 'Python gebruikt storten van Spaarrekening', 'De aanroep wordt overgeslagen']" :goed="1" />

<!--
CONTROLE 1 (0:18 tot 0:20). Wisbordjes gaan tegelijk omhoog. Doel 2.
Goed is B: Python zoekt eerst in Betaalrekening, vindt hem daar niet, en gaat naar de bovenklasse Rekening.
Wie A kiest, denkt dat een methode in de subklasse zelf moet staan. Dan ga ik terug naar de vorige slide, klik 2. Wie C kiest, haalt de soorten door elkaar: Spaarrekening is een andere subklasse, geen bovenklasse. Wie D kiest, denkt dat een ontbrekende methode stilletjes niets doet.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 1 en 2, en teken ik de zoekweg samen op het bord.
-->

---
clicks: 3
---

<script setup>
const klassen2 = [
  { naam: 'Rekening', methoden: ['__init__', 'storten', 'opnemen'] },
  { naam: 'Betaalrekening', van: 'Rekening', methoden: ['opnemen'] },
]
const aanroepen2 = [
  { tekst: 'noor.opnemen(100)', klasse: 'Betaalrekening', methode: 'opnemen', uit: 'True, saldo -80' },
  { tekst: 'sam.opnemen(100)', klasse: 'Rekening', methode: 'opnemen', uit: 'False, saldo 20' },
  { tekst: 'noor.storten(5)', klasse: 'Betaalrekening', methode: 'storten', uit: 'saldo -75' },
]
</script>

<style>
.slidev-layout pre.shiki, .slidev-layout .slidev-code { font-size: 16px !important; padding: 8px 14px !important; }
</style>

# Een eigen methode wint

```python {lines:true}
class Betaalrekening(Rekening):
    def opnemen(self, bedrag):
        if self.saldo - bedrag < -100:
            return False
        self.saldo = self.saldo - bedrag
        return True
```

<Zoekweg :klassen="klassen2" :aanroepen="aanroepen2" />

<!--
UITLEG stap 2 (0:20 tot 0:24). Eén nieuw idee: overschrijven. Staat een methode met dezelfde naam in de subklasse, dan wint die, want Python zoekt daar eerst. De methode van de bovenklasse blijft bestaan voor de andere soorten.
Aan de code: regel 3 is het enige verschil met Rekening: het saldo mag tot 100 onder nul. Dat is de regel waar de klas in de ontdekking naar wees.
Eerst laat ik de klas voorspellen: "Sam heeft een gewone Rekening met saldo 20, Noor een Betaalrekening met saldo 20." Klik 1: noor.opnemen(100). Python zoekt in Betaalrekening, vindt het direct. 20 min 100 is -80, niet onder -100, dus True. Klik 2: sam.opnemen(100): Sam is een gewone Rekening, de eigen opnemen van Rekening beslist: 100 is meer dan 20, False. De methode van Rekening is dus niet weg. Klik 3: noor.storten(5): Betaalrekening heeft geen storten, dus Rekening: -80 plus 5 is -75.
De klas let op de klasse waar de pijl van de zoekweg eindigt. Een leerling verklaart waarom sam.opnemen niet verandert. Ik loop de code regel voor regel na en zeg de waarden hardop.
Het woord overschrijven: de methode in de subklasse overschrijft die van de bovenklasse, alleen voor objecten van de subklasse.
-->

---
clicks: 1
---

<script setup>
const opties3 = ['True, Rekening beslist', 'Een foutmelding', 'False, 200 is te weinig', 'False, Spaarrekening beslist']
</script>

<style>
.slidev-layout pre.shiki, .slidev-layout .slidev-code { font-size: 16px !important; padding: 8px 14px !important; }
</style>

# Wat geeft daan.opnemen(80)?

```python
class Spaarrekening(Rekening):
    def opnemen(self, bedrag):
        if bedrag > 50 or bedrag > self.saldo:
            return False
        self.saldo = self.saldo - bedrag
        return True
```

Daan heeft een Spaarrekening met saldo 200.

<Keuze :opties="opties3" :goed="3" />

<!--
CONTROLE 2 (0:24 tot 0:26). Wisbordjes gaan tegelijk omhoog. Doel 2.
Goed is D: Python zoekt eerst in Spaarrekening, vindt daar opnemen en voert die uit: 80 is meer dan 50, dus False. Het saldo is 200 en is dus niet het probleem.
Wie A kiest, laat de bovenklasse winnen: de zoekweg begint onderaan. Wie B kiest, denkt dat een methodenaam maar één keer mag voorkomen. Wie C kiest, rekent met het saldo en ziet de grens van 50 niet.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide en doe ik klik 1 en 2 nog eens, nu met de vraag "Welke klasse zoekt Python eerst?"
-->

---
clicks: 3
---

<script setup>
const klassen4 = [
  { naam: 'Rekening', methoden: ['__init__', 'storten', 'opnemen'] },
  { naam: 'Betaalrekening', van: 'Rekening', methoden: ['opnemen'] },
  { naam: 'Spaarrekening', van: 'Rekening', methoden: ['opnemen'] },
]
const aanroepen4 = [
  { tekst: 'r is sam: r.opnemen(120)', klasse: 'Rekening', methode: 'opnemen', uit: 'False, saldo 80' },
  { tekst: 'r is noor: r.opnemen(120)', klasse: 'Betaalrekening', methode: 'opnemen', uit: 'True, saldo -40' },
  { tekst: 'r is daan: r.opnemen(120)', klasse: 'Spaarrekening', methode: 'opnemen', uit: 'False, saldo 80' },
]
</script>

<style>
.slidev-layout pre.shiki, .slidev-layout .slidev-code { font-size: 16px !important; padding: 8px 14px !important; }
</style>

# Dezelfde aanroep, ander gedrag

Dit heet polymorfie.

```python
for r in [sam, noor, daan]:
    print(r.eigenaar, r.opnemen(120), r.saldo)
```

<Zoekweg :klassen="klassen4" :aanroepen="aanroepen4" />

<!--
UITLEG stap 3 (0:26 tot 0:30). Eén nieuw idee: polymorfie. Eén aanroep in een lus, en elk object doet wat bij zijn eigen soort hoort.
Sam heeft een Rekening, Noor een Betaalrekening, Daan een Spaarrekening, alle drie met saldo 80. Eerst laat ik de klas voorspellen: "Wat print de lus?" Dan klik ik.
Klik 1: de regel is r.opnemen(120). r is nu sam: Rekening, 120 is meer dan 80: False. Klik 2: r is noor: Betaalrekening, 80 min 120 is -40, niet onder -100: True. Klik 3: r is daan: Spaarrekening, 120 is meer dan 50: False.
Ik wijs op de lus: de regel in de lus is bij alle drie dezelfde. De lus hoeft niet te weten welke soort rekening het is. Dat is polymorfie: veel vormen, één aanroep.
De klas let op de regel in de lus: bij alle drie hetzelfde. Een leerling verklaart waarom de uitkomst toch verschilt. Het alternatief is een if per soort in de lus. Dan moet je de lus bij elke nieuwe soort aanpassen. Dat is waar de vraag van controle 3 over gaat.
-->

---
clicks: 1
---

<script setup>
const opties5 = ['Nee, dezelfde aanroep werkt voor elke soort', 'Ja, er komt een if voor de Jeugdrekening bij', 'Ja, de lus moet een lijst per soort krijgen', 'Nee, maar alleen als Jeugdrekening geen eigen opnemen heeft']
</script>

# Er komt een Jeugdrekening bij. Moet de lus veranderen?

<Keuze :opties="opties5" :goed="0" />

<!--
CONTROLE 3 (0:30 tot 0:32). Wisbordjes gaan tegelijk omhoog. Doel 3.
Goed is A: de lus roept r.opnemen(120) aan en elk object kiest zelf zijn methode, ook met een eigen opnemen. De lus blijft zoals hij was; je schrijft alleen de nieuwe klasse.
Wie B of C kiest, denkt in soorten in de lus: dat is de aanpak die we hier juist vermijden. Wie D kiest, ziet niet dat een eigen opnemen ook gewoon werkt: de zoekweg vindt hem eerst.
Vervolgvraag: "Wat moet er wel gebeuren?" De nieuwe klasse schrijven en de objecten in de lijst zetten.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 1 tot en met 3, en zet ik de lus op het bord naast de if-versie.
-->

---
clicks: 2
---

# Samen: schrijf de Bonusrekening

```python
class Bonusrekening(Rekening):
    def storten(self, bedrag):
        self.saldo = ...
```

<div v-click>

```python
yara = Bonusrekening("Yara", 100)
yara.storten(30)
print(yara.saldo)
```

Wat staat er op het scherm? Schrijf het getal op je wisbordje.

</div>

<div v-click>

**133**: 100 + 30 + 30 // 10

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:32 tot 0:38). Werkblad opdracht 1. Eerst doen de leerlingen 1a en 1b alleen, in een minuut: voorspellen wat de Betaalrekening van Noor bij opnemen(150) print (False en 20) en één getal in de klasse aanpassen zodat de opname lukt (de grens -100 wordt -130 of lager: True en -130). Daarna de Bonusrekening: die krijgt bij elke storting 10 procent erbij, naar beneden afgerond op een heel getal (bedrag // 10).
Ik doe 1c op het bord: de kop. "Een Bonusrekening is een Rekening: class Bonusrekening(Rekening)." We doen 1d in tweetallen: wat moet er op de puntjes? self.saldo + bedrag + bedrag // 10. Ik help met een vraag, niet met het antwoord: "Wat weet je nu al?" Jij doet 1e: voorspellen. Eerst op het wisbordje, daarna klik ik: 133 (100 + 30 + 3).
Wie 130 schrijft, ziet niet dat de eigen storten van de subklasse wint. Wie 100 schrijft, ziet de storting niet. Wie 163 schrijft, telt de 10 procent van 100 in plaats van van 30.
Heeft minder dan 80% het goed, dan maken we 1d samen af op het bord en kort ik het zelfstandig werken in.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Basisroute: opdracht 2, 3a en 3b
- Verdiepingsroute: opdracht 3c en 5
- Eerste twee minuten: geen hulp
- Vast? Eerst je buur, dan ik

Thuis basisroute: 3c en 4. Verdiepingsroute: 4 en 6. Klaar? Opdracht 7.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 3 en 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee, geen cijfer; huiswerk doe je thuis) en klaar (opdracht 7).
Wie bij controle 3 of 4 fout had, werkt eerst met mij aan opdracht 1d. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Bijna alles is op papier: de computer opstarten kost al twee minuten.
Basisroute: opdracht 2 (4 minuten) en 3a en 3b (4 minuten). Verdiepingsroute: 3c (3 minuten) en 5 op papier (5 minuten). Wat niet af is, wordt huiswerk.
Vaste vraag aan wie vastloopt: "Welke klasse zoekt Python eerst?" Over de aanpak vraag ik: "Hoe controleer je dat?"
-->

---

# Laat zien wat je meeneemt

```python
class Kluisrekening(Rekening):
    def opnemen(self, bedrag):
        return False
```

1. Je maakt `k = Kluisrekening("Sam", 100)`. Wat geeft `k.storten(20)` en wat staat daarna in `k.saldo`?
2. Wat geeft `k.opnemen(5)`, en welke methode voert Python uit?
3. Wat is polymorfie, in één zin?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. Niets (storten geeft None, er staat geen return): storten komt uit Rekening, het saldo is 120 (doel 2). 2. False; de opnemen van Kluisrekening, want Python zoekt eerst in de klasse van het object (doel 2). 3. Een lus of functie roept dezelfde methode aan op objecten van verschillende soorten, en elk object doet wat bij zijn soort hoort (doel 3).
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan begin ik de volgende les met de zoekweg en de vraag "Welke klasse zoekt Python eerst?" Wie Rekening noemt, ziet de zoekweg nog niet; die leerlingen krijgen hun briefje terug met de vraag "Welke klasse zoekt Python eerst?"
-->

---
layout: end
---

# Eén probleem, drie manieren

Volgende les: drie paradigma's

<!--
AFSLUITING (0:49). Vooruitblik op J1.7. Je kent nu drie manieren om te denken: lussen met een veranderend vakje, functies zonder bijwerkingen en objecten. In de volgende les lossen we één probleem op alle drie de manieren op.
-->
