# Lesplan C3.2: Representaties vergelijken

| | |
| --- | --- |
| **Code** | C3.2 |
| **Domein** | C Informatie, subdomein C3 Representeren (met B2 Datastructuren) |
| **Eindtermen** | C3 (gegevens representeren in een geschikte datastructuur en representaties vergelijken), B2 (datastructuren vergelijken op elegantie en efficiëntie, hier met de lijst van dictionaries en de dictionary) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C3.1 Dezelfde gegevens, andere vorm |
| **Volgende les** | C4.1 Tellen met twee cijfers (een andere les; deze les belooft daar niets over) |
| **Voorkennis** | wat een representatie bewaart en wat verloren gaat (C3.1); een dictionary met sleutel en waarde, `len()` (D1.16); een lijst van dictionaries doorlopen met `for` (D1.17, D1.14); een lijst met index (D1.13) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een sleutel kiezen die voor elk ding anders is, en voorspellen wat er in een dictionary gebeurt als twee dingen dezelfde sleutel hebben;
2. voorspellen hoeveel kaarten een lus bekijkt om één leerling in een lijst van dictionaries te vinden, en dat vergelijken met een dictionary;
3. voor een situatie een representatie kiezen met de drie vragen (hoeveel gegevens per ding, zoeken op een sleutel, dubbele sleutels) en die keuze met één vraag uitleggen.

Waarom dit ertoe doet: een vorm kiezen is een ontwerpbeslissing met gevolgen. Een verkeerde sleutel overschrijft stilletjes gegevens. Een verkeerde vorm is bij honderd gegevens prima en bij een miljoen veel te traag. Wie de vragen kent, kan zijn keuze verantwoorden. Dat is wat de eindterm C3 vraagt: representeren in een geschikte datastructuur, en representaties vergelijken. B2 komt erbij: datastructuren vergelijken op elegantie (past de vorm bij de gegevens?) en efficiëntie (hoeveel werk kost het?).

De doelen komen op slide 7, na de ontdekking. Dat is een bewuste keuze: de leerlingen zien eerst zelf dat een dictionary Sam laat verdwijnen en dat een lus meegroeit met de lijst. Daarna krijgt het een naam.

**Aanname:** C3.1 is de vorige les: de klas weet dat een vorm gegevens kan weglaten. B1 (zoeken, efficiëntie, B1.7) komt in het jaar pas na domein C. Ik gebruik hier dus geen "lineair zoeken", geen "ergste geval" als term en geen logaritmen: ik tel alleen hoeveel kaarten de computer bekijkt. B2 (stapel, wachtrij, bomen, grafen) en C5 (tabellen en SQL) worden elders gebouwd; ik haal er niets uit. Hoe een dictionary zo snel opzoekt (de hashtabel) valt buiten deze les. Ik zeg alleen: één laatje. Het getal "ongeveer 50 milliseconden voor een lus langs een miljoen kaarten" is gemeten op één machine (zie Materiaal); nakijken: de uitkomst hangt van de computer af.

Woorden in deze les: **sleutel** en **waarde** (D1.16), **kaart** (D1.17), **representatie** (C3.1), **de lus bekijkt een kaart** voor één keer langs een kaart in de lus. "Uniek" zeg ik als "voor elk ding anders".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over een dictionary, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:04 | Ontdekken | 3, 4, 5, 6 | Twee Sams, daarna de balken | Voorspelt, kijkt, voorspelt, zegt wat opvalt |
| 0:13 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 en controle 1 | 8, 9 | Sleutels kiezen | Schrijft, steekt op |
| 0:20 | Uitleg stap 2, voordoen en controle 2 | 10, 11 | Kaarten tellen | Voorspelt per rij, schrijft, steekt op |
| 0:27 | Uitleg stap 3, voordoen en controle 3 | 12, 13 | Drie vragen, webshop hardop | Zegt de vragen mee, schrijft, steekt op |
| 0:32 | Begeleide inoefening, controle 4 | 14 | Ik doe a, wij doen b, jij doet c | Werkblad opdracht 2 |
| 0:37 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 4 + 9 + 1 + 6 + 7 + 5 + 5 + 9 + 4 = 50 minuten.

Loopt de les uit: laat slide 6 (de ontdekking in één zin) vallen en kort het zelfstandig werken in tot 7 minuten (alleen opdracht 3a tot en met 3c en 4a en 4b); opdracht 5 wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit C3.1: een dictionary van naam naar cijfer; wat bewaart hij niet? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (de klas).
- Wie A of B kiest, ziet niet dat naam en cijfer wel in de dictionary staan.
- Wie D (het aantal leerlingen) kiest, ziet een afgeleid gegeven als gegeven: het aantal volgt uit de rest en hoeft niet bewaard te worden.

Dan: "Vorige les keken we naar wat er in een vorm past. Vandaag naar wat er gebeurt als je ermee werkt."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Een sleutel kan maar één keer voorkomen, en een lus groeit met de lijst mee (zelf ontdekt) | Nog geen namen |
| 1 | 8 | Een sleutel moet voor elk ding anders zijn | Waarom een dictionary snel is |
| 2 | 10 | Een lus bekijkt alle kaarten, een dictionary één laatje | Tijd, grote O, `break` |
| 3 | 12 | Drie vragen kiezen de vorm | Dictionary van dictionaries, `get`, tekstbestanden zoeken |

**Ontdekken (slide 3 tot en met 6, 9 minuten).**

1. Slide 3 (2 minuten): voorspel wat `len(cijfers)` is na vier regels met twee keer de sleutel "Sam". Wisbordjes. Veel leerlingen schrijven 3. Ik zeg niet waarom.
2. Slide 4 (2 minuten): per regel zien hoe de dictionary er na afloop uitziet. Bij klik 4 zeggen ze het zelf: het laatje Sam bestaat al, de 7.5 is overschreven. Ik vraag: "Wat zou je kunnen doen zodat beide Sams blijven?" Laat twee of drie ideeën horen, niet beoordelen.
3. Slide 5 (4 minuten): "Je zoekt de laatste leerling. Hoeveel kaarten bekijkt een lus langs alle kaarten, en hoeveel een dictionary?" Eerst voorspellen in tweetallen voor een groepje van 4, dan klikken. Daarna voor een school, een stad en een land. Vraag: "Wat valt je op?" De lus groeit mee, de dictionary blijft op 1.
4. Slide 6 (1 minuut): een leerling zegt in eigen woorden wat hij zag.

Ik zeg tot slide 7 niets over de regel dat een sleutel uniek moet zijn en niets over snelheid. Vragen die helpen: "Wat is er met de eerste Sam gebeurd?" "Wat gebeurt er met het werk van de lus als de lijst tien keer zo lang wordt?"

## Voordoen (hardop denken)

**Slide 10 en 12, ongeveer 8 minuten.** Twee keer hardop: eerst tellen, dan kiezen.

Slide 10, het aantal kaarten:

| Rij | Wat ik zeg |
| --- | --- |
| 1 | "Een lus langs 10 kaarten. Ik zoek de laatste. Ik bekijk elke kaart: 10." |
| 2 | "2000 kaarten, 200 keer zoveel. Ik bekijk elke kaart nog steeds één keer: 2000. De lus groeit met de lijst mee." |
| 3 en 4 | "Een dictionary: ik pak het laatje met de sleutel. Eén. En bij 2000 kaarten? Nog steeds één." |

Slide 12, de keuze. Het voorbeeld is een webshop die duizenden keren per seconde de prijs bij een productcode opzoekt. Ik stel altijd dezelfde drie vragen:

1. "Heb ik meer gegevens per ding nodig? Alleen de prijs. Een dictionary kan dat: één waarde per sleutel."
2. "Zoek ik op een sleutel? Ja, steeds. En snel: dictionary."
3. "Is de productcode voor elk ding anders? Ja. Dan overschrijft niets."

"Mijn keuze: dictionary." Het tegenvoorbeeld: een cijferlijst met naam, klas en cijfer waarvan ik alle kaarten doorloop. "Drie gegevens per ding: een lijst van dictionaries."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk geldt: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Twee leerlingen heten Sam. Wat wordt de sleutel? | A (het leerlingnummer) | 1 | "Is hij voor elk ding anders?" nog twee keer, met de leerlingen van C3.1 |
| 2 | 11 | Je zoekt de laatste van 2000 kaarten in een lijst. Hoeveel kaarten bekijkt de lus? | C (2000) | 2 | Slide 5 nog eens: de klik op "een school" |
| 3 | 13 | Een webshop zoekt de prijs bij een productcode, duizenden keren per seconde. Welke vorm? | B (dictionary met productcode als sleutel) | 3 | De drie vragen nog een keer op deze situatie |
| 4 | 14 | Opdracht 2c: een cijferlijst met naam, klas en cijfer. Welke vorm? | lijst van dictionaries | 3 | Opdracht 2c samen, dan pas zelfstandig |

Wat de foute antwoorden betekenen:

- Moment 1, B (voornaam): het probleem van slide 3 komt terug. Moment 1, C (klas): twee leerlingen in 4B overschrijven elkaar. Moment 1, D (cijfer): gelijke cijfers komen vaak voor.
- Moment 2, A: de leerling denkt aan de dictionary. Moment 2, B: de leerling neemt het gemiddelde; ik vraag naar de laatste kaart. Moment 2, D: telt dubbel.
- Moment 3, C: een vorm die kan, maar traag wordt bij veel producten. Vraag: "Hoeveel kaarten bekijkt de lus bij een miljoen producten?"
- Moment 3, A: elke vraag moet het bestand opnieuw lezen en in stukken knippen. Moment 3, D: twee lijsten die op elkaar moeten blijven passen, het probleem van D1.16.
- Moment 4, dictionary: de leerling ziet drie gegevens per ding niet; een dictionary heeft één waarde per sleutel.

**Begeleide inoefening (slide 14, 5 minuten), werkblad opdracht 2.** Drie situaties: a een afspeellijst waarvan de volgorde telt, b een telefoonboek waar je het nummer bij een naam zoekt, c een cijferlijst met naam, klas en cijfer.

- Ik doe a: "Vraag 1: één gegeven per ding, een titel. De volgorde telt: een lijst. Dubbele nummers mogen. Een dictionary kan dat niet, want twee dezelfde titels overschrijven elkaar."
- Wij doen b: de klas zegt de drie vragen mee. Dictionary, want opzoeken op een naam. Opmerking: een naam kan dubbel zijn; een telefoonboek met twee Sams heeft dus een andere sleutel nodig.
- Jij doet c alleen: één vorm op het wisbordje, tegelijk omhoog.

## Zelfstandig werken

**Slide 15, 9 minuten.** Alleen starten als moment 4 goed ging. Anders eerst opdracht 2c klassikaal en het zelfstandig werken inkorten.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | Wat staat er in de dictionary? (twee keer dezelfde sleutel) | 2 | huiswerk | overslaan |
| 3 | Kaarten tellen: lus en dictionary | 4 (vwo: a en b, 2) | a tot en met c in de les, d huiswerk | a en b in de les, c en d huiswerk |
| 4 | Vier situaties: vorm kiezen en uitleggen | 5 (alleen a tot en met c) | in de les, d huiswerk | huiswerk |
| 5 | Een gegeven dat op veel plekken staat | 7 | extra | in de les |
| 6 | Ontwerp een eigen app | 10 | extra | extra |

Er is geen computer nodig. Havo: 3a tot en met 3c (4 min) plus 4a tot en met 4c (5 min) zijn 9 minuten. Vwo: 3a en 3b (2 min) plus 5a tot en met 5c (7 min) zijn 9 minuten. Wat niet af is: huiswerk.

**Huiswerk:** havo ongeveer 10 minuten (opdracht 1, 3d en 4d), vwo ongeveer 15 minuten (opdracht 3c, 3d, 4 en 5d).

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten, daarna slide 17.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom kies je het leerlingnummer en niet de voornaam als sleutel? (doel 1, antwoord: het nummer is voor elke leerling anders, een voornaam kan dubbel zijn en overschrijft dan)
2. Een lijst heeft 5000 kaarten. Hoeveel bekijkt de lus voor de laatste? (doel 2, antwoord: 5000)
3. Kies een vorm voor een agenda met titel, datum en plaats, en geef één reden. (doel 3, antwoord: lijst van dictionaries, drie gegevens per afspraak en meer afspraken op één dag)

Na de les sorteer ik de briefjes op vraag 3.

Slide 17 is de vooruitblik: onder al deze vormen slaat een computer alles op als bits. Over dat onderwerp gaat een volgende les in domein C; ik beloof niets over de inhoud.

## Differentiatie havo/vwo

- **Havo:** opdracht 3 en 4. Het aantal kaarten tellen, een sleutel kiezen en een vorm kiezen met de drie vragen.
- **Vwo:** opdracht 3 (korter) en 5. In opdracht 5 komt herhaling: dezelfde mentor op vijftien kaarten betekent vijftien keer aanpassen. Een tweede dictionary van klas naar mentor lost dat op, maar kost een extra opzoeking. Dat is de afweging tussen elegantie (niet herhalen) en efficiëntie (minder opzoekingen), en de aanloop naar C5.
- **Sneller klaar (beide):** opdracht 6, een eigen app ontwerpen met een vorm en een reden per onderdeel.
- **Meer steun nodig:** opdracht 4a en 4b, met de drie vragen als kaartje erbij.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een dictionary geeft een foutmelding bij een dubbele sleutel | Antwoord D bij slide 3 | Slide 4: de waarde wordt overschreven, zonder melding |
| Een dictionary kan alles wat een lijst van dictionaries kan | Leerling kiest altijd de dictionary | De drie vragen: meer gegevens per ding? |
| De lus bekijkt gemiddeld de helft, dus de helft is het antwoord | Antwoord B bij moment 2 | Het ergste geval: de laatste kaart. We rekenen met wat je zeker weet |
| Opzoeken in een dictionary duurt even lang als in een lijst | Leerling denkt dat beide langs alle kaarten lopen | Slide 5: de tweede balk blijft op 1 |
| Een snellere vorm is altijd de beste | Leerling kiest altijd de dictionary | Een dictionary mist gegevens en overschrijft dubbele sleutels |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C3.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Een computer is niet nodig.
- Slide 5 gebruikt het onderdeel `StappenTellen` (de bovenste balk is steeds even lang; de tweede is zijn deel daarvan). Slide 4 gebruikt de gedeelde `CodeSpoor`; slide 10 de gedeelde `Voorspel`.
- Meting voor de docent (niet voor de klas): op een gewone computer met Python 3.13 duurt een lus langs een miljoen kaarten ongeveer 50 milliseconden voor de laatste kaart, en een opzoeking in een dictionary met een miljoen sleutels een paar microseconden (het meten zelf is ruisgevoelig). Zelf proberen kan met `time.perf_counter()`; de les gebruikt `time` niet. nakijken: de uitkomst hangt van de computer af, daarom staat er "ongeveer".
- Alle namen en getallen zijn verzonnen. Er staat geen foutmelding in deze les; er is dus geen verschil tussen Python-versies. Python toont een dictionary met enkele aanhalingstekens.
