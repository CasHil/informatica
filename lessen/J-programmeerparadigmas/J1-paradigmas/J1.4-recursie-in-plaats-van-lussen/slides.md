---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "J1.4 Recursie in plaats van lussen"
info: Informatica havo/vwo, keuzethema J Programmeerparadigma's, subdomein J1 Alternatief paradigma.
layout: cover
---

# Recursie in plaats van lussen

Kun je herhalen zonder lus?

<!--
Les J1.4. Vorige les: J1.3 Functies doorgeven (map, filter, reduce). Volgende les: J1.5 Objectgeoriënteerd.
Klaarleggen: wisbordjes en stiften, werkblad J1.4 (één per leerling), exit-tickets, vier tot zes leerlingen voor het spel.
-->

---
clicks: 1
---

# Welke waarden krijgt totaal na elkaar?

```python
totaal = 0
for getal in [3, 1, 4]:
    totaal = totaal + getal
```

<Keuze :opties="['3, 1, 4', '0, 8', '0, 3, 4, 8', '3, 4, 8']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit D1.8 en D1.14: een lus met een totaal.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Pas daarna klik ik.
Goed is C: het vakje begint met 0 en krijgt daarna drie keer een nieuwe waarde. Wie A kiest, kijkt naar de lijst en niet naar het vakje. Wie B kiest, ziet alleen begin en eind. Wie D kiest, vergeet de beginwaarde 0.
Vervolgvraag mondeling: "Hoe vaak is de inhoud van dat ene vakje veranderd?" Drie keer (na de beginwaarde 0). Dat veranderen is straks het hele idee.
Tweede ophaalvraag mondeling, uit het dagelijks leven: "Je legt borden op een stapel. Welk bord pak je als eerste weer weg?" Het laatste dat erop kwam. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dat heb ik straks nodig bij de kaders die op elkaar liggen.
-->

---
layout: statement
---

# Tel de rij op. Niemand mag iets doorkrassen.

Je ziet alleen je buur. Wat zegt iedereen?

<!--
ONTDEKKEN (0:04 tot 0:08). Vier leerlingen staan op een rij voor de klas, elk met een kaartje: 3, 1, 4 en 2. Naast de laatste staat een lege stoel.
Eerst de gewone manier, één minuut: ik loop langs de rij met een totaal op het bord en kras het door bij elk getal: 0, 3, 4, 8, 10. Het vakje totaal verandert vier keer.
Dan de nieuwe regel (zoals in J1.2: een functie verandert niets buiten zichzelf): op het bord mag niets doorgekrast worden en niemand houdt een tussentotaal bij. Iedereen ziet alleen zijn eigen kaartje en zijn buur rechts. Ik vraag alleen de eerste leerling: "Wat is de som van de hele rij?"
De klas bedenkt in tweetallen wat iedereen zegt (werkblad, opdracht Ontdekken a). Bij deze slide alleen vraag a. De tabel van b vullen we in bij slide 4. Ik zeg nog niets over recursie. Vragen die helpen: "Wat kan Sam zelf weten?" "Wat moet hij aan Noor vragen?" "Wat zegt de laatste leerling aan de lege stoel?"
Vwo-leerlingen kennen recursie uit D1.28. Ik laat hen eerst meedoen als leerling in de rij en verklap niets.
-->

---
clicks: 9
---

# Iedereen geeft zijn getal plus het antwoord van de buur

<RijSom />

<!--
ONTDEKKEN (0:08 tot 0:11). Eerst laat ik de klas voorspellen: "Wat staat er straks onder Yara?" Dan klik ik.
Klik 1 tot en met 4: de vraag gaat naar rechts. Elke leerling zegt: "Ik weet mijn getal. Wat is de som van de rest?" Blauw is een leerling die wacht.
Klik 5: de lege stoel. "Wat is de som van niemand?" De klas zegt 0. Ik vraag: "Waarom niet 1?" Dan zou de uitkomst één te groot zijn (werkblad Ontdekken d).
Klik 6 tot en met 9: de antwoorden komen terug, van rechts naar links: 2, 6, 7, 10. Vóór elke klik zegt de klas het getal.
De klas let op welke leerling als eerste zijn antwoord weet. Een leerling verklaart waarom dat de lege stoel is.
Ik wijs op wat er NIET gebeurt: niemand kraste iets door. Elk antwoord is één keer opgeschreven. Elke leerling deed één klein ding: zijn getal plus het antwoord van de buur.
-->

---
layout: statement
build: words
---

# De som is <Marker>mijn getal</Marker> plus de som van de rest

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking van de klas in één zin. De rest is dezelfde vraag, maar kleiner. Een rij van vier wordt een rij van drie, van twee, van één, van niemand.
Nu krijgt het een naam: recursie. Een functie die zichzelf aanroept met een kleinere invoer, om zijn antwoord te vinden. Het is herhalen zonder lus en zonder vakje dat verandert.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Recursie naspelen door kaders te tekenen
- Zo'n functie afmaken en fouten vinden
- Zeggen wat anders is dan bij een lus

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het spel: de klas heeft het idee dan zelf gevonden.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: in een functioneel programma verandert niets, dus er is geen lus met een vakje dat verandert. Herhalen gaat dan met een functie die zichzelf aanroept. Talen als Haskell hebben geen for of while. In Python mag je allebei, en straks kies je zelf.
-->

---
clicks: 3
---

# Het eerste en de rest van een lijst

```python
lijst = [3, 1, 4]
```

<Voorspel :rijen="[
  { code: 'lijst[0]', uit: '3', bij: 'het eerste' },
  { code: 'lijst[1:]', uit: '[1, 4]', bij: 'de rest: alles na het eerste' },
  { code: '[4][1:]', uit: '[]', bij: 'een lege lijst' },
]" :breed="190" />

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: de rest van een lijst. [1:] betekent "vanaf index 1". Het geeft een nieuwe lijst, de oude blijft zoals hij was.
Per rij laat ik eerst iedereen opschrijven, dan klik ik. Klik 3 is de belangrijkste: van een lijst met één element blijft een lege lijst over. Dat is de lege stoel.
Dit is geen controlemoment: iedereen schrijft, maar ik kijk alleen of het merendeel het doet. Controle 1 volgt na het voordoen en gaat ook over de rest.
Andere vormen, zoals lijst[2:5] of lijst[-1], komen niet in deze les. Ik bespreek ze alleen als een leerling ernaar vraagt.
-->

---
clicks: 11
---

<script setup>
const code = `def som(lijst):
    if len(lijst) == 0:
        return 0
    return lijst[0] + som(lijst[1:])

print(som([3, 1]))`
const stappen = [
  { regel: 1, zeg: 'def: ik onthoud de naam som. Op regel 4 staat die naam zelf. Dat mag: ik voer het blok nu nog niet uit.' },
  { regel: 6, roep: 'som([3, 1])', vars: { lijst: '[3, 1]' }, zeg: 'Een aanroep. Bladwijzer bij regel 6, een kader, en lijst is [3, 1]. Dit is Sam, de eerste in de rij.' },
  { regel: 2, zeg: 'Is lijst leeg? Nee. Ik sla regel 3 over.' },
  { regel: 4, roep: 'som([1])', vars: { lijst: '[1]' }, zeg: 'Sam weet zijn getal 3. De rest moet hij vragen. Bladwijzer bij regel 4 en een nieuw kader bovenop: lijst is [1].' },
  { regel: 2, zeg: 'Dezelfde functie, een ander kader. Is lijst leeg? Nee.' },
  { regel: 4, roep: 'som([])', vars: { lijst: '[]' }, zeg: 'Weer wachten. Een derde kader: lijst is leeg. De lege stoel.' },
  { regel: 2, zeg: 'Is lijst leeg? Ja.' },
  { regel: 3, geeft: '0', zeg: 'De som van niemand is 0. Dit kader hoeft niemand iets te vragen.' },
  { regel: 4, terug: true, geeft: '1', zeg: 'Het bovenste kader verdwijnt. Terug in het kader waar lijst [1] is: 1 plus 0 is 1.' },
  { regel: 4, terug: true, geeft: '4', zeg: 'Ook dat kader verdwijnt. Terug in het kader waar lijst [3, 1] is: 3 plus 1 is 4.' },
  { regel: 6, terug: true, uit: '4', zeg: 'Het laatste kader verdwijnt. Op de plek van de aanroep staat 4. Dat print ik.' },
]
</script>

<style>
:deep(.gs-kader .gs-vak) { flex-direction: row; align-items: center; gap: 10px; }
:deep(.gs-kader .gs-naam) { font-size: 18px; margin: 0; }
:deep(.gs-vakjes.is-kader) { min-height: 0; }
:deep(.gs-kaders) { min-height: 222px !important; }
</style>

# Elke aanroep krijgt een eigen kader

<GeheugenSpoor :code="code" :stappen="stappen" :diepte="3" />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:16 tot 0:22). Eén nieuw idee: een functie mag zichzelf aanroepen, en elke aanroep krijgt een eigen kader met een eigen lijst.
Ik speel de computer. Bij elke klik hoort één denkstap: ik lees de zin onder de code hardop voor. Ik loop de code regel voor regel na en noem de waarden van lijst hardop. Vaste vragen: "In welk kader ben ik?" en "Weet dit kader het antwoord al?"
Klik 4 is de klik waar het om gaat: de functie is nog niet klaar en begint opnieuw, in een nieuw kader. Ik vraag: "Weet dit kader het antwoord al?" Nee. De lijst [3, 1] is niet weg: hij ligt eronder.
Na klik 6: drie kaders, drie vakjes lijst, drie waarden. "Dat zijn de leerlingen die stonden te wachten: Sam, Noor en de lege stoel."
Vóór klik 9 en 10 vraag ik: "Naar welk kader ga ik terug? Wat is lijst daar?" De klas rekent mee. Bij klik 9 zeg ik: "Op de plek van som([]) staat 0." Bij klik 10: "Op de plek van som([1]) staat 1."
Na klik 11: "De vragen gingen de stapel op, de antwoorden kwamen terug. Veranderde er een vakje? Nee."
Kan de klas niet zeggen in welk kader ik ben, dan zet ik de klik terug en laat ik een leerling het kader aanwijzen.
De klas let op de stapel kaders, en een leerling verklaart waarom het kader met [3, 1] blijft liggen. Ik wijs erop wat er niet gebeurt: in geen enkel kader verandert een vakje. Elk kader krijgt zijn lijst één keer en geeft één keer iets terug.
-->

---
clicks: 1
---

# som([5, 2]): hoeveel kaders liggen er tegelijk op de stapel?

<Keuze :opties="['2', '3', '4', '7']" :goed="1" />

<!--
CONTROLE 1 (0:22 tot 0:24). Wisbordjes gaan tegelijk omhoog. Doel 1.
Goed is B: de kaders met [5, 2], [2] en []. Het kader met de lege lijst telt mee: het geeft het eerste antwoord.
Wie A kiest, vergeet de lege lijst: de lege stoel is ook een leerling. Wie C kiest, telt het hoofdprogramma mee. Wie D kiest, geeft de uitkomst (5 + 2) in plaats van het aantal kaders.
Vervolgvraag, mondeling: "Wat geeft som([5, 2])?" 7.
Heeft minder dan 80% het goed, ga dan terug naar de vorige slide, klik 4 tot en met 6, en teken de kaders voor som([5, 2]) samen op het bord.
-->

---
class: code-compact
---

# Twee delen: het basisgeval en de stap

```python {all|2-3|4}{lines:true}
def som(lijst):
    if len(lijst) == 0:
        return 0
    return lijst[0] + som(lijst[1:])
```

<!--
UITLEG stap 3 (0:24 tot 0:25). Eén nieuw idee: elke recursieve functie heeft twee delen, en ze hebben een naam.
Klik 1: regel 2 en 3. "Hier roept de functie zichzelf niet aan. Dit is het antwoord dat je zo weet, bij de lege stoel: het basisgeval."
Klik 2: regel 4. "Hier roept de functie zichzelf aan, met de rest. De rest is kleiner dan de lijst: elke stap komt dichter bij de lege lijst. Dat is de stap."
Ik vraag: "Wat was het basisgeval in het spel?" De lege stoel. "En de stap?" Mijn getal plus het antwoord van de buur.
-->

---
clicks: 1
---

# Zonder basisgeval: wat gebeurt er?

```python {lines:true}
def som(lijst):
    return lijst[0] + som(lijst[1:])

print(som([3, 1]))
```

<div v-click>

```text
IndexError: list index out of range
```

</div>

<!--
UITLEG stap 3, vervolg (0:25 tot 0:26). Ik zeg hardop: "Ik haal regel 2 en 3 weg. Wat gebeurt er bij som([3, 1])?" De klas voorspelt eerst. Veel leerlingen zeggen: het blijft eeuwig doorgaan, of het geeft 4.
De klas let op wat er bij de lege lijst gebeurt; een leerling verklaart de foutmelding. Dan klik ik. Mijn zinnen: "som([3, 1]) vraagt som([1]). Die vraagt som([]). Nu staat er lijst[0] bij een lege lijst. Er is geen eerste element: IndexError."
Niet elk ontbrekend basisgeval geeft deze fout. In aantal staat geen lijst[0], en de rest van [] is weer []. Dan krijg je een RecursionError.
Het basisgeval is dus ook een beveiliging: het vangt de lege lijst op, voordat lijst[0] een fout geeft.
-->

---
clicks: 1
---

# Wat gebeurt er als de lijst niet kleiner wordt?

```python {lines:true}
def som(lijst):
    if len(lijst) == 0:
        return 0
    return lijst[0] + som(lijst)

print(som([3, 1]))
```

<div v-click>

```text
RecursionError: maximum recursion depth exceeded
```

</div>

<!--
UITLEG stap 3, vervolg (0:26 tot 0:27). De klas voorspelt eerst. In regel 4 ontbreekt [1:]: de functie geeft de hele lijst door, niet de rest. De lijst wordt nooit leeg, dus het basisgeval komt nooit.
De klas let op de lijst die niet kleiner wordt; een leerling verklaart waarom het basisgeval nooit komt. Elke aanroep wacht op een nieuwe aanroep. De kaders stapelen zich op. Na ongeveer duizend kaders grijpt Python in: RecursionError. Het is geen eeuwige lus: elk wachtend kader kost geheugen, en daarom heeft Python een grens (standaard ongeveer duizend kaders). Bij die grens stopt Python zelf, ruim voordat het geheugen vol is.
Ik vergelijk het met de rij: als niemand de rest doorgeeft maar de hele rij, vraagt iedereen aan zichzelf en weet niemand iets.
-->

---
clicks: 1
---

# product([2, 3]): wat gebeurt er?

```python {lines:true}
def product(lijst):
    if len(lijst) == 0:
        return 1
    return lijst[0] * product(lijst[0:])
```

<Keuze :opties="['RecursionError', 'IndexError', '6', '1']" :goed="0" />

<!--
CONTROLE 2 (0:27 tot 0:29). Wisbordjes gaan tegelijk omhoog. Doel 2.
Goed is A: er is een basisgeval, maar [0:] geeft de hele lijst door. De lijst wordt niet kleiner, dus het basisgeval komt nooit.
Wie B kiest, denkt aan som zonder basisgeval: dat gaf IndexError. Hier is er wel een basisgeval. Wie C kiest, leest wat de functie had moeten doen en ziet [0:] niet. Wie D kiest, denkt dat het basisgeval altijd wordt bereikt.
Vervolgvraag: "Welk stukje moet anders?" [0:] wordt [1:]. Dan geeft product([2, 3]) 6.
Heeft minder dan 80% het goed, doe dan som([3, 1]) van slide 12 nog eens op het bord en vraag: "Wordt de lijst kleiner?"
-->

---
clicks: 3
---

# Wat doet een lus, en wat doet de recursie?

<Vertaal
  :links="'def som_lus(lijst):\n    totaal = 0\n    for getal in lijst:\n        totaal = totaal + getal\n    return totaal'"
  :rechts="'def som(lijst):\n    if len(lijst) == 0:\n        return 0\n    return lijst[0] + som(lijst[1:])'"
  :paren="[
    { l: [2], r: [2, 3], tekst: 'De beginwaarde is het antwoord bij de lege lijst.' },
    { l: [3, 4], r: [4], tekst: 'Elke ronde hoort bij één stap met de rest.' },
    { l: [2, 4], r: [], tekst: 'In de lus verandert totaal. In de recursie verandert niets.' },
  ]"
/>

<!--
UITLEG stap 4 (0:29 tot 0:32). Eén nieuw idee: een lus en recursie lossen hetzelfde op, en de onderdelen van de lus hebben een plek in de recursie.
Vóór de klikken vraag ik: "Wat in de linkerfunctie hoort bij de lege stoel?" De klas wijst het aan.
Klik 1: regel 2 links is regel 2 en 3 rechts. totaal begint op 0, en de som van niemand is 0. Als de lus met 1 begint (product), is het basisgeval ook 1: dat is straks controle 3.
Klik 2: de lus loopt de lijst af, de recursie geeft steeds de rest door.
Klik 3: het vakje totaal in de lus (regel 2 en 4) verandert vier keer, en rechts is er niets te kleuren. Elk kader krijgt zijn lijst één keer. Dat is wat functioneel programmeren met herhalen doet.
Ik zeg eerlijk: in Python is de lus korter en sneller, en de grens ligt bij ongeveer duizend kaders. De winst van recursie is hier niet snelheid maar dat niets verandert.
-->

---
clicks: 1
---

# De lus begint met 1. Welk basisgeval hoort erbij?

```python
totaal = 1
for getal in lijst:
    totaal = totaal * getal
```

<Keuze :opties="['return 0', 'return lijst[0]', 'return None', 'return 1']" :goed="3" />

<!--
CONTROLE 3 (0:32 tot 0:34). Wisbordjes gaan tegelijk omhoog. Doel 3.
Goed is D: de beginwaarde van de lus is het antwoord bij de lege lijst. Het product van niemand is 1. Met 0 zou elk product 0 worden.
Wie A kiest, kopieert de 0 van de som. Dan geeft elk product 0 (werkblad opdracht 3c). Wie B kiest, gebruikt lijst[0] bij een lege lijst: dat geeft een IndexError. Wie C kiest, laat de functie niets teruggeven, en dan kan er niet mee gerekend worden.
Vervolgvraag: "En de stap?" lijst[0] * product(lijst[1:]).
Heeft minder dan 80% het goed, laat dan klik 1 van de vorige slide nog eens zien, nu met product naast som.
-->

---
clicks: 2
---

# Samen: schrijf aantal(lijst)

```python
def aantal(lijst):
    if len(lijst) == 0:
        return ...
    return ... + aantal(lijst[1:])
```

<div v-click>

Wat geeft `aantal([7, 7, 7])`? Schrijf het getal op je wisbordje.

</div>

<div v-click>

Antwoord: **3**

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:34 tot 0:39). Werkblad opdracht 1. Ik doe 1a op het bord: "Hoeveel elementen heeft een lege lijst? 0. Dat is het basisgeval." We doen 1b in tweetallen: wat telt dit kader zelf mee? Eén, het eerste element. Jij doet 1c: eerst de voorspelling opschrijven, dan de tabel invullen voor aantal([7, 7, 7]), van boven naar beneden de vragen, van onder naar boven de antwoorden. Bij het wij doen help ik met een vraag, niet met het antwoord: "Wat weet je nu al?"
Na de tabel schrijft de klas het antwoord op het wisbordje. Dan klik ik: 3.
Wie 1 schrijft, telt alleen het eerste kader. Wie 4 schrijft, telt de lege lijst mee als element. Wie 7 schrijft, telt de waarden op in plaats van de elementen.
Heeft minder dan 80% het goed, maak dan de tabel van opdracht 1c samen af op het bord en kort het zelfstandig werken in.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Basisroute: opdracht 2a, 3a, 3b
- Verdiepingsroute: opdracht 2b, 3c, 3d
- Eerste twee minuten: geen hulp
- Vast? Eerst je buur, dan ik

Thuis basisroute: 2b, 3c en 4a. Verdiepingsroute: 4, 5 en 6. Klaar? Begin aan je huiswerk.

<Timer :minuten="7" />

<!--
ZELFSTANDIG WERKEN (0:39 tot 0:46). Begin pas als controle 3 en 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; huiswerk is voor de basisroute 2b, 3c en 4a, voor de verdiepingsroute 4, 5 en 6) en klaar (begin aan je huiswerk; opdracht 7 is extra).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Bijna alles is op papier: de computer opstarten kost al twee minuten.
Basisroute: 2a (3 minuten) en 3a en 3b (4 minuten). Verdiepingsroute: 2b (3 minuten), 3c en 3d (4 minuten). Wat niet af is, wordt huiswerk.
Vaste vraag aan wie vastloopt: "Teken de kaders. Welk kader is als eerste klaar?" Vraag over de aanpak: "Hoe controleer je dat je tabel klopt?"
-->

---

# Laat zien wat je meeneemt

```python
def dubbel_som(lijst):
    if len(lijst) == 0:
        return ...
    return 2 * lijst[0] + dubbel_som(lijst[1:])
```

1. Wat hoort op de puntjes?
2. Wat geeft `dubbel_som([4, 1])`?
3. Een lus voor deze som heeft een vakje dat verandert. Welk? En wat verandert er in de recursie?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. 0 (doel 2). 2. 10: 2 * 4 + (2 * 1 + 0) (doel 1). 3. In de lus verandert totaal; in de recursie verandert niets: elk kader krijgt zijn lijst één keer en het antwoord komt terug via return (doel 3).
Na de les sorteer ik de briefjes op vraag 1 en noteer ik per antwoord het percentage. Wie iets anders dan 0 schrijft, ziet het basisgeval nog niet als antwoord bij de lege lijst. Die leerlingen krijgen hun briefje terug met de vraag om dubbel_som([]) hardop te beantwoorden.
Ik beloof niets over J1.5: die les gaat over een ander idee.
-->

---
layout: end
---

# Gegevens en gedrag samen

Volgende les: objecten

<!--
AFSLUITING (0:49, terwijl de briefjes worden ingeleverd). Vooruitblik op J1.5. Vandaag zat de herhaling in een functie die zichzelf aanroept. Volgende les kijken we naar een ander paradigma: gegevens en de functies die erbij horen in één ding.
-->
