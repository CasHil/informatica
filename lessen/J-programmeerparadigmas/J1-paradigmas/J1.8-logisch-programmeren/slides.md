---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "J1.8 Logisch programmeren: feiten en regels"
info: Informatica vwo, keuzethema J Programmeerparadigma's, subdomein J1 Alternatief paradigma.
layout: cover
---

# Feiten en regels

Logisch programmeren

<!--
VOORAF. Les J1.8, alleen vwo. Vorige les: J1.7 Eén programma in drie paradigma's. Volgende les: J1.9 Hogere-ordefuncties en luie evaluatie.
Klaarleggen: wisbordjes en stiften, werkblad J1.8 (één per leerling), briefjes voor het exit-ticket, het bestand logica.py uit de lesmap op de computers (of op de leeromgeving). Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
Ik open logica.py alvast in mijn eigen editor: ik laat het live zien op slide 13.
-->

---
clicks: 1
---

# Wat staat er na `print(ouders[1][0])`?

```python
ouders = [["sam", "noor"], ["noor", "daan"], ["yara", "mees"]]
print(ouders[1][0])
```

<Keuze :opties="['sam', 'daan', 'noor', 'yara']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.17 (een index en dan nog een, van links naar rechts lezen) en D1.13 (indexen beginnen bij 0).
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Pas daarna klik ik.
Goed is C: ouders[1] is ["noor", "daan"], daarvan [0] is "noor".
Wie A kiest, leest [0] en dan [0] of telt vanaf 1. Wie B kiest, neemt eerst [0] van het binnenste en dan [1] van het buitenste, en draait dus de volgorde om. Wie D kiest, telt het tweede paar als het derde.
Vervolgvraag, mondeling, uit D1.13: "Wat is ouders[2]?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Het hele paar ["yara", "mees"]. Dit lijstje-in-een-lijst komt straks terug als de manier waarop de computer feiten bewaart.
-->

---

# Wat weet je uit deze acht feiten?

<FeitenKaarten />

<div class="les-bijschrift">Werkblad, ontdekken a en b. In tweetallen.</div>

<!--
ONTDEKKEN (0:03 tot 0:06). Werkblad, opdracht Ontdekken a en b, in tweetallen, twee minuten.
a: wie zijn de kinderen van Sam (Noor en Yara)? b: wie is de ouder van Mees (Yara)?
Ik zeg niets over programmeren. Een feit leest iedereen direct als "Sam is ouder van Noor". Vragen leerlingen wat "vrouw(noor)" betekent, dan zeg ik: Noor is een vrouw.
Ik loop rond en luister: kijken ze de kaarten na, en doen ze dat van boven naar beneden? Dat komt terug.
-->

---
clicks: 2
---

# Wie is grootouder van Mees? Niemand schreef het op

<FeitenKaarten :markeer="[[1, 4]]" />

<div v-click="2" class="les-bijschrift" style="font-size: 26px; color: var(--c-ink)">

X is grootouder van Z als X ouder is van Y en Y ouder is van Z.

</div>

<!--
ONTDEKKEN (0:06 tot 0:11). Werkblad, ontdekken c en d, in tweetallen, drie minuten.
c: wie is grootouder van Mees, en hoe weet je dat? Sam: ouder van Yara, en Yara is ouder van Mees. d: schrijf op hoe je dat voor iedereen kunt vinden, niet alleen voor Mees.
Vóór de klik laat ik twee tweetallen hun redenering hardop zeggen. Ik luister of ze twee feiten aan elkaar koppelen via Yara.
Klik 1: de twee feiten lichten op. "Wat hebben ze gemeen?" Yara staat in allebei: dat is de schakel.
Klik 2: de regel in gewone woorden. Ik zeg: "Jullie hebben net een programma geschreven." Niemand heeft het feit "Sam is grootouder van Mees" opgeschreven, en toch weten we het. Dat noemen we een regel.
Ik zeg nog niets over variabelen. Dat woord komt bij de volgende slides.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Beantwoorden: alle antwoorden op een vraag
- Opstellen: een regel uit twee vragen
- Voorspellen: wat het Python-programma teruggeeft

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug. Waarom dit ertoe doet: bij logisch programmeren schrijf je niet op hoe de computer iets doet, maar wat waar is. Dat is een heel andere manier van denken dan de lussen en functies die jullie kennen. Op het eind kun je ook in één zin zeggen wat jij opschrijft en wat de computer doet: dat staat in het exit-ticket.
De doelen komen na de ontdekking: de leerlingen hebben net zelf een regel bedacht.
-->

---
clicks: 8
---

# Welke feiten passen op `ouder(sam, X)`?

<VraagSpoor :doelen="[['ouder', 'sam', 'X']]" perFeit />

<div class="les-bijschrift">Hoofdletter: een gat dat de computer invult. Kleine letter: een vaste naam.</div>

<!--
UITLEG stap 1 (0:12 tot 0:16). Eén nieuw idee: een vraag met een variabele. Eerst laat ik de klas voorspellen: "Welke antwoorden verwacht je?" Noor en Yara. Dan klik ik.
De klas let op welk woord op de plek van het gat komt. Een leerling verklaart waarom ouder(sam, yara) past en vrouw(noor) niet.
Bij klik 0 zeg ik: "Dit is een vraag. Sam is een vaste naam, X is een gat. Ik zoek alle feiten waar dit in past."
Klik 1: "Eerste feit: ouder, sam, noor. Het woord ouder klopt, sam klopt, en X is een gat dus daar past noor in. X is noor."
Klik 2: "Tweede feit: ouder, sam, yara. Past ook. X is yara."
Klik 3: "ouder, noor, daan. Het eerste woord na ouder is noor, maar ik zoek sam. Past niet."
Bij klik 4 en 5 laat ik de klas "past of past niet?" roepen voor ouder(noor, fenna) en ouder(yara, mees).
Klik 6 tot en met 8: "vrouw(noor): ander woord vooraan, andere vorm. Past niet." Hetzelfde voor de andere twee.
Na klik 8 zeg ik: "De computer kijkt elk feit na, van boven naar beneden. Twee antwoorden." En niemand heeft gezegd hoe: dat is wat een vraag doet.
Meer dan één variabele in een vraag komt pas op de volgende slide.
-->

---
clicks: 1
---

# Welke antwoorden geeft `ouder(X, daan)`?

<Keuze :opties="['X = sam', 'X = noor', 'X = noor en X = fenna', 'geen antwoord']" :goed="1" />

<!--
CONTROLE 1 (0:16 tot 0:17). Wisbordjes gaan tegelijk omhoog.
Goed is B: alleen ouder(noor, daan) past, en daar staat noor op de plek van X.
Wie A kiest, geeft de grootouder: twee schakels in plaats van één. Wie C kiest, zoekt de kinderen van Noor: het gat staat op de verkeerde plek. Wie D kiest, zoekt in de vrouw-feiten of ziet ouder(noor, daan) over het hoofd.
Daarna controle 1b, mondeling op het wisbordje: "Is ouder(sam, X) een feit, ja of nee?" Nee: er zit een gat in, dus het is een vraag. Ja betekent dat feit en vraag door elkaar lopen.
Heeft minder dan 80% het goed, dan laat ik slide 6 opnieuw zien, klik 3 en 4, en vraag ik bij elk feit hardop: "Welk woord staat op de plek van het gat?"
-->

---
clicks: 6
---

# Twee vragen, één gedeelde variabele

<VraagSpoor :doelen="[['ouder', 'X', 'Y'], ['ouder', 'Y', 'Z']]" />

<div class="les-bijschrift">Regel: X is grootouder van Z als ouder(X, Y) en ouder(Y, Z).</div>

<!--
UITLEG stap 2 en VOORDOEN (0:17 tot 0:21). Eén nieuw idee: de gedeelde variabele Y. Eerst laat ik de klas voorspellen: "Hoeveel antwoorden verwacht je?" Drie (Sam, Noor, Daan; Sam, Noor, Fenna; Sam, Yara, Mees).
De klas let op Y, dat in elk antwoord overal dezelfde waarde heeft. Een leerling verklaart waarom er bij Daan geen antwoord is. Ik loop de vragen regel voor regel na en zeg de waarden hardop.
Klik 0: "Twee doelen achter elkaar. Y staat in allebei. Dat is de schakel van net: Yara."
Klik 1: "Eerste doel: ouder(X, Y). Alle vijf de ouder-feiten passen. Bij elk feit vul ik X en Y in. De vrouw-feiten doen niet mee."
Klik 2: "Neem het eerste antwoord: X is sam, Y is noor. Nu weet ik wat Y is, dus het tweede doel wordt ouder(noor, Z). Wie heeft noor als ouder? Daan en fenna. Twee antwoorden."
Klik 3: "Tweede antwoord: Y is yara. Tweede doel: ouder(yara, Z). Mees. Eén antwoord."
Klik 4 tot en met 6: "Y is daan: ouder(daan, Z), niemand. Y is fenna: niemand. Y is mees: niemand." Bij klik 6 zeg ik: "Drie antwoorden. Niemand heeft grootouder ooit uitgelegd aan de computer: de regel is de twee vragen samen."
Ik benoem: een variabele is in dit paradigma geen vakje dat verandert (zoals in Python) maar een gat dat overal in de vraag dezelfde waarde moet hebben. Y is overal noor, of overal yara.
In echt Prolog schrijf je de regel zo: grootouder(X, Z) :- ouder(X, Y), ouder(Y, Z). Het teken :- lees je als "als". Ik zeg dit hardop en laat het niet op de slide staan.
-->

---
clicks: 1
---

# Welke vraag vindt de dochters van Noor?

<Keuze :opties="['<code>ouder(noor, K), vrouw(noor)</code>', '<code>ouder(K, noor), vrouw(K)</code>', '<code>ouder(noor, K), ouder(K, vrouw)</code>', '<code>ouder(noor, K), vrouw(K)</code>']" :goed="3" />

<!--
CONTROLE 2 (0:21 tot 0:22). Wisbordjes gaan tegelijk omhoog. Een dochter is een kind dat een vrouw is.
Goed is D: K is een kind van Noor, en datzelfde K moet een vrouw zijn. Antwoord: K = fenna (Daan is geen vrouw in onze feiten, dus hij valt af).
Wie A kiest, controleert of Noor zelf een vrouw is: de gedeelde variabele ontbreekt. Wie B kiest, draait ouder om: dat zijn de ouders van Noor. Wie C kiest, behandelt vrouw als een persoon.
Daarna controle 2b, mondeling op het wisbordje: "Heeft Y in één antwoord twee verschillende waarden, ja of nee?" Nee: in één antwoord heeft Y overal dezelfde waarde. Ja betekent dat de leerling een variabele als een vakje ziet dat verandert.
Heeft minder dan 80% het goed, dan teken ik op het bord de schakel: de K in het eerste doel en de K in het tweede doel zijn dezelfde. Daarna doe ik slide 8, klik 2, opnieuw.
-->

---
class: code-compact
---

# Feiten en vragen zijn lijsten met woorden

```python {all|1-4|6|8-9}
feiten = [
    ["ouder", "sam", "noor"],
    ["vrouw", "noor"],
]

patroon = ["ouder", "sam", "X"]

def is_variabele(woord):
    return woord[0] == woord[0].upper()
```

<div class="les-bijschrift">Een patroon is één lijstje met woorden, mogelijk met een gat. De motor is het Python-programma dat vragen beantwoordt.</div>

<!--
UITLEG stap 3 (0:22 tot 0:24). Eén nieuw idee: hoe de computer dit bewaart. Alles wat jullie al kennen: een lijst met lijstjes.
Klik 1: "De feiten zijn een lijst van lijstjes, net als ouders op slide 2. Eerst de soort, dan de namen."
Klik 2: "Een vraag is ook zo'n lijstje, maar met een hoofdletter op de plek van het gat. Dat noemen we een patroon."
Klik 3: "Hoe herkent Python een variabele? Eerste letter van het woord. Is dat een hoofdletter, dan is die gelijk aan zijn eigen upper(). Bij sam: s is niet gelijk aan S. Bij X: X is gelijk aan X."
Het woord patroon gebruik ik vanaf hier voor één doel (één lijstje met woorden). Een vraag bestaat uit een of meer patronen.
Een echte Prolog kan ook ingewikkeldere termen (lijsten in feiten). Onze motor niet.
-->

---
class: code-compact
---

# Past dit patroon op dit feit?

```python {all|2-3|4|5-6|7-8|9-10|11-12|13}
def past(patroon, feit, antwoord):
    if len(patroon) != len(feit):
        return None
    nieuw = antwoord.copy()
    for i in range(len(patroon)):
        woord = patroon[i]
        if is_variabele(woord) and woord not in nieuw:
            nieuw[woord] = feit[i]
        if is_variabele(woord):
            woord = nieuw[woord]
        if woord != feit[i]:
            return None
    return nieuw
```

<!--
UITLEG stap 3, vervolg, en VOORDOEN (0:24 tot 0:27). Eén functie, drie zinnen. Ik neem patroon ["ouder", "sam", "X"] en feit ["ouder", "sam", "noor"], antwoord is leeg ({}).
Klik 1 (regel 2 en 3): "Een patroon van drie woorden past niet op een feit van twee woorden. Dan meteen None: dat is het woord voor niets, net als bij een functie zonder return in D1.11."
Klik 2 (regel 4): "Ik maak een kopie van het antwoord tot nu toe. Zo blijft het oude antwoord heel, ook als dit feit niet past. Dat is het enige nieuwe: .copy() maakt een kopie van een dictionary."
Klik 3 (regel 5 en 6): "Loop woord voor woord door het patroon. Woord ouder, dan sam, dan X."
Klik 4 (regel 7 en 8): "Is het een variabele die nog geen waarde heeft, zoals X? Dan vul ik de waarde van het feit in: X is noor."
Klik 5 (regel 9 en 10): "Is het een variabele, dan vervang ik hem door zijn waarde. Nu is woord gelijk aan noor. Bij ouder en sam gebeurt niets: dat zijn geen variabelen."
Klik 6 (regel 11 en 12): "Komt het woord overeen met het woord uit het feit? Zo niet: past niet, None."
Klik 7 (regel 13): "Alle woorden gehad zonder fout: geef het nieuwe antwoord terug, {X: noor}."
Ik zeg: "Dezelfde variabele krijgt altijd dezelfde waarde. Bij ouder(Y, Y) past alleen een feit waar twee keer hetzelfde staat."
-->

---
clicks: 1
---

# Wat geeft `past` terug?

```python
past(["ouder", "sam", "X"], ["ouder", "sam", "noor"], {})
```

<Keuze :opties="['<code>{&quot;X&quot;: &quot;noor&quot;}</code>', '<code>None</code>', '<code>{}</code>', '<code>[&quot;noor&quot;]</code>']" :goed="0" />

<!--
CONTROLE 3 (0:27 tot 0:28). Wisbordjes gaan tegelijk omhoog. Goed is A: sam past op sam, X is een gat dat noor wordt, dus {"X": "noor"}.
Wie B kiest, denkt dat X een vaste naam is die niet op noor lijkt (patroon past niet). Wie C kiest, vergeet dat een variabele een waarde krijgt: het antwoord moet X bevatten. Wie D kiest, maakt er een lijst van: het antwoord is een dictionary met X als sleutel.
Vervolgvraag, mondeling: "En als het feit ["ouder", "noor", "daan"] is?" None, want sam past niet op noor.
Heeft minder dan 80% het goed, dan laat ik slide 11 opnieuw zien, vanaf klik 4.
-->

---
class: code-compact
---

# De motor probeert elk feit bij elk patroon

```python {all|2-3|4|5-6|7-8|9}
def zoek(doelen, n, antwoord):
    if n == len(doelen):
        return [antwoord]
    gevonden = []
    for feit in feiten:
        nieuw = past(doelen[n], feit, antwoord)
        if nieuw is not None:
            gevonden = gevonden + zoek(doelen, n + 1, nieuw)
    return gevonden
```

<!--
UITLEG stap 3, vervolg (0:28 tot 0:30). Hetzelfde idee als recursie in D1.28: een basisgeval en een stap die dichterbij komt. Ik leg uit dat n het nummer is van het doel waar we nu zijn.
Klik 1 (regel 2 en 3, basisgeval): "Zijn alle doelen gedaan? Dan is dit antwoord volledig: geef het in een lijstje terug."
Klik 2 (regel 4): "Verzamel de volledige antwoorden in een lege lijst."
Klik 3 (regel 5 en 6): "Probeer elk feit bij doel n, met het antwoord tot nu toe."
Klik 4 (regel 7 en 8, recursieve stap): "Past het? Dan ga ik door met het volgende doel, n plus 1, met het uitgebreide antwoord. Dit is slide 8 in code. Het plusteken plakt de lijstjes met antwoorden aan elkaar."
Klik 5 (regel 9): "Alle gevonden antwoorden terug."
Nieuw woordje: is not None is de nette manier om te vragen of er iets teruggekomen is. Geen uitleg.
Ik laat live zien in logica.py (al open in de editor): ik run het bestand, en de twee print-regels onderaan geven de antwoorden van slide 6 en 8. Dan voeg ik een feit toe (["ouder", "mees", "lars"]) en vraag ik opnieuw: de regel hoeft niet te veranderen.
-->

---
clicks: 1
---

# Hoeveel antwoorden geeft `vraag([["vrouw", "X"]])`?

<Keuze :opties="['1', '2', '3', '8']" :goed="2" />

<!--
CONTROLE 4 (0:30 tot 0:31). Wisbordjes gaan tegelijk omhoog. Goed is C: drie feiten met vrouw: noor, yara en fenna.
Wie A kiest, stopt bij het eerste passende feit: de lus gaat door, alle feiten worden bekeken. Wie B kiest, telt twee feiten of ziet fenna over het hoofd. Wie D kiest, telt alle feiten in plaats van de feiten die passen.
Ik zeg: de computer geeft altijd een lijst terug, ook als er één of nul antwoorden zijn. Een lege lijst betekent: het is niet waar. Als de vraag geen variabelen heeft en klopt, is het antwoord [{}]: één antwoord zonder gaten.
Heeft minder dan 80% het goed, dan laat ik slide 6 opnieuw zien, klik 1 tot en met 8, en laat ik tellen hoe vaak "past" in de rechterkolom staat.
-->

---
layout: statement
build: words
---

# Jij schrijft op <Marker>wat waar is</Marker>. De motor zoekt hoe.

<!--
UITLEG stap 4 (0:31 tot 0:32, kort). Dit is het paradigma. Tot nu toe schreef je stappen: eerst dit, dan dat (de lussen en functies uit D1). In logisch programmeren schrijf je feiten en regels op. De motor bepaalt de volgorde.
Eén bewijs, nu meteen: dezelfde regel werkt ook omgekeerd. Ik vraag de klas: "Wie zijn de kleinkinderen van Sam?" en "Wie is grootouder van Mees?" Dat zijn twee verschillende vragen aan dezelfde feiten en dezelfde regel: ouder(sam, Y), ouder(Y, Z) en ouder(X, Y), ouder(Y, mees). In Python met lussen zou je twee functies schrijven.
Dit komt terug op het werkblad (opdracht 5) en in het exit-ticket.
Ik zeg ook eerlijk: onze motor is klein. Echt Prolog (1972) kan regels die andere regels aanroepen, kan met lijsten werken en zoekt slimmer. Wat jullie nu kennen is de kern: feiten, patronen, variabelen die overal hetzelfde zijn, en alle mogelijkheden proberen.
-->

---
clicks: 1
---

# Samen: ouder en vrouw op het werkblad

Opdracht 1. Eerst ik, dan wij, dan jij.

`ouder(X, Y), vrouw(Y)`

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Hoeveel antwoorden? Schrijf het getal op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:32 tot 0:36). Werkblad opdracht 1.
1a (ik doe): ouder(X, mees). Ik schrijf het op het bord, loop de feiten langs en zeg: "Alleen ouder(yara, mees) past. X is yara."
1b (wij doen): ouder(noor, K), vrouw(K). Ik help met een vraag, niet met het antwoord: "Wat weet je nu al?" Eerst het eerste doel: K is daan of fenna. Dan vrouw(daan): geen feit. vrouw(fenna): ja. K = fenna.
1c (jij doet): ouder(X, Y), vrouw(Y), alleen. Na ongeveer één minuut schrijft iedereen het aantal antwoorden op het wisbordje en houdt het tegelijk omhoog. Daarna klik ik: 3.
Goed antwoord 3 (Sam-Noor, Sam-Yara, Noor-Fenna). Wie 5 schrijft, telt alle ouder-feiten en vergeet dat vrouw(Y) ook moet kloppen. Wie 8 schrijft, telt alle feiten. Wie 2 schrijft, vergeet Fenna of doet het tweede doel verkeerd.
Heeft minder dan 80% het goed, dan doen we 1c nog één keer samen, doel voor doel op het bord, en kort ik het zelfstandig werken met vier minuten in.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Basis: opdracht 2, dan 3a
- Verdieping: 2c, 3a, 4a
- Alleen; eerste twee minuten geen hulp
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Ik kijk mee. Klaar? Opdracht 6.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 5 goed ging (ongeveer 80% heeft 3).
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de buur, dan ik), het werk (ik kijk mee, geen cijfer; alles met een computer mag huiswerk zijn) en klaar (opdracht 6).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2a. Ik loop rond en begin bij de leerlingen die bij de wisbordjes twijfelden. Over de aanpak vraag ik: "Hoe controleer je dat?" Mijn vaste vragen: "Welk gat staat in beide doelen?" en "Welk woord staat nu op de plek van het gat?"
Voor de computer: leerlingen openen eerst logica.py (reken twee minuten voor het opstarten). Opdracht 3b, 3c, 4b, 4c, 5 en 6 zijn huiswerk of voor wie klaar is.
-->

---

# Laat zien wat je meeneemt

1. Wat geeft `ouder(sam, Y), vrouw(Y)`?
2. Schrijf een vraag die de grootouders van Daan vindt
3. Wat doe jij, en wat doet de motor?

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. Y = noor en Y = yara (twee antwoorden; Daan en Mees staan er niet in want Sam is niet hun ouder). 2. ouder(X, Y), ouder(Y, daan), antwoord X = sam. 3. Ik schrijf feiten en regels op, dus wat waar is. De motor zoekt zelf uit hoe: welke feiten hij in welke volgorde probeert. Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan besteed ik aan het begin van de volgende les één minuut aan de gedeelde variabele: zo zie ik of die is overgekomen.
-->

---
layout: end
---

# Wat als je pas rekent als het moet?

Volgende les: hogere-ordefuncties en luie evaluatie

<!--
AFSLUITING (0:49). Vooruitblik op J1.9: tot nu toe hadden we waarden, feiten en regels. In de volgende les laten we de computer pas rekenen als het echt nodig is, en maken we functies die functies teruggeven.
-->
