---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H2.1 Niet alles is een tabel"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H2 Databaseparadigma's.
layout: cover
transition: slide-left
---

# Niet alles is een tabel

Documenten en grafen

<!--
Les H2.1. Vorige les: H1.6 Regels bewaken (sleutels en beperkingen). Volgende les: H2.2 Welk paradigma past bij welke toepassing?
Klaarleggen: wisbordjes en stiften, kladpapier of kaartjes (drie per tweetal), werkblad H2.1 (één per leerling), exit-tickets.
Voor opdracht 5 (huiswerk) staan boeken.json en leesclub.py in deze map; zet ze klaar in de leeromgeving.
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
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is C: index 1 is het tweede cijfer-ding, daarvan de sleutel "cijfer". Wie D kiest, pakt de sleutel "vak" in plaats van "cijfer". Wie A kiest, telt vanaf 1 in plaats van vanaf 0.
Tweede vraag mondeling, uit B2.4: "Hoe schrijf je een graaf op als dictionary van lijsten? Wat staat er achter de sleutel van een knoop?" De buren van die knoop. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Ik heb dit straks nodig bij de graaf.
Heeft minder dan 80% het goed, dan loop ik de uitdrukking op het bord in stukken na: eerst cijfers, dan [1], dan cijfer.
Brug: "Dit soort gegevens, een ding met dingen erin, past niet netjes in een tabel. Daar gaan we mee spelen."
-->

---

# Na deze unit kies en verantwoord je een vorm

- H2.1: documenten en grafen leren kennen
- H2.2: kiezen en afwegen
- H2.3: een database bouwen
- H2.4: je eigen model en verantwoording

<!--
OVERZICHT (0:02 tot 0:03). De voorstructurering van de unit: wat levert hij op en hoe hangen de lessen samen. Ik klik niet; dit duurt één minuut.
Zeg: "Aan het eind van deze unit kun je verantwoorden welke vorm van opslag bij een situatie past. Vandaag leren we twee nieuwe vormen kennen, naast de tabel."
Loop de vier punten langs: eerst de vormen leren (vandaag), dan kiezen en afwegen (H2.2), dan een database bouwen voor een echte situatie (H2.3) en tot slot een eigen model, database en verantwoording (H2.4).
-->

---

# Schrijf elk boek op een kaartje

Het stille meer: roman, Eva Lind, 312 pagina's, 2019.

Code en koffie: non-fictie, Tim Aarts en Lisa Mol, 240 pagina's, 2021.

Sterrenkijken: e-boek, Eva Lind, 4,2 MB, 2022.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 26px">

Zet ze daarna alle drie in één tabel. Wat valt je op?

</div>

<!--
ONTDEKKEN (0:03 tot 0:08). In tweetallen, op papier, vijf minuten. Nog niets zeggen over documenten of lege vakjes.
Opdracht 1: elk boek op een eigen kaartje, met alles wat je weet. Dan alle drie in één tabel met vaste kolommen.
Loop rond en kijk wat ze doen: vaak krijgt elk kaartje alleen de vakjes die het nodig heeft, en krijgt de tabel kolommen als "auteur 2" en "MB".
Vragen die helpen: "Waar zet je Lisa Mol?" "Wat zet je bij Sterrenkijken onder pagina's?" "Heeft je kaartje ook zo'n leeg vakje?"
Verdeel de tweetallen niet in goed en fout: ze zien het straks zelf.
-->

---
clicks: 2
---

# Eén tabel of drie kaartjes?

<Boekenvormen />

<!--
ONTDEKKEN (0:08 tot 0:10). Voorspel eerst: "Hoeveel vakjes in jullie tabel blijven leeg?" Laat een paar tweetallen een getal zeggen.
Klik 1: de lege vakjes lichten op. Vijf: auteur 2 bij twee boeken, MB bij twee boeken, pagina's bij één.
Klik 2: dezelfde gegevens, nu als drie kaartjes. Geen leeg vakje. "Lijkt dit op wat jullie op papier hadden?"
Een tabel dwingt elk ding dezelfde vakjes op. Een kaartje houdt alleen over wat dat ding heeft. Zeg het woord document nog niet; dat is de volgende slide.
De klas let op welke vakjes oplichten en op het kaartje zonder leeg vakje. Een leerling verklaart waarom de tabel lege vakjes krijgt en het kaartje niet.
Als een leerling zegt: "Dan maak je toch een aparte tabel voor auteurs": klopt, dat is de oplossing uit H1.3 (een tabel per ding). Zeg: "Dat kan. Het kost een tabel erbij, en het kost een koppeling. Straks vergelijken we."
-->

---
layout: statement
build: words
---

# Een <Marker>document</Marker> brengt zijn eigen vakjes mee

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin, net door de klas gedaan. Nu krijgt het een naam: document.
Een leerling zegt het in eigen woorden na. Ik noem ook: een database die zo werkt, heet een documentdatabase. Het woord paradigma bewaar ik voor H2.2.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Opschrijven: boek als document, vrienden als graaf
- Voorspellen: de uitkomst, ook bij ontbrekend vakje
- Kiezen: de vorm, met een reden

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Doelen komen bewust na het kaartjesspel: de klas heeft het idee al zelf gevonden.
Waarom dit ertoe doet: bijna elke grote app gebruikt niet alleen tabellen. Wie meer dan één manier van bewaren kent, kan kiezen. Dat is de eindterm van dit deel: naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Wat er vandaag niet bij komt: een echte documentdatabase of graafdatabase installeren. We laten alles in Python zien. Afwegen doen we volgende les.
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
UITLEG stap 1 en VOORDOEN (0:12 tot 0:16). Eén klik per gedachte. Dit is de dictionary uit D1.16 en het JSON-ding uit C5.6.
Klik 1: "Elk vakje heeft een naam en een waarde. Titel en soort, tekst."
Klik 2: "Twee auteurs. Geen kolom auteur 2: de auteurs zijn zelf een lijst. De lijst is de waarde van één vakje."
Klik 3: "Pagina's, een getal. Een e-boek zou dit vakje niet hebben. Dat is goed: dit document heeft het wel."
Klik 4: "Reviews: een lijst met kleine dictionaries erin. Elke review is zelf een klein document. Alles over dit boek staat op één plek, ook wat in een tabel in een tweede tabel zou staan."
Zeg erbij: dit is ook wat in boeken.json op de computer staat. Het woord JSON hebben ze in C5.6 gezien.
-->

---
clicks: 1
---

# Wat geeft `boek["auteurs"][1]`?

<Keuze :opties="['Lisa Mol', 'Tim Aarts', 'Noor', 'Een foutmelding']" :goed="0" />

<!--
CONTROLE 1 (0:16 tot 0:17). De dictionary staat nog in het hoofd van de klas; zet hem zo nodig terug op het bord.
Eerst schrijven, dan omhoog, dan klikken. Goed is A: index 1 is het tweede element van de lijst auteurs.
Wie B kiest, telt vanaf 1. Wie C kiest, pakt de reviews: weet niet welk vakje bij welke sleutel hoort. Wie D kiest, denkt dat index 1 niet bestaat: terug naar de klik van de auteurs.
Minder dan 80% goed: nog één vraag op het bord: boek["reviews"][0]["lezer"] (Noor).
-->

---

# Niet elk document heeft elk vakje

```python {all|3|4}
totaal = 0
for boek in boeken:
    if "paginas" in boek:
        totaal = totaal + boek["paginas"]
print(totaal)
```

<!--
UITLEG stap 2 (0:17 tot 0:20). Eén idee: een vakje kan ontbreken, dus vraag eerst of het er is.
"boeken is een lijst met de drie documenten: Het stille meer, Code en koffie, Sterrenkijken."
Klik 1: "Eerst vragen: heeft dit document het vakje paginas? Dat is de in uit D1.16."
Klik 2: "Alleen dan tel ik op. Sterrenkijken heeft geen paginas, dus dat boek wordt overgeslagen."
Ik loop de lus regel voor regel na en zeg de waarden hardop: "boek is nu Het stille meer, totaal wordt 0 plus 312."
Vraag de klas: "Wat komt er uit?" 312 plus 240 is 552. Dat is de vraag bij controle 2 ook.
Niet erbij: .get() en try, die staan niet in het kernprogramma.
-->

---
clicks: 1
---

# Wat gebeurt er als je de `if` weglaat?

<Keuze :opties="['Het totaal is 552', 'Een KeyError bij Sterrenkijken', 'Sterrenkijken telt voor 0', 'Python slaat het boek over']" :goed="1" />

<!--
CONTROLE 2 (0:20 tot 0:21). Goed is B: zonder de if vraagt de lus naar boek["paginas"] bij Sterrenkijken, en dat vakje bestaat niet. Python meldt: KeyError: 'paginas'.
Wie A kiest, denkt dat de lus vanzelf weet welk vakje er is. Wie C kiest, denkt dat een ontbrekend vakje 0 is. Een leeg vakje in een tabel heet NULL (H1.6, bij NOT NULL) en is ook geen 0; in een document bestaat het vakje gewoon niet. Wie D kiest, denkt dat Python zelf de fout vermijdt.
De melding is in alle versies van Python 3 gelijk: KeyError: 'paginas'.
Minder dan 80% goed: slide 10 terug en de lus met de hand doen voor Sterrenkijken.
-->

---
clicks: 4
---

# Welke boeken moet Sam nog lezen?

<Vriendenpad />

<!--
UITLEG stap 3 (0:21 tot 0:26). Voorspel eerst, voor de eerste klik: "Welke boeken lazen de vrienden van Sam, die Sam zelf niet las? Hoeveel stappen langs lijnen heb je nodig?" Wisbordje: een getal.
Dit is de graaf uit B1.9 en B2.4, met twee soorten knopen: lezers en boeken. Een lijn is hier ook een gegeven: "is bevriend met" en "las".
Klik 1: "Ik begin bij Sam."
Klik 2: "Eerste stap: langs de vriendenlijnen. Noor en Daan."
Klik 3: "Tweede stap: langs de leeslijnen. Wat lazen Noor en Daan? Code en koffie, Sterrenkijken, Het stille meer."
Klik 4: "Het stille meer las Sam al, dat valt af. Tips: Code en koffie en Sterrenkijken. Twee stappen."
Zeg: "Een graaf zet de nadruk op de verbindingen. De verbinding zelf is het gegeven."
De klas let op de volgorde van de stappen: eerst langs de vriendenlijnen, dan langs de leeslijnen. Een leerling verklaart waarom Het stille meer afvalt en geen tip is.
-->

---

# In Python: twee dictionaries van lijsten

```python {all|1-2|4|5|6-7}
vrienden = {"Sam": ["Noor", "Daan"], "Noor": ["Sam"]}  # en de rest
gelezen = {"Sam": ["Het stille meer"], "Noor": ["Code en koffie"]}
tips = []
for vriend in vrienden["Sam"]:
    for boek in gelezen[vriend]:
        if boek not in gelezen["Sam"] and boek not in tips:
            tips.append(boek)
```

<!--
UITLEG stap 3, vervolg (0:26 tot 0:29). Een graaf als dictionary van lijsten: dat is B2.4. Nu twee stuks: één voor de vriendenlijnen, één voor de leeslijnen.
Klik 1: "Per persoon de lijst met buren. Voor boeken hebben we een tweede dictionary: per persoon de boeken die hij las."
Klik 2: "Eerste stap, langs de vriendenlijnen: een lus over de vrienden van Sam."
Klik 3: "Tweede stap, langs de leeslijnen: een lus over de boeken van die vriend."
Klik 4: "Alleen een boek dat Sam nog niet las en dat nog niet in tips staat. Dan erbij."
Uitkomst: ['Code en koffie', 'Sterrenkijken']. Twee lussen in elkaar: twee stappen in de tekening.
Verbinding: ik wijs bij elke regel de stap aan in de tekening van de vorige slide (van weergave naar weergave). Ik loop de code regel voor regel na en zeg de waarden hardop: "vriend is nu Noor, boek is nu Code en koffie".
-->

---
clicks: 1
---

# Wat geeft `gelezen[vrienden["Lotte"][0]]`?

<Keuze :opties="['[\'Milan\']', '[]', '[\'Sterrenkijken\']', 'Een foutmelding']" :goed="2" />

<!--
CONTROLE 3 (0:29 tot 0:30). Van binnen naar buiten: vrienden["Lotte"] is ["Milan"], daarvan index 0 is "Milan", gelezen["Milan"] is ["Sterrenkijken"].
Wie A kiest, stopt na de eerste dictionary. Wie B kiest, leest gelezen["Lotte"] (Lotte las niets): pakt de verkeerde persoon. Wie D kiest, ziet dat het niet past: laat zien dat "Milan" de sleutel is in gelezen.
Minder dan 80% goed: bij slide 12 klik 2 en 3 terug en de uitdrukking in twee stappen uitschrijven op het bord.
-->

---
class: cols-2-slide
---

# Een zoekopdracht moet de stappen vooraf kennen

<div class="cols-2">
<div>

**Tabellen (C5)**

Vrienden van vrienden: de tabel `vriendschap` twee keer koppelen.

Drie stappen: drie keer koppelen.

</div>
<div>

**Graaf**

Volg lijnen zo lang als nodig.

Zoek tot je er bent, zoals breedte eerst in B2.4.

</div>
</div>

<!--
UITLEG stap 4 (0:30 tot 0:32). Eén idee: bij een graaf zijn de verbindingen het hoofdonderwerp, en het aantal stappen hoeft niet vooraf vast te liggen.
In gewone SQL uit C5 schrijf je elke stap als een JOIN erbij. "Hoeveel stappen is Sam van Lotte?" kun je zo niet opschrijven, want je weet het aantal JOINs vooraf niet. Een graaf met een wachtrij (breedte eerst, B2.4) loopt gewoon door tot hij er is.
Voor wie het weet: SQL heeft ook een recursieve vorm (WITH RECURSIVE). Dat is hier te veel; zeg dat het kan, maar dat het veel omslachtiger is. Tabellen zijn niet slecht: ze zijn goed in andere dingen. Dat is H2.2.
Verbinding: ik zet de lijnen van de graaf tegenover de JOINs uit C5.4.
Alle leerlingen hebben nu drie vormen gezien. Niet zeggen welke de beste is.
-->

---
clicks: 3
---

# Welke vorm past het eerst?

<Voorspel :breed="480" :rijen="[
  { code: 'Boeken boven 300 pagina\'s', uit: 'tabel', bij: 'veel gelijke rijen' },
  { code: 'Alles over één boek', uit: 'document', bij: 'alles bij elkaar' },
  { code: 'Wie kent wie via via?', uit: 'graaf', bij: 'lijnen volgen' },
]" />

<!--
CONTROLE 4 (0:32 tot 0:34). Schrijf-en-toon: bij elke vraag schrijft iedereen T, D of G op het bordje en steekt op. Dan klik: het antwoord.
Eerste vraag: tabel (T). Rijen filteren en sorteren is wat een tabel goed kan. Tweede: document (D): alles op één plek. Derde: graaf (G): de lijnen zijn het gegeven.
Zeg erbij: het gaat om welke vorm het gemakkelijkst is, niet om welke het enige is dat kan. Een documentdatabase kan ook filteren. Dat is H2.2.
Fout: bij de eerste D kiezen, omdat het ook kan. Vraag: "Waar staan de gegevens naast elkaar? Waar vergelijk je ze?" Fout: bij de derde T kiezen, omdat je ook kunt koppelen: terug naar slide 15.
Minder dan 80% goed: slide 5 en 12 nog een keer.
-->

---

# Jij doet: schrijf dit boek als document

Tijd voor thee: roman van Mira Vos, 288 pagina's, 2020. Yara gaf het een 5.

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:34 tot 0:38). Werkblad opdracht 1, alleen. Eerst wij doen: schrijf samen met mij de eerste twee vakjes (titel en soort); ik zeg hardop wat ik opschrijf. Daarna schrijft iedereen zelf de rest: auteurs als lijst, paginas, jaar, reviews als lijst met één dictionary.
Schrijf-en-toon: het document op papier, boven het bordje omhoog. Ik loop langs en kijk: staat auteurs tussen blokhaken? Is reviews een lijst, ook met één review? Zijn de aanhalingstekens goed?
Goed: {"titel": "Tijd voor thee", "soort": "roman", "auteurs": ["Mira Vos"], "paginas": 288, "jaar": 2020, "reviews": [{"lezer": "Yara", "punten": 5}]}
Veel fouten: één auteur zonder blokhaken, of reviews als losse dictionary. Dan op het bord: "Een boek kan meer dan één auteur en meer dan één review. Een lijst past bij allebei, ook als er nu maar één in zit."
Minder dan 80% goed: slide 8 terug en opdracht 2 samen doen voor het zelfstandig werken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 2a tot g, 3a tot c
- Vwo: 3a tot c, 4a, 4b
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 6. Ik kijk mee.

</div>

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 3, 4 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 3, 4 of 5 fout had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Alles op papier, geen computer nodig.
Opdracht 5 (computer, leesclub.py en boeken.json) is huiswerk, ongeveer 15 minuten.
Het lesplan zegt per opdracht hoeveel minuten ik reken.
-->

---

# Laat zien wat je meeneemt

1. Schrijf Sterrenkijken op als document
2. Schrijf de vriendengraaf op
3. Welke vorm past bij "via via"? Waarom?
4. Wat snap je nog niet helemaal?

Bij vraag 2: Sam kent Noor en Daan. Noor kent ook Yara.

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1 (doel 1): {"titel": "Sterrenkijken", "soort": "e-boek", "auteurs": ["Eva Lind"], "bestandsgrootte_mb": 4.2, "jaar": 2022}. Let op: geen vakje paginas.
Vraag 2 (doel 1): {"Sam": ["Noor", "Daan"], "Noor": ["Sam", "Yara"], "Daan": ["Sam"], "Yara": ["Noor"]}. Wie de lijnen maar één kant op schrijft, ziet de lijn in de andere kant niet.
Vraag 3 (doel 3): de graaf, want de verbindingen zijn het gegeven en je volgt lijnen.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 3 goed, dan begin ik H2.2 met één extra voorbeeld van een lijnenvraag.
-->

---
layout: end
---

# Welke vorm past waarbij?

Volgende les: kiezen en afwegen

<!--
AFSLUITING (0:49). Vooruitblik op H2.2: niet alleen kijken welke vorm gemakkelijk is, maar ook wat het kost.
Eén voorbeeld om mee te geven: "Eva Lind verandert haar naam. In de tabel pas je één rij aan. En in de documenten?" Dat is de opening van volgende les.
-->
