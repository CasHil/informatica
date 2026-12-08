# Lesplan B1.10: Groei vergelijken, van lineair tot exponentieel

| | |
| --- | --- |
| **Code** | B1.10 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (efficiëntie van algoritmen onderzoeken en vergelijken: groeiklassen van lineair tot exponentieel, de betekenis van de O-notatie) |
| **Niveau** | alleen vwo, met een eigen route bij het zelfstandig werken (basis en verdieping) |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B1.9 De kortste route: een algoritme op een graaf |
| **Volgende les** | B2.1 Rij of keten |
| **Voorkennis** | stappen tellen en de verdubbelproef: bij n verdubbelen wordt het werk bij n² vier keer zo groot, bij binair zoeken komt er één stap bij (B1.7); de namen O(n), O(n²) en O(log n) als namen (B1.7); een kleiner algoritme kan een snellere computer verslaan (B1.3); het aantal routes in een ruitenketen verdubbelt per ruit (B1.9, opdracht 5); machten van 2 en 2¹⁰ ongeveer 1000 (wiskunde) |

**Aanname over B2.x.** Deze les gebruikt niets uit B2. De slotslide kondigt B2.1 aan met één zin ("hoe je gegevens opslaat, bepaalt hoe snel een algoritme is"); dat is een vooruitblik, geen belofte over de inhoud van B2.1.

**Aansluiting op eerdere lessen.** B1.7 heeft de leerlingen niets beloofd, maar liet twee dingen bewust liggen voor deze les: wat de O-notatie precies betekent (vwo kent O(n), O(n²) en O(log n) alleen als namen, uit B1.7 opdracht 5c) en groei die sneller gaat dan kwadratisch. Dat zijn slide 3 tot en met 9 (exponentieel) en slide 11 en 13 (O). Volgens de voorgestelde volgorde in curriculum.md valt deze les in leerjaar 5 en B1.7 in leerjaar 4: de verdubbelproef haal ik daarom op slide 2 echt op, niet alleen aan. B1.9 kondigde voor vwo aan dat deze les uitrekent hoe snel "alles proberen" groeit: opdracht 6 (cadeaus) is dezelfde som (2ⁿ combinaties), en slide 5 sluit aan op "alle routes proberen is geen optie".

Woorden in deze les: **exponentieel**, **polynomiaal**, **groeiklasse**, **O-notatie**, **vaste factor c**, **grens n₀**. De naam exponentieel komt pas na de ontdekking.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitrekenen** hoe groot n mag zijn bij een gegeven tijd en aantal stappen per seconde, en wat een snellere computer oplevert bij n, n², n³ en 2ⁿ (toepassen). Je laat het zien door de grootste n op te schrijven en te zeggen hoeveel erbij komt bij een computer die 1000 keer zo snel is;
2. van een stappenformule de groeiklasse **bepalen** (n, n², n³ of 2ⁿ) en die in O-notatie schrijven, door de grootste term te houden en de vaste factor weg te laten (toepassen). Je laat het zien door bij een formule als 5n³ + 40n² + 100 de O-notatie op te schrijven en vier groeiklassen op volgorde te zetten;
3. **uitleggen** wat "is O(n²)" precies zegt (vaste factor c en grens n₀) en waarom een O(n²)-algoritme bij kleine n beter kan zijn dan een O(n)-algoritme (begrijpen). Je laat het zien door c en n₀ te noemen en een n te geven waarbij het O(n²)-algoritme minder stappen doet.

Waarom dit ertoe doet: dit is de taal waarin informatici zeggen of een algoritme bruikbaar is voor grote invoer. Exponentiële algoritmen zijn bij n = 60 al onbruikbaar, ook op de snelste computer.

De doelen komen op slide 6, na de ontdekking: de leerlingen vinden zelf dat duizend keer sneller bij 2ⁿ maar tien erbij geeft. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de verdubbelproef | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | De wachttijd-puzzel, voorspellen voor elke klik | Voorspelt n, rekent in tweetallen |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1, controle 1 | 7, 8 | Groeit n met 1, dan verdubbelt het werk; wisbordvraag | Rekent n = 42 uit |
| 0:16 | Uitleg stap 2, controle 2 | 9, 10 | De groeigrafiek: 2ⁿ wint van elke macht | Wijst aan, steekt op |
| 0:21 | Uitleg stap 3 (voordoen), controle 3 | 11, 12 | Denkt hardop bij 3n² + 5n + 20 | Kijkt, zegt mee, steekt op |
| 0:27 | Uitleg stap 4, controle 4 | 13, 14 | Wat O precies zegt: c en n₀ | Rekent n = 7, 8 en 9 na, steekt op |
| 0:32 | Begeleide inoefening, controle 5 | 15 | Opdracht 1 op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 3 + 9 + 1 + 3 + 5 + 6 + 5 + 5 + 8 + 5 = 50 minuten (ontdekken 9: slide 3 en 4 elk vier, slide 5 één; slide 7 twee en controle 1 één; slide 9 vier en controle 2 één; slide 11 vijf en controle 3 één; slide 13 vier en controle 4 één; exit-ticket 4 en vooruitblik 1).

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 5 minuten, met een vraag aan de klas bij elke klik.

Loopt de les uit, dan laat ik op slide 4 alleen de rij 2ⁿ voorspellen en klik ik de andere drie door (dat scheelt 2 minuten), en doe ik bij opdracht 1 alleen rij a en c. Levert dat te weinig tijd op, dan kort ik het zelfstandig werken in tot 6 minuten; opdracht 3 wordt dan voor de basisroute huiswerk. Slide 13, controle 4 en het exit-ticket sla ik nooit over: daar zit doel 3. Controle 1 en 5 ook niet: daar zit doel 1.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit B1.7: de stappen 5, 20, 80, 320 bij n = 10, 20, 40, 80. Hoe groeit het? Iedereen schrijft een letter op het wisbordje en steekt het op mijn teken tegelijk omhoog.

- Goed antwoord: C (kwadratisch). Bij elke verdubbeling van n worden de stappen vier keer zo groot.
- Wie B kiest, ziet dat het meer wordt, maar deelt niet: 20 / 5 is 4, niet 2. Wie A kiest, ziet "er komt steeds iets bij"; bij binair zoeken komt er steeds één bij, hier steeds meer. Wie D kiest, denkt dat je een formule nodig hebt, maar de verdubbelproef is juist de manier zonder formule.
- Vervolg, mondeling: "In B1.7 verdubbelden we n. Vandaag doen we iets anders: n + 1." Daar zeg ik verder niets over.
- Tweede vraag, mondeling, een traceervraag uit D1.8 (opdracht 7). Ik schrijf op het bord: `stappen = 0`, dan `for i in range(5):` met daarin `for j in range(5):` en `stappen = stappen + 1`. "Welke waarde heeft `stappen` aan het eind?" 25. Wie 10 zegt, telt de twee lussen bij elkaar op. Wie 5 zegt, ziet de binnenste lus niet. Dit is n² voor n = 5; ik laat dat nog onbenoemd en heb het straks nodig bij n² stappen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling steeds iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Bij 2ⁿ geeft een 1000 keer snellere computer maar 10 erbij (zelf ontdekt) | Nog geen namen |
| 1 | 7 | Exponentieel: groeit n met 1, dan verdubbelt het werk | Geen andere grondtallen (3ⁿ), geen n! |
| 2 | 9 | Uiteindelijk wint 2ⁿ van elke macht van n (polynomiaal) | Geen bewijs; n = 59 alleen als rekenvoorbeeld |
| 3 | 11 | O-notatie als regel: houd de grootste term, laat de factor weg | Nog geen definitie |
| 4 | 13 | Wat O precies zegt: vaste factor c en grens n₀ | Geen Ω of Θ; geen eigenschappen van O |

**Verbinding:** op slide 7 zeg ik hardop dat exponentieel het omgekeerde is van logaritmisch uit B1.3: n verdubbelen geeft één stap erbij, en hier geeft één erbij een verdubbeling. Op slide 13 koppel ik de betekenis van O aan K en L uit B1.7 (vorige les in deze unit): bij kleine n kan een O(n²)-algoritme minder stappen doen.

Bewust niet in deze les: P en NP, Ω en Θ, het oplossen van recurrente betrekkingen en het meten van echte programma's (alleen opdracht 7 doet dat).

**Ontdekken (slide 3, 4 en 5, 9 minuten).**

1. Slide 3, 4 minuten: "Een computer doet 1 miljard stappen per seconde. Een algoritme doet n, n², n³ of 2ⁿ stappen. Hoe groot mag n zijn als je 1 seconde wacht?" Voor elke klik schrijven de tweetallen een getal op en laat ik een paar leerlingen hardop gokken. De klas let op hoe de grootste n krimpt van de eerste naar de laatste rij. Klik 1: n is 1 miljard. Klik 2: n² geeft 31 622. Klik 3: n³ geeft 1000. Klik 4: 2ⁿ geeft 29. Bijna iedereen gokt veel te hoog. Vraag: "Waarom zo klein?" Een leerling verklaart het: 2¹⁰ is ongeveer 1000, dus 2³⁰ is ongeveer 10⁹ (2²⁹ ≤ 10⁹ < 2³⁰).
2. Slide 4, 4 minuten: dezelfde vraag voor een computer die 1000 keer zo snel is. Voorspellen voor elke klik; de klas let op de kolom van 2ⁿ. n wordt × 1000, n² wordt × 32, n³ wordt × 10, en 2ⁿ gaat van 29 naar 39: tien erbij. Vraag: "Zouden jullie voor dit algoritme een computer kopen die 1000 keer zo snel is?" Een leerling verklaart waarom wel of niet.
3. Slide 5, 1 minuut: de ontdekking in één zin: duizend keer sneller geeft bij 2ⁿ maar 10 erbij. Een slimmer algoritme wint van een snellere computer. Dit kennen ze uit B1.3 en B1.7; nu zien ze het in zijn sterkste vorm. De naam exponentieel komt op slide 7, de naam polynomiaal op slide 9.

## Voordoen (hardop denken)

**Slide 11, 5 minuten.** Een algoritme doet 3n² + 5n + 20 stappen. Ik stel mezelf steeds twee vragen: "Welke term wint bij grote n?" "Wat doet de rest?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "n = 10: 3n² is 300, de rest is 70. Totaal 370, ongeveer 3,7 keer n²." |
| 2 | "n = 100: 3n² is bijna alles. Totaal gedeeld door n² is 3,05." |
| 3 | "n = 1000: 3,005." |
| 4 | "n = 10 000: 3,0005. De 5n en de 20 worden steeds onbelangrijker. De 3 blijft: die is een vaste factor." |

Dan de regel: houd de grootste term en laat de vaste factor weg; 3n² + 5n + 20 is O(n²). Een vaste factor verandert niet wat verdubbelen doet, en dat was wat we wilden weten. Vergelijk B1.7, opdracht 5c: daar lieten we de "/ 2" in n(n − 1)/2 al weg; nu weten we waarom.

**Slide 13, 4 minuten.** Ik denk hardop verder: "Zojuist zag ik dat het totaal ongeveer 3 keer n² is. Is het ook hoogstens 3 keer n²? Nee: er komt altijd 5n + 20 bij. Dan neem ik een iets grotere factor: 4. Is het hoogstens 4 keer n²? Dat reken ik na." De klas rekent n = 7 na op het wisbordje (202 tegen 196: nog te veel), dan n = 8 en n = 9 (252 tegen 256, 308 tegen 324); na elke som klik ik. "Vanaf 8 blijft het eronder, want n² groeit harder dan 5n + 20." Klik 4 geeft de zin: er is een vaste factor c en een grens n₀, en vanaf n₀ zijn het hoogstens c · n² stappen. Hier c = 4 en n₀ = 8; een ander paar mag ook (c = 5 en n₀ = 5, opdracht 4b).

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje en ga ik pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Een algoritme met 2ⁿ stappen kost bij n = 40 18 minuten. Hoe lang kost het bij n = 42? | A (73 minuten) | 1 | Slide 7, klik 1 en 2: één erbij is twee keer zoveel |
| 2 | 10 | Welk algoritme groeit bij grote n het snelst? | B (2ⁿ) | 2 | Slide 9, klik 4 terug: wat gebeurt er na n = 10? |
| 3 | 12 | 5n³ + 40n² + 100: welke O-notatie? | D (O(n³)) | 2 | Slide 11, klik 4 terug: wat blijft over bij grote n? |
| 4 | 14 | P: 100n, Q: n². Wanneer heeft Q meer stappen? | A (200) | 3 | n = 10, 50, 100, 200 samen op het bord uitschrijven |
| 5 | 15 | 2ⁿ kost bij n = 40 18 minuten. Bij een computer van 1024 keer zo snel: tot welke n kom je? | 50 | 1 | Slide 7 terug: de rij 30, 31, 40, 50 |

Wat de foute antwoorden betekenen:

- Moment 1: antwoord B (20 minuten) is lineair denken (2 minuten erbij). Antwoord C (37 minuten) is één keer verdubbelen. Antwoord D (146 minuten) is te veel verdubbelen.
- Moment 2: antwoord C (n¹⁰): de leerling kijkt naar kleine n; n¹⁰ wordt pas bij n = 59 verslagen. Antwoord D: de leerling laat zich leiden door de grote factor 5000. Antwoord A: de leerling kiest de grootste constante.
- Moment 3: antwoord A (O(n²)): de leerling kiest de term met de grootste factor (40). Antwoord B (O(n⁵)): de leerling telt de machten op (3 + 2). Antwoord C (O(2ⁿ)): de leerling kiest de snelste groei die hij kent.
- Moment 4: antwoord B (100) is het gelijkspel: bij n = 100 zijn P en Q gelijk, Q heeft niet méér. Bij antwoord C en D ziet de leerling niet dat Q bij kleine n minder heeft.
- Moment 5: wie 1024 · 40 schrijft, denkt lineair. Wie 41 of 42 schrijft, telt niet door: 1024 is tien verdubbelingen.

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 1.** Rij a doe ik op het bord (ik doe): grootste term 5n³, factor weg: O(n³). Rij b in tweetallen (wij doen): O(n²). Rij c alleen (jij doet): O(2ⁿ), want 2ⁿ wint van n⁵. Daarna klik ik op slide 15 en antwoordt iedereen op het wisbordje op opdracht 1d: 1024 is tien verdubbelingen, dus n = 50.

## Zelfstandig werken

**Slide 16, 8 minuten.** Pas beginnen als controle 3, 4 en 5 goed gingen. Anders doe ik opdracht 3a klassikaal en wordt de rest huiswerk.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: basis opdracht 2 en 3; verdieping opdracht 3a, 4 en 5.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee en geef opmerkingen, geen cijfer. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Wachttijden n² en 2ⁿ invullen; een 1 000 000 keer snellere computer | in de les | niet | 4 |
| 3 | vastzetting | Schrijf in O-notatie, waarom de factor weg mag | in de les | alleen 3a, in de les | basis 4; verdieping 2 |
| 4 | verdieping | Wat O precies zegt: c en n₀ | niet | a en b in de les, c huiswerk | 3 |
| 5 | verdieping | n¹⁰ tegenover 2ⁿ, vanaf n = 59 | niet | a begin in de les (2), de rest huiswerk | 2 |
| 6 | verdieping | Cadeaus kiezen: 2ⁿ combinaties | huiswerk | huiswerk | 10 |
| 7 | synthese | Python: `rugzak.py` draaien en voorspellen | extra | extra | 15 |

Wat past er in acht minuten? Basis: het werkblad klaarleggen (1 minuut), opdracht 2a en 2b (3 minuten) en opdracht 3 (4 minuten); 2c wordt huiswerk. Verdieping: het werkblad klaarleggen (1 minuut), opdracht 3a (2 minuten), 4a en 4b (3 minuten) en een begin met 5a (2 minuten); wie 5a niet af heeft, maakt hem thuis af. Alles gaat op papier, met een rekenmachine.

Huiswerk basis: opdracht 2c, wat van opdracht 3 niet af is en opdracht 6, ongeveer 15 minuten. Huiswerk verdieping: opdracht 4c, de rest van 5a, 5b en 6, ongeveer 20 minuten. Opdracht 7 is extra en heeft een computer nodig: ongeveer 15 minuten, opstarten meegeteld.

Wie bij controle 3, 4 of 5 onder de 80% zat, werkt de eerste minuten met mij aan de makkelijkste opdracht van de route: 2a voor basis, 3a voor verdieping. Daarna gaat die leerling zelfstandig verder. Ik loop eerst langs de leerlingen die bij controle 4 antwoord B of C hadden. Tijdens het rondlopen vraag ik naar de aanpak, niet naar het antwoord: bij opdracht 2 en 3 "Hoe controleer je dat?", bij opdracht 4 en 5 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een computer van 1000 keer zo snel: wat levert dat op bij 2ⁿ en bij n²? (doel 1; ongeveer 10 erbij, en n wordt ongeveer 32 keer zo groot)
2. Zet n², 2ⁿ, n en n³ op volgorde van groei. Schrijf 7n³ + 100n in O-notatie. (doel 2; n, n², n³, 2ⁿ; O(n³))
3. Wat zegt "is O(n²)"? Waarom wint O(n) niet bij elke n? (doel 3; vanaf een zekere n hoogstens een vaste factor keer n²; bij kleine n kan een O(n²)-algoritme minder stappen doen, zoals n² tegenover 100n bij n < 100)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, "O(n) wint altijd" … %. Ik sorteer de briefjes op vraag 3. Wie schrijft dat O(n) altijd wint, ziet niet dat O alleen iets zegt over grote n. Is bij een vraag minder dan 80% goed, dan begin ik de volgende les (B2.1) met één wisbordvraag van dat soort, hoogstens twee minuten.

**Slide 18, 1 minuut.** Vooruitblik: B2.1 Rij of keten. Hoe je gegevens opslaat, bepaalt hoe snel een algoritme is.

## Differentiatie havo/vwo

Deze les is alleen voor vwo; de differentiatie zit in het zelfstandig werken.

- **Basis:** het rekenen met de wachttijden (opdracht 2) en de regel van de O-notatie (opdracht 3). Het idee exponentieel komt volledig aan bod; de definitie met c en n₀ hoeven ze niet zelf te gebruiken.
- **Verdieping:** de definitie van O met c en n₀ (opdracht 4), en 2ⁿ tegenover n¹⁰ (opdracht 5). Opdracht 4c bevat de vraag of O een bovengrens is: n² is ook O(n³) en O(n² + n), en binair zoeken is ook O(n), maar we noemen de kleinste klasse die past. In de les noemen we dus steeds de kleinste klasse.
- **Sneller klaar (beide):** opdracht 6 op papier (het is ook huiswerk); thuis opdracht 7 met `rugzak.py`.
- **Meer steun nodig:** opdracht 1 met rij a en b ingevuld; opdracht 2 alleen de kolom n² en de rij n = 40.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Exponentieel | exponentieel | Groei waarbij één erbij bij n het aantal stappen verdubbelt | 2ⁿ | n¹⁰ |
| Polynomiaal | polynomiaal | Groei als een macht van n | n³ | 2ⁿ |
| O-notatie | O-notatie | De grootste term zonder vaste factor; vanaf een grens n₀ hoogstens c keer die term | 3n² + 5n + 20 is O(n²) | Het precieze aantal stappen bij één n |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een snellere computer lost een traag algoritme op | De leerling wil bij 2ⁿ gewoon een betere computer kopen | Slide 3 en 4 eerst laten voorspellen voor de naam valt | Slide 4: ×1000 geeft maar +10 | Hypothese |
| Een grote macht (n¹⁰) is erger dan exponentieel | De leerling kiest n¹⁰ bij controle 2 | Slide 9: de klas wijst bij elke klik aan waar de lijn heen gaat | Slide 9 en opdracht 5: vanaf n = 59 wint 2ⁿ | Hypothese |
| De term met de grootste factor wint | De leerling kiest 40n² boven 5n³ | Slide 11 steeds vragen "Welke term wint bij grote n?" | Slide 11: kijk bij grote n, de factor verdwijnt | Hypothese |
| O(n²) is altijd sneller dan O(n) bij gelijke n | De leerling zegt "n² is sneller, want kleiner" of het omgekeerde | Slide 13: O zegt niets over kleine n | Controle 4: 100n tegenover n² bij n < 100 | Hypothese |
| De machten van n bij elkaar optellen | De leerling schrijft n² + n³ als O(n⁵) | Bij slide 11 zeggen: houd één term, niet twee | Houd de grootste term, niet het product | Hypothese |
| O is een gelijkheid | De leerling zegt: "Dit is precies O(n²)" | Slide 13: eerst het paar c en n₀ laten zoeken | Slide 13: O is een bovengrens met c en n₀ | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B1.10` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines.
- Bron voor slide 7 en opdracht 6c: de leeftijd van het heelal is ongeveer 13,8 miljard jaar (afgerond uit de metingen van de Planck-satelliet; bron: Planck Collaboration (2020), Planck 2018 results. VI. Cosmological parameters, Astronomy & Astrophysics 641, A6, https://doi.org/10.1051/0004-6361/201833910, geraadpleegd 2026-12-07). Daarmee komen 2¹⁰⁰ stappen neer op ongeveer 4 · 10¹³ jaar, ongeveer 2900 keer de leeftijd van het heelal.
- Het bestand [`rugzak.py`](rugzak.py) voor opdracht 7 (extra): het telt alle combinaties van n cadeaus (2ⁿ) en meet de tijd voor n = 10 tot en met 16. Klaarzetten in de digitale leeromgeving; het draait op elke Python 3-omgeving. Er komen geen foutmeldingen voor in deze les, dus er is geen verschil tussen Python-versies. De tijden hangen af van de computer: meet vooraf zelf n = 16 en pas het getal 0,09 in opdracht 7a aan als de uitkomst op jouw computer sterk afwijkt.
- Slide 3 en 4 gebruiken `Wacht`, slide 7 `Exp`, slide 9 `Groei` en slide 11 `Term`, allemaal uit de map `components/` van deze les; slide 13 gebruikt `Voorspel` uit de gedeelde addon. Alles hangt van het kliknummer af: vooruit klikken, terug klikken en direct naar de slide springen geven hetzelfde beeld.
