---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.6 Meer keuzes met elif, and, or en not"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Meer keuzes met elif, and, or en not

Meer dan twee wegen: hoe kiest Python?

<!--
VOORAF. Les D1.6. Vorige les: keuzes maken met if en else (D1.5). Volgende les: herhalen met while (D1.7).
Klaarleggen: wisbordjes en stiften, werkblad D1.6 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
Deze les behandelt elif, and en or. not en een if in een if staan op het werkblad (opdracht 5 en 6), niet in de uitleg. Het lesplan zegt waarom.
-->

---
clicks: 1
---

# Je typt 12. Wat print dit programma?

```python
leeftijd = int(input("Leeftijd? "))
if leeftijd < 12:
    print("kind")
else:
    print("geen kind")
```

<Keuze :opties="['kind', 'geen kind', 'kind en geen kind', 'niets']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.5: if en else, en de grens van een vergelijking.
Iedereen schrijft een letter en houdt hem op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is B: 12 < 12 is False, dus het blok onder else draait.
Wie A kiest, leest < als <=. Wie C kiest, denkt dat beide blokken draaien. Wie D kiest, denkt dat het programma stopt bij False.
Vervolgvraag, mondeling: "Hoeveel wegen heeft dit programma?" Twee. "Vandaag hebben we er meer nodig."
Ophaalvraag uit S.2, mondeling, beurt willekeurig: "Bij de robot merkte de robot een fout in je stappenplan niet op. Wat gebeurt er als je twee opdrachten in de verkeerde volgorde zet?" Hij voert ze in die volgorde uit. Ik heb dat straks nodig bij slide 9.
-->

---

# Dit programma verkoopt kaartjes. Waar gaat het mis?

```python
leeftijd = int(input("Leeftijd? "))
if leeftijd < 12:
    print("5 euro")
if leeftijd < 18:
    print("8 euro")
if leeftijd >= 18:
    print("12 euro")
```

Test in tweetallen met 30, 15 en 8. Schrijf op wat er op het scherm komt.

<!--
ONTDEKKEN (0:03 tot 0:06). De bioscoop van de vooruitblik: onder de 12 betaal je 5 euro, van 12 tot en met 17 betaal je 8 euro, vanaf 18 betaal je 12 euro.
In tweetallen, op het wisbordje, zonder computer: voer het programma met de hand uit voor 30, 15 en 8.
Na twee minuten: bordjes omhoog voor 8. Goed: er komen twee regels, "5 euro" en "8 euro". Een kind van 8 krijgt twee prijzen.
Ik vraag: "Waarom gaat het bij 30 en 15 wel goed?" en "Hoe zou jij dit oplossen?" Ik schrijf de voorstellen op het bord. Ik luister naar: "hij moet stoppen als er een klopt".
Ik noem nog geen elif.
-->

---
clicks: 10
---

# Langs hoeveel vragen komt de 8?

<script setup>
const code = `leeftijd = int(input("Leeftijd? "))
if leeftijd < 12:
    print("5 euro")
if leeftijd < 18:
    print("8 euro")
if leeftijd >= 18:
    print("12 euro")`
const poorten = [
  { op: '<', grens: 12, uit: '5 euro', regel: 2, uitRegel: 3 },
  { op: '<', grens: 18, uit: '8 euro', regel: 4, uitRegel: 5 },
  { op: '>=', grens: 18, uit: '12 euro', regel: 6, uitRegel: 7 },
]
</script>

<Sorteerder :code="code" variabele="leeftijd" soort="los" :waarden="[30, 8]" :poorten="poorten" />

<!--
ONTDEKKEN (0:06 tot 0:08). Wat de tweetallen net met de hand deden, nu als beeld: de leeftijd is een munt die langs de vragen naar beneden valt.
Klik 1 tot en met 5: de munt 30. Hij komt langs alle drie de vragen. Alleen de laatste is True: één regel uitvoer.
Klik 6 tot en met 10: de munt 8. Eerst voorspellen: "Langs hoeveel vragen komt de 8?" Alle drie. Bij de eerste twee is het antwoord True: twee regels uitvoer.
De klas let op bij welke vragen de munt True krijgt en hoeveel regels er op het scherm komen. Een leerling verklaart waarom de 8 twee regels geeft.
Vraag: "Welke vraag had Python voor de 8 niet meer hoeven stellen?" De tweede en de derde: na de eerste True was het antwoord er al.
-->

---
layout: statement
build: words
---

# Stop bij de <Marker>eerste</Marker> True

<!--
ONTDEKKEN (0:08 tot 0:09). De oplossing van de klas in één zin. Elke losse if stelt zijn eigen vraag, ook als een eerdere al True was.
Wat we willen: een keten van vragen, waarin Python stopt bij de eerste die True is.
Nu de naam: dat doe je met elif. Dat is kort voor "else if": anders, als.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Voorspellen welk blok draait, en waarom
- De uitkomst van and en or bepalen
- Een voorwaarde met and of or schrijven

</Stagger>

<!--
DOELEN (0:09 tot 0:10). De doelen komen na de fout met de kaartjes: de leerlingen hebben dan zelf gezien waarom losse ifs niet genoeg zijn.
Waarom dit ertoe doet: echte regels hebben bijna nooit maar twee uitkomsten of maar één voorwaarde. Een cijfer is onvoldoende, voldoende of goed. Je mag naar binnen als je oud genoeg bent en een kaartje hebt.
-->

---
clicks: 11
---

# Met elif stopt de munt bij de eerste True

<script setup>
const code = `leeftijd = int(input("Leeftijd? "))
if leeftijd < 12:
    print("5 euro")
elif leeftijd < 18:
    print("8 euro")
else:
    print("12 euro")`
const poorten = [
  { op: '<', grens: 12, uit: '5 euro', regel: 2, uitRegel: 3 },
  { op: '<', grens: 18, uit: '8 euro', regel: 4, uitRegel: 5 },
  { anders: true, uit: '12 euro', regel: 6, uitRegel: 7 },
]
</script>

<Sorteerder :code="code" variabele="leeftijd" soort="elif" :waarden="[8, 15, 30]" :poorten="poorten" />

<!--
UITLEG stap 1 en VOORDOEN (0:10 tot 0:14). Eén nieuw idee: if, elif en else vormen samen één keten. Python stelt de vragen van boven naar beneden en stopt bij de eerste die True is. Er draait altijd precies één blok.
Ik wijs eerst aan wat er veranderd is: de tweede if is elif geworden, de derde is else geworden. elif heeft een eigen voorwaarde, else niet.
Bij elke munt stel ik twee vragen: "Wat is de volgende vraag?" en "True of False? Bij True stop ik, bij False ga ik door." Vanaf klik 5 zegt de klas ze mee.
Klik 1: "Ik typ 8. In het vakje leeftijd zit 8."
Klik 2: "Wat is de eerste vraag? Is 8 kleiner dan 12?"
Klik 3: "True. Ik stop: '5 euro'. De rest van de keten stelt Python niet eens."
Klik 4: "Opnieuw, nu typ ik 15."
Klik 5: "Is 15 kleiner dan 12?"
Klik 6: "False, dus ik ga door. Is 15 kleiner dan 18?"
Klik 7: "True: '8 euro'. Hier kom ik alleen als de eerste vraag False was."
Klik 8: "Nu 30."
Klik 9: "Is 30 kleiner dan 12?"
Klik 10: "False, door. Is 30 kleiner dan 18?"
Klik 11: "Weer False, en er zijn geen vragen meer. Dan draait het blok onder else: '12 euro'."
Voor de laatste klik van elke munt voorspelt de klas: in welk bakje? De klas let op welke vragen nog gesteld worden na de eerste True. Een leerling verklaart waarom de munt 15 niet in het eerste bakje komt.
Bij 15: de vraag "is 15 < 18" wordt alleen gesteld omdat de eerste vraag False was. In het tweede bakje komt dus alleen wie 12 of ouder is. Dat hoef je niet op te schrijven: de keten regelt het.
-->

---
clicks: 1
---

# Je typt 9. Wat print dit programma?

```python
cijfer = float(input("Cijfer? "))
if cijfer >= 8:
    print("goed")
elif cijfer >= 5.5:
    print("voldoende")
else:
    print("onvoldoende")
```

<Keuze :opties="['goed', 'goed en voldoende', 'voldoende', 'alle drie']" :goed="0" />

<!--
CONTROLE 1 (0:14 tot 0:16). Wisbordjes, tegelijk omhoog.
Goed is A. 9 >= 8 is True: het eerste blok draait en de rest van de keten wordt overgeslagen. Dat 9 ook groter is dan 5.5 doet er niet meer toe.
Wie B kiest, leest de elif als een losse if: de fout van de kaartjes. Terug naar de vorige slide, de munt 8.
Wie C kiest, zoekt de laatste vraag die klopt in plaats van de eerste. Wie D kiest, denkt dat else altijd draait.
Heeft minder dan 80% het goed, dan teken ik de keten als muntsorteerder op het bord, eerst met 9 en daarna met 6 als munt.
-->

---
clicks: 3
---

# Schrijf op: wat betaalt een kind van 8 nu?

<script setup>
const code = `leeftijd = int(input("Leeftijd? "))
if leeftijd < 18:
    print("8 euro")
elif leeftijd < 12:
    print("5 euro")
else:
    print("12 euro")`
const poorten = [
  { op: '<', grens: 18, uit: '8 euro', regel: 2, uitRegel: 3 },
  { op: '<', grens: 12, uit: '5 euro', regel: 4, uitRegel: 5 },
  { anders: true, uit: '12 euro', regel: 6, uitRegel: 7 },
]
</script>

<Sorteerder :code="code" variabele="leeftijd" soort="elif" :waarden="[8]" :poorten="poorten" />

<!--
UITLEG stap 2 en CONTROLE 2 (0:16 tot 0:19). Eén nieuw idee: de volgorde van de vragen doet ertoe. Iemand heeft de eerste twee vragen omgewisseld.
Eerst op het wisbordje: "Wat betaalt een kind van 8?" Tegelijk omhoog. Dan pas klikken.
Goed: 8 euro. De eerste vraag (8 < 18) is al True. De vraag "is 8 < 12" wordt nooit gesteld.
Wie 5 euro schrijft, zoekt de vraag die het best past. Python zoekt niet de beste, maar de eerste die True is.
Vervolgvraag: "Voor welke leeftijd komt de munt in het bakje van 5 euro?" Voor geen enkele: wie jonger is dan 12, is ook jonger dan 18. Dat blok kan nooit draaien.
Vuistregel: zet de strengste vraag bovenaan.
Pas hem meteen toe op het wisbordje: "Als cijfer >= 5.5 boven cijfer >= 8 staat, wat print 9 dan?" (voldoende, dus >= 8 moet bovenaan).
-->

---
clicks: 5
---

# Wie mag de zaal in?

Je mag naar binnen als je 16 of ouder bent en een kaartje hebt. Schrijf per rij ja of nee op.

<script setup>
const code = 'leeftijd >= 16 and kaartje == "ja"'
</script>

<Waarheid soort="and" a="16 of ouder?" b="kaartje?" uit="naar binnen?" :code="code" regel="Alleen True als allebei True zijn." />

<!--
ONTDEKKEN en UITLEG stap 3, CONTROLE 3 (0:19 tot 0:22). Een nieuwe regel, met twee voorwaarden in één zin. Zonder computer.
Vier bezoekers, één per rij. Per rij schrijft iedereen ja of nee op het wisbordje, tegelijk omhoog, dan klik ik.
Na klik 4 vraag ik: "Wanneer is het antwoord ja?" Alleen als allebei ja zijn. Eén nee is genoeg om buiten te blijven.
Klik 5: nu pas de naam. Het woord "en" uit de regel heet in Python and. Links en rechts van and staat een hele vergelijking.
Pas het meteen toe op het wisbordje: "Een leerling is 16 en heeft geen kaartje: True of False?" (False).
Heeft minder dan 80% rij 2 of 3 goed, dan lees ik de regel nog een keer voor, met nadruk op "en".
-->

---
clicks: 5
---

# Wie krijgt er korting?

Je krijgt korting met een schoolpas of met een kortingsbon. Schrijf per rij ja of nee op.

<script setup>
const code = 'pas == "ja" or bon == "ja"'
</script>

<Waarheid soort="or" a="schoolpas?" b="kortingsbon?" uit="korting?" :code="code" regel="True als er minstens één True is." />

<!--
ONTDEKKEN en UITLEG stap 4, CONTROLE 4 (0:22 tot 0:25). Dezelfde vier gevallen, een andere regel.
Per rij: wisbordje, tegelijk omhoog, klikken. Rij 1 is de interessante: wie een pas en een bon heeft, krijgt ook korting. Niet twee keer, wel korting.
Na klik 4: "Wanneer is het antwoord nee?" Alleen als allebei nee zijn.
Klik 5: het woord "of" heet in Python or. Vergelijk met de vorige slide: bij and is er één rij ja, bij or is er één rij nee.
Wie bij rij 1 nee schrijft, leest "of" als "het een of het ander, niet allebei". In Python telt allebei ook.
-->

---
clicks: 4
---

# Links en rechts van and staat een hele vergelijking

<script setup>
const code = `leeftijd = int(input("Leeftijd? "))
kaartje = input("Kaartje? ")
if leeftijd >= 16 and kaartje == "ja":
    print("Loop maar door.")
else:
    print("Helaas.")`
const stappen = [
  { regel: 1, uit: 'Leeftijd?', in: '17', vars: { leeftijd: 17 }, zeg: 'Ik typ 17.' },
  { regel: 2, uit: 'Kaartje?', in: 'nee', vars: { kaartje: '"nee"' }, zeg: 'Ik typ nee. Dat blijft tekst.' },
  { regel: 3, zeg: 'Links: 17 >= 16 is True. Rechts: "nee" == "ja" is False. True and False is False.' },
  { regel: 6, uit: 'Helaas.', zeg: 'De hele voorwaarde is False: het blok onder else draait.' },
]
</script>

<CodeSpoor :code="code" :stappen="stappen" />

<style>
.cs { grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr); gap: 14px 24px; }
.cs-code { font-size: 17px; }
</style>

<!--
VOORDOEN (0:25 tot 0:28). De regel van de zaal als programma. Eén klik per denkstap, de zinnen staan op de slide.
Bij klik 3 reken ik in drie stappen: eerst links, dan rechts, dan pas and. Ik schrijf op het bord: True and False, daaronder False.
De voorwaarde is één expressie. Python rekent hem uit tot één waarde, True of False, net als een som in D1.4. Daarna pas kiest de if.
Let op de valkuil: je schrijft niet leeftijd >= 16 and "ja". Aan beide kanten moet een hele vergelijking staan.
Vraag na klik 4: "Wat moet ik typen om wel binnen te komen?" 16 of hoger, en ja.
CONTROLE 5, wisbordje: "Is leeftijd >= 16 and "ja" een goede voorwaarde, ja of nee?" (nee: rechts van and staat geen hele vergelijking, het moet kaartje == "ja" zijn).
-->

---
clicks: 1
---

# In x zit 7. Welke voorwaarde is True?

<Keuze :opties="['<code>x &gt; 5 and x &gt; 10</code>', '<code>x &gt; 5 or x &gt; 10</code>', '<code>x &lt; 5 and x &lt; 10</code>', '<code>x &lt; 5 or x &gt; 10</code>']" :goed="1" />

<!--
CONTROLE 6 (0:28 tot 0:30). Wisbordjes, tegelijk omhoog.
Goed is B: links True, rechts False, en bij or is één True genoeg.
A is True and False: dat is False. Wie A kiest, kijkt alleen naar de linkerkant.
C is False and True: False. Wie C kiest, kijkt alleen naar de rechterkant.
D is False or False: False.
Heeft minder dan 80% het goed, dan schrijf ik bij A en B op het bord onder elke vergelijking True of False en pak ik de tabellen van slide 10 en 11 erbij.
-->

---
clicks: 1
---

# Samen: opdracht 1 op het werkblad

```python
temperatuur = int(input("Temperatuur? "))
if temperatuur < 0:
    print("vorst")
elif temperatuur < 15:
    print("koud")
elif temperatuur < 25:
    print("lekker")
else:
    print("warm")
```

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Zoek 1d op je werkblad. Wat komt er bij zaterdag en 19? Schrijf het op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 7 (0:30 tot 0:35). Op papier. Per vraag schrijft de leerling True, False of niet gesteld.
1a (invoer 20) vul ik op het bord in, de klas zegt voor: False, False, True, en dan stoppen. Uitvoer: lekker.
1b en 1c (invoer 5 en 25) in tweetallen. Bij 5 is de derde vraag niet gesteld.
1d is een ander programma, met or. Dat doen ze alleen, eerst alleen de rij met zaterdag en 19. De andere twee rijen komen bij het zelfstandig werken.
Dan klikken en op het wisbordje: de uitvoer van 1d bij zaterdag en 19. Goed: gesloten (False or True is True).
Wie open schrijft, leest or als and. Terug naar de tabel van slide 11.
Heeft minder dan 80% het goed, dan doen we 1d samen op het bord. Pas daarna werken ze zelfstandig.
-->

---

# Nu jij: werk verder op het werkblad

- Eerste twee minuten alleen: maak 1d af
- Havo: opdracht 2 en 3. Vwo: 3 en 5
- Vast? Lees een hint, dan je buur
- Klaar? Opdracht 4, daarna 6 en 8

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Thuis havo: 3c, 3d, 4 en 5. Thuis vwo: 4, 6 en 7.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 6 en 7 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 4, daarna 6 en 8).
Opdracht 3, 4a, 6 en 8 zijn op de computer. Bij opdracht 3 repareren ze het kaartjesprogramma met elif.
Na de eerste twee minuten ga ik naar wie controle 6 of 7 fout had: samen doen we opdracht 3a. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?".
Veel gezien: elif laten inspringen, een voorwaarde achter else zetten, en bij and of or maar aan één kant een vergelijking schrijven.
Iedereen vult eerst de laatste twee rijen van opdracht 1d in.
Huiswerk havo: 3c en 3d afmaken, opdracht 4 en 5, ongeveer 25 minuten. Huiswerk vwo: opdracht 4, 6 en 7, ongeveer 30 minuten.
not (opdracht 5) en een if in een if (opdracht 6) staan met uitleg op het werkblad. Bij binnenkomst van D1.7 liggen de antwoorden van opdracht 5 klaar; de leerlingen kijken zelf na.
-->

---
layout: default
class: cols-2-slide
---

# Laat zien wat je meeneemt

<div class="cols-2">
<div>

```python
if punten >= 20:
    print("goud")
elif punten >= 10:
    print("zilver")
else:
    print("brons")
```

</div>
<div>

1. In punten zit 25. Wat print het programma, en waarom maar één regel?
2. True of False: `3 > 5 or 3 < 4` en `3 > 5 and 3 < 4`
3. Schrijf de voorwaarde: jonger dan 12 of 65 of ouder
4. Wat snap je nog niet?

</div>
</div>

<!--
EXIT-TICKET (0:45 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) goud. De eerste vraag is True, de rest van de keten wordt overgeslagen. 2) True en False. 3) leeftijd < 12 or leeftijd >= 65.
Ik sorteer de briefjes na de les op vraag 3: dat bepaalt de start van D1.7, waar de voorwaarde van een while net zo werkt.
-->

---
layout: end
---

# En als iets tien keer moet?

Volgende les: herhalen met while

<!--
AFSLUITING, terwijl ik de briefjes ophaal. Vooruitblik op D1.7. Je programma kan nu kiezen, maar loopt nog steeds één keer van boven naar beneden. Een spel vraagt net zo lang door tot je het goed hebt. Daarvoor moet een programma een stuk kunnen herhalen.
-->
