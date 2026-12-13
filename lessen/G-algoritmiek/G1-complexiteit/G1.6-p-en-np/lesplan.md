# Lesplan G1.6: P en NP, makkelijk te controleren, moeilijk te vinden

| | |
| --- | --- |
| **Code** | G1.6 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G1 Complexiteit |
| **Eindtermen** | G1 (complexiteit van algoritmen: vwo het verschil tussen exponentiële en polynomiale complexiteit uitleggen; hier de stap naar de klassen P en NP) |
| **Niveau** | alleen vwo, met een basis- en een verdiepingsroute bij het zelfstandig werken (havo slaat deze les over en gaat van G1.5 naar G2.1) |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G1.5 Goed genoeg: heuristieken |
| **Volgende les** | G2.1 Wat is rekenen? De Turingmachine |
| **Voorkennis** | 2ⁿ en "tien erbij is ongeveer 1000 keer zoveel" (G1.1, B1.10); polynomiaal tegenover exponentieel (G1.1); het handelsreizigersprobleem (G1.3); kandidaat en nakijken bij rugzak en kleuren (G1.4); lijsten en `for` met index (D1.13, D1.14); een functie met `return` (D1.10, D1.11) |

**Nieuwe woorden.** **Voorstel**: een mogelijke oplossing (in G1.4 heette dat kandidaat). **Controleren**: van één voorstel nagaan of het klopt (in G1.4: nakijken). **P**: problemen die je in polynomiale tijd oplost. **NP**: problemen waarvan je een voorstel in polynomiale tijd controleert. **P = NP**: de open vraag of die twee hetzelfde zijn. De vraag is steeds een ja-nee-vraag: "Is er een groep met som 267?"

Niet in deze les: NP-volledig, reducties, het machinemodel achter de N van NP en problemen met een ander antwoord dan ja of nee. Vraagt een leerling ernaar: de puzzel met twaalf kleine getallen is met slimme methoden wel snel op te lossen, maar dat werkt alleen omdat de getallen klein zijn.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een probleem (deelsom, rondreis, rugzak, kleuren) **uitleggen** wat het voorstel is, hoe je het controleert en hoeveel stappen dat kost (begrijpen). Je laat het zien in de tabel van opdracht 1.
2. **uitleggen** wat P en NP zijn en waarom P binnen NP ligt (begrijpen). Je laat het zien door bij een probleem P, NP of ? te zeggen.
3. **uitleggen** wat de vraag P = NP inhoudt (begrijpen). Je laat het zien in één zin.

De doelen komen op slide 8, na de puzzel: de klas heeft dan zelf gemerkt dat controleren makkelijk is en zoeken niet.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over 2³⁰ | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Puzzel: een groep met som 267, daarna Daans groep | Zoekt in tweetallen, rekent na |
| 0:08 | Ontdekken | 5 tot 7 | De tabel per klik, wisbordvraag, de ontdekking | Voorspelt, rekent |
| 0:12 | Leerdoelen | 8 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: controleren | 9 en 10 | De controle als lus, controle 1 en 2 | Schrijft op |
| 0:17 | Uitleg: P en NP | 11 en 12 | De cirkels, controle 3 | Voorspelt, schrijft op |
| 0:23 | Begeleide inoefening | 13 en 14 | Vier rijen: P, NP of ?; controle 4 en 5 | Schrijft per rij op |
| 0:30 | Uitleg: de open vraag | 15 en 16 | P = NP, controle 6 | Schrijft een letter op |
| 0:34 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 11: 4 minuten, en de klas voorspelt bij elke klik wat er in de cirkel hoort.

> **Loopt de les uit?** Sla slide 6 over. Kort het zelfstandig werken met drie minuten in: alleen opdracht 1 en 2a tot en met 2c, de rest is huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een algoritme doet 2ⁿ stappen. Hoeveel bij n = 30? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (ongeveer 1 miljard; 2³⁰ = 1 073 741 824).
- A of B: de leerling rekent 2 · 30 of 30 · 30. Vraag: "Wat verdubbelt er bij elke n erbij?"
- D: de leerling schat 2⁴⁰.

Schrijf 2³⁰ ≈ 1 miljard op het bord; je hebt het zo nodig. Vraag daarna mondeling: "Lineair zoeken in 1000 getallen: hoeveel vergelijkingen in het ergste geval?" (1000, één keer langs alles). Dat komt terug bij de controle op slide 9.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 7 | Controleren is snel, zoeken is traag | Namen |
| 1 | 9 | Controleren is één lus langs de getallen: n stappen | Hoe je alle voorstellen maakt (opdracht 4) |
| 2 | 11 | P en NP; P ligt binnen NP | NP-volledig, reducties |
| 3 | 15 | De open vraag: is P gelijk aan NP? | Bewijzen, gevolgen voor beveiliging |

**Slides 3 tot 7, 9 minuten.** Zeg tot slide 11 niets over P of NP.

1. Slide 3, 3 minuten: tweetallen zoeken op papier een groep met som 267 uit 57, 90, 31, 96, 49, 72, 39, 85, 64, 78, 95, 70. Elk getal één keer. Er is precies één groep: 31, 49, 39, 78 en 70.
2. Slide 4, 2 minuten: iedereen rekent Daans groep na. Vraag: "Hoe lang deed je erover? Moest je nadenken?" Zet het verschil op het bord: zoeken drie minuten en meestal mislukt, controleren een halve minuut. Zeg: "In G1.4 zeiden we kandidaat en nakijken. Vandaag zeggen we voorstel en controleren."
3. Slide 5, 2 minuten: vraag eerst: "Elk getal zit er wel of niet in. Hoeveel groepen zijn er bij 12 getallen?" Klik dan: 4096, bij 20 getallen ruim een miljoen, bij 30 ruim een miljard. Links staat dat controleren steeds n stappen kost.
4. Slide 6, 1 minuut: wisbordvraag over 60 getallen (2⁶⁰ ≈ 1,15 · 10¹⁸ groepen, ongeveer 36 jaar). B of C: de leerling stopt bij 40 of 50 getallen.
5. Slide 7, 1 minuut: de ontdekking in één zin. Een leerling zegt hem in eigen woorden.

**Verbinding:** op slide 9 laat je zien dat de lus dezelfde controle is als het natellen op slide 4. Op slide 11 zeg je dat de problemen van G1.3 en G1.4 in NP staan.

## Voordoen (hardop denken)

**Slide 9, 3 minuten.** De functie `controleer` bij Daans voorstel. `keuze` is per getal `True` of `False`. Zeg na elk getal in de groep de waarde van `som` hardop. Haakt iemand af, reken Daans groep dan nog eens op papier en wijs per getal de regel aan.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik loop langs alle twaalf getallen. Zit het in de groep? Dan tel ik het erbij." |
| 2 | "Aan het eind vergelijk ik de som met het doel. Dat is alles." |
| 3 | "Er zit geen lus in een lus. Twee keer zo veel getallen is twee keer zo veel werk. Dat is lineair, dus polynomiaal." |

Stel op slide 9 meteen moment 1 op het wisbordje: "Is de som 267 een voorstel bij deze puzzel, ja of nee?" (Nee: 267 is het doel; het voorstel is Daans groep getallen.)

**Slide 11, 4 minuten.** Vraag voor elke klik: "Wat komt er in deze cirkel?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Dit is NP: een voorstel is snel te controleren. Daans groep. Is er een rondreis van minder dan 900 km? Ik tel de afstanden op. Rugzak en kleuren ook." |
| 2 | "Dit is P: problemen die ik zelf snel oplos. Sorteren, de kortste route van A naar B. Kan ik het zelf snel oplossen, dan kan ik een voorstel ook snel controleren. Daarom ligt P in NP." |
| 3 | "Dit stuk is de vraag. Voor handelsreiziger, rugzak en kleuren kent niemand een snelle methode. Maar niemand heeft bewezen dat die niet bestaat." |

Zeg daarna nadrukkelijk: "NP betekent niet 'niet polynomiaal'. NP betekent: een voorstel is snel te controleren." De N komt van "nondeterministic", een machinemodel; meer zeg je er niet over.

**Slide 15, 3 minuten.** Zeg: "Dit is een van de bekendste open vragen van de informatica. In 2000 zette het Clay Mathematics Institute hem op een lijst van zeven problemen, met een miljoen dollar voor wie hem oplost. De meeste onderzoekers denken dat P niet gelijk is aan NP. Bewezen is het niet."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Is de som 267 een voorstel bij deze puzzel, ja of nee? | Nee | 1 | Wijs `keuze` en `doel` aan op slide 9: de groep is het voorstel, 267 is het doel |
| 2 | 10 | Twee keer zoveel getallen: hoeveel meer controlewerk? | A (twee keer) | 1 | Terug naar slide 9, klik 3: één lus |
| 3 | 12 | Hoe controleer je een route van minder dan 900 km? | C (afstanden optellen) | 1 | Terug naar slide 11, klik 1: wat is het voorstel? |
| 4 | 13 | P, NP of ?, vier rijen | P, NP, NP, ? | 2 | Werkblad opdracht 1, de tweede regel samen |
| 5 | 14 | Een probleem zit in P. Zit het ook in NP? | B (ja) | 2 | Zeg hardop: "Ik los het zelf op en vergelijk." |
| 6 | 16 | Wat zou P = NP betekenen? | D (wat je snel controleert, vind je ook snel) | 3 | Slide 11 zonder klikken: welke cirkel verdwijnt? |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling verwart het voorstel (de mogelijke oplossing) met het doel of de eis.
- Moment 2, B: de leerling denkt aan alles proberen. Vraag: "Over welke van de twee gaat de vraag?" C: ziet niet dat de lus langs alle getallen gaat. D: ziet een lus in een lus die er niet is.
- Moment 3, A: haalt vinden en controleren door elkaar. Vraag: "Moest Daan voor jouw controle alle andere groepen proberen?"
- Moment 4, rij 4 met NP: kijkt niet naar de vorm van de vraag. Rij 1 met NP is niet fout, maar vraag naar het kleinste hokje.
- Moment 5, A: ziet P en NP als twee losse hokjes. C of D: "polynomiaal" gaat over de groei bij grote n.
- Moment 6, C: zegt het omgekeerde. A of B: denkt aan snellere computers.

**Slide 13, 5 minuten.** Per rij schrijft iedereen P, NP of ? op, daarna klik je.

1. Rij 1, jij doet: "Sorteren doe ik zelf snel. Dus P, en dus ook NP."
2. Rij 2 en 3, samen: "Wat is het voorstel? Kan ik het snel controleren? Kan ik het snel vinden?"
3. Rij 4, alleen: "Is dit de kortste rondreis?" krijgt een vraagteken: controleren vraagt om alle andere rondreizen. De vorm "Is er een rondreis van minder dan 900 km?" is wel snel te controleren. De kortste route van A naar B (B1.9) is iets anders en zit in P.

## Zelfstandig werken

**Slide 17, 12 minuten.** Begin pas als moment 4 tot en met 6 goed gingen. Anders doe je eerst opdracht 1 klassikaal en wordt het zelfstandig werken vier minuten korter.

De slide zegt het al: iedereen maakt opdracht 1, daarna de basis opdracht 2 en de verdieping opdracht 3a tot en met 3c. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt de opdracht van de andere route.

| Opdracht | Inhoud | Basis | Verdieping |
| --- | --- | --- | --- |
| 1 | Voorstel, controle en P of NP bij vijf problemen | in de les | in de les |
| 2 | Een kleuring controleren en voorstellen tellen | in de les | overslaan |
| 3 | Controleren tegenover alles proberen, in stappen | extra | a tot en met c in de les, d huiswerk |
| 4 | Python: controleren en alles proberen, met de tijd | huiswerk | huiswerk |
| 5 | Factoriseren | extra | huiswerk |

Huiswerk: basis opdracht 4 (ongeveer 15 minuten), verdieping opdracht 3d, 4 en 5 (ongeveer 30 minuten). Opdracht 4 heeft een computer nodig.

Wie bij moment 4, 5 of 6 fout had, vult eerst met jou de tweede regel van opdracht 1 in. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 1 en 2) of "Wat is je volgende stap?" (opdracht 3).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Wat is bij kleuren met drie kleuren het voorstel, en hoe controleer je het? (doel 1)
2. Wat zijn P en NP? Zit P in NP? (doel 2)
3. Wat is de open vraag? (doel 3)

Na de les: vraag 1 goed … %. Vraag 2: P binnen NP … %, losse hokjes … %, NP als "niet polynomiaal" … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, begin de volgende les dan met één voorbeeld van een probleem in P dat ook in NP ligt.

**Slide 19.** Vooruitblik: met P en NP vergeleken we hoe snel algoritmen zijn. Wat een computer überhaupt kan, is de vraag van G2.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over.
- **Vwo basis:** voorstel en controle benoemen en tellen (opdracht 1 en 2). Geen formules.
- **Vwo verdieping:** n stappen tegenover n · 2ⁿ stappen in getallen (opdracht 3), en thuis waarom "nee" lastiger te controleren is (opdracht 3d).
- **Sneller klaar:** opdracht 5, factoriseren.
- **Meer steun nodig:** vul de tweede regel van opdracht 1 samen in.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een mogelijke oplossing | voorstel | Een mogelijke oplossing, goed of niet | Daans groep getallen | De som 267 (dat is het doel) |
| Snel op te lossen | P | Problemen die je zelf in polynomiale tijd oplost | Sorteren | Kortste rondreis |
| Snel te controleren | NP | Problemen waarvan je een voorstel in polynomiale tijd controleert | Is er een rondreis van minder dan 900 km? | Is dit de kortste rondreis? |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| NP betekent "niet polynomiaal" of "heel moeilijk" | Moment 4; exit-ticket vraag 2 | Zeg het op slide 11 nadrukkelijk | NP is "snel te controleren", P ligt erbinnen | [Cook (z.j.)](https://www.claymath.org/wp-content/uploads/2022/06/pvsnp.pdf), p. 2: "NP stands for nondeterministic polynomial time", gedefinieerd met een in polynomiale tijd te controleren relatie |
| P en NP zijn twee losse hokjes | Moment 5, A | Slide 11: P ligt binnen NP | De cirkels nog eens | [Cook (z.j.)](https://www.claymath.org/wp-content/uploads/2022/06/pvsnp.pdf), p. 2: "It is trivial to show that P ⊆ NP" |
| Controleren en vinden zijn hetzelfde werk | Moment 3, A | Slide 4: Daans groep natellen | Daan hoeft niet alle groepen te proberen | [Cook (z.j.)](https://www.claymath.org/wp-content/uploads/2022/06/pvsnp.pdf), p. 2: NP is de klasse met een in polynomiale tijd te controleren oplossing; de vraag "Does P = NP?" is of vinden even snel kan |
| Niemand kent een snelle methode, dus die bestaat niet | "Het is bewezen dat het niet kan" | Slide 11, klik 3 | Slide 15: de vraag staat open | [Cook (z.j.)](https://www.claymath.org/wp-content/uploads/2022/06/pvsnp.pdf), p. 2: "Problem Statement. Does P = NP?" (open vraag, Clay Mathematics Institute) |
| Een snellere computer lost het op (computers zijn zo snel dat rekentijd geen probleem is) | Moment 6, A | Slide 6: 60 getallen kosten 36 jaar | Tien getallen erbij is 1000 keer zoveel | [Gal-Ezer en Zur (2004)](https://doi.org/10.1016/j.compedu.2003.07.004), inleiding (de 'mythe' dat computers zo snel zijn dat rekentijd geen probleem is) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Papier met de twaalf getallen van de puzzel, wisbordjes en stiften, briefjes voor het exit-ticket.
- [`som.py`](som.py) in de digitale leeromgeving voor opdracht 4; computers met Python (mag thuis).
- Bedien de animaties op slide 5 en 11 in het venster dat de klas ziet.
- De open vraag P = NP staat sinds 2000 op de lijst van zeven Millenniumproblemen van het Clay Mathematics Institute, met een prijs van een miljoen dollar, en is nog open (bron: Clay Mathematics Institute, Millennium Problems, https://www.claymath.org/millennium-problems, geraadpleegd 2026-12-08).
- Opdracht 5f: factoriseren (als beslisvraag) zit in NP, maar het is niet bekend of het in P zit (bron: W. Gasarch, Very few problems are in NP intersect coNP but not known to be in P, Computational Complexity blog, 2024, https://blog.computationalcomplexity.org/2024/09/very-few-problems-are-in-np-intersect.html, geraadpleegd 2026-12-08).
