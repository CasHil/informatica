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

Deze les valt in leerjaar 5 en B1.7 in leerjaar 4: haal de verdubbelproef op slide 2 echt op. B1.9 kondigde aan dat deze les uitrekent hoe snel "alles proberen" groeit; dat is opdracht 6. Woorden in deze les: **exponentieel**, **polynomiaal**, **groeiklasse**, **O-notatie**, **vaste factor c** en **grens n₀**. Noem exponentieel pas na de ontdekking.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitrekenen** hoe groot n mag zijn bij een gegeven tijd, en wat een snellere computer oplevert bij n, n², n³ en 2ⁿ (toepassen). Je laat het zien door de grootste n op te schrijven en te zeggen hoeveel erbij komt bij een computer die 1000 keer zo snel is.
2. van een stappenformule de groeiklasse **bepalen** en in O-notatie schrijven (toepassen). Je laat het zien door bij 5n³ + 40n² + 100 de O-notatie op te schrijven en vier groeiklassen op volgorde te zetten.
3. **uitleggen** wat "is O(n²)" precies zegt en waarom een O(n²)-algoritme bij kleine n beter kan zijn dan een O(n)-algoritme (begrijpen). Je laat het zien door c en n₀ te noemen en een n te geven waarbij het O(n²)-algoritme minder stappen doet.

De doelen komen op slide 6, na de ontdekking: de klas vindt eerst zelf dat duizend keer sneller bij 2ⁿ maar tien erbij geeft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de verdubbelproef | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | De wachttijdpuzzel, voorspellen voor elke klik | Voorspelt n in tweetallen |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: exponentieel | 7 en 8 | n + 1 verdubbelt het werk; wisbordvraag | Rekent n = 42 uit |
| 0:16 | Uitleg: polynomiaal | 9 en 10 | De groeigrafiek; wisbordvraag | Wijst aan, kiest een letter |
| 0:21 | Voordoen | 11 en 12 | Hardop bij 3n² + 5n + 20; wisbordvraag | Zegt mee, kiest een letter |
| 0:27 | Uitleg: c en n₀ | 13 en 14 | Wat O precies zegt; wisbordvraag | Rekent n = 7, 8 en 9 na |
| 0:32 | Begeleide inoefening | 15 | Doet de eerste rij voor, laat dan los | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 5 minuten, met bij elke klik een vraag aan de klas.

> **Loopt de les uit?** Laat op slide 4 alleen de rij 2ⁿ voorspellen en doe bij opdracht 1a alleen de eerste en de laatste rij. Kort daarna het zelfstandig werken in tot 6 minuten; de basisroute maakt opdracht 3 thuis. Sla slide 13, controle 1, 4 en 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** De stappen 5, 20, 80, 320 bij n = 10, 20, 40, 80: hoe groeit het? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (kwadratisch). Elke verdubbeling van n geeft × 4.
- B: deelt niet (20 / 5 is 4, niet 2). A: ziet alleen dat er iets bij komt. D: denkt dat je een formule nodig hebt.

Daarna twee vragen, mondeling:

- "In B1.7 verdubbelden we n. Vandaag doen we n + 1." Zeg er verder niets over.
- Schrijf op het bord: `stappen = 0`, `for i in range(5):`, daarin `for j in range(5):` en `stappen = stappen + 1`. "Wat is `stappen` aan het eind?" 25. Tien: telt de lussen op. Vijf: ziet de binnenste lus niet. Noem het nog geen n².

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Bij 2ⁿ geeft een 1000 keer snellere computer maar 10 erbij | Namen |
| 1 | 7 | Exponentieel: n + 1 verdubbelt het werk | 3ⁿ, n! |
| 2 | 9 | 2ⁿ wint uiteindelijk van elke macht van n | Een bewijs |
| 3 | 11 | O-notatie: houd de grootste term, laat de factor weg | De definitie |
| 4 | 13 | Wat O precies zegt: c en n₀ | Ω en Θ |

**Slides 3 tot 5, 9 minuten.**

1. Slide 3: "Een computer doet 1 miljard stappen per seconde. Hoe groot mag n zijn als je 1 seconde wacht?" Laat tweetallen voor elke klik een getal opschrijven. Klik door: 1 miljard, 31 622, 1000, 29. Vraag: "Waarom zo klein?" 2¹⁰ is ongeveer 1000, dus 2³⁰ is ongeveer 10⁹.
2. Slide 4: dezelfde vraag voor een computer die 1000 keer zo snel is. n wordt × 1000, n² × 32, n³ × 10, en 2ⁿ gaat van 29 naar 39. "Zou je voor dit algoritme die computer kopen?"
3. Slide 5: "Duizend keer sneller geeft bij 2ⁿ maar 10 erbij. Een slimmer algoritme wint van een snellere computer."

**Slide 7, 2 minuten.** Zeg: "Exponentieel is het omgekeerde van binair zoeken: daar gaf n verdubbelen één stap erbij, hier geeft één erbij een verdubbeling." Daarna controle 1.

**Slide 9, 4 minuten.** Vraag voor elke klik: "Waar gaat deze lijn heen?" Bij n = 10 haalt 2ⁿ de lijn van n³ in. Geef de namen: machten van n heten polynomiaal, 2ⁿ exponentieel. Ook n¹⁰ verliest, vanaf n = 59 (opdracht 5). Daarna controle 2.

**Verbinding:** op slide 11 komt B1.7 opdracht 5c terug: de "/ 2" in n(n − 1)/2 mocht weg, en nu zie je waarom. Op slide 13 komen K en L uit B1.7 terug: bij kleine n kan het O(n²)-algoritme minder stappen doen.

## Voordoen (hardop denken)

**Slide 11, 5 minuten.** Een algoritme doet 3n² + 5n + 20 stappen. Stel jezelf steeds twee vragen: "Welke term wint bij grote n?" en "Wat doet de rest?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "n = 10: 3n² is 300, de rest 70. Totaal 370, ongeveer 3,7 keer n²." |
| 2 | "n = 100: 3n² is bijna alles. Totaal gedeeld door n² is 3,05." |
| 3 | "n = 1000: 3,005." |
| 4 | "n = 10 000: 3,0005. De 5n en de 20 doen er steeds minder toe. De 3 blijft: een vaste factor." |

Geef dan de regel: "Houd de grootste term en laat de vaste factor weg. 3n² + 5n + 20 is O(n²)." Een vaste factor verandert niet wat verdubbelen doet. Daarna controle 3.

**Slide 13, 4 minuten.** Denk hardop verder:

1. "Het totaal is ongeveer 3 keer n². Is het hoogstens 3 keer n²? Nee, er komt altijd 5n + 20 bij. Dan neem ik 4."
2. De klas rekent n = 7 na op het wisbordje: 202 tegen 196, nog te veel. Klik.
3. Dan n = 8 en n = 9: 252 tegen 256, 308 tegen 324. "Vanaf 8 blijft het eronder, want n² groeit harder dan 5n + 20."
4. Klik 4 geeft de zin: er is een vaste factor c en een grens n₀, en vanaf n₀ zijn het hoogstens c · n² stappen. Hier c = 4 en n₀ = 8; c = 5 en n₀ = 5 mag ook (opdracht 4b).

Daarna controle 4.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | 2ⁿ: n = 40 kost 18 minuten. Hoe lang n = 42? | A (73 minuten) | 1 | Slide 7, klik 1 en 2 |
| 1b | 8 | Is n¹⁰ exponentieel? (ja of nee) | Nee | 1 | Herhaal: exponentieel is 2ⁿ, waar n in de macht staat; bij n¹⁰ staat n onderaan |
| 2 | 10 | Welk algoritme groeit bij grote n het snelst? | B (2ⁿ) | 2 | Slide 9, klik 4: wat gebeurt er na n = 10? |
| 2b | 10 | Is 2ⁿ polynomiaal? (ja of nee) | Nee | 2 | Herhaal: polynomiaal is een macht van n; bij 2ⁿ staat n in de macht |
| 3 | 12 | 5n³ + 40n² + 100: welke O-notatie? | D (O(n³)) | 2 | Slide 11, klik 4 |
| 3b | 12 | Bij n = 10 doet 3n² + 5n + 20 precies 370 stappen. Is 370 de O-notatie? (ja of nee) | Nee | 2 | Herhaal: de O-notatie noemt de groeiklasse, O(n²), geen aantal stappen |
| 4 | 14 | P: 100n, Q: n². Wanneer heeft Q meer stappen? | A (200) | 3 | Schrijf n = 10, 50, 100, 200 uit op het bord |
| 5 | 15 | Opdracht 1b: 1024 keer zo snel, tot welke n? | 50 | 1 | Slide 7: de rij 30, 31, 40, 50 |

Wat een fout antwoord betekent:

- Moment 1, B (20 minuten): lineair gedacht. C (37): één keer verdubbeld. D (146): te vaak verdubbeld.
- Moment 1b, ja: de leerling noemt elke snelle groei exponentieel.
- Moment 2b, ja: de leerling noemt alles met een macht polynomiaal.
- Moment 3b, ja: de leerling ziet de O-notatie als een aantal stappen bij één n.
- Moment 2, C (n¹⁰): kijkt naar kleine n. D: laat zich leiden door de factor 5000. A: kiest de grootste constante.
- Moment 3, A: kiest de term met de grootste factor (40). B (O(n⁵)): telt de machten op. C: kiest de snelste groei die hij kent.
- Moment 4, B (100): daar zijn ze gelijk. C of D: ziet niet dat Q bij kleine n minder heeft.
- Moment 5, 1024 · 40: lineair gedacht. 41 of 42: ziet niet dat 1024 tien verdubbelingen is.

**Slide 15, 5 minuten: werkblad opdracht 1.**

- De eerste rij van 1a doe jij op het bord: grootste term 5n³, factor weg, O(n³).
- De tweede rij in tweetallen: O(n²). De derde rij alleen: O(2ⁿ), want 2ⁿ wint van n⁵.
- Klik dan en laat 1b op het wisbordje beantwoorden (moment 5).

## Zelfstandig werken

**Slide 16, 8 minuten.** Begin pas als controle 3, 4 en 5 goed gingen. Anders doe je opdracht 3a klassikaal.

De slide noemt twee routes: basis en verdieping. De eerste twee minuten werkt iedereen alleen. Alles op papier, met een rekenmachine. Wie klaar is, maakt opdracht 6.

| Opdracht | Inhoud | Basis | Verdieping |
| --- | --- | --- | --- |
| 2 | Wachttijden bij n² en 2ⁿ; een snellere computer | a en b in de les, c en d thuis | niet |
| 3 | Schrijf in O-notatie | in de les | a in de les |
| 4 | Wat O precies zegt: c en n₀ | niet | a en b in de les, c tot en met e thuis |
| 5 | n¹⁰ tegenover 2ⁿ | niet | a beginnen in de les, b thuis |
| 6 | Cadeaus kiezen: 2ⁿ combinaties | thuis | thuis |
| 7 | Python: `rugzak.py` | extra | extra |

Huiswerk: basis ongeveer 15 minuten, verdieping ongeveer 20 minuten. Wie bij controle 3, 4 of 5 fout had, begint met jou aan 2a (basis) of 3a (verdieping). Loop eerst langs wie bij controle 4 B of C koos. Vraag "Hoe controleer je dat?" (opdracht 2 en 3) of "Wat is je volgende stap?" (opdracht 4 en 5).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Een computer van 1000 keer zo snel: wat levert dat op bij 2ⁿ en bij n²? (doel 1; ongeveer 10 erbij, en n wordt ongeveer 32 keer zo groot)
2. Zet n², 2ⁿ, n en n³ op volgorde van groei. Schrijf 7n³ + 100n in O-notatie. (doel 2; n, n², n³, 2ⁿ; O(n³))
3. Wat zegt "is O(n²)"? Waarom wint O(n) niet bij elke n? (doel 3; vanaf een zekere n hoogstens een vaste factor keer n²; bij kleine n kan n² minder zijn, zoals n² tegen 100n bij n < 100)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %, "O(n) wint altijd" … %. Wie schrijft dat O(n) altijd wint, ziet niet dat O alleen over grote n gaat. Is een vraag onder de 80%, begin B2.1 dan met één wisbordvraag van dat soort.

**Slide 18, 1 minuut.** Vooruitblik op B2.1: hoe je gegevens opslaat, bepaalt hoe snel een algoritme is.

## Differentiatie havo/vwo

Deze les is alleen voor vwo; de differentiatie zit in de twee routes.

- **Basis:** rekenen met wachttijden (opdracht 2) en de regel van de O-notatie (opdracht 3). De definitie met c en n₀ hoeven ze niet zelf te gebruiken.
- **Verdieping:** de definitie met c en n₀ (opdracht 4) en 2ⁿ tegenover n¹⁰ (opdracht 5). Opdracht 4c tot en met 4e laat zien dat O een bovengrens is; we noemen steeds de kleinste klasse die past.
- **Sneller klaar:** opdracht 6 op papier, thuis opdracht 7.
- **Meer steun nodig:** vul bij opdracht 1a de eerste twee rijen samen in; laat bij opdracht 2 alleen de kolom n² en de rij n = 40 doen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Exponentieel | exponentieel | Eén erbij bij n verdubbelt het aantal stappen | 2ⁿ | n¹⁰ |
| Polynomiaal | polynomiaal | Groei als een macht van n | n³ | 2ⁿ |
| O-notatie | O-notatie | Vanaf een grens n₀ hoogstens c keer de grootste term | 3n² + 5n + 20 is O(n²) | Het precieze aantal stappen bij één n |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een snellere computer lost een traag algoritme op | Wil bij 2ⁿ een betere computer kopen | Slide 3 en 4 eerst laten voorspellen | Slide 4: × 1000 geeft maar 10 erbij | hypothese |
| Een grote macht (n¹⁰) is erger dan exponentieel | Kiest n¹⁰ bij controle 2 | Slide 9: laat elke lijn aanwijzen | Opdracht 5: vanaf n = 59 wint 2ⁿ | hypothese |
| De term met de grootste factor wint | Kiest 40n² boven 5n³ | Vraag op slide 11 steeds "Welke term wint bij grote n?" | Kijk bij grote n: de factor verdwijnt | hypothese |
| O(n) is bij elke n sneller dan O(n²) | "n is altijd minder" | Slide 13: O zegt niets over kleine n | Controle 4: 100n tegen n² bij n < 100 | hypothese |
| Machten optellen | Schrijft n² + n³ als O(n⁵) | Zeg bij slide 11: houd één term | Houd de grootste term | hypothese |
| O is een gelijkheid | "Het is precies O(n²)" | Laat op slide 13 eerst c en n₀ zoeken | O is een bovengrens met c en n₀ | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines.
- [`rugzak.py`](rugzak.py) voor opdracht 7 (extra), klaargezet in de digitale leeromgeving. De tijden hangen af van de computer: meet vooraf zelf n = 16 en pas 0,09 in opdracht 7a aan als het sterk afwijkt.
- Slide 3, 4, 7, 9, 11 en 13 zijn animaties: vooruit en terug klikken geeft steeds hetzelfde beeld.
- Bron voor de leeftijd van het heelal (slide 7, opdracht 6d): ongeveer 13,8 miljard jaar, Planck Collaboration (2020), Planck 2018 results. VI. Cosmological parameters, Astronomy & Astrophysics 641, A6, https://doi.org/10.1051/0004-6361/201833910 (geraadpleegd 7 december 2026). 2¹⁰⁰ stappen zijn dan ongeveer 2900 keer de leeftijd van het heelal.
