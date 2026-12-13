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
| **Voorkennis** | n, complexiteit, polynomiaal, exponentieel, haalbaar en 10⁹ stappen per seconde (G1.1); selection sort doet n(n − 1)/2 vergelijkingen (B1.5, B1.7); merge sort voegt samen in lagen (B1.6); binair zoeken halveert (B1.3). Voor het huiswerk: functies met `return` (D1.10, D1.11) |

**Havo en vwo.** Voor havo zijn n · log₂ n en het kruispunt nieuw. Vwo kent uit B1.10 de O-notatie en weet dat een O(n²)-algoritme bij kleine n kan winnen; voor hen is slide 13 herkenning en gaat opdracht 5 verder. De O-notatie komt vandaag niet terug.

**Nieuwe begrippen.** **log₂ n**: hoe vaak je n kunt halveren tot er 1 over is. **n · log₂ n**: de groeiklasse van merge sort. **De ladder**: log₂ n, n, n · log₂ n, n², n³, 2ⁿ. **Kruispunt**: de n waarbij twee algoritmen evenveel stappen doen.

Niet in deze les: n! en grafen (G1.3), logaritmen met een ander grondtal en het bewijs dat merge sort n · log₂ n vergelijkingen doet.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de groeiklassen log₂ n, n, n · log₂ n, n², n³ en 2ⁿ van langzaam naar snel groeiend **ordenen** (begrijpen). Je laat het zien door ze op volgorde te schrijven.
2. **berekenen** tot welke n een algoritme binnen een gegeven aantal stappen klaar is (toepassen). Je laat het zien met een wortel, door te verdubbelen of door te proberen.
3. twee algoritmen **vergelijken** door bij een gegeven n hun stappen te berekenen en het kruispunt te vinden (toepassen). Je laat het zien door op te schrijven welk algoritme wint en met hoeveel.

De doelen komen pas op slide 6: de klas ziet eerst zelf dat merge sort in dezelfde seconde bijna 900 keer zoveel getallen sorteert.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over exponentieel | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Wie sorteert de meeste getallen in een seconde? | Schat, duim omhoog of omlaag |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: de ladder | 7 tot 9 | Halveren, de ladder, wisbordvraag | Voorspelt, schrijft op |
| 0:17 | Voordoen | 10 en 11 | Het grootste n vinden, wisbordvraag | Voorspelt, schrijft op |
| 0:23 | Uitleg: snellere computer | 12 | Wat levert 1000 keer sneller op? | Voorspelt per klik |
| 0:25 | Uitleg: kruispunt | 13 en 14 | 1000 · n tegen n², wisbordvraag | Kiest X of Y, rekent |
| 0:29 | Begeleide inoefening | 15 | Werkblad opdracht 1 | Rekent mee |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 5 minuten: het voordoen op slide 10, en slide 12 en 13 samen. De klas voorspelt bij elke klik.

> **Loopt de les uit?** Laat op slide 12 alleen n² en 2ⁿ zien en noem de rest. Sla op slide 4 de proeven met 44 000 en 30 miljoen over en zeg de uitkomst. Het zelfstandig werken wordt dan 10 minuten: opdracht 2 en 4. Sla controle 1 tot en met 6 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Welke zin hoort bij exponentieel, zoals 2ⁿ?" Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (n in de macht; één n erbij is × 2).
- B: dat is kwadratisch. De leerling denkt aan verdubbelen, niet aan waar n staat.
- C: de leerling koppelt exponentieel aan "groot", de fout uit het exit-ticket van G1.1.
- D: de leerling denkt dat het een andere naam voor een macht is.

Onder de 80%: doe de twee proefjes van G1.1 op het bord met n² en 2ⁿ. Vraag daarna mondeling: "Binair zoeken in 1000 getallen: hoeveel vergelijkingen hoogstens?" Tien. Dat getal heb je nodig op slide 7.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Merge sort sorteert in dezelfde tijd bijna 900 keer zoveel | Een naam voor die groei |
| 1 | 7 en 8 | log₂ n is halveren; merge sort doet ongeveer n · log₂ n stappen; de ladder | Een exacte telling |
| 2 | 10 en 12 | Het grootste n: wortel, verdubbelen of proberen; wat een snellere computer oplevert | Een formule (vwo, opdracht 5) |
| 3 | 13 | Bij kleine n wint soms de zwaardere groeiklasse, bij grote n nooit | O-notatie |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over n log n.

1. Slide 3, in tweetallen: "Hoeveel getallen sorteert elk algoritme in één seconde? Schrijf een schatting op." Selection sort kunnen ze narekenen met n(n − 1)/2. Over merge sort zeg je alleen: "Bij een miljoen getallen doet het ongeveer twintig miljoen vergelijkingen."
2. Slide 4: zeven proeven. Zeg bij elke klik n; de klas steekt de duim omhoog als het in een seconde past. Wijs op de as: elk streepje is tien keer zoveel.
3. Slide 5: 39 620 077 gedeeld door 44 721 is ongeveer 886. "Het verschil zit in de groei, niet in de computer."

**Slides 7 en 8, 4 minuten.** Op slide 7 schrijft de klas bij elke klik een getal op. Leg uit: merge sort voegt samen in log₂ n lagen en elke laag bekijkt alle n getallen. Sluit slide 7 af met moment 1: "Is log₂ 16 gelijk aan 8, ja of nee?" Op slide 8 koppel je elke klasse aan een algoritme dat ze kennen: binair zoeken, lineair zoeken, merge sort, selection sort, alle teams (G1.1). Sluit slide 8 af met moment 2: "Mijn programma duurt 0,4 seconden. Is dat een groeiklasse, ja of nee?"

**Slide 12, 2 minuten.** Vraag bij elke klik: "Hoeveel groter wordt n?" n: 1000 keer, n log n: ruim 700 keer, n²: 32 keer, n³: 10 keer, 2ⁿ: maar 10 erbij. Laat de klas daarna op het wisbordje toepassen op een nieuw geval: "Een computer is 100 keer sneller. Hoeveel keer zo groot wordt n bij n²?" (10 keer, want √100 = 10.)

**Slide 13, 3 minuten.** Vraag bij elke klik: "Wie heeft de minste stappen, X of Y?" Zeg daarna: "Y lijkt beter tot n = 1000. Kies je op een tabel met alleen kleine n, dan kies je verkeerd."

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Het grootste n bij 10⁹ stappen. Eén klik per rij; de klas voorspelt eerst.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "n² mag hoogstens een miljard zijn. Welk getal keer zichzelf is een miljard? De wortel: 31 622,8. Dus n = 31 622." |
| 2 | "n³: een miljard is duizend keer duizend keer duizend. Dus n = 1000." |
| 3 | "Voor 2ⁿ is er geen wortel, dus ik verdubbel. 2³⁰ is net meer dan een miljard. Dus n = 29." |
| 4 | "n keer log₂ n kan ik niet omkeren. Dus ik probeer: 30 miljoen past, 40 miljoen niet. De rekenmachine geeft 39 620 077." |

Sluit af met: "Ik vraag eerst wat het omgekeerde is. Daarna controleer ik met het getal erboven."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Is log₂ 16 gelijk aan 8, ja of nee? | Nee (4) | 1 | Halveer 16 samen op het bord: 16, 8, 4, 2, 1 |
| 2 | 8 | "Mijn programma duurt 0,4 seconden." Is dat een groeiklasse, ja of nee? | Nee | 1 | Vraag: "Zegt 0,4 seconden hoe het werk groeit als n groter wordt?" |
| 3 | 9 | Welke rij groeit van langzaam naar snel? | C (log₂ n, n, n², 2ⁿ) | 1 | Terug naar slide 8: hoeveel cijfers bij n = 1000? |
| 4 | 11 | n³ stappen, hoogstens 10¹²: grootste n? | B (10 000) | 2 | n³ = 10⁹ geeft 1000; 1000 keer zoveel stappen geeft 10 keer zo'n grote n |
| 5 | 14 | Wanneer zijn 50 · n² en 2000 · n gelijk? | D (n = 40) | 3 | Vul samen n = 10, 40 en 100 in |
| 6 | 15 | Opdracht 1c: 2ⁿ, hoogstens 10¹² | 39 | 2 | Doe 1c samen met 2¹⁰, 2²⁰, 2³⁰, 2⁴⁰ |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling deelt door 2 in plaats van te tellen hoe vaak je kunt halveren.
- Moment 2, Ja: de leerling verwart de meettijd van één run met een groeiklasse.
- Moment 3, A: n² vóór log₂ n. B: log₂ n achteraan, omdat "log" onbekend voelt. D: 2ⁿ vóór n²; bij kleine n liggen ze dicht bij elkaar.
- Moment 4, C: de leerling neemt de wortel. D: het antwoord bij 10⁹, niet aangepast.
- Moment 5, A, B of C: een rekenfout bij het delen.
- Moment 6, 40: afgerond. 12 of 100: kijkt naar de exponent van 10. 10⁶: neemt de wortel.

**Slide 15, 5 minuten: werkblad opdracht 1.**

1. Doe 1a voor: "n² is een miljoen, dus n is de wortel: 1000."
2. Doe 1b samen op het wisbordje. Geef hulp als vraag ("Welk getal keer zichzelf is 10¹⁰?"), niet als antwoord (100 000).
3. 1c doet iedereen alleen, daarna moment 6 op het wisbordje.

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als moment 5 en 6 goed gingen. Een rekenmachine mag.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | Groeiklassen herkennen, n = 1024 | in de les | in de les |
| 3a en 3b | n² binnen een uur, 100 keer snellere computer | in de les | niet |
| 3c en 3d | 2ⁿ binnen een uur | klaar of huiswerk | niet |
| 4a en 4b | 100 · n tegen n², het kruispunt | in de les | in de les |
| 4c | Kiezen bij een miljoen getallen | huiswerk | huiswerk |
| 5a tot en met 5c | Vaste factor tegen groeiklasse | niet | in de les |
| 5d tot en met 5f | Wat levert een snellere computer op? | niet | klaar of huiswerk |
| 6 | Python: selection sort en merge sort tellen | huiswerk | huiswerk |

Opdracht 6 heeft een computer nodig, ongeveer 15 minuten. Wie bij moment 5 of 6 twijfelde, maakt eerst opdracht 2a met jou. Vraag tijdens het rondlopen "Hoe controleer je dat?" of "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Zet op volgorde van langzaam naar snel: n², 2ⁿ, n · log₂ n, n, log₂ n. (doel 1)
2. n² stappen, 10⁹ stappen per seconde. Grootste n in 10 seconden? (doel 2; n = 100 000)
3. P doet 50 · n² stappen, Q doet 2000 · n. Wie wint bij n = 1000, en met hoeveel? (doel 3; Q, 2 miljoen tegen 50 miljoen)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 Q … %, P … %. Kiest meer dan 20% P, dan kijken ze niet naar n: begin G1.3 dan met extra tijd voor de ophaalvraag over het kruispunt.

**Slide 18, 1 minuut.** Vooruitblik: "Welke groei gaat nog harder dan 2ⁿ?" Dat is het begin van G1.3.

## Differentiatie havo/vwo

- **Havo:** de ladder, het grootste n en het kruispunt (opdracht 2, 3 en 4). Geen formule voor de winst van een snellere computer.
- **Vwo:** n · log₂ n tegen n² met een vaste factor, en met een formule uitleggen waarom de winst per groeiklasse verschilt (opdracht 5).
- **Sneller klaar:** havo 3c, vwo 5d, of opdracht 6.
- **Meer steun nodig:** zet de wortels en de machten van 2 (2¹⁰ tot en met 2⁴⁰) op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Soort groei | groeiklasse | De soort groei waar een algoritme bij hoort | Merge sort: n · log₂ n | Seconden op mijn computer |
| Hoe vaak je kunt halveren | log₂ n | Hoe vaak je n kunt halveren tot er 1 over is | log₂ 1024 = 10 | n gedeeld door 2 |
| Evenveel stappen | kruispunt | De n waarbij twee algoritmen evenveel stappen doen | 50 · n² en 2000 · n bij n = 40 | De n waarbij één algoritme klaar is |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| n · log₂ n is bijna n² | Zet ze naast elkaar bij ordenen | Laat de ladder bij n = 1000 zien | 9966 tegen een miljoen | hypothese |
| Kleine getallen in de tabel bepalen de keuze | Kiest P op het exit-ticket | Vraag bij elke tabel "en bij grotere n?" | Slide 13: reken door tot een miljoen | hypothese |
| Bij elke macht de wortel nemen | Moment 4, C | Vraag "wat is het omgekeerde?" | Wat is het omgekeerde van n³? | hypothese |
| 2ⁿ en n² liggen dicht bij elkaar | Moment 3, D | Zet altijd twee waarden van n naast elkaar | n = 20: 400 tegen ruim een miljoen | hypothese |
| Een snellere computer is de oplossing | Bij slide 12 | Laat eerst voorspellen | 2ⁿ krijgt maar 10 erbij | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines.
- [`sorteren.py`](sorteren.py) voor opdracht 6, klaargezet in de digitale leeromgeving. Het draait zonder foutmelding in elke Python 3-versie.
- n · log₂ n is een bovengrens voor merge sort: bij 8 getallen 24, de echte telling in B1.6 is 17. Het aantal atomen in het heelal is een grove schatting van ongeveer 10⁸⁰ (schattingen van 10⁷⁸ tot 10⁸²): Universe Today, "How Many Atoms Are There in the Universe?", https://www.universetoday.com/36302/atoms-in-the-universe/, geraadpleegd 8 december 2026.
