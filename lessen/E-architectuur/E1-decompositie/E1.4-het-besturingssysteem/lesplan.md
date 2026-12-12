# Lesplan E1.4: Het besturingssysteem

| | |
| --- | --- |
| **Code** | E1.4 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de lagen fysiek, logisch en toepassing, hun componenten en de interactie daartussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.3 Ophalen en uitvoeren: de processor stap voor stap |
| **Volgende les** | E1.5 Van broncode naar machinecode |
| **Voorkennis** | de drie lagen fysieke laag, logische laag en toepassingslaag (E1.1), processor en geheugen (E1.2), ophalen, decoderen en uitvoeren van één instructie tegelijk (E1.3) |

**Aansluiting op E1.1 tot en met E1.3.** E1.1 heeft de drie lagen vastgelegd (fysieke laag, logische laag, toepassingslaag) en laat Opslaan in Word al één keer door de lagen gaan, met het besturingssysteem in de logische laag. Slide 12 herhaalt dat pad met een foto-app; nieuw is hier waaróm de app niet zelf bij de schijf mag en wat het besturingssysteem onderweg controleert. E1.2 leverde processor, werkgeheugen en opslag; E1.3 de cyclus ophalen, decoderen, uitvoeren, steeds één instructie tegelijk. E1.3 eindigt met de vraag wie het delen van processor en geheugen regelt: dat is de opening van deze les. De woorden proces, scheduler en stuurprogramma gebruik ik in de les niet; "proces" komt alleen in het huiswerk (opdracht 4 en 6) en wordt daar uitgelegd.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in eigen woorden **uitleggen** hoe één processor toch veel programma's tegelijk lijkt te draaien (begrijpen). Je laat het zien door op te schrijven dat de processor razendsnel van beurt wisselt;
2. de vier taken van het besturingssysteem **noemen** (processor verdelen, geheugen verdelen, bestanden beheren, apparaten aansturen) (onthouden). Je laat het zien door er drie op te schrijven. Bij een situatie de juiste taak aanwijzen oefenen we in de les (controle 3 en opdracht 1);
3. **aanwijzen** in welke laag het besturingssysteem werkt en welke laag erboven en eronder zit, bij het opslaan van een foto (begrijpen). Je laat het zien door de drie lagen te noemen.

Waarom dit ertoe doet: elk programma dat je draait, vraagt het besturingssysteem om hulp. Wie dat snapt, snapt ook waarom één app kan vastlopen zonder dat de hele computer stopt, en waarom een programma niet zomaar bij je schijf of printer mag.

De doelen komen op slide 7, na het rollenspel. Dat is een bewuste keuze: de leerlingen ontdekken beurten en eigen vakjes eerst zelf, daarna geef ik het een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over één instructie tegelijk | Schrijft een letter, houdt het bordje omhoog |
| 0:04 | Ontdekken, ronde 1 | 3 | Regelt het rollenspel zonder beheerder | Zes tot zeven leerlingen spelen, de rest kijkt en noteert wat misgaat |
| 0:07 | Ontdekken, ronde 2 | 4 | Geeft de beheerderskaart | Speelt met een beheerder |
| 0:11 | Ontdekken, nabespreking en naam | 5, 6 | Laat de klas benoemen wat de beheerder deed, noemt het besturingssysteem | Zegt wat de beheerder deed |
| 0:13 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1: beurten | 8, 9 | Laat de beurten voorspellen en afspelen | Voorspelt, antwoordt op controle 1 |
| 0:18 | Uitleg stap 2: eigen geheugen | 10, 11 | Laat zien wat het besturingssysteem doet bij een overtreding | Voorspelt, antwoordt op controle 2 |
| 0:21 | Voordoen en stap 3: vraag het besturingssysteem | 12 | Denkt hardop bij "Opslaan", benoemt de lagen | Kijkt, voorspelt, zegt de laag |
| 0:26 | Samenvatting en controle | 13, 14, 15 | Zet de vier taken op een rij, twee wisbordvragen | Antwoordt op controle 3 en 4 |
| 0:29 | Uitleg: het DBMS in de logische laag | 16 | Laat een vraag van een app via het DBMS naar de bestanden gaan | Zegt in welke laag het DBMS zit |
| 0:31 | Begeleide inoefening | 17 | Ik doe, wij doen, jij doet met situaties | Werkblad opdracht 1, controle 5 |
| 0:37 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 5 minuten, waarin de klas voorspelt en per klik de laag noemt.

Tijden bij elkaar: 4 + 9 + 1 + 4 + 3 + 8 + 2 + 6 + 9 + 4 = 50 minuten.

Loopt de les uit: kort het zelfstandig werken in tot 8 minuten en maak opdracht 3 huiswerk (extra huiswerk: ongeveer 4 minuten). Laat slide 13 staan: controle 3 en doel 2 steunen erop. Sla het exit-ticket nooit over. Is de klas groot en duurt het rollenspel te lang, laat ronde 1 dan na twee minuten stoppen: het gaat om de chaos, niet om het einde.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit E1.3: hoeveel instructies voert één processor op hetzelfde moment uit? Iedereen schrijft een letter op het wisbordje en houdt het op mijn teken tegelijk omhoog.

- Goed antwoord: A (één).
- Wie B kiest (zoveel als er programma's open staan), denkt dat de processor per programma werkt. Dat is de misvatting die deze les rechtzet; ik zeg dat nu nog niet.
- Wie C of D kiest, weet het uit E1.3 niet meer: één ophaal-decodeer-uitvoercyclus laten navertellen.
- Na de klik: "Ik heb nu muziek, chat en een spel open. Hoe kan dat dan allemaal tegelijk?" Ik laat de vraag hangen; het rollenspel is het antwoord.
- Tweede vraag, mondeling, uit D1.7 (een eerdere unit): "Wat doe je als je programma in een oneindige lus blijft hangen?" Je stopt het met de stopknop. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Daarna: "Waarom stopt dan niet de hele computer?" Dat laat ik hangen tot slide 11.
- Was minder dan 80% goed bij vraag 2 van het exit-ticket van E1.3 (LAAD, TEL, BEWAAR), dan leg ik de drie stappen in één minuut opnieuw uit en laat ik de klas één opdracht uitvoeren: cel 0 LAAD 5, cel 1 BEWAAR 6, cel 2 STOP, cel 5 bevat 4. Wat komt er in cel 6? 4.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Er is een beheerder nodig die beurten en vakjes verdeelt (zelf ontdekt, daarna de naam) | Geen termen als proces of scheduler |
| 1 | 8 | De processor geeft programma's om de beurt een korte beurt | Geen prioriteiten, geen kernen in detail |
| 2 | 10 | Elk programma krijgt eigen geheugen en mag niet bij dat van een ander | Geen virtueel geheugen, geen "hoeveel geheugen" |
| 3 | 12 | Een programma vraagt het besturingssysteem om bij bestanden en apparaten te komen; de lagen | Geen stuurprogramma's in detail, geen bestandssysteemstructuur |

**Ontdekken (slide 3 tot en met 6, 9 minuten).** Het rollenspel. Het is een spel met papier en een bord, geen computer.

1. Op het bord een raster van 12 vakjes (3 rijen van 4), genummerd 1 tot en met 12. Dat is het geheugen.
2. Zes leerlingen naar voren: **processor** (met een stift, de enige die op het bord mag schrijven), vier **programma's** (Muziek, Chat, Spel, Tekst) en een **waarnemer** die turft hoeveel stappen er lukken. De klas kijkt mee en noteert wat misgaat.
3. **Ronde 1 (3 minuten).** Elk programma heeft een kaartje met drie stappen en wil de eigen letter in drie vakjes zetten. De kaartjes overlappen met opzet (zie Materiaal). De programma's roepen hun stap tegelijk naar de processor. De processor voert één stap tegelijk uit, die hij zelf kiest. Ik grijp niet in. Verwachte uitkomst: vakjes 2 tot en met 5 worden overschreven, geen programma is zeker van zijn gegevens, niemand weet wie eerst mag.
4. Vraag: "Wat staat er nu in vakje 3? Van wie was dat?"
5. **Ronde 2 (4 minuten).** Bord schoon. Een zevende leerling is de **beheerder** en krijgt de beheerderskaart: (1) geef om de beurt één stap vrij, in de volgorde Muziek, Chat, Spel, Tekst; (2) wijs elk programma eigen vakjes aan; (3) schrijft iemand buiten zijn eigen vakjes, stop dat programma. De kaartjes van ronde 2 zeggen "mijn eerste, tweede, derde vakje". Het kaartje van Spel heeft in stap 2 stiekem "vakje 5", dat van Chat is.
6. **Nabespreking (slide 5, 2 minuten).** "Wat deed de beheerder?" Op het bord: beurten verdelen, eigen vakjes geven, een programma dat fout schrijft stoppen. Dan slide 6: zo'n beheerder heet het besturingssysteem.

**Verbinding:** op slide 12 koppel ik het pad van de foto-app aan Opslaan in Word uit E1.1 (vorige les naar deze les) en aan Spel in ronde 2: "Waarom mag de app dat niet zelf?"

Ik zeg tot slide 6 niets over processen, beurten of geheugenbeheer. Vragen die helpen: "Waarom mocht Muziek niet meteen drie stappen achter elkaar?", "Wat gebeurde er met Spel, en merkte Chat daar iets van?"

## Voordoen (hardop denken)

**Slide 12, 5 minuten.** De vraag: wat gebeurt er als je in een foto-app op Opslaan drukt? Eén klik per denkstap. Ik zeg bij elke klik dezelfde vraag: "Welke laag is aan de beurt, en wat vraagt hij aan de laag eronder?"

Voor klik 1 laat ik de klas voorspellen: mag de app zelf bij de schijf? (duim omhoog of omlaag). Ik zeg waar ze op moet letten: welke laag aan de beurt is. Na klik 5 verklaart een leerling, gekozen met een naamstokje, waarom de app niet zelf bij de schijf mag; een tweede leerling zegt het in eigen woorden na. Ook bij slide 8 (beurten) voorspelt de klas eerst wie na Muziek aan de beurt is, en bij slide 10 wat het besturingssysteem doet als Spel in vakjes van Chat schrijft; een leerling verklaart telkens het verschil.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "De foto-app wil foto.jpg bewaren. Dat is de toepassingslaag: het programma dat ik zelf gebruik. Maar de app mag niet zelf bij de schijf. Hij vraagt het besturingssysteem." |
| 2 | "Het besturingssysteem zit in de logische laag. Het kijkt eerst: mag dit programma schrijven, is er plek, in welke map moet het? Dat is de taak bestanden beheren." |
| 3 | "Pas als alles klopt, geeft het besturingssysteem de opdracht aan de opslag zelf: schrijf dit op blok 120. De opslag is de fysieke laag." |
| 4 | "De opslag meldt: klaar. Het besturingssysteem noteert waar de foto staat, zodat hij hem straks terugvindt." |
| 5 | "Het besturingssysteem meldt aan de app: gelukt. Jij ziet Opgeslagen. Alles wat je niet zag, deed het besturingssysteem voor de app." |

Na klik 5: "Waarom mag de app dat niet zelf? Twee redenen: elke app zou elke schijf en printer moeten kennen, en twee apps zouden elkaars bestanden kunnen overschrijven. Net als Spel in ronde 2." Dat verbindt de ronde met de lagen.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Spel en muziek lopen tegelijk op één processor. Wat gebeurt er echt? | B (de processor wisselt razendsnel van beurt) | 1 | Slide 8 nog een keer, klik 1 tot 3; de klas zegt bij elke klik wie de processor heeft en wie wacht |
| 2 | 11 | Spel schrijft in vakjes van Chat. Wat doet het besturingssysteem? | C (weigert en stopt Spel) | 2 | Ronde 2 met drie zinnen navertellen |
| 3 | 14 | Je sluit een beamer aan en er komt beeld. Welke taak? | D (apparaten aansturen) | 2 | Slide 13: bij elke taak één eigen voorbeeld laten bedenken |
| 4 | 15 | In welke laag werkt het besturingssysteem? | B (logische laag) | 3 | Slide 12 nog een keer, alleen de lagen benoemen |
| 5 | 17 | Situatie 4 (usb-stick): welke taak? | Apparaten | 2 | Situatie 4 hardop met de klas doen en één extra situatie bedenken |

**Begeleide inoefening (slide 17, 6 minuten), werkblad opdracht 1.**

- Ik doe situatie a: "Twee programma's, één processor: dat gaat over beurten. Dus processor."
- Wij doen b en c: de klas zegt voor, ik schrijf.
- Jij doet d op het wisbordje; daarna klik ik het antwoord. Wie klaar is, begint aan e en f.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: de leerling denkt dat één processor echt twee dingen tegelijk doet. Terug naar de beurten.
- Moment 1, antwoord C: verwart processor en geheugen (E1.2).
- Moment 1, antwoord D: ziet dat er steeds één werkt, maar mist hoe snel het wisselen gaat. Noem dat een beurt enkele milliseconden duurt.
- Moment 2, antwoord A of B: ziet het besturingssysteem niet als bewaker. Terug naar de beheerder die Spel stopte.
- Moment 2, antwoord D: denkt dat één fout alles stillegt. Alleen een fout in het besturingssysteem zelf doet dat.
- Moment 3, antwoord A: kent de vier taken nog niet uit het hoofd. Slide 13 nog een keer.
- Moment 3, antwoord B of C: kijkt naar wat er op het scherm komt in plaats van naar wat er wordt aangesloten.
- Moment 4, antwoord A: denkt dat het besturingssysteem hardware is. Het is software die hardware beheert.
- Moment 4, antwoord C: verwart het met de apps die de leerling zelf gebruikt.

**Het DBMS (slide 16, 2 minuten).** Aansluiting op het examenprogramma (SLO-handreiking, E1): de logische laag bevat het besturingssysteem, talen en compilers, het DBMS en het netwerk. Dit besturingssysteem is het eerste, de vertalers komen in E1.5, het netwerk in E1.6 tot en met E1.9. Slide 16 laat het DBMS (database management system) zien als het programma tussen een app en de gegevensbestanden: de app stelt zijn vraag in SQL, het DBMS controleert, zoekt in de bestanden (met hulp van het besturingssysteem) en geeft het antwoord. Een tweede app gebruikt hetzelfde DBMS. Controle, mondeling: "In welke laag zit het DBMS?" (logische laag). De tijd gaat van het zelfstandig werken af (11 naar 9 minuten). Onderdeel: component `DbmsReis.vue` (nieuw, met een eigen pagina op /vis/). SQL zelf leren valt buiten deze les (domein C).

## Zelfstandig werken

**Slide 18, 9 minuten.** Begin pas als moment 4 en 5 goed gingen. Anders eerst opdracht 1e en 1f klassikaal doen en het zelfstandig werken inkorten tot 8 minuten. Er is geen computer nodig; wie klaar is, begint aan de huiswerkopdrachten.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 1e, 1f, 2 en 3; vwo opdracht 2, 3 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 4 en 6 doe je thuis.
- Klaar: begin aan opdracht 4.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1e, 1f | vastzetting | Nog twee situaties koppelen aan een taak | in de les | overslaan | 2 |
| 2 | vastzetting | De beurten uitschrijven voor drie programma's | in de les | in de les | havo 4, vwo 3 |
| 3 | verdieping | Een liedje afspelen door de drie lagen | in de les | in de les | havo 4, vwo 3 |
| 4 | verdieping | Taakbeheer of Activiteitenweergave bekijken | huiswerk | huiswerk | 8 (thuis) |
| 5 | verdieping | Beurtlengte: wat kost wisselen? (rekenwerk) | extra | in de les | 5 |
| 6 | synthese | Python: `os.getpid()` en `os.cpu_count()` | extra | huiswerk | 10 (thuis) |

Telt per route: havo 2 + 4 + 4 = 10 minuten (1 minuut ruimte voor uitdelen en pennen pakken); vwo 3 + 3 + 5 = 11 minuten.

Wie bij moment 4 of 5 onder de 80% zat, werkt de eerste minuten met mij aan opdracht 1e en 1f (de makkelijkste) en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Wat is je volgende stap?", bij opdracht 3 "Hoe controleer je dat?".

**Huiswerk:** havo opdracht 4 (ongeveer 8 minuten), vwo opdracht 4 en 6 (ongeveer 18 minuten). Opdracht 5 is voor de havo-leerling die klaar is extra.

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten, slide 20 de vooruitblik.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Je typt terwijl muziek speelt, op één processor. Hoe kan dat? (doel 1)
2. Noem drie taken van het besturingssysteem. (doel 2)
3. In welke laag werkt het besturingssysteem, en welke laag zit erboven en eronder? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 1 en noteer ik per antwoord het percentage. Vraag 1: goed (de processor wisselt van beurt) … %, "twee dingen tegelijk" … %, anders … %. Vraag 2 en 3: goed … %, fout … %. Is bij vraag 1 minder dan 80% goed, dan begin ik E1.5 met één minuut extra over de beurten (zie E1.5, Voorkennis activeren).

Slide 20 is de vooruitblik: de processor begrijpt alleen machinecode, jouw Python-programma is dat niet. Wie vertaalt? E1.5 gaat daar over.

## Differentiatie havo/vwo

- **Havo:** de vier taken herkennen en het pad door de lagen volgen. Opdracht 2 en 3 zijn de kern; opdracht 5 is extra voor wie klaar is.
- **Vwo:** opdracht 5 rekent met de kosten van wisselen en laat zien dat de beurtlengte een afweging is: te lang is traag voor de gebruiker, te kort verspilt tijd aan wisselen. Ook de vraag wat meerdere kernen veranderen (elke kern doet één ding tegelijk, maar er zijn nog altijd meer programma's dan kernen).
- **Sneller klaar (beide):** opdracht 6, Python laten tonen dat elk programma een eigen procesnummer heeft.
- **Meer steun nodig:** opdracht 1 en 2 met de beurten op de slide ernaast; begin met 1e en 1f.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| De beheerder van de computer | besturingssysteem | Software die beurten, geheugen, bestanden en apparaten beheert | Windows, Android, Linux | Word of Chat |
| Een stukje rekentijd | beurt | De tijd dat één programma de processor heeft | Muziek heeft beurt 1 | Het hele programma |
| Wat het besturingssysteem doet | taak | Eén van de vier dingen die het besturingssysteem regelt | Geheugen verdelen | Een app starten |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Meer programma's open betekent meer processors aan het werk | Antwoord B bij de ophaalvraag, A bij moment 1 | Eerst laten voorspellen wie na Muziek aan de beurt is (slide 8) | Slide 8: één blok per beurt | Hypothese |
| Het besturingssysteem is hardware | Antwoord A bij moment 4 | Bij elke klik van slide 12 de laag laten noemen | Slide 12: de opslag is de fysieke laag, het besturingssysteem beslist wat er naartoe gaat | Hypothese |
| Elk programma werkt rechtstreeks met schijf en printer | Voorspelling bij slide 12 is "ja" | Ronde 1 zonder beheerder laten spelen | Wat zou er gebeuren als twee apps tegelijk naar dezelfde plek schrijven? (ronde 1) | Hypothese |
| Een crash van één app stopt de hele computer | Antwoord D bij moment 2 | Eerst laten voorspellen wat er met Spel gebeurt (slide 10) | Slide 10, klik 4: Chat is ongedeerd | Hypothese |
| Windows is het besturingssysteem | Een leerling noemt alleen Windows als voorbeeld | Bij elk voorbeeld meer dan één systeem noemen | Noem ook Linux, macOS, Android en iOS: een telefoon heeft er ook een | Hypothese |
| Meerdere kernen betekent dat alles tegelijk kan | Vraag in de les of bij vwo-opdracht 5 | Zeggen dat elke kern één ding tegelijk doet | Per kern één ding tegelijk; er zijn altijd meer programma's dan kernen | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- E1.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. De wisbordjes dienen de controlemomenten bij doel 1, 2 en 3.
- Een bord met een raster van 12 genummerde vakjes (3 rijen van 4), een stift voor de processor.
- Spelkaartjes (doel 1: de leerlingen ontdekken beurten en eigen vakjes). Afdrukken of op papier schrijven:

| Kaartje | Ronde 1 | Ronde 2 |
| --- | --- | --- |
| Muziek (M) | Zet M in vakje 1, daarna 2, daarna 3 | Zet M in mijn 1e, 2e en 3e vakje |
| Chat (C) | Zet C in vakje 2, daarna 3, daarna 4 | Zet C in mijn 1e, 2e en 3e vakje |
| Spel (S) | Zet S in vakje 3, daarna 4, daarna 5 | Stap 1: mijn 1e vakje. Stap 2: **vakje 5** (dat is van Chat). Stap 3: mijn 3e vakje |
| Tekst (T) | Zet T in vakje 4, daarna 5, daarna 6 | Zet T in mijn 1e, 2e en 3e vakje |
| Beheerder | niet aanwezig | (1) Geef om de beurt één stap vrij: Muziek, Chat, Spel, Tekst. (2) Wijs elk programma eigen vakjes aan: Muziek 1 tot 3, Chat 4 tot 6, Spel 7 tot 9, Tekst 10 tot 12. (3) Schrijft iemand in een vakje dat niet van hem is? Stop dat programma. |

- Feitelijke bronnen voor docent: de duur van één beurt ("enkele tot tientallen milliseconden") is een ordegrootte die per besturingssysteem verschilt (bron: Linux Kernel Documentation, EEVDF Scheduler (docs.kernel.org); Microsoft Learn, Scheduling (learn.microsoft.com), https://docs.kernel.org/scheduler/sched-eevdf.html, geraadpleegd 2026-12-08). Ik noem alleen "enkele milliseconden" en "honderden keren per seconde" als ruwe schatting.
- Taakbeheer voor opdracht 4: Windows `Ctrl+Shift+Esc`, macOS Activiteitenweergave (in Spotlight), Chromebook `Zoeken+Esc`. Op schoolcomputers kan dit geblokkeerd zijn: dan doen leerlingen het thuis, of de docent laat het één keer zien.
- Voor opdracht 6: Python 3 (elke versie vanaf 3.8). Er staan geen foutmeldingen in deze les, dus verschillen tussen Python-versies spelen niet.
- Slide 9, 11 en 12 zijn click-driven (`<Beurten>`, `<Vakken>`, `<Keten>`): klik in het venster dat de klas ziet; terug en springen werkt.
