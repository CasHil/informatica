# Lesplan C1.1: Gegevens, informatie en waarvoor je ze verwerkt

| | |
| --- | --- |
| **Code** | C1.1 |
| **Domein** | C Informatie, subdomein C1 Doelstellingen |
| **Eindtermen** | C1 (doelen van informatie- en gegevensverwerking onderscheiden) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | D2.6 Elkaars code beoordelen |
| **Volgende les** | C2.1 Welke gegevens zitten er in deze situatie? |
| **Voorkennis** | een lijst van dictionaries lezen: eerst de kaart met zijn index, dan de sleutel (D1.17, D1.16, D1.13). Verder niets: de les is op papier en heeft geen computer nodig |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met een voorbeeld uitleggen wat het verschil is tussen gegevens en informatie, en bij een vraag van iemand aanwijzen welke zin informatie is;
2. bij een beschreven handeling het doel van de gegevensverwerking noemen: bewaren, terugvinden, samenvatten of besturen;
3. in één situatie meer dan één doel herkennen en bij elk doel zeggen welk gegeven daarvoor wordt gebruikt.

Waarom dit ertoe doet: wie een programma of een database ontwerpt, begint niet met code maar met de vraag waarvoor de gegevens zijn. Het doel bepaalt wat je opslaat, hoe je het opslaat en wat je ermee kunt. Dat is de rode draad van domein C: C2 (gegevens vinden in een situatie), C3 (ze in een structuur zetten) en C5 (er vragen aan stellen).

De doelen komen op slide 5, na de kantine. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat dezelfde rijen voor vier mensen iets anders betekenen. Daarna krijgt dat een naam.

**Aanname:** C1 is in het examenprogramma "doelen van informatie- en gegevensverwerking onderscheiden". De formulering van de subdomeinen heb ik niet letterlijk kunnen nalezen (zie de open vraag in curriculum.md). De indeling in vier doelen (bewaren, terugvinden, samenvatten, besturen) is mijn eigen uitwerking en geen voorschrift. nakijken: of de school of de SLO-handreiking andere doelwoorden gebruikt; zo ja, hang ze naast deze vier. Verder neem ik aan dat de leerlingen D1.13 tot en met D1.18 hebben gehad.

Woorden in deze les: **gegevens** (losse feiten, zonder vraag), **informatie** (gegevens die een vraag van iemand beantwoorden), **verwerken** (alles wat je met gegevens doet), **doel** (waarvoor je ze verwerkt). Ik zeg steeds "gegevens" in het meervoud en nooit "data"; het Engelse woord noem ik één keer als de klas het zelf zegt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Code met een lijst van dictionaries, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:04 | Ontdekken | 3, 4 | Laat acht rijen en vier vragen zien, klikt de antwoorden | Schrijft per persoon één werkwoord, vergelijkt in tweetallen |
| 0:12 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en controle 1 | 6, 7 | Gegevens tegenover informatie | Schrijft, steekt op |
| 0:17 | Uitleg stap 2, voordoen en controle 2 | 8, 9, 10 | Vier doelen, thermostaat hardop | Zegt de drie vragen mee, schrijft, steekt op |
| 0:23 | Uitleg stap 3 en controle 3 | 11, 12 | Eén situatie, meer doelen | Schrijft drie woorden, steekt op |
| 0:27 | Begeleide inoefening, controle 4 | 13 | Ik doe a, wij doen b, jij doet c en d | Werkblad opdracht 2 |
| 0:32 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:44 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 4 + 8 + 1 + 4 + 6 + 4 + 5 + 12 + 5 + 1 = 50 minuten.

Loopt de les uit: laat de muziekapp (slide 11) vallen en doe controle 3 meteen na de thermostaat; kort het zelfstandig werken in tot 8 minuten (alleen opdracht 3, opdracht 4 wordt huiswerk). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit D1.17: wat print `bonnen[2]["prijs"]` bij een lijst van drie kassabonnen als dictionaries? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (1.2). Eerst de kaart met index 2 (thee), dan de sleutel `"prijs"`.
- Wie A (0.8) kiest, telt de kaarten vanaf 1.
- Wie B (2.5) kiest, pakt de eerste kaart.
- Wie D kiest, denkt dat `[2]` een sleutel is. Herhaal: tussen rechte haken staat bij een lijst een index.

Ik sluit af met: "Dit zijn kassabonnen. Waar zijn gegevens als deze voor?" Dat is de vraag van de les.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Dezelfde rijen, vier verschillende doelen (zelf ontdekt) | Nog geen namen |
| 1 | 6 | Gegevens zijn losse feiten, informatie beantwoordt een vraag | Hoe gegevens opgeslagen worden |
| 2 | 8, 9 | Vier doelen: bewaren, terugvinden, samenvatten, besturen | Doelen als versturen en delen over een netwerk |
| 3 | 11 | Eén situatie heeft meer doelen, elke zin hoort bij één doel | Een situatie opdelen in dingen (dat is C2.1) |

**Ontdekken (slide 3 en 4, 8 minuten).**

1. De klas leest de acht rijen (werkblad opdracht 1, dezelfde rijen staan op de slide). Ik lees de vier vragen voor.
2. In tweetallen: 3 minuten. Schrijf bij elke persoon één werkwoord: wat doet die persoon met de rijen?
3. Ik klik per persoon. Eerst vraag ik wat ze opschreven, dan onthul ik het antwoord. De gele rijen zijn de rijen die iemand nodig heeft. Noor heeft één rij nodig, de beheerder en de boekhouder allemaal, de kassa de rijen met kaas.
4. Een leerling zegt in eigen woorden wat de vier mensen verschillend deden. Dan slide 4.

Ik zeg tot slide 5 niets over "doelen". Vragen die helpen: "Heeft de beheerder alle rijen nodig? En Noor?" "Wat is anders aan de kassa?" (die doet iets zonder dat een mens kijkt).

De rijen kloppen: acht verkopen, totaal 14,30, kaas drie keer, de rijen met kaas zijn rij 1, 3 en 6.

## Voordoen (hardop denken)

**Slide 9, 3 minuten.** De thermostaat. Elke situatie ontleed ik met dezelfde drie vragen, zodat de leerlingen het patroon horen:

1. "Wat zijn de gegevens?"
2. "Wat gebeurt er met de gegevens?"
3. "Wat wil iemand ermee?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst de gegevens. Ik zoek de feiten in de zin: 17 graden gemeten en 20 graden ingesteld. Dat zijn twee losse getallen." |
| 2 | "Wat gebeurt er mee? De thermostaat zet ze naast elkaar: 17 is lager dan 20." |
| 3 | "Wat wil iemand ermee? Niemand kijkt: de uitkomst zet de verwarming aan. Het gegeven laat iets gebeuren, dus besturen. Bewaren? Alleen als hij het opslaat. Dat staat er niet, dus nee. Ik kies het doel dat in de zin gebeurt, niet een doel dat ik erbij kan bedenken." |

Vanaf de muziekapp (slide 11) laat ik de klas de vraag zeggen: "Welk werkwoord zit erin?" Bij elke zin: opgeslagen of blijft bestaan is bewaren; zoeken van één rij is terugvinden; tellen of vergelijken is samenvatten; iets dat vanzelf gebeurt is besturen.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk geldt: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke regel is informatie voor Noor (zij wil weten wat ze om 10:15 kocht)? | B (Thee, 1,20) | 1 | Nog een voorbeeld: de beheerder krijgt "Kaas: 3 keer" uit de acht rijen |
| 2 | 10 | Een app toont je stappen per week. Welk doel? | D (samenvatten) | 2 | Nog één situatie hardop met de drie vragen |
| 3 | 12 | Drie zinnen over een fietsenstalling: schrijf drie doelwoorden | bewaren, samenvatten, besturen | 3 | Zin voor zin hardop, met het werkwoord |
| 4 | 13 | Opdracht 2 c en d: doelwoord op het wisbordje | samenvatten, besturen | 2 en 3 | Eerst c en d klassikaal, dan pas zelfstandig |

Wat de foute antwoorden betekenen:

- Moment 1, A of C: de leerling ziet een los gegeven als informatie. Vraag: "Wat weet Noor na dit antwoord dat ze eerst niet wist?"
- Moment 1, D: de leerling denkt dat meer gegevens meer informatie is. Informatie hoort bij de vraag.
- Moment 2, A: de leerling kiest het doel dat er op de achtergrond ook is. Vraag: "Waar gaat de zin over, het opslaan of het tonen van het totaal?"
- Moment 2, C: de leerling denkt dat het tonen van een totaal iets in gang zet. Vraag: "Gebeurt er iets zonder dat een mens kijkt?"
- Moment 2, B: de leerling verwart een totaal met het opzoeken van één dag.
- Moment 3, zin 2 "terugvinden": zelfde verwarring. Vraag: "Zoekt de app één rit of telt hij ze allemaal?"
- Moment 3, zin 3 "bewaren": de leerling ziet de actie niet. Vraag: "Wie opent het hek?"

**Begeleide inoefening (slide 13, 5 minuten), werkblad opdracht 2.** Vier zinnen, bij elke zin het doel.

- Ik doe a ("De bieb bewaart wie welk boek leent"): ik zeg de drie vragen hardop, doel bewaren.
- Wij doen b ("Je zoekt het chatbericht van gisteren"): de klas zegt de drie vragen mee, doel terugvinden.
- Jij doet c ("De app toont je uren per week") en d ("Het zonnescherm sluit bij harde wind") alleen. Daarna wisbordje, twee woorden, tegelijk omhoog.

## Zelfstandig werken

**Slide 14, 12 minuten.** Alleen starten als moment 4 goed ging. Anders eerst c en d klassikaal en het zelfstandig werken inkorten.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3 | Gegevens of informatie: vijf regels beoordelen, en één maken | 4 | in de les | in de les |
| 4 | Fietsenstalling: vier vragen, bij elke vraag het doel en het antwoord | 5 | in de les | huiswerk |
| 5 | Thermostaat als kring: a tot en met c in de les, d huiswerk | 7 | extra | a tot en met c in de les, d huiswerk |
| 6 | Zoek in je eigen telefoon of een app alle vier de doelen | 8 | extra | extra |

Er is geen computer nodig. Havo: 3 en 4 zijn 9 minuten, de rest van de tijd is controleren en opdracht 6 beginnen. Vwo: 3 (4 min) en 5a tot en met 5c (7 min) zijn 11 minuten. Wat niet af is, is huiswerk.

**Huiswerk:** havo ongeveer 10 minuten (opdracht 6 afmaken), vwo ongeveer 15 minuten (opdracht 4 en 5d).

## Afsluiting (exit-ticket)

**Slide 15, 5 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat is het verschil tussen gegevens en informatie? (doel 1)
2. Welk doel: "De kantine telt de verkochte broodjes"? (doel 2, antwoord: samenvatten)
3. Noem bij een fietsenverhuur twee doelen, met bij elk doel een gegeven. (doel 3)

Goede antwoorden bij vraag 3: bewaren (wie fiets 14 leende, en wanneer), terugvinden (waar staat fiets 14, of wie heeft fiets 14 nu), samenvatten (hoeveel fietsen zijn er deze week uitgeleend), besturen (de fiets laat zich pas ontgrendelen als de leerling is ingeschreven).

Na de les sorteer ik de briefjes op vraag 3. Bij veel foute antwoorden begin ik C2.1 met één extra voorbeeld hardop.

Slide 16 is de vooruitblik: vandaag kregen jullie de gegevens kant en klaar. In C2.1 moet je ze zelf vinden in een verhaal.

## Differentiatie havo/vwo

- **Havo:** opdracht 3 en 4. Het verschil tussen gegevens en informatie met voorbeelden, en de vier doelen herkennen.
- **Vwo:** opdracht 3 en 5. In opdracht 5 zien ze dat de vier doelen vaak een kring vormen: meten, vergelijken, handelen, en het resultaat van de handeling wordt weer een nieuw gegeven (terugkoppeling). Ze redeneren ook dat dezelfde gegevens voor een bewoner en voor een energiebedrijf verschillende informatie opleveren.
- **Sneller klaar (beide):** opdracht 6, in een eigen app de vier doelen vinden.
- **Meer steun nodig:** bij opdracht 3 alleen a tot en met c; bij opdracht 4 de eerste twee vragen.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Informatie is hetzelfde als gegevens | Leerling noemt "10:15" informatie | "Welke vraag beantwoordt het?" Zonder vraag is het een gegeven |
| Meer gegevens is meer informatie | Antwoord D bij moment 1 | Informatie hoort bij de vraag van iemand |
| Verwerken is altijd rekenen | Leerling noemt zoeken of opslaan geen verwerking | Verwerken is alles wat je met gegevens doet, ook bewaren |
| Een situatie heeft één doel | Leerling noemt bij de muziekapp één doel | Muziekapp: elke zin een eigen doel |
| Besturen is alleen voor robots | Leerling ziet de thermostaat of het hek niet als verwerking | Het gegeven zet iets in gang zonder dat een mens kijkt |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Geen computer nodig.
- Alle namen, tijden en prijzen zijn verzonnen. Slide 3 gebruikt het onderdeel `KantineDoelen`: elke klik onthult één persoon. De rijen staan ook op het werkblad.
- Er staat geen foutmelding in deze les; er is dus geen verschil tussen Python-versies.
