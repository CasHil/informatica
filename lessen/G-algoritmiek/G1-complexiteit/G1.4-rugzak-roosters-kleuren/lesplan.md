# Lesplan G1.4: Meer moeilijke problemen: rugzak, roosters, kleuren

| | |
| --- | --- |
| **Code** | G1.4 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G1 Complexiteit |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo klassieke moeilijke problemen herkennen, vwo het verschil tussen exponentiële en polynomiale complexiteit uitleggen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G1.3 Het handelsreizigersprobleem |
| **Volgende les** | G1.5 Goed genoeg: heuristieken |
| **Voorkennis** | 2ⁿ en "één erbij is twee keer zoveel" (G1.1); stappen tellen en lineair (B1.7); knopen en kanten van een graaf (B1.9, B2.4); lijsten en `for` met index (D1.13, D1.14); een functie met `return` (D1.10, D1.11). Voor het huiswerk: `time.perf_counter()` (D1.21, B1.7) |

**Aanname over G1.2 en G1.3.** Van G1.2 en G1.3 neem ik alleen de titels aan uit curriculum.md. Ik neem aan dat G1.3 het handelsreizigersprobleem heeft laten zien als "alle routes proberen", met een aantal routes dat explosief groeit, en dat de leerlingen daar hebben gemerkt dat een route nakijken (de lengte optellen) weinig werk is. Als dat niet zo is, past de ophaalvraag (slide 2) nog steeds: hij gaat alleen over 2ⁿ uit G1.1. De les noemt het handelsreizigersprobleem op slide 15 niet met naam; ik zeg erbij dat het "ook zo'n probleem" is. G1.5 (volgende les) gaat over een goede, niet per se beste oplossing: ik sluit af met die vraag (slide 19) en beloof er verder niets over. De woorden **P** en **NP** gebruik ik niet; G1.6 (alleen vwo) komt in de slidenotities één keer voor als vervolg voor de leerlingen die vragen.

**Nieuwe woorden in deze les.** **Kandidaat**: een mogelijke oplossing, goed of niet (een rugzak, een kleuring, een rooster). **Nakijken**: van één kandidaat bepalen of hij mag en hoeveel hij waard is. **Rugzakprobleem**, **kleurprobleem** (twee knopen met een kant ertussen krijgen een andere kleur). Ik gebruik "kandidaat" in alle lessen van het thema in deze betekenis.

Wat deze les niet doet: P en NP, "NP-volledig", een bewijs dat een probleem moeilijk is, slimme methoden die een deel van de kandidaten overslaan (dynamisch programmeren, terugzoeken) en heuristieken (G1.5).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. voor een rugzak of een kleuring **nakijken** of hij mag, de waarde bepalen en zeggen hoeveel stappen dat kost (toepassen). Je laat het zien door het antwoord en het aantal stappen op te schrijven;
2. **uitrekenen** hoeveel kandidaten een rugzak (2ⁿ) of een kleuring met drie kleuren (3ⁿ) heeft (toepassen). Je laat het zien door dat getal op te schrijven bij een gegeven aantal voorwerpen of knopen;
3. bij een situatie **indelen** als rugzakprobleem, kleurprobleem of geen van beide (begrijpen). Je laat het zien door R, K of G te schrijven en in één zin te zeggen waarom.

Waarom dit ertoe doet: roosters, planningen, ladingen en routes zijn bijna altijd van dit type. Wie het type herkent, weet dat "alles proberen" geen optie is en zoekt een andere aanpak (G1.5).

De doelen komen op slide 6, na het rugzakspel: de leerlingen vinden zelf dat je alles moet proberen en hoeveel dat er zijn. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over 2ⁿ, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3 | Rugzakpuzzel in tweetallen | Kiest voorwerpen, telt punten |
| 0:06 | Ontdekken | 4 | Bedient de rugzakdemo, vraagt of er iets beters is | Zegt welke voorwerpen erin moeten |
| 0:10 | Ontdekken | 5 | Elk voorwerp erin of eruit: de tabel per klik | Voorspelt het aantal rugzakken |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1, voordoen | 7 | Nakijken met de functie `controleer` | Kijkt, zegt mee |
| 0:16 | Controle 1 en 2 | 8, 9 | Twee wisbordvragen | Schrijft, steekt op |
| 0:18 | Uitleg stap 2, voordoen | 10 | Kleuren: de kleuring bouwen, één klik per knoop | Heeft figuur 1 op papier geprobeerd, zegt mee |
| 0:23 | Controle 3 | 11 | Wisbordvraag: klopt deze kleuring | Schrijft, steekt op |
| 0:24 | Uitleg stap 2, vervolg | 12 | Aantal kleuringen: 3ⁿ | Voorspelt, kijkt |
| 0:26 | Uitleg stap 3 | 13 | Een rooster is een kleurprobleem | Gokt het aantal tijdsloten |
| 0:29 | Controle 4 | 14 | Wisbordvraag: welk probleem | Schrijft, steekt op |
| 0:30 | Uitleg stap 4 | 15 | Wat ze gemeen hebben, in één zin | Luistert |
| 0:31 | Begeleide inoefening, controle 5 | 16 | Drie situaties, R, K of G | Schrijft, steekt op |
| 0:34 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 + 3 + 4 + 2 + 1 + 3 + 2 + 5 + 1 + 2 + 3 + 1 + 1 + 3 + 11 + 5 = 50 minuten (voorkennis 3, rugzakpuzzel 3, demo 4, tabel 2, doelen 1, nakijken 3, controle 1 en 2 samen 2, kleuren 5, controle 3 1, kleuringen tellen 2, rooster 3, controle 4 1, verbinding 1, begeleide inoefening 3, zelfstandig 11, exit-ticket 4 en vooruitblik 1).

Het langste stuk uitleg achter elkaar is het voordoen van het kleuren op slide 10: 5 minuten, waarin de klas bij elke knoop meezegt.

Loopt de les uit: slide 12 (3ⁿ) sla ik over en zeg alleen "bij drie kleuren is het keer drie per knoop"; opdracht 4b van het werkblad doet dan het werk. Daarna kort ik het zelfstandig werken in tot 8 minuten (alleen opdracht 2 en 3). Controle 1 tot en met 5 en het exit-ticket sla ik nooit over: daar zitten alle drie de doelen.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit G1.1: een algoritme doet 2ⁿ stappen. Eén element erbij: wat gebeurt er met het aantal stappen? Iedereen schrijft een letter, op mijn teken tegelijk omhoog.

- Goed: C (twee keer zoveel). 2ⁿ⁺¹ is 2 × 2ⁿ.
- Wie A kiest ("één stap erbij"), denkt lineair: n + 1.
- Wie B kiest ("n stappen erbij"), denkt aan kwadratisch (n² groeit met 2n + 1).
- Wie D kiest, ziet een macht en denkt "constant".
- Vervolgvraag: "Welk probleem uit de vorige les had zoveel mogelijkheden?" (alle routes van de handelsreiziger).
- Ging het mis, dan reken ik 2, 4, 8, 16 op het bord: het wordt straks de kern van de les.
- Tweede vraag, mondeling, uit B1.3 (een eerdere unit): "Hoeveel vergelijkingen heeft binair zoeken hoogstens nodig in een lijst van 1000 getallen?" Tien (1000, 500, 250, 125, 62, 31, 15, 7, 3, 1). Wie het niet weet, haalt het halveren nog niet op; ik laat het kort op het bord zien. Ik heb dit straks nodig bij het verschil tussen zoeken en alles proberen (slide 16).

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Om zeker de beste rugzak te weten moet je alle rugzakken proberen, en dat zijn er 2ⁿ (zelf ontdekt) | Nog geen namen voor het probleem |
| 1 | 7 | Eén kandidaat nakijken kost n stappen; het zoeken van de beste is het probleem | Geen slimmere aanpak |
| 2 | 10, 12 | Kleuren: ook veel kandidaten (3ⁿ), ook snel na te kijken | Geen "minimaal aantal kleuren" bewijzen |
| 3 | 13 | Een rooster is een kleurprobleem in vermomming | Geen planningsalgoritmen |
| 4 | 15 | Veel kandidaten, elk snel na te kijken: dat hebben ze gemeen | Geen P of NP |

**Ontdekken (slide 3 tot en met 5, 9 minuten).**

1. Slide 3, 3 minuten, tweetallen: de rugzak mag 10 kilo wegen, elk voorwerp heeft een gewicht en punten. Kies wat je meeneemt, zoveel mogelijk punten. Ik zeg niets over een aanpak. Ik loop rond en kijk wie systematisch werkt en wie gokt. Aan het eind steken tweetallen hun score op het wisbordje op; ik schrijf de hoogste op het bord (de beste is 30, dat weet de klas nog niet).
2. Slide 4, 4 minuten, demo: ik klik de rugzak van het tweetal met de hoogste score na. Vraag: "Hoe weet je zeker dat er niets beters is?" Verwacht: "Alles proberen". Dan "Toon de beste": 30 punten (slaapzak, eten, waterfles, regenjas, camera). De tent, het zwaarste en duurste voorwerp, zit er niet in. Vraag: "Hoeveel rugzakken zijn er eigenlijk?"
3. Slide 5, 2 minuten: elk voorwerp is erin of eruit; de tabel groeit per klik (2, 4, 8, 256, ruim een miljoen; 40 voorwerpen 18 minuten; 60 voorwerpen 37 jaar). Eerst voorspellen, dan klikken.

**Verbinding:** op slide 13 zeg ik hardop dat het rooster en de kleurgraaf hetzelfde probleem in twee weergaven zijn: een toets is een knoop, een leerling met twee toetsen is een kant, een tijdslot is een kleur.

Vragen die helpen: "Waarom dat voorwerp?", "Waarom verdubbelt het aantal?" Ik zeg tot slide 5 niets over 2ⁿ als naam; de klas kent het uit G1.1 en zegt het zelf.

Bij de demo's (slide 4, 5, 12 en 13) voorspelt de klas eerst, ik zeg waar ze op moet letten en een leerling verklaart wat er gebeurt. Op slide 5 en 12 let de klas op wat het getal doet bij elk voorwerp of elke knoop erbij; een leerling verklaart waarom het verdubbelt of keer drie gaat. Op slide 13 let de klas op wat een kant is; een leerling verklaart waarom twee toetsen van dezelfde leerling nooit in hetzelfde tijdslot mogen.

## Voordoen (hardop denken)

**Slide 7, 3 minuten (nakijken).** Eén klik per denkstap, de lijsten `gewichten` en `waarden` zijn de kolommen van slide 3.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Eén rugzak is een lijst van nullen en enen. Een 1 is: dit voorwerp neem ik mee. Kan ik zo'n rugzak snel nakijken?" |
| 1 (regel 4 tot 7) | "Ik loop één keer langs alle voorwerpen. Bij elk vraag ik: neem ik het mee? Zo ja, dan tel ik de kilo's en de punten erbij. Acht voorwerpen, acht keer kijken. Dat zijn n stappen." |
| 2 (regel 8 tot 10) | "Dan één vraag: is het te zwaar? Ja: min 1, de rugzak telt niet. Nee: dan geef ik de punten terug." |

Bij de code op slide 7 loop ik elke regel na en zeg ik de waarden hardop (`gewicht` en `waarde` na elk voorwerp). Haakt een leerling af, dan ga ik terug naar de tabel van slide 3 en reken ik met drie voorwerpen op het bord.

Voorbeeld: `keuze = [0, 1, 0, 1, 1, 1, 1, 0]` geeft 30. Zeg erbij: nakijken is snel, ook bij 1000 voorwerpen (1000 stappen). Het zoeken van de beste is het probleem.

**Slide 10, 5 minuten (kleuren).** De klas heeft figuur 1 twee minuten op papier geprobeerd (werkblad opdracht 1a). Dan klik ik, met bij elke knoop dezelfde twee vragen: "Welke buren hebben al een kleur? Welke kleuren zijn nog over?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik begin bij D: vier buren, dus een lastige knoop. D krijgt kleur 1." |
| 2 | "A is buur van D en mag dus geen 1 zijn. A krijgt 2." |
| 3 tot 6 | "B ligt naast D en A. Alleen 3 is over." En zo door voor E, F en G: steeds één kleur over. |
| 7 | "C ligt alleen naast A (2). Kleur 1 of 3 mag. Ik kies 1." |
| 8 | "H ligt naast A (2) en C (1). Alleen 3. Klaar: nul botsingen." |

Daarna: "Hoeveel kleuren had ik nodig?" Drie. "Kan het met twee?" Nee: A, B en D zijn alle drie elkaars buur.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Past tent, eten, waterfles, regenjas, boek in 10 kg? | B (nee, 12 kg) | 1 | De som voorwerp voor voorwerp samen nalopen |
| 2 | 9 | Twintig voorwerpen: hoeveel rugzakken? | D (ongeveer een miljoen) | 2 | Slide 5, drie klikken: elk voorwerp verdubbelt |
| 3 | 11 | Klopt deze kleuring? | C (één botsing, A en H) | 1 | Per kant nakijken (12 kanten, 12 stappen) |
| 4 | 14 | Een bedrijf plant 15 klussen in 4 tijdvakken. Welk probleem? | B (kleuren) | 3 | Slide 13: wat zijn de knopen, wat zijn de kanten? |
| 5 | 16 | R, K of G bij drie situaties | R, G, K | 3 | Werkblad opdracht 2a samen doen |

**Begeleide inoefening (slide 16, 3 minuten).** Ik doe: situatie 1 op het bord ("een maximum en een waarde: rugzak"). Wij doen: situatie 2 (iedereen schrijft, tegelijk omhoog). Jij doet: situatie 3. De klas schrijft R, K of G.

Wat de foute antwoorden betekenen:

- Moment 1, A of C: de leerling rekent verkeerd of vergeet een voorwerp. D: mist één voorwerp.
- Moment 2, A: telt 2 × 20. B: rekent 20 × 20. C: heeft 2³⁰ onthouden (ruim een miljard bij 30 voorwerpen).
- Moment 3, D ("dat zie je pas na alles proberen"): de leerling denkt dat nakijken even moeilijk is als zoeken. Dat is precies de misvatting van de les. A: kijkt niet bij elke kant. B: telt een kant dubbel.
- Moment 4, A: ziet "verdelen over" en denkt aan een rugzak; vraag: "Is er een gewicht of een waarde?" C of D: zoekt een bekend algoritme; terug naar slide 13.
- Moment 5, situatie 2 niet G: de leerling haalt "moeilijk" en "veel gegevens" door elkaar; vraag: "Hoe zoek je in een gesorteerde lijst?" (halveren, B1.3).

## Zelfstandig werken

**Slide 17, 11 minuten.** Alleen starten als moment 3, 4 en 5 goed gingen. Gingen ze slecht, dan doe ik opdracht 2a en 2b klassikaal en de leerlingen doen alleen opdracht 2 en 3.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4; vwo opdracht 3, 4 en 5. Twijfel je, begin dan met opdracht 2.
- Hoe: alleen, op papier, rekenmachine mag. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 5b (havo) of 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Kleuren, figuur 1 en 2 | in de les (was begeleide inoefening, voor slide 10 en 11) | idem | 0 (zit in de uitleg) |
| 2 | vastzetting | Rugzak, kleuren of geen: zes situaties | in de les | alleen als moment 5 tegenviel | 3 |
| 3 | vastzetting | Nakijken: rugzak en rooster | in de les (3a tot en met 3d) | in de les (3a tot en met 3c) | 4 (vwo 3) |
| 4 | vastzetting | Aantal kandidaten en tijd | 4a tot en met 4c in de les, 4d huiswerk | 4a tot en met 4c in de les | 3 |
| 5 | verdieping | Waarom 2ⁿ, en helpt een constante factor? | extra | 5a en 5b in de les | 4 |
| 6 | verdieping | Python: de tijd meten met `rugzak.py` | huiswerk | huiswerk | 15 |

Wat in elf minuten past, opstarten meegeteld: werkblad pakken en beginnen 1 minuut. Havo: opdracht 2 (3 minuten), 3 (4 minuten), 4a tot en met 4c (3 minuten). Vwo: opdracht 3a tot en met 3c (3 minuten), 4a tot en met 4c (3 minuten), 5a en 5b (4 minuten). Alles op papier, rekenmachine mag.

Huiswerk havo: opdracht 4d (3 minuten) en opdracht 6 (15 minuten, computer opstarten meegeteld): ongeveer 20 minuten. Huiswerk vwo: opdracht 6 (15 minuten) en wat van opdracht 5 niet af is (5 minuten): ongeveer 20 minuten. Het bestand [`rugzak.py`](rugzak.py) staat klaar; het draait in een paar seconden in elke Python 3-omgeving, bijvoorbeeld Thonny.

Wie bij moment 3, 4 of 5 fout had, werkt de eerste minuten met mij aan de makkelijkste opdracht (2a) en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die twijfelden. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij 3 en 4 "Hoe controleer je dat?".

De opdrachten van dit werkblad lezen geen code; alleen opdracht 6 draait een programma en meet de tijd. Daarom staan er op het werkblad geen labels traceren, uitleggen of schrijven.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Rugzak max 10 kg: slaapzak, kookset, eten, boek. Past hij? Hoeveel punten? (doel 1: past, 10 kg, 23 punten)
2. Je kleurt 10 knopen met 3 kleuren. Hoeveel kleuringen zijn er? (doel 2: 3¹⁰ = 59 049)
3. Zes kinderen, drie teams, ruziemakers niet samen. Welk probleem is dit? (doel 3: kleuren)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: 59 049 … %, 30 … %, 100 … %, anders … %. Vraag 3: kleuren … %, anders … %. Is minder dan 80% goed bij vraag 2, dan begin ik G1.5 met één extra opgave over 3ⁿ. Wie 30 of 100 schrijft, heeft keer drie met plus drie of een macht verward; die leerlingen krijgen opdracht 4b opnieuw.

**Slide 19, 1 minuut.** Vooruitblik: alles proberen kan niet. Toch maken programma's roosters en routes. Hoe? Dat is de volgende les (G1.5).

## Differentiatie havo/vwo

- **Havo:** kandidaten nakijken en tellen, het aantal uitrekenen met 2ⁿ en 3ⁿ, het type herkennen (opdracht 2 tot en met 4). Geen redenering waarom het 2ⁿ is.
- **Vwo:** daarnaast het waarom (opdracht 5a), en dat een constante factor niet helpt tegen exponentiële groei (5b). Ze koppelen dit aan G1.1. Voor leerlingen die vragen of "moeilijk" ooit bewezen is: dat is de vraag P tegen NP, de les G1.6 (alleen vwo). Ik beloof er verder niets over.
- **Sneller klaar (beide):** opdracht 5b (havo) of 6 (beide).
- **Meer steun nodig:** opdracht 2 eerst en daarna 3a en 3b; bij het kleuren de knopen met de meeste buren eerst.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een mogelijke oplossing | kandidaat | Een rugzak, kleuring of rooster dat je zou kunnen kiezen, goed of niet | Rugzak [0, 1, 0, 1, 1, 1, 1, 0] | Het getal 30 (dat is de waarde van een kandidaat) |
| Controleren of een kandidaat mag | nakijken | Van één kandidaat bepalen of hij mag en hoeveel hij waard is | Eén keer langs alle voorwerpen of kanten | Alle kandidaten proberen om de beste te vinden |
| Kleuren | kleurprobleem | Knopen kleuren zodat twee knopen met een kant ertussen een andere kleur krijgen | Toetsen in tijdsloten zetten | Een rugzak vullen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Moeilijk om te vinden is ook moeilijk om na te kijken | Antwoord D bij moment 3 | Slide 7: eerst laten zien dat nakijken n stappen kost | Eén keer langs alle kanten: 12 stappen | Hypothese |
| Veel gegevens betekent een moeilijk probleem | Zegt "moeilijk" bij zoeken of sorteren (moment 5) | Op slide 16 staat bewust een zoekvraag tussen de moeilijke problemen | Hoeveel kandidaten zijn er, en kun je er veel overslaan? (binair zoeken) | Hypothese |
| Het zwaarste of duurste voorwerp hoort in de beste rugzak | Pakt de tent (slide 3) | Op slide 3 zeg ik niets over een aanpak | Slide 4: de tent zit niet in de beste rugzak | Hypothese |
| Alles proberen telt n × n of 2 × n | Antwoord A of B bij moment 2 | Slide 5: eerst voorspellen, dan klikken | Elk voorwerp verdubbelt: 2 × 2 × 2 ... | Hypothese |
| Een constante factor lost het op (3 keer minder) | Opdracht 5b (vwo): zegt "slim proberen helpt" | Slide 12 laat zien dat 40 knopen nog eeuwen duren | Opdracht 5b: 129 jaar blijft onhaalbaar | Hypothese |
| Een rooster is iets anders dan kleuren | Antwoord A, C of D bij moment 4 | Slide 13: eerst laten gokken, dan klikken | Slide 13: toetsen worden knopen, tijdsloten kleuren | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- G1.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) met [figuur 1](figuur-1.svg) en [figuur 2](figuur-2.svg) (print het werkblad met de figuren; ze dienen doel 1), [antwoorden](antwoorden.md) en [`rugzak.py`](rugzak.py) voor opdracht 6 (doel 2).
- Wisbordjes en stiften (controle van begrip bij alle drie de doelen), briefjes voor het exit-ticket, rekenmachines (doel 2).
- De tijden in de tabel van slide 5 en 12 zijn berekend met de afspraak 10⁹ kandidaten per seconde (G1.1).
- Slide 4 is interactief en hangt niet aan het kliknummer: bedien hem in het venster dat de klas ziet. Slide 5, 10, 12, 13 en 16 hangen alleen aan het kliknummer.
- Een gewone rugzak met kleine gewichten is met een slimmere methode (dynamisch programmeren) wel snel op te lossen; het algemene probleem blijft moeilijk. Noem dit alleen als een leerling het vraagt.
