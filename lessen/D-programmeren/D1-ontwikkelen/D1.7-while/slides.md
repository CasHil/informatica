---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.7 Herhalen met while"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Herhalen met while

Wie typt er vrijwillig duizend regels?

<!--
VOORAF. Les D1.7. Vorige les: elif, and, or, not (D1.6). Volgende les: herhalen met for en range (D1.8).
Klaarleggen: wisbordjes en stiften, werkblad D1.7 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
Zet de editor klaar op het grote scherm voor de oneindige lus bij slide 11.
-->

---
clicks: 1
---

# Wat komt er op het scherm?

```python
teller = 3
if teller > 0:
    print(teller)
    teller = teller - 1
print(teller)
```

<Keuze :opties="['3 en 2', '3 en 3', '3, 2, 1 en 0', 'alleen 2']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.5 (if met een blok) en D1.2 (teller = teller - 1).
Iedereen schrijft een letter en houdt hem op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is A: het blok onder if wordt één keer uitgevoerd, daarna gaat de computer verder onder het blok.
Wie B kiest, vergeet dat regel 4 het vakje verandert. Wie D kiest, slaat de print in het blok over.
Wie C kiest, denkt dat if het blok herhaalt. "Onthoud dit antwoord. Vandaag leer je het woord dat dit wel doet."
Ophaalvraag uit S.2, mondeling, beurt willekeurig: "In S.2 schreef je herhaal 4 keer voor het vierkant. Wat wist je daar vooraf over de herhaling?" Hoe vaak het blok moest draaien. Vandaag weet je dat niet vooraf.
-->

---

# De raket moet aftellen vanaf 100

```python
print(5)
print(4)
print(3)
print(2)
print(1)
print("Start!")
```

Dit telt af vanaf 5. Hoeveel regels heb je nodig vanaf 100? Schrijf het getal op.

<!--
ONTDEKKEN (0:03 tot 0:05). Dit programma kunnen ze al sinds D1.1. Het telt af vanaf 5.
Wisbordje: hoeveel regels als het vanaf 100 moet? 101 (honderd getallen en Start!).
"Wie heeft daar zin in?" Niemand. "En als het daarna vanaf 1000 moet?"
Brug: "Een computer die jou duizend regels laat typen, daar klopt iets niet aan. Wie hoort hier het saaie werk te doen?"
-->

---

# Wat staat hier steeds opnieuw?

```python
teller = 5
print(teller)
teller = teller - 1
print(teller)
teller = teller - 1
print(teller)
teller = teller - 1
print(teller)
```

Schrijf één zin voor de computer. Begin met: Herhaal …

<!--
ONTDEKKEN (0:05 tot 0:09). Hetzelfde aftellen, nu met een vakje. Het programma is niet korter, wel regelmatiger.
Tweetallen, dertig seconden: "Wat staat hier steeds opnieuw?" Twee regels: laat teller zien, haal er 1 af.
Dan iedereen op het wisbordje: één zin die begint met "Herhaal". CONTROLE 1, zonder norm: dit is de ontdekking.
Ik lees drie bordjes voor. Ik verwacht: "Herhaal dit 5 keer", "Herhaal tot teller 0 is", "Herhaal zolang teller groter is dan 0".
Doorvragen: "Wanneer moet hij ophouden?" "Hoe weet de computer dat?" Hij kan in het vakje kijken.
"Herhaal dit 5 keer" is ook goed gedacht (zo stond het in het stappenplan van S.2): dat is de lus van volgende les.
Ik zeg het woord while nog niet.
-->

---
layout: statement
build: words
---

# Herhaal dit blok <Marker>zolang</Marker> de voorwaarde klopt

<!--
ONTDEKKEN (0:09 tot 0:10). De zin van de klas, in één regel. Nu krijgt het een naam.
Het Engelse woord voor zolang is while. Zo'n herhaling heet een lus: de computer loopt een rondje en komt weer bovenaan uit.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Je volgt een lus met de hand
- Je schrijft een lus die telt
- Je legt uit waarom een lus nooit stopt

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na de ontdekking: de leerlingen hebben de zin met "herhaal zolang" dan al zelf gemaakt.
Waarom dit ertoe doet: een computer kan duizend keer hetzelfde doen zonder fouten. Met een lus typ jij de stap één keer en zeg je erbij tot wanneer. Bijna elk programma hierna heeft een lus: een spel dat doorgaat tot je af bent, een app die wacht op een bericht.
-->

---
clicks: 12
---

<script setup>
const codeA = `teller = 3
while teller > 0:
    print(teller)
    teller = teller - 1
print("Start!")`
const stappenA = [
  { regel: 1, vars: { teller: 3 }, zeg: 'Vakje teller, daar gaat 3 in.' },
  { regel: 2, zeg: 'De vraag: is teller groter dan 0? 3 > 0 is waar. Ik ga het blok in.' },
  { regel: 3, uit: '3', zeg: 'Ik laat zien wat er in teller zit.' },
  { regel: 4, vars: { teller: 2 }, zeg: 'Eerst rechts: 3 - 1 is 2. Die 2 gaat in teller. Het blok is klaar.' },
  { regel: 2, zeg: 'Terug naar de vraag. In teller zit nu 2. 2 > 0? Waar.' },
  { regel: 3, uit: '2', zeg: 'Dezelfde regel, andere uitvoer.' },
  { regel: 4, vars: { teller: 1 }, zeg: '2 - 1 is 1.' },
  { regel: 2, zeg: 'Terug naar de vraag. In teller zit nu 1. 1 > 0? Waar.' },
  { regel: 3, uit: '1', zeg: 'Ik laat 1 zien.' },
  { regel: 4, vars: { teller: 0 }, zeg: '1 - 1 is 0. De lus stopt nog niet: eerst terug naar de vraag.' },
  { regel: 2, zeg: 'Terug naar de vraag. In teller zit nu 0. 0 > 0? Niet waar. Ik sla het blok over.' },
  { regel: 5, uit: 'Start!', zeg: 'Verder onder het blok. Vier keer de vraag, drie keer het blok.' },
]
</script>

# while stelt de vraag steeds opnieuw

<CodeSpoor :code="codeA" :stappen="stappenA" />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:11 tot 0:17). Eén nieuw idee: na het blok springt de computer terug naar de vraag.
Ik speel de computer. Eén klik per stap. De zinnen staan op de slide.
Voor klik 5: "Het blok is klaar. Naar welke regel ga ik nu?" De klas let op naar welke regel de markering springt. Een leerling verklaart waarom. Iedereen houdt het regelnummer met de vingers omhoog. Veel leerlingen zeggen 5. Dan klikken: de gemarkeerde regel springt omhoog. Dat is de lus.
Na klik 5: "Schrijf op: hoe vaak stelt de computer de vraag, en hoe vaak draait het blok? Bij klik 12 kijken we na."
Bij elke terugkeer dezelfde drie zinnen: "Ik ben terug bij de vraag. Wat zit er nu in het vakje? Is het nog waar?" Vanaf klik 8 zegt de klas mee.
Klik 10: teller is 0, maar de lus stopt pas als de vraag opnieuw gesteld is.
Klik 12: de vraag is één keer vaker gesteld dan het blok is uitgevoerd.
Woorden: lus, voorwaarde (de vraag), ronde (één keer het blok). Net als bij if: dubbele punt en inspringen.
CONTROLE 2, wisbordje: "Telt de laatste vraag (0 > 0, niet waar) mee als ronde, ja of nee?" (nee: bij niet waar draait het blok niet).
-->

---
clicks: 1
---

# Wat zet deze lus op het scherm?

```python
n = 1
while n < 4:
    print(n)
    n = n + 1
```

<Keuze :opties="['1 2 3', '1 2 3 4', '0 1 2 3', '1 1 1 en verder']" :goed="0" />

<!--
CONTROLE 3 (0:17 tot 0:19). Wisbordjes, tegelijk omhoog. De getallen komen onder elkaar, dat laat ik hier weg.
Goed is A. Bij n = 4 is 4 < 4 niet waar, dus 4 wordt niet geprint.
Wie B kiest, leest < als "tot en met". Wie C kiest, begint altijd bij 0 en kijkt niet naar regel 1.
Wie D kiest, ziet regel 4 niet als deel van het blok.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 10 en 11.
-->

---
clicks: 3
---

# Een lus die telt, heet een tellus

```python {all|1|2|4}
teller = 3
while teller > 0:
    print(teller)
    teller = teller - 1
```

1. Start: waar begin je?
2. Voorwaarde: wanneer ga je door?
3. Stap: wat verandert er?

<!--
UITLEG stap 2 (0:19 tot 0:22). Eén nieuw idee: een lus die telt, heeft altijd deze drie onderdelen. Zo'n lus noem ik een tellus.
Per klik licht één regel op. Ik vraag steeds: "Wat gebeurt er als ik deze regel weghaal?"
Klik 1, de start: zonder deze regel bestaat het vakje niet (NameError).
Klik 2, de voorwaarde: zolang het antwoord ja is, ga ik door. Niet: wanneer ik stop.
Klik 3, de stap: deze regel zorgt dat het antwoord ooit nee wordt. "Wat als ik hem vergeet?" Laat ze gokken. Dat zien we over twee slides.
Vraag: "Hoe laat je hem optellen van 1 tot en met 5?" Start 1, voorwaarde teller <= 5, stap teller + 1.
CONTROLE 4, wisbordje: "Is een lus die om een wachtwoord blijft vragen een tellus, ja of nee?" (nee: een tellus telt met start, voorwaarde en vaste stap).
-->

---
clicks: 1
---

# Welke voorwaarde print 2, 4, 6, 8, 10?

```python
getal = 2
while ......:
    print(getal)
    getal = getal + 2
```

<Keuze :opties="['getal < 10', 'getal <= 10', 'getal == 10', 'getal > 10']" :goed="1" />

<!--
CONTROLE 5 (0:22 tot 0:24). Wisbordjes, tegelijk omhoog.
Goed is B. Bij getal = 10 moet de vraag nog ja opleveren, anders ontbreekt de 10.
Wie A kiest, mist de laatste ronde: die lus print 2 tot en met 8. Tip: reken altijd de laatste ronde na.
Wie C kiest, schrijft op wanneer de lus moet stoppen. Bij de start is 2 == 10 niet waar: de lus doet niets.
Wie D kiest, heeft het teken omgedraaid: ook dan doet de lus niets.
Heeft minder dan 80% het goed, dan loop ik op het bord de laatste ronde na met getal < 10.
-->

---
clicks: 7
---

<script setup>
const codeB = `teller = 3
while teller > 0:
    print(teller)
print("Start!")`
const stappenB = [
  { regel: 1, vars: { teller: 3 }, zeg: 'Vakje teller, daar gaat 3 in.' },
  { regel: 2, zeg: '3 > 0? Waar. Ik ga het blok in.' },
  { regel: 3, uit: '3', zeg: 'Ik laat 3 zien. Het blok is nu al klaar.' },
  { regel: 2, zeg: 'Terug naar de vraag. In teller zit nog steeds 3. 3 > 0? Waar.' },
  { regel: 3, uit: '3', zeg: 'Weer 3.' },
  { regel: 2, zeg: 'Terug naar de vraag. Nog steeds 3. Nog steeds waar.' },
  { regel: 3, uit: '3', zeg: 'Weer 3. Niemand verandert het vakje, dus dit houdt nooit op.' },
]
</script>

# Voorspel: wat gebeurt er zonder de stap?

<CodeSpoor :code="codeB" :stappen="stappenB" />

<!--
UITLEG stap 3 (0:24 tot 0:28). Eén nieuw idee: verandert er niets aan de voorwaarde, dan stopt de lus nooit.
Eerst voorspellen op het wisbordje: "Wat komt er op het scherm?" Ik verwacht "3 en Start!", "een foutmelding" en soms "allemaal drieën".
Dan klikken. Eén klik per stap. De zinnen staan op de slide. Bij klik 4: "Wat zit er nu in het vakje? Wie heeft er iets aan veranderd?" Niemand.
De klas let op wat er in het vakje teller staat bij elke terugkeer naar de vraag. Een leerling verklaart waarom de lus nooit stopt.
Na klik 7: "Hoe vaak moet ik nog klikken?" Dit heet een oneindige lus. Regel 4 wordt nooit bereikt.
Dan echt laten zien in de editor: het scherm loopt vol. Stoppen met de stopknop van de editor (in Thonny de rode knop Stop) of met Ctrl + C in het venster met de uitvoer.
"Je computer gaat er niet kapot van. Je stopt hem, en je zoekt welke regel de voorwaarde had moeten veranderen."
-->

---
clicks: 1
---

# Wat doet dit programma?

```python
x = 10
while x > 0:
    print(x)
    x = x + 1
```

<Keuze :opties="['Het telt af van 10 naar 1', 'Het print één keer 10', 'Het stopt nooit', 'Het print niets']" :goed="2" />

<!--
CONTROLE 6 (0:28 tot 0:30). Wisbordjes, tegelijk omhoog.
Goed is C. Er is wel een stap, maar hij gaat de verkeerde kant op: 10, 11, 12. x komt nooit bij 0.
Wie A kiest, leest wat de schrijver bedoelde, niet wat er staat. Wie B kiest, denkt aan if.
Heeft minder dan 80% het goed, dan doe ik drie rondes op het bord. "Komt x ooit bij 0?"
Dit moet goed gaan voordat ik naar de spoortabel ga.
-->

---
clicks: 1
---

# Samen: wanneer heeft Noor 100 euro?

```python
saldo = 50
weken = 0
while saldo < 100:
    saldo = saldo + 15
    weken = weken + 1
print(weken)
```

Vul de spoortabel in bij opdracht 1.

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Wat print het programma? Schrijf het getal op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 7 en 8 (0:30 tot 0:36). Werkblad opdracht 1: de spoortabel. Dat woord is nieuw: een tabel waarin je het spoor van de computer bijhoudt, één regel voor elke keer dat hij de vraag stelt.
CONTROLE 7, wisbordje: "Staat in een spoortabel alleen wat er op het scherm komt, ja of nee?" (nee: ook de voorwaarde en de vakjes na elke ronde).
Ronde 1 vul ik op het bord in, de klas zegt voor. Ronde 2 in tweetallen. Ronde 3 en verder alleen.
Ik zeg weer de drie zinnen: "Ik ben bij de vraag. Wat zit er in saldo? Is het nog waar?"
Dan klikken, CONTROLE 8 op het wisbordje: wat print het programma? Goed: 4 (saldo wordt 65, 80, 95, 110).
Wie 3 schrijft, stopt bij 95, of stopt zodra saldo 110 is en slaat regel 5 over. Vraag: "Saldo is 110. Is de computer al terug bij de vraag?" Nee: eerst komt er nog 1 bij weken. Wie 5 schrijft, telt de vraag die nee oplevert mee. Wie 110 schrijft, geeft het saldo.
Verschil met de tellus: hier zie je het aantal rondes niet in de code staan. De lus stopt als er iets gebeurt.
Heeft minder dan 80% het goed, dan maak ik opdracht 1 klassikaal af en kort ik het zelfstandig werken in.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 2 en 3a tot 3c. Vwo: 3c, 3d en 5
- De eerste twee minuten werk je alleen
- Vast? Lees een hint, dan je buur
- Klaar? Opdracht 7

Thuis havo: 3d, 4a tot en met 4d en 5. Thuis vwo: 5 afmaken, 4 en 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 6 en 8 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Na de eerste twee minuten ga ik naar wie bij controle 6 of 8 fout zat. Samen doen we opdracht 2. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?".
Opdracht 2 is op papier. Opdracht 3 en 5 zijn op de computer.
Veel gezien: de stap staat niet ingesprongen (oneindige lus), de dubbele punt ontbreekt.
Wie in een oneindige lus zit: eerst zelf laten stoppen. Dan: "Welke regel moet het antwoord op de vraag veranderen? Wordt die regel uitgevoerd?"
Huiswerk, ongeveer 20 minuten. Havo: 3d, 4a tot en met 4d, en 5. Vwo: 4 en 6, en 5c als dat nog niet af is.
-->

---
class: cols-2-slide
---

# Laat zien wat je meeneemt

<div class="cols-2">
<div>

1. Wat print het programma hiernaast?
2. Schrijf een lus: 10, 20, 30, 40, 50
3. Daan vergeet de stap. Wat gebeurt er? Wat moet hij dan doen?
4. Wat snap je nog niet?

</div>
<div>

```python
n = 1
while n < 10:
    n = n * 2
print(n)
```

</div>
</div>

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) 16 (n wordt 2, 4, 8, 16; de print staat buiten het blok). Wie 8 schrijft, denkt dat de lus stopt voor n te groot wordt.
2) getal = 10, while getal <= 50:, print(getal), getal = getal + 10.
3) De lus stopt nooit en blijft hetzelfde getal printen. Daan stopt het programma met de stopknop of Ctrl + C en zet de stap in het blok.
Ik sorteer de briefjes na de les op vraag 2: dat bepaalt de start van D1.8.
-->

---
layout: end
---

# Drie regels om te tellen. Kan dat korter?

Volgende les: for en range

<!--
AFSLUITING, terwijl ik de briefjes ophaal. Vooruitblik op D1.8. Start, voorwaarde en stap staan nu op drie regels. Wie er één vergeet, heeft een oneindige lus. Volgende les past dat op één regel.
-->
