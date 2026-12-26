---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.14 Door een lijst lopen"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Door een lijst lopen

Hoeveel moet je onthouden om het grootste getal te vinden?

<!--
VOORAF. Les D1.14. Vorige les: lijsten (D1.13). Volgende les: tekst doorlopen, teken voor teken (D1.15).
Klaarleggen: wisbordjes en stiften, werkblad D1.14 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
Veel fouten bij vraag 1 en 2 van het exit-ticket van D1.13? Dan doe ik bij de ophaalvraag één extra voorbeeld op het bord.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
cijfers = [7, 5, 8, 6]
print(cijfers[len(cijfers) - 1])
```

<Keuze :opties="['6', '8', '4', 'Een IndexError']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.13: len en de index van het laatste element.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is A: de lengte is 4, min 1 is 3, en op index 3 staat 6.
Wie B kiest, telt vanaf 1: het derde element. Wie C kiest, stopt bij len. Wie D kiest, denkt dat het laatste element buiten de lijst valt.
Bij veel fouten, of na een zwak exit-ticket van D1.13: één extra voorbeeld op het bord, namen = ["Sam", "Noor", "Daan"]. "Wat is len? Welke index heeft Daan?"
Tweede vraag mondeling, uit S.2: "Je schreef daar herhaal 4 keer en daaronder drie ingesprongen regels. Waarom sprong je die in?" (het inspringen laat zien wat bij de herhaling hoort; in Python precies zo). Wie "voor de netheid" zegt, vraag ik welke regels de robot dan herhaalt.
Brug: "Je kunt nu één element pakken. Om alle vier te printen, heb je vier regels nodig. En bij dertig cijfers dertig. Dat moet anders."
-->

---
clicks: 9
---

# Wat is het grootste getal?

Je ziet één kaart tegelijk. Op je wisbordje mag maar één getal staan.

<Kaarten :getallen="[4, 9, 2, 7, 12, 5, 11, 3]" :markeer="[4]" uitkomst="Het grootste getal is 12." />

<!--
ONTDEKKEN (0:03 tot 0:07). Een spel. Acht dichte kaarten. Elke klik draait de volgende om en legt de vorige dicht.
De regel: op je wisbordje mag steeds maar één getal staan. Je mag het uitvegen en een ander getal opschrijven. Aan het eind wil ik het grootste getal van de rij zien.
De klas let op wat er na elke kaart op het bordje staat. Ik klik rustig, één kaart per vijf seconden. Na kaart 8: bordjes omhoog. Dan de laatste klik: alles open, 12.
Daarna de vraag waar het om gaat: "Wat stond er na kaart 1 op je bordje? Wanneer heb je het uitgeveegd?" Twee leerlingen verklaren hun aanpak. Ik luister naar: "het grootste tot nu toe", "alleen als de nieuwe hoger is".
Ik zeg nog niets over lussen.
-->

---
clicks: 9
---

# Hoeveel kaarten zijn hoger dan 5?

Weer mag er maar één getal op je wisbordje.

<Kaarten :getallen="[3, 8, 6, 2, 9, 5, 7, 1]" :markeer="[1, 2, 4, 6]" uitkomst="Vier kaarten zijn hoger dan 5." />

<!--
ONTDEKKEN (0:07 tot 0:09). Tweede ronde, andere vraag: hoeveel kaarten zijn hoger dan 5?
Voordat ik klik: "Wat schrijf je op je bordje voordat de eerste kaart komt?" 0. Dat is de startwaarde.
Na kaart 8: bordjes omhoog, dan de laatste klik: 4 (de 8, 6, 9 en 7). De 5 zelf telt niet mee.
"Wat stond er nu op je bordje?" Een aantal, geen kaart. "Wat deed je bij elke kaart?" Kijken of hij meetelt, en zo ja: één erbij.
Loopt de les uit, dan sla ik deze ronde over en stel ik alleen de vraag mondeling.
-->

---
layout: statement
---

# Eén keer langs, met <Marker>één vakje</Marker> om te onthouden

<!--
ONTDEKKEN (0:09 tot 0:10). De aanpak van de klas in één zin. Zo werkt een computer ook: hij ziet één element tegelijk en onthoudt in een vakje wat hij nodig heeft.
Je wisbordje was dat vakje. Wat je erin zet, hangt af van de vraag: het grootste tot nu toe, of een aantal.
Nu de naam: door een lijst lopen. Dat doe je met een for-lus.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een for-lus met de hand volgen
- Een totaal, aantal of grootste bepalen
- De juiste lus kiezen om te veranderen

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na het spel: de klas heeft de aanpak dan zelf gevonden.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: een lijst heb je om er iets mee te doen. Het gemiddelde van een klas, het aantal onvoldoendes, de hoogste score. Dat is altijd hetzelfde recept: één keer langs alle elementen, met een vakje om te onthouden.
-->

---
clicks: 9
---

<script setup>
const codeF = `cijfers = [7, 4, 9]
for cijfer in cijfers:
    print(cijfer)
print("Klaar")`
const stappenF = [
  { regel: 1, rijen: { cijfers: [7, 4, 9] }, zeg: 'Een lijst met drie elementen.' },
  { regel: 2, vars: { cijfer: 7 }, wijs: { cijfers: 0 }, zeg: 'for: pak het eerste element. In het vakje cijfer komt 7.' },
  { regel: 3, wijs: { cijfers: 0 }, uit: '7', zeg: 'Het blok: print wat er in cijfer zit.' },
  { regel: 2, vars: { cijfer: 4 }, wijs: { cijfers: 1 }, zeg: 'Terug naar boven. Het volgende element: cijfer wordt 4.' },
  { regel: 3, wijs: { cijfers: 1 }, uit: '4', zeg: 'Weer het blok, nu met 4.' },
  { regel: 2, vars: { cijfer: 9 }, wijs: { cijfers: 2 }, zeg: 'Het volgende element: cijfer wordt 9.' },
  { regel: 3, wijs: { cijfers: 2 }, uit: '9', zeg: 'Het blok, met 9.' },
  { regel: 2, zeg: 'Het volgende element? Dat is er niet. De elementen zijn op: de lus is klaar.' },
  { regel: 4, uit: 'Klaar', zeg: 'Verder onder het blok.' },
]
</script>

# De lus pakt steeds het volgende element

<LijstSpoor :code="codeF" :stappen="stappenF" />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:11 tot 0:15). Eén nieuw idee: for kan over een lijst lopen. De lusvariabele krijgt elke ronde het volgende element, van voor naar achter.
Ik speel de computer, één klik per denkstap.
Klik 1: "Een lijst met drie elementen." Klik 2: "for cijfer in cijfers: voor elk cijfer in de lijst cijfers. Het eerste is aan de beurt. Ik stop 7 in het vakje cijfer." Klik 3: "Het blok: in cijfer zit 7. Die print ik." Klik 4: "Terug naar boven. cijfer wordt 4. In de lijst staat de 7 nog." Klik 5: "Het blok, nu met 4." Klik 6 en 7: "Het derde element: 9. Het blok, met 9." Klik 8: "Er is geen element meer, dus de lus is klaar. Ik hoef nergens te zeggen hoe lang de lijst is." Klik 9: "Verder onder het blok." Bij elke ronde dezelfde twee vragen: "Welk element is aan de beurt?" "Wat zit er nu in cijfer?"
Voor klik 2: "Wat komt er in het vakje cijfer?" Voor klik 4 zegt de klas het hardop. Voor klik 8: "En nu?"
De klas let op wat er in cijfer zit; een leerling verklaart waarom het vakje elke ronde verandert. De link met D1.8 (verbinding): bij for i in range(3) kreeg i de getallen van range. Nu krijgt cijfer de elementen van de lijst. In cijfer zit het element zelf, niet de index.
De namen: de lijst heet cijfers (meervoud), de lusvariabele cijfer (enkelvoud). Dat is een gewoonte die de code leesbaar maakt; Python vindt elke naam goed.
-->

---
clicks: 1
---

# Wat komt er op het scherm?

```python
getallen = [10, 20, 30]
for getal in getallen:
    print(getal)
```

<Keuze :opties="['10 20 30', '0 1 2', '30', '[10, 20, 30]']" :goed="0" />

<!--
CONTROLE 1 (0:15 tot 0:17). Wisbordjes, tegelijk omhoog.
Goed is A: de lusvariabele krijgt de elementen zelf, één per ronde, onder elkaar.
Wie B kiest, denkt dat de lusvariabele de index is, zoals i bij range. Dat is de fout die ik hier wil vangen. Wie C kiest, denkt dat alleen de laatste ronde telt of dat de print buiten het blok staat. Wie D kiest, denkt dat getal de hele lijst is.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide. Bij klik 2, 4 en 6 wijst een leerling aan welk vakje van de lijst naar cijfer gaat.
CONTROLE 1b, 1c en 1d, wisbordjes: "Is `cijfers` in `for cijfer in cijfers:` de lusvariabele, ja of nee?" (nee: de lijst; de lusvariabele is `cijfer`). "Is `print(cijfers[0])` door een lijst lopen, ja of nee?" (nee: één element, geen lus). "Hoeveel rondes doet `for getal in [3, 8, 5, 10]`?" (vier).
-->

---
clicks: 10
---

<script setup>
const codeT = `cijfers = [7, 4, 9]
aantal = 0
for cijfer in cijfers:
    if cijfer >= 6:
        aantal = aantal + 1
print(aantal)`
const stappenT = [
  { regel: 1, rijen: { cijfers: [7, 4, 9] }, zeg: 'Dezelfde lijst. Ik wil weten hoeveel cijfers een 6 of hoger zijn.' },
  { regel: 2, vars: { aantal: 0 }, zeg: 'Mijn wisbordje: een vakje aantal. Ik heb nog niets geteld, dus 0.' },
  { regel: 3, vars: { cijfer: 7 }, wijs: { cijfers: 0 }, zeg: 'Het eerste element: cijfer wordt 7.' },
  { regel: 5, vars: { aantal: 1 }, wijs: { cijfers: 0 }, zeg: 'Telt hij mee? 7 is minstens 6: ja. Er komt 1 bij aantal.' },
  { regel: 3, vars: { cijfer: 4 }, wijs: { cijfers: 1 }, zeg: 'Het volgende element: cijfer wordt 4.' },
  { regel: 4, wijs: { cijfers: 1 }, zeg: 'Telt hij mee? 4 is minder dan 6: nee. Ik sla het blok van de if over.' },
  { regel: 3, vars: { cijfer: 9 }, wijs: { cijfers: 2 }, zeg: 'Het volgende element: cijfer wordt 9.' },
  { regel: 5, vars: { aantal: 2 }, wijs: { cijfers: 2 }, zeg: 'Telt hij mee? Ja. aantal wordt 2.' },
  { regel: 3, zeg: 'De elementen zijn op.' },
  { regel: 6, uit: '2', zeg: 'Twee cijfers zijn een 6 of hoger.' },
]
</script>

# Met een if in de lus tel je wat meedoet

<LijstSpoor :code="codeT" :stappen="stappenT" />

<!--
UITLEG stap 2 (0:17 tot 0:21). Eén nieuw idee: in het blok van de lus staat een if. Elke ronde beslist de computer opnieuw of dit element meetelt.
Dit is de tweede ronde van het kaartspel. Het vakje aantal is het wisbordje: het wisbordje en het vakje zijn twee weergaven van dezelfde aanpak (verbinding).
Bij elk element dezelfde vraag, de klas zegt mee vanaf het tweede: "Telt hij mee?"
Voor klik 2: "Wat staat er op mijn bordje voordat ik begin?" Voor klik 6: "Wat gebeurt er nu met aantal?" Niets.
Na klik 10: optellen gaat net zo. Zet totaal = 0 voor de lus en totaal = totaal + cijfer in het blok. Dat is het totaal uit D1.8, nu met de elementen van een lijst. Het gemiddelde is dan totaal / len(cijfers). Dat doen we zo samen op het werkblad.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
punten = [3, 8, 5, 10]
aantal = 0
for punt in punten:
    if punt > 4:
        aantal = aantal + 1
print(aantal)
```

<Keuze :opties="['3', '4', '23', '1']" :goed="0" />

<!--
CONTROLE 2 (0:21 tot 0:23). Wisbordjes, tegelijk omhoog.
Goed is A: de 8, de 5 en de 10 zijn groter dan 4. Drie keer komt er 1 bij.
Wie B kiest, telt alle rondes en kijkt niet naar de if. Wie C kiest, telt de elementen zelf op (8 + 5 + 10) in plaats van steeds 1. Wie D kiest, denkt dat aantal elke ronde opnieuw begint.
Heeft minder dan 80% het goed, dan maak ik op het bord een spoortabel met de kolommen punt, telt mee? en aantal.
-->

---
clicks: 7
---

<script setup>
const codeG = `getallen = [4, 9, 2, 12]
grootste = getallen[0]
for getal in getallen:
    if getal > grootste:
        grootste = getal
print(grootste)`
const stappenG = [
  { regel: 1, rijen: { getallen: [4, 9, 2, 12] }, zeg: 'De eerste kaarten van het spel.' },
  { regel: 2, vars: { grootste: 4 }, wijs: { getallen: 0 }, zeg: 'Mijn wisbordje heet grootste. Ik begin met het eerste element: 4.' },
  { regel: 4, vars: { getal: 4 }, wijs: { getallen: 0 }, zeg: 'getal is 4. Groter dan wat ik heb? 4 is niet groter dan 4. Ik verander niets.' },
  { regel: 5, vars: { getal: 9, grootste: 9 }, wijs: { getallen: 1 }, zeg: 'getal is 9. Groter dan 4? Ja. Uitvegen: grootste wordt 9.' },
  { regel: 4, vars: { getal: 2 }, wijs: { getallen: 2 }, zeg: 'getal is 2. Groter dan 9? Nee. Ik verander niets.' },
  { regel: 5, vars: { getal: 12, grootste: 12 }, wijs: { getallen: 3 }, zeg: 'getal is 12. Groter dan 9? Ja. grootste wordt 12.' },
  { regel: 6, uit: '12', zeg: 'De elementen zijn op. Op mijn bordje staat het grootste: 12.' },
]
</script>

# Onthoud het grootste dat je tot nu toe zag

<LijstSpoor :code="codeG" :stappen="stappenG" />

<!--
UITLEG stap 3 en VOORDOEN (0:23 tot 0:26). Eén nieuw idee: het vakje onthoudt het grootste tot nu toe, en verandert alleen als het nieuwe element groter is. Dit is de eerste ronde van het kaartspel.
Per element één klik: de for en de if samen.
Klik 1: "De eerste vier kaarten van het spel." Klik 2: "Wat schreef je bij de eerste kaart op? Die kaart zelf. Dus grootste begint met het eerste element: 4." Klik 3: "getal is 4. Groter dan wat ik heb? Nee." Klik 4: "getal is 9. Groter? Ja: grootste wordt 9." Klik 5 en 6: "2 is niet groter. 12 wel: grootste wordt 12." Klik 7: "De elementen zijn op. Op mijn bordje staat het grootste van de hele lijst." Bij elk element dezelfde vraag, de klas zegt mee: "Groter dan wat ik heb?"
Voor klik 2: "Wat schreef jij op je bordje bij de eerste kaart?" Die kaart zelf. Daarom begint grootste met getallen[0].
Vraag na klik 7: "Verzin een lijst waarbij het fout gaat als je begint met grootste = 0." Iedereen op het wisbordje. Goed: alleen negatieve getallen, zoals [-5, -2]. Dan print het programma 0, en dat staat niet in de lijst.
De eerste ronde vergelijkt het eerste element met zichzelf. Dat is één vergelijking te veel en het kan geen kwaad.
-->

---
clicks: 1
---

# Je zoekt het kleinste getal. Wat verander je?

```python
grootste = getallen[0]
for getal in getallen:
    if getal > grootste:
        grootste = getal
```

<Keuze :opties="['Het teken: > wordt <', 'De start: die wordt 0', 'De lus: van achter naar voor', 'Niets, alleen de naam']" :goed="0" />

<!--
CONTROLE 3 (0:26 tot 0:28). Wisbordjes, tegelijk omhoog.
Goed is A: je verandert het vakje nu als het nieuwe element kleiner is. De naam grootste verander je natuurlijk ook, in kleinste, maar de naam alleen doet niets.
Wie B kiest, denkt dat de startwaarde bepaalt wat je vindt. Met alleen een andere start zoekt het programma nog steeds het grootste. En wie ook het teken omdraait, vindt met 0 als start bij positieve getallen altijd 0. Wie C kiest, denkt dat de volgorde van lopen uitmaakt: het grootste blijft het grootste, in welke richting je ook loopt. Wie D kiest, denkt dat Python de naam begrijpt.
Heeft minder dan 80% het goed, dan speel ik het kaartspel nog één keer, nu met "het kleinste". Daarna passen we samen de regel met if aan op het bord.
-->

---
clicks: 6
---

<script setup>
const codeN = `rij = [7, 4]
for getal in rij:
    getal = getal + 1
print(rij)`
const stappenN = [
  { regel: 1, rijen: { rij: [7, 4] }, zeg: 'Ik wil elk element 1 hoger maken. Schrijf op: wat print regel 4?' },
  { regel: 2, vars: { getal: 7 }, wijs: { rij: 0 }, zeg: 'Het eerste element. In het vakje getal komt 7: de waarde, een kopie.' },
  { regel: 3, vars: { getal: 8 }, zeg: 'getal wordt 8. Kijk naar de lijst: daar staat nog steeds 7.' },
  { regel: 2, vars: { getal: 4 }, wijs: { rij: 1 }, zeg: 'Het volgende element: getal wordt 4. De 8 is weg.' },
  { regel: 3, vars: { getal: 5 }, zeg: 'getal wordt 5. De lijst verandert weer niet.' },
  { regel: 4, uit: '[7, 4]', zeg: 'De lijst is nog precies zoals hij was.' },
]
</script>

# Verandert deze lus de lijst?

<LijstSpoor :code="codeN" :stappen="stappenN" />

<!--
UITLEG stap 4 (0:28 tot 0:30). Eerst voorspellen, hardop: "Wat print regel 4?" De meesten zeggen [8, 5]. De klas let op het losse vakje en de lijst; een leerling verklaart daarna waarom de lijst niet verandert.
Dan klikken. Bij klik 3 gaat het om het beeld: het losse vakje getal wordt 8, het vakje in de lijst blijft 7.
Klik 2: "In het vakje getal komt 7: een kopie." Klik 3: "getal wordt 8. In de lijst staat nog steeds 7." Klik 6: "De lijst is niet veranderd."
De lusvariabele is een eigen vakje. Er gaat een waarde in, er loopt geen draadje terug naar de lijst. Dat is hetzelfde als de parameter x in D1.12: daar bleef score ook 10.
"Hoe verander je een vakje van de lijst wel?" Met de naam van de lijst en de index: rij[0] = ... Dan moet de lus dus indexen leveren. Volgende slide.
-->

---
clicks: 5
---

<script setup>
const codeW = `rij = [7, 4]
for i in range(len(rij)):
    rij[i] = rij[i] + 1
print(rij)`
const stappenW = [
  { regel: 1, rijen: { rij: [7, 4] }, zeg: 'Dezelfde lijst. De lengte is 2, dus range levert 0 en 1: precies de indexen.' },
  { regel: 2, vars: { i: 0 }, wijs: { rij: 0 }, zeg: 'i wordt 0. Dat is geen element, dat is een index.' },
  { regel: 3, rijen: { rij: [8, 4] }, zeg: 'Eerst rechts: in vakje 0 zit 7, plus 1 is 8. Dan links: de 8 gaat in vakje 0 van de lijst.' },
  { regel: 3, vars: { i: 1 }, rijen: { rij: [8, 5] }, zeg: 'i wordt 1, en vakje 1 van de lijst wordt 5.' },
  { regel: 4, uit: '[8, 5]', zeg: 'Nu is de lijst zelf veranderd.' },
]
</script>

# Wil je de lijst veranderen? Loop dan over de indexen

<LijstSpoor :code="codeW" :stappen="stappenW" />

<!--
UITLEG stap 4, vervolg (0:30 tot 0:31). Eén nieuw idee: range(len(rij)) levert alle indexen van de lijst. Met de index kun je bij het vakje zelf, om het te lezen en om het te veranderen.
Klik 1: "De lengte is 2. range(2) levert 0 en 1: precies de indexen." Klik 2 en 3: "i is een index. Daarmee kan ik bij het vakje zelf." Klik 5: "Nu is de lijst veranderd."
Beide stukken zijn bekend: range uit D1.8, len uit D1.13. Nieuw is de combinatie. range(2) levert 0 en 1, en dat zijn de indexen van een lijst met twee elementen. Daarom komt tellen vanaf 0 zo goed uit.
De regel om te kiezen: heb je alleen de elementen nodig, dan for getal in rij. Heb je de index nodig, om te veranderen of om de plek te weten, dan for i in range(len(rij)).
-->

---
clicks: 1
---

# Wat is de tweede regel van de uitvoer?

```python
rij = [5, 6, 7]
for i in range(len(rij)):
    print(i, rij[i])
```

<Keuze :opties="['1 6', '2 6', '6 6', '1 5']" :goed="0" />

<!--
CONTROLE 4 (0:31 tot 0:33). Wisbordjes, tegelijk omhoog.
Goed is A: in de tweede ronde is i gelijk aan 1, en op index 1 staat 6. De hele uitvoer: 0 5, 1 6, 2 7.
Wie B kiest, telt de rondes vanaf 1 en de elementen vanaf 0. Wie C kiest, denkt dat i het element is. Wie D kiest, heeft i goed en pakt het element ervoor.
Heeft minder dan 80% het goed, dan schrijf ik de drie rondes op het bord, met de indexen onder de lijst.
Loopt de les uit, dan sla ik deze slide over: vraag 3 van het exit-ticket controleert het ook. Vwo oefent het in de les met opdracht 4, havo thuis.
-->

---
clicks: 1
---

# Samen: vul de spoortabel in

Pak werkblad opdracht 1. Vul per ronde één regel in.

<div v-click>

Opdracht 1c: schrijf de kolom snelste op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:33 tot 0:38). Op papier. De spoortabel kennen ze uit D1.7: per ronde één regel.
1a doe ik voor op het bord en de klas zegt wat ik moet opschrijven (ik doe, jullie helpen): een totaal en het gemiddelde. Totaal 6, 15, 18, uitvoer 6.0.
1b in tweetallen (wij doen): tellen met een if. Uitvoer 2.
1c alleen (jij doet): de snelste tijd. Dan klikken en op het wisbordje: de kolom snelste, na elke ronde. Goed: 14 12 12 9 9.
Wie 14 12 15 9 11 schrijft, kopieert elke ronde de tijd en kijkt niet naar de if. Wie 14 12 12 9 11 schrijft, laat de laatste vergelijking verkeerd uitvallen. Wie alleen 9 schrijft, heeft het antwoord en nog niet het spoor.
Heeft minder dan 80% het goed, dan doen we 1c samen op het bord. Pas daarna gaat de klas zelfstandig werken.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 2, 3a-b. Vwo: 4 en 5
- De eerste twee minuten werk je alleen
- Vast? Lees een hint, vraag je buur
- Klaar? Begin aan opdracht 7

Thuis havo: 3c, 3d, 4a-d en 6. Thuis vwo: 6 en de rest van 4 en 5.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 5 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint, dan je buur, dan ik), het werk (ik kijk mee; wat huiswerk heet, doe je thuis) en klaar (opdracht 7).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2. Tijdens het rondlopen vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 2 is op papier, opdracht 3, 4 en 5 op de computer. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Dit gaat vaak mis: de startwaarde (aantal = 0) in de lus zetten, de print in het blok laten staan zodat er elke ronde iets op het scherm komt, en print(cijfers[cijfer]) omdat de lusvariabele voor een index wordt aangezien.
Huiswerk havo, ongeveer 30 minuten: opdracht 3c, 3d, 4a tot en met 4d en 6. Huiswerk vwo, ongeveer 25 minuten: opdracht 6 en de rest van 4 en 5.
-->

---

# Laat zien wat je meeneemt

<div class="cols-2">
<div>

1. Wat print het programma hiernaast?
2. Je zoekt het grootste getal. Wat onthoud je, en wanneer verander je dat?
3. Je wilt elk element verdubbelen. Welke lus, en waarom?
4. Wat snap je nog niet?

</div>
<div>

```python
getallen = [2, 7, 4, 9]
totaal = 0
for getal in getallen:
    if getal > 3:
        totaal = totaal + getal
print(totaal)
```

</div>
</div>

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) 20 (7 + 4 + 9; de 2 doet niet mee). 2) Het grootste tot nu toe. Je verandert het alleen als het nieuwe element groter is. 3) for i in range(len(lijst)), want om een vakje van de lijst te veranderen heb je de index nodig. De lusvariabele van for getal in lijst is een los vakje.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 goed, dan speel ik bij de ophaalvraag van D1.15 (een lus met een if over een lijst) het programma regel voor regel na op het bord.
-->

---
layout: end
---

# Uit hoeveel vakjes bestaat een woord?

Volgende les: tekst doorlopen, teken voor teken

<!--
AFSLUITING (0:49). Vooruitblik op D1.15. Een lijst is een rij vakjes met een index. Een woord is ook een rij: letters achter elkaar. Volgende les blijkt dat bijna alles van vandaag en van vorige les ook op tekst werkt.
-->
