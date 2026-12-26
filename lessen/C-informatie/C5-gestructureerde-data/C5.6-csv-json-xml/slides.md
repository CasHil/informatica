---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C5.6 Gegevens in bestanden: CSV, JSON en XML"
info: Informatica havo/vwo, domein C Informatie, subdomein C5 Gestructureerde data.
layout: cover
---

# Gegevens als bestand

CSV, JSON en XML

<!--
Les C5.6. Vorige les: C5.5 Practicum SQL: van vraag naar query. Volgende les: E1.1 Een computer in lagen: van app tot chip (nieuw domein).
Klaarleggen: wisbordjes en stiften, werkblad C5.6 (één per leerling; opdracht 1 bevat de drie bestanden op papier), exit-tickets. De map met leerlingen.csv, leerlingen.json, leerlingen.xml, cijfers.csv, cijfers.json en cijfers.xml op de computers (voor de begeleide inoefening en thuis).
In de eerste minuut: de werkbladen van het practicum C5.5 innemen (zie slide 2).
-->

---
clicks: 1
---

# Wat is regel.strip() voor de regel van Noor?

```python
# leerlingen.csv, regel 3:  2,Noor,4V,Utrecht
with open("leerlingen.csv", encoding="utf-8") as bestand:
    for regel in bestand:
        print(regel.strip())
```

<Keuze :opties="['Een lijst met vier teksten', '2,Noor,4V,Utrecht', 'Noor', 'Utrecht']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Eerst één minuut: werkbladen van het practicum C5.5 innemen. Dan de ophaalvraag uit D1.18. Wisbordjes, tegelijk omhoog, dan klikken.
Goed: B. Een regel uit een bestand is één tekst; strip haalt alleen het regeleinde weg. De komma's blijven erin staan.
Wie A kiest, denkt dat Python de komma's zelf als scheiding ziet. Dat doet Python niet: dat leren we vandaag.
Wie C of D kiest, haalt er een stuk uit zonder te zeggen hoe. Vraag: "Hoe weet Python waar Noor ophoudt?"
Tweede vraag mondeling, uit D1.16: "Als leerling = {"naam": "Noor", "klas": "4V"}, wat geeft leerling["klas"]?" (4V: je zoekt op een sleutel). Wie een foutmelding of "Noor" zegt, zoekt nog niet op sleutel.
Dan: "De regel is één tekst. Hoe kom je bij de woonplaats? Eerst een raadsel met dezelfde gegevens in drie bestanden."
-->

---
layout: statement
---

# Dezelfde gegevens, drie bestanden

Werkblad, opdracht 1. Tweetallen, vijf minuten.

<!--
ONTDEKKEN (0:04 tot 0:09). Deel het werkblad uit. Op het papier staan twee leerlingen (Sam en Noor) in drie bestandsvormen: CSV, JSON en XML. De namen zeg ik nog niet als vaknaam; ik zeg "bestand 1, 2 en 3".
Vijf vragen: a) streep Noors woonplaats aan in alle drie. b) hoe vaak staat het woord woonplaats erin? c) welk bestand lees je het makkelijkst, en welke is het kortst? d) Sam heeft twee cijfers (Wiskunde 6,5 en Engels 7,0). Schrijf ze erbij, in elk van de drie vormen. e) welke vorm vond je bij d het lastigst?
Loop rond. Verwacht bij d: in bestand 1 (CSV) weten leerlingen niet waar de cijfers heen moeten: ze maken extra kolommen of herhalen Sam. In bestand 2 en 3 (JSON, XML) zetten ze een lijst of tags in Sam.
Zeg niets over "plat" of "genest". Vragen die helpen: "Waar zet je het tweede cijfer?" "Wat gebeurt er als Sam tien cijfers heeft?"
-->

---
clicks: 3
---

# Wat valt je op in de drie bestanden?

<VormenDrie />

<!--
ONTDEKKEN (0:09 tot 0:11). Eerst een leerling zijn antwoord op opdracht 1e laten zien, dan klikken. Eén klik per vraag. De klas voorspelt eerst wat er oplicht.
Zeg waarop de klas let: waar de waarde staat en hoe vaak het woord woonplaats terugkomt. Na klik 3 verklaart een leerling waarom Sam in CSV twee keer staat.
Klik 1: Noors woonplaats staat in elk bestand op een andere manier: na een komma, tussen aanhalingstekens achter een naam, tussen tags.
Klik 2: het woord woonplaats staat in CSV 1 keer (de kopregel), in JSON 2 keer (bij elke leerling) en in XML 4 keer (begin en eind, bij elke leerling). Dat is de prijs van een bestand dat zichzelf uitlegt. De bestandsgrootte van acht leerlingen zie je later: 175, 805 en 1235 bytes.
Klik 3: Sam met twee cijfers. CSV moet Sam herhalen (één rij per cijfer), JSON en XML zetten er gewoon een lijst in. Dit is het idee van de les.
Benoem: dit zijn drie representaties van dezelfde gegevens, net als in C3.1.
-->

---
layout: statement
build: words
---

# CSV is plat, JSON en XML zetten <Marker>dingen in dingen</Marker>
Plat: elke cel heeft één waarde

<!--
ONTDEKKEN (0:11). De ontdekking in één zin. CSV is een tabel (C5.1): rijen en kolommen, één waarde per cel. JSON en XML mogen in een ding weer een lijst of een ander ding zetten.
Een leerling zegt na in eigen woorden: "In CSV moet Sam bij elk cijfer opnieuw staan; in JSON zit de lijst in Sam."
Dit is ook waarom een database tabellen koppelt met sleutels (C5.1 en C5.4): een tabel is plat.
CONTROLE 0 op het wisbordje: "Is Sam met een lijst cijfers erin plat, ja of nee?" Goed: nee, in een plat bestand heeft elke cel één waarde. Wie ja zegt, denkt dat een lijst in een cel past.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Aanwijzen: je noemt de waarde
- Voorspellen: je zegt wat het programma print
- Kiezen: je geeft een reden

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Ze staan na het raadsel met de drie bestanden.
Waarom dit ertoe doet: gegevens zitten niet altijd in een database. Ze reizen als bestand: een export uit een spreadsheet, een antwoord van een website, een instellingenbestand. Wie ze kan lezen, kan ze gebruiken.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Doel 2 gaat over lezen met Python, doel 3 over kiezen. Niet in deze les: XML lezen met Python (vwo, in het werkblad), schrijven van JSON en CSV (extra).
-->

---
clicks: 7
---

# Een CSV-bestand lezen in Python

<script setup>
const code = `import csv
leerlingen = []
with open("leerlingen.csv", encoding="utf-8") as bestand:
    for rij in csv.DictReader(bestand):
        leerlingen.append(rij)
print(leerlingen[1]["woonplaats"])`
const sam = '{"leerling_id": "1", ...}'
const stappen = [
  { regel: 1, zeg: 'csv is een bibliotheek, zoals random. Ik haal hem binnen met import.' },
  { regel: 2, vars: { leerlingen: '[]' }, zeg: 'Eerst een lege lijst, zoals bij elk bestand uit D1.18.' },
  { regel: 3, zeg: 'Ik open het bestand, net als altijd.' },
  { regel: 4, vars: { rij: sam }, zeg: 'De kopregel geeft de sleutels. Elke regel wordt een dictionary: leerling_id, voornaam, klas, woonplaats.' },
  { regel: 5, vars: { leerlingen: '[Sam]' }, zeg: 'Die dictionary stop ik achteraan de lijst.' },
  { regel: 4, vars: { rij: '{"leerling_id": "8", ...}', leerlingen: '[Sam, ..., Fenna]' }, zeg: 'Zo gaat het door tot de laatste regel. Acht dictionaries. Let op de aanhalingstekens: ook "8" is tekst.' },
  { regel: 6, uit: 'Utrecht', zeg: 'Index 1 is Noor, de sleutel woonplaats geeft Utrecht.' },
]
</script>

<div class="cs-wijd"><CodeSpoor :code="code" :stappen="stappen" /></div>

<!--
UITLEG stap 1 en VOORDOEN (0:12 tot 0:16). Eén nieuw idee: csv.DictReader maakt van elke regel een dictionary, met de kopregel als sleutels. Eén klik per denkstap.
Klik 1: "csv is een bibliotheek, zoals random in D1.21. Ik haal hem binnen."
Klik 2: "Eerst een lege lijst, zoals altijd."
Klik 3: "Ik open het bestand, dat is D1.18."
Klik 4: "DictReader maakt van de eerste regel de sleutels, en van elke regel daarna een dictionary. Die heet hier rij."
Klik 5: "Ik zet de dictionary achteraan de lijst."
Klik 6: "Dit gaat acht keer. Kijk naar de aanhalingstekens: ook het nummer 1 is tekst. CSV kent geen getallen: alles in een CSV-bestand is tekst."
Klik 7: "Index 1 is Noor. Sleutel woonplaats. Utrecht."
Ik loop de code regel voor regel na en zeg de waarden hardop. Wie afhaakt, ziet eerst de dictionaries van D1.16 terug.
Verbinding: de dictionary uit D1.16 is wat DictReader van elke regel maakt.
Niet in deze les: delimiter, csv.reader (lijsten zonder sleutels), schrijven.
-->

---
clicks: 1
---

# Wat gebeurt hier?

```python
# leerlingen is gelezen met DictReader
print(leerlingen[0]["leerling_id"] + 1)
```

<Keuze :opties="['2', '11', 'TypeError', '1']" :goed="2" />

<!--
CONTROLE 1 (0:16 tot 0:17). Doel 2. Wisbordjes, tegelijk omhoog, dan klikken.
Goed: C. Het nummer is tekst, "1" + 1 kan niet: TypeError: can only concatenate str (not "int") to str. Herstel: int(leerlingen[0]["leerling_id"]) + 1 geeft 2.
Wie A kiest, ziet niet dat een CSV-waarde tekst is. Terug naar klik 6 van de vorige slide.
Wie B kiest, denkt aan "1" en "1" aan elkaar plakken; dat gebeurt met + tussen twee teksten, niet tussen een tekst en een getal.
Wie D kiest, denkt dat er niets verandert. Vraag: "Welk type is het getal in het bestand?"
Minder dan 80% goed: input uit D1.3 erbij halen: input geeft ook altijd tekst en je moet int() gebruiken.
CONTROLE 1b op het wisbordje: "Is {"voornaam": "Sam", "cijfers": [6.5, 7.0]} een regel uit een CSV-bestand, ja of nee?" Goed: nee, dat is JSON, met een lijst in een dictionary. Wie ja zegt, kent de vormen niet uit elkaar.
-->

---
clicks: 4
---

# Een JSON-bestand lezen in Python

<script setup>
const code = `import json
with open("cijfers.json", encoding="utf-8") as bestand:
    leerlingen = json.load(bestand)
print(leerlingen[1]["cijfers"][0]["cijfer"])`
const stappen = [
  { regel: 1, zeg: 'json is ook een bibliotheek. Ik haal hem binnen.' },
  { regel: 2, zeg: 'Het bestand openen, hetzelfde als altijd.' },
  { regel: 3, vars: { leerlingen: '[Sam, Noor, ...]' }, zeg: 'load leest het hele bestand in één keer. Er komen meteen lijsten, dictionaries en gewone getallen uit. Geen lus.' },
  { regel: 4, uit: '8.5', zeg: 'Index 1 is Noor. Sleutel cijfers geeft de lijst. Index 0 is het eerste cijfer. Sleutel cijfer geeft het getal: een echt getal, geen tekst.' },
]
</script>

<div class="cs-wijd"><CodeSpoor :code="code" :stappen="stappen" /></div>

<!--
UITLEG stap 2 en VOORDOEN (0:17 tot 0:20). Eén nieuw idee: json.load maakt van het bestand direct Python-gegevens, met getallen als getallen en lijsten als lijsten.
Klik 1: "json is een bibliotheek."
Klik 2: "Open het bestand."
Klik 3: "json.load leest alles in één keer. Geen lege lijst, geen lus, geen append. Wat in het bestand een lijst is, is in Python een lijst. Wat een { } is, is een dictionary. Een getal blijft een getal."
Klik 4: "Index 1, dan de sleutel cijfers: dat is de lijst. Index 0 is het eerste cijfer, en daar zit weer een dictionary in met de sleutels vak en cijfer. Het is dingen in dingen: je loopt er stap voor stap doorheen: [1], ["cijfers"], [0], ["cijfer"]."
Laat een leerling het pad hardop zeggen: "tweede leerling, zijn cijfers, eerste cijfer, het getal".
Verschil met CSV: er hoeft niets met int() te gebeuren, want 8.5 is hier al een getal.
-->

---
clicks: 1
---

# Welk vak is leerlingen[2]["cijfers"][1]["vak"]?

Daan is de derde leerling in cijfers.json. Zijn cijfers: 4.5 Wiskunde, 6.0 Engels, 7.0 Informatica, 6.0 Wiskunde.

<Keuze :opties="['Wiskunde', 'Informatica', '6.0', 'Engels']" :goed="3" />

<!--
CONTROLE 2 (0:20 tot 0:21). Doel 2. Wisbordjes, dan klikken.
Goed: D (Engels). Index 2 is Daan, index 1 is zijn tweede cijfer: Engels, 6.0, en de sleutel vak geeft het vak.
Wie A kiest, telt vanaf 1 of pakt het eerste cijfer (4.5, Wiskunde). Wie B kiest, pakt het derde cijfer.
Wie C kiest, pakt de sleutel cijfer in plaats van vak: de leerling leest de laatste stap niet.
Minder dan 80% goed: het pad hardop op het bord: [2] is Daan, ["cijfers"] is de lijst, [1] is het tweede cijfer, ["vak"] is het vak.
CONTROLE 2b op het wisbordje: "Past een leerling met een lijst cijfers erin in JSON, ja of nee?" Goed: ja, een lijst mag in een dictionary staan. Wie nee zegt, ziet JSON als een tabel.
-->

---
clicks: 3
---

# XML: elk ding krijgt een begin en een eind

```xml {all|1,9|2|4-8}{lines:true}
<leerling>
  <voornaam>Ravi</voornaam>
  <klas>4H</klas>
  <cijfers>
    <cijfer vak="Engels">4.0</cijfer>
    <cijfer vak="Informatica">6.0</cijfer>
    <cijfer vak="Informatica">5.0</cijfer>
  </cijfers>
</leerling>
```

<!--
UITLEG stap 3 (0:21 tot 0:23). Eén nieuw idee: XML schrijft elk ding tussen een begintag en een eindtag; ertussen staat de inhoud, en dat mag weer andere dingen zijn.
Klik 0: "Dit is Ravi uit cijfers.xml. Wat zou je hier kunnen lezen?"
Klik 1 (regel 1 en 9): "Elk ding begint met een begintag en eindigt met een eindtag, met een streep: leerling hier. Alles ertussen hoort bij Ravi."
Klik 2 (regel 2): "Tussen de tags staat de waarde: Ravi. De tagnaam zegt wat het is, zoals de sleutel in JSON."
Klik 3 (regel 4 tot 8): "Een tag mag dingen bevatten. cijfers bevat drie cijfer-dingen: dat is de lijst. vak=Engels is een label in de begintag, een extra gegeven bij het cijfer."
Havo leest XML alleen met het oog. Lezen met Python (xml.etree.ElementTree) is voor vwo, werkblad opdracht 5.
-->

---
clicks: 1
---

# Welk cijfer is het tweede cijfer van Ravi?

```xml
<cijfers>
  <cijfer vak="Engels">4.0</cijfer>
  <cijfer vak="Informatica">6.0</cijfer>
  <cijfer vak="Informatica">5.0</cijfer>
</cijfers>
```

<Keuze :opties="['Engels 4.0', 'Informatica 6.0', 'Informatica 5.0', 'Wiskunde 6.0']" :goed="1" />

<!--
CONTROLE 3 (0:23 tot 0:24). Doel 1. Wisbordjes, dan klikken.
Goed: B. Het tweede cijfer-ding is Informatica 6.0.
Wie A kiest, pakt het eerste cijfer. Wie C kiest, pakt het laatste. Wie D kiest, leest niet wat er staat: Wiskunde komt niet voor bij Ravi.
Wie het niet weet, herkent XML niet als dingen in dingen: terug naar de vorige slide, klik 3.
Minder dan 80% goed: nog één voorbeeld op het bord met Fenna (geen cijfers): <cijfers></cijfers>.
-->

---

# Welke vorm past bij welke situatie?

| | CSV | JSON | XML |
| --- | --- | --- | --- |
| Structuur | plat | dingen in dingen | dingen in dingen |
| Grootte, acht leerlingen | 175 bytes | 805 bytes | 1235 bytes |
| Typen | alles tekst | getal, tekst, lijst | alles tekst |
| Past bij | spreadsheet, export | app en server | documenten, standaarden |

<!--
UITLEG stap 4 (0:24 tot 0:26). Eén nieuw idee: je kiest een vorm op grond van drie dingen: heb je dingen in dingen, hoe groot mag het bestand zijn, wie leest het (mens, spreadsheet of programma).
Grootte: dezelfde acht leerlingen, de bestanden staan in de map. CSV is klein omdat de kolomnamen één keer staan. XML is groot omdat elke waarde een begin- en eindtag heeft (zie klik 2 van het raadsel).
Typen: CSV en XML bewaren alles als tekst; JSON kent getallen, tekst, lijsten en ja/nee. Daarom geeft json.load meteen 8.5 en csv geen getal.
Past bij: een spreadsheet leest CSV in rijen en kolommen (bij Nederlandse Excel-instellingen direct bij een puntkomma; een komma-CSV via Gegevens > Uit tekst/CSV); JSON stuurt een app en een server naar elkaar; XML staat in documenten en standaarden, bijvoorbeeld SVG-plaatjes en RSS-feeds. Dit is een vuistregel, geen wet: veel programma's lezen meerdere vormen. Bron: W3C, Scalable Vector Graphics (SVG) 2 (w3.org); RSS Advisory Board, RSS 2.0 Specification (rssboard.org).
Niet in deze les: databases tegenover bestanden vergelijken (de klas weet het uit C5.1: een database koppelt tabellen met sleutels); andere vormen zoals YAML.
-->

---
clicks: 1
---

# Je wilt de klaslijst in een spreadsheet openen

Welke vorm kies je?

<Keuze :opties="['CSV', 'JSON', 'XML', 'Geen van drie']" :goed="0" />

<!--
CONTROLE 4 (0:26 tot 0:27). Doel 3. Wisbordjes, dan klikken.
Goed: A (CSV). Een klaslijst is plat: één rij per leerling. Een spreadsheet leest CSV in rijen en kolommen (bij Nederlandse Excel-instellingen direct bij een puntkomma; een komma-CSV via Gegevens > Uit tekst/CSV).
Wie B of C kiest, kiest voor dingen in dingen, terwijl de klaslijst plat is. Vraag: "Staat er een lijst in een leerling?"
Wie D kiest, denkt dat een spreadsheet alleen eigen bestanden opent. Laat zien hoe een .csv in een spreadsheet opent (bij een puntkomma-CSV direct, bij een komma-CSV in Nederlandse Excel via Gegevens > Uit tekst/CSV).
Vervolgvraag, mondeling: "En als elke leerling een lijst cijfers had?" Dan past JSON beter (of CSV met Sam herhaald, zoals in C5.1 met aparte tabellen).
Minder dan 80% goed: slide 4, klik 3 nog eens, en de tabel van de vorige slide.
-->

---
clicks: 1
---

# Samen: wat print dit programma?

```python
import csv
totaal = 0
with open("cijfers.csv", encoding="utf-8") as bestand:
    for rij in csv.DictReader(bestand):
        if rij["vak"] == "Engels":
            totaal = totaal + float(rij["cijfer"])
print(totaal)
```

<Keuze :opties="['6', '7.0', '39.5', 'TypeError']" :goed="2" />

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:27 tot 0:33). Werkblad opdracht 2. Computers aan, map met de bestanden.
2a ik doe (2 minuten): leerlingen.csv lezen en alle voornamen printen. Ik schrijf het programma van slide 7 op, met print(rij["voornaam"]) in de lus. Uitvoer: acht namen, Sam tot Fenna.
2b wij doen (2 minuten): cijfers.json: alle cijfers van Noor printen. Help wie twijfelt met een vraag: "Wat weet je nu al?" De klas zegt de regels voor: leerlingen[1]["cijfers"], dan een lus. Uitvoer: 8.5, 9.0, 7.5, 8.5.
2c jij doet (2 minuten): dit programma op papier, 2 minuten. Dan op het wisbordje, dan klikken.
Goed: C (39.5). Zes cijfers voor Engels: 7.0 + 9.0 + 6.0 + 5.5 + 8.0 + 4.0. float() maakt van de tekst een getal; zonder float zou + een fout geven.
Wie 6 kiest, telt de cijfers voor Engels (6 stuks) in plaats van op te tellen. Wie 7.0 kiest, pakt alleen het eerste Engelse cijfer. Wie D kiest, denkt dat float niet mag: dat mag wel, en het is nodig.
Minder dan 80% goed: de stappen van de lus op het bord: wat is rij, wat doet if, wat doet float.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 3, 4a tot en met 4c
- Vwo: 3, 5a tot en met 5d
- Eerste twee minuten zonder hulp
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Alleen, op papier. Klaar? Opdracht 6. Thuis: 4d of 5e en 5f.

</div>

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Begin pas als controle 5 goed ging. Anders doe ik eerst 2c klassikaal op het bord en kort ik de tijd in.
Ik zeg de zes punten: wat (de route), hoe (alleen, op papier, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 4 of 5 onder de balk zat, werkt eerst met mij aan 4a (vwo: 3). Daarna vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Papier is de norm: opdracht 3, 4a tot en met 4c en 5a tot en met 5d zijn op papier. De computer is voor opdracht 6 en voor thuis.
Havo: opdracht 3 (4 minuten), 4a (3 minuten), 4b en 4c (3 minuten). Vwo: opdracht 3 (3 minuten), 5a en 5b (4 minuten), 5c en 5d (4 minuten).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
-->

---

# Laat zien wat je meeneemt

1. `<klas>4H</klas>`: welke vorm, en wat is de waarde?
2. Welk type is `rij["leerling_id"]` uit een CSV?
3. Leerling met lijst cijfers: CSV of JSON?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
1 is doel 1: XML; de waarde is 4H (de tekst tussen de tags). Een leerling die "HTML" zegt, ziet een verwant idee: vertel dat HTML ook tags heeft, maar andere (voor een webpagina).
2 is doel 2: tekst (str), ook al zijn het cijfers; int() maakt er een getal van.
Vraag 3 lees ik voor als: "Een app leest leerlingen, elk met een lijst cijfers: CSV of JSON?"
3 is doel 3: JSON, want de lijst zit in de leerling. CSV kan het met Sam herhaald, maar dan is het geen lijst meer. Ik zeg erbij dat ze moeten uitleggen waarom.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 3 goed, dan laat ik aan het begin van de volgende les de tabel van slide 13 nog eens zien.
-->

---
layout: end
---

# Nu naar de computer zelf

Volgende les: E1.1, een computer in lagen

<!--
AFSLUITING (0:49). Domein C is klaar. Je hebt gegevens bekeken, vertaald naar vragen en leren lezen uit bestanden. Het volgende domein gaat over wat eronder zit: hoe een computer in lagen is opgebouwd.
-->
