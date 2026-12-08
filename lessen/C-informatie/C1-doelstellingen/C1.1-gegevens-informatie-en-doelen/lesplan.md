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

1. het verschil tussen gegevens en informatie **uitleggen** (begrijpen). Je laat het zien door bij een vraag van iemand de zin aan te wijzen die informatie is, en door dat met een voorbeeld uit te leggen;
2. bij een beschreven handeling het doel van de gegevensverwerking **noemen**: bewaren, terugvinden, samenvatten of besturen (toepassen). Je laat het zien door bij elke zin het goede doelwoord op te schrijven;
3. in één situatie meer dan één doel **herkennen** (analyseren). Je laat het zien door twee doelen op te schrijven, met bij elk doel het gegeven dat daarvoor wordt gebruikt.

Waarom dit ertoe doet: wie een programma of een database ontwerpt, begint niet met code maar met de vraag waarvoor de gegevens zijn. Het doel bepaalt wat je opslaat, hoe je het opslaat en wat je ermee kunt. Dat is de rode draad van domein C: C2 (gegevens vinden in een situatie), C3 (ze in een structuur zetten) en C5 (er vragen aan stellen).

De doelen komen op slide 6, na de kantine. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat dezelfde rijen voor vier mensen iets anders betekenen. Daarna krijgt dat een naam. De slide toont per doel het werkwoord en het criterium.

**Aanname:** Subdomein C1 (Doelstellingen) luidt in het examenprogramma: "De kandidaat kan doelstellingen voor informatie- en gegevensverwerking onderscheiden, waaronder zoeken en bewerken" (bron: SLO, Handreiking schoolexamen informatica havo/vwo (Subdomein C1: Doelstellingen), https://www.slo.nl/handreikingen/havo-vwo/handreiking-se-info-hv/, geraadpleegd 2026-12-08). De indeling in vier doelen (bewaren, terugvinden, samenvatten, besturen) is mijn eigen uitwerking naast de termen zoeken en bewerken uit de SLO-handreiking. Gebruikt de school andere doelwoorden, hang ze dan naast deze vier. Verder neem ik aan dat de leerlingen D1.13 tot en met D1.18 hebben gehad.

Woorden in deze les: **gegevens** (losse feiten, zonder vraag), **informatie** (gegevens die een vraag van iemand beantwoorden), **verwerken** (alles wat je met gegevens doet), **doel** (waarvoor je ze verwerkt). Ik zeg steeds "gegevens" in het meervoud en nooit "data"; het Engelse woord noem ik één keer als de klas het zelf zegt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Code met een lijst van dictionaries, wisbordjes, een vraag uit S.1 en het overzicht van domein C | Schrijft een letter, houdt het bordje omhoog |
| 0:04 | Ontdekken | 4, 5 | Laat acht rijen en vier vragen zien, klikt de antwoorden | Schrijft per persoon één werkwoord, vergelijkt in tweetallen |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en controle 1 | 7, 8 | Gegevens tegenover informatie | Schrijft, houdt het bordje omhoog |
| 0:17 | Uitleg stap 2, voordoen en controle 2 | 9, 10, 11 | Vier doelen, thermostaat hardop | Zegt de drie vragen mee, schrijft, houdt het bordje omhoog |
| 0:23 | Uitleg stap 3 en controle 3 | 12, 13 | Eén situatie, meer doelen | Schrijft drie woorden, houdt het bordje omhoog |
| 0:27 | Begeleide inoefening, controle 4 | 14 | Ik doe a, wij doen b, jij doet c en d | Werkblad opdracht 2 |
| 0:32 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:44 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 4 + 8 + 1 + 4 + 6 + 4 + 5 + 12 + 5 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is stap 2 met het voordoen op slide 9 en 10: 5 minuten (0:17 tot 0:22), met één klik per denkstap.

Loopt de les uit: laat de muziekapp (slide 12) vallen en doe controle 3 meteen na de thermostaat; kort het zelfstandig werken in tot 8 minuten (alleen opdracht 3, opdracht 4 wordt huiswerk). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit D1.17: wat print `bonnen[2]["prijs"]` bij een lijst van drie kassabonnen als dictionaries? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (1.2). Eerst de kaart met index 2 (thee), dan de sleutel `"prijs"`.
- Wie A (0.8) kiest, telt de kaarten vanaf 1.
- Wie B (2.5) kiest, pakt de eerste kaart.
- Wie D kiest, denkt dat `[2]` een sleutel is. Herhaal: tussen rechte haken staat bij een lijst een index.

Wie hier fout zit, loop ik regel voor regel na en ik noem de waarden hardop: `bonnen[2]` is de derde kaart (thee), daarvan pak ik de sleutel `"prijs"`.

- Tweede vraag, mondeling, uit S.1 (een eerdere unit): "In S.1 schreef je de toestand van de puzzel op, zoals `WK | BG`. Wat staat links van de streep en wat rechts?" Links staat wie aan de ene oever staat, rechts wie aan de andere (de streep is de rivier). Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord in eigen woorden herhalen. Ik zeg erbij: zo'n toestand is een rij gegevens over één moment. Vandaag gaat het over waarvoor je zulke gegevens gebruikt.

Ik sluit af met: "Dit zijn kassabonnen. Waar zijn gegevens als deze voor?" Dat is de vraag van de les.

**Slide 3, binnen dezelfde vier minuten.** Het overzicht van domein C. Unit C1 heeft maar één les, dus het overzicht laat zien hoe domein C verdergaat: vandaag het doel (C1), daarna welke gegevens in een situatie zitten (C2), dan dezelfde gegevens in een andere vorm (C3), en daarna getallen, media en tabellen (C4 en C5). Ik zeg: "Wat je met gegevens wilt, bepaalt de rest. Daarom beginnen we hier." Dat kost een halve minuut.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5 | Dezelfde rijen, vier verschillende doelen (zelf ontdekt) | Nog geen namen |
| 1 | 7 | Gegevens zijn losse feiten, informatie beantwoordt een vraag | Hoe gegevens opgeslagen worden |
| 2 | 9, 10 | Vier doelen: bewaren, terugvinden, samenvatten, besturen | Doelen als versturen en delen over een netwerk |
| 3 | 12 | Eén situatie heeft meer doelen, elke zin hoort bij één doel | Een situatie opdelen in dingen (dat is C2.1) |

**Ontdekken (slide 4 en 5, 8 minuten).**

1. De klas leest de acht rijen (werkblad opdracht 1, dezelfde rijen staan op de slide). Ik lees de vier vragen voor.
2. In tweetallen: 3 minuten. Schrijf bij elke persoon één werkwoord: wat doet die persoon met de rijen? Dit is de voorspelling: de klas schrijft eerst, ik laat daarna pas zien.
3. Ik klik per persoon. Eerst vraag ik wat ze opschreven, dan onthul ik het antwoord. De gele rijen zijn de rijen die iemand nodig heeft. Noor heeft één rij nodig, de beheerder en de boekhouder allemaal, de kassa de rijen met kaas.
4. Een leerling zegt in eigen woorden wat de vier mensen verschillend deden. Dan slide 5.

Waarop de klas let: welke gele rijen heeft elke persoon nodig, en wat doet die persoon met die rijen? Wie verklaart: een leerling, met de zin "de rijen blijven gelijk, maar wat de persoon wil is anders".

**Verbinding:** de kantinerijen op slide 4 zijn dezelfde soort rijen als de kassabonnen van de opener (slide 2), maar nu uit de leefwereld van de leerling: van code naar de kantine. Op slide 12 komt de muziekapp uit hun eigen telefoon terug.

Ik zeg tot slide 6 niets over "doelen". Vragen die helpen: "Heeft de beheerder alle rijen nodig? En Noor?" "Wat is anders aan de kassa?" (die doet iets zonder dat een mens kijkt).

De rijen kloppen: acht verkopen, totaal 14,30, kaas drie keer, de rijen met kaas zijn rij 1, 3 en 6.

## Voordoen (hardop denken)

**Slide 10, 3 minuten.** De thermostaat. Elke situatie ontleed ik met dezelfde drie vragen, zodat de leerlingen het patroon horen:

1. "Wat zijn de gegevens?"
2. "Wat gebeurt er met de gegevens?"
3. "Wat wil iemand ermee?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst de gegevens. Ik zoek de feiten in de zin: 17 graden gemeten en 20 graden ingesteld. Dat zijn twee losse getallen." |
| 2 | "Wat gebeurt er mee? De thermostaat zet ze naast elkaar: 17 is lager dan 20." |
| 3 | "Wat wil iemand ermee? Niemand kijkt: de uitkomst zet de verwarming aan. Het gegeven laat iets gebeuren, dus besturen. Bewaren? Alleen als hij het opslaat. Dat staat er niet, dus nee. Ik kies het doel dat in de zin gebeurt, niet een doel dat ik erbij kan bedenken." |

Vanaf de muziekapp (slide 12) laat ik de klas de vraag zeggen: "Welk werkwoord zit erin?" Bij elke zin: opgeslagen of blijft bestaan is bewaren; zoeken van één rij is terugvinden; tellen of vergelijken is samenvatten; iets dat vanzelf gebeurt is besturen.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk geldt: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke regel is informatie voor Noor (zij wil weten wat ze om 10:15 kocht)? | B (Thee, 1,20) | 1 | Nog een voorbeeld: de beheerder krijgt "Kaas: 3 keer" uit de acht rijen |
| 2 | 11 | Een app toont je stappen per week. Welk doel? | D (samenvatten) | 2 | Nog één situatie hardop met de drie vragen |
| 3 | 13 | Drie zinnen over een fietsenstalling: schrijf drie doelwoorden | bewaren, samenvatten, besturen | 3 | Zin voor zin hardop, met het werkwoord |
| 4 | 14 | Opdracht 2 c en d: doelwoord op het wisbordje | samenvatten, besturen | 2 en 3 | Eerst c en d klassikaal, dan pas zelfstandig |

Wat de foute antwoorden betekenen:

- Moment 1, A of C: de leerling ziet een los gegeven als informatie. Vraag: "Wat weet Noor na dit antwoord dat ze eerst niet wist?"
- Moment 1, D: de leerling denkt dat meer gegevens meer informatie is. Informatie hoort bij de vraag.
- Moment 2, A: de leerling kiest het doel dat er op de achtergrond ook is. Vraag: "Waar gaat de zin over, het opslaan of het tonen van het totaal?"
- Moment 2, C: de leerling denkt dat het tonen van een totaal iets in gang zet. Vraag: "Gebeurt er iets zonder dat een mens kijkt?"
- Moment 2, B: de leerling verwart een totaal met het opzoeken van één dag.
- Moment 3, zin 2 "terugvinden": zelfde verwarring. Vraag: "Zoekt de app één rit of telt hij ze allemaal?"
- Moment 3, zin 3 "bewaren": de leerling ziet de actie niet. Vraag: "Wie opent het hek?"

**Begeleide inoefening (slide 14, 5 minuten), werkblad opdracht 2.** Vier zinnen, bij elke zin het doel.

- Ik doe a ("De bieb bewaart wie welk boek leent"): ik zeg de drie vragen hardop, doel bewaren.
- Wij doen b ("Je zoekt het chatbericht van gisteren"): de klas zegt de drie vragen mee, doel terugvinden.
- Jij doet c ("De app toont je uren per week") en d ("Het zonnescherm sluit bij harde wind") alleen. Daarna wisbordje, twee woorden, tegelijk omhoog.

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als moment 4 goed ging. Ging het niet goed, doe dan eerst c en d klassikaal en kort het zelfstandig werken in.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 3 en 4; vwo opdracht 3 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat niet af is, is huiswerk.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | Gegevens of informatie: vijf regels beoordelen, en één maken | 4 | in de les | in de les |
| 4 | vastzetting | Fietsenstalling: vier vragen, bij elke vraag het doel en het antwoord | 5 | in de les | huiswerk |
| 5 | verdieping | Thermostaat als kring: a tot en met c in de les, d huiswerk | 7 | extra | a tot en met c in de les, d huiswerk |
| 6 | synthese | Zoek in je eigen telefoon of een app alle vier de doelen | 8 | extra | extra |

Er is geen computer nodig. Havo: 3 en 4 zijn 9 minuten, de rest van de tijd is controleren en opdracht 6 beginnen. Vwo: 3 (4 min) en 5a tot en met 5c (7 min) zijn 11 minuten. Wat niet af is, is huiswerk.

Wie bij moment 4 fout had, werkt de eerste minuten met mij aan opdracht 3a tot en met 3c (de makkelijkste opdracht) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Welke vraag beantwoordt deze regel?", bij opdracht 4 "Hoe controleer je dat?".

**Huiswerk:** havo ongeveer 10 minuten (opdracht 6 afmaken), vwo ongeveer 15 minuten (opdracht 4 en 5d).

## Afsluiting (exit-ticket)

**Slide 16, 5 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat is het verschil tussen gegevens en informatie? (doel 1)
2. Welk doel: "De kantine telt de verkochte broodjes"? (doel 2, antwoord: samenvatten)
3. Noem bij een fietsenverhuur twee doelen, met bij elk doel een gegeven. (doel 3)

Goede antwoorden bij vraag 3: bewaren (wie fiets 14 leende, en wanneer), terugvinden (waar staat fiets 14, of wie heeft fiets 14 nu), samenvatten (hoeveel fietsen zijn er deze week uitgeleend), besturen (de fiets laat zich pas ontgrendelen als de leerling is ingeschreven).

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … % (bijvoorbeeld "gegevens zijn getallen"). Vraag 2: samenvatten … %, anders … %. Vraag 3: twee doelen met een gegeven … %, één doel … %, fout … %. Is bij een vraag minder dan 80% goed, dan begin ik de volgende les met één extra voorbeeld hardop bij dat doel, voordat ik verder ga.

Slide 17 is de vooruitblik: vandaag kregen jullie de gegevens kant en klaar. In C2.1 moet je ze zelf vinden in een verhaal.

## Differentiatie havo/vwo

- **Havo:** opdracht 3 en 4. Het verschil tussen gegevens en informatie met voorbeelden, en de vier doelen herkennen.
- **Vwo:** opdracht 3 en 5. In opdracht 5 zien ze dat de vier doelen vaak een kring vormen: meten, vergelijken, handelen, en het resultaat van de handeling wordt weer een nieuw gegeven (terugkoppeling). Ze redeneren ook dat dezelfde gegevens voor een bewoner en voor een energiebedrijf verschillende informatie opleveren.
- **Sneller klaar (beide):** opdracht 6, in een eigen app de vier doelen vinden.
- **Meer steun nodig:** bij opdracht 3 alleen a tot en met c; bij opdracht 4 de eerste twee vragen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Gegevens | gegevens | Losse feiten, zonder vraag | `10:15  thee  1,20` | "Noor kocht om 10:15 thee." |
| Informatie | informatie | Gegevens die een vraag van iemand beantwoorden | "Noor kocht om 10:15 thee voor 1,20." | De losse rij `10:15  thee  1,20` |
| Doel | doel | Waarvoor je gegevens verwerkt: bewaren, terugvinden, samenvatten of besturen | Samenvatten: de kantine telt de broodjes | De gegevens zelf, zoals 17 graden |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Informatie is hetzelfde als gegevens | Antwoord A of C bij moment 1, of een leerling die "10:15" informatie noemt | Slide 7: eerst de rij, dan de vraag van Noor | "Welke vraag beantwoordt het?" Zonder vraag is het een gegeven | Hypothese |
| Meer gegevens is meer informatie | Antwoord D bij moment 1 | Elke keer de vraag van iemand noemen | Informatie hoort bij de vraag van iemand | Hypothese |
| Verwerken is altijd rekenen | Opdracht 2 a en b: de leerling noemt bewaren of terugvinden geen verwerking | Op slide 9 alle vier de doelen als verwerking noemen | Verwerken is alles wat je met gegevens doet, ook bewaren | Hypothese |
| Een situatie heeft één doel | Exit-ticket vraag 3: twee keer hetzelfde doel | Slide 12: de muziekapp met vier zinnen | Muziekapp: elke zin een eigen doel | Hypothese |
| Besturen is alleen voor robots | Opdracht 2 d (zonnescherm) en moment 3, zin 3 (hek) | De thermostaat op slide 10 | Het gegeven zet iets in gang zonder dat een mens kijkt | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Geen computer nodig.
- Alle namen, tijden en prijzen zijn verzonnen. Slide 4 gebruikt het onderdeel `KantineDoelen` (dient doel 2: de klas ziet dat dezelfde rijen verschillende doelen hebben): elke klik onthult één persoon. De rijen staan ook op het werkblad.
- Het onderdeel `Ontleed` (slide 10 en 12) dient doel 2 en 3: het toont de drie vragen en het doel bij elke zin.
- Er staat geen foutmelding in deze les; er is dus geen verschil tussen Python-versies.
