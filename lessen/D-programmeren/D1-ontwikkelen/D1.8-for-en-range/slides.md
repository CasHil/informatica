---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.8 Herhalen met for en range"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Herhalen met for en range

Tellen met een lus: kan dat korter?

<!--
VOORAF. Les D1.8. Vorige les: herhalen met while (D1.7). Volgende les: practicum, lussen en keuzes in één spel (D1.9).
Klaarleggen: wisbordjes en stiften, werkblad D1.8 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Wat zet deze lus op het scherm?

```python
i = 0
while i < 3:
    print(i)
    i = i + 1
```

<Keuze :opties="['0 1 2', '1 2 3', '0 1 2 3', 'Het stopt nooit']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.7: de tellus met start, voorwaarde en stap.
Iedereen schrijft een letter en houdt hem op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is A. Wie B kiest, kijkt niet naar de start. Wie C kiest, leest < als "tot en met". Wie D kiest, ziet de stap op regel 4 niet.
Vervolgvraag, mondeling: "Wijs aan: de start, de voorwaarde, de stap." Regel 1, 2 en 4. Die drie heb ik zo nodig.
Ophaalvraag uit S.2, mondeling, beurt willekeurig: "In S.2 stond bij het vierkant herhaal 4 keer in plaats van een rij losse regels. Hoe vaak werd het blok uitgevoerd?" Vier keer. Dat is straks range(4).
-->

---
clicks: 1
---

# Gok en schrijf op: wat print dit programma?

```python
for i in range(5):
    print(i)
```

<div v-click>

```text
0
1
2
3
4
```

</div>

<!--
ONTDEKKEN (0:03 tot 0:05). Dit hebben ze nog nooit gezien. Dat is de bedoeling.
"Je kent for niet en je kent range niet. Gok toch. Schrijf op je wisbordje wat er op het scherm komt." CONTROLE 1, zonder norm.
Ik verwacht vooral "1 2 3 4 5", ook "5" en "0 1 2 3 4 5". Ik turf de antwoorden op het bord.
Dan klikken. De klas let op het eerste en het laatste getal. Drie verrassingen, laat de klas ze zelf noemen: het begint bij 0, de 5 komt er niet in voor, en toch zijn het 5 getallen.
Ik leg nog niets uit. "Je kent een programma dat precies dit doet."
-->

---
class: cols-2-slide
---

# Welke regels van links doet range voor je?

<div class="cols-2">
<div>

```python
i = 0
while i < 5:
    print(i)
    i = i + 1
```

</div>
<div>

```python
for i in range(5):
    print(i)
```

</div>
</div>

Beide programma's printen 0 tot en met 4. Overleg met je buur.

<!--
ONTDEKKEN (0:05 tot 0:08). Links de tellus van vorige les, rechts het nieuwe programma. De uitvoer is gelijk.
Tweetallen, één minuut: "Links staan vier regels, rechts twee. Welke regels van links hoef je rechts niet meer te typen? Waar zijn ze gebleven?"
Laat een leerling aanwijzen: de start (i = 0), de voorwaarde (i < 5) en de stap (i = i + 1). Alleen print(i) is over.
"Waar staat de 5 van links in het rechter programma?" Tussen de haakjes van range. "En de 0 en de + 1?" Die staan nergens: dat doet range uit zichzelf.
Een leerling verklaart waarom de 5 niet geprint wordt: links staat i < 5.
-->

---
layout: statement
build: words
---

# Eén regel doet het werk van <Marker>drie</Marker>

<!--
ONTDEKKEN (0:08 tot 0:09). De ontdekking in één zin. Nu de namen.
Deze lus heet een for-lus. range(5) levert de getallen één voor één aan, en i krijgt elke ronde het volgende getal.
Je kunt de stap niet meer vergeten: een for-lus met range stopt altijd.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Je voorspelt de getallen van een range
- Je kiest tussen for en while
- Je volgt een totaal per ronde

</Stagger>

<!--
DOELEN (0:09 tot 0:10). De doelen komen na de ontdekking: de leerlingen hebben dan zelf gezien dat range drie regels vervangt.
Waarom dit ertoe doet: de meeste lussen weten vooraf hoe vaak ze moeten lopen: tien vragen, twaalf maanden, elke leerling van de klas. Daarvoor is for korter en veiliger. En met een totaal in een lus tel je scores op en reken je gemiddelden uit.
-->

---
clicks: 6
---

# range(5) begint bij 0 en stopt vóór 5

<Getallenlijn :stop="5" />

<!--
UITLEG stap 1 (0:10 tot 0:13). Eén nieuw idee: range(n) levert n getallen, van 0 tot en met n - 1. De stop doet niet mee.
Het beeld: een dichte stip is een getal dat eruit komt. Het open rondje is de stop.
Klik 1 tot en met 5: per klik één getal. De klas zegt het getal hardop voordat ik klik.
Klik 6: het volgende getal zou 5 zijn. Dat is de stop, en die doet niet mee.
"Hoeveel getallen zijn het?" 5. Het getal tussen de haakjes is dus het aantal rondes.
Waarom bij 0? Computers tellen vanaf 0. Bij lijsten (D1.13) komt dat heel goed uit. Nu alleen: zo is het.
-->

---
clicks: 1
---

# Hoe vaak komt Hoi op het scherm?

```python
for i in range(4):
    print("Hoi")
```

<Keuze :opties="['3 keer', '4 keer', '5 keer', 'Geen enkele keer']" :goed="1" />

<!--
CONTROLE 2 (0:13 tot 0:15). Wisbordjes, tegelijk omhoog.
Goed is B. range(4) levert 0, 1, 2, 3: vier getallen, dus vier rondes. In het blok hoef je i niet te gebruiken.
Wie A kiest, telt 1, 2, 3 en laat de stop weg. Wie C kiest, telt 0 tot en met 4.
Wie D kiest, denkt dat er niets gebeurt omdat i niet geprint wordt.
Heeft minder dan 80% het goed, dan ga ik terug naar de getallenlijn, tel de dichte stippen.
-->

---
clicks: 6
---

# Met twee getallen kies je zelf de start

<Getallenlijn :start="2" :stop="7" />

<!--
UITLEG stap 2 (0:15 tot 0:18). Eén nieuw idee: range(start, stop). Hetzelfde plaatje, de dichte stip schuift op.
Eerst voorspellen op het wisbordje: "Welke getallen levert range(2, 7)?" Dan klikken.
Klik 1 tot en met 5: 2, 3, 4, 5, 6. Klik 6: 7 is de stop en doet niet mee. De klas let op de dichte stip en het open rondje. Een leerling verklaart waarom 7 niet meedoet.
Op het wisbordje: "Hoe schrijf je 1 tot en met 10 met range?" (range(1, 11)). Bij stap 1 is de stop één verder dan het laatste getal dat je wilt. "Wil ik de 7 erbij, dan is de stop 8."
"Hoeveel getallen levert range(2, 7)?" 5: stop min start.
-->

---
clicks: 4
---

# Het derde getal is de stap

<Getallenlijn :start="1" :stop="10" :stap="3" />

<!--
UITLEG stap 3 (0:18 tot 0:21). Eén nieuw idee: range(start, stop, stap). De boogjes laten de stap zien.
Eerst voorspellen op het wisbordje: "Welke getallen levert range(1, 10, 3)?" Dan klikken.
Klik 1, 2, 3: 1, 4, 7. Klik 4: het volgende zou 10 zijn, en dat is de stop. De klas let op de boogjes. Een leerling verklaart waarom de 10 ontbreekt.
Ik wijs terug naar vorige les: start, voorwaarde, stap. Het zijn dezelfde drie onderdelen, nu op één regel.
Nog niet: een negatieve stap (aftellen). Die staat in opdracht 6 voor vwo. Vraagt iemand ernaar, dan laat ik het op de slide na de volgende zien.
-->

---
clicks: 1
---

# Welke range levert 2, 4, 6, 8?

<Keuze :opties="['range(2, 8, 2)', 'range(2, 10, 2)', 'range(2, 9)', 'range(8, 2)']" :goed="1" />

<!--
CONTROLE 3 (0:21 tot 0:23). Wisbordjes, tegelijk omhoog.
Goed is B. De stop moet voorbij de 8 liggen, anders doet de 8 niet mee.
Wie A kiest, vergeet dat de stop niet meedoet: dat levert 2, 4, 6.
Wie C kiest, vergeet de stap: dat levert 2 tot en met 8.
Wie D kiest, denkt dat het tweede getal de stap is: dat levert niets.
Zegt iemand range(2, 9, 2)? Ook goed: de stop moet voorbij de 8 liggen.
Op de volgende slide stel ik de antwoorden in en laat ik zien wat ze opleveren.
-->

---

# Probeer het uit: wat levert deze range?

<Getallenlijn vrij :start="2" :stop="8" :stap="2" :tot="20" />

<!--
CONTROLE 3, vervolg (0:23 tot 0:24). Bedien deze slide in het venster dat de klas ziet.
De knoppen min en plus veranderen start, stop en stap. Na elke verandering zijn de getallen weer verborgen: eerst voorspellen, dan Volgende of Alles.
Hij staat klaar op antwoord A van net: range(2, 8, 2). Klik Alles: 2, 4, 6. Zet de stop op 10: nu doet de 8 mee.
Als er tijd is: "Vind twee verschillende ranges die 2, 4, 6, 8 opleveren." Stel ze in. (range(2, 10, 2) en range(2, 9, 2).) De lijn loopt tot 20.
Vwo, als iemand ernaar vraagt: stap -1 met start 10 en stop 0 telt af van 10 naar 1.
Heeft minder dan 80% het goed bij de vorige slide, dan doe ik hier twee extra voorbeelden voordat ik verder ga.
-->

---
clicks: 11
---

<script setup>
const codeT = `totaal = 0
for i in range(1, 5):
    totaal = totaal + i
print(totaal)`
const stappenT = [
  { regel: 1, vars: { totaal: 0 }, zeg: 'Ik begin met een leeg totaal: 0.' },
  { regel: 2, vars: { i: 1 }, zeg: 'range(1, 5) geeft het eerste getal: i wordt 1.' },
  { regel: 3, vars: { totaal: 1 }, zeg: 'Eerst rechts: 0 + 1 is 1. Dat gaat in totaal.' },
  { regel: 2, vars: { i: 2 }, zeg: 'Terug naar boven. Het volgende getal: i wordt 2.' },
  { regel: 3, vars: { totaal: 3 }, zeg: 'Wat zat er in totaal? 1. Wat komt erbij? 2. Samen 3.' },
  { regel: 2, vars: { i: 3 }, zeg: 'Het volgende getal: i wordt 3.' },
  { regel: 3, vars: { totaal: 6 }, zeg: 'Wat zat er in totaal? 3. Wat komt erbij? 3. Samen 6.' },
  { regel: 2, vars: { i: 4 }, zeg: 'Het volgende getal: i wordt 4.' },
  { regel: 3, vars: { totaal: 10 }, zeg: 'Wat zat er in totaal? 6. Wat komt erbij? 4. Samen 10.' },
  { regel: 2, zeg: 'Het volgende getal zou 5 zijn. Dat is de stop: de getallen zijn op.' },
  { regel: 4, uit: '10', zeg: 'Verder onder het blok: 1 + 2 + 3 + 4 is 10.' },
]
</script>

# Een totaal groeit elke ronde een stukje

<CodeSpoor :code="codeT" :stappen="stappenT" />

<!--
UITLEG stap 4 en VOORDOEN, hardop denken (0:24 tot 0:29). Eén nieuw idee: een vakje dat je vóór de lus op 0 zet en waar elke ronde iets bij komt.
Ik wil 1 + 2 + 3 + 4 uitrekenen. Ik speel de computer. Eén klik per stap. De zinnen staan op de slide.
Bij elke ronde dezelfde twee zinnen: "Wat zat er in totaal? Wat komt erbij?" Vanaf klik 7 zegt de klas mee.
Voor klik 2: "Welke waarde krijgt i als eerste?" 1, want de start is 1.
Klik 10: for stelt geen vraag zoals while. Hij pakt het volgende getal, en als de getallen op zijn, is de lus klaar.
Na klik 11: "Waarom staat totaal = 0 boven de lus en niet erin?" In de lus zou het totaal elke ronde weer leeg zijn.
De regel totaal = totaal + i kennen ze: het is x = x + 1 uit D1.2, nu met i in plaats van 1.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
totaal = 0
for i in range(3):
    totaal = totaal + 10
print(totaal)
```

<Keuze :opties="['10', '20', '30', '3']" :goed="2" />

<!--
CONTROLE 4 (0:29 tot 0:31). Wisbordjes, tegelijk omhoog.
Goed is C: drie rondes, elke ronde 10 erbij. De print staat buiten het blok en komt één keer.
Wie A kiest, denkt dat totaal elke ronde opnieuw begint. Wie B kiest, telt twee rondes (1 en 2, of 0 en 1).
Wie D kiest, telt de rondes in plaats van de tientjes.
Heeft minder dan 80% het goed, dan maak ik op het bord een spoortabel met de kolommen i en totaal.
-->

---
clicks: 1
---

# Vragen om een wachtwoord tot het klopt. Welke lus?

Weet je vooraf hoe vaak? Dan `for`. Tot er iets gebeurt? Dan `while`.

<Keuze :opties="['for', 'while', 'Maakt niet uit', 'Geen lus nodig']" :goed="1" />

<!--
UITLEG stap 5 en CONTROLE 5 (0:31 tot 0:33). Eén nieuw idee, in één zin: weet je vooraf hoe vaak, dan for. Moet het doorgaan tot er iets gebeurt, dan while.
Wisbordjes, tegelijk omhoog. Goed is B: je weet niet of het wachtwoord bij de eerste of de tiende keer klopt.
Dit is het programma van D1.7, opdracht 5 (voor havo huiswerk). Eén vraag terug aan wie het maakte: "Waarom stond de regel met input er twee keer in?" Eén keer voor de start, één keer als stap in het blok.
Wie A kiest, denkt vaak: je telt de pogingen, dus for. Tellen kan ook in een while (D1.7, opdracht 5c). Het gaat erom of je vooraf weet hoe vaak.
Daarna mondeling, duim omhoog voor for en vuist voor while: "De tafel van 7 printen" (for). "Sparen tot je 100 euro hebt" (while). "Tien sommen vragen" (for).
Heeft minder dan 80% het goed, dan herhaal ik nu niets: deze vraag komt terug aan het begin van D1.9.
-->

---
clicks: 1
---

# Samen: schrijf de while-lus als for-lus

Werkblad opdracht 1. Start, voorwaarde en stap worden één regel.

```python
i = 5
while i < 50:
    print(i)
    i = i + 5
```

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Opdracht 1c: schrijf de regel met for op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:33 tot 0:37). Op papier.
1a (0 tot en met 3) schrijf ik op het bord, de klas zegt voor: "Wat is de start? Wat is de stop? Wat is de stap?"
1b (1 tot en met 10, met <=) in tweetallen. Let op: i <= 10 wordt stop 11.
1c is de lus op deze slide: alleen. Dan klikken en op het wisbordje: de regel met for.
Goed: for i in range(5, 50, 5): De dubbele punt hoort erbij.
Wie range(5, 45, 5) schrijft, trekt de laatste stap van de stop af. Wie range(5, 50) schrijft, vergeet de stap. Wie range(50, 5, 5) schrijft, draait de volgorde om.
Heeft minder dan 80% het goed, dan doen we 1c samen op het bord. Pas daarna werken ze zelfstandig.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 2, 3 en 4a. Vwo: 3, 4 en 6a
- De eerste twee minuten werk je alleen
- Vast? Lees een hint, dan je buur
- Klaar? Opdracht 4e, 7 of 8

Thuis havo: 4b, 4c, 4d en 5. Thuis vwo: 5, 6b, 6c en 7.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 4 en 6 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 4e, 7 of 8).
Na de eerste twee minuten ga ik naar wie bij controle 4 of 6 fout zat. Samen doen we opdracht 3a. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?".
Opdracht 2 en 4a zijn op papier. Opdracht 3 en 4b zijn op de computer. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Veel gezien: range(1, 10) voor 1 tot en met 10, de dubbele punt vergeten, en totaal = 0 in het blok zetten.
Huiswerk havo, ongeveer 15 minuten: 4b, 4c, 4d en 5. Huiswerk vwo, ongeveer 20 minuten: 5, 6b, 6c en 7.
-->

---

# Laat zien wat je meeneemt

<div class="cols-2">
<div>

1. Wat leveren `range(4)` en `range(3, 9, 2)`?
2. Schrijf als for: 1 tot en met 5
3. Wat print het programma hiernaast?
4. Tien sommen vragen: for of while?

</div>
<div>

```python
totaal = 0
for i in range(1, 4):
    totaal = totaal + i
print(totaal)
```

</div>
</div>

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) 0 1 2 3, en 3 5 7. 2) for i in range(1, 6): met print(i) in het blok. 3) 6 (0 + 1 + 2 + 3). 4) for, want je weet vooraf dat het tien keer is.
Ik sorteer de briefjes na de les op vraag 1 en 4: dat bepaalt hoe lang de ophaalvraag van D1.9 duurt.
-->

---
layout: end
---

# Lussen en keuzes: tijd voor een spel

Volgende les: je bouwt een raadspel

<!--
AFSLUITING (0:49). Vooruitblik op D1.9. Je kunt nu kiezen (if), herhalen tot er iets gebeurt (while) en een vast aantal keer herhalen (for). Volgende les zet je dat bij elkaar in één programma: de computer neemt een getal in gedachten en jij raadt.
-->
