# Lesplan G1.2: Algoritmen vergelijken op groei

| | |
| --- | --- |
| **Code** | G1.2 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G1 Complexiteit |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo vergelijken, vwo het verschil tussen exponentiële en polynomiale complexiteit uitleggen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G1.1 Hoe hard groeit het werk? |
| **Volgende les** | G1.3 Het handelsreizigersprobleem |
| **Voorkennis** | polynomiaal en exponentieel, groeiklasse, complexiteit, n, haalbaar binnen een dag en de rekenafspraak van 10⁹ stappen per seconde (G1.1); selection sort doet n(n − 1)/2 vergelijkingen (B1.5, B1.7); merge sort splitst en voegt samen in lagen (B1.6); binair zoeken: telkens halveren (B1.3); de verdubbelproef en kwadratisch (B1.7). Voor het huiswerk: een programma uitvoeren, `random`, functies met `return` (D1.10, D1.11) |

**Aanname over G1.1 en B1.10.** G1.1 is de eerste les van thema G. Ik neem uit G1.1 over: **n** (omvang van de invoer), **complexiteit** (groei van het aantal stappen met n), **groeiklasse**, **polynomiaal** (nᵏ), **exponentieel** (2ⁿ), **haalbaar** (binnen een dag bij 10⁹ stappen per seconde), en het patroon van twee proefjes (n verdubbelen en n + 1). Havo-leerlingen kennen B1.10 niet (alleen vwo): voor hen is **n · log₂ n** en het kruispunt van twee algoritmen nieuw. Vwo-leerlingen kennen uit B1.10 de O-notatie en "een O(n²)-algoritme kan bij kleine n beter zijn dan een O(n)-algoritme" (vaste factor c en grens n₀). Voor hen is slide 13 een herkenning en gaat de vwo-route (opdracht 5) verder met n · log₂ n en met de winst van een snellere computer. De O-notatie komt vandaag niet terug.

**Aanname over G1.3.** G1.3 gaat over het handelsreizigersprobleem. Dit wordt in G1.3 uitgewerkt; ik beloof hier alleen één slotvraag ("Welke groei gaat nog harder dan 2ⁿ?") en dat G1.3 begint met de ophaalvraag over het kruispunt (slide 2 van G1.3), omdat het exit-ticket van vandaag daarop sorteert. Van G1.4 en verder neem ik alleen de titels aan uit curriculum.md.

**Nieuwe begrippen van deze les.** **log₂ n**: hoe vaak je n kunt halveren tot er 1 overblijft. **n · log₂ n**: de groeiklasse van merge sort. **De ladder**: log₂ n, n, n · log₂ n, n², n³, 2ⁿ, van langzaam naar snel groeiend. **Kruispunt**: het n waarbij twee algoritmen evenveel stappen doen.

Wat deze les niet doet: n!, grafen en echt moeilijke problemen (G1.3 en verder), de formele O-definitie (alleen vwo, B1.10), logaritmes met andere grondtallen, en het bewijs dat merge sort n · log₂ n vergelijkingen doet (we gebruiken de bovengrens en de proeven).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de groeiklassen log₂ n, n, n · log₂ n, n², n³ en 2ⁿ van langzaam naar snel groeiend **ordenen** (begrijpen). Je laat het zien door ze op volgorde te schrijven;
2. **berekenen** tot welk n een algoritme met een gegeven groeiklasse binnen een gegeven aantal stappen klaar is (toepassen). Je laat het zien door dat n op te schrijven na wortel, verdubbelen of proberen;
3. twee algoritmen **vergelijken** door bij een gegeven n hun aantal stappen te berekenen en het kruispunt te vinden (toepassen). Je laat het zien door op te schrijven welk algoritme wint en met hoeveel stappen.

Waarom dit ertoe doet: wie een algoritme kiest voor veel gegevens, moet eerst naar de groei kijken. Een slimmer algoritme levert meer op dan een snellere computer, en dat is de reden dat informatici zoveel moeite doen voor de algoritmen die we kennen.

De doelen komen op slide 6, na de ontdekking: de leerlingen zien eerst zelf dat merge sort in dezelfde seconde bijna 900 keer zoveel getallen sorteert. De slide toont per doel het werkwoord en het criterium. Het koppelen van algoritmen aan hun groeiklasse (opdracht 2a) en wat een snellere computer oplevert (slide 12) horen bij de uitleg, maar zijn geen doelen die ik toets.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over exponentieel (G1.1), wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Wie sorteert de meeste getallen in een seconde? Zeven proeven | Schat, steekt duim omhoog of omlaag bij elke proef |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, controle 1 | 7, 8, 9 | Halveren, n · log₂ n, de ladder; wisbordvraag | Voorspelt, schrijft, steekt op |
| 0:17 | Voordoen, controle 2 | 10, 11 | Het grootste n vinden, hardop denken; wisbordvraag | Volgt mee, voorspelt, steekt op |
| 0:23 | Uitleg stap 2 | 12 | Wat levert een 1000 keer snellere computer op? | Voorspelt per klik |
| 0:25 | Uitleg stap 3, controle 3 | 13, 14 | Het kruispunt van 1000 · n en n²; wisbordvraag | Kiest X of Y, rekent n = 40 |
| 0:29 | Begeleide inoefening, controle 4 | 15 | Werkblad opdracht 1: ik doe, wij doen, jij doet | Rekent, schrijft, steekt op |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 3 + 8 + 1 + 5 + 6 + 2 + 4 + 5 + 12 + 4 = 50 minuten (ontdekken 8: slide 3 twee, slide 4 vijf, slide 5 één; uitleg stap 1 vijf met controle 1 erin; voordoen vijf plus controle 2 is zes; stap 2 twee; stap 3 drie plus controle 3 is vier; begeleide inoefening vijf met controle 4 erin; zelfstandig twaalf; afsluiting vier).

Het langste stuk uitleg achter elkaar is 5 minuten: het voordoen op slide 10, en ook slide 12 en 13 samen (0:23 tot 0:28), waarin de klas bij elke klik voorspelt.

**Loopt de les uit.** Eerst vervalt slide 12 (de computer die 1000 keer sneller is): ik laat alleen de rij n² en 2ⁿ zien en noem de rest. Dan vervalt de proef n = 44 000 en n = 30 000 000 op slide 4 (ik zeg de uitkomst). Het zelfstandig werken wordt dan tien minuten: opdracht 2 en 4. Controle 1 tot en met 4 en het exit-ticket sla ik nooit over: daar zitten alle drie de doelen.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit G1.1: "Welke zin hoort bij exponentieel, zoals 2ⁿ?" Iedereen schrijft een letter, op mijn teken tegelijk omhoog.

- Goed antwoord: A (n in de macht; één n erbij is × 2).
- B beschrijft kwadratisch: n onderaan, verdubbelen geeft × 4. De leerling koppelt aan "verdubbelen" en niet aan waar n staat.
- C: de leerling koppelt "exponentieel" aan "groot", de fout die ik na het exit-ticket van G1.1 verwachtte ("heel snel").
- D: de leerling denkt aan een andere naam voor een macht.
- Als minder dan 80% goed heeft: twee proefjes van G1.1 op het bord, bij n² en 2ⁿ, met n = 10, 11, 20.
- Tweede vraag, mondeling, uit B1.3: "Je zoekt met binair zoeken in 1000 getallen. Hoeveel vergelijkingen heb je hoogstens nodig?" Tien. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Wie 500 of 1000 zegt, denkt aan lineair zoeken. Dit getal heb ik straks nodig bij het halveren op slide 7.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Merge sort sorteert in dezelfde tijd bijna 900 keer zoveel getallen als selection sort (zelf ontdekt) | Nog geen naam voor de groei van merge sort |
| 1 | 7, 8 | log₂ n is hoe vaak je kunt halveren; merge sort doet ongeveer n · log₂ n stappen; zes groeiklassen op een ladder | Geen exacte telling van merge sort, geen bewijs |
| 2 | 10, 12 | Het grootste n bij een aantal stappen: wortel, derdemachtswortel, verdubbelen, proberen. Een snellere computer levert bij elke klasse iets anders op | Geen formule met logaritmes (alleen vwo, opdracht 5c) |
| 3 | 13 | Kruispunt: bij kleine n wint soms de zwaardere groeiklasse, bij grote n altijd de lichtere | Geen O-notatie, geen formeel bewijs |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, 2 minuten, tweetallen: "Een computer doet 10⁹ stappen per seconde. Hoeveel getallen sorteert selection sort in één seconde? En merge sort? Schrijf een schatting op." Selection sort kunnen ze narekenen: n(n − 1)/2 voor n = 10 000 is bijna 50 miljoen. Voor merge sort zeg ik alleen dat het bij een miljoen getallen ongeveer twintig miljoen vergelijkingen doet.
2. Slide 4, 5 minuten: zeven proeven met een klik per proef. Voor elke klik zeg ik n, de klas steekt duim omhoog of omlaag voor "past in een seconde". A: 10 000 past, 100 000 niet, 44 000 past net. B: 1 000 000 past, 10 miljoen past, 100 miljoen niet, 30 miljoen past.
3. Slide 5, 1 minuut: "Bijna 900 keer zoveel." 39 620 077 gedeeld door 44 721 is ongeveer 886.

**Verbinding:** op slide 7 en 8 koppel ik elke groeiklasse aan een algoritme dat ze kennen: binair zoeken (B1.3) is het halveren, lineair zoeken (B1.2), merge sort (B1.6), selection sort (B1.5) en alle teams langslopen (G1.1) staan op de ladder (van vorige lessen naar deze les).

**Demo's.** Bij elke demo voorspelt de klas eerst. Slide 4: de klas let op de as, waar elk streepje tien keer zoveel is; een leerling verklaart waarom B zoveel meer getallen haalt. Slide 7: de klas let op hoe klein het getal blijft; een leerling verklaart waarom een miljard maar dertig keer halveert. Slide 8: de klas let op welke balk het langst wordt; een leerling verklaart waarom 2ⁿ de pagina afloopt. Slide 12: de klas let op hoeveel groter n wordt; een leerling verklaart waarom 2ⁿ er maar 10 bij krijgt. Slide 13: de klas let op wie de minste stappen heeft; een leerling verklaart waarom de winnaar na n = 1000 wisselt.

Ik zeg tot slide 5 niets over n log n. Vragen die helpen: "Waarom past B zoveel meer?" en "Wat gebeurt er met de balk als n tien keer zo groot wordt?"

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Het grootste n bij 10⁹ stappen voor n², n³, 2ⁿ en n · log₂ n. Eén klik per rij, eerst voorspellen.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "n² moet hoogstens een miljard zijn. Welk getal keer zichzelf is een miljard? Dat is de wortel. Mijn rekenmachine zegt 31 622,8. Dus n = 31 622, want 31 623 is net te veel." |
| 2 | "n³ is een miljard. Een miljard is duizend keer duizend keer duizend. Dus n = 1000. Hier heb ik de rekenmachine niet nodig." |
| 3 | "2ⁿ: hier is geen wortel voor, dus ik verdubbel. 2¹⁰ is 1024, ongeveer duizend. 2²⁰ ongeveer een miljoen. 2³⁰ is 1 073 741 824: net boven een miljard. Dus n = 29." |
| 4 | "n keer log₂ n kan ik niet omkeren. Dan probeer ik, zoals bij de proeven: 30 miljoen past, 40 miljoen niet. Met de rekenmachine kom ik uit op 39 620 077." |

Daarna eerlijk: "Ik vraag steeds eerst: wat is het omgekeerde van wat dit algoritme doet? Dan controleer ik met het getal erbij en erboven."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welke rij groeit van langzaam naar snel? | C (log₂ n, n, n², 2ⁿ) | 1 | Slide 8 terug; per klasse vragen hoeveel cijfers het getal heeft bij n = 1000 |
| 2 | 11 | n³ stappen, 10¹² beschikbaar: grootste n? | B (10 000) | 2 | n³ = 10⁹ geeft 1000; nu 1000 keer zoveel stappen: 10 keer zoveel n |
| 3 | 14 | 50 · n² en 2000 · n: wanneer gelijk? | D (n = 40) | 3 | Samen n = 10, 40, 100 invullen voor beide |
| 4 | 15 | Opdracht 1c: 2ⁿ met 10¹² stappen | 39 | 2 | Opdracht 1c nog een keer; zelfstandig werken wordt korter |

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 1.** 1a (ik doe): "n² is een miljoen, dus n is de wortel: 1000." 1b (wij doen, tweetallen): n² met 10¹⁰: 100 000. 1c (jij doet): 2ⁿ met 10¹² stappen. Na 1c op het wisbordje, daarna pas klikken: 39.

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling zet n² voor log₂ n. B: de leerling zet 2ⁿ en log₂ n op de verkeerde plek. D: de leerling zet 2ⁿ voor n²; bij n = 10 lijken ze gelijk (1024 tegen 100).
- Moment 2, A: de leerling rekent verkeerd. C: de leerling gebruikt de wortel. D: de leerling neemt het antwoord bij 10⁹ stappen.
- Moment 3, A: de leerling deelt 2000 door 100. B: de leerling deelt 50 door 2. C: een nul te veel.
- Moment 4: 40 (afgerond), 12 of 100 (deelt of kijkt naar de exponent van 10), 10⁶ (gebruikt n²).

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als moment 3 en 4 goed gingen. Ging moment 4 slecht, dan doe ik opdracht 1c opnieuw klassikaal en de leerlingen doen alleen opdracht 2 en 4.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3a, 3b en 4; vwo opdracht 2, 4, 5a en 5b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 3c of 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Groeiklassen koppelen en n = 1024 invullen | in de les | in de les | 4 |
| 3 | verdieping | Een uur: grootste n bij n² en een 100 keer snellere computer | 3a en 3b in de les, 3c huiswerk | niet | 5 |
| 4 | vastzetting | A: 100 n, B: n²; kruispunt | 4a en 4b in de les, 4c huiswerk | 4a en 4b in de les, 4c huiswerk | 3 |
| 5 | synthese | 20 n log₂ n tegen n²; winst van snellere computers | niet | 5a en 5b in de les, 5c huiswerk | 5 |
| 6 | verdieping | Python: vergelijkingen tellen bij selection sort en merge sort | huiswerk | huiswerk | 15 |

Wat in twaalf minuten past, opstarten meegeteld. Havo: werkblad pakken (1 minuut), opdracht 2 (3 minuten), opdracht 3a en 3b (5 minuten), opdracht 4a en 4b (3 minuten). Vwo: werkblad pakken (1 minuut), opdracht 2 (3 minuten), opdracht 4a en 4b (3 minuten), opdracht 5a en 5b (5 minuten). Alles gaat op papier; een rekenmachine mag.

Huiswerk havo: opdracht 3c (4 minuten), 4c (2 minuten) en 6 (15 minuten, computer opstarten meegeteld): ongeveer 20 tot 25 minuten. Huiswerk vwo: opdracht 4c (2 minuten), 5c (6 minuten) en 6 (15 minuten): ongeveer 25 minuten. Opdracht 6 heeft een computer nodig; het bestand [`sorteren.py`](sorteren.py) staat klaar.

Ik loop eerst langs de leerlingen die bij moment 3 of 4 twijfelden. Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2a, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Hoe controleer je dat?", bij 4 en 5 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Zet op volgorde van langzaam naar snel groeiend: n², 2ⁿ, n · log₂ n, n, log₂ n. (doel 1; log₂ n, n, n · log₂ n, n², 2ⁿ)
2. Een algoritme doet n² stappen. De computer doet 10⁹ stappen per seconde. Grootste n in 10 seconden? (doel 2; 10¹⁰ stappen, n = 100 000)
3. P doet 50 · n² stappen, Q doet 2000 · n. Wie wint bij n = 1000, en met hoeveel stappen? (doel 3; Q: 2 000 000 tegen 50 000 000)

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, fout … %. Vraag 2: 100 000 … %, 10¹⁰ of 10⁵ zonder n … %, anders … %. Vraag 3: Q … %, P … %. Is minder dan 80% goed bij vraag 3, dan hebben die leerlingen niet naar n gekeken (ze kiezen P omdat 50 kleiner is dan 2000). Ik begin G1.3 dan met de ophaalvraag over het kruispunt op slide 2 van G1.3 en geef daar extra tijd aan.

**Slide 18, 1 minuut.** Vooruitblik: "Welke groei gaat nog harder dan 2ⁿ?" Dat is het begin van G1.3.

## Differentiatie havo/vwo

- **Havo:** de ladder, het grootste n berekenen, het kruispunt van twee algoritmen (opdracht 2, 3 en 4). Geen formule voor de winst van een snellere computer.
- **Vwo:** daarnaast n · log₂ n tegen n² met een vaste factor (opdracht 5a en 5b), en met een formule uitleggen waarom de winst per groeiklasse verschilt (opdracht 5c). Ze koppelen het aan de O-notatie uit B1.10; die wordt niet opnieuw geoefend.
- **Sneller klaar (beide):** havo opdracht 3c, of opdracht 6 in Python (staat ook op slide 16).
- **Meer steun nodig:** bij opdracht 1 en 2 staan de wortels en de machten van 2 klaar op het bord (2¹⁰ tot en met 2⁴⁰).

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Soort groei van het aantal stappen | groeiklasse | De soort groei waar een algoritme bij hoort, zoals n of n² | Merge sort: n · log₂ n | Het aantal seconden op mijn computer |
| Hoe vaak je kunt halveren | log₂ n | Hoe vaak je n kunt halveren tot er 1 overblijft | log₂ 1024 = 10 | n gedeeld door 2 |
| Waar twee algoritmen evenveel doen | kruispunt | Het n waarbij twee algoritmen evenveel stappen doen | 50 · n² en 2000 · n bij n = 40 | Het n waarbij één algoritme klaar is |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| n · log₂ n is bijna hetzelfde als n² | Zet n · log₂ n naast n² bij ordenen | De ladder bij n = 1000 laten zien voordat ze ordenen | Ladder bij n = 1000: 9966 tegen een miljoen | Hypothese |
| Kleine getallen in de tabel bepalen de keuze | Antwoord B op controle 3, of P kiezen op het exit-ticket | Bij elke tabel vragen "en bij grotere n?" | Kruising op slide 13: verder rekenen tot n = 1 000 000 | Hypothese |
| Wortel gebruiken bij elke macht | Antwoord C bij controle 2 | Eerst vragen "wat is het omgekeerde van wat dit algoritme doet?" | Wat is het omgekeerde van n³? | Hypothese |
| 2ⁿ en n² zijn bij n = 10 ongeveer gelijk, dus altijd | Antwoord D bij controle 1 | Altijd twee waarden van n naast elkaar zetten | Verdubbelen: n = 20 geeft 400 en ruim een miljoen | Hypothese |
| Een snellere computer is de oplossing | Zegt dit bij slide 12 | Eerst laten voorspellen wat 1000 keer sneller oplevert | Per klasse laten zien: 2ⁿ maar 10 erbij | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- G1.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (de controlemomenten), briefjes voor het exit-ticket, rekenmachines (doel 2: wortel en machten).
- [`sorteren.py`](sorteren.py) voor opdracht 6 (doel 3: twee algoritmen vergelijken op echte tellingen), klaar te zetten in de digitale leeromgeving (bijvoorbeeld Thonny). Er komt geen foutmelding voor, dus er is geen verschil tussen Python 3.11 en oudere versies.
- Slide 4, 7, 8, 10, 12 en 13 hangen alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Gebruikte feiten: 10⁹ stappen per seconde is de rekenafspraak van G1.1. n · log₂ n is een bovengrens voor merge sort (bij 8 getallen 24, de echte telling in B1.6 is 17). Het aantal atomen in het waarneembare heelal is een grove schatting van ongeveer 10⁸⁰ (schattingen lopen van 10⁷⁸ tot 10⁸²) (bron: Universe Today, How Many Atoms Are There in the Universe? (vergelijk Live Science/Space.com: ongeveer 10⁸²), https://www.universetoday.com/36302/atoms-in-the-universe/, geraadpleegd 2026-12-08).
