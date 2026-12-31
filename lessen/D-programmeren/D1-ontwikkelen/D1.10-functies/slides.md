---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.10 Functies: een stuk code een naam geven"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Functies

Drie keer hetzelfde refrein typen. Moet dat echt?

<!--
VOORAF. Les D1.10. Vorige les: practicum raad het getal (D1.9). Volgende les: parameters en return (D1.11).
Klaarleggen: wisbordjes en stiften, werkblad D1.10 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Hoeveel regels komen er op het scherm?

```python
for i in range(3):
    print("Hoi")
print("Doei")
```

<Keuze :opties="['3', '4', '6', '2']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.8: wat ingesprongen staat, hoort bij de lus. Wat weer tegen de kantlijn staat, niet.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: drie keer Hoi, één keer Doei.
Wie C kiest, denkt dat print("Doei") ook bij de lus hoort: wijs het inspringen aan. Wie A kiest, vergeet de laatste regel.
Ophaalvraag uit S.2, mondeling, beurt willekeurig: "In S.2 schreef je herhaal 4 keer in plaats van een rij losse regels. Wat won je daarmee?" Korter, en je past het op één plek aan.
Brug: "Inspringen zegt wat bij elkaar hoort. Dat heb ik vandaag weer nodig. En een lus herhaalt iets direct achter elkaar. Wat als de herhaling verspreid door het programma zit?"
-->

---
layout: statement
---

# De band wil één regel van het refrein veranderen

Werkblad, opdracht 1. In tweetallen, vier minuten.

<!--
ONTDEKKEN (0:03 tot 0:07). Op het werkblad staat een programma dat een lied print: drie coupletten, na elk couplet hetzelfde refrein. Twaalf regels.
Opdracht: "tot het werkt!" moet "tot de bel gaat!" worden. Omcirkel elke regel die je moet aanpassen. Daarna vraag b tot en met d.
Ik loop rond en luister. Ik zeg nog niets over functies. Vragen die helpen: "Weet je zeker dat je ze allemaal hebt?" "Wat als het lied twintig coupletten had?"
Vraag d ("hoe doet een liedboekje dit?") is de sleutel: daar staat het refrein één keer, en verder alleen het woord Refrein.
-->

---
clicks: 2
---

# Op hoeveel plekken moet je iets veranderen?

<Lied />

<!--
ONTDEKKEN (0:07 tot 0:10). Eerst een leerling het antwoord laten zeggen, dan klikken.
Klik 1: de regel staat op drie plekken. "Wat gebeurt er als ik er één vergeet?" Dan zingt de band twee verschillende refreinen. Zo ontstaan fouten.
"Kan een for-lus dit oplossen?" Een gewone lus niet: tussen de refreinen staat steeds een ander couplet. Zegt iemand: met een if per couplet? Klopt, dat werkt. Vraag dan: "Is het lied nu makkelijker te lezen? En als het refrein ook een keer vooraf moet?"
Klik 2: drie keer precies hetzelfde blok. "Hoe lost een liedboekje dit op?" Laat een leerling het zeggen: het refrein staat er één keer, daarna staat er alleen nog het woord Refrein.
-->

---
layout: statement
---

# Schrijf het blok één keer en geef het <Marker>een naam</Marker>

Daarna noem je alleen nog de naam.

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin, net door een leerling gezegd. Nu krijgt het een naam: zo'n blok code met een naam heet een functie.
"Jullie gebruiken al weken functies: print, input, int, range. Iemand anders heeft die geschreven. Vandaag maak je er zelf een."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Zelf een functie schrijven en aanroepen
- De volgorde en de uitvoer voorspellen
- Uitleggen waarom een functie beter is

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na het lied: de leerlingen hebben het probleem dan zelf gevoeld.
Waarom dit ertoe doet: elk programma van meer dan een scherm bestaat uit functies. Je schrijft iets één keer, verbetert het op één plek, en de naam vertelt wat het doet.
-->

---
clicks: 1
---

# Wat komt er op het scherm?

```python
def refrein():
    print("La la la")
    print("Wij gaan door")

print("Start")
```

<Keuze :opties="['La la la, Wij gaan door, Start', 'Alleen Start', 'refrein en Start', 'Niets']" :goed="1" />

<!--
UITLEG stap 1 en CONTROLE 1 (0:12 tot 0:14). Eerst lees ik de code voor: "def is kort voor definieer. Daarna de naam die ik zelf kies, twee haakjes en een dubbele punt. Wat eronder ingesprongen staat, is het blok dat bij de naam hoort. Net als bij if en for."
Dan voorspellen op het wisbordje, tegelijk omhoog, dan klikken.
Goed is B. Veel leerlingen kiezen A: zij denken dat Python het blok uitvoert zodra hij het leest. Dat is precies het punt van deze stap. Ik ga niet in discussie, de volgende slide laat het zien.
Wie C kiest, denkt dat de naam zelf wordt geprint. Wie D kiest, ziet regel 5 over het hoofd.
-->

---
clicks: 2
---

<script setup>
const codeA = `def refrein():
    print("La la la")
    print("Wij gaan door")

print("Start")`
const stappenA = [
  { regel: 1, kent: 'refrein()', zeg: 'def: ik onthoud dat de naam refrein bij dit blok hoort. Ik voer het blok niet uit. Op het scherm gebeurt niets.' },
  { regel: 5, uit: 'Start', zeg: 'Regel 2 en 3 sla ik over: die horen bij de functie. De eerste regel tegen de kantlijn is regel 5.' },
]
</script>

# def onthoudt het blok en voert het niet uit

<GeheugenSpoor :code="codeA" :stappen="stappenA" zonder-geheugen met-kent />

<!--
UITLEG stap 1 (0:14 tot 0:16). Eén nieuw idee: een functie definiëren is een recept opschrijven, niet koken.
Klik 1: "Ik lees def. Ik onthoud: de naam refrein hoort bij dit blok. Rechts zie je dat ik de naam nu ken. Op het scherm komt niets."
De klas let op wanneer er iets op het scherm komt. Een leerling verklaart waarom refrein nog niets print.
Klik 2: "Het blok sla ik over. Ik ga verder bij de eerste regel die weer tegen de kantlijn staat. Start."
CONTROLE 2, wisbordje: "Is refrein() een definitie, ja of nee?" (nee: een definitie begint met def, refrein() is een aanroep).
CONTROLE 2b, wisbordje: "Drie `print`-regels onder elkaar, zonder `def` erboven. Is dat een functie, ja of nee?" (nee: een functie heeft een naam en begint met def).
Vraag: "Het refrein is nooit geprint. Wat moet ik doen om het wel te laten printen?" De naam noemen. Dat is de volgende stap.
Nog niet: iets tussen de haakjes (D1.11), iets teruggeven (D1.11).
-->

---
clicks: 11
---

<script setup>
const codeB = `def refrein():
    print("La la la")
    print("Wij gaan door")

print("Couplet 1")
refrein()
print("Couplet 2")
refrein()`
const stappenB = [
  { regel: 1, kent: 'refrein()', zeg: 'def: ik onthoud de naam refrein en het blok. Ik voer niets uit.' },
  { regel: 5, uit: 'Couplet 1', zeg: 'De eerste regel tegen de kantlijn. Gewoon uitvoeren.' },
  { regel: 6, roep: 'refrein()', zeg: 'Een naam met haakjes: een aanroep. Ken ik refrein? Ja. Ik leg een bladwijzer bij regel 6 en spring naar de functie.' },
  { regel: 2, uit: 'La la la', zeg: 'Ik ben nu in de functie. Eerste regel van het blok.' },
  { regel: 3, uit: 'Wij gaan door', zeg: 'Tweede regel van het blok. Het blok is klaar.' },
  { regel: 6, terug: true, zeg: 'Klaar met de functie. Terug naar de bladwijzer: regel 6 is nu af.' },
  { regel: 7, uit: 'Couplet 2', zeg: 'Ik ga verder met de regel na de aanroep.' },
  { regel: 8, roep: 'refrein()', zeg: 'Weer een aanroep. Bladwijzer bij regel 8, en springen.' },
  { regel: 2, uit: 'La la la', zeg: 'Dezelfde regels als net, voor de tweede keer.' },
  { regel: 3, uit: 'Wij gaan door', zeg: 'Het blok is weer klaar.' },
  { regel: 8, terug: true, zeg: 'Terug naar de bladwijzer, nu bij regel 8. Er komt niets meer: het programma is klaar.' },
]
</script>

# Een aanroep springt naar de functie en komt terug

<GeheugenSpoor :code="codeB" :stappen="stappenB" zonder-geheugen met-kent />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:16 tot 0:21). Eén nieuw idee: de naam met haakjes is een aanroep. Python springt naar het blok, voert het uit en komt terug op de plek waar hij was.
Ik speel de computer, één klik per denkstap:
Klik 1: "def: ik onthoud de naam refrein en het blok. Ik voer niets uit."
Klik 2: "De eerste regel tegen de kantlijn: Couplet 1."
Klik 3: "Een naam met haakjes: een aanroep. Ken ik refrein? Ja. Ik leg een bladwijzer bij regel 6 en spring naar de functie."
Klik 4: "Ik ben in de functie: La la la. Bij regel 6 ligt de bladwijzer nog."
Klik 5: "De tweede regel van het blok. Daarna is het blok op."
Klik 6: "Terug naar de bladwijzer. Regel 6 is af, de bladwijzer mag weg."
Klik 7: "Verder met de regel na de aanroep: Couplet 2."
Klik 8: "Een aanroep. Bladwijzer bij regel 8, en springen."
Klik 9: "Dezelfde regels als net, voor de tweede keer."
Klik 10: "Het blok is weer klaar."
Klik 11: "Terug naar de bladwijzer, die nu bij regel 8 ligt. Het programma is klaar."
Voor klik 3 vraag ik: "Welke regel komt hierna?" Voor klik 6: "Het blok is klaar. Waar ga ik nu heen?"
De blauwe regel met de pijl is de bladwijzer: daar ga ik verder als de functie klaar is. De klas let op de bladwijzer. Een leerling verklaart waarom ik na het blok weer bij die regel uitkom.
Vanaf klik 8 noemt de klas de regelnummers voordat ik klik. Ik zeg steeds dezelfde drie zinnen: "Is dit een aanroep?" "Bladwijzer leggen en springen." "Blok klaar, terug naar de bladwijzer."
Benoem: de haakjes horen erbij. Zonder haakjes gebeurt er niets.
CONTROLE 3, wisbordje: "Roept refrein zonder haakjes de functie aan, ja of nee?" (nee: zonder haakjes gebeurt er niets).
CONTROLE 3b, wisbordje: "De aanroep staat op regel 6. Is regel 2, de eerste regel van het blok, de bladwijzer, ja of nee?" (nee: de bladwijzer ligt bij de aanroep, regel 6).
-->

---
clicks: 1
---

# Wat komt er op het scherm?

```python
def ping():
    print("ping")
def pong():
    print("pong")

pong()
ping()
pong()
```

<Keuze :opties="['ping pong', 'pong ping pong', 'ping pong pong ping pong', 'ping pong ping']" :goed="1" />

<!--
CONTROLE 4 (0:21 tot 0:23). Wisbordjes, tegelijk omhoog. De woorden staan in het echt onder elkaar.
Goed is B: de volgorde van de aanroepen telt, niet de volgorde van de def-blokken.
Wie A kiest, leest de def-blokken als uitvoer en slaat de aanroepen over.
Wie C kiest, voert de blokken uit bij het lezen en daarna nog eens bij de aanroepen: terug naar de vorige slide, klik 1.
Wie D kiest, volgt de volgorde van de def-blokken in plaats van die van de aanroepen.
Heeft minder dan 80% het goed, dan speel ik dit programma hardop na op het bord, met een bladwijzer.
-->

---
clicks: 1
---

# En als de aanroep bovenaan staat?

```python
groet()

def groet():
    print("Hoi")
```

<Keuze :opties="['Hoi', 'Niets', 'Een foutmelding', 'Twee keer Hoi']" :goed="2" />

<!--
CONTROLE 5 (0:23 tot 0:25). Wisbordjes, tegelijk omhoog.
Goed is C: NameError: name 'groet' is not defined. Python leest van boven naar beneden. Op regel 1 heeft hij de def nog niet gezien, dus hij kent de naam nog niet.
Geen nieuw idee, wel een gevolg van stap 1: eerst onthouden, dan pas gebruiken. Net als bij een variabele.
Wie A kiest, denkt dat Python eerst het hele programma doorleest. Wie B kiest, verwacht geen foutmelding. Afspraak voor nu: de def-blokken staan bovenaan, het hoofdprogramma eronder.
-->

---
clicks: 2
---

# Met een functie verander je het op één plek

<Lied :start="2" />

<!--
UITLEG stap 3 (0:25 tot 0:28). Eén nieuw idee: waarom je dit doet. Terug naar het lied.
Voor klik 1: "Hoe ziet het lied eruit met een functie? Zeg het voor." Klik 1: het blok staat er nog één keer, met de naam refrein erop.
Klik 2: "tot het werkt!" staat nu op één plek. Eén regel aanpassen en alle drie de refreinen veranderen mee.
Tweede winst: lees regel 6 tot en met 11 hardop voor. Het hoofdprogramma leest als de opbouw van het lied: couplet, refrein, couplet, refrein. Een goede naam vertelt wat het blok doet.
Twee redenen dus: minder herhaling (en dus minder fouten), en beter leesbaar.
Sluit af op het wisbordje: "In een spel komt hetzelfde menu vier keer voor. Op hoeveel plekken pas je een regel aan als het menu een functie is?" (één).
-->

---
clicks: 1
---

# Samen: speel de computer op het werkblad

Opdracht 2. Schrijf de regelnummers op in de volgorde waarin Python ze uitvoert.

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 24px">

Opdracht 2c: schrijf de uitvoer op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:28 tot 0:34). Op papier.
2a doe ik voor op het bord en de klas zegt wat ik moet opschrijven (ik doe, jullie helpen): 1, 4, 5, 2, 6, 7, 2, 8, 2. Na regel 2 zeg ik: "Terug naar regel 5. Die staat al in het rijtje, dus ik schrijf hem niet nog een keer op."
2b in tweetallen (wij doen): 1, 5, 8, 2, 3, 9, 10, 6.
2c alleen (jij doet). Dan klikken en op het wisbordje: de uitvoer van 2c. Goed: tak tik tik tak.
Wie "tik tak tik tik tak" schrijft, voert de def-blokken uit bij het lezen. Wie "tak tik tak" schrijft, vergeet dat de lus de aanroep twee keer doet.
Heeft minder dan 80% het goed, dan doen we 2c samen op het bord. Pas daarna gaat de klas zelfstandig werken.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 3 en 4a-c. Vwo: 4 en 6
- De eerste twee minuten werk je alleen
- Vast? Lees een hint, vraag je buur
- Klaar? Begin aan opdracht 7

Thuis havo: 5 en 7. Thuis vwo: 3, 7 en de rest van 6.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Ik begin pas als controle 6 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint, dan je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Eerst de volgorde: van 0:34 tot 0:36 werkt iedereen alleen en kijk ik rond. Van 0:36 tot 0:41 zit ik aan één tafel met wie controle 6 fout had (opdracht 2b) en wie in D1.9 fase 2 niet haalde (de spoortabel van thuis). Van 0:41 tot 0:46 teken ik af wie nog op het bord staat, met één vraag per leerling. Wie niet aan de beurt komt, levert wel in; die vraag stel ik in D1.11.
Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?". Opdracht 4 is op de computer.
Dit gaat vaak mis: de haakjes vergeten bij de aanroep (er gebeurt dan niets), de dubbele punt vergeten na def, de aanroep per ongeluk ingesprongen zodat hij in het blok van de functie staat.
Huiswerk: havo maakt opdracht 5 en 7 (ongeveer 20 minuten), vwo maakt opdracht 3, 7 en de rest van 6 (ongeveer 25 minuten).
-->

---

# Laat zien wat je meeneemt

<div class="cols-2">
<div>

1. Schrijf een functie `hoera()` die Hoera! print. Roep hem twee keer aan.
2. Wat print het programma hiernaast?
3. Waarom is een functie beter dan kopiëren?
4. Wat snap je nog niet?

</div>
<div>

```python
def een():
    print("1")

print("2")
een()
print("3")
```

</div>
</div>

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) def hoera(): met daaronder ingesprongen print("Hoera!"), en twee keer hoera() tegen de kantlijn. 2) 2, 1, 3 onder elkaar. 3) Je hoeft het maar op één plek te veranderen, of: het programma is korter en beter te lezen.
Ik sorteer de briefjes na de les op vraag 2: dat bepaalt de start van D1.11.
-->

---
layout: end
---

# En als het refrein elke keer iets anders moet zijn?

Volgende les: een functie iets meegeven en iets terug laten sturen

<!--
AFSLUITING (0:49). Vooruitblik op D1.11. De functie van vandaag doet elke keer precies hetzelfde. Volgende les geef je hem iets mee tussen de haakjes, en geeft hij iets terug.
-->
