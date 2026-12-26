---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.27 Objecten laten samenwerken"
info: Informatica vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Objecten laten samenwerken

Hoe weet een team wie er nog leeft?

<!--
VOORAF. Les D1.27, alleen vwo. Vorige les: klassen en objecten (D1.26). Volgende les: recursie (D1.28).
Klaarleggen: wisbordjes en stiften, werkblad D1.27 (één per leerling), briefjes voor het exit-ticket, de vier rolkaarten uit het lesplan (drie spelers, één team). Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Wat zet dit programma op het scherm?

```python
noor = Speler("Noor")
noor.raak()
noor.raak()
print(noor.leeft())
```

<Keuze :opties="['False', '1', 'None', 'True']" :goed="3" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.26: de klasse Speler, met raak en leeft (opdracht 2a daar). De klasse staat op het werkblad, na opdracht 1.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is D: een nieuwe speler heeft 3 levens, twee keer raak maakt 1, en 1 > 0 is True.
Wie A kiest, telt drie keer af of leest > als >=. Wie B kiest, geeft het attribuut levens in plaats van wat leeft teruggeeft. Wie C kiest, denkt dat leeft niets teruggeeft.
Vervolgvraag, eerst aan wie bij het exit-ticket van D1.26 op vraag 2 vastliep: "Wat is self op het moment dat Python in raak is?" Het object van noor, het object voor de punt.
Tweede vraag mondeling, uit B1.2 (een eerdere unit): "Een lijst heeft 500 namen. Hoeveel vergelijkingen kost lineair zoeken hoogstens, in het ergste geval?" 500. Het team loopt straks zijn spelers op dezelfde manier langs. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
-->

---

# Hoeveel spelers van team Rood leven nog?

Vier leerlingen spelen een object. De klas roept methoden aan.

- Een object leest alleen zijn eigen kaart
- Het team leest geen kaarten van spelers
- Het team roept wel hun methoden aan

<!--
ONTDEKKEN (0:03 tot 0:10). Rollenspel, het draaiboek staat in het lesplan. Vier leerlingen voor de klas: Noor, Daan en Yara zijn een Speler, de vierde is Team Rood. Iedereen krijgt zijn rolkaart.
1. De klas roept aan: daan.raak() drie keer, yara.raak() één keer. De spelers strepen levens weg.
2. Ik roep rood.aantal_levend() aan. Op de kaart van het team staat daar niets. Werkblad, opdracht 1a, in tweetallen: schrijf op wat het team moet doen. Een tweetal leest voor, het team voert het uit. Antwoord: 2.
3. De klas roept drie keer noor.raak() aan. Werkblad 1b: mag het team zijn antwoord van net geven? Het team vraagt het opnieuw. Antwoord: 1.
4. Werkblad 1c: wat houdt het team vast, de spelers zelf of een lijstje met hun levens?
Ik zeg nog niets over attributen of lijsten.
-->

---
layout: statement
---

# Een object <Marker>vraagt</Marker> het aan een ander object

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking van de klas in één zin. Het team kijkt niet op de kaart van een speler: het roept een methode van die speler aan. En het team houdt de spelers zelf vast, geen kopie van hun gegevens. Daarom klopt het antwoord ook nadat Noor is geraakt.
Zo werken objecten samen. Vandaag schrijven we dat in Python.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een regel met meerdere punten lezen
- Een methode schrijven die objecten langsloopt
- Voorspellen wat een gedeeld object doet

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na het rollenspel: de klas heeft het vragen en het vasthouden dan zelf gevonden.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug.
Waarom dit ertoe doet: een groter programma bestaat nooit uit één klasse. Een spel heeft teams met spelers, een winkel een wagen met producten. Wie objecten kan laten samenwerken, kan een groot programma opbouwen uit kleine stukken die elk hun eigen werk doen.
-->

---
clicks: 7
---

<script setup>
const codeA = `class Team:
    def __init__(self, naam):
        self.naam = naam
        self.spelers = []

    def voeg_toe(self, speler):
        self.spelers.append(speler)

noor = Speler("Noor")
daan = Speler("Daan")
rood = Team("Rood")
rood.voeg_toe(noor)
rood.voeg_toe(daan)
print(rood.spelers[1].naam)`
const stappenA = [
  { regel: 1, zeg: 'Een tweede mal: Team. De klasse Speler van vorige les staat erboven; die laat ik hier weg.' },
  { regel: 10, maak: [{ id: 'a', klasse: 'Speler' }, { id: 'b', klasse: 'Speler' }], zet: { a: { naam: '"Noor"', levens: 3 }, b: { naam: '"Daan"', levens: 3 } }, hang: { noor: 'a', daan: 'b' }, zeg: 'Twee spelers, zoals vorige les. Elke kaart heeft nu een nummer.' },
  { regel: 11, maak: { id: 'c', klasse: 'Team' }, zet: { c: { naam: '"Rood"', spelers: [] } }, hang: { rood: 'c' }, zeg: 'Team met haakjes: een nieuwe kaart, __init__ vult hem. Het attribuut spelers is een lege lijst.' },
  { regel: 6, wacht: [12], hang: { self: 'c', speler: 'a' }, zeg: 'rood.voeg_toe(noor). Voor de punt staat rood: dat is self. De parameter speler is een tweede naamkaartje aan kaart 1.' },
  { regel: 7, wacht: [12], zet: { c: { spelers: [{ naar: 'a' }] } }, zeg: 'In de lijst van het team komt geen kopie van Noor. De lijst houdt kaart 1 zelf vast.' },
  { regel: 13, hang: { self: null, speler: null }, zet: { c: { spelers: [{ naar: 'a' }, { naar: 'b' }] } }, zeg: 'Hetzelfde voor daan. De lijst houdt nu kaart 1 en kaart 2 vast.' },
  { regel: 14, uit: 'Daan', zeg: 'Van links naar rechts: het team, zijn lijst spelers, de kaart op index 1, de naam op die kaart.' },
]
</script>

# Een attribuut kan objecten vasthouden

<ObjectSpoor :code="codeA" :stappen="stappenA" klein nummers />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:12 tot 0:18). Eén nieuw idee: een attribuut kan een lijst met andere objecten zijn. De lijst houdt de kaarten zelf vast, geen kopieën.
Ik speel de computer, één klik per denkstap, en lees elke zin onder de code hardop voor. Na klik 7 vraag ik: "Hoe vraag je de levens van de eerste speler op?" rood.spelers[0].levens. Vaste vraag: "Welke kaart houdt wie vast?"
Klik 4: twee naamkaartjes aan kaart 1, noor en speler. Dat is het naamkaartje uit D1.13.
Klik 5: in de lijst staat het nummer van de kaart. Zo teken ik "houdt vast".
Waar de klas op let: welke kaart houdt wie vast? Na klik 7 verklaart een leerling in eigen woorden hoe ik de uitdrukking las.
Voor klik 7: "Wat komt er op het scherm?" Eerst voorspellen. Dan lees ik de regel in vier stappen van links naar rechts, zoals bij leerlingen[1]["cijfer"] in D1.17: eerst de kaart, dan wat erop staat.
-->

---
clicks: 1
---

<script setup>
const code = t => `<code style="font-size: 22px; white-space: nowrap">${t}</code>`
</script>

# Wat komt er op het scherm?

Team Rood kreeg eerst Noor, toen Daan, toen Yara.

```python
print(rood.spelers[2].naam)
```

<Keuze :opties="['Daan', 'Yara', 'Rood', 'Een foutmelding']" :goed="1" />

<!--
CONTROLE 1 (0:18 tot 0:20). Wisbordjes, tegelijk omhoog. Doel 1. De spelers zijn in deze volgorde toegevoegd: Noor, Daan, Yara.
Goed is B: het team, zijn lijst, de kaart op index 2 (de derde), de naam op die kaart.
Wie A kiest, telt de indexen vanaf 1. Wie C kiest, stopt bij het team en leest daar de naam. Wie D kiest, denkt dat twee punten achter elkaar niet mogen.
Minder dan 80% goed: terug naar de vorige slide, klik 7, en samen rood.spelers[0].levens lezen in vier stappen.
CONTROLE 1b, wisbordje: "Na rood.voeg_toe(noor): houdt rood een kopie van noor vast, ja of nee?" (nee: de kaart van noor zelf). Wie ja zegt, denkt dat voeg_toe een kopie maakt: terug naar de vorige slide, klik 5.
-->

---
clicks: 11
---

<script setup>
const codeB = `# in de klasse Speler
    def leeft(self):
        return self.levens > 0

# in de klasse Team
    def aantal_levend(self):
        aantal = 0
        for speler in self.spelers:
            if speler.leeft():
                aantal = aantal + 1
        return aantal

print(rood.aantal_levend())`
const stappenB = [
  { maak: [{ id: 'a', klasse: 'Speler' }, { id: 'b', klasse: 'Speler' }, { id: 'c', klasse: 'Team' }], zet: { a: { naam: '"Noor"', levens: 3 }, b: { naam: '"Daan"', levens: 0 }, c: { naam: '"Rood"', spelers: [{ naar: 'a' }, { naar: 'b' }] } }, hang: { noor: 'a', daan: 'b', rood: 'c' }, zeg: 'Het team van net. Daan is intussen drie keer geraakt: 0 levens.' },
  { regel: 6, wacht: [13], hang: { self: 'c' }, zeg: 'rood.aantal_levend(). Voor de punt staat rood: self is het team.' },
  { regel: 7, wacht: [13], vars: { aantal: 0 }, zeg: 'Een gewoon vakje om te tellen. Het begint op 0.' },
  { regel: 8, wacht: [13], hang: { speler: 'a' }, zeg: 'De lus pakt de eerste kaart uit de lijst van het team: kaart 1.' },
  { regel: 2, wacht: [13, 9], hang: { self2: 'a' }, zeg: 'speler.leeft(). Het team leest de kaart niet zelf: het vraagt het aan de speler. In leeft is self kaart 1.' },
  { regel: 3, wacht: [13, 9], geeft: 'True', zeg: '3 is groter dan 0. De speler geeft True terug aan het team.' },
  { regel: 10, wacht: [13], hang: { self2: null }, vars: { aantal: 1 }, zeg: 'Het antwoord was True, dus het team telt er 1 bij.' },
  { regel: 8, wacht: [13], hang: { speler: 'b' }, zeg: 'De volgende kaart uit de lijst: kaart 2.' },
  { regel: 3, wacht: [13, 9], hang: { self2: 'b' }, geeft: 'False', zeg: 'Dezelfde vraag aan een ander object. Nu is self in leeft kaart 2. 0 is niet groter dan 0: False.' },
  { regel: 11, wacht: [13], hang: { self2: null, speler: null }, geeft: '1', zeg: 'De lijst is op. Het team geeft zijn telling terug.' },
  { regel: 13, hang: { self: null }, vars: { aantal: null }, uit: '1', zeg: 'Eén aanroep van buiten. Het team heeft daarvoor twee keer een speler iets gevraagd.' },
]
</script>

# Het team vraagt het aan elke speler

<ObjectSpoor :code="codeB" :stappen="stappenB" klein nummers />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:20 tot 0:26). Eén nieuw idee: een methode van het ene object roept een methode van een ander object aan. Dit is het rollenspel in Python. Ik lees elke zin onder de code hardop voor.
Vaste vraag bij elke aanroep: "Wie staat er voor de punt?" Waar de klas op let: aan welke kaart hangt self, in welke methode?
Klik 5 is de klik waar het om gaat: er hangen twee kaartjes self. Elke methode heeft zijn eigen self, in zijn eigen kader (D1.12). In aantal_levend is self het team, in leeft de speler.
Voor klik 9: "Aan welke kaart hangt self in leeft nu?" Kaart 2. Na klik 11 verklaart een leerling waarom het team de speler vraagt en niet zelf de kaart leest.
Na klik 11: "Hoe vaak is leeft aangeroepen?" Twee keer. "En met dertig spelers?" Dertig keer, en de regel print verandert niet.
-->

---
clicks: 1
---

<script setup>
const code = t => `<code style="font-size: 22px; white-space: nowrap">${t}</code>`
const opties = [
  code('if leeft(speler):'),
  code('if self.leeft():'),
  code('if speler.leeft():'),
  code('if Speler.leeft():'),
]
</script>

# Welke regel vraagt een speler of hij leeft?

De regel staat in de lus van `aantal_levend`, in de klasse `Team`.

<Keuze :opties="opties" :goed="2" />

<!--
CONTROLE 2 (0:26 tot 0:28). Wisbordjes, tegelijk omhoog. Doel 2. De vorige slide is weg: de klas moet de regel zelf kiezen.
Goed is C: het object dat het weet staat voor de punt.
Wie A kiest, schrijft de losse functie van vóór D1.26: een NameError. Wie B kiest, vraagt het aan het team zelf: self is hier het team, en een team heeft geen methode leeft (AttributeError). Wie D kiest, vraagt het aan de mal in plaats van aan één speler.
Minder dan 80% goed: terug naar de vorige slide, klik 4 en 5, met de vraag "Wie weet het antwoord?"
-->

---
clicks: 7
---

<script setup>
const codeC = `noor = Speler("Noor")
rood = Team("Rood")
blauw = Team("Blauw")
rood.voeg_toe(noor)
blauw.voeg_toe(noor)
noor.raak()
print(rood.spelers[0].levens)
print(blauw.spelers[0].levens)`
const stappenC = [
  { regel: 1, maak: { id: 'a', klasse: 'Speler' }, zet: { a: { naam: '"Noor"', levens: 3 } }, hang: { noor: 'a' }, zeg: 'Eén speler. Eén kaart.' },
  { regel: 3, maak: [{ id: 'r', klasse: 'Team' }, { id: 'b', klasse: 'Team' }], zet: { r: { naam: '"Rood"', spelers: [] }, b: { naam: '"Blauw"', spelers: [] } }, hang: { rood: 'r', blauw: 'b' }, zeg: 'Twee teams, allebei nog leeg.' },
  { regel: 4, zet: { r: { spelers: [{ naar: 'a' }] } }, zeg: 'Team Rood houdt kaart 1 vast.' },
  { regel: 5, zet: { b: { spelers: [{ naar: 'a' }] } }, zeg: 'Team Blauw houdt dezelfde kaart vast. Er is geen tweede Noor gemaakt.' },
  { regel: 6, zet: { a: { levens: 2 } }, zeg: 'noor.raak(). Er verandert één kaart. Hoeveel plekken zien dat?' },
  { regel: 7, uit: '2', zeg: 'Team Rood kijkt op kaart 1: 2 levens.' },
  { regel: 8, uit: '2', zeg: 'Team Blauw kijkt op dezelfde kaart: ook 2. Een gedeeld object verandert voor iedereen.' },
]
</script>

# Twee teams, één Noor. Wat print dit?

<ObjectSpoor :code="codeC" :stappen="stappenC" nummers />

<!--
UITLEG stap 3 (0:28 tot 0:30). Eén nieuw idee: twee objecten kunnen hetzelfde object vasthouden. Het is dan gedeeld, niet gekopieerd.
Ik lees na elke klik de zin onder de code voor. Eerst voorspellen, bij klik 0: "Wat printen regel 7 en 8?" Een paar leerlingen zeggen het hardop. Veel gehoord: 2 en 3. Wie 7b van D1.26 deed, schrijft zijn antwoord op en zegt nog niets.
Waar de klas op let: hoeveel kaarten zijn er, en wie houdt ze vast? Na klik 7 verklaart een leerling waarom Rood en Blauw hetzelfde zien.
Klik 4 is de klik waar het om gaat: twee lijsten met hetzelfde nummer erin. Eén kaart, drie plekken die hem vasthouden: het naamkaartje noor en twee lijsten.
Dit is het naamkaartje uit D1.13 (q = p), nu met objecten.
-->

---
clicks: 1
---

# Noor zit in team Rood. Wat print dit?

```python
noor = Speler("Noor")
rood = Team("Rood")
rood.voeg_toe(noor)
noor.raak()
noor.raak()
noor.raak()
print(rood.aantal_levend())
```

<Keuze :opties="['0', '1', '3', 'Een foutmelding']" :goed="0" />

<!--
CONTROLE 3 (0:30 tot 0:32). Wisbordjes, tegelijk omhoog. Doel 3.
Goed is A: het team houdt de kaart van noor zelf vast. Na drie keer raak staat daar 0 levens, en het team vraagt het op het moment van de aanroep.
Wie B kiest, denkt dat het team bij voeg_toe een kopie kreeg, met nog 3 levens. Wie C kiest, haalt aantal_levend en het attribuut levens door elkaar. Wie D kiest, denkt dat je noor niet meer mag gebruiken nu hij in een team zit.
Minder dan 80% goed: terug naar de vorige slide, klik 4 en 5. Daarna teken ik dit programma op het bord: één kaart, een naamkaartje en een lijst die hem vasthoudt.
CONTROLE 3b, wisbordje: "Twee spelers heten allebei Sam. Zijn dat één gedeeld object, ja of nee?" (nee: twee kaarten, elk met een eigen naamkaartje; gedeeld is één kaart op twee plekken). Wie ja zegt, denkt dat gelijke waarden één object maken.
-->

---
clicks: 1
---

# Samen: het team krijgt twee methoden erbij

Werkblad, opdracht 2.

- 2a: maak `totaal_levens`, samen op het bord
- 2b: maak `raak_iedereen`, met je buur
- 2c: voorspel de uitvoer, alleen

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Schrijf de drie getallen van 2c op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:32 tot 0:37). Ik doe, wij doen, jij doet.
2a pas ik op het bord aan, hardop, vanuit aantal_levend: "Wie weet hoeveel levens een speler heeft? De speler. Ik loop de lijst van het team langs en tel van elke speler de levens op. In het spel mocht het team niet lezen. In Python mag het wel: speler.levens. De afspraak: lezen mag met een punt. Bestaat er een methode voor, zoals leeft, dan gebruik je die. Veranderen doet het object zelf."
2b in tweetallen: raak_iedereen roept van elke speler raak aan. Eén tweetal leest voor. Het team verandert de levens niet zelf: het vraagt het aan de speler.
2c alleen. Dan klikken: de drie getallen op het wisbordje. Goed: 4 2 2.
Wie 4 2 3 schrijft, denkt dat blauw.spelers[2] een kopie van daan is. Wie 5 2 3 schrijft, heeft die regel overgeslagen. Wie 4 3 2 schrijft, telt Yara met 0 levens nog mee.
Minder dan 80% goed: 2c samen op het bord met vier kaarten, zelfstandig werken inkorten.
-->

---

# Nu jij: werk verder op het werkblad

- Basisroute: opdracht 3, dan 4a
- Verdiepingsroute: 4a, dan 6a en 6b
- Twee minuten alleen, dan je buur, dan ik
- Klaar? Opdracht 7

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Thuis basis: 4a tot en met 4d en 5a tot en met 5d. Thuis verdieping: 4b tot en met 4d, 5 en 6c tot en met 6g.

</div>

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 3 en 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Wie bij controle 3 of 4 twijfelde, werkt eerst met mij aan opdracht 3. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Opdracht 3 en 6a en 6b zijn op papier, opdracht 4 is op de computer. De basisroute komt in de les tot een begin van 4a en maakt hem thuis af. De klasse Nummer hebben de leerlingen als huiswerk van D1.26 gemaakt (opdracht 5 daar); hij staat ook op het werkblad.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Veel gezien: nummers zonder self. ervoor, self.nummers.seconden in plaats van nummer.seconden (de lijst heeft geen seconden, één nummer wel), en de lijst buiten __init__ maken.
Huiswerk: basisroute 4a afmaken, 4b tot en met 4d en 5a tot en met 5d (ongeveer 30 minuten), verdiepingsroute 4b tot en met 4d, opdracht 5 en 6c tot en met 6g (ongeveer 30 minuten). Opdracht 7 is extra.
-->

---

<style>
.slidev-layout .exit-code pre.shiki { font-size: 17px !important; }
</style>

# Schrijf je antwoorden op een briefje

<div class="cols-2">
<div class="exit-code">

```python
class Kast:
    def __init__(self):
        self.boeken = []

    def zet_erin(self, boek):
        self.boeken.append(boek)

    def totaal_paginas(self):
        totaal = 0
        for boek in self.boeken:
            totaal = totaal + ...
        return totaal
```

</div>
<div>

In `kast` zitten boek `a` (titel Duinpad, paginas 200) en boek `b` (titel Zeewind, paginas 150).

1. Wat geeft `kast.boeken[1].titel`?
2. Wat hoort op de puntjes?
3. Daarna: `b.paginas = 250`. Wat geeft `kast.totaal_paginas()`?
4. Wat snap je nog niet?

</div>
</div>

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur. Een Boek heeft de attributen titel en paginas; a is als eerste in de kast gezet.
Antwoorden: 1: Zeewind. 2: boek.paginas. 3: 450 (200 + 250): de kast houdt boek b zelf vast.
Ik sorteer de briefjes na de les op vraag 3. Wie 350 antwoordt, denkt dat de kast een kopie heeft. Die leerlingen spreek ik aan het begin van de volgende les kort aan, met de tekening van slide 10.
Na de les noteer ik per antwoord het percentage: vraag 1 Zeewind, Duinpad of anders, vraag 2 boek.paginas of anders, vraag 3 de 450, de 350 of anders.
-->

---
layout: end
---

# Mag een functie zichzelf aanroepen?

Volgende les: recursie

<!--
AFSLUITING (0:50). Vooruitblik op D1.28. Vandaag riep een methode een methode van een ander object aan. In D1.12 riep een functie een andere functie aan. Mag een functie ook zichzelf aanroepen? En houdt dat ooit op?
-->
