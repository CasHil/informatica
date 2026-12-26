---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D2.1 Code lezen en de uitvoer voorspellen"
info: Informatica havo/vwo, domein D Programmeren, subdomein D2 Inspecteren en aanpassen.
layout: cover
---

# Code lezen

Kun jij voorspellen wat de computer doet?

<!--
VOORAF. Les D2.1, de eerste les van D2. Vorige les: het practicum met een eigen programma (D1.25; vwo heeft daarna D1.26 tot en met D1.28 gehad). Volgende les: debuggen (D2.2).
Klaarleggen: wisbordjes en stiften, werkblad D2.1 (één per leerling), briefjes voor het exit-ticket. Computers zijn deze les niet nodig: lezen doe je met pen en papier.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
totaal = 0
for getal in [3, 5, 2]:
    totaal = totaal + getal
print(totaal)
```

<Keuze :opties="['10', '2', '352', '0']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.8 en D1.14: een totaal dat in een lus groeit.
Iedereen schrijft een letter en houdt hem op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is A: 0 + 3 + 5 + 2 = 10.
Wie B kiest, denkt dat totaal elke ronde wordt overschreven. Wie C kiest, plakt de getallen als tekst. Wie D kiest, vergeet dat de lus het vakje verandert.
Wie hier fout zit, kan nog niet traceren en haakt straks af bij de spoortabel.
Vervolgvraag mondeling: "Hoe wist je dat zo snel?" Antwoord dat ik zoek: "dit patroon ken ik". Daar kom ik zo op terug, als valkuil.
Tweede vraag mondeling, uit D1.11 (een eerdere unit): "Een functie print 5 en heeft geen return. Wat zit er in x na x = f()?" Antwoord: None; de 5 komt wel op het scherm. Ik heb dit straks nodig bij "wat komt eruit". Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
-->

---
layout: default
---

# Na deze unit werk je met andermans code

- Vandaag: lezen en uitleggen wat code doet
- Daarna: fouten zoeken en testen
- Dan: code aanpassen en opknappen
- Tot slot: elkaars code beoordelen

<!--
OVERZICHT (0:02 tot 0:03). De voorstructurering van de unit: wat levert hij op en hoe hangen de lessen samen. Ik klik niet; dit duurt één minuut.
Zeg: "In deze unit werk je met code van een ander. Vandaag is de eerste stap: eerst lezen wat er echt staat."
Loop de vier punten langs: eerst lezen (vandaag), dan fouten zoeken en testen, dan aanpassen en herschrijven, tot slot elkaars code beoordelen. Elke les begint met lezen, dus vandaag is de basis.
-->

---
clicks: 1
---

# Twintig seconden: wat print dit?

```python
getallen = [4, 7, 2, 9, 5]
t = 0
for g in getallen:
    if g > t:
        t = g
    else:
        t = t + 1
print(t)
```

Schrijf één getal op je wisbordje.

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Speel nu de computer. Werkblad, opdracht 1b.

</div>

<!--
ONTDEKKEN (0:03 tot 0:07). Ronde 1: twintig seconden, één getal op het wisbordje, tegelijk omhoog. Ik turf de antwoorden op het bord en zeg niet wat goed is. De meeste bordjes zeggen 9.
Dan klikken. Ronde 2: in tweetallen het werkblad, opdracht 1b: regel voor regel, met de tabel. Drie minuten.
Daarna opnieuw bordjes omhoog. Nu staat er bij de meesten 10. Ik turf weer, naast de eerste rij.
Vraag: "Hetzelfde programma, twee antwoorden. Wat deed je de tweede keer anders?"
-->

---
clicks: 7
---

<script setup>
const codeVal = `getallen = [4, 7, 2, 9, 5]
t = 0
for g in getallen:
    if g > t:
        t = g
    else:
        t = t + 1
print(t)`
const stappenVal = [
  { regel: 2, rij: 0, cel: { t: 0 }, zeg: 'Vóór de lus zit er 0 in t.' },
  { regel: 5, rij: 1, cel: { g: 4, 'g > t?': 'ja', t: 4 }, zeg: 'Ronde 1: 4 is groter dan 0. t wordt 4.' },
  { regel: 5, rij: 2, cel: { g: 7, 'g > t?': 'ja', t: 7 }, zeg: 'Ronde 2: 7 is groter dan 4. t wordt 7.' },
  { regel: 7, rij: 3, cel: { g: 2, 'g > t?': 'nee', t: 8 }, zeg: 'Ronde 3: 2 is niet groter dan 7. Nu draait de else: t wordt 7 + 1 = 8.' },
  { regel: 5, rij: 4, cel: { g: 9, 'g > t?': 'ja', t: 9 }, zeg: 'Ronde 4: 9 is groter dan 8. t wordt 9.' },
  { regel: 7, rij: 5, cel: { g: 5, 'g > t?': 'nee', t: 10 }, zeg: 'Ronde 5: 5 is niet groter dan 9. Weer de else: t wordt 10.' },
  { regel: 8, uit: '10', zeg: 'De lijst is op. Er staat 10 op het scherm, en 10 zit niet eens in de lijst.' },
]
</script>

# Waar ging het mis bij wie 9 had?

<SpoorTabel :code="codeVal" :kolommen="['g', 'g > t?', 't']" :rijen="['start', '1', '2', '3', '4', '5']" :stappen="stappenVal" />

<!--
ONTDEKKEN (0:07 tot 0:10). De klas heeft de tabel al op papier. Ik klik hem na, de klas zegt elke regel voor: eerst voorspellen, dan klikken.
Voor klik 4 stop ik: "Welke regel draait er nu?" Dit is de plek waar de 9 vandaan kwam: wie het patroon "grootste zoeken" herkende, heeft de else niet gelezen.
De klas let op de kolom t en op welke tak draait, if of else.
Na klik 7: "Wie had eerst 9? Je herkende iets wat je kent. Dat is handig, en het is een valkuil."
Een leerling verklaart in eigen woorden wat hij de tweede keer anders deed. Daarna pas de volgende slide.
-->

---
layout: statement
---

# Lees wat er <Marker>staat</Marker>, niet wat je verwacht

<!--
ONTDEKKEN (0:10). De ontdekking in één zin. Code lezen is geen tekst lezen: je volgt de computer, regel voor regel.
Vandaag krijgt dat een vaste aanpak in drie stappen: eerst kijken, dan sporen, dan benoemen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Aanwijzen waar een programma begint
- De uitvoer voorspellen met een spoortabel
- In één zin zeggen wat code doet

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na het raadsel: de leerlingen hebben dan zelf gemerkt dat gokken op een patroon misgaat.
Per doel staan het werkwoord en het criterium op de slide: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: je leest veel meer code dan je schrijft. Code van een klasgenoot, een voorbeeld van internet, je eigen programma van drie weken geleden. De rest van D2 (fouten zoeken, testen, aanpassen) begint steeds met lezen.
-->

---

# Eerst kijken: waar begint het programma?

```python {all|9-10|1-4|6-7|9-10}{lines:true}
def korting(prijs):
    if prijs >= 50:
        return prijs - 5
    return prijs

def toon(bedrag):
    print("Te betalen:", bedrag)

totaal = 20 + 35
toon(korting(totaal))
```

<div v-click="4" class="les-bijschrift" style="font-size: 22px; color: var(--c-ink)">

Regel 3 geeft 50 terug. Bij return stopt de functie meteen: regel 4 draait niet meer.

</div>

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: vóór ik ga rekenen, kijk ik eerst naar het geheel. Ik lees niet van boven naar beneden.
Hardop, vóór de eerste klik: "Ik zie tien regels. Ik begin niet bij regel 1."
Klik 1: "Vraag 1: waar begint het? De regels met def slaat de computer op, hij voert ze niet uit (D1.10). De eerste regel die echt draait, is regel 9. Het hoofdprogramma staat onderaan (D1.20)."
Klik 2: "Vraag 2: welke functies zijn er? korting: er gaat een prijs in, er komt een getal uit. Dat is de functiekaart uit D1.19, nu van andermans code."
Klik 3: "toon: er gaat een bedrag in, er komt niets uit. Hij zet iets op het scherm."
Klik 4: "Vraag 3: in welke volgorde? Regel 9, dan regel 10. Regel 10 heeft twee aanroepen. De binnenste eerst: korting, daarna toon." Uitvoer: Te betalen: 50.
Vraag: "55 is minstens 50, dus regel 3 geeft 50 terug. Draait regel 4 nu ook nog?" Nee. Bij return stopt de functie meteen, ook midden in een lus.
-->

---
clicks: 1
---

# In welke volgorde komen de woorden op het scherm?

<div class="cols-2">
<div>

```python {all}{lines:true}
def klaar():
    print("klaar")

def start():
    print("start")
    klaar()

print("hallo")
start()
```

</div>
<div class="keuze-smal">

<Keuze :opties="['klaar, start, hallo', 'start, klaar, hallo', 'hallo, start, klaar', 'hallo, start']" :goed="2" />

</div>
</div>

<style>
.keuze-smal ol.keuze { grid-template-columns: 1fr; margin-top: 0; }
</style>

<!--
CONTROLE 1 (0:14 tot 0:16), doel 1. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is C: het programma begint op regel 8. Regel 9 roept start aan, en start roept klaar aan.
Wie A kiest, leest van boven naar beneden en voert de def-regels uit: terug naar de vorige slide, klik 1.
Wie B kiest, weet dat def niet print, maar denkt dat functies vóór het hoofdprogramma draaien.
Wie D kiest, vergeet de aanroep op regel 6: een functie kan een andere functie aanroepen.
Heeft minder dan 80% het goed, dan wijs ik op deze slide samen met de klas de regels aan in de volgorde 8, 9, 5, 6, 2.
CONTROLE 1b, wisbordje: "Is de regel def korting(prijs): een onderdeel van het hoofdprogramma, ja of nee?" (nee: een def slaat de functie alleen op; het hoofdprogramma zijn de regels die echt draaien).
-->

---
clicks: 8
---

<script setup>
const codeF = `def f(rij):
    v = rij[0]
    n = 0
    for x in rij:
        if x > v:
            n = n + 1
            v = x
    return n

print(f([4, 7, 2, 9, 5]))`
const stappenF = [
  { regel: 10, zeg: 'Eerst kijken. Het programma begint op regel 10: een aanroep van f met een lijst van vijf getallen.' },
  { regel: 3, rij: 0, cel: { n: 0, v: 4 }, zeg: 'Vóór de lus: v krijgt het eerste getal, 4. n begint op 0. Dat is mijn startregel.' },
  { regel: 5, rij: 1, cel: { x: 4, 'x > v?': 'nee', n: 0, v: 4 }, zeg: 'Ronde 1: x is 4. Is 4 groter dan 4? Nee. Het blok slaat over, n en v blijven.' },
  { regel: 7, rij: 2, cel: { x: 7, 'x > v?': 'ja', n: 1, v: 7 }, zeg: 'Ronde 2: 7 is groter dan 4. Twee regels in het blok: n wordt 1 en v wordt 7.' },
  { regel: 5, rij: 3, cel: { x: 2, 'x > v?': 'nee', n: 1, v: 7 }, zeg: 'Ronde 3: 2 groter dan 7? Nee. Ik vergelijk met de 7 van nu, niet met de 4 van het begin.' },
  { regel: 7, rij: 4, cel: { x: 9, 'x > v?': 'ja', n: 2, v: 9 }, zeg: 'Ronde 4: 9 is groter dan 7. n wordt 2 en v wordt 9.' },
  { regel: 5, rij: 5, cel: { x: 5, 'x > v?': 'nee', n: 2, v: 9 }, zeg: 'Ronde 5: 5 groter dan 9? Nee. Er verandert niets.' },
  { regel: 8, uit: '2', zeg: 'De lijst is op. return n: er gaat 2 terug naar regel 10, en die print 2.' },
]
</script>

# Dan sporen: elke ronde een regel in de tabel

<SpoorTabel :code="codeF" :kolommen="['x', 'x > v?', 'n', 'v']" :rijen="['start', '1', '2', '3', '4', '5']" :stappen="stappenF" />

<!--
VOORDOEN, hardop denken (0:16 tot 0:22). Eén nieuw idee: bij onbekende code kies ik zelf de kolommen. Elke variabele die verandert krijgt een kolom, en de vraag van de if ook.
Eén klik per denkstap. Ik lees elke zin onder de tabel hardop voor.
Vóór klik 2: "Welke kolommen heb ik nodig?" x, de vraag x > v, n en v.
Elke ronde zeg ik dezelfde drie zinnen: "Wat is x?" "Wat is het antwoord op de vraag?" "Wat verandert er?"
Vanaf klik 4 zegt de klas de regel voor, daarna klik ik. Eerst voorspellen, dan kijken.
Bij klik 5: de vergelijking gaat met de v van nu. Wie met 4 blijft vergelijken, komt op 3 uit.
De klas let op de kolommen v en n. Na klik 8 verklaart een leerling waarom er 2 wordt geprint.
Ik loop de code regel voor regel na en zeg de waarden hardop. Haakt de klas af, dan ga ik één ronde terug en laat ik een leerling die ronde voorzeggen.
De namen f, v en n zijn expres nietszeggend. Wat de functie doet, komt op de volgende slide.
-->

---
clicks: 1
---

# Dan benoemen: wat doet deze functie?

<div class="cols-2 klein">
<div>

```python
def f(rij):
    v = rij[0]
    n = 0
    for x in rij:
        if x > v:
            n = n + 1
            v = x
    return n
```

v: 4, 4, 7, 7, 9, 9

n: 0, 0, 1, 1, 2, 2

</div>
<div v-click>

```python
def tel_records(sprongen):
    record = sprongen[0]
    aantal = 0
    for sprong in sprongen:
        if sprong > record:
            aantal = aantal + 1
            record = sprong
    return aantal
```

</div>
</div>

<style>
.klein pre.shiki, .klein .slidev-code { font-size: 17px !important; }
</style>

<!--
UITLEG stap 3 (0:22 tot 0:25). Eén nieuw idee: uit de spoortabel lees ik de rol van elk vakje, en daarmee zeg ik in één zin wat de functie doet.
Hardop, vóór de klik: "Ik kijk naar de kolom v in de tabel: 4, 4, 7, 7, 9, 9. Hij gaat alleen omhoog. v onthoudt het grootste getal tot nu toe."
"De kolom n: 0, 0, 1, 1, 2, 2. Hij gaat omhoog op precies de momenten dat v verandert. n telt hoe vaak er een nieuw grootste getal komt."
"In één zin: de functie telt hoe vaak het record wordt verbeterd. Ik zeg wat hij doet, niet hoe: 'hij loopt door de lijst en verhoogt n' vertelt alleen de regels na."
Klik: "Met die zin kan ik namen geven (D1.20). Bijvoorbeeld bij verspringen: 4, 7, 2, 9 en 5 meter. Twee keer een nieuw record."
Zelfde code, zelfde uitvoer. Alleen de namen zijn anders.
-->

---
clicks: 1
---

# Wat geeft f([5, 5, 8]) terug?

<div class="cols-2">
<div>

```python
def f(rij):
    v = rij[0]
    n = 0
    for x in rij:
        if x > v:
            n = n + 1
            v = x
    return n
```

</div>
<div>

<Keuze :opties="['0', '1', '2', '3']" :goed="1" />

</div>
</div>

<!--
CONTROLE 2 (0:25 tot 0:27), doel 2. Iedereen maakt een kleine spoortabel op het wisbordje en omcirkelt de letter. Tegelijk omhoog, daarna klikken.
Goed is B: v begint op 5. 5 is niet groter dan 5 (twee keer nee), 8 wel: n wordt 1.
Wie C kiest, telt het begingetal ook als record, of telt de verschillende getallen (5 en 8). Wie D kiest, leest groter dan als groter of gelijk, of telt de rondes. Wie A kiest, stopt na de eerste twee rondes of vergelijkt 8 met het verkeerde vakje.
Heeft minder dan 80% het goed, dan vul ik de tabel voor [5, 5, 8] samen met de klas op het bord in voordat ik verder ga.
CONTROLE 2b, wisbordje: "Je raadt de uitvoer van f, zonder tabel. Is dat sporen, ja of nee?" (nee: sporen is elke ronde een regel in de spoortabel invullen).
-->

---
clicks: 1
---

# Samen: spoor de functie g op het werkblad

Opdracht 2. Eerst kijken, dan de tabel.

```python {all}{lines:true}
def g(rij):
    p = rij[0]
    k = 0
    for x in rij:
        if x < p:
            k = k + 1
        p = x
    return k

print(g([3, 5, 4, 8, 6, 7]))
```

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Wat print het programma? Schrijf het getal op je wisbordje.

</div>

<style>
.slidev-layout pre.shiki { font-size: 16px !important; }
</style>

<!--
BEGELEIDE INOEFENING en CONTROLE 3 (0:27 tot 0:33), doel 2. Werkblad opdracht 2a tot en met 2c.
2a klassikaal (eerst kijken): het programma begint op regel 10, er gaat een lijst van zes getallen in.
Ronde 1 van de tabel vul ik op het bord in, de klas zegt voor (ik doe). Ronde 2 en 3 in tweetallen (wij doen). Ronde 4 tot en met 6 alleen (jij doet).
Let op het verschil met f: p = x staat buiten de if. p verandert dus elke ronde.
Dan klikken: het getal op het wisbordje. Goed is 2.
Wie 0 schrijft, vergelijkt elke x met het eerste getal (3) en ziet niet dat p verandert. Wie 3 of meer schrijft, telt ook de stijgingen of leest < als >.
Onder de 80%: de hele klas, ook vwo, doet eerst opdracht 3a samen op het bord. Boven de 80%: alleen wie het fout had, maakt 3a met mij.
-->

---
clicks: 1
---

# Wat doet de functie g?

Kijk naar de kolommen p en k in je tabel.

<Keuze :opties="['Geeft het kleinste getal terug', 'Telt getallen kleiner dan het eerste', 'Verhoogt k in een lus', 'Telt getallen lager dan het vorige']" :goed="3" />

<!--
CONTROLE 4 (0:33 tot 0:35), doel 3. Werkblad opdracht 2d: eerst de eigen zin opschrijven, dan de letter op het wisbordje die er het meest op lijkt. Tegelijk omhoog, daarna klikken.
Goed is D: p is steeds het vorige getal, k telt de dalingen. In [3, 5, 4, 8, 6, 7] zijn dat er twee: van 5 naar 4 en van 8 naar 6.
Wie A kiest, herkent het patroon "kleinste zoeken" en leest wat hij verwacht: het kleinste is 3, de uitvoer is 2.
Wie B kiest, ziet niet dat p elke ronde verandert: er is geen getal kleiner dan 3.
Wie C kiest, vertelt de regels na. Dat is hoe, niet wat. Vraag: "Zou je met die zin een naam voor de functie kunnen bedenken?"
Twee leerlingen lezen hun eigen naam voor g voor (2e), bijvoorbeeld tel_dalingen.
Wie klaar is: "Maak een lijst van zes getallen waarbij g 5 geeft." Goed: elk getal lager dan het vorige.
CONTROLE 4b, wisbordje: "toon print een bedrag en geeft niets terug. Staat bij eruit op zijn functiekaart een getal, ja of nee?" (nee: niets; wat een functie print, komt niet terug).
-->

---

# Nu jij: lees zelf onbekende code

- Havo: opdracht 3, dan 4
- Vwo: opdracht 5, dan 6
- Twee minuten alleen, dan je buur, dan ik
- Alles op papier. Klaar? Opdracht 7

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Thuis havo: 5a tot en met 5c. Thuis vwo: 4 en de rest van 6.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Onder de 80%: de hele klas, ook vwo, doet eerst opdracht 3a samen op het bord. Boven de 80%: alleen wie het fout had, maakt 3a met mij.
Ik zeg de zes punten: wat (de route; wie bij controle 3 of 4 een fout antwoord had, begint met mij aan opdracht 3a), hoe (alleen, op papier, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de buur, dan ik), het werk (ik kijk mee en geef geen cijfer; huiswerk doe je thuis) en klaar (opdracht 7).
Ik loop eerst langs de leerlingen die bij controle 3 een 0 hadden. Mijn vaste vraag over de taak: "Laat je tabel zien. Welke regel draait er na deze?" Over de aanpak vraag ik: "Hoe controleer je dat je tabel klopt?"
Wie zegt "ik zie het zo wel": "Schrijf je voorspelling op, en maak dan de tabel. Klopt hij?"
Huiswerk: havo opdracht 5a tot en met 5c, vwo opdracht 4 en de rest van 6.
-->

---

# Schrijf je antwoorden op een briefje

<div class="cols-2">
<div>

```python {all}{lines:true}
def p(rij):
    s = 0
    for x in rij:
        if x > 10:
            s = s + x
    return s

print(p([12, 7, 30, 10]))
```

</div>
<div>

1. Op welke regel begint het programma?
2. Wat print het?
3. Wat doet de functie, in één zin?

</div>
</div>

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Wie wil, zet er een vierde regel onder: wat snap je nog niet?
Antwoorden: 1. regel 8 (doel 1). 2. 42, want 12 + 30; de 10 is niet groter dan 10 (doel 2). 3. Hij telt alle getallen groter dan 10 bij elkaar op (doel 3).
Na de les noteer ik per antwoord het percentage, bij vraag 2: 42 … %, 52 … %, 2 … %. Wie 52 heeft, telde de 10 mee; wie 2 heeft, telde hoe vaak in plaats van hoeveel. Is minder dan 80% goed bij vraag 2, dan begin ik D2.2 met een kleine spoortabel op het bord.
-->

---
layout: end
---

# En als de uitvoer niet klopt?

Volgende les: fouten zoeken

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op D2.2. Vandaag deed de code wat er stond. Volgende les staat er iets anders dan de schrijver bedoelde, en zoek jij uit waar.
-->
