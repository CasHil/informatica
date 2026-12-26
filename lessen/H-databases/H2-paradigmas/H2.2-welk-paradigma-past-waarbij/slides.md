---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H2.2 Welke soort database past bij welke toepassing?"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H2 Databaseparadigma's.
layout: cover
---

# Welke vorm past waarbij?

Tabel, document of graaf

<!--
Les H2.2. Vorige les: H2.1 Niet alles is een tabel (documenten en grafen). Volgende les: H2.3 Practicum: een database voor een echte situatie.
Ik leg klaar: wisbordjes en stiften, kladpapier, werkblad H2.2 (één per leerling) en exit-tickets.
Voor opdracht 6 (huiswerk) staat afweging.py in deze map. Ik zet het klaar in de leeromgeving.
Ik kijk eerst de briefjes van het exit-ticket van H2.1 door. Heeft minder dan 80% vraag 3 goed (welke vorm bij via via), dan doe ik na slide 2 nog één voorbeeld van een lijnenvraag.
-->

---
clicks: 1
---

# Welke vorm past bij "wie kent wie via via"?

<Keuze :opties="['Alle drie even goed', 'Graaf', 'Tabel', 'Document']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit H2.1, vraag 3 van het exit-ticket. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: bij de graaf zijn de verbindingen het gegeven en volg je lijnen.
Wie A kiest, denkt dat het niet uitmaakt welke vorm je kiest: dat is precies wat we vandaag onderzoeken. Wie C kiest, redeneert "je kunt ook koppelen met JOIN". Dat klopt, maar het kost per stap een koppeling. Wie D kiest, ziet de lijnen niet.
Tweede vraag mondeling, uit H1.4: "Wat is redundantie, en welk probleem geeft het?" (hetzelfde feit op meer dan één plek; tegenspraak als je een plek vergeet). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Ik heb dit straks nodig bij de kopie.
Ik zeg: "Vorige les leerden jullie twee nieuwe vormen. Vandaag: wanneer kies je welke? Eerst een verhaal over Eva Lind."
-->

---

# Eva Lind trouwt en heet voortaan Eva Dekker

```python
{"titel": "Het stille meer", "auteurs": ["Eva Lind"]}
{"titel": "Code en koffie", "auteurs": ["Tim Aarts", "Lisa Mol"]}
{"titel": "Sterrenkijken", "auteurs": ["Eva Lind"]}
```

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 26px">

Op hoeveel plekken pas je de naam aan?

</div>

<!--
ONTDEKKEN (0:03 tot 0:06). Dit is de vraag die ik in H2.1 meegaf. De drie boeken van vorige les staan nu als documenten.
De klas werkt in tweetallen, op papier: zoek alle plekken en zet er een streepje onder. Eén minuut denken, dan een getal op het wisbordje. Goed: 2 (Het stille meer en Sterrenkijken).
Ik loop rond: sommigen noemen drie (ze tellen het boek van Tim en Lisa ook, of de reviews). Ik vraag: "Waar staat de naam Eva Lind precies?"
Dan de tweede vraag, nog zonder uitleg: "Stel dat dit 40 boeken zijn, en Eva schreef er 12. Hoeveel plekken?" 12. "En als je er één vergeet?" Een paar leerlingen zeggen wat er dan gebeurt. Ik leg het nog niet uit.
-->

---
clicks: 2
---

# En als de auteurs een eigen tabel hebben?

<Afwegen scenario="wijzig" />

<!--
ONTDEKKEN (0:06 tot 0:08). De klas voorspelt eerst: "Op hoeveel plekken pas je de naam aan als Eva Lind in een eigen tabel staat?" Ze schrijven een getal op het wisbordje. Goed: 1.
Klik 1: de plekken lichten op. Links één cel in de tabel auteurs. Rechts twee regels, in twee documenten.
Klik 2: de aantallen. 1 plek tegen 2 plekken. Bij 12 boeken: 1 tegen 12.
Een leerling zegt waarom: in de tabel staat Eva één keer en de boeken verwijzen naar haar nummer (H1.3). In de documenten staat haar naam in elk boek, een kopie.
De klas let op welke plekken oplichten en hoeveel het er zijn. Een leerling legt uit waarom de tabel hier één plek nodig heeft en de documenten twee.
Verbinding: de tabel naast de documenten van H2.1 (vorige les en deze).
Ik zeg nog niet dat de tabel dus beter is. Ik zeg: "Wacht. We doen nu de andere kant op."
-->

---
clicks: 2
---

# Nu andersom: de pagina van één boek

<Afwegen scenario="lees" />

<!--
ONTDEKKEN (0:08 tot 0:11). Ik vraag de klas, eerst alleen: "Je wilt de pagina van Code en koffie tonen: titel, auteurs, reviews. Hoeveel losse stukjes moet je bij elkaar zoeken, in tabellen en in documenten?" Ze schrijven twee getallen op het wisbordje: links en rechts.
Klik 1: wat je nodig hebt licht op. Links: een rij in boeken, twee in boek_auteur, twee in auteurs, twee in reviews. Rechts: één document.
Klik 2: vier tabellen tegen één document. In SQL: drie keer JOIN (C5.4). In het document: één opzoeking, alles ligt bij elkaar.
De klas let op hoeveel stukjes oplichten links en rechts. Een leerling legt uit waarom de pagina in het document één opzoeking is.
Ik vraag: "Wat viel je op?" Ik verwacht: "De ene is makkelijk om te wijzigen, de andere om te lezen." Een leerling zegt het. Komt het niet, dan vraag ik: "Wie won bij wijzigen? Wie won bij lezen?"
-->

---
layout: statement
build: words
---

# Elk <Marker>paradigma</Marker> is goed in iets anders

<!--
ONTDEKKEN, de naam (0:11 tot 0:12). Dit is de ontdekking van de klas in één zin.
Nu krijgt de manier van gegevens ordenen een naam: een paradigma. Tabellen met sleutels en koppelingen: het relationele paradigma, dat kennen jullie uit C5 en H1. Documenten: het documentparadigma. Een graaf: het graafparadigma. Elk heeft sterke en zwakke punten.
Een leerling zegt de zin in eigen woorden na. Ik schrijf het woord paradigma op het bord met de drie namen eronder.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Noemen: sterk en zwak punt per paradigma
- Tellen: plekken bij een wijziging
- Kiezen: een vorm met twee redenen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het Eva-Lind-spel: de klas heeft het idee al zelf gevonden.
Waarom dit ertoe doet: wie een database kiest, kiest ook wat makkelijk wordt en wat moeilijk. Wie de afweging kan maken, kiest niet uit gewoonte, maar op wat de toepassing het vaakst doet. Dat is de eindterm: naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Kosten, snelheid in milliseconden en namen van echte producten komen vandaag niet aan bod. We blijven bij de vraag "wat gebeurt het vaakst en wat gaat er mis?"
-->

---

# Een kopie moet je overal bijhouden

```python
for boek in boeken:
    for i in range(len(boek["auteurs"])):
        if boek["auteurs"][i] == "Eva Lind":
            boek["auteurs"][i] = "Eva Dekker"
```

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 22px">

Een lus langs alle documenten. Mis je er één, dan heeft één persoon twee namen: een tegenspraak.

</div>

<!--
UITLEG stap 2 (0:13 tot 0:15). Eén idee: een kopie in een document kost bij elke wijziging een lus langs alle documenten, en een vergeten kopie geeft een tegenspraak.
Ik loop de code regel voor regel na en zeg de waarden hardop: "boek is nu Het stille meer, i is 0, daar staat Eva Lind." Haakt een leerling af, dan schrijf ik de drie documenten op het bord en loop ik met mijn vinger langs de lus.
Hardop: "Ik loop langs alle documenten. In elk document loop ik langs de auteurs. Staat daar Eva Lind? Dan vervang ik die. Vergeet ik een document, dan staat er in de ene Eva Lind en in de andere Eva Dekker. Is dat dezelfde persoon? De database weet het niet."
Dit is de redundantie uit H1.4: hetzelfde feit op meer dan één plek. In de tabel staat het feit één keer: één cel, geen tegenspraak. Ik zeg het woord redundantie hardop, want de klas kent het.
Ik zeg er eerlijk bij dat je in een document ook een verwijzing naar de auteur kunt zetten (een nummer). Dan heb je geen kopie meer, maar wel weer een koppeling, en lezen gaat langzamer. Dat is een afweging, geen fout. Vwo bekijkt dit in opdracht 3d en 3e.
UPDATE komt er niet bij. In de tabel is het één cel. Hoe je dat in SQL schrijft, hoort niet bij dit thema. In `afweging.py` staat het al en de leerlingen voeren het alleen uit.
-->

---
clicks: 1
---

# In 40 documenten staat Eva Lind. Je past er 39 aan.

<Keuze :opties="['Python geeft een foutmelding', 'De database herstelt het zelf', 'Eén persoon heeft twee namen', 'Alle 40 documenten zijn fout']" :goed="2" />

<!--
CONTROLE 1 (0:15 tot 0:16). Iedereen schrijft een letter op, dan gaan de bordjes omhoog en dan klik ik.
Goed is C: 39 documenten zeggen Eva Dekker, één zegt nog Eva Lind. Niemand ziet dat het fout is, ook de database niet.
Wie A kiest, denkt dat de computer de tegenspraak ziet. Een document is gewoon tekst, dus Python ziet geen fout. Wie B kiest, denkt dat de database zelf weet dat het dezelfde persoon is. Wie D kiest, ziet niet dat 39 wel goed zijn.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4 en vraag ik: "Op hoeveel plekken staat Eva in de tabel?" Daarna vraag ik opnieuw wat er gebeurt als je in 40 documenten er één mist.
Doel 2 (tellen) en doel 1 (zwak punt van het document, sterk punt van de tabel) zijn hiermee gecontroleerd.
Controle 1b, mondeling: "Eva Lind staat één keer in de tabel auteurs. Is dat een kopie, ja of nee?" Goed: nee. Controle 1c: "Twee personen heten allebei Eva Lind. Is dat een tegenspraak, ja of nee?" Goed: nee, want een tegenspraak is hetzelfde gegeven dat op twee plekken iets anders zegt. Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---

# Eén ding lezen of veel dingen tellen?

| | Eén ding helemaal lezen | Veel dingen tellen |
| --- | --- | --- |
| **Document** | 1 opzoeking | een lus langs alle documenten |
| **Tabel** | 4 tabellen koppelen | 1 zoekopdracht |

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 22px">

Beide kunnen alles. De vraag is welke vorm het best past.

</div>

<!--
UITLEG stap 3 (0:16 tot 0:18). Eén idee: wat vaak gebeurt, bepaalt wat past. Bij elke vorm is het ene makkelijk te lezen en het andere moeilijk.
Ik wijs de tabel aan, rij voor rij. "Document, één ding lezen: één opzoeking, alles ligt bij elkaar. Tabel, hetzelfde: vier tabellen koppelen, dat is slide 5."
"Tabel, veel dingen tellen: hoeveel boeken na 2020? Eén zoekopdracht met COUNT, dat kennen jullie uit C5.3. Document: ik loop met een lus langs alle documenten en tel zelf."
Ik zeg eerlijk dat echte databases hierbij helpen. Een documentdatabase kan ook tellen over alle documenten en een tabel kan ook JSON bewaren. Het gaat erom welk werk de vorm je uit handen neemt en welk werk je zelf moet doen.
Indexen en snelheid komen er niet bij. Het gaat om de vorm, niet om de milliseconden.
-->

---
clicks: 1
---

# Hoeveel van elk product per maand?

<Keuze :opties="['Tabel', 'Document', 'Graaf', 'Maakt niet uit']" :goed="0" />

<!--
CONTROLE 2 (0:18 tot 0:19). De vraag erbij: welke vorm past het best? Iedereen schrijft een letter op. Goed is A: tellen over veel gelijke rijen is wat een tabel goed doet: een zoekopdracht met COUNT of SUM.
Wie B kiest, redeneert "een document heeft alles bij elkaar" en kijkt naar één product in plaats van naar alle producten. Vraag: "Hoeveel documenten moet je dan allemaal langs?" Wie C kiest, ziet geen lijnen tussen producten. Wie D kiest, haalt "beide kunnen alles" uit de vorige slide erbij. Dan ga ik terug naar de laatste zin.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 10 en lees ik de tabel nog een keer voor, met de vraag erbij.
-->

---
clicks: 3
---

# Een route van 1, 2, 3 of 4 stappen

<Stappen />

<!--
UITLEG stap 4 (0:19 tot 0:22). De klas voorspelt eerst, vóór de eerste klik: "Je wilt weten wie je bereikt in 1, 2, 3, 4 stappen via vrienden. Wat verandert er in de tabelvorm als het aantal stappen groeit?" Ze schrijven één woord op het wisbordje.
Klik 0: één stap. Links een korte zoekopdracht (vriendschap is de tabel met paren die elkaar kennen, in beide richtingen). Rechts de lus op de graaf, in rondes, plus één aanroep.
Klik 1, 2, 3: bij elke extra stap komt er links een regel JOIN bij: je koppelt dezelfde tabel opnieuw. Je moet het aantal stappen vooraf weten. Rechts verandert alleen het getal in de aanroep.
Ik zeg: "In de tabel is elke stap een extra koppeling in de tekst van de zoekopdracht. In de graaf is een stap gewoon een ronde van dezelfde lus."
Ik zeg er eerlijk bij dat SQL het ook kan met een recursieve zoekopdracht (WITH RECURSIVE). Dat is veel ingewikkelder om te schrijven en hoort niet bij de kern.
De klas let op wat er links verandert bij elke stap erbij (een JOIN meer) en wat er rechts verandert (alleen het getal). Een leerling legt het verschil uit. Verbinding: de zoekopdracht links naast de lus rechts.
Een nuance voor wie het nakijkt: de zoekopdracht links telt wandelingen van precies dat aantal stappen, en de functie rechts geeft iedereen binnen dat aantal stappen, zonder dubbelen. Het gaat hier om de vorm van het werk, niet om hetzelfde antwoord.
-->

---
clicks: 1
---

# Waarom is "via via via" lastig in een tabel?

<Keuze :opties="['Een tabel kan geen namen bewaren', 'Een tabel mag maar één kolom hebben', 'SQL kan niet koppelen', 'Elke stap is een extra koppeling']" :goed="3" />

<!--
CONTROLE 3 (0:22 tot 0:23). Goed is D: elke stap erbij is een koppeling erbij, en het aantal moet je vooraf weten.
Wie A kiest, denkt dat een tabel geen tekst kan bewaren. Maar het probleem is niet de data, het is het zoeken. Wie B kiest, haalt "één waarde per cel" door elkaar met "één kolom". Wie C kiest, vergeet C5.4: SQL kan koppelen, en kan het zelfs recursief, maar niet handig.
Heeft minder dan 80% het goed, dan laat ik slide 12, klik 0 tot en met 3, nog een keer zien en vraag ik steeds: "Wat verandert er links?"
Doel 1 is hiermee voor alle drie de vormen gecontroleerd: tabel (controle 1 en 2), document (controle 1 en 2), graaf (controle 3).
-->

---
clicks: 3
---

# Drie vragen helpen kiezen

<Stagger :at="1">

1. Lijken alle dingen op elkaar?
2. Wat gebeurt het vaakst?
3. Hoe erg is een tegenspraak?

</Stagger>

<!--
UITLEG stap 5 (0:23 tot 0:25). Eén idee: een vaste volgorde van vragen om te kiezen. Bij elke klik hoort één vraag.
Klik 1: "Lijken alle dingen op elkaar? Hebben ze dezelfde vakjes? Ja: een tabel past. Nee, elk ding heeft eigen vakjes: een document past."
Klik 2: "Wat gebeurt het vaakst? Eén ding helemaal lezen: document. Veel dingen tellen en vergelijken: tabel. Lijnen volgen: graaf."
Klik 3: "Hoe erg is een tegenspraak? Bij een naam is het vervelend. Bij een saldo of een betaling is het ernstig. Dan wil je regels die de database zelf afdwingt, zoals in H1.6. Dat past bij een tabel."
Er is niet één goed antwoord. Het gaat om redenen. Veel apps gebruiken meer dan één vorm naast elkaar: een tabel voor betalingen en een document voor productpagina's. Dat zeg ik erbij als ik het voordoe.
-->

---
clicks: 4
---

# Voordoen: de webwinkel

<div class="h22-web">

<Voorspel :breed="340" :rijen="[
  { code: 'Dezelfde vakjes?', uit: 'nee', bij: 'maat, schrijver, watt' },
  { code: 'Wat gebeurt vaakst?', uit: 'lezen', bij: 'één productpagina' },
  { code: 'Tegenspraak?', uit: 'mild', bij: 'een verkeerde kleur' },
  { code: 'Kies', uit: 'document', bij: 'eigen vakjes, één ding' },
]" />

</div>

<style>
.h22-web :deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 170px 1fr; }
.h22-web :deep(.vs-code) { font-size: 28px; }
.h22-web :deep(.vs-uit b) { font-size: 24px; }
.h22-web :deep(.vs-bij) { font-size: 22px; }
</style>

<!--
VOORDOEN (0:25 tot 0:29). Casus: een webwinkel met kleding (maat, kleur), boeken (schrijver) en lampen (watt). Elke productpagina toont alles van één product. Bij elke klik hoort één denkstap, en ik zeg de zinnen hardop.
Klik 1: "Vraag 1. Hebben alle producten dezelfde vakjes? Kleding heeft maat, een boek een schrijver, een lamp een aantal watt. Nee. Een tabel zou veel lege vakjes krijgen, dat zagen we bij de boeken."
Klik 2: "Vraag 2. Wat gebeurt het vaakst? Bezoekers openen een productpagina. Eén product, alles erbij. Dat is lezen van één ding."
Klik 3: "Vraag 3. Hoe erg is een tegenspraak? Staat er op één pagina een verkeerde kleur, dan is dat vervelend maar niet ernstig. Ik herstel het in dat document."
Klik 4: "Dus: document. Mijn twee redenen: elk product heeft eigen vakjes, en de pagina leest één ding."
Dan het tweede deel, zonder animatie, op het bord: "De betalingen van dezelfde winkel. Vraag 1: ja, elke betaling heeft bedrag, datum, klant. Vraag 2: tellen en optellen over veel betalingen. Vraag 3: een verkeerd bedrag is ernstig. Dus: tabel, met regels van H1.6. Dezelfde winkel gebruikt dus twee vormen." De klas zegt het laatste zelf: ik wijs naar de drie vragen en ze antwoorden in koor.
-->

---
clicks: 3
---

# Welke vorm past het best?

<div class="h22-vorm">

<Voorspel :breed="380" :rijen="[
  { code: 'Pad met overstappen', uit: 'graaf', bij: 'lijnen volgen' },
  { code: 'Saldo en overboeking', uit: 'tabel', bij: 'tegenspraak is ernstig' },
  { code: 'Bericht met bijlagen', uit: 'document', bij: 'eigen vakjes' },
]" />

</div>

<style>
.h22-vorm :deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 170px 1fr; column-gap: 10px; }
.h22-vorm :deep(.vs-code) { font-size: 28px; }
.h22-vorm :deep(.vs-uit b) { font-size: 24px; }
.h22-vorm :deep(.vs-bij) { font-size: 22px; }
</style>

<!--
CONTROLE 4 (0:29 tot 0:31). Bij elke situatie schrijft iedereen T, D of G op het wisbordje en steekt dat omhoog. Daarna klik ik voor het antwoord met de reden.
Goed: graaf (G), tabel (T), document (D). Het eerste: de route is een weg langs lijnen. Het tweede: een saldo of overboeking mag nooit tegenspreken, en je telt en vergelijkt veel rijen. Het derde: elk bericht heeft andere vakjes (een foto, een lijst tags, een link) en je leest één bericht tegelijk.
Kiest iemand bij de tweede D, met als reden "een document is flexibel", dan vraag ik: "Wat gebeurt er als het saldo in twee documenten staat en één klopt niet?" Kiest iemand bij de eerste T, met als reden "je kunt ook koppelen", dan ga ik terug naar slide 12.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 14 en lopen we de drie vragen bij de verkeerde situatie samen door.
Doel 3 (kiezen met twee redenen) wordt hier gecontroleerd en komt terug bij controle 5.
Controle 4b, mondeling: "Is Python een paradigma, ja of nee? En de graaf?" Goed: nee, en ja. Een paradigma is een manier om gegevens te ordenen, geen programmeertaal.
-->

---

# Jij doet: kies voor de fotoapp

Een fotoapp heeft **profielen**, **foto's met tags**, **wie wie volgt** en **abonnementen met betalingen**.

Kies per onderdeel de vorm en schrijf twee redenen.

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:31 tot 0:36). Werkblad opdracht 1 en 2.
Wij doen (2 minuten): opdracht 1, het onderdeel "profielen". Ik zeg de drie vragen hardop. Profielen hebben eigen vakjes (een bio, een lijst talen) en je leest één profiel. Dus document. Iedereen schrijft het mee.
Jij doet (3 minuten): opdracht 2, de drie andere onderdelen, alleen. Daarna schrijft iedereen het antwoord van "abonnementen met betalingen" op het wisbordje, met één woord als reden, en toont.
Goed: tabel, reden: een betaling mag niet tegenspreken (of: veel gelijke rijen, tellen). Foto's met tags: document (elke foto heeft eigen tags). Wie wie volgt: graaf.
Zegt iemand "document, omdat een app flexibel moet zijn", dan vraag ik naar vraag 3. Zegt iemand "graaf voor alles, omdat alles verbonden is", dan vraag ik naar vraag 2: wat gebeurt het vaakst?
Heeft minder dan 80% het goed, dan doe ik opdracht 2 samen met de klas voordat het zelfstandig werken begint, en kort ik de tijd in.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 3, dan 4
- Vwo: opdracht 3a tot en met 3c, dan 5
- Eerste twee minuten zonder hulp
- Vast? De drie vragen, dan je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 7. Ik kijk mee.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 3, 4 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (de drie vragen in het kader, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Wie bij controle 3, 4 of 5 een fout antwoord had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je je reden?". Alles gaat op papier, dus een computer is niet nodig.
Huiswerk: havo opdracht 6a tot en met 6d, vwo 3d, 3e en 6, met de computer (afweging.py).
Het lesplan zegt per opdracht hoeveel minuten ik reken.
-->

---

# Wat neem je mee uit deze les?

1. Document: één sterk, één zwak punt
2. Bij welke app past een document?
3. Naam wijzigen, 12 boeken: hoeveel plekken?
4. Wat snap je nog niet helemaal?

Bij vraag 3: geef het getal voor documenten en voor tabellen.

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Vraag 1 (doel 1): sterk: alles over één ding bij elkaar, of elk ding eigen vakjes. Zwak: kopieën bij wijzigen, of tellen over alle documenten. Ik kijk streng na op één sterk en één zwak punt, in eigen woorden. De andere twee vormen komen in het werkblad (opdracht 3 en 4).
Vraag 2 (doel 3): elke app met één ding lezen en eigen vakjes, zoals een productpagina of een bericht. Een reden is verplicht.
Vraag 3 (doel 2): documenten: 12. Tabel: 1 (alleen de rij van Eva in de tabel auteurs).
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 2 goed, dan doe ik aan het begin van H2.4, na de ophaalvraag over de vorm, eerst één casus samen.
-->

---
layout: end
---

# Kies op wat het vaakst gebeurt

Volgende les: een database voor een echte situatie

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op H2.3: een practicum waarin de klas zelf een relationele database bouwt voor een echte situatie (het repaircafé). De drie vragen van vandaag hebben ze weer nodig in de eindopdracht H2.4, bij de afweging.
Ik zeg niets over wat precies in het practicum komt: dat staat in het lesplan van H2.3.
-->
