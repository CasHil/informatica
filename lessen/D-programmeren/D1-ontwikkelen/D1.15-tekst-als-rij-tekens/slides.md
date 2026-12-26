---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.15 Tekst doorlopen, teken voor teken"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Tekst doorlopen, teken voor teken

Wat ziet de computer als jij een woord typt?

<!--
VOORAF. Les D1.15. Vorige les: door een lijst lopen (D1.14). Volgende les: dictionaries (D1.16).
Deel het werkblad pas uit bij slide 14. Bovenaan staan de antwoorden van slide 3 en 6.
Klaarleggen: wisbordjes en stiften, werkblad D1.15 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
Slide 3 is interactief: bedien hem in het venster dat de klas ziet. Het eerste woord is banaan, daarna sleutel, programma en kikker.
Veel fouten bij vraag 1 van het exit-ticket van D1.14? Dan speel ik de ophaalvraag regel voor regel na op het bord.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
cijfers = [6, 3, 8, 5]
aantal = 0
for cijfer in cijfers:
    if cijfer < 6:
        aantal = aantal + 1
print(aantal)
```

<Keuze :opties="['2', '3', '8', '4']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.14: door een lijst lopen en tellen met een if.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is A: alleen de 3 en de 5 zijn kleiner dan 6. De 6 zelf niet.
Wie B kiest, telt de 6 mee (kleiner dan of gelijk aan). Wie C kiest, telt de elementen op (3 + 5) in plaats van steeds 1. Wie D kiest, telt alle rondes.
Bij veel fouten, of na een zwak exit-ticket van D1.14: spoortabel op het bord met de kolommen cijfer, telt mee? en aantal.
Tweede vraag mondeling, uit S.1: "Je schreef daar de toestand van de puzzel als tekst, zoals WK | BG. Hoeveel tekens telt die tekst, de spaties en het streepje meegeteld?" (zeven). Wie vijf zegt, telt alleen de letters: is een spatie ook een teken? Dat komt vandaag terug bij len.
Brug: "Dit recept, één keer langs en een vakje om te onthouden, gebruik je vandaag opnieuw. Op iets wat geen lijst is."
-->

---

# Welke letter zit in het woord?

<Galgje />

<!--
ONTDEKKEN (0:03 tot 0:09). Galgje. Bedien deze slide in het venster dat de klas ziet.
Ronde 1 (banaan, 3 minuten). Leerlingen noemen om de beurt een letter, ik klik hem aan. Zodra de a valt en op drie plekken verschijnt, stop ik even.
Wisbordje, een voorspelling: "Het woord heeft zes vakjes. Iemand raadt de a. Hoeveel vakjes moet de computer bekijken om alle a's te vinden?" Ik verwacht 3 en 6. Ik zeg nog niet wat goed is.
Ronde 2 (Nieuw woord, 2 minuten, twee of drie letters is genoeg). Ik zet "Toon hoe de computer zoekt" aan. Nu loopt er bij elke letter een wijzer langs alle vakjes, en onder de vakjes staan nummers. De klas let op de wijzer en de teller; een leerling verklaart hoeveel vakjes de computer bekijkt. "Wat doet de computer bij elk vakje?" Vergelijken. "Slaat hij vakjes over?" Nee, ook niet na een treffer: er kan er nog een komen.
Dan de vragen waar het om gaat (1 minuut): "Hoe wijst de computer een vakje aan?" Met het nummer eronder. "Waar begint dat nummer?" Bij 0. "Waar heb je dit eerder gezien?" Bij een lijst. Een leerling zegt het in een zin: een woord is een rij vakjes, met in elk vakje een letter.
Ik zeg het woord index pas als een leerling het zegt, of op de volgende slide.
-->

---
layout: statement
---

# Een tekst is een <Marker>rij tekens</Marker>

Elk teken heeft een index, net als in een lijst.

<!--
ONTDEKKEN (0:09 tot 0:10). De zin van de klas. Nu de namen: één vakje bevat één teken. Een teken is een letter, een cijfer, een leesteken of een spatie.
In het Engels heet een tekst een string, een snoer van tekens. Daar komt het type str vandaan dat jullie uit D1.3 kennen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een teken opvragen met zijn index
- Met een lus een nieuwe tekst bouwen
- Uitleggen hoe je toch een andere tekst krijgt

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na het spel: de klas heeft dan zelf gezien dat een woord een rij vakjes is.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: bijna alles wat een gebruiker intypt, is tekst. Een naam, een wachtwoord, een zoekopdracht, een bericht. Wil je controleren of een wachtwoord een cijfer bevat, of een woord omdraaien, of streepjes tonen bij galgje, dan moet je bij de losse tekens kunnen.
-->

---
clicks: 4
---

# Werkt een tekst zoals een lijst?

Voorspel voor `woord = "banaan"`. Schrijf het op je wisbordje.

<Voorspel
  :breed="400"
  :rijen="[
    { code: 'woord[0]', uit: 'b', bij: 'het eerste teken' },
    { code: 'woord[3]', uit: 'a', bij: 'drie stappen verder' },
    { code: 'len(woord)', uit: '6', bij: 'het aantal tekens' },
    { code: 'woord[len(woord) - 1]', uit: 'n', bij: 'het laatste teken' },
  ]"
/>

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: de rechte haken en len uit D1.13 werken ook op een tekst. Dat is de verbinding met D1.13: dezelfde haken, dezelfde index, dezelfde len. De index telt weer de stappen vanaf het begin.
De klas weet hoe een lijst werkt. Per rij: eerst schrijven op het wisbordje, omhoog, dan de klik. Dit is een voorspelling met voorkennis; het controlemoment komt op de volgende slide.
Klik 1: b. Klik 2: a (b is 0, a is 1, n is 2, a is 3). Klik 3: 6. Klik 4: de lengte is 6, min 1 is 5, daar staat n.
Na klik 4: "En woord[6]?" Een IndexError, net als bij een lijst. De melding zegt nu string index out of range.
Eén ding erbij: het antwoord is zelf ook een tekst, van één teken lang.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
naam = "Noor Bakker"
print(len(naam))
```

<Keuze :opties="['10', '11', '2', '12']" :goed="1" />

<!--
CONTROLE 1 (0:14 tot 0:16). Wisbordjes, tegelijk omhoog.
Goed is B: vier letters, een spatie en zes letters. De spatie is ook een teken en heeft een eigen vakje, met index 4.
Wie A kiest, telt alleen de letters. Dat is de fout die ik hier wil vangen. Wie C kiest, telt de woorden. Wie D kiest, telt te ver of rekent de aanhalingstekens half mee: die horen niet bij de tekst.
Vervolgvraag mondeling: "Wat is naam[4]?" De spatie. "En naam[5]?" De B.
Heeft minder dan 80% het goed, dan schrijf ik de naam op het bord in vakjes, met de indexen eronder.
-->

---
clicks: 9
---

<script setup>
const codeT = `woord = "banaan"
aantal = 0
for teken in woord:
    if teken == "a":
        aantal = aantal + 1
print(aantal)`
const stappenT = [
  { regel: 1, rijen: { woord: 'banaan' }, zeg: 'Een tekst van zes tekens. Ik teken hem als een rij vakjes, met de index eronder.' },
  { regel: 2, vars: { aantal: 0 }, zeg: 'Mijn wisbordje: aantal begint op 0.' },
  { regel: 4, vars: { teken: '"b"' }, wijs: { woord: 0 }, zeg: 'Het eerste teken: b. Is dat een a? Nee.' },
  { regel: 5, vars: { teken: '"a"', aantal: 1 }, wijs: { woord: 1 }, zeg: 'Het volgende teken: a. Is dat een a? Ja. aantal wordt 1.' },
  { regel: 4, vars: { teken: '"n"' }, wijs: { woord: 2 }, zeg: 'n. Is dat een a? Nee.' },
  { regel: 5, vars: { teken: '"a"', aantal: 2 }, wijs: { woord: 3 }, zeg: 'a. Ja. aantal wordt 2.' },
  { regel: 5, vars: { teken: '"a"', aantal: 3 }, wijs: { woord: 4 }, zeg: 'a. Ja. aantal wordt 3.' },
  { regel: 4, vars: { teken: '"n"' }, wijs: { woord: 5 }, zeg: 'n. Nee. Dit was het laatste teken.' },
  { regel: 6, uit: '3', zeg: 'De tekens zijn op. Er zitten drie a\'s in banaan.' },
]
</script>

# Een for-lus loopt ook door een tekst

<LijstSpoor :code="codeT" :stappen="stappenT" :vak="42" />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:16 tot 0:20). Eén nieuw idee: for kan door een tekst lopen. De lusvariabele krijgt elke ronde het volgende teken.
Dit is wat de computer bij galgje deed toen iemand de a raadde. Het recept is dat van D1.14: een vakje vóór de lus, een if in de lus, het antwoord na de lus.
Per teken één klik.
Klik 1: "Een tekst van zes tekens: een rij vakjes, met de index eronder." Klik 2: "aantal begint op 0." Klik 3: "Het eerste teken is b. In teken zit nu een tekst van één teken. Is dat een a? Nee." Klik 4: "a. Ja. aantal wordt 1." Klik 5 tot 8: "n: nee. a: ja, 2. a: ja, 3. n: nee, en dit was het laatste teken." Klik 9: "Drie a's. De computer heeft alle zes de vakjes bekeken."
Bij elk teken dezelfde vraag, de klas zegt mee vanaf het derde: "Is dat een a?"
Voor klik 3: "Wat komt er in het vakje teken?" Een tekst van één teken lang, daarom staan er aanhalingstekens om.
Na klik 9: het antwoord op de vraag van het spel. De computer bekijkt alle zes de vakjes, ook als er maar drie a's zijn.
Mondeling, een leerling met een beurt: "En bij de tekst kop of munt, hoeveel rondes maakt de lus dan?" Elf: de twee spaties zijn ook tekens.
Let op de vergelijking: teken == "a", met aanhalingstekens. Zonder zoekt Python een variabele die a heet.
Wie vooruitloopt, schrijft op: "Welke regel verander je om de letters te tellen die géén a zijn?" (if teken != "a":)
-->

---
clicks: 1
---

# Kun je één teken van een tekst veranderen?

Schrijf op wat er op het scherm komt.

```python
woord = "kaas"
woord[0] = "b"
print(woord)
```

<div v-click>

```text
TypeError: 'str' object does not support item assignment
```

</div>

<!--
UITLEG stap 3 (0:20 tot 0:22). Eerst voorspellen, hardop: "Bij een lijst mocht dit. Wat print dit programma?" De meesten zeggen baas.
De klas let op de melding; een leerling verklaart wat er niet kan. Dan klikken: een TypeError op regel 2. Ik lees de melding van achter naar voren: item assignment, een toekenning aan één vakje. Does not support: dat kan niet. 'str' object: bij een tekst.
Eén nieuw idee: een tekst kun je lezen, niet veranderen. Dat is het grote verschil met een lijst.
"Maar ik heb toch vaak een andere tekst in een variabele gestopt?" Ja: naam = "Sam" en daarna naam = "Noor" mag. Dan krijgt het vakje naam een heel nieuwe tekst. Een stukje van een bestaande tekst vervangen kan niet.
Wisbordje: "Bij naam = \"Sam\": mag naam[0] = \"K\"? (Nee, TypeError.) En mag naam = \"Kam\"? (Ja, dan krijgt naam een nieuwe tekst.)"
"Hoe maak je dan baas van kaas?" Je bouwt een nieuwe tekst. Volgende slide.
-->

---
clicks: 8
---

<script setup>
const codeB = `woord = "kaas"
letter = "a"
beeld = ""
for teken in woord:
    if teken == letter:
        beeld = beeld + teken
    else:
        beeld = beeld + "_"
print(beeld)`
const stappenB = [
  { regel: 1, rijen: { woord: 'kaas' }, zeg: 'Het geheime woord van galgje.' },
  { regel: 2, vars: { letter: '"a"' }, zeg: 'De letter die geraden is.' },
  { regel: 3, vars: { beeld: '""' }, zeg: 'Twee aanhalingstekens met niets ertussen: een lege tekst. Hier bouw ik de nieuwe tekst in op.' },
  { regel: 8, vars: { teken: '"k"', beeld: '"_"' }, wijs: { woord: 0 }, zeg: 'k. Is dat de geraden letter? Nee. Ik plak een streepje achter beeld.' },
  { regel: 6, vars: { teken: '"a"', beeld: '"_a"' }, wijs: { woord: 1 }, zeg: 'a. Ja. Ik plak het teken zelf erachter. Eerst rechts: een streepje plus a.' },
  { regel: 6, vars: { teken: '"a"', beeld: '"_aa"' }, wijs: { woord: 2 }, zeg: 'a. Ja. Weer het teken erachter.' },
  { regel: 8, vars: { teken: '"s"', beeld: '"_aa_"' }, wijs: { woord: 3 }, zeg: 's. Nee. Een streepje erachter.' },
  { regel: 9, uit: '_aa_', zeg: 'De tekens zijn op. In beeld staat een nieuwe tekst. Het woord zelf is niet veranderd.' },
]
</script>

# Een nieuwe tekst bouw je teken voor teken op

<LijstSpoor :code="codeB" :stappen="stappenB" :vak="42" />

<!--
UITLEG stap 4 en VOORDOEN, hardop denken (0:22 tot 0:26). Eén nieuw idee: je kunt een tekst niet veranderen, dus je bouwt een nieuwe. Begin met een lege tekst en plak er elke ronde iets achter.
Zo maakt galgje het rijtje met streepjes. Ik speel de computer, per teken één klik.
Klik 1 en 2: "Het geheime woord, en de letter die geraden is." Klik 3: "Een lege tekst. Dit is voor tekst wat 0 is voor een totaal." Klik 4: "k is niet de geraden letter. Dus een streepje erachter. Eerst rechts plakken, dan links bewaren." Klik 5: "a. Ja. Het teken zelf erachter. In beeld zit nu streepje a." Klik 6 en 7: "a: het teken erachter. s: een streepje." Klik 8: "In beeld zit een nieuwe tekst. woord is nog steeds kaas."
De lege tekst is voor tekst wat 0 is voor een totaal. Verbinding met D1.8: beeld = beeld + teken is totaal = totaal + cijfer met tekst: eerst rechts plakken, dan links bewaren. Plakken met + kennen ze uit D1.3.
Bij elk teken dezelfde twee vragen, de klas zegt mee vanaf het tweede: "Is dat de geraden letter?" "Wat plak ik erachter?"
Voor klik 3: "Waar begin ik mee?" CONTROLE 2 (wisbordje): "Is \" \" een lege tekst, ja of nee?" Goed: nee, een spatie is een teken (lengte 1); alleen \"\" is leeg. Voor klik 5: "Wat staat er na deze ronde in beeld?"
Na klik 8: kijk naar het vakje woord. Daar staat nog steeds kaas. beeld is een andere, nieuwe tekst.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
woord = "hoi"
nieuw = ""
for teken in woord:
    nieuw = nieuw + teken + "!"
print(nieuw)
```

<Keuze :opties="['h!o!i!', 'hoi!', 'i!', '!!!']" :goed="0" />

<!--
CONTROLE 3 (0:26 tot 0:28). Wisbordjes, tegelijk omhoog.
Goed is A: elke ronde komen er twee tekens achter: het teken en een uitroepteken. Na ronde 1 h!, na ronde 2 h!o!, na ronde 3 h!o!i!
Wie B kiest, plakt het uitroepteken één keer, alsof het na de lus staat. Wie C kiest, denkt dat nieuw elke ronde opnieuw begint: alleen de laatste ronde blijft over. Wie D kiest, vergeet het teken zelf.
Heeft minder dan 80% het goed, dan maak ik op het bord een spoortabel met de kolommen teken en nieuw.
-->

---
clicks: 3
---

# Wat doet de punt achter een tekst?

Voorspel voor `naam = "Sam"`. Schrijf het op je wisbordje.

<Voorspel
  :breed="300"
  :rijen="[
    { code: 'naam.upper()', uit: 'SAM', bij: 'nieuw, in hoofdletters' },
    { code: 'naam.lower()', uit: 'sam', bij: 'nieuw, in kleine letters' },
    { code: 'naam', uit: 'Sam', bij: 'zelf niet veranderd' },
  ]"
/>

<!--
UITLEG stap 5 (0:28 tot 0:30). Eén nieuw idee: een tekst heeft methoden. Je roept ze aan met een punt achter de tekst, en ze geven een nieuwe tekst terug.
De punt kennen ze van scores.append(12) uit D1.13: eerst de waarde, dan een punt, dan wat hij moet doen. Zoiets heet een methode. Upper is Engels voor hoofdletter, lower voor kleine letter.
Per rij: eerst schrijven, omhoog, dan de klik. Rij 1 en 2 zijn een gok met het Engels erbij. Het gaat om rij 3: "Ik heb net upper en lower aangeroepen. Wat zit er nu in naam?" Nog steeds Sam.
Waarom? Een tekst kun je niet veranderen, dat zagen jullie net bij de TypeError. Een methode kan dat ook niet. Hij doet wat jullie op de vorige slides deden: door de tekst lopen en een nieuwe opbouwen. Die nieuwe tekst geeft hij terug.
Wil je de nieuwe tekst houden, dan bewaar je hem: klein = naam.lower(), of naam = naam.lower(). Het verschil met append: append verandert de lijst en geeft niets terug.
Waar je dit voor gebruikt: "Een" en "een" gelijk maken voor je gaat tellen of vergelijken (opdracht 3b).
CONTROLE 4 (wisbordje): "Is len(naam) een methode, ja of nee?" Goed: nee, een methode roep je aan met een punt achter een waarde, zoals naam.lower().
Andere methoden van tekst laat ik weg: deze twee zijn genoeg om te weten hoe een methode werkt.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
naam = "Sam"
naam.upper()
print(naam)
```

<Keuze :opties="['SAM', 'Sam', 'sam', 'Een TypeError']" :goed="1" />

<!--
CONTROLE 5 (0:30 tot 0:32). Wisbordjes, tegelijk omhoog.
Goed is B: regel 2 maakt een nieuwe tekst SAM, maar niemand bewaart of print hem. In naam zit nog steeds Sam.
Wie A kiest, denkt dat de methode de tekst zelf verandert, zoals append een lijst verandert. Dat is de fout die ik hier wil vangen. Wie C kiest, haalt upper en lower door elkaar en maakt dezelfde fout. Wie D kiest, heeft onthouden dat veranderen niet mag en denkt dat de methode daarom een fout geeft.
Vervolgvraag mondeling: "Welke regel moet anders om SAM te printen?" naam = naam.upper(), of print(naam.upper()).
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, rij 3. Ik teken op het bord twee vakjes: naam met Sam erin, en los daarnaast de nieuwe tekst SAM die nergens in gaat.
-->

---
clicks: 1
---

# Samen: bouw de nieuwe tekst op

Pak werkblad opdracht 1. Vul per ronde één regel in.

<div v-click>

Opdracht 1c: schrijf de uitvoer op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:32 tot 0:37). Op papier.
1a doe ik voor op het bord en de klas zegt wat ik moet opschrijven (ik doe, jullie helpen): na elk teken een streepje. Uitvoer l-e-s-
1b in tweetallen (wij doen): het teken komt nu vóór wat er al was. Uitvoer door: het woord rood staat achterstevoren.
1c alleen (jij doet): galgje met het woord appel en de letter p. Dan klikken en op het wisbordje: de uitvoer. Goed: _pp__
Wie _p___ schrijft, stopt na de eerste treffer. Wie pp schrijft, vergeet de else. Wie appel schrijft, denkt dat de tekst zelf geprint wordt.
Heeft minder dan 80% het goed, dan doen we 1c samen op het bord. Pas daarna gaat de klas zelfstandig werken.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 2 en 3a. Vwo: 3a en 3b, dan 4a
- Alleen, de eerste twee minuten zonder hulp
- Vast? Lees een hint, vraag je buur
- Klaar? Opdracht 7. Ik kijk mee

Thuis havo: 3b, 3c, 4a, 4b en 6. Thuis vwo: 4b, 4c, 5 en 6.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 6 goed ging.
Ik zeg wat er op de slide staat en wijs de timer aan. Wat niet af is, en wat huiswerk is, doe je thuis.
Wie bij controle 5 of 6 fout had, werkt eerst met mij aan opdracht 2. Tijdens het rondlopen vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 2 is op papier, opdracht 3 en 4 op de computer. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Dit gaat vaak mis: de lege tekst in de lus zetten (dan blijft alleen het laatste teken over), teken == a zonder aanhalingstekens (NameError), bij 3b zin.lower() op een eigen regel zetten zonder de uitkomst te bewaren, en bij 3c proberen een teken te veranderen met naam[3] = "_".
Huiswerk havo, ongeveer 30 minuten: opdracht 3b, 3c, 4a, 4b en 6. Huiswerk vwo, ongeveer 30 minuten: opdracht 4b, 4c, 5 en 6. Vwo slaat 3c over: opdracht 6 oefent hetzelfde.
Wat van de route niet af is, komt bij het huiswerk.
-->

---

# Laat zien wat je meeneemt

<div class="cols-2">
<div>

1. `stad = "Zwolle"`. Wat is `stad[1]`? En `len(stad)`?
2. Wat print het programma hiernaast?
3. Yara typt `woord[0] = "b"` om van kaas baas te maken. Wat gebeurt er? Hoe moet het wel?
4. Wat snap je nog niet?

</div>
<div>

```python
woord = "pen"
uit = ""
for teken in woord:
    uit = uit + teken + teken
print(uit)
```

</div>
</div>

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) w en 6. 2) ppeenn. 3) Een TypeError: een tekst kun je niet veranderen. Je maakt een nieuwe tekst, bijvoorbeeld met een lus die bij de k een b plakt en verder het teken zelf.
Na de les noteer ik per antwoord het percentage. Wie bij vraag 2 pen of nn schrijft, geef ik opdracht 1 van het werkblad opnieuw mee, met een lege spoortabel.
-->

---
layout: end
---

# En als je wilt zoeken op naam?

Volgende les: dictionaries

<!--
AFSLUITING (0:49), terwijl je de briefjes ophaalt. Vooruitblik op D1.16. In een lijst en in een tekst vind je iets met een nummer: de index. Maar het telefoonnummer van Sam zoek je niet op nummer, dat zoek je op naam. Volgende les.
-->
