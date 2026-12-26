---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H2.1 Databases zonder tabellen: documenten en grafen"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H2 Databaseparadigma's.
layout: cover
---

# Databases zonder tabellen: documenten en grafen

Een boek heeft twee auteurs. Waar laat je die?

<!--
Les H2.1. Vorige les: H1.6 Regels bewaken (sleutels en beperkingen). Volgende les: H2.2 Welke soort database past bij welke toepassing?
Ik leg klaar: wisbordjes en stiften, kladpapier of kaartjes (drie per tweetal), werkblad H2.1 (één per leerling) en exit-tickets.
Voor opdracht 5 (huiswerk) staan boeken.json en leesclub.py in deze map. Ik zet ze klaar in de leeromgeving.
-->

---
clicks: 1
---

# Wat print dit?

```python
leerling = {"naam": "Daan", "cijfers": [
    {"vak": "Wiskunde", "cijfer": 7.0},
    {"vak": "Engels", "cijfer": 6.5}]}
print(leerling["cijfers"][1]["cijfer"])
```

<Keuze :opties="['7.0', 'Engels', '6.5', 'Wiskunde']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit C5.6 (JSON: dingen in dingen) en D1.17 (lijst van dictionaries).
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: index 1 is het tweede cijfer, en daarvan pak je de sleutel "cijfer". Wie D kiest, pakt de sleutel "vak" in plaats van "cijfer". Wie A kiest, telt vanaf 1 in plaats van vanaf 0.
Tweede vraag mondeling, uit B1.9: "Wat is in een graaf een knoop en wat is een kant?" Een knoop is een punt, een kant is een lijn tussen twee knopen. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Ik heb dit straks nodig bij de graaf.
Heeft minder dan 80% het goed, dan loop ik de uitdrukking op het bord in stukken na: eerst cijfers, dan [1], dan cijfer.
Ik zeg: "Dit soort gegevens, een ding met dingen erin, past niet netjes in een tabel. Daar gaan we mee spelen."
-->

---

# Na vier lessen kies je hoe je gegevens bewaart

- Vandaag: documenten en grafen leren kennen
- Dan: kiezen en afwegen
- Daarna: een database bouwen
- Tot slot: je eigen keuze uitleggen

<!--
OVERZICHT (0:02 tot 0:03). Ik laat zien wat de unit oplevert en hoe de lessen samenhangen. Ik klik niet, want dit duurt één minuut.
Ik zeg: "Aan het eind van deze unit kun je verantwoorden welke vorm van opslag bij een situatie past. Vandaag leren we twee nieuwe vormen kennen, naast de tabel."
Ik loop de vier punten langs: eerst de vormen leren (vandaag), dan kiezen en afwegen (H2.2), dan een database bouwen voor een echte situatie (H2.3) en tot slot een eigen model, database en verantwoording (H2.4).
-->

---

# Schrijf elk boek op een kaartje

Het stille meer: roman, Eva Lind, 312 pagina's, 2019.

Code en koffie: non-fictie, Tim Aarts en Lisa Mol, 240 pagina's, 2021.

Sterrenkijken: e-boek, Eva Lind, 4,2 MB, 2022.

Werk met je buur. Zet de boeken daarna in één tabel. Wat valt je op?

<!--
ONTDEKKEN (0:03 tot 0:08). De klas werkt in tweetallen, op kaartjes en kladpapier, vijf minuten. Ik zeg nog niets over documenten of lege vakjes.
Eerst: elk boek op een eigen kaartje, met alles wat je weet. Daarna: alle drie in één tabel met vaste kolommen. (Dit staat niet op het werkblad.)
Ik loop rond en kijk wat ze doen: vaak krijgt elk kaartje alleen de vakjes die het nodig heeft, en krijgt de tabel kolommen als "auteur 2" en "MB".
Vragen die helpen: "Waar zet je Lisa Mol?" "Wat zet je bij Sterrenkijken onder pagina's?" "Heeft je kaartje ook zo'n leeg vakje?"
Ik zeg niet welke tweetallen goed zitten en welke fout, want ze zien het straks zelf.
-->

---
clicks: 2
---

# Eén tabel of drie kaartjes?

<Boekenvormen />

<!--
ONTDEKKEN (0:08 tot 0:10). De klas voorspelt eerst: "Hoeveel vakjes in jullie tabel blijven leeg?" Een paar tweetallen noemen een getal.
Klik 1: de lege vakjes lichten op. Vijf: auteur 2 bij twee boeken, MB bij twee boeken, pagina's bij één.
Klik 2: dezelfde gegevens, nu als drie kaartjes. Geen leeg vakje. "Lijkt dit op wat jullie op papier hadden?"
Een tabel dwingt elk ding dezelfde vakjes op. Een kaartje bevat alleen wat dat ding heeft. Ik zeg het woord document nog niet, want dat komt op de volgende slide.
De klas let op welke vakjes oplichten en op het kaartje zonder leeg vakje. Een leerling legt uit waarom de tabel lege vakjes krijgt en het kaartje niet.
Zegt een leerling: "Dan maak je toch een aparte tabel voor auteurs", dan klopt dat: het is de oplossing uit H1.3 (een tabel per ding). Ik zeg: "Dat kan. Het kost een tabel erbij, en het kost een koppeling. Straks vergelijken we."
-->

---
layout: statement
build: words
---

# Een <Marker>document</Marker> brengt zijn eigen vakjes mee

<!--
ONTDEKKEN (0:10 tot 0:11). Dit is de ontdekking van de klas in één zin. Nu krijgt het een naam: document.
Een leerling zegt het in eigen woorden na. Ik zeg ook: een database die zo werkt, heet een documentdatabase. Het woord paradigma bewaar ik voor H2.2.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een document en een graaf opschrijven
- Voorspellen wat Python uit een document haalt
- De beste vorm kiezen en zeggen waarom

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na het kaartjesspel: de klas heeft het idee al zelf gevonden.
Waarom dit ertoe doet: bijna elke grote app gebruikt meer dan alleen tabellen. Wie meer dan één manier van bewaren kent, kan kiezen. Dat is de eindterm van dit deel: naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Een echte documentdatabase of graafdatabase installeren doen we vandaag niet. We laten alles in Python zien. Afwegen doen we volgende les.
-->

---

# Een document is een dictionary met dingen erin

```python {all|2-3|4|5|6-9}
boek = {
    "titel": "Code en koffie",
    "soort": "non-fictie",
    "auteurs": ["Tim Aarts", "Lisa Mol"],
    "paginas": 240,
    "reviews": [
        {"lezer": "Noor", "punten": 5},
        {"lezer": "Yara", "punten": 3},
    ],
}
```

<!--
UITLEG stap 1 en VOORDOEN (0:12 tot 0:16). Bij elke klik hoort één gedachte. Dit is de dictionary uit D1.16 en het JSON-ding uit C5.6.
Klik 1: "Elk vakje heeft een naam en een waarde. Titel en soort, tekst."
Klik 2: "Twee auteurs. Geen kolom auteur 2: de auteurs zijn zelf een lijst. De lijst is de waarde van één vakje."
Klik 3: "Pagina's, een getal. Een e-boek heeft dit vakje niet. Dat is goed: dit document heeft het wel."
Klik 4: "Reviews: een lijst met kleine dictionaries erin. Elke review is zelf een klein document. Alles over dit boek staat op één plek, ook wat bij een tabel in een tweede tabel zou staan."
Ik zeg erbij: dit is ook wat in boeken.json op de computer staat. Het woord JSON hebben ze in C5.6 gezien.
-->

---
clicks: 1
---

# Wat geeft `boek["auteurs"][1]`?

<Keuze :opties="['Lisa Mol', 'Tim Aarts', 'Noor', 'Een foutmelding']" :goed="0" />

<!--
CONTROLE 1 (0:16 tot 0:17). De klas heeft de dictionary nog in het hoofd; zo nodig zet ik hem terug op het bord.
Eerst schrijft iedereen op, dan gaan de bordjes omhoog en dan klik ik. Goed is A: index 1 is het tweede element van de lijst auteurs.
Wie B kiest, telt vanaf 1. Wie C kiest, pakt de reviews en weet dus niet welk vakje bij welke sleutel hoort. Wie D kiest, denkt dat index 1 niet bestaat. Dan ga ik terug naar de klik van de auteurs.
Heeft minder dan 80% het goed, dan stel ik nog één vraag op het bord: boek["reviews"][0]["lezer"] (Noor).
Controle 1b, mondeling: "Mag het ene boek een vakje hebben dat een ander boek niet heeft, ja of nee?" Goed: ja. Een document brengt zijn eigen vakjes mee. Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---

# Niet elk document heeft elk vakje

`boeken` is de lijst met de drie boeken als documenten.

```python {all|3|4}
totaal = 0
for boek in boeken:
    if "paginas" in boek:
        totaal = totaal + boek["paginas"]
print(totaal)
```

<!--
UITLEG stap 2 (0:17 tot 0:20). Eén idee: een vakje kan ontbreken, dus vraag je eerst of het er is.
"boeken is een lijst met de drie documenten: Het stille meer, Code en koffie, Sterrenkijken."
Klik 1: "Eerst vragen: heeft dit document het vakje paginas? Dat is de in uit D1.16."
Klik 2: "Alleen dan tel ik op. Sterrenkijken heeft geen paginas, dus dat boek wordt overgeslagen."
Ik loop de lus regel voor regel na en zeg de waarden hardop: "boek is nu Het stille meer, totaal wordt 0 plus 312."
Ik vraag de klas: "Wat komt er uit?" 312 plus 240 is 552. Dat is ook het antwoord bij controle 2.
.get() en try komen er niet bij, want die staan niet in het kernprogramma.
-->

---
clicks: 1
---

# Wat gebeurt er als je de `if` weglaat?

<Keuze :opties="['Het totaal is 552', 'Een KeyError bij Sterrenkijken', 'Sterrenkijken telt voor 0', 'Python slaat het boek over']" :goed="1" />

<!--
CONTROLE 2 (0:20 tot 0:21). Goed is B: zonder de if vraagt de lus naar boek["paginas"] bij Sterrenkijken, en dat vakje bestaat niet. Python meldt: KeyError: 'paginas'.
Wie A kiest, denkt dat de lus vanzelf weet welk vakje er is. Wie C kiest, denkt dat een ontbrekend vakje 0 is. Een leeg vakje in een tabel heet NULL (H1.6, bij NOT NULL) en is ook geen 0; in een document bestaat het vakje gewoon niet. Wie D kiest, denkt dat Python de fout zelf vermijdt.
De melding is in alle versies van Python 3 gelijk: KeyError: 'paginas'.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 10 en doen we de lus met de hand voor Sterrenkijken.
Controle 2b, mondeling: "Kan in een tabel één rij een kolom helemaal missen, zoals een document een vakje kan missen, ja of nee?" Goed: nee. Een vakje kan ontbreken, een kolom niet.
-->

---
clicks: 4
---

# Welke boeken moet Sam nog lezen?

<Vriendenpad />

<!--
UITLEG stap 3 (0:21 tot 0:26). De klas voorspelt eerst, vóór de eerste klik: "Welke boeken lazen de vrienden van Sam, die Sam zelf niet las? Hoeveel stappen langs lijnen heb je nodig?" Ze schrijven een getal op het wisbordje.
Dit is een graaf zoals in B1.9, met twee soorten knopen: lezers en boeken. Een lijn is hier ook een gegeven: "is bevriend met" en "las".
Klik 1: "Ik begin bij Sam."
Klik 2: "Eerste stap: langs de vriendenlijnen. Noor en Daan."
Klik 3: "Tweede stap: langs de leeslijnen. Wat lazen Noor en Daan? Code en koffie, Sterrenkijken, Het stille meer."
Klik 4: "Het stille meer las Sam al, dat valt af. Tips: Code en koffie en Sterrenkijken. Twee stappen."
Ik zeg: "Bij een graaf draait het om de verbindingen. De verbinding zelf is het gegeven."
De klas let op de volgorde van de stappen: eerst langs de vriendenlijnen, dan langs de leeslijnen. Een leerling legt uit waarom Het stille meer afvalt en geen tip is.
-->

---

# In Python: twee dictionaries van lijsten

```python {all|1-4|6|7|8-9}
vrienden = {"Sam": ["Noor", "Daan"], "Noor": ["Sam"]}  # en de rest
gelezen = {"Sam": ["Het stille meer"],
    "Noor": ["Code en koffie", "Sterrenkijken"],
    "Daan": ["Het stille meer", "Sterrenkijken"]}  # en de rest
tips = []
for vriend in vrienden["Sam"]:
    for boek in gelezen[vriend]:
        if boek not in gelezen["Sam"] and boek not in tips:
            tips.append(boek)
```

<!--
UITLEG stap 3, vervolg (0:26 tot 0:29). Een graaf als dictionary van lijsten is nieuw: bij elke knoop staat de lijst met zijn buren. Zo ziet Python de tekening. Hier zijn het er twee: één voor de vriendenlijnen, één voor de leeslijnen.
Klik 1: "Per persoon de lijst met buren. Voor boeken hebben we een tweede dictionary: per persoon de boeken die hij las."
Klik 2: "Eerste stap, langs de vriendenlijnen: een lus over de vrienden van Sam."
Klik 3: "Tweede stap, langs de leeslijnen: een lus over de boeken van die vriend."
Klik 4: "Alleen een boek dat Sam nog niet las en dat nog niet in tips staat. Dan erbij."
Uitkomst: ['Code en koffie', 'Sterrenkijken']. Twee lussen in elkaar: twee stappen in de tekening.
Verbinding: ik wijs bij elke regel de stap aan in de tekening van de vorige slide. Ik loop de code regel voor regel na en zeg de waarden hardop: "vriend is nu Noor, boek is nu Code en koffie".
-->

---
clicks: 1
---

# Wat geeft `gelezen[vrienden["Lotte"][0]]`?

```python
vrienden = {"Lotte": ["Milan"]}  # en de rest
gelezen = {"Lotte": [], "Milan": ["Sterrenkijken"]}  # en de rest
```

<Keuze :opties="['[\'Milan\']', '[]', '[\'Sterrenkijken\']', 'Een foutmelding']" :goed="2" />

<!--
CONTROLE 3 (0:29 tot 0:30). Van binnen naar buiten: vrienden["Lotte"] is ["Milan"], daarvan index 0 is "Milan", gelezen["Milan"] is ["Sterrenkijken"].
Wie A kiest, stopt na de eerste dictionary. Wie B kiest, leest gelezen["Lotte"] (Lotte las niets) en pakt dus de verkeerde persoon. Wie D kiest, denkt dat het niet past. Ik laat zien dat "Milan" de sleutel is in gelezen.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 12, klik 2 en 3, en schrijf ik de uitdrukking in twee stappen uit op het bord.
Controle 3b, mondeling: "Is 'is bevriend met' tussen Sam en Noor een lijn, ja of nee? En de tekening van de graaf?" Goed: ja, en nee. De lijn is zelf een gegeven.
-->

---
class: cols-2-slide
---

# Bij tabellen moet je de stappen vooraf weten

<div class="cols-2">
<div>

**Tabellen**

Vrienden van vrienden: de tabel `vriendschap` twee keer koppelen.

Bij drie stappen koppel je drie keer.

</div>
<div>

**Graaf**

Volg lijnen zo lang als nodig.

Zoek ronde voor ronde tot je er bent.

</div>
</div>

<!--
UITLEG stap 4 (0:30 tot 0:32). Eén idee: bij een graaf draait het om de verbindingen, en het aantal stappen hoeft niet vooraf vast te liggen.
In gewone SQL uit C5 schrijf je elke stap als een JOIN erbij. "Hoeveel stappen is Sam van Lotte?" kun je zo niet opschrijven, want je weet het aantal JOINs vooraf niet. Een graaf waarin je ronde voor ronde de buren bekijkt, loopt gewoon door tot hij er is.
SQL heeft ook een recursieve vorm (WITH RECURSIVE). Dat is hier te veel. Ik zeg alleen dat het kan, maar dat het veel omslachtiger is. Tabellen zijn niet slecht: ze zijn goed in andere dingen. Dat is H2.2.
Verbinding: ik zet de lijnen van de graaf tegenover de JOINs uit C5.4.
Alle leerlingen hebben nu drie vormen gezien. Ik zeg nog niet welke de beste is.
-->

---
clicks: 3
---

# Welke vorm past het best?

Schrijf bij elke vraag T (tabel), D (document) of G (graaf).

<div class="h21-vorm">

<Voorspel :breed="430" :rijen="[
  { code: 'Boeken boven 300 pagina\'s', uit: 'tabel', bij: 'veel gelijke rijen' },
  { code: 'Alles over één boek', uit: 'document', bij: 'alles bij elkaar' },
  { code: 'Wie kent wie via via?', uit: 'graaf', bij: 'lijnen volgen' },
]" />

</div>

<style>
.h21-vorm :deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 170px 1fr; }
.h21-vorm :deep(.vs-code) { font-size: 28px; }
.h21-vorm :deep(.vs-uit b) { font-size: 24px; }
.h21-vorm :deep(.vs-bij) { font-size: 22px; }
</style>

<!--
CONTROLE 4 (0:32 tot 0:34). Bij elke vraag schrijft iedereen T, D of G op het bordje en steekt dat omhoog. Daarna klik ik voor het antwoord.
Eerste vraag: tabel (T). Rijen filteren en sorteren is wat een tabel goed kan. Tweede: document (D): alles op één plek. Derde: graaf (G): de lijnen zijn het gegeven.
Ik zeg erbij dat het gaat om welke vorm het gemakkelijkst is, niet om welke vorm het enige is dat kan. Een documentdatabase kan ook filteren. Dat is H2.2.
Kiest iemand bij de eerste vraag D, omdat het ook kan, dan vraag ik: "Waar staan de gegevens naast elkaar? Waar vergelijk je ze?" Kiest iemand bij de derde vraag T, omdat je ook kunt koppelen, dan ga ik terug naar slide 15.
Heeft minder dan 80% het goed, dan laat ik slide 5 en 12 nog een keer zien.
-->

---

# Jij doet: schrijf dit boek als document

Tijd voor thee: roman van Mira Vos, 288 pagina's, 2020. Yara gaf het een 5.

Dit is opdracht 1 op je werkblad.

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:34 tot 0:38). Werkblad opdracht 1, alleen. Eerst doen we samen de eerste twee vakjes (titel en soort), en ik zeg hardop wat ik opschrijf. Daarna schrijft iedereen zelf de rest: auteurs als lijst, paginas, jaar, reviews als lijst met één dictionary.
Iedereen schrijft het document op papier en houdt het omhoog boven het bordje. Ik loop langs en kijk: staat auteurs tussen blokhaken? Is reviews een lijst, ook met één review? Zijn de aanhalingstekens goed?
Goed: {"titel": "Tijd voor thee", "soort": "roman", "auteurs": ["Mira Vos"], "paginas": 288, "jaar": 2020, "reviews": [{"lezer": "Yara", "punten": 5}]}
Zie ik veel fouten, zoals één auteur zonder blokhaken of reviews als losse dictionary, dan zeg ik op het bord: "Een boek kan meer dan één auteur en meer dan één review. Een lijst past bij allebei, ook als er nu maar één in zit."
Heeft minder dan 80% het goed, dan ga ik terug naar slide 8 en doen we opdracht 2 samen voordat het zelfstandig werken begint.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 2a tot en met 2g, 3a tot en met 3c
- Vwo: 3a tot en met 3c, 4a en 4b
- Eerste twee minuten zonder hulp
- Vast? Lees een hint, dan je buur

Klaar? Opdracht 6.

Thuis havo: 2h, 3d en 5a tot en met 5d. Thuis vwo: 3d, 4c, 4d en 5.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 3, 4 en 5 goed gingen.
Ik zeg wat op de slide staat: de route, de eerste twee minuten zonder hulp, de timer, hulp (een hint op het werkblad, dan de buur, dan ik) en klaar (opdracht 6).
Wie bij controle 3, 4 of 5 een fout antwoord had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Alles gaat op papier, dus een computer is niet nodig.
Huiswerk: havo opdracht 2h, 3d en 5a tot en met 5d; vwo opdracht 3d, 4c, 4d en 5. Opdracht 5 gaat op de computer, met leesclub.py en boeken.json.
-->

---

# Wat neem je mee uit deze les?

1. Schrijf Sterrenkijken op als document: e-boek van Eva Lind, 4,2 MB, 2022
2. Schrijf de vriendengraaf op als dictionary van lijsten
3. Welke vorm past bij "wie kent wie via via"? Waarom?
4. Wat snap je nog niet helemaal?

Bij vraag 2: Sam kent Noor en Daan. Noor kent ook Yara.

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Vraag 1 (doel 1): {"titel": "Sterrenkijken", "soort": "e-boek", "auteurs": ["Eva Lind"], "bestandsgrootte_mb": 4.2, "jaar": 2022}. Let op: geen vakje paginas.
Vraag 2 (doel 1): {"Sam": ["Noor", "Daan"], "Noor": ["Sam", "Yara"], "Daan": ["Sam"], "Yara": ["Noor"]}. Wie de lijnen maar één kant op schrijft, mist de lijn in de andere richting.
Vraag 3 (doel 3): de graaf, want de verbindingen zijn het gegeven en je volgt lijnen.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 3 goed, dan begin ik H2.2 met één extra voorbeeld van een lijnenvraag.
-->

---
layout: end
---

# Welke vorm past waarbij?

Volgende les: kiezen en afwegen

<!--
AFSLUITING (0:49). Vooruitblik op H2.2: we kijken niet alleen welke vorm gemakkelijk is, maar ook wat het kost.
Eén voorbeeld om mee te geven: "Eva Lind verandert haar naam. In de tabel pas je één rij aan. En in de documenten?" Dat is de opening van volgende les.
-->
