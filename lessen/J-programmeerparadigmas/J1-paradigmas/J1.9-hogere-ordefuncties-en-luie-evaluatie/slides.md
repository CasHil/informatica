---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "J1.9 Hogere-ordefuncties en luie evaluatie"
info: Informatica vwo, keuzethema J Programmeerparadigma's, subdomein J1 Alternatief paradigma.
layout: cover
---

# Hogere-ordefuncties en luie evaluatie

Kan een reeks zonder einde in je programma?

<!--
VOORAF. Les J1.9, alleen vwo. Vorige les: J1.8 Logisch programmeren. Volgende les: J2.1 Welk paradigma past bij welk probleem?
Klaarleggen: wisbordjes en stiften, werkblad J1.9 (één per leerling, uitdelen bij slide 15), briefjes voor het exit-ticket, het bestand lui.py uit de lesmap op de computers (met kwadraat, groter_dan_50, neem en telwerk al erin). Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Wat staat er na `list(map(dubbel, [1, 2, 3]))`?

```python
def dubbel(x):
    return x * 2
```

<Keuze :opties="['[1, 2, 3]', '[2, 4, 6]', '6', '[1, 4, 9]']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit J1.3: een functie als waarde meegeven aan map, en list() eromheen om het resultaat te zien.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Pas daarna klik ik.
Goed is B: dubbel wordt op elk element toegepast, de uitkomst is een lijst met de verdubbelde getallen.
Wie A kiest, denkt dat map niets verandert. Wie C kiest, verwart map met reduce of sum. Wie D kiest, verwart dubbel met kwadraat.
Tweede vraag, mondeling, uit D1.8: "Wat print for i in range(3): print(i * 2)?" (0, 2 en 4). Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Vervolgvraag: "Waarom staat er list() omheen?" Ik laat een paar antwoorden komen en ga er niet op in: dat is precies waar de les over gaat.
-->

---
clicks: 1
---

# Wat verschijnt er op het scherm?

```python
def kwadraat(x):
    print("reken", x)
    return x * x

m = map(kwadraat, [1, 2, 3])
print("klaar met map")
```

<Keuze :opties="['reken 1, reken 2, reken 3, klaar met map', 'klaar met map, reken 1, reken 2, reken 3', 'klaar met map', 'reken 1, klaar met map']" :goed="2" />

<!--
ONTDEKKEN (0:03 tot 0:05). Eerst voorspelt de klas. Eén minuut, de wisbordjes gaan tegelijk omhoog. De print in kwadraat is een bijwerking (J1.2): daardoor zien we wanneer de functie echt draait.
De meeste leerlingen kiezen A (alles meteen) of B. Goed is C: alleen "klaar met map". Ik klik pas na de stemming.
Wie A kiest, denkt dat map meteen op alle elementen werkt (zoals een lus). Wie B kiest, denkt dat map eerst wacht, en daarna toch alles doet. Wie D kiest, denkt dat map alleen het eerste element doet.
Ik leg nog niets uit: slide 4 laat zien wat er gebeurt.
-->

---
clicks: 8
---

<script setup>
const code = `def kwadraat(x):
    print("reken", x)
    return x * x

m = map(kwadraat, [1, 2, 3])
print("klaar met map")
print(next(m))
print(next(m))
print(list(m))`
const stappen = [
  { regel: 5, vars: { m: '"recept"' }, zeg: 'map maakt alleen een recept. kwadraat is nog niet aangeroepen.' },
  { regel: 6, uit: 'klaar met map', zeg: 'Daarom staat er nog geen reken op het scherm. Er is nog niets gerekend.' },
  { regel: 2, vars: { x: 1 }, uit: 'reken 1', zeg: 'Regel 7 vraagt om het volgende element. Nu pas draait kwadraat, voor het eerste element.' },
  { regel: 7, uit: '1', zeg: 'Eén element is klaar. Het recept staat nu bij het tweede.' },
  { regel: 2, vars: { x: 2 }, uit: 'reken 2', zeg: 'Weer om het volgende gevraagd: nu pas wordt 2 uitgerekend.' },
  { regel: 8, uit: '4', zeg: 'Het tweede element.' },
  { regel: 2, vars: { x: 3 }, uit: 'reken 3', zeg: 'list vraagt om alles wat nog over is. Dat is alleen het derde element.' },
  { regel: 9, uit: '[9]', zeg: 'Er was maar één element over: 1 en 4 hadden we al opgehaald.' },
]
</script>

# Rekent map meteen of pas later?

<CodeSpoor :code="code" :stappen="stappen" />

<!--
ONTDEKKEN (0:05 tot 0:09). Elke klik is één stap. Bij elke klik laat ik eerst voorspellen wat er op het scherm komt, dan klik ik.
Klik 1: "map maakt een recept. Er gebeurt nog niets." Klik 2: de print van regel 6 verschijnt vóór alle reken-regels.
Klik 3: pas bij next(m) draait kwadraat, voor één element. Klik 4: de uitkomst 1 komt uit het recept.
Klik 5 en 6: hetzelfde voor 2. Klik 7 en 8: list haalt wat er nog over is, en dat is alleen 9: de eerste twee zijn al weg.
De klas let op het moment waarop reken op het scherm komt. Een leerling verklaart waarom list(m) alleen [9] geeft.
Ik zeg: "Het recept is opgebruikt: een tweede list(m) geeft een lege lijst." Dit komt terug in opdracht 2c van het werkblad. Ik leg het nu niet uit.
Ik vraag: "Waarom is dit handig?" Ik luister en bewaar de antwoorden voor slide 7.
-->

---
layout: statement
build: words
---

# Lui rekenen: <Marker>alleen als het moet</Marker>

<!--
ONTDEKKEN (0:09 tot 0:11). De ontdekking krijgt een naam: luie evaluatie (pas rekenen als erom gevraagd wordt). map en filter bouwen een recept en rekenen pas als iemand het volgende element vraagt (next, list, een for-lus).
Ik zeg: "Dat is anders dan een lus met een lijst waar alles meteen wordt uitgerekend." Het tegenovergestelde heet gretig, ik gebruik het woord alleen als een leerling het zelf zegt.
Ik vraag: "In welke situatie wil je niet alles uitrekenen?" Verwachte antwoorden: te veel (een miljoen elementen), oneindig, je hebt maar een paar nodig. Dat hoor je terug op slide 7.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Voorspellen hoe vaak een keten rekent
- Een luie reeks schrijven met yield
- Een functie schrijven die een functie teruggeeft

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug. Waarom dit ertoe doet: lui rekenen laat je werken met reeksen die te groot of oneindig zijn, en functies die functies maken zijn de bouwstenen van het functionele paradigma uit J1.2 en J1.3. Samen kun je er bijna alles mee dat een lus ook kan, zonder iets te veranderen.
De doelen komen na de ontdekking: de klas heeft net zelf gezien dat map niet meteen rekent. Ik zeg erbij: "Een keten is map en filter achter elkaar."
Het bestand lui.py bevat de hulpfunctie neem(reeks, n): die vraagt n keer om het volgende element en geeft ze in een lijst terug.
-->

---
clicks: 10
---

# Hoe vaak rekent kwadraat voor drie uitkomsten?

```python
reeks = filter(groter_dan_50, map(kwadraat, range(1, 1_000_000)))
print(neem(reeks, 3))
```

<PijplijnSpoor />

<!--
UITLEG stap 1 en VOORDOEN (0:12 tot 0:16). Eén nieuw idee: een keten van luie stappen vraagt per element van achteren naar voren. Eerst laat ik de klas voorspellen: "Hoe vaak wordt kwadraat aangeroepen?" Ik laat getallen roepen (3? 10? een miljoen?). Dan klik ik.
Klik 1: "neem vraagt om het eerste element. filter vraagt aan map, map vraagt aan range: 1. kwadraat(1) is 1. Is 1 groter dan 50? Nee. Dus filter vraagt opnieuw."
Klik 2 tot en met 7: "Hetzelfde met 2, 3, 4, ... tot 7: 49, nog steeds niet groter dan 50." (de klas zegt "nee")
Klik 8: "8: kwadraat is 64. Groter dan 50: ja. Nu pas komt er iets uit: next 1 is klaar." Ik zeg: "Acht keer kwadraat voor één uitkomst."
Klik 9 en 10: "9: 81, klaar. 10: 100, klaar. Drie uitkomsten, tien keer kwadraat, tien keer groter_dan_50."
Vraag daarna: "Wat draait er na kwadraat(1): kwadraat(2) of groter_dan_50(1)?" Groter_dan_50(1): elk getal gaat eerst door de hele keten.
Ik wijs naar de onderste regel: "Hadden we eerst alles uitgerekend, dan was dat bijna een miljoen keer." Daarom is lui rekenen zinvol.
De klas let op hoe vaak er "nee" komt voordat er iets uitkomt. Een leerling verklaart waarom het geen miljoen aanroepen zijn. Ik loop de code regel voor regel na en zeg de waarden hardop.
De woorden iterator en generator komen pas op de volgende slide.
-->

---
clicks: 1
---

# Nieuwe keten: `neem(reeks, 1)`. Hoe vaak rekent kwadraat?

<Keuze :opties="['1', '8', '10', '1 000 000']" :goed="1" />

<!--
CONTROLE 1 (0:16 tot 0:17). Wisbordjes gaan tegelijk omhoog. Het is dezelfde keten als op slide 7, maar neem vraagt maar om één element.
Goed is B: de eerste waarde boven 50 is 64, en dat is 8 in het kwadraat. Dus kwadraat draait voor 1 tot en met 8.
Wie A kiest, denkt dat één uitkomst één aanroep kost. Wie C kiest, onthoudt het getal van drie uitkomsten. Wie D kiest, denkt dat alles toch wordt uitgerekend.
Heeft minder dan 80% het goed, dan laat ik slide 7 opnieuw zien, klik 7 en 8, en vraag ik per klik: "Welk getal wacht nu?"
-->

---
clicks: 10
---

<script setup>
const code = `def telwerk():
    n = 1
    while True:
        yield n
        n = n + 1

t = telwerk()
print(next(t))
print(next(t))
print(next(t))`
const stappen = [
  { regel: 7, vars: { t: '"luie reeks"' }, zeg: 'telwerk() draait nog niet. t is alleen een luie reeks.' },
  { regel: 8, zeg: 'Ik vraag om het volgende element. Nu pas gaat telwerk draaien.' },
  { regel: 2, vars: { n: 1 }, zeg: 'De functie begint bovenaan: n wordt 1.' },
  { regel: 4, uit: '1', zeg: 'yield: geef n terug en pauzeer. De functie blijft staan, met n erbij.' },
  { regel: 9, zeg: 'Weer om het volgende gevraagd.' },
  { regel: 5, vars: { n: 2 }, zeg: 'Niet weer van voren af aan, maar verder na yield. n was 1 en wordt 2.' },
  { regel: 4, uit: '2', zeg: 'Weer yield: geef 2 terug en pauzeer.' },
  { regel: 10, zeg: 'Nog een keer om het volgende gevraagd.' },
  { regel: 5, vars: { n: 3 }, zeg: 'Verder na yield: n wordt 3.' },
  { regel: 4, uit: '3', zeg: 'Geef 3 terug, pauzeer.' },
]
</script>

# yield: geef iets terug en pauzeer

<CodeSpoor :code="code" :stappen="stappen" />

<!--
UITLEG stap 2 en VOORDOEN (0:17 tot 0:21). Eén nieuw idee: een functie met yield is een eigen luie reeks. Ik zeg: "return stopt de functie voorgoed. yield pauzeert hem."
Klik 1: "Dit lijkt een gewone aanroep, maar telwerk() draait niet. t is alleen een belofte."
Klik 2 en 3: "Pas bij next begint de functie. n wordt 1."
Klik 4: "yield geeft 1 terug en pauzeert. Kijk naar het geheugen: n blijft staan. Bij een gewone functie verdween het kader na return."
Klik 5 tot en met 7: "Het volgende next gaat verder ná de yield. n was 1, wordt 2. Terug naar while True, weer yield: 2." Ik wijs erop: het begint niet bij regel 2.
Klik 8 tot en met 10: hetzelfde voor 3. Ik zeg: "while True zou eindeloos duren, maar dat geeft niets: de functie loopt alleen zolang iemand om het volgende vraagt. Dit is een oneindige reeks."
In echt Python heet dit een generator. Ik zeg het woord één keer.
De klas let op waar de functie staat na yield. Een leerling verklaart waarom n blijft staan.
Send en yield from komen hier niet aan bod.
-->

---
clicks: 1
---

# Wat print de laatste regel?

```python
t = telwerk()
next(t)
next(t)
print(next(t))
```

<Keuze :opties="['1', '2', '3', '4']" :goed="2" />

<!--
CONTROLE 2 (0:21 tot 0:22). Wisbordjes gaan tegelijk omhoog. Goed is C: drie keer next, de derde geeft 3.
Wie A kiest, denkt dat elke next opnieuw begint. Dat is de belangrijkste fout: de functie onthoudt waar hij was. Wie B kiest, telt het aantal vorige aanroepen. Wie D kiest, geeft de waarde van n na het ophogen, niet de waarde die yield teruggaf.
Heeft minder dan 80% het goed, dan laat ik slide 9 opnieuw zien, klik 5 tot en met 7, en laat ik de klas zeggen waar de functie nu staat.
-->

---
class: code-compact
---

# Een functie kan een functie teruggeven

```python {all|1|2-3|4|6-8}
def groter_dan(grens):
    def test(x):
        return x > grens
    return test

boven_50 = groter_dan(50)
print(boven_50(64))
print(boven_50(30))
```

<!--
UITLEG stap 3 (0:22 tot 0:24). Eén nieuw idee: een functie als uitkomst. Tot nu toe kregen functies een functie binnen (map, filter). Nu komt er één uit.
Klik 1: "groter_dan krijgt een getal, grens."
Klik 2: "Binnenin maak ik een functie test. Die kijkt of x groter is dan grens. test staat nu klaar maar draait niet."
Klik 3: "En ik geef test terug. Geen haakjes: ik geef de functie zelf, niet de uitkomst." (J1.3: een functie als waarde)
Klik 4: "boven_50 is nu de functie test, met grens = 50 erin. Ik kan hem aanroepen: 64 groter dan 50: True. 30: False."
Ik stel een vraag voor de volgende slide: "De aanroep groter_dan(50) is klaar, grens is dan weg. Hoe weet test dan nog dat het 50 was?" Ik laat de klas gokken en beantwoord het niet.
-->

---
clicks: 5
---

# Hoe weet `test` nog dat het 50 was?

<FabriekSpoor />

<!--
UITLEG stap 3, vervolg (0:24 tot 0:27). Eerst laat ik de klas voorspellen: "Wat geeft boven_10(30)?" Dan klik ik.
Klik 1: "groter_dan(50) maakt een machine. In de machine zit grens = 50, en de test x > 50."
Klik 2: "Een tweede machine, met grens = 10. Dezelfde fabriek, andere instelling."
Klik 3: "boven_50(64): 64 is groter dan 50, True."
Klik 4: "boven_50(30): 30 is niet groter dan 50, False."
Klik 5: "boven_10(30): 30 is wel groter dan 10, True. Hetzelfde getal, andere machine, ander antwoord."
Antwoord op de vraag van net: de functie neemt de waarde van grens mee. Zo'n functie met een meegenomen waarde heet in het Engels een closure; ik noem het woord één keer.
De klas let op de grens in elke machine. Een leerling verklaart waarom dezelfde 30 twee antwoorden geeft.
Nonlocal en het veranderen van de meegenomen waarde komen hier niet aan bod.
-->

---
clicks: 1
---

# Wat print deze code?

```python
boven_5 = groter_dan(5)
print(boven_5(5), boven_5(9))
```

<Keuze :opties="['True True', 'False True', 'False False', 'True False']" :goed="1" />

<!--
CONTROLE 3 (0:27 tot 0:28). Wisbordjes gaan tegelijk omhoog. Goed is B: 5 is niet groter dan 5 (False), 9 is groter dan 5 (True).
Wie A kiest, leest groter dan als groter of gelijk aan. Wie C kiest, leest alles als niet waar. Wie D draait de volgorde van de twee getallen om.
Heeft minder dan 80% het goed, dan laat ik slide 12 opnieuw zien en vraag ik per klik: "Welke machine, welk getal?" Daarna stel ik de vraag nog eens met boven_10(10).
-->

---
layout: statement
build: words
---

# Een functie die functies krijgt of geeft: <Marker>hogere orde</Marker>

<!--
UITLEG stap 4 (0:28 tot 0:29, kort). De naam. map en filter krijgen een functie: hogere-ordefunctie. groter_dan geeft een functie terug: ook hogere orde. Ik zeg: "Samen met lui rekenen kun je programma's bouwen als een keten van kleine stappen, zonder dat er iets verandert." Dat is het functionele paradigma uit J1.2 en J1.3.
Ik ga één keer terug naar slide 7: "Waar zaten hogere-ordefuncties in de keten?" filter en map krijgen een functie. Nu kan groter_dan_50 vervangen worden door groter_dan(50): dezelfde keten, flexibeler.
Daarna controle 3b, mondeling op het wisbordje: "Is kwadraat een hogere-ordefunctie, ja of nee?" Nee: kwadraat krijgt geen functie en geeft er geen terug. Ja betekent dat de leerling elke functie in de keten hogere orde noemt.
-->

---
clicks: 2
---

# Welke lijst komt er uit de keten?

Pak het werkblad, opdracht 1. Eerst ik, dan wij, dan jij.

`neem(map(kwadraat, filter(deelbaar_door(3), telwerk())), 3)`

<div v-click>

Schrijf de lijst op je wisbordje.

</div>

<div v-click>

Antwoord: `[9, 36, 81]`

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:29 tot 0:34). Nu deel ik het werkblad uit, niet eerder: bovenaan staat wat de klas net zelf moest ontdekken. Werkblad opdracht 1. De hulpfuncties maal, groter_dan, deelbaar_door en kwadraat staan in lui.py.
1a (ik doe): neem(map(maal(3), telwerk()), 4). Ik zeg: "telwerk geeft 1, 2, 3, 4. maal(3) is een machine die met 3 vermenigvuldigt: 3, 6, 9, 12."
1b (wij doen): neem(filter(groter_dan(5), telwerk()), 2). Ik help met een vraag, niet met het antwoord: "Wat weet je nu al?" "Welke getallen zijn groter dan 5? 6 en 7. Twee uitkomsten, dus stop." [6, 7]
1c (jij doet): de regel op de slide, alleen. Eerst filter (deelbaar door 3: 3, 6, 9), dan kwadraat (9, 36, 81). Na ongeveer anderhalve minuut: de lijst op het wisbordje, tegelijk omhoog. Daarna klik ik: het antwoord.
Goed antwoord [9, 36, 81]. Wie [3, 6, 9] schrijft, vergeet kwadraat. Wie [1, 4, 9] schrijft, vergeet het filter. Wie [9, 36, 81, 144] schrijft, geeft vier getallen.
Heeft minder dan 80% het goed, dan doen we 1c nog één keer samen, stap voor stap van binnen naar buiten, en kort ik het zelfstandig werken met drie minuten in.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Basis: 2 en 3a. Thuis: 3b, 3c, 4a
- Verdieping: 2c, 2d, 3b, 3c. Thuis: 4, 5
- Eerst twee minuten alleen en zonder hulp
- Vast? Hint, dan buur, dan docent

Computer? Open eerst lui.py. Klaar? Opdracht 6.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Begin pas als controle 4 goed ging (ongeveer 80% heeft [9, 36, 81]).
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achter op het werkblad, dan de buur, dan ik), het werk (ik kijk mee, geen cijfer; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 3 of 4 fout had, werkt eerst met mij aan opdracht 1b. Ik loop rond en begin bij de leerlingen die bij de wisbordjes twijfelden. Over de aanpak vraag ik: "Hoe controleer je dat?" Mijn vaste vragen: "Wie vraagt hier om het volgende element?" en "Waar staat de functie nu?"
Voor de computer: reken twee minuten om lui.py te openen en op te starten. Wie thuis geen computer heeft, schrijft de code op papier en test hem de volgende les.
-->

---

# Laat zien wat je meeneemt

1. Hoe vaak rekent `kwadraat` bij `neem(map(kwadraat, telwerk()), 2)`?
2. Schrijf `oneven()`. Die geeft 1, 3, 5, ...
3. Schrijf `plus(k)`. `plus(3)(4)` geeft 7.
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. Twee keer (één per uitkomst: 1 en 4); wie 1 000 000 of oneindig schrijft, snapt het lui rekenen nog niet. 2. def oneven(): n = 1, while True: yield n, n = n + 2. Veelgemaakte fout: return in plaats van yield, of n = 1 binnen de lus. 3. def plus(k): def tel_op(x): return x + k; return tel_op. Veelgemaakte fout: tel_op(x) teruggeven met haakjes.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan krijgen die leerlingen hun briefje terug met de vraag "Waar staat de functie na een yield?" Zo zie ik of yield (doel 2) is overgekomen.
-->

---
layout: end
---

# Waar rekent een programma te vroeg?

Lui rekenen en functies die functies maken

<!--
AFSLUITING (0:49). Volgende les: J2.1 Welk paradigma past bij welk probleem? Eindvraag voor het gesprek of als denkvraag: "Waar rekent een programma dat jij kent nu te vroeg, of rekent het dingen uit die niemand nodig heeft?"
-->
