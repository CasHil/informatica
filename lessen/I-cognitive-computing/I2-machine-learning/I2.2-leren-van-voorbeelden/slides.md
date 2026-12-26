---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I2.2 Machine learning: leren van voorbeelden"
info: Informatica havo/vwo, thema I Cognitive computing, subdomein I2 Kenmerken.
layout: cover
---

# Een lijn die leert

Leren van voorbeelden

<!--
Les I2.2. Vorige les: I2.1 Zelf regels schrijven of een computer laten leren. Volgende les: I2.3 Hoe een neuraal netwerk werkt.
Klaarleggen: wisbordjes en stiften, werkblad I2.2 (één per leerling, mét het raster), linialen, exit-tickets.
-->

---
class: code-compact
clicks: 1
---

# Wat print dit programma?

```python
kwadraten = [1, 3, 2]
totaal = 0
for k in kwadraten:
    totaal = totaal + k * k
print(totaal)
```

<Keuze :opties="['6', '14', '36', '9']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit D1.14: een totaal dat elke ronde groeit. Dit patroon heb ik straks nodig om een fout uit te rekenen.
Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B (1 + 9 + 4 = 14). Wie A kiest, telt de elementen op zonder te kwadrateren. Wie C kiest, kwadrateert het totaal in plaats van elk element.
Brug naar I2.1, na het antwoord: "Vorige les haalde het spamprogramma uit voorbeelden een score per woord: gratis kreeg 1, koffie min 1. Andere voorbeelden, andere scores. De vraag aan het eind was: hoe leer je met getallen, zoals de prijs van een tweedehandsfiets? Vandaag gaat het om uren oefenen en het cijfer, met hetzelfde idee. We beginnen met een lijn."
Mondelinge vraag uit een eerdere unit (I1.2): "Welk van de vier processen doet ons model vandaag?" Goed: leren. Naamstokje, minstens drie seconden wachten, een tweede leerling herhaalt het antwoord in eigen woorden.
-->

---
layout: statement
---

# Acht leerlingen: uren geoefend, cijfer gehaald

Teken op je werkblad de lijn die het best past.

<!--
ONTDEKKEN (0:04 tot 0:07). Opdracht 1 op het werkblad: de acht punten staan op het raster. Linialen erbij.
De klas tekent twee minuten en vergelijkt daarna één minuut met de buurman of buurvrouw: wiens lijn past beter? Hoe weet je dat?
Ik zeg nog niets over fout, kwadraten of a en b. Ik loop rond en kijk welke lijnen steil zijn, welke vlak.
Ook op het werkblad: wat haalt iemand die 5,5 uur oefent? (opdracht 1b)
-->

---

# Welke lijn past het best?

<LijnPassen />

<!--
ONTDEKKEN (0:07 tot 0:11). Bedien deze slide in het venster dat de klas ziet. De knoppen a en b zijn de twee getallen die een lijn vastleggen.
Stap 1, zonder getallen: de klas geeft aanwijzingen. "Steiler? Hoger?" Ik draai tot ze tevreden zijn. Dan laat ik een tweetal dat het er niet mee eens is een tweede lijn instellen. Ik vraag: "Welke is beter, en hoe weet je dat?"
Stap 2: vink "Toon afstanden" aan. "Wat zie je? Hoe lang zijn de streepjes?" Leerlingen zeggen: tel de lengtes op.
Stap 3: vink "Toon totale fout" aan. Ik zeg: "Dit getal telt per punt het kwadraat van de afstand. Waarom een kwadraat? Dat doen we zo meteen." Ik bewaar een paar lijnen.
Het spel: leerlingen lezen a en b van hun eigen lijn af (a is de stijging per uur, b het cijfer bij nul uur) en roepen die. Ik voer ze in en bewaar de lijn. Wie komt onder 3?
De klas let op het getal van de totale fout. Een leerling legt uit waarom een lijn een lager getal heeft dan een andere.
Ik verklap niet wat de laagste fout is (voor mij: 2,16 bij a = 0,7 en b = 2,7). De klas mag zoeken. Bij de volgende slide zeg ik waar ze mee bezig waren.
-->

---
layout: statement
build: words
---

# Beter betekent: <Marker>kleinere fout</Marker>

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking in één zin, net door de klas gevonden: een lijn is beter als de totale fout kleiner is.
Ik vraag een leerling om in eigen woorden te zeggen wat "fout" hier was: hoe ver de punten van de lijn af zitten.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Berekenen: de fout van een lijn
- Uitleggen: wat leren hier betekent
- Voorspellen: een cijfer met het model

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen pas na het spel: de klas heeft de kern net zelf gevonden.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: elke app die iets "leert", van aanbevelingen tot spraakherkenning, doet dit in het groot: knoppen zoeken waarbij de fout klein is. Als je dit snapt, is de rest geen magie meer.
-->

---

# Een model is een lijn met twee knoppen

`voorspeld cijfer = a · uren + b`

- a: hoeveel het cijfer stijgt per uur
- b: het cijfer bij nul uur

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw idee: de lijn als model met twee knoppen.
"Dit is ons model: een regeltje dat uit uren een cijfer maakt. De computer kent a en b niet vooraf. Dat zijn de knoppen waaraan we draaien." Dit kennen ze uit wiskunde: y = ax + b.
Hier nog niets over fout of leren. Het gaat alleen om dit: met a en b kun je voor elke waarde van uren een voorspelling maken.
Voorbeeld hardop: a = 0,5 en b = 2. Voor 4 uur: 0,5 maal 4 is 2, plus 2 is 4.
CONTROLE 1 (wisbordje): "Zijn de acht stippen in de grafiek het model, ja of nee?" (Nee: de stippen zijn voorbeelden, de lijn is het model.)
CONTROLE 2 (wisbordje): "Is het aantal uren een knop van het model, ja of nee?" (Nee: a en b zijn de knoppen, uren is de invoer.)
-->

---
clicks: 1
---

# a = 0,5 en b = 2. Welk cijfer voor 6 uur?

<Keuze :opties="['2,5', '3,5', '5', '8']" :goed="2" />

<!--
CONTROLE 3 (0:15 tot 0:16). Iedereen houdt het wisbordje tegelijk omhoog.
Goed: C. 0,5 maal 6 is 3, plus 2 is 5.
Wie D kiest, vergeet a en telt alleen 6 + 2. Wie B kiest, rekent met 3 uur in plaats van 6.
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord (a = 2, b = 1, voor 3 uur: 7) voordat ik verderga.
-->

---
clicks: 10
---

# Zo reken je de fout van één lijn uit

<FoutSpoor />

<!--
VOORDOEN, hardop denken (0:16 tot 0:22). Eén klik per denkstap. Ik lees mijn gedachte voor en vul aan. Lijn: a = 0,5 en b = 3. Begin zonder klik: de acht punten.
Klik 1: "Mijn lijn. Voor 1 uur voorspelt hij 0,5 maal 1 plus 3: 3,5."
Klik 2: "Punt 1: de lijn zegt 3,5, het echte cijfer is 3,5. Verschil nul, kwadraat nul. Dit punt zit er precies op."
Klik 3: "Punt 2: de lijn zegt 4,0, echt 4,5. Lijn min echt is min 0,5. Ik kwadrateer: 0,25."
Klik 4 en 5: "Hetzelfde recept: lijn min echt, dan kwadrateren." Vanaf klik 4 laat ik de klas het verschil en het kwadraat zeggen.
Klik 6: "Punt 5: lijn 5,5, echt 6,5: verschil min 1, kwadraat 1." Klik 7: "Punt 6 zit er precies op: nul."
Klik 8 en 9: de punten die er het verst naast zitten, verschil min 1,5, kwadraat 2,25 elk.
Klik 10: "Alles bij elkaar: 7,0. Dat getal is de fout van deze lijn."
Het recept blijft in drie woorden: lijn min echt, kwadraat, optellen. Ik zeg erbij dat een negatief verschil betekent: de lijn zit onder het punt.
-->

---
clicks: 1
---

# Alle verschillen tellen op tot 0

<div class="i22-vlak" style="display: flex; gap: 20px; align-items: flex-start">
<LijnPassen :a0="0" :b0="5.875" vast />
<div style="font-size: 24px; max-width: 360px">Een vlakke lijn. Is dit een goede lijn?</div>
</div>

<Keuze :opties="['Ja, de som is 0', 'Nee, plus en min heffen elkaar op', 'Ja, hij ligt in het midden', 'Nee, een lijn moet schuin']" :goed="1" />

<style>
.i22-vlak :deep(.lp-plot) { width: 300px !important; }
</style>

<!--
CONTROLE 4 (0:22 tot 0:23). Waarom kwadrateren we? Ik vraag eerst: "Als ik de verschillen gewoon optel, krijg ik hier 0. Is dit een goede lijn?"
Goed: B. De punten boven de lijn tellen min, de punten eronder tellen plus, en samen is het nul. Een kwadraat is nooit negatief, dus alle afwijkingen tellen mee, en grote missers wegen zwaarder.
Wie A kiest, vertrouwt het getal blind. Wie C kiest, ziet wel dat de lijn in het midden ligt, maar niet dat een som van 0 niets zegt over de fout. Wie D kiest, verwart het met de vorm van de lijn: het gaat om het optellen, niet om schuin of vlak.
Ik zeg erbij: de fout van deze vlakke lijn is 22,875, veel groter dan 7,0.
-->

---
clicks: 1
---

# Samen: de totale fout van deze lijn

Lijn: voorspeld = 1 · uren + 1

| uur | lijn | echt | verschil | kwadraat |
| --- | --- | --- | --- | --- |
| 1 | 2 | 2 | 0 | 0 |
| 2 | 3 | 5 | | |
| 3 | 4 | 5 | | |

<Keuze :opties="['−3', '3', '5', '9']" :goed="2" />

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:23 tot 0:28). Werkblad opdracht 2: drie punten, één lijn.
Ik doe: punt 1 staat er al, ik zeg hardop: "Lijn min echt is 2 min 2, nul. Kwadraat nul."
Wij doen: punt 2 samen op wisbordjes; ik help met een vraag ("Wat zegt de lijn bij 2 uur, en wat was het echte cijfer?"), niet met het antwoord (3 min 5 is min 2, kwadraat 4).
Jij doet: punt 3 alleen op je werkblad (één minuut). Dan schrijft iedereen de totale fout op het wisbordje en daarna klik ik.
Goed: C (0 + 4 + 1 = 5). Wie −3 kiest, telt de verschillen op zonder te kwadrateren (0, −2, −1). Wie 3 kiest, telt de afstanden op zonder te kwadrateren. Wie 9 kiest, kwadrateert het totaal van de verschillen: (−3) in het kwadraat.
Heeft minder dan 80% het goed, dan doe ik punt 3 samen op het bord en kort ik opdracht 3 van het werkblad in.
-->

---
clicks: 9
---

# De computer probeert alle lijnen

<ZoekSpoor />

<!--
UITLEG stap 2 (0:28 tot 0:31). Eén nieuw idee: leren is zoeken naar de knopstand met de kleinste fout.
Eerst voorspellen: "Hoeveel lijnen denk je dat de computer probeert? Tien? Honderd? Duizend?" De klas mag gokken, dan klik ik.
Hardop: "Begin: a is 0 en b is 0. De fout is bijna 300." Klik 1: "Alle waarden van b bij a = 0 geprobeerd, de beste is b = 5,9."
Klik 2 tot 8: telkens een nieuwe a, de beste lijn tot nu toe past steeds beter bij de punten. Het getal "kleinste fout" zakt.
Klik 9: "In totaal 1281 lijnen. Na a = 0,7 vond hij niets beters meer: a = 0,7, b = 2,7, fout 2,16." Dat is wat jullie net met de hand zochten.
De klas let op het getal "kleinste fout": het zakt. Een leerling legt uit waarom de beste lijn steeds beter bij de punten past.
Ik zeg: "Dit heet het model trainen. Het model leert niet door na te denken, maar door te proberen en de beste knopstand te onthouden."
-->

---
class: code-compact
---

# De fout als functie

```python
uren = [1, 2, 3, 4, 5, 6, 7, 8]
cijfers = [3.5, 4.5, 4.0, 6.0, 6.5, 6.0, 8.0, 8.5]

def fout(a, b):
    totaal = 0
    for i in range(len(uren)):
        voorspeld = a * uren[i] + b
        totaal = totaal + (voorspeld - cijfers[i]) ** 2
    return totaal
```

<!--
UITLEG (0:31 tot 0:32). Geen nieuw idee, alleen dezelfde berekening in code. Ik vraag steeds: "Welke stap van het bord is dit?"
Ik loop de code regel voor regel na en zeg de waarden hardop: bij fout(0.5, 3) is i eerst 0, uren[0] is 1, voorspeld is 0,5 maal 1 plus 3 is 3,5, en totaal wordt 0 plus 3,5 min 3,5 in het kwadraat, dus 0. Haakt iemand af, dan ga ik terug naar de tabel op slide 9.
Het totaal begint bij 0 (zoals in de ophaalvraag). Lijn min echt is hier voorspeld min cijfers[i]. Dan kwadrateren en erbij optellen.
fout(0.5, 3) geeft 7.0, precies wat we net op het bord vonden. Bij kommagetallen schrijft Python een punt, geen komma.
-->

---
class: code-compact
---

# De computer probeert alle knopstanden

```python {all|1|2-3|4-6|7-10}
beste_fout = 1000000
for a10 in range(0, 21):
    for b10 in range(0, 61):
        a = a10 / 10
        b = b10 / 10
        f = fout(a, b)
        if f < beste_fout:
            beste_fout = f
            beste_a = a
            beste_b = b
```

<!--
UITLEG (0:32 tot 0:34). Eén nieuw ding: een lus in een lus. De binnenste lus doet alle 61 waarden van b voor elke waarde van a.
Per klik: eerst "begin met een enorme fout, zodat de eerste lijn altijd beter is". Dan "a loopt van 0 tot 2 in stapjes van 0,1; voor elke a loopt b van 0 tot 6". We tellen in hele getallen (a10 en b10) en delen door 10: dat voorkomt rare afrondingen.
Dan: de lijn proberen. Laatste klik: is het beter dan alles tot nu toe? Dan onthoudt het programma de fout en de knopstand.
Dit is dezelfde zoektocht als in de animatie.
-->

---
clicks: 1
---

# Hoe vaak roept deze code fout(a, b) aan?

`a10`: 0 tot en met 20. `b10`: 0 tot en met 60.

<Keuze :opties="['21', '61', '82', '1281']" :goed="3" />

<!--
CONTROLE 6 (0:34 tot 0:35). Iedereen antwoordt op het wisbordje. Goed: D. De binnenste lus draait 61 keer voor elk van de 21 waarden van a: 21 maal 61 is 1281.
Wie C kiest, telt 21 + 61 op: de lussen staan in elkaar, niet achter elkaar. Wie A of B kiest, ziet maar één lus.
Dit is ook het antwoord op "wat is trainen": 1281 keer een fout uitrekenen en de beste onthouden (doel 2).
Heeft minder dan 80% het goed, dan loop ik de eerste twee waarden van a op het bord door (a10 = 0: 61 keer b10, a10 = 1: 61 keer b10).
-->

---
clicks: 1
---

# Dit model is getraind. Welk cijfer voor 6 uur?

De computer zocht zelf de beste knoppen bij de acht leerlingen: `a = 0,7` en `b = 2,7`

<Keuze :opties="['6,9', '4,2', '8,7', '1,9']" :goed="0" />

<!--
CONTROLE 7 (0:35 tot 0:37). Het getrainde model gebruiken (doel 3). Goed: A. 0,7 maal 6 is 4,2, plus 2,7 is 6,9.
Wie B kiest, vergeet b. Wie C kiest, vergeet a (6 plus 2,7). Wie D kiest, vermenigvuldigt 0,7 met 2,7.
Ik waarschuw mondeling: bij 14 uur geeft het model 12,5. Dat is geen cijfer meer: het model kent alleen uren tussen 1 en 8.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: opdracht 3, dan 4
- Vwo: opdracht 3, dan 5
- Alleen, de eerste twee minuten zonder hulp
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 6. Ik kijk mee.

</div>

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 5 en 6 goed gingen. Anders doe ik eerst opdracht 3a klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij een controle een fout had, werkt eerst met mij aan opdracht 3a. Daarna loop ik rond en vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 6 (Python) heeft een computer nodig en is huiswerk, tenzij iemand snel klaar is.
-->

---

# Wat neem je mee uit deze les?

1. Bereken de fout van de lijn
2. Wat betekent leren hier?
3. Welk cijfer voorspelt het model voor 4 uur?

Lijn: voorspeld = 2 · uren, punten (1, 3) en (2, 3). Model: a = 0,7 en b = 2,7.

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. Voorspeld 2 en 4; verschillen −1 en 1; kwadraten 1 en 1; fout 2 (doel 1). 2. De knoppen a en b zo zetten dat de fout zo klein mogelijk is, door veel te proberen (doel 2). 3. 0,7 maal 4 is 2,8, plus 2,7 is 5,5 (doel 3).
Na de les noteer ik per antwoord het percentage. Ik sorteer de briefjes op vraag 1. Is minder dan 80% goed, dan begin ik I2.3 met één rekenvoorbeeld van de fout.
-->

---
layout: end
---

# Twee knoppen. Wat als het er duizend zijn?

Volgende les: een neuraal netwerk van binnen

<!--
AFSLUITING (0:49). Vooruitblik op I2.3: een lijn heeft twee knoppen. Een neuraal netwerk heeft er veel meer, en dezelfde gedachte: draai aan de knoppen tot de fout klein is. Hoe ziet zo'n netwerk eruit van binnen? Daar gaat de volgende les over.
-->
