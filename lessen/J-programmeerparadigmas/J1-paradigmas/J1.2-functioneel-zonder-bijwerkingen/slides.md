---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "J1.2 Functioneel programmeren: functies zonder bijwerkingen"
info: Informatica havo/vwo, thema J Programmeerparadigma's, subdomein J1 Alternatief paradigma.
layout: cover
---

# Functioneel programmeren

Weet jij zeker wat een functie doet?

<!--
Les J1.2. Vorige les: J1.1 Programmeerparadigma's: verschillende manieren van programmeren. Volgende les: J1.3 map, filter, reduce.
Klaarleggen: wisbordjes en stiften, werkblad J1.2 (één per leerling), briefjes voor het exit-ticket, computers voor het zelfstandig werken.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
def verhoog(getal):
    getal = getal + 1
    return getal

a = 5
verhoog(a)
print(a)
```

<Keuze :opties="['5', '6', 'None', 'Een foutmelding']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.12. Wisbordjes gaan tegelijk omhoog. Daarna klik ik.
Antwoord A: 5. De functie krijgt de waarde en rekent in een eigen vakje. De uitkomst wordt weggegooid.
Wie B kiest, denkt dat de functie het vakje a verandert. Ik leg de brug: "Een getal kan buiten niets veranderen. Geldt dat voor alles wat je meegeeft?"
Tweede ophaalvraag mondeling, uit B3.1: "Een garagedeur heeft één knop. Wat zijn de twee toestanden en wat is de invoer?" Open en dicht, en drukken op de knop. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dat dezelfde druk iets anders doet afhankelijk van de toestand, is straks het contrast met een zuivere functie.
-->

---
clicks: 1
---

# Wat print dit? Schrijf twee lijsten op

```python
def verdubbel(lijst):
    for i in range(len(lijst)):
        lijst[i] = lijst[i] * 2
    return lijst

punten = [3, 5]
nieuw = verdubbel(punten)
print(nieuw)
print(punten)
```

<v-click>

`nieuw` is `[6, 10]`, en `punten` ook.

</v-click>

<!--
ONTDEKKEN (0:03 tot 0:06). Iedereen schrijft twee lijsten op het wisbordje: wat print nieuw, wat print punten? Op mijn teken gaan de bordjes omhoog.
Ik verwacht dat veel leerlingen [6, 10] en [3, 5] schrijven. Dan klik ik: beide zijn [6, 10]. Ik laat de verrassing even staan. "Wie had dit niet verwacht?"
-->

---
clicks: 7
---

# Twee namen, één rij vakjes

<script setup>
const codeV = `def verdubbel(lijst):
    for i in range(len(lijst)):
        lijst[i] = lijst[i] * 2
    return lijst

punten = [3, 5]
nieuw = verdubbel(punten)
print(nieuw)
print(punten)`
const stappenV = [
  { regel: 6, rijen: { a: [3, 5] }, tags: { punten: 'a' }, zeg: 'punten is een naamkaartje aan een rij met 3 en 5.' },
  { regel: 7, tags: { lijst: 'a' }, zeg: 'De functie krijgt de lijst zelf: een tweede kaartje aan dezelfde rij.' },
  { regel: 3, rijen: { a: [6, 5] }, zeg: 'De functie verdubbelt vakje 0. Dit is de rij van punten.' },
  { regel: 3, rijen: { a: [6, 10] }, zeg: 'Vakje 1 ook. Er is maar één rij.' },
  { regel: 4, tags: { lijst: null, nieuw: 'a' }, zeg: 'return: het kaartje lijst verdwijnt, nieuw hangt aan de rij.' },
  { regel: 8, uit: '[6, 10]', zeg: 'nieuw is de rij: 6 en 10.' },
  { regel: 9, uit: '[6, 10]', zeg: 'punten hangt aan dezelfde rij. Daarom is ook punten veranderd.' },
]
</script>

<DeelLijst :code="codeV" :stappen="stappenV" :binnen="['lijst']" />

<!--
ONTDEKKEN (0:06 tot 0:09). Bedien deze slide in het venster dat de klas ziet. Elke klik is één stap. Vóór elke klik vraag ik: "Wat verandert nu?"
Bij klik 2 zeg ik: "Bij een getal krijgt de functie de waarde. Bij een lijst krijgt hij de lijst zelf." Blauw is een naam die alleen in de functie bestaat.
De klas let op de kaartjes: aan welke rij hangen punten en lijst? Na klik 7 verklaart een leerling waarom ook punten is veranderd.
-->

---
clicks: 1
---

# En nu met een nieuwe lijst

```python
def verdubbel(lijst):
    resultaat = []
    for getal in lijst:
        resultaat.append(getal * 2)
    return resultaat

punten = [3, 5]
nieuw = verdubbel(punten)
```

<v-click>

`nieuw` is `[6, 10]` en `punten` is `[3, 5]`.

</v-click>

<!--
ONTDEKKEN (0:09 tot 0:11). De klas voorspelt op het wisbordje wat nieuw en punten printen. Daarna klik ik.
Dit is dezelfde uitkomst voor nieuw, maar punten blijft zoals hij was. De functie maakt zelf een nieuwe rij.
De klas let op het aantal rijen in het geheugen. Een leerling verklaart waarom punten nu niet verandert.
-->

---
layout: statement
build: words
---

# De ene functie <Marker>verandert</Marker> je lijst, de andere niet

<!--
ONTDEKKEN (0:11 tot 0:12). Een leerling zegt in eigen woorden het verschil. Dit is de ontdekking.
Ik gebruik het woord bijwerking nog niet. Dat volgt op slide 8.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen wat een bijwerking is
- Bepalen of een functie zuiver is
- Een functie herschrijven tot zuiver

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: een zuivere functie is een kleine rekenmachine; je kunt hem testen zonder de rest.
Het functionele paradigma bouwt programma's alleen uit zulke functies.
-->

---
clicks: 3
---

# Een bijwerking is meer doen dan teruggeven

<Stagger :at="1">

- Een meegegeven lijst veranderen
- Een globale variabele veranderen
- Iets tonen of opslaan

</Stagger>

Globaal: een vakje van het hoofdprogramma, buiten elke functie.

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén idee: bijwerking. "Alles wat een functie naast zijn return doet en wat je buiten de functie merkt."
Eerste soort: slide 4. Tweede: D1.12 raadde het al af. Derde: print, een bestand schrijven, input vragen. Het scherm staat buiten de functie.
Bijwerkingen zijn niet slecht: programma's moeten iets tonen. Het gaat erom dat je weet waar ze zitten.
-->

---
clicks: 1
---

# Welke functie heeft een bijwerking?

<Keuze :opties="['<code>def f(x):<br>return x * 2</code>', '<code>def f(l):<br>return l + [1]</code>', '<code>def f(l):<br>l.append(1)</code>', '<code>def f(l):<br>return sorted(l)</code>']" :goed="2" />

<!--
CONTROLE 1 (0:16 tot 0:17). Wisbordjes gaan tegelijk omhoog. Antwoord C: append verandert de lijst van de aanroeper.
B: + maakt een nieuwe rij. D: sorted ook. A: rekent alleen.
Heeft minder dan 80% het goed, laat dan slide 4 nog eens zien en vraag: wat gebeurt er met de rij van de aanroeper?
-->

---
clicks: 2
---

# Wanneer is een functie zuiver?

<Stagger :at="1">

- Dezelfde invoer geeft altijd dezelfde uitkomst
- Ze heeft geen bijwerking

</Stagger>

`random()` geeft elke keer een ander getal.

<!--
UITLEG stap 2 (0:17 tot 0:20). Eén idee: zuiver. Twee voorwaarden: dezelfde invoer geeft altijd dezelfde uitkomst, en er is geen bijwerking.
Voorbeeld: random() (een willekeurig getal tussen 0 en 1, na from random import random) geeft bij dezelfde aanroep iets anders, dus niet zuiver. Zuivere functie: je mag de aanroep vervangen door de uitkomst.
Daardoor is hij makkelijk te testen: invoer erin, uitkomst controleren, klaar.
-->

---
clicks: 5
---

# Zuiver of niet? Schrijf Z of N

<Voorspel :breed="530" :rijen="[
  { code: 'def f(x): return x + 1', uit: 'Z', bij: 'rekent alleen' },
  { code: 'def f(l): l.append(5)', uit: 'N', bij: 'verandert de lijst' },
  { code: 'def f(x): print(x)', uit: 'N', bij: 'toont iets' },
  { code: 'def f(l): return sorted(l)', uit: 'Z', bij: 'nieuwe lijst' },
  { code: 'def f(): return random()', uit: 'N', bij: 'elke keer anders' },
]" />

<!--
CONTROLE 2 (0:20 tot 0:23). Eerst alle vijf op het wisbordje: vijf letters achter elkaar (Z N N Z N). Daarna toon ik per klik één antwoord.
Regel 3: het scherm staat buiten de functie. Regel 5 (random() geeft een willekeurig getal): niets verandert, maar dezelfde aanroep geeft iets anders.
Heeft minder dan 80% het goed, vraag dan per regel hardop: "Dezelfde invoer, dezelfde uitkomst? Verandert er iets buiten?"
-->

---
clicks: 6
---

# Maak een nieuwe lijst

<script setup>
const codeM = `def met_extra(lijst, getal):
    nieuwe = lijst + [getal]
    return nieuwe

a = [1, 2]
b = met_extra(a, 3)
print(a)
print(b)`
const stappenM = [
  { regel: 5, rijen: { r1: [1, 2] }, tags: { a: 'r1' }, zeg: 'a is een kaartje aan de rij 1, 2.' },
  { regel: 6, tags: { lijst: 'r1' }, vars: { getal: 3 }, zeg: 'In de functie: lijst hangt aan dezelfde rij, getal is 3.' },
  { regel: 2, rijen: { r2: [1, 2, 3] }, tags: { nieuwe: 'r2' }, zeg: 'Plus maakt een nieuwe rij. De oude blijft.' },
  { regel: 3, tags: { lijst: null, nieuwe: null, b: 'r2' }, vars: { getal: null }, zeg: 'return: kaartjes weg, b hangt aan de nieuwe rij.' },
  { regel: 7, uit: '[1, 2]', zeg: 'a hangt nog aan de oude rij: niets veranderd.' },
  { regel: 8, uit: '[1, 2, 3]', zeg: 'b is nieuw.' },
]
</script>

<DeelLijst :code="codeM" :stappen="stappenM" :binnen="['lijst', 'nieuwe']" />

<!--
UITLEG stap 3 en VOORDOEN (0:23 tot 0:28). Bij elke klik hoort één denkstap, en ik zeg deze zin:
1 "a is de lijst 1, 2. Eén naamkaartje, één rij vakjes."
2 "Ik roep met_extra aan. lijst hangt aan dezelfde rij, en getal is 3. Nu zijn er twee namen aan één rij."
3 "Plus maakt een nieuwe rij met 1, 2, 3. De oude blijft zoals hij was. nieuwe hangt aan de nieuwe rij."
4 "return: de functie is klaar en haar kaartjes verdwijnen. b hangt aan de nieuwe rij, a nog aan de oude."
5 "print(a) geeft 1, 2. Niets veranderd."
6 "print(b) geeft 1, 2, 3. De uitkomst is nieuw."
Weet de klas niet aan welke rij a hangt, dan klik ik terug en laat ik een leerling die rij aanwijzen.
Ik loop de code regel voor regel na en noem de kaartjes en rijen hardop.
Na klik 6: "Een zuivere functie maakt nieuwe waarden en verandert er geen."
-->

---
clicks: 1
---

# Wat print `print(cijfers)` hier?

```python
cijfers = [3, 1, 2]
klein = sorted(cijfers)
print(cijfers)
```

<Keuze :opties="['[1, 2, 3]', 'None', '[1, 3, 2]', '[3, 1, 2]']" :goed="3" />

<!--
CONTROLE 3 (0:28 tot 0:30). Wisbordjes. Antwoord D: sorted maakt een nieuwe lijst, cijfers blijft zoals hij was.
Wie A kiest, denkt dat sorted de lijst zelf sorteert. B: verwarring met sort(): cijfers.sort() verandert de lijst en geeft None terug.
Dit is het verschil sorted (zuiver) tegenover sort (bijwerking).
-->

---
layout: statement
build: words
---

# Functioneel: de kern van je programma is <Marker>zuiver</Marker>

<!--
FUNCTIONEEL (0:30 tot 0:32). De naam: in het functionele paradigma bouw je programma's met zuivere functies. Je verandert niets, je maakt nieuwe waarden.
Ik vergelijk het met J1.1: imperatief verandert de toestand stap voor stap. Python mag beide, zoals je net zag.
Daarna stel ik controle 3b op het wisbordje: "Is sorted(met_extra(cijfers, 4)) functioneel, ja of nee? En een functie die de globale totaal ophoogt?" Ja, nee: die tweede heeft een bijwerking. Heeft minder dan 80% het goed, herhaal dan: functioneel is een kern van zuivere functies, met bijwerkingen zoals tonen en opslaan aan de rand.
-->

---
clicks: 1
---

# Maak deze functie zuiver

Schrijf jouw versie op papier.

```python
def voeg_toe(lijst, naam):
    lijst.append(naam)
```

<div v-click>

```python
def voeg_toe(lijst, naam):
    return lijst + [naam]
```

</div>

<!--
CONTROLE 4 en BEGELEIDE INOEFENING (0:32 tot 0:36). Ik doe het voor met met_extra (slide 12); wij doen voeg_toe: de leerlingen zeggen de regel, ik schrijf hem op.
Daarna schrijft iedereen het op papier en houdt het omhoog. Dan klik ik. Een leerling die lijst.append(naam) met return lijst schrijft, heeft nog steeds een bijwerking.
Heeft minder dan 80% het goed, doe dan slide 12 nog eens samen met voeg_toe.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 1 en 2
- Vwo: opdracht 2 en 3a
- Eerst twee minuten zonder hulp
- Vast? Eerst je buur, dan ik

Klaar? Opdracht 5. Thuis havo: 3. Vwo: 3b, 3c, 4.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:45). Begin pas als controle 3 en 4 goed gingen.
Nu deel ik het werkblad uit. Niet eerder: het kader bovenaan verklapt de ontdekking.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; wat huiswerk heet, doe je thuis) en klaar (opdracht 5).
Opdracht 3 en 4 hebben een computer nodig, opstarten telt mee. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Hoe controleer je dat de oude lijst ongemoeid blijft?".
Huiswerk: havo opdracht 3, vwo 3b, 3c en 4.
-->

---

# Schrijf dit op een briefje, met naam

1. Wat is een bijwerking? Noem drie soorten.
2. Is <code>def f(l): l.append(len(l))</code> zuiver? Maak hem zuiver.
3. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 iets wat je buiten de functie merkt: een meegegeven lijst veranderen, een globale variabele veranderen, iets tonen of opslaan. 2 nee; def f(l): return l + [len(l)]. 
Na de les sorteer ik de briefjes op vraag 2 en noteer ik per antwoord het percentage.
-->

---
layout: end
---

# Kun je een functie doorgeven?

Volgende les: functies doorgeven

<!--
AFSLUITING (0:49). Vooruitblik op J1.3: als functies zuiver zijn, kun je ze als waarde doorgeven aan andere functies.
-->
