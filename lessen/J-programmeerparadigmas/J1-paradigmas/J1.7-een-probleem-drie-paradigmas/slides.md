---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "J1.7 Eén programma in drie paradigma's"
info: Informatica havo/vwo, keuzethema J Programmeerparadigma's, subdomein J1 Alternatief paradigma.
layout: cover
---

# Eén programma in drie paradigma's

Drie programma's voor één kassa: wat is anders?

<!--
Les J1.7. Vorige les: J1.6 Overerving en polymorfie: klassen uitbreiden. Volgende les: J2.1 Welk paradigma past bij welk probleem?
Klaarleggen: wisbordjes en stiften, werkblad J1.7 (één per leerling, met de drie programma's erop), exit-tickets.
-->

---
clicks: 1
---

# Welke functie heeft een bijwerking?

<Keuze :opties="['def dubbel(x): return 2 * x', 'def kwadraat(x): return x * x', 'def noteer(x): lijst.append(x)', 'def plus_een(x): return x + 1']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 0, ophalen uit J1.2. Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Pas daarna klik ik.
Goed: C. noteer verandert iets buiten de functie: de lijst. De andere drie geven alleen een waarde terug.
Wie A, B of D kiest, ziet "doet iets" als bijwerking. Een return is geen bijwerking.
Vervolgvraag mondeling: "Welk van de drie paradigma's uit J1.1 vermijdt bijwerkingen?" Functioneel.
Tweede vraag mondeling, uit D1.14: "Wat print som = 0, for x in [4, 6]: som = som + x, print(som)?" (10). Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Brugzin: "Vandaag lossen we één probleem op in drie paradigma's. Dan zie je het verschil."
-->

---
clicks: 2
---

# Een kassa: wat betaal je voor deze mand?

```python
mand = [{"naam": "brood", "prijs": 3},
        {"naam": "kaas", "prijs": 7},
        {"naam": "melk", "prijs": 1},
        {"naam": "koffie", "prijs": 9}]
```

<div v-click>

Vanaf 5 euro: 1 euro korting per product.

</div>

<div v-click>

Controleer je antwoord: **18**

</div>

<!--
ONTDEKKEN (0:03 tot 0:05). Klik 1: de regel. Eerst laat ik de klas rekenen, iedereen schrijft het totaal op het wisbordje.
Goed: 18 (3 plus 6 plus 1 plus 8). Wie 20 heeft, vergat de korting; wie 19 heeft, gaf maar één product korting.
Klik 2: het antwoord. Ik zeg erbij: "Sam, Noor en Daan schrijven hier alle drie een programma voor. Alle drie geven 18."
De mand is een lijst van dictionaries (D1.17).
-->

---
class: code-compact
---

# Sam: een vakje dat steeds verandert

```python
def totaal(mand):
    som = 0
    for product in mand:
        prijs = product["prijs"]
        if prijs >= 5:
            prijs = prijs - 1
        som = som + prijs
    return som
```

<!--
ONTDEKKEN (0:05 tot 0:06). Eén minuut lezen, niet uitleggen. De klas heeft ook het werkblad met alle drie de programma's.
Ik vraag: "Wat doet dit programma, in je eigen woorden?" Een leerling vat het samen.
Ik zeg nog niets over paradigma's.
-->

---
class: code-compact
---

# Noor: functies, en niets verandert

```python
def met_korting(product):
    if product["prijs"] >= 5:
        return product["prijs"] - 1
    return product["prijs"]

def totaal(mand):
    return sum(map(met_korting, mand))
```

<!--
ONTDEKKEN (0:06 tot 0:07). Noor schrijft een functie die één product doet en geeft de rest aan map en sum (J1.3).
Eén minuut lezen. Ik vraag: "Waar staat hier de lus?" Er is geen lus: map doet dat.
-->

---
class: code-compact
---

# Daan: elk product kent zijn eigen regel

```python
class Product:
    def __init__(self, naam, prijs):
        self.naam = naam
        self.prijs = prijs

    def te_betalen(self):
        if self.prijs >= 5:
            return self.prijs - 1
        return self.prijs
```

<!--
ONTDEKKEN (0:07 tot 0:08). Daan maakt van elk product een object. Onder deze klasse staat in zijn programma nog de lus:
som = 0 / for product in mand: som = som + product.te_betalen()
Dat staat op het werkblad. Eén minuut lezen.
-->

---

# Zoek in elk programma twee dingen

1. Welke variabele verandert van waarde?
2. Waar staat de regel voor de korting?

Schrijf het op je werkblad, bij opdracht 1b.

<!--
ONTDEKKEN (0:08 tot 0:10). In tweetallen, 2 minuten, met het werkblad opdracht 1 voor zich. De klas schrijft per programma twee antwoorden op.
Ik loop rond. Ik verwacht: Sam: som en prijs veranderen, regel in de lus. Noor: niets verandert, regel in een eigen functie. Daan: som verandert, de regel zit in het product.
Wie bij Noor "som" noemt, ziet geen verschil tussen sum() en een eigen variabele. Dan vraag ik: "Wordt er in jouw programma iets veranderd?"
Ik noteer op het bord drie keer twee woorden. Daarna de animatie.
-->

---
clicks: 4
---

# Drie programma's, één uitkomst

<DrieWegen />

<!--
ONTDEKKEN (0:10 tot 0:12). Bedien in het venster dat de klas ziet. Eerst laat ik de klas voorspellen, dan klik ik: "Wat zie je bij Sam gebeuren?"
Klik 1, Sam: het vakje som krijgt vier keer een nieuwe waarde: 0, 3, 9, 10, 18. De oude waarden zijn weg. Dat is de toestand uit J1.1: ze verandert bij elke stap.
Klik 2, Noor: geen vakje krijgt een nieuwe waarde; elke stap maakt een nieuwe lijst. Zonder bijwerking.
Klik 3, Daan: de regel zit niet in de lus maar bij het product. Elk product weet zijn eigen prijs na korting.
De klas let op welk vakje een nieuwe waarde krijgt. Een leerling verklaart waarom bij Noor niets verandert.
Klik 4: de vergelijking. Ik zeg: "Alle drie geven 18. Wat verschilt, is wat verandert en waar de regel woont. Dat zijn kenmerken van een paradigma."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Aan de code zien welk paradigma overheerst
- Een lus omzetten naar filter en len
- Zeggen waar je een nieuwe eis inbouwt

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na de ontdekking: de klas heeft zelf gezien waar de drie programma's verschillen.
Waarom dit ertoe doet: wie meer dan één manier van denken kent, hoeft niet elk probleem met dezelfde hamer aan te pakken. Dat is de basis voor J2.1, waar je gaat kiezen.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug.
Ik koppel: doel 1 hoort bij controle 1, doel 2 bij controle 2 en 4, doel 3 bij controle 3. Alle drie komen terug in het exit-ticket.
-->

---
clicks: 3
---

# Drie paradigma's, elk met een kenmerk

<Stagger :at="1">

- Imperatief: stappen, toestand die verandert
- Functioneel: zuivere functies, geen bijwerkingen
- Objectgeoriënteerd: gegevens en gedrag samen

</Stagger>

Meestal overheerst één paradigma: daar zit het meeste van het denken.

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw idee: je herkent een paradigma aan wat er verandert en waar de regel woont.
Per klik wijs ik terug naar de animatie: Sam, Noor, Daan. Ik zeg dat er geen "zuivere" programma's bestaan: Daans lus is imperatief, binnen een object.
"Overheerst" is dus het woord: waar zit het meeste van het denken? Bij Daan: in het object.
Havo en vwo krijgen hetzelfde. Ik zeg niets over wanneer je wat kiest: dat is J2.1.
-->

---
clicks: 1
---

# Welk paradigma overheerst hier?

```python
class Teller:
    def __init__(self):
        self.stand = 0

    def omhoog(self):
        self.stand = self.stand + 1
```

<Keuze :opties="['Objectgeoriënteerd', 'Functioneel', 'Imperatief', 'Geen van de drie']" :goed="0" />

<!--
CONTROLE 1 (0:15 tot 0:17). Doel 1. Wisbordjes gaan tegelijk omhoog.
Goed: A. Er is een klasse met een attribuut (stand) en een methode (omhoog): gegevens en gedrag samen.
Wie C kiest, ziet de toewijzing self.stand = self.stand + 1 en de veranderende waarde. Dat klopt: binnen het object staat imperatieve code. Ik vraag: "Welk woord staat er om de code heen?" Class.
Wie B kiest: een functie die iets buiten zichzelf verandert (self.stand) is juist niet functioneel.
Heeft minder dan 80% het goed, dan zet ik nog één fragment op het bord: een functie met map en sum (functioneel). De klas zoekt het kenmerk.
-->

---
clicks: 3
---

# Van lus naar filter, met de tests als vangnet

<script setup>
const standen = [
  { code: 'def aantal_voldoende(cijfers):\n    aantal = 0\n    for cijfer in cijfers:\n        if cijfer >= 5.5:\n            aantal = aantal + 1\n    return aantal',
    tests: [{ t: '[4, 5.5, 8] geeft 2', s: 'goed' }, { t: '[] geeft 0', s: 'goed' }, { t: '[3, 5.4] geeft 0', s: 'goed' }] },
  { code: '«def is_voldoende(cijfer):»\n«    return cijfer >= 5.5»\n\ndef aantal_voldoende(cijfers):\n    aantal = 0\n    for cijfer in cijfers:\n        if «is_voldoende(cijfer)»:\n            aantal = aantal + 1\n    return aantal',
    tests: [{ t: '[4, 5.5, 8] geeft 2', s: 'goed' }, { t: '[] geeft 0', s: 'goed' }, { t: '[3, 5.4] geeft 0', s: 'goed' }] },
  { code: 'def is_voldoende(cijfer):\n    return cijfer «>» 5.5\n\ndef aantal_voldoende(cijfers):\n    «return len(list(filter(is_voldoende, cijfers)))»',
    tests: [{ t: '[4, 5.5, 8] geeft 2', s: 'fout', kreeg: '1' }, { t: '[] geeft 0', s: 'goed' }, { t: '[3, 5.4] geeft 0', s: 'goed' }] },
  { code: 'def is_voldoende(cijfer):\n    return cijfer «>=» 5.5\n\ndef aantal_voldoende(cijfers):\n    return len(list(filter(is_voldoende, cijfers)))',
    tests: [{ t: '[4, 5.5, 8] geeft 2', s: 'goed' }, { t: '[] geeft 0', s: 'goed' }, { t: '[3, 5.4] geeft 0', s: 'goed' }] },
]
</script>

<Vangnet :standen="standen" :nummers="false" :maat="18" kolommen="minmax(0, 1.8fr) minmax(0, 1fr)" />

<!--
VOORDOEN (0:17 tot 0:24). Bij elke stand hoort één klik. Drie tests blijven gelijk; de code verandert. Dit is herschrijven uit D2.5, nu naar een ander paradigma.
Stand 0: "Dit is imperatief. De lus loopt langs de cijfers, de if kiest, aantal telt op. Eén variabele verandert: aantal."
Klik 1: "Stap 1: de voorwaarde krijgt een eigen functie. Waarom? In filter heb ik straks een functie nodig die ja of nee zegt. De tests blijven groen: gedrag gelijk."
Vóór klik 2 vraag ik: "Ik zet de lus om naar filter. Wat gaat er mis als ik > typ in plaats van >=?" De klas voorspelt eerst. Dan klik ik.
Klik 2: "Rood. 5,5 is nu geen voldoende meer. De test van de grens ving het. Dit is het vangnet."
Klik 3: "Terug naar >=. Groen. Kijk: nergens verandert een variabele. filter houdt de voldoendes over, len telt ze. De regel voor aantal = aantal + 1 is weg, want len doet het tellen."
De klas let op de testkolom. Een leerling verklaart waarom de test van de grens rood werd. Ik loop de code regel voor regel na en zeg de waarden hardop.
Ik benoem wat er niet bij komt: geen map, geen reduce, geen lambda; alleen filter, len en list.
-->

---
clicks: 1
---

# Welk woord telt de cijfers die overblijven?

```python
return len(list(filter(is_voldoende, cijfers)))
```

<Keuze :opties="['sum', 'len', 'map', 'filter']" :goed="1" />

<!--
CONTROLE 2 (0:24 tot 0:26). Doel 2. Wisbordjes.
Goed: B. filter houdt de voldoendes over, len telt hoeveel er zijn.
Wie D kiest: filter selecteert, het telt niet. Wie A kiest: sum telt de overgebleven cijfers op (5,5 plus 8 is 13,5), niet het aantal. Wie C kiest, haalt map door elkaar met filter: map verandert elk getal, filter houdt er een deel over.
Heeft minder dan 80% het goed, dan doe ik klik 3 van de vorige slide nog één keer en laat ik de lijst [8, 5.5] zien: len geeft 2, sum geeft 13,5.
-->

---
layout: statement
build: lines
clicks: 1
---

# Nieuwe eis: een fles kost 1 euro extra, nooit korting

Cola kost 2 euro. Wat pas je aan?

<!--
UITLEG stap 2 (0:26 tot 0:28). Eén nieuw idee: een paradigma verschilt ook in waar een nieuwe eis ingrijpt.
Tweetallen, 1 minuut: "Waar zou jij ingrijpen in Sam, Noor of Daan?" De klas schrijft het op het werkblad (opdracht 4). Ik beantwoord het nog niet.
Gewone kassa-uitkomst met een fles cola van 2 erbij: 3 plus 6 plus 1 plus 8 plus 3 = 21.
-->

---
clicks: 1
---

# In welke aanpak blijft de lus gelijk?

<Keuze :opties="['Een if voor flessen in de lus', 'Een andere lijst met prijzen', 'Noors functie in Sams lus', 'Een klasse Fles met eigen te_betalen']" :goed="3" />

<!--
CONTROLE 3 (0:28 tot 0:30). Doel 3. Wisbordjes.
Goed: D. Bij Daan maak je een klasse Fles(Product) met een eigen te_betalen(). De lus roept product.te_betalen() aan en weet niet welk soort product het is: polymorfie uit J1.6. De lus verandert niet.
Wie A kiest, beschrijft de ingreep in Sam: daar verandert de lus wel (één if erbij). Wie C kiest, bedenkt iets wat niet bestaat.
Na de klik zeg ik: Sam: een if in de lus (3 regels). Noor: een if in met_korting. Daan: één nieuwe klasse, de rest blijft.
Maar dit maakt Daan niet "beter". Daan heeft meer regels om te beginnen (de klassen). Wanneer wat past: J2.1.
-->

---
class: code-compact
---

# Samen: van lus naar filter en map

```python
def lange_namen(namen):
    uit = []
    for naam in namen:
        if len(naam) > 3:
            uit.append(naam.upper())
    return uit
```

Straks op je wisbordje: de nieuwe `return`-regel.

<!--
BEGELEIDE INOEFENING (0:30 tot 0:35). Werkblad opdracht 2. Ik doe de eerste stap: "Welke regel is de voorwaarde? len(naam) > 3. Die krijgt een eigen functie."
We doen de tweede (in tweetallen, op papier): welke regel is de bewerking? naam.upper(). Ik help met een vraag, niet met het antwoord: "Wat weet je nu al?"
Jij doet de derde: schrijf de functionele versie: list(map(hoofdletters, filter(is_lang, namen))).
CONTROLE 4: na de derde stap schrijft iedereen de regel return ... op het wisbordje en laat hem zien. Ik tel wie het goed heeft; 80% is genoeg.
Goed: return list(map(hoofdletters, filter(is_lang, namen))). Veelgemaakt: map en filter omgedraaid (eerst upper, dan lengte: werkt, maar het is een andere volgorde).
Op de computer testen kan thuis.
-->

---

# Zelfstandig werken: kies je route

- Havo: opdracht 3a en 4
- Vwo: opdracht 4 en 5
- Eerste twee minuten: geen hulp
- Vast? Eerst je buur, dan ik

Thuis havo: 3b en de rest van 4. Vwo: 5 testen en de rest van 4. Klaar? Opdracht 6.

<Timer :minuten="11" />

<!--
ZELFSTANDIG (0:35 tot 0:46). Begin pas als ongeveer 80% van de klas controle 4 goed had.
Havo: opdracht 3a (5 minuten) en opdracht 4 (5 minuten). Vwo: opdracht 4 (5 minuten) en opdracht 5 op papier (5 minuten). Eén minuut om te starten. Uitvoeren op de computer is huiswerk.
Wat niet af is, is huiswerk: havo ongeveer 15 minuten, vwo ongeveer 20 minuten.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee, geen cijfer; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 3 of 4 fout had, werkt eerst met mij aan opdracht 2b. Over de aanpak vraag ik: "Hoe controleer je dat?" Ik loop eerst langs wie bij een controle twijfelde.
-->

---

# Exit-ticket

1. Welk paradigma overheerst in Daans programma, en waarom?
2. Schrijf `aantal_even(lijst)` met `filter` en `len`.
3. Bij welk programma blijft de lus gelijk als er een soort product bij komt?

<!--
AFSLUITING (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam en leveren het in bij de deur. 4 minuten.
Vraag 1 (doel 1): objectgeoriënteerd; gegevens en gedrag samen in het product. Vraag 2 (doel 2): functie met is_even en len(list(filter(...))). Vraag 3 (doel 3): bij Daan met een klasse Fles.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 1, dan laat ik aan het begin van J2.1 eerst één extra programma herkennen.
Vooruitblik: in de volgende les kies je zelf welk paradigma bij welk probleem past.
-->
