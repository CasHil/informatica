# Lesplan P.3: Ontwerpen voor je bouwt

| | |
| --- | --- |
| **Code** | P.3 |
| **Domein** | P Eindproject kern, les 3 van 12 |
| **Eindtermen** | A1 (ontwerpen en ontwikkelen: een ontwerp maken met schetsen, gegevens, functies en een architectuur in lagen, voordat er wordt gebouwd) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; les 3 van het eindproject (P.1 tot en met P.12) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | P.2 Eisen opstellen |
| **Volgende les** | P.4 Samenwerken: taken, planning en versiebeheer |
| **Voorkennis** | de eisenlijst uit P.2 (moet-eisen met criteria); een kaart per ding en een lijst van dictionaries (C2.1, D1.16, D1.17); de functiekaart: naam, erin, eruit (D1.19); `print` tegenover `return` (D1.11); bestanden lezen en schrijven met `open` (D1.18); de drie vragen van een interface: wat kan ik hier doen, wat gebeurt er nu, wat als ik iets fout doe (F1.1); de drie lagen fysiek, logisch en toepassing (E1.1) |

**Aanname over de buren.** Ik neem aan dat de groepen een goedgekeurde of nagelezen eisenlijst uit P.2 hebben (vier tot zes moet-eisen met criteria). Mijlpaal 2 beoordeel ik buiten de les. Zonder eisenlijst kan een groep vandaag toch ontwerpen, met de lijst van Noor uit P.2 (zie de antwoorden). Ik neem aan dat E1.1 de drie lagen heeft behandeld en dat de leerlingen weten dat een eigen Python-programma in de toepassingslaag zit. Ik neem aan dat P.4 het ontwerp gebruikt om taken te verdelen en de planning te maken; deze les verdeelt de taken niet, behalve voor de duur van de les ("elk een eigen deel"). Ik beloof voor P.4 niets anders dan dat het ontwerp bestaat.

**Het eindproject in het kort.** Zie het lesplan van P.1. Het beoordelingsmodel staat in de [antwoorden van P.1](../P.1-een-kans-zien/antwoorden.md#beoordeling-eindproject). Deze les is mijlpaal 3 en hoort bij onderdeel 3 (ontwerp, 10 procent, samen).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een functiekaart **schrijven** waar een ander mee kan werken (toepassen): naam, erin, eruit (met het soort) en een voorbeeld met echte waarden. Je laat het zien door een kaart van je eigen product te schrijven waar de buurgroep een aanroep van kan maken;
2. een schets van een scherm **maken** (toepassen) die de drie vragen beantwoordt: wat kan ik hier doen, wat gebeurt er nu, wat als ik iets fout doe. Je laat het zien door bij een schets de ontbrekende vraag aan te wijzen en voor je eigen product op te schrijven wat de gebruiker na een foute invoer ziet;
3. de onderdelen van het eigen product **indelen** in de drie lagen (toepassen) en zeggen welke laag verandert als er iets verandert. Je laat het zien door te zeggen welke laag verandert bij een nieuwe functie en bij een nieuwe laptop.

Waarom dit ertoe doet: drie of vier mensen bouwen straks tegelijk aan één programma. Wie zijn deel schrijft zonder af te spreken wat erin en eruit gaat, ontdekt op de dag van de demo dat de delen niet passen. Een ontwerp is niet iets voor de docent. Het is wat de bouwers elkaar beloven.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de klas heeft dan zelf gezien dat twee goede functies niet bij elkaar passen. De woorden "ontwerp" en "functiekaart als afspraak" komen daarna. De slide toont per doel het werkwoord en het criterium.

**Dit is een projectles en wijkt af van het lesmodel.** Er komt geen nieuwe Python bij. Nieuw is één idee over de werkwijze (een ontwerp is een afspraak tussen bouwers) met drie hulpmiddelen: de functiekaart met voorbeeld, de schets met drie vragen en het lagenplaatje. De groepen werken 13 minuten zelfstandig; het ontwerp wordt thuis afgemaakt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over de structuur van gegevens, wisbordjes, een mondelinge vraag over de lagen | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Laat twee functies koppelen en laat voorspellen | Schrijft werkt, foutmelding of verkeerd antwoord; ziet de foutmelding |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en controle 1 | 7, 8 | De functiekaart met type en voorbeeld, wisbordvraag | Schrijft een letter |
| 0:16 | Uitleg stap 2, voordoen en controle 2 | 9, 10 | Maakt een schets met de drie vragen, wisbordvraag | Zegt de vraag mee, schrijft een letter |
| 0:21 | Uitleg stap 3, voordoen en controle 3 | 11, 12 | Plaatst het product in de drie lagen, wisbordvraag | Zegt in welke laag, schrijft een letter |
| 0:27 | Begeleide inoefening en controle 4 | 13 | Laat een kaart schrijven en ruilen met de buurgroep | Schrijft een kaart, doet een aanroep, schrijft de uitkomst |
| 0:32 | Zelfstandig werken (groep) | 14 | Loopt langs, kijkt naar voorbeelden en passen | Maakt het ontwerp, elk een eigen deel |
| 0:45 | Afsluiting | 15, 16 | Exit-ticket, huiswerk, vooruitblik | Vult briefje in, alleen |

Het langste stuk uitleg achter elkaar is het voordoen van de lagen op slide 11: 4 minuten, met een gok vooraf en vier klikken waarbij de klas meedenkt.

Optelling: 3 + 8 + 1 + 4 + 5 + 6 + 5 + 13 + 5 = 50 minuten (voorkennis, ontdekken, doelen, stap 1 met controle, stap 2 met controle, stap 3 met controle, begeleide inoefening, zelfstandig werken, afsluiting).

Loopt de les uit: slide 3 en de uitleg bij klik 1 van slide 4 gaan sneller en slide 5 vervalt (de zin zeg ik bij klik 3), dat scheelt twee minuten. Daarna gaat de oefening met de buurgroep (slide 13) terug naar 3 minuten: alleen schrijven en ruilen, zonder nabespreken. Het zelfstandig werken krimpt dan naar 12 minuten en het lagenplaatje (blad 8) wordt huiswerk. Controle 1 en 2, het goede voorbeeld bij de functiekaart en het exit-ticket sla ik nooit over: een groep die met kaarten zonder voorbeeld naar huis gaat, heeft de ontdekking van vandaag niet gebruikt.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.16, D1.17 en C2.1: hoe bewaar je 14 spelers met elk een naam en een status? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (een lijst van dictionaries). Eén kaart per speler, een stapel kaarten.
- Wie A (twee losse lijsten) kiest: dat kan, maar zodra één lijst verschuift, klopt niets meer (D1.16).
- Wie C (een dictionary met 28 sleutels) kiest: je kunt dan niet met een lus langs alle spelers.
- Wie D (een lange tekst) kiest: in een tekst kun je niet rekenen.
- Vervolgvraag, mondeling: "Hoe heet zo'n kaart in het vak?" Een dictionary.
- Ophaalvraag uit een eerdere unit, mondeling, uit E1.1: "Welke drie lagen heb je geleerd, van onder naar boven?" Fysiek, logisch, toepassing. Ik wacht minstens drie seconden en kies de leerling met een naamstokje; een tweede leerling zegt het antwoord in eigen woorden na. Wie de lagen niet weet, heeft slide 11 extra nodig: ik zeg de drie namen daar nog eens bij elke klik.

Brugzin: "Dit is de gegevens-stap van het ontwerp. Er komen er drie bij."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Twee goede functies kunnen niet bij elkaar passen als je niet hebt afgesproken wat erin en eruit gaat (zelf ontdekt) | Nog geen naam |
| 1 | 7 | De functiekaart uit D1.19 krijgt het soort (getal, tekst, lijst, niets) en een voorbeeld met echte waarden | Geen typeaanduidingen in Python (`int`), geen docstrings |
| 2 | 9 | Een schets beantwoordt de drie vragen uit F1.1 voor één scherm | Geen kleuren, geen knoppen, geen tekenprogramma |
| 3 | 11 | De onderdelen van het product liggen in de drie lagen, en een laag praat alleen met zijn buren | Geen netwerk, geen server (E1.8, E1.9) |

Bewust niet in deze les:

- **Taken verdelen en plannen.** Dat is P.4. Vandaag verdelen de groepsleden alleen het ontwerpwerk.
- **Code.** Niemand typt vandaag, behalve het voorbeeld in een functiekaart. Een functie die er alleen op papier staat, mag er wel zo uitzien.
- **Een database of een scherm met knoppen.** Het product werkt met tekst en bestanden.
- **Alle mogelijke ontwerpnotaties.** Een schets, een tabel en een tekening zijn genoeg.

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, 1 minuut. "Yara heeft `tel_komers` geschreven, Daan `genoeg_spelers`. Elk werkt los prima. Wat gebeurt er als je ze koppelt? Schrijf op: werkt, foutmelding of verkeerd antwoord." Ik tel hardop.
2. Slide 4, 6 minuten. Klik 1: de functies staan naast elkaar met hun "eruit" en "erin". Yara geeft een tekst ("2 spelers komen") en Daan verwacht een getal. Vraag: "Wie heeft het fout gedaan?" Niemand: ze hebben het nooit afgesproken. Klik 2: de foutmelding. Lees hem samen. Klik 3: de kaart die ze vooraf hadden moeten maken. Yara past één regel aan.
3. Slide 5, 1 minuut. De zin: voor je bouwt, spreek je af hoe de delen passen. Dat heet een ontwerp.

De klas let bij slide 4 op het woord in "erin" en "eruit": tekst of getal. Na klik 2 verklaart een willekeurige leerling waarom de foutmelding komt, en een tweede leerling zegt dat in eigen woorden na. Bij slide 11 let de klas op de pijlen: gaat een pijl naar een buurlaag? Een leerling verklaart waar het bestand staat.

**Verbinding:** op slide 7 zeg ik dat de functiekaart uit D1.19 hier een afspraak tussen bouwers wordt (van een eerdere les naar deze les), en op slide 14 dat elke moet-eis uit P.2 een functie en een kaart krijgt (van vorige les naar deze les).

Vragen die helpen: "Wat had Yara aan Daan moeten laten weten?" en "Op welk woord zat het misverstand?" (getal en tekst).

## Voordoen (hardop denken)

**Slide 7, 2 minuten. De functiekaart.** Vier klikken: naam, erin, eruit, voorbeeld. Ik zeg erbij: "De kaart uit D1.19 had naam, erin, eruit. Er komen twee dingen bij. Bij eruit zeg ik het soort: getal, tekst, lijst, of niets. En ik schrijf een voorbeeld met echte waarden. Met deze kaart kan Daan zijn functie schrijven zonder de code van Yara te lezen."

**Slide 9, 3 minuten. Een schets.** Ik schets Noors scherm en denk hardop, één klik per vraag.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Wat kan ik hier doen? Het menu staat er: 1 reactie invoeren, 2 lijst tonen, 3 stoppen." |
| 2 | "Ik kies 2. Wat gebeurt er nu? Er staat hoeveel er komen, en wat dat betekent: nog 5 nodig. Dat is het antwoord op Noors vraag." |
| 3 | "Wat als ik 7 typ? Er staat niet alleen fout. Er staat dat het niet kan en wat ik wel kan typen." |

**Slide 11, 4 minuten. De lagen.** Voor ik klik vraag ik: "Waar staat het bestand `spelers.txt`?" Ze gokken. Daarna vier klikken. Ik zeg: "Ons programma zit in de toepassingslaag: menu, functies, de lijst met spelers. Het besturingssysteem eronder weet hoe bestanden werken, dat weten wij niet. De laptop zelf is de fysieke laag. Als de functie `bewaar_lijst` het bestand schrijft, praat ons programma niet met de schijf. Het vraagt het besturingssysteem, met `open`. Dat stuurt de schijf aan. Een laag praat alleen met zijn buren." Slotzin: "Als de gebruiker een andere laptop krijgt, veranderen de onderste lagen en blijft onze code hetzelfde. Als wij een functie toevoegen, verandert alleen de bovenste laag."

## Begeleide inoefening en controle van begrip

Vier controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2. Bij moment 1 tot en met 4 ga ik pas verder als ongeveer 80% het goed heeft. Iedereen antwoordt tegelijk op een wisbordje. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgt de actie uit de laatste kolom en een extra opgave van hetzelfde soort voordat de groepen zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke kaart kan Daan gebruiken zonder de code? | C (`tel_komers(spelers)` geeft een getal, bijvoorbeeld 2) | 1 | Terug naar slide 4, klik 3: welk woord maakte het verschil? (getal) |
| 2 | 10 | Je kiest 2 en er gebeurt niets. Welke vraag ontbreekt? | B (wat gebeurt er nu?) | 2 | Nog een voorbeeld: na het invoeren van een naam komt geen bevestiging. Welke vraag? |
| 3 | 12 | De groep voegt een functie toe. Welke laag verandert? | A (de toepassingslaag) | 3 | Nog één: Noor krijgt een andere laptop met een ander besturingssysteem. Welke lagen? (de onderste twee) |
| 4 | 13 | Een aanroep van de functie van de buren, met uitkomst (schrijf en toon) | een aanroep met een argument van het goede soort en een uitkomst van het goede soort | 1 | De kaart van `genoeg_spelers` samen herschrijven met een voorbeeld |

De goede letters zijn B (ophaalvraag), C, B en A: niet steeds dezelfde.

**Ik doe, wij doen, jij doet.** De kaart van `tel_komers` doe ik voor (slide 7). Wij doen: de kaart van `genoeg_spelers` (erin: een getal en een minimum; eruit: waar of niet waar; voorbeeld: `genoeg_spelers(8, 8)` geeft `True`). Jij doet (slide 13, 5 minuten): elke groep schrijft op papier de kaart van één functie uit de eigen eisenlijst met een voorbeeld. De kaart gaat naar de buurgroep. De buren schrijven op het wisbordje een aanroep en wat eruit komt, zonder te vragen wat de schrijvers bedoelen. Alle bordjes tegelijk omhoog: moment 4. Een kaart waaruit de buren geen aanroep kunnen maken, heeft geen goed voorbeeld.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A of B: een kaart zegt wat de functie wil, niet hoe je hem gebruikt. Antwoord D: erin en eruit staan er, maar "het aantal" kan ook "2 spelers" zijn: er staat geen voorbeeld bij.
- Moment 2, antwoord A: het menu stond er wel. Antwoord C: de gebruiker deed niets fout. Antwoord D: terug naar slide 9, klik 2.
- Moment 3, antwoord B: de leerling denkt dat Python bij het besturingssysteem hoort. Python is een programma dat ons programma uitvoert, in de toepassingslaag. Antwoord C of D: de leerling ziet een verandering "in de computer" in plaats van "in onze code".
- Moment 4, een aanroep met het verkeerde soort argument (een tekst waar een getal moet): de kaart zegt niet duidelijk genoeg wat erin gaat. Een uitkomst van het verkeerde soort: de kaart zegt niet duidelijk wat eruit komt.

## Zelfstandig werken

**Slide 14, 13 minuten, in de groep.** Alleen starten als moment 2 tot en met 4 goed gingen. Anders eerst moment 4 klassikaal herhalen en het zelfstandig werken inkorten. Op papier: geen computers, dus geen opstarttijd. De onderdelen zijn parallel te doen; de leerlingen verdelen ze, en de laatste 4 minuten wisselen ze en lezen elkaars werk.

De instructie telt mee in de dertien minuten en staat ook op de slide:

- Wat: blad 5 tot en met 9, elk groepslid een eigen blad, voor havo en vwo hetzelfde (de vwo-uitbreidingen zijn huiswerk).
- Hoe: in de groep, met een eigen deel. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: dertien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik lees het ontwerp na de les (mijlpaal 3). Wat niet af is, is huiswerk.
- Klaar: de kaarten van de zou-moeten-eisen uitwerken.

| Blad op het werkblad | Soort | Inhoud | Persoonsminuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 5 | vastzetting | Gegevens: een kaart per ding en de structuur, met één voorbeeld uitgeschreven | 3 | in de les | in de les; de tweede variant en de keuze zijn huiswerk |
| 6 | synthese | Schetsen van twee belangrijke momenten, met de drie vragen | 6 | in de les | in de les |
| 7 | synthese | Functiekaarten: minstens één per moet-eis, met voorbeeld | 7 | in de les | in de les; het randgeval per kaart is huiswerk |
| 8 | vastzetting | Lagen: een tekening van het product | 3 | in de les | in de les; de drie scenario's zijn huiswerk |
| 9 | verdieping | Controle: past alles? Elke moet-eis in een functie, elk voorbeeld klopt met de gegevens | 4 | in de les | in de les |

Wie bij moment 2, 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan blad 5, de makkelijkste opdracht, en gaat daarna met de groep verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij blad 7 vraag ik "Hoe controleer je dat de buurgroep deze kaart kan gebruiken?", bij blad 6 "Waar in je schets staat het antwoord op de derde vraag?".

Haalbaarheid: dat is 19 persoonsminuten werk plus 4 minuten wisselen, verdeeld over 3 of 4 leerlingen: 5 tot 7 minuten per leerling en 4 minuten samen. Dat past in 13 minuten, maar alleen als de groep direct verdeelt. Bij een groep van drie neemt één leerling blad 5 en 8. Wat niet af is, is huiswerk.

Tijdbewaking:

- 0:34: elk groepslid weet welk blad hij doet. Zo niet: ik verdeel ze, met één zin: "Wie neemt de gegevens, wie de schets, wie de kaarten?"
- 0:41: de eerste kaarten staan er. Ik kijk of er een voorbeeld bij staat.
- 0:41 tot 0:45: wisselen en lezen: past mijn kaart bij jouw gegevens?

Wat ik veel zie, en wat ik dan vraag:

- Een functiekaart zonder voorbeeld: "Welke aanroep kun je hieronder typen? Wat komt eruit?"
- Een kaart waarbij "eruit" alleen "print" is: "Wat kan het hoofdprogramma met die uitkomst doen?" (D1.11)
- Een schets zonder het derde antwoord (wat als iets fout gaat): "Wat staat er als ik 7 typ?"
- Een groep waarin de gegevens twee keer verschillend zijn opgeschreven: ik vraag welk voorbeeld klopt en laat dat naast de kaarten leggen.
- Een tekening waarin het bestand in de toepassingslaag staat: "Wie schrijft het? Wie bewaart het?"

**Huiswerk (ongeveer 25 minuten, vwo 30):** het ontwerp afmaken (de bladen die nog niet af zijn) en inleveren: dat is mijlpaal 3. Havo: alle moet-eisen hebben een functie en elke functie heeft een kaart met voorbeeld. Vwo: ook een randgeval per kaart, de twee varianten van de gegevens met een keuze en een argument, en de drie scenario's bij de lagen. Ik lees het ontwerp buiten de les en geef schriftelijke terugkoppeling (zie de antwoorden).

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten, en slide 16, 1 minuut.** Drie vragen op een briefje, alleen, naam en groep erop, inleveren bij de deur:

1. Schrijf één functiekaart van jullie product, met een voorbeeld. (doel 1; goed als er een naam is, erin met soort, eruit met soort en een aanroep met uitkomst)
2. Wat ziet de gebruiker na een foute invoer in jullie product? (doel 2; goed als er een tekst staat die zegt wat er mis was en wat wel kan)
3. Welke laag verandert bij een nieuwe laptop? (doel 3; goed als de leerling de fysieke laag noemt en ook het besturingssysteem als dat anders is, en zegt dat de eigen code hetzelfde blijft)

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Is bij vraag 1 minder dan 80% goed, dan begin ik P.4 met één kaart op het bord (naam, erin, eruit, voorbeeld), voordat de groepen het werk uit het ontwerp verdelen. Na de les leg ik de briefjes per groep naast elkaar. Schrijven twee leerlingen van één groep een kaart die niet bij elkaar past (andere soort bij "eruit" voor dezelfde functie), dan is dat de afspraak die nog niet is gemaakt: de groep krijgt dat bij het teruggeven van het ontwerp.

Slide 16 is de vooruitblik: hoe verdelen jullie het werk dat in dit ontwerp staat?

## Differentiatie havo/vwo

- **Havo:** gegevens, twee schetsen, functiekaarten met voorbeeld voor alle moet-eisen en een lagenplaatje. Eén structuur voor de gegevens.
- **Vwo:** hetzelfde, plus bij de gegevens twee varianten (bijvoorbeeld een lijst van dictionaries en een dictionary van dictionaries) en een keuze met een argument; bij de kaarten een randgeval; bij het lagenplaatje drie scenario's met de vraag welke laag verandert (een andere laptop, een nieuwe functie, een bestand op een USB-stick).
- **Sneller klaar (beide):** de kaarten van de zou-moeten-eisen ook uitwerken en alvast het hoofdprogramma in woorden schrijven: in welke volgorde roept het de functies aan?
- **Meer steun nodig:** werken met het voorbeeldontwerp van Noor (antwoorden) naast het eigen blad en eerst alleen de moet-eisen die "het programma toont ..." zijn.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Functiekaart | functiekaart | Een afspraak over een functie: naam, erin, eruit met het soort, en een voorbeeld met echte waarden | `tel_komers(spelers)` geeft 2 | "tel_komers: telt de spelers" |
| Schets | schets | Wat de gebruiker op één moment ziet, met antwoord op de drie vragen | Het menu met "Dat kan niet. Typ 1, 2 of 3." | Een plaatje met kleuren en een logo |
| Laag | laag | Een van de drie delen (fysiek, logisch, toepassing) die alleen met zijn buren praat | Het programma in de toepassingslaag | Python als besturingssysteem |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een ontwerp is een mooi plaatje voor de docent | De groep maakt een schets met kleuren | Slide 4: de klas ziet zelf wat er misgaat zonder afspraak | Slide 4: het ontwerp is wat bouwers elkaar beloven | Hypothese |
| Een kaart zonder voorbeeld is genoeg | Antwoord A, B of D bij moment 1 | Slide 7: het voorbeeld is de vierde klik | Moment 4: kan de buurgroep er een aanroep van maken? | Hypothese |
| `print` is wat eruit komt | "Eruit: print" | Slide 7: eruit zegt het soort (getal, tekst, lijst, niets) | D1.11: print laat zien, return geeft een waarde terug | Hypothese |
| Een schets hoeft alleen het gelukspad | Geen antwoord op de derde vraag | Slide 9: de derde vraag heeft een eigen klik | Slide 9, klik 3: wat als ik 7 typ? | Hypothese |
| Python is het besturingssysteem | Antwoord B bij moment 3 | Slide 11: Python staat in de toepassingslaag | Python is een programma dat ons programma uitvoert; het zit in de toepassingslaag | Hypothese |
| Het bestand staat in ons programma | Een tekening met het bestand in de toepassingslaag | De gok vooraf op slide 11: waar staat het bestand? | Slide 11, klik 4: het bestand staat op de schijf, in de fysieke laag | Hypothese |
| Een laag kan met elke laag praten | Pijlen die een laag overslaan | Slide 11, klik 4: "elke laag praat alleen met zijn buren" | Slide 11: een laag praat alleen met zijn buren | Hypothese |
| Alle moet-eisen in één grote functie | Eén kaart met "erin: alles" | Blad 9: elke moet-eis in een eigen functie | Elke moet-eis hoort bij een deeltaak (D1.19): één ding per functie | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- P.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met de bladen 5 tot en met 9 per groep, en de [antwoorden](antwoorden.md): het ontwerp van Noor als voorbeeld, uitwerkingen van de controles en het exit-ticket, hoe ik mijlpaal 3 beoordeel en de niveaus voor onderdeel 3.
- De eisenlijst van elke groep (mijlpaal 2) en het kansblad.
- Wisbordjes en stiften (dienen de controle van elk doel), A3-papier of grote vellen (één per groep voor het lagenplaatje en de schetsen; ze dienen doel 2 en 3), briefjes voor het exit-ticket.
- Geen computers voor de leerlingen vandaag.
- Slide 4 gebruikt het eigen onderdeel `Passen` (dient doel 1: zien waarom een afspraak nodig is), slide 11 het eigen onderdeel `Productlagen` (dient doel 3) (beide in `components/`). Slide 7 en 9 gebruiken de ingebouwde klikken van Slidev. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- **Foutmelding op slide 4:** `TypeError: '>=' not supported between instances of 'str' and 'int'`. Dezelfde tekst staat in Python 3.11 en nieuwer. In Python 3.10 en ouder staan in de volledige foutmelding geen pijltjes onder de coderegel; de tekst van de melding zelf is gelijk. De slide toont alleen die tekst.
