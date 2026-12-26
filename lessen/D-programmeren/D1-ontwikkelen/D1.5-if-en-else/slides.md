---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.5 Keuzes maken met if en else"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Keuzes maken met if en else

Mag jij in de achtbaan?

<!--
VOORAF. Les D1.5. Vorige les: rekenen en expressies (D1.4). Volgende les: elif, and, or en not (D1.6).
Klaarleggen: wisbordjes en stiften, werkblad D1.5 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Je typt 7. Wat print dit programma?

```python
getal = int(input("Getal? "))
rest = getal % 2
print(rest)
```

<Keuze :opties="['3.5', '1', '3', '0']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.4: % geeft de rest van een deling.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is B: 2 past 3 keer in 7, er blijft 1 over.
Wie A kiest, deelt gewoon (7 / 2). Wie C kiest, geeft de hele keren (7 // 2). Wie D kiest, denkt dat 7 precies deelbaar is.
Vervolgvraag, mondeling: "En als je 8 typt?" 0. "Dus aan de rest zie je of een getal even is. Dat gebruiken we straks."
Brug: "Dit programma doet bij elke invoer dezelfde regels. Vandaag verandert dat."
Tweede vraag mondeling, uit S.1: "Bij de puzzel met de wolf, de geit en de kool zei je van elke toestand of die was toegestaan. Welke twee antwoorden kon je geven?" (ja of nee). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---
layout: statement
---

# Jij bent het poortje van de achtbaan

Op het bord staat: vanaf 140 cm. Ik noem een lengte, jij schrijft ja of nee.

<!--
ONTDEKKEN (0:03 tot 0:06). Zonder computer. Iedereen heeft een wisbordje.
Ik noem na elkaar: 150, 120, 165, 139, 140. Na elke lengte: schrijven, op mijn teken tegelijk omhoog.
Bij 140 verschillen de bordjes. Ik laat een ja en een nee hun antwoord uitleggen. "Vanaf 140" betekent: 140 of langer. 140 mag dus.
Dan vraag ik: "Wat had je nodig om te beslissen?" Ik luister naar: een lengte, en een vraag waarop het antwoord ja of nee is.
Ik noem nog geen if, geen voorwaarde, geen True of False.
-->

---
clicks: 9
---

# Welke weg neemt elke bezoeker?

<script setup>
const op = '>='
</script>

<Tweesprong
  variabele="lengte" :op="op" :grens="140" :waarden="[150, 120, 140]" eenheid="cm"
  vraag="140 cm of langer?" ja="ja" nee="nee"
  waar="Stap maar in" onwaar="Helaas, te klein"
/>

<!--
ONTDEKKEN (0:06 tot 0:09). Dit is wat de klas net deed, nu als beeld. Eerst voorspellen, dan klikken. Ik zeg waar de klas op let: welke weg elke bezoeker neemt en wat er bij 140 gebeurt. Een leerling verklaart waarom 140 dezelfde weg neemt als 150.
Drie bezoekers, elk drie klikken: de bezoeker komt aan, de vraag wordt gesteld, de bezoeker neemt een weg.
Voor de derde klik van elke bezoeker vraag ik: "Links of rechts?" De klas wijst.
Bij 140 wacht ik extra lang: dit is het grensgeval van net.
Vraag na de laatste klik: "Wat is er anders dan bij alle programma's tot nu toe?" Niet alles wordt uitgevoerd: één van de twee wegen wordt overgeslagen.
-->

---
layout: statement
build: words
---

# Eén vraag, <Marker>twee wegen</Marker>

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin. Tot nu toe voerde een programma elke regel uit, van boven naar beneden.
Vanaf vandaag kan een programma een stuk overslaan. Welke weg het neemt, hangt af van het antwoord op een vraag.
Nu de namen: zo'n vraag heet een voorwaarde, en in Python begin je hem met if. Dat is Engels voor "als".
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Bepalen of een vergelijking True is
- Voorspellen welke regels Python uitvoert
- Een programma schrijven met if en else

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na het poortje: de leerlingen hebben dan zelf al gekozen op een vraag.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: bijna elk programma kiest. Klopt het wachtwoord? Is er nog saldo? Heb je het level gehaald? Zonder keuzes doet een programma voor iedereen hetzelfde.
-->

---
clicks: 4
---

# Een vergelijking geeft True of False

<Voorspel :breed="230" :rijen="[
  { code: '150 &gt;= 140', uit: 'True', bij: 'groter dan of gelijk aan' },
  { code: '120 &gt;= 140', uit: 'False', bij: 'kleiner, dus niet waar' },
  { code: '140 &gt; 140', uit: 'False', bij: 'groter dan: gelijk telt niet' },
  { code: '7 != 5', uit: 'True', bij: 'is niet gelijk aan' },
]" />

<!--
UITLEG stap 1 en CONTROLE 1 (0:11 tot 0:14). Eén nieuw idee: een vergelijking is een expressie, en de uitkomst is geen getal maar True (waar) of False (niet waar).
Per rij: iedereen schrijft True of False op het wisbordje, tegelijk omhoog, dan klikken.
Rij 1 en 2 zijn het poortje van net: ja heet in Python True, nee heet False. Met een hoofdletter, zonder aanhalingstekens.
Rij 3 is de valkuil: > betekent groter dan. 140 is niet groter dan 140. Vergelijk met rij 1: daar staat >=.
Rij 4: != lees je als "is niet gelijk aan". 7 is niet gelijk aan 5, dus dat is waar.
De tekens <= en < werken net zo, die staan op het werkblad. Het is-gelijk-teken komt op de volgende slide.
Heeft minder dan 80% rij 3 goed, zet dan op het bord 140 >= 140 en 140 > 140 onder elkaar en laat de klas de uitkomst zeggen.
Nog niet: het type heet bool. Die naam noem ik één keer, meer niet.
-->

---
layout: default
class: cols-2-slide
---

# Eén = bewaart, twee == vergelijkt

<div class="cols-2">
<div>

`leeftijd = 16`

Stop 16 in het vakje leeftijd.

</div>
<div v-click>

`leeftijd == 16`

Zit er 16 in het vakje? True of False.

</div>
</div>

<style>
.cols-2 code { font-size: 34px; font-weight: 700; padding: 0.1em 0.35em; }
.cols-2 p { margin-top: 18px; }
</style>

<!--
UITLEG stap 2 (0:14 tot 0:15). Eén nieuw idee: het is-gelijk-teken van wiskunde is in Python al bezet. Eén = is een opdracht: bewaar. Twee == is een vraag: zijn deze twee gelijk?
Links kennen ze uit D1.2. Ik klik en lees rechts hardop als een vraag, met de toon van een vraag.
Na de rechterkant verandert er niets aan het vakje. Een vergelijking kijkt alleen.
Dit is de fout die iedereen een keer maakt. Python geeft er gelukkig een foutmelding bij.
-->

---
clicks: 1
---

# In leeftijd zit 15. Wat is leeftijd == 16?

<Keuze :opties="['15', '16', 'True', 'False']" :goed="3" />

<!--
CONTROLE 2 (0:15 tot 0:16). Wisbordjes, tegelijk omhoog.
Goed is D: 15 is niet gelijk aan 16, dus False.
Wie B kiest, leest == als =: "er komt 16 in het vakje". Terug naar de vorige slide: twee tekens is een vraag.
Wie A kiest, denkt dat een vergelijking de waarde van het vakje teruggeeft.
Wie C kiest, weet dat er True of False uitkomt maar kijkt niet in het vakje.
Heeft minder dan 80% het goed, doe dan nog één op het bord. In punten zit 10: wat is punten == 10? En wat zit er daarna in punten?
-->

---
clicks: 7
---

# Bij True draait het ingesprongen blok

<script setup>
const op = '>='
const code = `lengte = int(input("Lengte? "))
if lengte >= 140:
    print("Stap maar in!")
    print("Veel plezier.")
print("Volgende bezoeker.")`
const regels = { invoer: [1], vraag: [2], waar: [3, 4], na: [5] }
const waar = 'Stap maar in!\nVeel plezier.'
</script>

<Tweesprong
  :code="code" :regels="regels"
  variabele="lengte" :op="op" :grens="140" :waarden="[150, 120]"
  :waar="waar" na="Volgende bezoeker."
/>

<!--
UITLEG stap 3 en VOORDOEN (0:16 tot 0:20). Eén nieuw idee: if, een voorwaarde, een dubbele punt, en daaronder een blok dat inspringt. Het blok draait alleen als de voorwaarde True is.
Ik wijs eerst drie dingen aan in de code: het woord if, de dubbele punt aan het eind van regel 2, en de vier spaties voor regel 3 en 4. Ik loop de code regel voor regel na en noem de waarden hardop. Verbinding: elke regel hoort bij een plek in het diagram van slide 4.
Bij elke invoer stel ik drie vragen: "Wat is de vraag?" "True of False?" "Welke regels draaien, welke niet?"
Klik 1: "Ik typ 150. Regel 1 maakt er een getal van en stopt het in lengte."
Klik 2: "Wat is de vraag? Is 150 groter dan of gelijk aan 140?"
Klik 3: "True. Dan draait het blok: regel 3 en 4, want die springen in." Voor deze klik voorspelt de klas: links of rechts?
Klik 4: "Regel 5 springt niet in. Die hoort niet bij de if en draait altijd."
Klik 5: "Opnieuw, nu typ ik 120."
Klik 6: "Wat is de vraag? Is 120 groter dan of gelijk aan 140?"
Klik 7: "False. Python slaat het hele blok over en gaat verder bij regel 5." Voor deze klik voorspelt de klas weer.
Na klik 7 vraag ik: "Hoe weet Python waar het blok ophoudt?" Aan de inspringing: regel 5 springt niet in.
"Een blok draait" betekent: Python voert die regels uit.
Vier spaties is de afspraak. In Thonny en de meeste editors komen ze vanzelf na de dubbele punt.
CONTROLE 3, wisbordje: "Is print("Stap maar in!") de voorwaarde, ja of nee?" (nee: de voorwaarde is lengte >= 140 achter if, de print hoort bij het blok eronder).
-->

---
clicks: 1
---

# Je typt 120. Wat komt er op het scherm?

```python
lengte = int(input("Lengte? "))
if lengte >= 140:
    print("Stap maar in!")
print("Veel plezier.")
print("Volgende bezoeker.")
```

<Keuze :opties="['alleen Volgende bezoeker.', 'Veel plezier. en Volgende bezoeker.', 'alle drie de regels', 'niets']" :goed="1" />

<!--
CONTROLE 4 (0:20 tot 0:22). Wisbordjes, tegelijk omhoog. Let op: dit is niet hetzelfde programma als net. Regel 4 springt niet meer in.
Goed is B. Alleen regel 3 hoort bij de if. Regel 4 en 5 draaien altijd. Een bezoeker van 120 krijgt dus "Veel plezier." zonder dat hij in mag stappen.
Wie A kiest, leest wat het programma bedoelt en niet wat er staat. De inspringing beslist, niet de betekenis van de tekst.
Wie C kiest, denkt dat de if niets overslaat. Wie D kiest, denkt dat bij False het hele programma stopt.
Heeft minder dan 80% het goed, ga dan terug naar de vorige slide (klik 5 tot en met 7) en wijs samen aan welke regels hier inspringen.
-->

---
clicks: 8
---

# Bij False draait het blok onder else

<script setup>
const op = '>='
const code = `lengte = int(input("Lengte? "))
if lengte >= 140:
    print("Stap maar in!")
else:
    print("Helaas, te klein.")
print("Volgende bezoeker.")`
const regels = { invoer: [1], vraag: [2], waar: [3], onwaar: [4, 5], na: [6] }
</script>

<Tweesprong
  :code="code" :regels="regels"
  variabele="lengte" :op="op" :grens="140" :waarden="[120, 140]"
  waar="Stap maar in!" onwaar="Helaas, te klein." na="Volgende bezoeker."
/>

<!--
UITLEG stap 4 en VOORDOEN (0:22 tot 0:26). Eén nieuw idee: else. Dat is Engels voor "anders". Het blok onder else draait precies dan als de voorwaarde False is.
Ik wijs aan: else staat recht onder if, zonder inspringing, zonder eigen voorwaarde, met een dubbele punt.
Voor klik 1: "Iedereen schrijft op wat er bij 120 op het scherm komt."
Vanaf klik 2 zegt de klas de drie vragen mee: "Wat is de vraag?" "True of False?" "Welke regels draaien?"
Klik 1 en 2: "Ik typ 120. Is 120 groter dan of gelijk aan 140?"
Klik 3: "False. Het blok onder if sla ik over, het blok onder else draait."
Klik 4: "Regel 6 springt niet in en draait altijd. De twee wegen komen weer samen."
Klik 5 en 6: "Nu typ ik 140, de grens van het begin. Is 140 groter dan of gelijk aan 140?"
Klik 7: "Er staat 'of gelijk aan', dus True. Het blok onder if draait, else sla ik over." Voor deze klik schrijft iedereen True of False op het wisbordje.
Klik 8: "En weer regel 6. Er draait altijd precies één van de twee blokken."
Nooit allebei, nooit geen van beide.
-->

---
clicks: 1
---

# Je typt 50. Wat print dit programma?

```python
punten = int(input("Punten? "))
if punten > 50:
    print("gewonnen")
else:
    print("verloren")
print("klaar")
```

<Keuze :opties="['gewonnen en klaar', 'verloren en klaar', 'gewonnen, verloren en klaar', 'alleen verloren']" :goed="1" />

<!--
CONTROLE 5 (0:26 tot 0:28). Wisbordjes, tegelijk omhoog.
Goed is B: 50 > 50 is False, dus het blok onder else draait. Regel 6 springt niet in en draait altijd.
Wie A kiest, leest > als >=. Terug naar de rij 140 > 140.
Wie C kiest, denkt dat beide blokken draaien. Er draait er altijd precies één.
Wie D kiest, denkt dat regel 6 bij de else hoort. Kijk naar de inspringing.
Heeft minder dan 80% het goed, teken dan het diagram van de vorige slide op het bord voor dit programma, met 50 als balletje.
-->

---
clicks: 1
---

# Samen: even of oneven op het werkblad

Opdracht 1. Schrijf per invoer op welke regels draaien.

```python
getal = int(input("Getal? "))
if getal % 2 == 0:
    print("even")
else:
    print("oneven")
print("klaar")
```

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Opdracht 1c: schrijf de uitvoer bij invoer 10 op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:28 tot 0:34). Op papier.
1a (invoer 8) vul ik op het bord in, de klas zegt voor. Ik reken de voorwaarde in stappen uit: 8 % 2 is 0, en 0 == 0 is True.
1b (invoer 7) in tweetallen. 1c is een ander programma, dat staat op het werkblad: alleen.
Dan klikken en op het wisbordje: de uitvoer van 1c bij invoer 10. Goed: "Level omhoog!" en daaronder "Je hebt 0 punten".
Wie "Je hebt 10 punten" schrijft, leest >= als > of slaat regel 4 over. Wie alleen "Level omhoog!" schrijft, denkt dat regel 5 bij de if hoort.
Heeft minder dan 80% het goed, doe dan 1c samen op het bord, regel voor regel, en laat daarna pas zelfstandig werken beginnen.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 2, 3 en 4
- Vwo: 4, 5 en 7
- De eerste twee minuten werk je alleen
- Vast? Lees een hint, dan je buur

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Havo: 7. Thuis havo: 4 afmaken en 6. Thuis vwo: 5 en 7 afmaken en 6.

</div>

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Begin pas als controle 5 en 6 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (havo: opdracht 7).
Na de eerste twee minuten ga ik naar wie controle 5 of 6 fout had: samen doen we opdracht 3. Over de aanpak vraag ik: "Hoe controleer je dat?" of "Wat is je volgende stap?"
Opdracht 3 en 4b zijn op de computer.
Veel gezien: de dubbele punt vergeten, = typen waar == moet, else laten inspringen, int() vergeten bij de invoer.
Huiswerk havo: opdracht 4 afmaken en opdracht 6, ongeveer 20 minuten. Huiswerk vwo: wat nog niet af is van 5 en 7, en opdracht 6, ongeveer 20 minuten.
-->

---
layout: default
class: cols-2-slide
---

# Laat zien wat je meeneemt

<div class="cols-2">
<div>

```python
getal = int(input("Getal? "))
if getal > 12:
    print("groot")
else:
    print("klein")
print("klaar")
```

</div>
<div>

1. True of False: `7 != 7` en `5 <= 5`
2. Je typt 12. Wat print het programma?
3. Schrijf zelf: onder 0 graden "Het vriest", anders "Geen vorst"
4. Wat snap je nog niet?

</div>
</div>

<!--
EXIT-TICKET (0:45 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) False en True. 2) klein en klaar, want 12 > 12 is False. 3) if temperatuur < 0: print("Het vriest") else: print("Geen vorst"), met dubbele punten en inspringing.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 2 goed, dan doe ik bij de ophaalvraag van D1.6 het diagram van slide 12 nog een keer op het bord.
-->

---
layout: end
---

# En bij drie mogelijkheden?

Volgende les: elif, and en or

<!--
AFSLUITING, terwijl ik de briefjes ophaal. Vooruitblik op D1.6. Met if en else kiest je programma uit twee wegen. Een bioscoop heeft een kinderkaartje, een jongerenkaartje en een gewoon kaartje. Dat zijn er drie. Hoe doe je dat?
-->
