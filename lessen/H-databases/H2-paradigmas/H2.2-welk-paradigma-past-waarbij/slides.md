---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H2.2 Welk paradigma past bij welke toepassing?"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H2 Databaseparadigma's.
layout: cover
transition: slide-left
---

# Welke vorm past waarbij?

Tabel, document of graaf

<!--
Les H2.2. Vorige les: H2.1 Niet alles is een tabel (documenten en grafen). Volgende les: H2.3 Practicum: een database voor een echte situatie.
Klaarleggen: wisbordjes en stiften, kladpapier, werkblad H2.2 (één per leerling), exit-tickets.
Voor opdracht 5 (huiswerk) staat afweging.py in deze map; zet het klaar in de leeromgeving.
Kijk eerst de briefjes van het exit-ticket van H2.1 door: heeft minder dan 80% vraag 3 goed (welke vorm bij via via), dan doe ik na slide 2 nog één voorbeeld van een lijnenvraag.
-->

---
clicks: 1
---

# Welke vorm past bij "wie kent wie via via"?

<Keuze :opties="['Alle drie even goed', 'Graaf', 'Tabel', 'Document']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit H2.1, vraag 3 van het exit-ticket. Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is B: bij de graaf zijn de verbindingen het gegeven en volg je lijnen.
Wie A kiest, denkt dat het niet uitmaakt welke vorm je kiest: dat is precies wat we vandaag onderzoeken. Wie C kiest, redeneert "je kunt ook koppelen met JOIN": klopt, maar dat kost per stap een koppeling. Wie D kiest, ziet de lijnen niet.
Tweede vraag mondeling, uit H1.4: "Wat is redundantie, en welk probleem geeft het?" (hetzelfde feit op meer dan één plek; tegenspraak als je een plek vergeet). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Ik heb dit straks nodig bij de kopie.
Brug: "Vorige les leerden jullie twee nieuwe vormen. Vandaag: wanneer kies je welke? Eerst een verhaal over Eva Lind."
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
ONTDEKKEN (0:03 tot 0:06). Dit is de belofte van H2.1: de vraag die ik toen meegaf. De drie boeken van vorige les, nu als documenten.
In tweetallen, op papier: zoek alle plekken en zet er een streepje onder. Eén minuut denken, dan een getal op het wisbordje. Goed: 2 (Het stille meer en Sterrenkijken).
Loop rond: sommigen noemen drie (ze tellen het boek van Tim en Lisa ook, of de reviews). Vraag: "Waar staat de naam Eva Lind precies?"
Dan de tweede vraag, nog zonder uitleg: "Stel dat dit 40 boeken zijn, en Eva schreef er 12. Hoeveel plekken?" 12. "En als je er één vergeet?" Laat een paar leerlingen zeggen wat er dan gebeurt. Niet uitleggen.
-->

---
clicks: 2
---

# En als de auteurs een eigen tabel hebben?

<Afwegen scenario="wijzig" />

<!--
ONTDEKKEN (0:06 tot 0:08). Voorspel eerst: "Op hoeveel plekken pas je de naam aan als Eva Lind in een eigen tabel staat?" Wisbordje, een getal. Goed: 1.
Klik 1: de plekken lichten op. Links één cel in de tabel auteurs. Rechts twee regels, in twee documenten.
Klik 2: de aantallen. 1 plek tegen 2 plekken. Bij 12 boeken: 1 tegen 12.
Laat een leerling zeggen waarom: in de tabel staat Eva één keer, de boeken verwijzen naar haar nummer (H1.3). In de documenten staat haar naam in elk boek, een kopie.
De klas let op welke plekken oplichten en hoeveel het er zijn. Een leerling verklaart waarom de tabel hier één plek nodig heeft en de documenten twee.
Verbinding: de tabel naast de documenten van H2.1 (vorige les en deze).
Nog niet zeggen dat de tabel dus beter is. "Wacht. We doen nu de andere kant op."
-->

---
clicks: 2
---

# Nu andersom: de pagina van één boek

<Afwegen scenario="lees" />

<!--
ONTDEKKEN (0:08 tot 0:11). Vraag aan de klas, eerst alleen: "Je wilt de pagina van Code en koffie tonen: titel, auteurs, reviews. Hoeveel losse stukjes moet je bij elkaar zoeken, in tabellen en in documenten?" Wisbordje, twee getallen: links en rechts.
Klik 1: wat je nodig hebt licht op. Links: een rij in boeken, twee in boek_auteur, twee in auteurs, twee in reviews. Rechts: één document.
Klik 2: vier tabellen tegen één document. In SQL: drie keer JOIN (C5.4). In het document: één opzoeking, alles ligt bij elkaar.
De klas let op hoeveel stukjes oplichten links en rechts. Een leerling verklaart waarom de pagina in het document één opzoeking is.
Vraag: "Wat viel je op?" Verwacht: "De ene is makkelijk om te wijzigen, de andere om te lezen." Laat het een leerling zeggen. Als het niet komt: "Wie won bij wijzigen? Wie won bij lezen?"
-->

---
layout: statement
build: words
---

# Elk <Marker>paradigma</Marker> is goed in iets anders

<!--
ONTDEKKEN, de naam (0:11 tot 0:12). De ontdekking in één zin, net door de klas gedaan.
Nu krijgt de manier van gegevens ordenen een naam: een paradigma. Tabellen met sleutels en koppelingen: het relationele paradigma, dat kennen jullie uit C5 en H1. Documenten: het documentparadigma. Een graaf: het graafparadigma. Elk heeft sterke en zwakke punten.
Een leerling zegt de zin in eigen woorden na. Het woord paradigma schrijf ik op het bord met de drie namen eronder.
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
DOELEN (0:12 tot 0:13). De doelen komen bewust na het Eva-Lind-spel: de klas heeft het idee al zelf gevonden.
Waarom dit ertoe doet: wie een database kiest, kiest ook wat makkelijk wordt en wat moeilijk. Wie de afweging kan maken, kiest niet op gewoonte maar op wat de toepassing vaak doet. Dat is de eindterm: naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Wat er vandaag niet bij komt: kosten, snelheid in milliseconden, namen van echte producten. We blijven bij de vraag "wat gebeurt het vaakst en wat gaat er mis".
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

Een lus langs alle documenten. Mis je er één: dan heeft één persoon twee namen.

</div>

<!--
UITLEG stap 2 (0:13 tot 0:15). Eén idee: een kopie in een document kost bij elke wijziging een lus langs alle documenten, en een vergeten kopie geeft een tegenspraak.
Ik loop de code regel voor regel na en zeg de waarden hardop: "boek is nu Het stille meer, i is 0, daar staat Eva Lind." Haakt een leerling af, dan schrijf ik de drie documenten op het bord en loop ik met mijn vinger langs de lus.
Hardop: "Ik loop langs alle documenten. In elk document loop ik langs de auteurs. Staat daar Eva Lind? Dan vervang ik die. Vergeet ik een document, dan staat er in de ene Eva Lind en in de andere Eva Dekker. Is dat dezelfde persoon? De database weet het niet."
Dit is de redundantie uit H1.4: hetzelfde feit op meer dan één plek. In de tabel staat het feit één keer: één cel, geen tegenspraak. Zeg het woord redundantie hardop; de klas kent het.
Eerlijk erbij: je kunt in een document ook een verwijzing naar de auteur zetten (een nummer). Dan heb je geen kopie meer, maar wel weer een koppeling, en lees je langzamer. Dat is een afweging, geen fout. Vwo bekijkt dit in opdracht 3d.
Niet erbij: UPDATE. In de tabel is het één cel; hoe je dat in SQL schrijft, hoort niet bij dit thema; in `afweging.py` staat het al, leerlingen voeren het alleen uit.
-->

---
clicks: 1
---

# In 40 documenten staat Eva Lind. Je past er 39 aan.

<Keuze :opties="['Python geeft een foutmelding', 'De database herstelt het zelf', 'Eén persoon heeft twee namen', 'Alle 40 documenten zijn fout']" :goed="2" />

<!--
CONTROLE 1 (0:15 tot 0:16). Iedereen schrijft een letter, dan omhoog, dan klikken.
Goed is C: 39 documenten zeggen Eva Dekker, één zegt nog Eva Lind. Niemand ziet dat het fout is, ook de database niet.
Wie A kiest, denkt dat de computer de tegenspraak ziet. Een document is gewoon tekst, het is geen fout. Wie B kiest, denkt dat de database zelf weet dat het dezelfde persoon is. Wie D kiest, ziet niet dat 39 wel goed zijn.
Minder dan 80% goed: slide 4 terug en vraag "Op hoeveel plekken staat Eva in de tabel?" Dan opnieuw vragen wat er gebeurt als je in 40 documenten er één mist.
Doel 2 (tellen) en doel 1 (zwak punt van het document, sterk punt van de tabel) zijn hiermee gecontroleerd.
-->

---

# Eén ding lezen of veel dingen tellen?

| | Eén ding helemaal lezen | Veel dingen tellen |
| --- | --- | --- |
| **Document** | 1 opzoeking | een lus langs alle documenten |
| **Tabel** | 4 tabellen koppelen | 1 zoekopdracht |

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 22px">

Beide kunnen alles. De vraag is wat het eerst past.

</div>

<!--
UITLEG stap 3 (0:16 tot 0:18). Eén idee: wat vaak gebeurt, bepaalt wat past. Elke vorm leest het ene makkelijk en het andere moeilijk.
Wijs de tabel aan, rij voor rij. "Document, één ding lezen: één opzoeking, alles ligt bij elkaar. Tabel, hetzelfde: vier tabellen koppelen, dat is slide 5."
"Tabel, veel dingen tellen: hoeveel boeken na 2020? Eén zoekopdracht met COUNT, dat kennen jullie uit C5.3. Document: ik loop met een lus langs alle documenten en tel zelf."
Zeg eerlijk: echte databases helpen hierbij. Een documentdatabase kan ook tellen over alle documenten, een tabel kan ook JSON bewaren. Het gaat erom welk werk de vorm je afneemt en welk werk je zelf moet doen.
Niet erbij: indexen en snelheid. Het gaat om de vorm, niet om de milliseconden.
-->

---
clicks: 1
---

# Hoeveel van elk product per maand?

<Keuze :opties="['Tabel', 'Document', 'Graaf', 'Maakt niet uit']" :goed="0" />

<!--
CONTROLE 2 (0:18 tot 0:19). De vraag erbij: welke vorm past eerst? Iedereen schrijft een letter. Goed is A: tellen over veel gelijke rijen is wat een tabel goed doet: een zoekopdracht met COUNT of SUM.
Wie B kiest, redeneert "een document heeft alles bij elkaar" en kijkt naar één product in plaats van naar alle producten. Vraag: "Hoeveel documenten moet je dan allemaal langs?" Wie C kiest, ziet geen lijnen tussen producten. Wie D kiest, haalt "beide kunnen alles" uit de vorige slide: terug naar de laatste zin.
Minder dan 80% goed: slide 10 terug en de tabel nog een keer voorlezen, met de vraag erbij.
-->

---
clicks: 3
---

# Een route van 1, 2, 3 of 4 stappen

<Stappen />

<!--
UITLEG stap 4 (0:19 tot 0:22). Voorspel eerst, voor de eerste klik: "Je wilt weten wie je bereikt in 1, 2, 3, 4 stappen via vrienden. Wat verandert er in de tabelvorm als het aantal stappen groeit?" Wisbordje: een woord.
Klik 0: één stap. Links een korte zoekopdracht (vriendschap is de tabel met paren die elkaar kennen, in beide richtingen). Rechts de lus op de graaf, in rondes (breedte eerst, B2.4), plus één aanroep.
Klik 1, 2, 3: elke stap erbij is links een regel JOIN erbij: dezelfde tabel opnieuw koppelen. Je moet het aantal stappen vooraf weten. Rechts verandert alleen het getal in de aanroep.
Zeg: "In de tabel is elke stap een extra koppeling in de tekst van de zoekopdracht. In de graaf is een stap gewoon een ronde van dezelfde lus."
Eerlijk erbij: SQL kan het ook met een recursieve zoekopdracht (WITH RECURSIVE). Dat is veel ingewikkelder om te schrijven, en het hoort niet bij de kern. Zeg dat het kan.
De klas let op wat er links verandert bij elke stap erbij (een JOIN meer) en wat er rechts verandert (alleen het getal). Een leerling verklaart het verschil. Verbinding: de zoekopdracht links naast de lus rechts (van weergave naar weergave).
Nuance voor wie het nakijkt: de zoekopdracht links telt wandelingen van precies dat aantal stappen; de functie rechts geeft iedereen binnen dat aantal stappen, zonder dubbelen. Het gaat hier om de vorm van het werk, niet om hetzelfde antwoord.
-->

---
clicks: 1
---

# Waarom is "via via via" lastig in een tabel?

<Keuze :opties="['Een tabel kan geen namen bewaren', 'Een tabel mag maar één kolom hebben', 'SQL kan niet koppelen', 'Elke stap is een extra koppeling']" :goed="3" />

<!--
CONTROLE 3 (0:22 tot 0:23). Goed is D: elke stap erbij is een koppeling erbij, en het aantal moet je vooraf weten.
Wie A kiest, denkt dat een tabel geen tekst kan bewaren: de data is niet het probleem, het zoeken is. Wie B kiest, haalt "één waarde per cel" door elkaar met "één kolom". Wie C kiest, vergeet C5.4: SQL kan koppelen, en kan het zelfs recursief, alleen niet handig.
Minder dan 80% goed: slide 12 klik 0 tot en met 3 nog een keer, en vraag steeds: "Wat verandert er links?"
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
UITLEG stap 5 (0:23 tot 0:25). Eén idee: een vaste volgorde van vragen om te kiezen. Eén klik per vraag.
Klik 1: "Lijken alle dingen op elkaar? Hebben ze dezelfde vakjes? Ja: een tabel past. Nee, elk ding heeft eigen vakjes: een document past."
Klik 2: "Wat gebeurt het vaakst? Eén ding helemaal lezen: document. Veel dingen tellen en vergelijken: tabel. Lijnen volgen: graaf."
Klik 3: "Hoe erg is een tegenspraak? Bij een naam is het vervelend. Bij een saldo of een betaling is het ernstig. Dan wil je regels die de database zelf bewaakt, zoals in H1.6. Dat past bij een tabel."
Er is niet één goed antwoord. Het gaat om redenen. Veel apps gebruiken meer dan één vorm naast elkaar: een tabel voor betalingen en een document voor productpagina's. Dat mag ik hier zeggen als ik het voordoe.
-->

---
clicks: 4
---

# Voordoen: de webwinkel

<Voorspel :breed="330" :rijen="[
  { code: 'Gelijke vakjes?', uit: 'nee', bij: 'maat, schrijver, watt' },
  { code: 'Wat vaakst?', uit: 'lezen', bij: 'één productpagina' },
  { code: 'Tegenspraak?', uit: 'mild', bij: 'een verkeerde kleur' },
  { code: 'Kies', uit: 'document', bij: 'eigen vakjes, één ding' },
]" />

<!--
VOORDOEN (0:25 tot 0:29). Casus: een webwinkel met kleding (maat, kleur), boeken (schrijver) en lampen (watt). Elke productpagina toont alles van één product. Eén klik per denkstap; ik zeg de zinnen hardop.
Klik 1: "Vraag 1. Hebben alle producten dezelfde vakjes? Kleding heeft maat, een boek een schrijver, een lamp een aantal watt. Nee. Een tabel zou veel lege vakjes krijgen, dat zagen we bij de boeken."
Klik 2: "Vraag 2. Wat gebeurt het vaakst? Bezoekers openen een productpagina. Eén product, alles erbij. Dat is lezen van één ding."
Klik 3: "Vraag 3. Hoe erg is een tegenspraak? Staat er op één pagina een verkeerde kleur, dan is dat vervelend maar niet ernstig. Ik herstel het in dat document."
Klik 4: "Dus: document. Mijn twee redenen: elk product heeft eigen vakjes, en de pagina leest één ding."
Dan het tweede deel, zonder animatie, op het bord: "De betalingen van dezelfde winkel. Vraag 1: ja, elke betaling heeft bedrag, datum, klant. Vraag 2: tellen en optellen over veel betalingen. Vraag 3: een verkeerd bedrag is ernstig. Dus: tabel, met regels van H1.6. Dezelfde winkel gebruikt dus twee vormen." Laat de klas het laatste zeggen: wijs naar de drie vragen en laat ze in koor antwoorden.
-->

---
clicks: 3
---

# Welke vorm past eerst?

<Voorspel :breed="370" :rijen="[
  { code: 'Pad met overstappen', uit: 'graaf', bij: 'lijnen volgen' },
  { code: 'Saldo en overboeking', uit: 'tabel', bij: 'tegenspraak is ernstig' },
  { code: 'Bericht met bijlagen', uit: 'document', bij: 'eigen vakjes' },
]" />

<!--
CONTROLE 4 (0:29 tot 0:31). Schrijf-en-toon: bij elke situatie schrijft iedereen T, D of G op het wisbordje en steekt op. Dan klik: het antwoord met de reden.
Goed: graaf (G), tabel (T), document (D). Het eerste: de route is een weg langs lijnen. Het tweede: een saldo of overboeking mag nooit tegenspreken, en je telt en vergelijkt veel rijen. Het derde: elk bericht heeft andere vakjes (een foto, een lijst tags, een link) en je leest één bericht tegelijk.
Fout bij de tweede met D: "een document is flexibel". Vraag: "Wat gebeurt er als het saldo in twee documenten staat en één klopt niet?" Fout bij de eerste met T: "je kunt ook koppelen". Terug naar slide 12.
Minder dan 80% goed: slide 14 terug en de drie vragen bij de verkeerde situatie samen doorlopen.
Doel 3 (kiezen met twee redenen) wordt hier gecontroleerd en komt terug bij controle 5.
-->

---

# Jij doet: kies voor de fotoapp

Een fotoapp heeft **profielen**, **foto's met tags**, **wie wie volgt** en **abonnementen met betalingen**.

Kies per onderdeel de vorm en schrijf twee redenen.

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:31 tot 0:36). Werkblad opdracht 1 en 2.
Wij doen (2 minuten): opdracht 1, het onderdeel "profielen". Ik zeg hardop de drie vragen. Profielen hebben eigen vakjes (een bio, een lijst talen) en je leest één profiel. Dus document. Iedereen schrijft het mee.
Jij doet (3 minuten): opdracht 2, de drie andere onderdelen, alleen. Daarna schrijft iedereen het antwoord van "abonnementen met betalingen" op het wisbordje, met één woord als reden, en toont.
Goed: tabel, reden: een betaling mag niet tegenspreken (of: veel gelijke rijen, tellen). Foto's met tags: document (elke foto heeft eigen tags). Wie wie volgt: graaf.
Fouten: "document, omdat een app flexibel moet zijn": vraag naar vraag 3. "Graaf voor alles omdat alles verbonden is": vraag naar vraag 2, wat gebeurt het vaakst?
Minder dan 80% goed: opdracht 2 samen doen voor het zelfstandig werken, en de tijd inkorten.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 3, dan 4
- Vwo: opdracht 3a tot c, dan 5
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 7. Ik kijk mee.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 3, 4 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Wie bij controle 3, 4 of 5 fout had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je je reden?". Alles op papier, geen computer nodig.
Opdracht 6 (computer, afweging.py) is huiswerk, ongeveer 15 minuten.
Het lesplan zegt per opdracht hoeveel minuten ik reken.
-->

---

# Laat zien wat je meeneemt

1. Document: één sterk, één zwak punt
2. Bij welke app past een document?
3. Naam wijzigen, 12 boeken: hoeveel plekken?
4. Wat snap je nog niet helemaal?

Bij vraag 3: geef het getal voor documenten en voor tabellen.

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1 (doel 1): sterk: alles over één ding bij elkaar, of elk ding eigen vakjes. Zwak: kopieën bij wijzigen, of tellen over alle documenten. Streng nakijken op één sterk en één zwak punt, in eigen woorden. De andere twee vormen komen in het werkblad (opdracht 3 en 4).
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
AFSLUITING (0:49 tot 0:50). Vooruitblik op H2.3: een practicum, jullie bouwen zelf een relationele database voor een echte situatie (het repaircafé). De drie vragen van vandaag heb je weer nodig in de eindopdracht H2.4, bij de afweging.
Zeg niets over wat precies in het practicum komt: dat staat in het lesplan van H2.3.
-->
