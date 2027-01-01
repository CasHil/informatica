---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.28 Recursie: een functie die zichzelf aanroept"
info: Informatica vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Recursie

Kun je hoogte 100 weten door één buur te vragen?

<!--
VOORAF. Les D1.28, alleen vwo. Vorige les: objecten laten samenwerken (D1.27). Volgende les: code lezen (D2.1), weer met havo samen.
Klaarleggen: wisbordjes en stiften, werkblad D1.28 (één per leerling), briefjes voor het exit-ticket, vier vellen met de getallen 4, 3, 2 en 1 voor het spel. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Python is op regel 2. Hoeveel kaders liggen er?

```python
def kwadraat(x):
    return x * x

def plus_kwadraat(a, b):
    return a + kwadraat(b)

print(plus_kwadraat(1, 3))
```

<Keuze :opties="['1', '2', '3', '0']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.12 (de vwo-instructie en opdracht 6 daar): een functie roept een functie aan, de kaders vormen een stapel.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is B: het kader van plus_kwadraat (met a en b, bladwijzer bij regel 7) en daarbovenop het kader van kwadraat (met x, bladwijzer bij regel 5).
Wie A kiest, denkt dat het onderste kader verdwijnt zodra de functie een andere aanroept. Wie C kiest, telt het hoofdprogramma mee als kader. Wie D kiest, denkt dat een kader pas bij return ontstaat.
Vervolgvraag: "Welk kader verdwijnt het eerst?" Het bovenste. "Wat doet plus_kwadraat intussen?" Wachten bij zijn bladwijzer.
Terwijl de klas schrijft, spreek ik kort de leerlingen die bij het exit-ticket van D1.27 op vraag 3 het antwoord 350 gaven: één kaart, twee plekken die hem vasthouden.
Tweede vraag mondeling, uit B1.3 (een eerdere unit): "Een gesorteerde lijst heeft 100 getallen. Hoeveel vergelijkingen kost binair zoeken hoogstens?" Zeven: 100, 50, 25, 12, 6, 3, 1. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. De les hangt daar niet van af. Ik zeg erbij dat er na elke vergelijking een kleinere versie van hetzelfde probleem overblijft: dat komt vandaag terug.
-->

---

# Hoogte 9 heeft 45 blokjes. En hoogte 10?

<div class="cols-2">
<div>

<Trap :hoogte="4" kaal :blok="44" />

<div class="les-bijschrift">Een trap van hoogte 4</div>

</div>
<div>

Werkblad, opdracht 1, met je buur.

Tel de trap van hoogte 4. Los daarna hoogte 10 en 11 op zonder te tekenen.

</div>
</div>

<!--
ONTDEKKEN (0:03 tot 0:06). Werkblad, opdracht 1a tot en met 1d, in tweetallen, drie minuten.
Wie klaar is: "Hoeveel blokjes heeft hoogte 100? Kan het zonder alle tussenstappen?" (5050: 100 × 101 : 2)
a: de trap van hoogte 4 heeft 10 blokjes. b: hoogte 10 heeft 55 blokjes, hoogte 11 heeft 66. c: hoe vond je b zo snel? d: bij welke hoogte weet je het antwoord zonder iets uit te rekenen?
Ik zeg niets over functies. Ik luister of leerlingen zeggen: "de vorige plus de nieuwe kolom".
Bespreken: "Hoe wist je hoogte 10 zo snel?" Ik gebruikte het antwoord van hoogte 9. "En als je hoogte 9 niet had gekregen?" Dan vraag ik hoogte 8. "Waar houdt dat op?" Bij hoogte 1.
-->

---

# Vraag het aan je buur

Vier leerlingen op een rij. De eerste krijgt de vraag voor hoogte 4.

- Weet je het antwoord? Zeg het
- Anders: vraag je buur één hoogte lager
- Wacht, en tel je eigen kolom erbij

<!--
ONTDEKKEN (0:06 tot 0:09). Het spel, het draaiboek staat in het lesplan. Vier leerlingen voor de klas met de vellen 4, 3, 2 en 1.
Ik vraag de leerling met 4: "Hoeveel blokjes heeft een trap van hoogte 4?" Die vraagt de buur: "Hoeveel heeft hoogte 3?" Enzovoort. De leerling met 1 zegt: "1." Dan komen de antwoorden terug: 3, 6, 10.
De klas kijkt en vult werkblad 1e en 1f in: wie gaf als eerste een antwoord, wie als laatste, wat deden de anderen intussen?
Bespreken: de vraag ging heen, de antwoorden kwamen in omgekeerde volgorde terug. Wie wachtte, moest zijn eigen getal onthouden.
-->

---
clicks: 9
---

# Een trap is een kolom plus een kleinere trap

<Trap :hoogte="5" />

<!--
ONTDEKKEN (0:09 tot 0:10). Hetzelfde spel, nu in beeld voor hoogte 5. Eerst voorspellen: "Wat komt er rechts te staan als ik klik?"
Klik 1 tot en met 4: steeds maak ik de hoogste kolom los. Blauw is een vraag die wacht. De rest is weer een trap, één lager.
Klik 5: de trap van hoogte 1. Dat weet je zo: 1.
Klik 6 tot en met 9: de antwoorden komen terug, van onder naar boven: 3, 6, 10, 15. Voor elke klik zegt de klas het getal.
Waar de klas op let: in welke volgorde komen de antwoorden terug? Na klik 9 verklaart een leerling waarom het antwoord van onderen komt.
De regels rechts zijn de vier leerlingen van net. Straks zijn het kaders.
-->

---
layout: statement
---

# Los het op met een <Marker>kleinere versie</Marker> van hetzelfde probleem

Dat heet recursie.

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking van de klas in één zin. Je lost hoogte 10 op door hoogte 9 te vragen, en die vraagt hoogte 8. Ergens moet iemand het antwoord gewoon weten.
Nu krijgt het een naam: recursie. Een functie die voor zijn antwoord zichzelf aanroept, met een kleinere invoer.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een recursieve functie naspelen met kaders
- Basisgeval en recursieve stap aanwijzen
- Kiezen tussen lus en recursie, met reden

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na het spel: de klas heeft het idee dan zelf gevonden.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug.
Waarom dit ertoe doet: veel dingen bevatten een kleinere versie van zichzelf. Een map met mappen erin, een reactie op een reactie, een doos in een doos. Met een vast aantal lussen in elkaar kom je daar niet doorheen. En wie recursie kan naspelen, snapt de stapel kaders echt.
-->

---
clicks: 11
---

<script setup>
const code = `def blokjes(n):
    if n == 1:
        return 1
    return n + blokjes(n - 1)

print(blokjes(3))`
const stappen = [
  { regel: 1, zeg: 'def: ik onthoud de naam blokjes. Op regel 4 staat die naam ook. Dat mag: ik voer het blok nu nog niet uit.' },
  { regel: 6, roep: 'blokjes(3)', vars: { n: 3 }, zeg: 'Een aanroep. Bladwijzer bij regel 6, een kader, en n is 3.' },
  { regel: 2, zeg: 'Is n gelijk aan 1? Nee. Ik sla regel 3 over.' },
  { regel: 4, roep: 'blokjes(2)', vars: { n: 2 }, zeg: '3 plus blokjes(2). Dat weet ik nog niet. Bladwijzer bij regel 4, en een nieuw kader bovenop: n is 2.' },
  { regel: 2, zeg: 'Dezelfde functie, een ander kader. Is n gelijk aan 1? Nee.' },
  { regel: 4, roep: 'blokjes(1)', vars: { n: 1 }, zeg: '2 plus blokjes(1). Weer wachten. Een derde kader: n is 1.' },
  { regel: 2, zeg: 'Is n gelijk aan 1? Ja.' },
  { regel: 3, geeft: '1', zeg: 'Dit kader hoeft niemand iets te vragen. Het geeft 1 terug.' },
  { regel: 4, terug: true, geeft: '3', zeg: 'Het bovenste kader verdwijnt. Terug in het kader waar n 2 is: 2 plus 1 is 3.' },
  { regel: 4, terug: true, geeft: '6', zeg: 'Ook dat kader verdwijnt. Terug in het kader waar n 3 is: 3 plus 3 is 6.' },
  { regel: 6, terug: true, uit: '6', zeg: 'Het laatste kader verdwijnt. Op de plek van de aanroep staat 6.' },
]
</script>

<style>
:deep(.gs-kader .gs-vak) { flex-direction: row; align-items: center; gap: 10px; }
:deep(.gs-kader .gs-naam) { font-size: 18px; margin: 0; }
:deep(.gs-vakjes.is-kader) { min-height: 0; }
:deep(.gs-kaders) { min-height: 222px !important; }
</style>

# Elke aanroep krijgt zijn eigen kader

<GeheugenSpoor :code="code" :stappen="stappen" :diepte="3" />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:12 tot 0:19). Eén nieuw idee: een functie mag zichzelf aanroepen. Elke aanroep krijgt een eigen kader met een eigen n, en wacht bij zijn bladwijzer.
Ik speel de computer, één klik per denkstap, en lees elke zin onder de code hardop voor. Vaste vragen: "In welk kader ben ik?" en "Weet dit kader het antwoord al?" Waar de klas op let: welk kader ligt bovenop en wat is n daar? Bij elk kader zeg ik welke leerling uit het spel het is. Na klik 11 verklaart een leerling waarom de antwoorden van boven naar beneden terugkomen.
Klik 4 is de klik waar het om gaat: de functie is nog niet klaar en begint opnieuw, in een nieuw kader. De n van 3 is niet weg: hij ligt eronder.
Na klik 6 zeg ik: drie kaders, drie vakjes n. Dat zijn de drie leerlingen die wachtten.
Voor klik 9 en 10: "Naar welk kader ga ik terug? Wat is n daar?" De klas rekent mee. Na klik 11 zeg ik: "De vragen gingen omhoog op de stapel, de antwoorden kwamen van boven naar beneden terug."
Het blauwe vakje naast de regel is wat het kader teruggeeft.
-->

---
clicks: 1
---

# blokjes(4): hoeveel kaders liggen er tegelijk?

<Keuze :opties="['1', '3', '4', '10']" :goed="2" />

<!--
CONTROLE 1 (0:19 tot 0:21). Wisbordjes, tegelijk omhoog. Doel 1.
Goed is C: de kaders met n is 4, 3, 2 en 1. Pas bij n is 1 komt er een antwoord terug.
Wie A kiest, denkt dat een functie die zichzelf aanroept zijn eigen kader opnieuw gebruikt. Wie B kiest, heeft het aantal van de vorige slide onthouden. Wie D kiest, geeft de uitkomst in plaats van het aantal kaders.
Vervolgvraag, mondeling: "En wat geeft blokjes(4)?" 10.
Minder dan 80% goed: terug naar de vorige slide, klik 4 tot en met 6, en de stapel voor blokjes(4) samen op het bord tekenen.
CONTROLE 1b, wisbordje: "plus_kwadraat roept kwadraat aan. Is plus_kwadraat een recursieve functie, ja of nee?" (nee: hij roept een andere functie aan, niet zichzelf). Wie ja zegt, noemt elke functie die een functie aanroept recursief.
-->

---

# Twee delen: stoppen en kleiner maken

```python {all|2-3|4}
def blokjes(n):
    if n == 1:
        return 1
    return n + blokjes(n - 1)
```

<div class="cols-2">
<div v-click="1">

**Basisgeval**

Hier roept de functie zichzelf niet meer aan.

</div>
<div v-click="2">

**Recursieve stap**

Dezelfde vraag, dichter bij het basisgeval.

</div>
</div>

<!--
UITLEG stap 2 (0:21 tot 0:23). Eén nieuw idee: elke recursieve functie heeft twee delen, en ze hebben een naam.
Klik 1: het basisgeval. De leerling met het vel 1. Hier roept de functie zichzelf niet aan.
Klik 2: de recursieve stap. De functie roept zichzelf aan met een kleinere invoer: n - 1 ligt dichter bij 1 dan n.
Vraag: "Wat was het basisgeval in het spel?" Hoogte 1. "En de stap?" Vraag je buur één lager en tel je kolom erbij.
-->

---
clicks: 1
---

# Zonder basisgeval: wat gebeurt er?

```python
def blokjes(n):
    return n + blokjes(n - 1)

print(blokjes(3))
```

<div v-click>

```text
RecursionError: maximum recursion depth exceeded
```

</div>

<!--
UITLEG stap 2, vervolg (0:23 tot 0:25). Eerst voorspellen, hardop: "Ik haal regel 2 en 3 weg. Wat gebeurt er bij blokjes(3)?" Veel gehoord: het loopt eeuwig door, of het geeft 6.
Waar de klas op let: groeit de stapel, en weet ergens een kader het antwoord? Na de klik verklaart een leerling waarom Python stopt.
Dan klikken. Mijn zinnen: "blokjes(3) vraagt blokjes(2), die vraagt blokjes(1), die vraagt blokjes(0), dan -1, -2. Niemand weet het antwoord. Elk kader wacht. De stapel groeit tot Python ingrijpt: na ongeveer duizend kaders stopt hij met een RecursionError."
Maximum recursion depth: de grootste hoogte van de stapel. Het is geen eeuwige lus: elke wachtende aanroep kost geheugen, en dat raakt op.
Bij het spel: iedereen vraagt het aan zijn buur, en de rij houdt nooit op.
-->

---
clicks: 1
---

# Wat gebeurt er bij tel(3)?

```python
def tel(n):
    if n == 0:
        return 0
    return 1 + tel(n + 1)
```

<Keuze :opties="['Een RecursionError', 'Het geeft 3', 'Het geeft 0', 'Het geeft 4']" :goed="0" />

<!--
CONTROLE 2 (0:25 tot 0:27). Wisbordjes, tegelijk omhoog. Doel 2.
Goed is A: er is een basisgeval, maar de stap loopt ervan weg. tel(3) vraagt tel(4), die vraagt tel(5). De 0 komt nooit.
Wie B kiest, leest wat de functie had moeten doen en ziet de plus niet. Wie C kiest, denkt dat een basisgeval altijd bereikt wordt. Wie D kiest, speelt één stap na en stopt.
Vervolgvraag: "Welk teken moet anders?" De plus in n + 1 wordt een min. Dan geeft tel(3) 3. "En hoeveel kaders liggen er dan?" Vier: ook n is 0 krijgt een kader.
Minder dan 80% goed: tel(3) op het bord naspelen, drie kaders ver, met de vraag "Kom ik dichter bij 0?"
CONTROLE 2b, wisbordje: "Is de regel return n + blokjes(n - 1) het basisgeval, ja of nee?" (nee: dat is de recursieve stap; het basisgeval is de invoer waarbij de functie zichzelf niet meer aanroept). Wie ja zegt, haalt basisgeval en stap door elkaar.
-->

---
clicks: 1
---

# Hetzelfde met een lus: wat is eenvoudiger?

<div class="cols-2">
<div>

```python
def blokjes(n):
    if n == 1:
        return 1
    return n + blokjes(n - 1)
```

</div>
<div>

```python
def blokjes(n):
    totaal = 0
    for i in range(1, n + 1):
        totaal = totaal + i
    return totaal
```

</div>
</div>

<div v-click>

Een rij loop je af met een lus. Recursie past bij iets wat zichzelf bevat: `[5, [2, 3], [1, [4, 6]]]`

</div>

<!--
UITLEG stap 3 (0:27 tot 0:30). Eén nieuw idee: recursie is niet altijd de beste keuze. Eerst de vraag aan de klas: "Welke van de twee vind je eenvoudiger te volgen? Welke kost minder geheugen?"
De lus heeft één kader en één vakje totaal. De recursieve versie heeft voor blokjes(1000) duizend kaders, en loopt dan tegen de grens van Python aan. Voor een rij getallen is de lus eenvoudiger.
Dan klikken. Waar past recursie wel? Bij iets wat een kleinere versie van zichzelf bevat. De lijst op de slide heeft lijsten in lijsten. Je weet vooraf niet hoe diep. Een lus loopt één laag af; voor elke laag dieper heb je weer een lus nodig. Een recursieve functie pakt elke binnenste lijst uit met een aanroep van zichzelf.
Andere voorbeelden: mappen met mappen erin, reacties op reacties.
De verdiepingsroute werkt dit uit in opdracht 6.
-->

---
clicks: 1
---

# Waar past recursie het best bij?

<Keuze :opties="['De getallen in een lijst optellen', 'Tien keer hallo printen', 'Het grootste getal in een lijst zoeken', 'Bestanden tellen in mappen met mappen erin']" :goed="3" />

<!--
CONTROLE 3 (0:30 tot 0:32). Wisbordjes, tegelijk omhoog. Doel 3.
Goed is D: een map bevat mappen, en die bevatten weer mappen. Het probleem bevat een kleinere versie van zichzelf, en je weet niet hoe diep het gaat.
A, B en C zijn een rij: één lus loopt hem af (de recepten van D1.8 en D1.14). Het kan recursief, maar het wordt er niet eenvoudiger van.
Wie A of C kiest, denkt dat recursie hoort bij alles waar je iets opbouwt. Wie B kiest, ziet recursie als een ander woord voor herhalen.
Minder dan 80% goed: bij elk van de vier vragen "Zit er een kleinere versie van hetzelfde ding in?"
-->

---
clicks: 1
---

# Samen: speel faculteit na op het werkblad

Werkblad, opdracht 2.

- 2a tot en met 2c: basisgeval en stap, samen
- 2d: vul de tabel in voor `faculteit(4)`
- 2e: wat geeft `faculteit(5)`? Alleen

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Schrijf het antwoord van 2e op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:32 tot 0:37). Ik doe, wij doen, jij doet.
2a tot en met 2c doe ik op het bord, hardop: "Waar roept de functie zichzelf niet aan? Regel 2 en 3: het basisgeval. Waar wel? Regel 4: de stap. Komt n - 1 dichter bij 1? Ja."
2d in tweetallen: de tabel van boven naar beneden (de vragen), dan de laatste kolom van onder naar boven (de antwoorden). De eerste rij vul ik voor.
2e alleen. Dan klikken: het antwoord op het wisbordje. Goed: 120, want 5 keer 24.
Wie 15 schrijft, telt op in plaats van te vermenigvuldigen. Wie 24 schrijft, geeft faculteit(4). Wie 20 schrijft, doet alleen de laatste stap: 5 keer 4.
Minder dan 80% goed: de tabel van 2d samen afmaken op het bord, zelfstandig werken inkorten.
-->

---

# Nu jij: werk verder op het werkblad

- Basisroute: 3a tot en met 3c, dan 4a, 4b, 4d
- Verdieping: 3d, 4b en 4d, dan 6a tot en met 6c
- Twee minuten alleen, dan je buur, dan ik
- Klaar? Opdracht 7

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Thuis basis: 3d, 3e, 4c en 5a tot en met 5d. Thuis verdieping: 6c af, 5a, 5e tot en met 5g, 6d tot en met 6f.

</div>

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 2 en 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Wie bij controle 2 of 4 twijfelde, werkt eerst met mij aan opdracht 3a. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Opdracht 3, 4, 6a en 6b zijn op papier, 6c is op de computer. De verdiepingsroute doet van opdracht 3 alleen 3d, slaat 4a en 4c over en maakt 6c thuis af.
Bij 3d: "Het kader is terug bij zijn bladwijzer. Staat er nog een regel onder?" Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Veel gezien: bij 3b de uitvoer 3 2 1 (de leerling vergeet dat print pas na de terugkeer komt), en bij 4 het basisgeval wel vinden maar niet nagaan of de stap er komt.
Mijn vraag: "Teken de stapel. Welk kader is als eerste klaar?" Bij opdracht 3: "Welk kader print als eerste?"
Huiswerk: basisroute 3d, 3e, 4c en 5a tot en met 5d (ongeveer 25 minuten), verdiepingsroute 6c afmaken, 5a, 5e tot en met 5g, 6d tot en met 6f (ongeveer 25 minuten). Opdracht 7 is extra.
-->

---

# Schrijf je antwoorden op een briefje

<div class="cols-2">
<div>

```python
def keer(a, b):
    if b == 0:
        return 0
    return a + keer(a, ...)
```

</div>
<div>

1. Wat hoort op de puntjes? Welke regels zijn het basisgeval?
2. Wat geeft `keer(4, 3)`?
3. Lus of recursie: wat is hier eenvoudiger, en waarom?
4. Wat snap je nog niet?

</div>
</div>

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur. keer(a, b) rekent a keer b uit door a steeds op te tellen.
Antwoorden: 1: b - 1; regel 2 en 3. 2: 12 (4 + 4 + 4 + 0). 3: een lus, of gewoon a * b: het is een rij optellingen, er zit niets genests in.
Ik sorteer de briefjes na de les op vraag 1. Wie b + 1 of b schrijft, ziet nog niet dat de stap naar het basisgeval toe moet.
Na de les noteer ik per antwoord het percentage: vraag 1 b - 1, b + 1 of b, of anders; vraag 2 de 12 of anders; vraag 3 lus of recursie. Is bij vraag 1 minder dan 80% goed, dan geef ik de briefjes terug met de vraag keer(4, 2) na te spelen. Ik doe dat aan het begin van D2.1, terwijl de klas zelfstandig werkt; we bespreken ze niet klassikaal.
-->

---
layout: end
---

# Kun je voorspellen wat code doet?

Volgende les: code lezen

<!--
AFSLUITING (0:50). Vooruitblik op D2.1. Vandaag speelde je een functie na die zichzelf aanroept. Vanaf volgende les, weer met de hele groep, lees je code van iemand anders en voorspel je wat hij doet.
-->
