# Lesplan G1.1: Hoe hard groeit het werk?

| | |
| --- | --- |
| **Code** | G1.1 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G1 Complexiteit |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo vergelijken, vwo het verschil tussen exponentiële en polynomiale complexiteit uitleggen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen in thema G (de kern eindigt bij B1.7, en voor vwo B1.10; zie "Aanname") |
| **Volgende les** | G1.2 Algoritmen vergelijken op groei |
| **Voorkennis** | stappen tellen, de verdubbelproef, de woorden lineair en kwadratisch en de groeigrafiek (B1.7); het ergste geval (B1.2); binair zoeken: één stap erbij als de lijst twee keer zo lang wordt (B1.3); machten van 2 en 2¹⁰ ongeveer 1000 (wiskunde). Voor het huiswerk: een programma uitvoeren, `for`, een lijst met `append` (D1.8, D1.13, D1.14), `time.perf_counter()` (D1.21, B1.7) |

**Aanname over B1.10 en de rest van thema G.** B1.10 is alleen voor vwo. Havo-leerlingen kennen dus kwadratisch uit B1.7 maar nog geen exponentiële groei; voor hen is de ontdekking van vandaag nieuw. Vwo-leerlingen hebben exponentieel en de O-notatie in B1.10 gezien (de wachttijd-puzzel, 2ⁿ, "grootste term, factor weg"). Voor hen is deze les geen herhaling van die puzzel: ik haal in de ophaalvraag alleen de verdubbelproef op, en de vwo-route verdiept met het waarom (opdracht 4: waarom bij nᵏ de factor constant is en bij 2ⁿ niet) en met een exponentiële groei die lang onschuldig lijkt (opdracht 5). Wat vwo uit B1.10 herkent, benoem ik op slide 10 in één zin. De O-notatie komt vandaag niet terug. Van G1.2 en verder neem ik alleen de titels aan uit curriculum.md.

**Kernbegrippen van thema G (hier voor het eerst gedefinieerd).** Latere lessen van het thema gebruiken deze woorden in deze betekenis:

- **Probleem en algoritme.** Een probleem is een vraag met een gewenst antwoord ("wat is de kortste ronde langs deze steden?"). Een algoritme is een manier om het op te lossen. Eén probleem kan meerdere algoritmen hebben, snel en traag (B1.2 en B1.3).
- **n.** De omvang van de invoer: het aantal spelers, getallen of steden.
- **Complexiteit** van een algoritme: hoe het aantal stappen in het ergste geval groeit als n groter wordt.
- **Groeiklasse:** de soort groei waar een algoritme bij hoort (lineair, kwadratisch, exponentieel, ...).
- **Polynomiaal:** het aantal stappen is nᵏ voor een vaste k (n, n², n³), of een som van zulke termen. Bij verdubbelen van n wordt het werk een vaste factor groter (× 2ᵏ).
- **Exponentieel:** het aantal stappen is een vast getal tot de macht n, zoals 2ⁿ. Eén n erbij geeft een vaste factor erbij (bij 2ⁿ: × 2), en verdubbelen van n kwadrateert het werk.
- **Haalbaar:** het algoritme is binnen redelijke tijd klaar. Voor deze lessen: binnen één dag op een computer die 10⁹ stappen per seconde doet. Anders is het **onhaalbaar** voor die n.

Wat deze les niet doet: n log n, n! en andere groeiklassen (G1.2 en G1.3), problemen die zelf moeilijk zijn (G1.3 en verder), de formele O-definitie, het bewijs dat een groei exponentieel is, en geheugengebruik.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. uit een tabel met het aantal stappen bij n, 2n en n + 1 **afleiden** of het werk polynomiaal of exponentieel groeit (toepassen). Je laat het zien door de factoren uit te rekenen en de soort groei op te schrijven;
2. in eigen woorden **uitleggen** wat complexiteit is en wat het verschil is tussen polynomiaal en exponentieel (begrijpen). Je laat het zien door in eigen woorden op te schrijven waar n staat en wat dat doet;
3. **bepalen** of een algoritme met een gegeven aantal stappen haalbaar is binnen een dag (toepassen). Je laat het zien door het aantal stappen om te rekenen naar een tijd en ja of nee op te schrijven.

Waarom dit ertoe doet: voor elk programma dat met veel gegevens werkt, bepaalt de groei of het over een seconde klaar is of nooit. Dit is het eerste woord van een thema over wat een computer wel en niet kan: bij sommige problemen zit het probleem in de groei zelf, niet in de computer.

De doelen komen op slide 8, na de ontdekking: de leerlingen zien eerst zelf dat het ene werk rustig groeit en het andere ontploft. De slide toont per doel het werkwoord en het criterium. Dat een snellere computer bij exponentiële groei weinig helpt, komt aan bod in opdracht 3 (havo) en 4d (vwo), maar is geen doel van deze les en zit niet in het exit-ticket.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Ophaalvraag: kwadratisch bij n keer drie, wisbordjes; mondelinge vraag over binair zoeken; dan het overzicht van het thema | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 4, 5, 6, 7 | Handdrukken en teams: tellen, patroon, voorspellen | Telt in tweetallen n = 3 en 4, voorspelt n = 7, 10 en 30 |
| 0:13 | Leerdoelen | 8 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1, controle 1 | 9, 10, 11 | Complexiteit; polynomiaal en exponentieel; wisbordvraag | Schrijft, steekt op |
| 0:18 | Voordoen, controle 2 | 12, 13 | Twee proefjes op vier geheime algoritmen; wisbordvraag | Voorspelt, deelt mee, steekt op |
| 0:25 | Uitleg stap 3, controle 3 | 14, 15 | De tijdmuur: wanneer is werk niet meer haalbaar (langer dan een dag)? Wisbordvraag | Voorspelt per klik, rekent n = 46 |
| 0:31 | Begeleide inoefening, controle 4 | 16 | Werkblad opdracht 1: ik doe, wij doen, jij doet | Vult tabellen in, schrijft de soort groei |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 3 + 10 + 1 + 4 + 7 + 6 + 5 + 10 + 4 = 50 minuten (ontdekken 10: slide 4 drie, slide 5 vier, slide 6 twee, slide 7 één; stap 1 drie en controle 1 één; voordoen zes en controle 2 één; tijdmuur vijf en controle 3 één; begeleide inoefening vijf en controle 4 zit daar in; exit-ticket drie en vooruitblik één).

De tijden in de tabel lopen door tot 0:50: 0:13 doelen duurt één minuut, 0:14 tot 0:18 stap 1 (met controle 1), 0:18 tot 0:25 voordoen (met controle 2), 0:25 tot 0:31 tijdmuur (met controle 3), 0:31 tot 0:36 begeleide inoefening, 0:36 tot 0:46 zelfstandig, 0:46 tot 0:50 afsluiting. In de tabel staan de begintijden; de ontdekking loopt van 0:03 tot 0:13.

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 6 minuten, waarin de klas voor elke klik voorspelt en het nieuwe getal deelt.

Loopt de les uit: slide 6 (voorspellen voor n = 10 en 30) wordt twee minuten korter doordat ik alleen n = 30 laat voorspellen, en slide 14 klik ik sneller door (alleen n = 40, 50 en 60). Daarna kort ik het zelfstandig werken in tot 7 minuten: alleen opdracht 2 en een begin van 3a of 4a; de rest is huiswerk. Controle 1 tot en met 4 en het exit-ticket sla ik nooit over: daar zitten alle drie de doelen.

## Voorkennis activeren

**Slide 2 en 3, 3 minuten.** De ophaalvraag en de mondelinge vraag duren twee minuten, het overzicht van het thema (slide 3) de derde. Ophaalvraag uit B1.7: een algoritme doet bij n = 100 ongeveer 10 000 stappen en groeit kwadratisch. Ongeveer hoeveel bij n = 300? Iedereen schrijft een letter, op mijn teken tegelijk omhoog.

- Goed antwoord: C (90 000). Drie keer zo breed, drie keer zo hoog: negen keer zoveel (de driehoek van B1.7).
- Wie A (30 000) kiest, denkt lineair: drie keer zoveel.
- Wie B (60 000) telt of rekent verkeerd (3 + 3, of zes keer).
- Wie D (900 000) heeft een nul te veel.
- Vervolgvraag voor vwo: "Wat zegt O(n²) hier?" (hoogstens ongeveer c keer n² stappen, B1.10). Meer niet.
- Tweede vraag, mondeling, uit B1.3: "Binair zoeken heeft bij 1000 elementen hoogstens 10 vergelijkingen. Hoeveel bij 2000?" Elf: één halvering erbij. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Wie 20 zegt, denkt dat dubbel zoveel werk bij een dubbele lijst hoort: dat is het lineaire denken waar vandaag tegenover komt te staan.

**Slide 3, het overzicht van het thema.** Direct na de opener: vier punten over de lijn van de komende lessen. Ik zeg wat het thema oplevert (je kunt zien welk werk een computer niet meer aankan) en hoe de lessen aansluiten: vandaag de groei, dan algoritmen vergelijken op groei, dan problemen waar niemand een snel algoritme voor kent, en als laatste goed genoeg en (voor vwo) P en NP. Ik kondig niets aan dat niet in een les van dit thema staat.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6 | Het ene werk groeit rustig (handdrukken), het andere ontploft (teams), zelf ontdekt | Nog geen namen |
| 1 | 9, 10 | Complexiteit is de groei van het aantal stappen met n; er zijn twee grote soorten: polynomiaal en exponentieel | Geen n log n, geen n!, geen O-notatie |
| 2 | 12 | Twee proefjes: verdubbel n, en tel er één bij. Constante factor bij verdubbelen is polynomiaal; constante factor bij één erbij is exponentieel | Geen bewijs, alleen het patroon |
| 3 | 14 | Haalbaar is binnen een dag; bij 2ⁿ wordt n = 50 al onhaalbaar en helpt een snellere computer nauwelijks | Geen formele tijdberekening met logaritmen (alleen vwo, opdracht 4d) |

**Ontdekken (slide 4 tot en met 7, 10 minuten).**

1. Slide 4, 3 minuten, tweetallen: "n = 3: Sam, Noor en Daan. Tel de handdrukken. Schrijf alle teams op, ook het lege team en het team met allemaal." Daarna n = 4. Goed: 3 en 8 (leeg, S, N, D, SN, SD, ND, SND), 6 en 16.
2. Slide 5, 4 minuten: de teller. Elke klik is één speler erbij. Voor elke klik schrijft iedereen op het wisbordje wat hij verwacht. Handdrukken: 1, 3, 6, 10, 15, 21. Teams: 4, 8, 16, 32, 64, 128. Vraag: "Waarom verdubbelt het aantal teams?" (elk bestaand team kan de nieuwe speler wel of niet bevatten).
3. Slide 6, 2 minuten: voorspel n = 10 en n = 30. Handdrukken: 45 en 435. Teams: 1024 en 1 073 741 824. Dat laatste verrast bijna iedereen.
4. Slide 7, 1 minuut: "Het ene werk groeit rustig, het andere ontploft." Meer zeg ik niet.

**Verbinding:** op slide 14 (de tijdmuur) ga ik terug naar de teams van slide 6, n = 30 en een team per seconde: wat daar eindeloos leek, zet ik nu naast de grens van een dag (van ontdekking naar berekening).

**Demo's.** Bij elke demo voorspelt de klas eerst op het wisbordje. Slide 5 (teller): de klas let op wat er met het getal gebeurt bij één speler erbij; een leerling verklaart waarom het aantal teams verdubbelt. Slide 6: de klas let op hoe ver haar gok van het getal zit; een leerling zegt waarom teams zoveel sneller groeien dan handdrukken. Slide 12 (proefjes): de klas let op of de factor gelijk blijft; een leerling verklaart waarom rij D niet polynomiaal is. Slide 14 (tijdmuur): de klas let op welke balk de gele lijn van een dag haalt; een leerling verklaart waarom de balk bij elke n erbij twee keer zo lang wordt.

Ik zeg tot slide 7 niets over kwadratisch of exponentieel. Vragen die helpen: "Wat gebeurt er met het getal als er één speler bij komt?", "Hoe weet je dat je geen team mist?".

## Voordoen (hardop denken)

**Slide 12, 6 minuten.** Vier geheime algoritmen A tot en met D. Ik weet alleen het aantal stappen bij n = 10; ik wil weten hoe het werk groeit. Ik doe twee proefjes en deel steeds het nieuwe getal door het oude. Eén klik per denkstap:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Vier geheime algoritmen. Ik weet alleen hoeveel stappen ze bij n = 10 doen. Ik wil weten hoe het werk groeit. Ik doe twee proefjes. Proefje 1: n twee keer zo groot." |
| 1 | "20 en dan 40. Ik deel elk nieuw getal door het oude. A: 100 gedeeld door 50 is 2, en 200 gedeeld door 100 ook 2. B: 4 en 4. C: 8 en 8. D: 1024 en dan 1 048 576. Dat is niet steeds dezelfde factor, hij wordt zelf steeds groter. Mijn regel: kijk of de factor gelijk blijft." |
| 2 | "Proefje 2: n maar één erbij, 11. A: 55 gedeeld door 50 is 1,1. B: 1,21. C: 1,331. Een beetje meer. D: 2048 gedeeld door 1024 is precies 2. Eén erbij en het werk verdubbelt, bij elke n." |
| 3 | "A, B en C: bij verdubbelen blijft de factor gelijk en één erbij valt mee. Polynomiaal. D: bij elke n erbij verdubbelt het werk. Exponentieel." |

Dit is geen programmeerles: de code (opdracht 6) is huiswerk, dus ik loop in de les geen code regel voor regel na. Het voordoen is hier het delen van getallen.

Daarna eerlijk: "Vier getallen bewijzen niets. Ze laten een patroon zien dat bij de formule hoort. De formule bewijst het." (vwo-opdracht 4).

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 11 | Welke teller is exponentieel? n³, 2ⁿ, n(n − 1)/2, 1000n | B (2ⁿ) | 2 | Slide 10 terug en per optie vragen: waar staat n? |
| 2 | 13 | 800, 1600, 3200 stappen bij n = 10, 11, 12: welke groei? | C (exponentieel) | 1 | Slide 12 klik 2 terug; rij verdubbelen tot n = 20 |
| 3 | 15 | 2ⁿ duurt bij n = 40 achttien minuten. Tot welke n binnen een dag? | A (n = 46) | 3 | De verdubbelrij 18, 36, 72, ... samen op het bord |
| 4 | 16 | Opdracht 1c: polynomiaal of exponentieel, en de factor van n = 10 naar n = 11 | exponentieel, × 2 | 1 | Opdracht 1c nog een keer samen; zelfstandig werken wordt korter |

**Begeleide inoefening (slide 16, 5 minuten), werkblad opdracht 1.**

- 1a (ik doe): "Ik deel 140 door 70 en 280 door 140: beide 2. Eén erbij: 77 gedeeld door 70 is 1,1. Dus polynomiaal, zelfs lineair."
- 1b (wij doen, tweetallen): 300, 363, 1200, 4800. Verwacht: × 4 en × 4, en 1,21. Kwadratisch.
- 1c (jij doet): 5120, 10 240, 5 242 880, 5 497 558 138 880. Na 1c op het wisbordje: polynomiaal of exponentieel, en de factor van n = 10 naar n = 11. Pas dan klik ik.

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling ziet een macht en kijkt niet waar n staat. C: ook polynomiaal. D: een grote factor maakt het niet exponentieel; het blijft lineair.
- Moment 2, A: de leerling ziet "twee keer zoveel" en denkt aan verdubbelen van n. Vraag: "Wat is hier verdubbeld, n of de stappen?" B en D: de leerling raadt een polynomiale naam zonder te delen.
- Moment 3, B (n = 120): de leerling rekent lineair, 18 minuten erbij per n. C (n = 41): stopt na één verdubbeling. D (n = 50): heeft onthouden dat n = 50 dertien dagen is en rekent niet.
- Moment 4, polynomiaal: de leerling deelt 5 242 880 door 10 240, ziet 512 en snapt niet dat de factor zelf groeit. Antwoord × 1,1: de leerling kijkt naar het verschil, niet naar de factor.

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als moment 3 en 4 goed gingen. Ging moment 4 slecht, dan doe ik opdracht 1c opnieuw klassikaal en de leerlingen doen alleen opdracht 2.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3a en 3b; vwo opdracht 2, 4a en 4b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: havo opdracht 3c, vwo opdracht 4c.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Haalbaar binnen een dag: vier berekeningen (a tot en met d); 2e is huiswerk | in de les (a tot en met d) | in de les (a tot en met d) | 5 |
| 3 | verdieping | Teams in je klas; 1000 keer snellere computer | 3a en 3b in de les, 3c huiswerk | niet | 4 |
| 4 | synthese | Waarom de factor constant is (formules) | niet | 4a en 4b in de les, 4c en 4d huiswerk | 4 |
| 5 | verdieping | Exponentieel met grondtal 1,01 | extra | huiswerk | 8 |
| 6 | verdieping | Python: teams tellen en de tijd meten | huiswerk | huiswerk | 15 |

Wat in tien minuten past, opstarten meegeteld. Havo: het werkblad pakken (1 minuut), opdracht 2a tot en met 2d met rekenmachine (5 minuten), opdracht 3a en 3b (4 minuten). Vwo: het werkblad pakken (1 minuut), opdracht 2a tot en met 2d (4 minuten), opdracht 4a en 4b (5 minuten). Alles gaat op papier; een rekenmachine mag.

Huiswerk havo: opdracht 2e (3 minuten), opdracht 3c (3 minuten) en opdracht 6 (15 minuten, computer opstarten meegeteld): ongeveer 20 tot 25 minuten. Huiswerk vwo: opdracht 2e (3 minuten), opdracht 4c en 4d (6 minuten), opdracht 5 (8 minuten) en opdracht 6 (15 minuten): ongeveer 30 tot 35 minuten. Opdracht 6 heeft een computer nodig; het bestand [`teams.py`](teams.py) staat klaar.

Ik loop eerst langs de leerlingen die bij moment 3 of 4 twijfelden. Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2a, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?", bij 3 en 4 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een algoritme doet bij n = 5, 6 en 7 achtereenvolgens 32, 64 en 128 stappen. Welke groei? Hoeveel stappen bij n = 10? (doel 1; exponentieel, 1024)
2. Leg in eigen woorden uit wat exponentieel betekent en geef één verschil met polynomiaal. (doel 2; n staat in de macht, één n erbij is een vaste factor erbij; bij polynomiaal staat n onderaan en geeft verdubbelen een vaste factor)
3. Een algoritme doet n² stappen, een ander 2ⁿ. De computer doet 10⁹ stappen per seconde. Is n = 100 000 haalbaar in een dag? (doel 3; n²: 10¹⁰ stappen is 10 seconden, haalbaar; 2ⁿ: al bij n = 60 is het 36 jaar, onhaalbaar)

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, "heel snel" of "heel groot" … %. Vraag 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 2, dan hebben die leerlingen de naam nog niet gekoppeld aan "n staat in de macht". Ik begin G1.2 dan met de ophaalvraag over exponentieel op slide 2 van G1.2 en geef daar extra tijd aan het verschil met polynomiaal.

**Slide 19, 1 minuut.** Vooruitblik: twee algoritmen voor dezelfde taak. Wat betekent de groei voor de keuze die je maakt? Dat is G1.2.

## Differentiatie havo/vwo

- **Havo:** tabellen met n, 2n en n + 1 lezen, de woorden polynomiaal en exponentieel, rekenen met "een dag" (opdracht 2 en 3). Geen formules voor het waarom, geen logaritme.
- **Vwo:** daarnaast het waarom met formules: (2n)ᵏ = 2ᵏ · nᵏ, 2ⁿ⁺¹ = 2 · 2ⁿ en 2²ⁿ = (2ⁿ)² (opdracht 4), de grens n = 46 met log₂ (4d), en een exponentiële groei met een klein grondtal (opdracht 5) die pas laat ontploft. Ze koppelen het aan O(nᵏ) en O(2ⁿ) uit B1.10, maar de notatie wordt niet opnieuw geoefend.
- **Sneller klaar (beide):** havo opdracht 3c, vwo opdracht 4c (staat ook op slide 17), of opdracht 6: in Python meten dat de tijd per extra speler ongeveer verdubbelt.
- **Meer steun nodig:** bij opdracht 1 staan de factoren al klaar in een extra rij; de leerling deelt en vult in.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Hoe het werk groeit met n | complexiteit | Hoe het aantal stappen in het ergste geval groeit als n groter wordt | Alle teams langslopen: 2ⁿ stappen | Hoeveel seconden een programma op mijn computer duurt |
| n onderaan | polynomiaal | Het aantal stappen is nᵏ voor een vaste k, of een som daarvan | n², n³ | 2ⁿ |
| n in de macht | exponentieel | Het aantal stappen is een vast getal tot de macht n | 2ⁿ | 1000n |
| Klaar binnen een dag | haalbaar | Het algoritme is binnen een dag klaar bij 10⁹ stappen per seconde | n² bij n = 1 000 000 | 2ⁿ bij n = 50 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een grote factor maakt het exponentieel (1000n) | Antwoord D bij moment 1 | Bij elke optie vragen "waar staat n?" | Verdubbel n: 1000n wordt maar twee keer zoveel | Hypothese |
| Exponentieel is gewoon heel snel groeien | "Het groeit heel hard" op het exit-ticket | Het woord exponentieel pas na proefje 2 geven, en altijd met "n in de macht" | Vraag waar n staat; proefje 2 laat het verschil zien | Hypothese |
| Elke n erbij telt er een vast aantal bij (lineair denken) | Antwoord B bij moment 3 (n = 120) | Eerst laten voorspellen op slide 6 en dan pas het getal laten zien | Verdubbelrij op het bord | Wagenaar en Sagaria (1975), "Misperception of exponential growth", Perception & Psychophysics 18: mensen onderschatten exponentiële groei |
| Een snellere computer lost het wel op | Zegt dit bij slide 14 | De tijdmuur laten zien voordat de snellere computer ter sprake komt | 1000 keer sneller is bij 2ⁿ maar 10 erbij (opdracht 3c) | Hypothese |
| Klein getal in de tabel betekent snel algoritme | Kiest bij opdracht 2e op de beginwaarde | Bij elke tabel vragen "en bij grotere n?" | Verder verdubbelen tot de getallen elkaar inhalen | Hypothese |
| Het algoritme is moeilijk = het probleem is moeilijk | Zegt "teams tellen is een moeilijk probleem" | Steeds "dit algoritme" zeggen, niet "dit probleem" | Geen probleem: alle teams *langsgaan* is trage aanpak; G1.3 gaat over problemen waar niemand een snelle aanpak voor kent | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- G1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (de controlemomenten), briefjes voor het exit-ticket, rekenmachines (doel 3: de dagberekening met grote getallen).
- [`teams.py`](teams.py) voor opdracht 6 (doel 1: het verdubbelen per extra speler zelf meten), klaar te zetten in de digitale leeromgeving. Het draait in een paar seconden in elke Python 3-omgeving, bijvoorbeeld Thonny. Er komt geen foutmelding voor, dus er is geen verschil tussen Python 3.11 en oudere versies. Waarschuwing aan de leerlingen: n = 25 of hoger vult het geheugen.
- Slide 5, 12 en 14 hangen alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Gebruikte feiten: 10⁹ stappen per seconde is een rekenafspraak voor deze lessen (een gewone computer doet ongeveer 10⁸ tot 10⁹ eenvoudige stappen per seconde in een compiled programma; Python is trager, de lessen gebruiken de afspraak om te rekenen). De leeftijd van het heelal, ongeveer 13,8 miljard jaar, komt uit metingen van de Planck-satelliet (2018) (bron: Planck Collaboration, Planck 2018 results. VI. Cosmological parameters, A&A 641, A6 (2020), arXiv:1807.06209, https://arxiv.org/pdf/1807.06209, geraadpleegd 2026-12-08).
