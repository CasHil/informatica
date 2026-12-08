# Lesplan I2.1: Regels schrijven of laten leren

| | |
| --- | --- |
| **Code** | I2.1 |
| **Domein** | I Cognitive computing, subdomein I2 Kenmerken |
| **Eindtermen** | I2 (kenmerken van cognitive-computingsystemen en het verschil met traditionele artefacten) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I1.2 Waarnemen, leren, redeneren, handelen |
| **Volgende les** | I2.2 Leren van voorbeelden: een lijn door punten |
| **Voorkennis** | de vier processen, vooral leren (I1.2); programma met vaste regels tegenover AI (I1.1); dictionaries met `get` en een standaardwaarde (D1.16); lijst van dictionaries (D1.17); `for`-lussen over lijsten (D1.14); functies met return (D1.10, D1.11) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** wat een regel schrijven verschilt van een programma iets laten leren uit voorbeelden (begrijpen). Je laat het zien door het verschil in twee zinnen op te schrijven;
2. woordscores uit een kleine lijst voorbeelden **uitrekenen** (toepassen). Je laat het zien door de score van een woord uit de voorbeelden te berekenen;
3. een bericht **beoordelen** door de scores van zijn woorden op te tellen (toepassen). Je laat het zien door de som en het besluit (spam of niet) op te schrijven.

Waarom dit ertoe doet: bijna elk AI-systeem dat je tegenkomt werkt zo: niet de regels schrijven, maar voorbeelden geven. Dat is het belangrijkste verschil met een traditioneel programma, en daar draait de rest van dit thema om.

De doelen komen op slide 7, na de ontdekking. De leerlingen schrijven eerst zelf een regel en ervaren dat die breekbaar is; het tellen zeggen ze dan zelf. De slide toont per doel het werkwoord en het criterium. Het exit-ticket toetst doel 1 en 2 op hetzelfde niveau; doel 3 wordt bij moment 2 en 4 gecontroleerd.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren en overzicht | 2, 3, 4 | Twee wisbordvragen: leren (I1.2) en dictionary get (D1.16), een mondelinge vraag uit I1.1 en een halve minuut overzicht van de unit | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 5, 6 | Opdracht: één regel schrijven, dan de test op zes nieuwe berichten | Schrijft een regel, telt hoeveel goed, noemt het verdachtste woord |
| 0:13 | Leerdoelen | 7 | Noemt de doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 | 8 | Regel tegenover leren | Zegt wat hij net deed |
| 0:16 | Uitleg stap 2 en controle 1 | 9, 10 | Tien voorbeelden, de scores veranderen per klik | Voorspelt, wisbordje |
| 0:22 | Uitleg stap 3 | 11 | Python: leer en beoordeel | Leest mee |
| 0:24 | Voordoen en controle 2 en 3 | 12, 13, 14, 15 | Een bericht beoordelen, een fout, meer voorbeelden | Rekent mee, wisbordjes |
| 0:32 | Begeleide inoefening | 16 | Opdracht 1: ik doe, wij doen, jij doet | Vult werkblad in |
| 0:37 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 18 | Exit-ticket | Vult briefje in |
| 0:49 | Vooruitblik | 19 | Zegt wat er volgende les komt | Luistert |

Totale tijd: 4 + 9 + 1 + 2 + 6 + 2 + 8 + 5 + 8 + 4 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is slide 11 tot en met 13 (Python, voordoen en de fout): 8 minuten, waarin de klas vanaf klik 3 de scores hardop noemt.

Loopt de les uit: sla de Pythonslide (11) over en laat de herhaling met meer voorbeelden (slide 13, klik 8) vervallen. Kort het zelfstandig werken in: opdracht 3 en 4 worden dan huiswerk. Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2 en 3, 4 minuten.** Twee wisbordvragen, iedereen steekt tegelijk op. Slide 4 (een halve minuut) is het overzicht en valt binnen deze vier minuten.

- Slide 2: welk proces verandert wat een systeem weet? Goed: B (leren). C (redeneren): de leerling verwart wat het weet met wat het ermee besluit. A (waarnemen): de leerling kijkt naar wat binnenkomt.
- Slide 3: wat print `telling["nu"] = telling.get("nu", 0) + 1` en dan hetzelfde met "klik"? Goed: A (`{'nu': 3, 'klik': 1}`). B: de tweede regel gemist. C: `get` met standaardwaarde nog niet begrepen, dus laat zien dat `get("klik", 0)` 0 geeft als het woord er niet staat.

Wie bij slide 3 B of C kiest, kan een dictionary-update nog niet naspelen. Dan loop ik de drie regels samen na met de waarden hardop.

Dit telpatroon heb ik zo nodig: het is de kern van `leer`.

Mondelinge ophaalvraag uit een eerdere unit (I1.1), bij slide 2: "Welke vraag stelden we om te beoordelen of gedrag intelligent is?" Goed: "Wat doet het systeem bij iets nieuws?" Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord in eigen woorden herhalen. Zo leg ik de brug naar de nieuwe berichten van vandaag.

**Slide 4, een halve minuut.** Overzicht van de unit (voorstructurering): wat de unit oplevert en hoe de lessen samenhangen. Ik zeg: "Deze unit gaat over één vraag: hoe leert een computer? Vandaag begin je met woorden tellen. Daarna leert hij met getallen, eerst met een lijn en dan met een netwerk, en daarna kijken we of wat hij leert ook klopt. Aan het eind kijken we naar taalmodellen, naar de grenzen van AI en naar leren door belonen." Ik klik niet.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 5, 6 | Een zelfgeschreven regel is breekbaar; tellen in voorbeelden is een uitweg (zelf ontdekt) | Nog geen scores, geen code |
| 1 | 8 | Twee manieren om gedrag te krijgen: regel of leren uit voorbeelden | Hoe goed het leert (I2.4) |
| 2 | 9 | Een score per woord, uit tien voorbeelden | Kansen, wegen, formules |
| 3 | 11 | `leer` en `beoordeel` als twee functies | Zelf schrijven (opdracht 5) |
| 4 | 12, 13 | Een bericht beoordelen en een fout herstellen met meer voorbeelden | Waarom het misgaat in het algemeen (I2.4) |

**Ontdekken (slide 5 en 6, 9 minuten).**

1. Slide 5: tien voorbeeldberichten, vijf spam en vijf gewoon. Iedereen schrijft in één minuut één regel in de vorm "als het bericht ... bevat, dan spam". Een regel met twee woorden mag, het blijft één regel.
2. Ik lees twee regels voor en vraag: "Klopt je regel bij alle tien?" Het woord gratis staat in spam én in de koffieregel.
3. Slide 6: iedereen past zijn regel toe op zes nieuwe berichten en schrijft op wat zijn regel zegt. Dan klik ik per bericht het goede antwoord. Wisbordje: hoeveel goed? Ik turf. De regel "bevat gratis" heeft 4 van 6.
4. Ik vraag: "Welk woord vinden jullie het verdachtst? Hoe weet je dat?" Antwoord dat ik zoek: "Ik zie het vaak in spam en niet in gewone berichten." Dat is tellen.

**Verbinding:** op slide 9 zeg ik dat de score precies is wat leerlingen bij de kernvraag zeiden ("ik zie het vaak in spam"), en op slide 11 wijs ik aan dat `scores.get(woord, 0) + punt` (regel 6) dezelfde telling is als de balken op slide 9 (van weergave naar weergave).

Ik zeg tot slide 8 niets over leren. Vragen die helpen: "En als spammers een nieuw woord kiezen?", "Wie moet je regel aanpassen?"

## Voordoen (hardop denken)

**Slide 12, 3 minuten.** Bericht "klik hier voor gratis muziek", spam. Eén klik per denkstap. Dit zeg ik:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerste woord: klik. Dat kent het programma: score 3." |
| 2 | "Hier: ook 3." |
| 3 | "Voor: dit stond in een gewoon bericht, score min 1." |
| 4 | "Gratis: 1. Het staat in spam én in de koffieregel, dus netjes in het midden." |
| 5 | "Muziek: dat woord stond nergens in de voorbeelden. Score 0. Het programma weet er niets van." |
| 6 | "Nu optellen: 3 plus 3 min 1 plus 1 plus 0 is 6." |
| 7 | "Groter dan 0, dus: spam." |
| 8 | "En het klopt. Dit bericht stond niet bij de voorbeelden: het programma deed iets nieuws goed." |

**Slide 11 (Python), binnen de twee minuten van uitleg stap 3.** Ik loop de code regel voor regel na en zeg de waarden hardop. Bij het eerste voorbeeld "gratis prijs claim nu" met punt 1: "Regel 4: punt is 1. Regel 6: scores van gratis is get van gratis met standaardwaarde 0, dus 0, plus 1 is 1." Bij `beoordeel`: "Regel 10: totaal is 0. Regel 12: totaal wordt totaal plus de score van het woord, en een onbekend woord geeft 0." Haakt iemand af (een leerling die wegkijkt of een wisbordje dat niet omhoog gaat), dan ga ik terug naar slide 9 en wijs ik aan welk woord in de code `woord` is.

**Slide 13, 3 minuten.** Daarna een fout: "ik ben nu thuis" komt als spam uit (som 2), maar is gewoon. Ik zeg: "Het woord nu stond in de voorbeelden vooral in spam. Wat doen we? Geen regel schrijven. Meer voorbeelden geven." Twee gewone berichten erbij: nu zakt van 3 naar 1, de som wordt -1. Hetzelfde programma, andere voorbeelden, ander gedrag.

## Begeleide inoefening en controle van begrip

Vier controlemomenten met een wisbordje. Iedereen antwoordt tegelijk. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt met een naamstokje. "Zijn er vragen?" is geen controlemoment. Ik ga pas verder als ongeveer 80% het goed heeft. Zit de klas eronder, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Wat is de score van "morgen" na alle tien voorbeelden? | B (-2) | 2 | Slide 9 terug naar klik 6 en 9, "morgen" aanwijzen |
| 2 | 14 | Wat is de score van "kun je morgen even bellen"? | D (-5) | 3 | Per woord op het bord optellen |
| 3 | 15 | Spammers gebruiken "bitcoin". Wat doet het lerende programma? | B (leert het zodra er voorbeelden zijn) | 1 | Slide 8 en 9 opnieuw: "wie schrijft de regel?" |
| 4 | 16 | Wat is de score van "gratis koffie" (opdracht 1)? | 0 | 2 en 3 | Opdracht 1 samen afmaken |

Wat de foute antwoorden betekenen:

- Moment 1, A (2): de leerling telt twee keer maar vergeet dat gewone berichten de score omlaag halen. D (-1): de leerling telt maar één bericht. C (0): leest de balk verkeerd.
- Moment 2, C (5): minnen vergeten. B (0): alleen "je" gezien. A (-1): één woord genomen.
- Moment 3, A: de leerling denkt aan een programma met vaste regels. C: een onbekend woord geeft score 0, geen fout. D: de leerling denkt dat het programma gokt; het kent het woord pas na voorbeelden. Let op: iemand moet die voorbeelden nog labelen.
- Moment 4, 2 of -1: gratis (1) en koffie (-1) opgeteld of één woord genomen. Ook vragen: spam of niet? Grens is "groter dan 0": 0 is geen spam.

**Begeleide inoefening (slide 16, 5 minuten), werkblad opdracht 1.** Vier korte voorbeelden. Ik doe "win" en "gratis" voor op het bord, wij doen "kom" en "morgen" in tweetallen, jij doet "koffie" alleen. Daarna samen "klik hier voor prijs" (3). Dan moment 4.

## Zelfstandig werken

**Slide 17, 8 minuten.** Alleen starten als moment 1 tot 4 goed gingen. Anders eerst opdracht 1 samen afmaken en de tijd inkorten.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 2 en 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo | Tijd |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Scores uit vijf voorbeelden, drie berichten beoordelen | in de les (a en b), c huiswerk | in de les (a en b) | 5 tot 6 min |
| 3 | vastzetting | Waar of niet waar | in de les | overslaan | 2 min |
| 4 | verdieping | Dieper nadenken: dubbele woorden, een spammer die verandert | extra | a in de les, b en c huiswerk | 3 min in de les |
| 5 | synthese | Het programma op de computer | huiswerk | huiswerk | 20 min (inclusief opstarten) |

Huiswerk: havo ongeveer 20 minuten (opdracht 2c en 5), vwo ongeveer 30 minuten (opdracht 4b, 4c en 5). Wie bij een controlemoment onder de balk zat, werkt de eerste minuten met mij aan opdracht 1 en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?", bij opdracht 4 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat is het verschil tussen een regel en leren? (doel 1)
2. Wat is de score van een woord dat in drie spamberichten en in één gewoon bericht staat? (doel 2, antwoord: 2)
3. Waarom geeft een ander lijstje voorbeelden ander gedrag? (doel 1 en 3)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: 2 … %, 4 … %, 3 … %, anders … %. Vraag 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 3, dan begin ik I2.2 met de vraag "wat verandert er als de voorbeelden veranderen?".

Slide 19 is de vooruitblik (de scores zijn wat het programma leert; vanaf I2.2 heten zulke getallen knoppen): bij woorden telden we. Hoe leert een programma bij getallen, bijvoorbeeld de prijs van een tweedehandsfiets? Een lijn door punten (I2.2).

## Differentiatie havo/vwo

- **Havo:** scores uit een kleine lijst voorbeelden uitrekenen en berichten beoordelen (opdracht 2), en het verschil tussen regel en leren in eigen woorden (opdracht 3). De Pythoncode wordt gelezen, niet geschreven.
- **Vwo:** opdracht 4: wat een woord dat vaak voorkomt met de score doet, waarom een spammer zowel een regel als het lerende programma te slim af kan zijn, en waarom een grens kiezen na het zien van de antwoorden geen bewijs is.
- **Sneller klaar (beide):** opdracht 5, het programma draaien en eigen berichten testen.
- **Meer steun nodig:** opdracht 1, waar twee scores al zijn voorgedaan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Leren | leren | Het programma haalt zelf de scores uit voorbeelden met het goede antwoord | Gratis krijgt een score uit de tien voorbeeldberichten | Een mens die een regel schrijft |
| Score | score | De som van de punten van een woord over alle voorbeelden | Morgen heeft score -2 | Het aantal berichten |
| Een bericht beoordelen | beoordelen | De scores van de woorden optellen en kijken of de som groter is dan 0 | "klik hier voor gratis muziek" heeft som 6, dus spam | Raden of het bericht spam is |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het programma begrijpt wat spam is | Zegt "het snapt het" | Zeg zelf "het telt", nooit "het weet" of "het begrijpt" | Slide 9: het telt woorden, het begrijpt niets | Hypothese |
| Leren betekent dat het nooit fouten maakt | Antwoord op opdracht 3.3 | De fout op slide 13 niet overslaan | Slide 13: "ik ben nu thuis" gaat fout | Hypothese |
| Onbekend woord geeft een fout of -1 | Antwoord C of D bij moment 3 | Bij "muziek" op slide 12 zeggen: score 0 | `get(woord, 0)` geeft 0 | Hypothese |
| Bij leren hoeft niemand iets te doen | Antwoord B bij moment 3 zonder nuance | Op slide 8 zeggen dat de voorbeelden het goede antwoord erbij hebben | Iemand moet de voorbeelden labelen | Hypothese |
| Een som van 0 is spam | Antwoord bij opdracht 1c | Bij moment 4 vragen: spam of niet? | De grens is "groter dan 0" | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- I2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (de controlemomenten bij doel 1 tot 3), kladpapier, briefjes voor het exit-ticket. Een computer is alleen nodig voor opdracht 5 (huiswerk).
- Alle voorbeelden en berichten zijn verzonnen. De code `leer` en `beoordeel` is uitgevoerd met Python 3 en geeft de scores en sommen uit het deck: nu 3, klik 3, hier 3; de zes nieuwe berichten geven 6, -5, -1, 8, 2 en 3; "ik ben nu thuis" geeft 2 en met twee gewone voorbeelden erbij -1.
- Dit is de eenvoudigste vorm van leren uit voorbeelden: tellen. Echte spamfilters rekenen met kansen (naïeve Bayes). Zeg dat desgevraagd, niet uit jezelf.
- `split()` en een lijst van dictionaries worden hier als bekend verondersteld (D1.17, D1.22 tot D1.25). `split()` is in D1.15 niet behandeld (alleen `upper` en `lower`): zeg bij slide 11 in één zin dat het een tekst in woorden knipt; werkblad opdracht 5 herhaalt dat.
- Er staan geen foutmeldingen in de les (`KeyError` komt alleen als antwoordoptie voor); versieverschillen tussen Python 3.11 en ouder spelen niet.
- Aanname over I1.1 en I1.2: de termen programma met vaste regels, AI en de vier processen (waarnemen, leren, redeneren, handelen) zijn daar geïntroduceerd. Aanname over I2.2: die les introduceert het woord "model" en een lijn door punten; hier gebruik ik "model" niet en zeg ik "wat het programma leert". Aanname over I2.4: die les werkt trainen, testen en het misgaan uit; hier staan alleen de zes nieuwe berichten (zonder die term) en de waarschuwing in opdracht 4c.
- Alle beelden hangen alleen van het kliknummer af, dus terug klikken en springen werkt.
