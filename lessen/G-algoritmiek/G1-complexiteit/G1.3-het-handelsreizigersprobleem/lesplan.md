# Lesplan G1.3: Het handelsreizigersprobleem

| | |
| --- | --- |
| **Code** | G1.3 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G1 Complexiteit |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo klassieke moeilijke problemen herkennen, vwo het verschil tussen exponentiële en polynomiale complexiteit uitleggen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G1.2 Algoritmen vergelijken op groei |
| **Volgende les** | G1.4 Meer moeilijke problemen: rugzak, roosters, kleuren |
| **Voorkennis** | n, groeiklasse, exponentieel en haalbaar binnen een dag bij 10⁹ stappen per seconde (G1.1); de ladder van groeiklassen, het grootste n bij een aantal stappen en het kruispunt van twee algoritmen (G1.2); een graaf met knopen, kanten en gewichten (B1.9); machten van 2 en vermenigvuldigen met een rekenmachine. Voor het huiswerk: een programma uitvoeren, `for`, een lijst en een tuple (D1.8, D1.13) |

**Aanname over G1.1, G1.2 en G1.4.** G1.1 en G1.2 zijn de lessen waar ik op voortbouw; ik gebruik hun woorden: **n**, **groeiklasse**, **exponentieel**, **haalbaar** (binnen een dag, 10⁹ stappen per seconde), **de ladder** en **het kruispunt**. De ophaalvraag (slide 2) komt uit G1.2: daar beloofde ik de leerlingen die het kruispunt nog niet kenden, een nieuwe kans. G1.2 sloot af met de vraag "Welke groei gaat nog harder dan 2ⁿ?"; het antwoord is vandaag n!. Van G1.4 neem ik alleen de titel aan uit curriculum.md; G1.4 en G1.5 (heuristieken) bestaan, maar ik beloof er niets over en leun er niet op. Dat de regel "steeds naar de dichtstbijzijnde stad" een goede maar niet de beste rondreis kan geven, noem ik hier alleen als ervaring (slide 3) en niet als les.

**Nieuwe begrippen van deze les.** **Rondreis**: langs alle steden en terug naar het begin. **Handelsreizigersprobleem**: de kortste rondreis vinden. **Faculteit**: n! = n · (n − 1) · … · 1. **Aantal rondreizen**: (n − 1)! / 2. **Nakijken** (een gegeven rondreis optellen, n optellingen) tegenover **vinden** (de beste rondreis zoeken). **Klassiek moeilijk probleem**: een bekend probleem waarvoor niemand een methode kent die voor elke invoer snel (polynomiaal) is. Het woord NP komt niet voor; vwo ziet dat in G1.6 (alleen vwo) als vervolg.

**Eerlijk over wat bekend is.** Voor het handelsreizigersprobleem kent niemand een methode die voor alle invoeren polynomiaal is, en bewezen dat zo'n methode niet bestaat is het ook niet (dat is de open vraag P tegenover NP). Er bestaan wel methodes die slimmer zijn dan alles proberen (de methode van Held en Karp, 1962, met ongeveer n² · 2ⁿ stappen; bron bij Materiaal) en praktische oplossers die grote invoeren oplossen. Slide 12 zegt dat zonder meer.

Wat deze les niet doet: heuristieken of "goed genoeg", andere moeilijke problemen (G1.4), het woord NP, de formele O-notatie, en het bewijs dat het probleem moeilijk is.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. het aantal rondreizen bij n steden **uitrekenen** met (n − 1)! / 2 (toepassen). Je laat het zien door het product en de deling op te schrijven;
2. **bepalen** of alles proberen haalbaar is binnen een dag voor een gegeven aantal steden (toepassen). Je laat het zien door het aantal rondreizen om te rekenen naar een tijd en ja of nee op te schrijven;
3. **uitleggen** waarom het handelsreizigersprobleem een klassiek moeilijk probleem is (begrijpen). Je laat het zien door in twee zinnen nakijken (snel) en vinden (niemand kent een snelle methode die altijd werkt) naast elkaar te zetten.

Waarom dit ertoe doet: bezorgroutes, het boren van gaten in een printplaat en het plannen van een tour lijken op dit probleem. Wie weet dat een probleem zo moeilijk is, zoekt niet maanden naar een snelle methode die niemand kent, maar kiest bewust een andere aanpak.

De doelen komen op slide 6, na de ontdekking: de leerlingen tellen zelf de rondreizen en zien de tijd ontploffen. De slide toont per doel het werkwoord en het criterium. Dat een snellere computer weinig helpt (opdracht 4, alleen havo) en waarom n! boven 2ⁿ staat (slide 7) horen bij de uitleg, maar zijn geen doelen die ik toets.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over het kruispunt (G1.2), wisbordjes; mondelinge vraag over de kortste kant (B1.9) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Kortste rondreis langs vijf steden zoeken; de rondreizen tellen; hoe lang duurt alles proberen? | Zoekt in tweetallen, schrijft getallen op het wisbordje |
| 0:13 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1, controle 1 | 7, 8 | De faculteit; wisbordvraag bij 7 steden | Voorspelt, rekent, steekt op |
| 0:18 | Voordoen, controle 2 | 9, 10 | Zeven steden: keuzes tellen, hardop denken; wisbordvraag bij 18 steden | Volgt mee, rekent, steekt op |
| 0:24 | Uitleg stap 2, controle 3 | 11, 12, 13 | Nakijken is snel, vinden traag; klassiek moeilijk; wisbordvraag | Telt mee, steekt op |
| 0:30 | Begeleide inoefening, controle 4 | 14 | Werkblad opdracht 1: ik doe, wij doen, jij doet | Rekent, schrijft, steekt op |
| 0:35 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 3 + 10 + 1 + 4 + 6 + 6 + 5 + 11 + 4 = 50 minuten (ontdekken 10: slide 3 vier, slide 4 drie, slide 5 drie; uitleg stap 1 vier met controle 1 erin; voordoen vijf plus controle 2 is zes; uitleg stap 2 vijf plus controle 3 is zes; begeleide inoefening vijf met controle 4 erin; zelfstandig elf; afsluiting vier).

Het langste stuk uitleg achter elkaar is 5 minuten: het voordoen op slide 9, en ook slide 11 en 12 samen (0:24 tot 0:29). Daarin voorspelt de klas bij elke klik.

**Loopt de les uit.** Eerst vervalt slide 12 (de statement over "niemand kent een snelle methode"): ik zeg het in één zin tijdens controle 3. Dan klik ik op slide 5 alleen tot 20 steden. Het zelfstandig werken wordt dan acht minuten: opdracht 2a tot en met 2c en 3a tot en met 3c. Controle 1 tot en met 4 en het exit-ticket sla ik nooit over: daar zitten alle drie de doelen.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit G1.2: "X doet 100 · n stappen, Y doet n². Wanneer doen ze evenveel?" Iedereen schrijft een letter, op mijn teken tegelijk omhoog.

- Goed antwoord: A (n = 100). 100 · n = n² geeft n = 100.
- B (n = 10): de leerling kijkt naar n = 10, waar Y 100 doet en X 1000.
- C en D: een of twee nullen te veel.
- Minder dan 80% goed: n = 10, 100, 1000 invullen voor X en Y op het bord.
- Tweede vraag, mondeling, uit B1.9: "Je neemt bij elke kruising de kortste kant. Krijg je zo altijd de kortste route?" Nee, het tegenvoorbeeld van B1.9 laat zien dat het fout kan gaan. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Wie ja zegt, denkt dat een goede stap steeds ook het beste eindresultaat geeft. Dat heb ik straks nodig: bij de ontdekking op slide 3 gaat de regel "steeds naar de dichtstbijzijnde stad" een goede maar niet de beste rondreis geven.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Het aantal rondreizen is een product van keuzes (n − 1)! / 2, en de tijd ontploft (zelf ontdekt) | Nog geen naam voor het product |
| 1 | 7 | De faculteit n!: het product heet zo, en n! staat boven 2ⁿ op de ladder | Geen bewijs dat n! sneller groeit dan elke macht |
| 2 | 11, 12 | Een rondreis nakijken is n optellingen; de beste vinden bij alles proberen is (n − 1)! / 2; niemand kent een snelle methode | Geen NP, geen heuristieken |

**Ontdekken (slide 3 tot en met 5, 10 minuten).**

1. Slide 3, 4 minuten, tweetallen (werkblad opdracht 0): "Vind de kortste rondreis langs vijf steden. Schrijf elke rondreis op die je probeert, met de lengte." De kortste is A C B E D A met 32. Ik vraag: "Hoe weet je dat je alle rondreizen hebt?"
2. Slide 4, 3 minuten: de keuzes. Voor elke klik zegt de klas op het wisbordje hoeveel keuzes er zijn: 4, 3, 2, 1. Product 24, gedeeld door 2: 12. Vergelijk met wat de tweetallen hadden.
3. Slide 5, 3 minuten: de tijd bij 10, 15, 20, 25 en 30 steden. Voor elke klik voorspelt de klas de tijd. De sprong van 44 seconden (15 steden) naar bijna twee jaar (20 steden) verrast bijna iedereen.

**Verbinding:** op slide 11 laat ik de afstandentabel van slide 3 als graaf zien, zoals in B1.9 (van tabel naar graaf, en van deze les terug naar B1.9). Op slide 7 hoort de faculteit bij het product van keuzes van slide 4.

**Demo's.** Bij elke demo voorspelt de klas eerst op het wisbordje. Slide 4: de klas let op hoe het aantal keuzes per plek kleiner wordt; een leerling verklaart waarom ik door 2 deel. Slide 5: de klas let op de eenheid van de tijd (seconden, dagen, jaren); een leerling verklaart wat hier anders is dan bij 2ⁿ. Slide 7: de klas let op hoeveel groter n! is dan 2ⁿ; een leerling verklaart waarom. Slide 11: de klas let op het aantal optellingen; een leerling verklaart waarom nakijken snel is en vinden niet.

Ik zeg tot slide 6 niets over n!. Vragen die helpen: "Wat is hier anders dan bij 2ⁿ?" en "Waarom gaat het zo snel?"

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Zeven steden. Eén klik per denkstap.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Zeven steden. Ik begin in A: dat staat vast, want een ronde heeft geen begin. Hoeveel keuzes heb ik voor de eerste stad erna?" |
| 1 | "Zes steden over, dus zes keuzes." |
| 2 | "Eén stad is al gebruikt, dus vijf keuzes." |
| 3 tot 5 | "Vier. Drie. Twee." |
| 6 | "Nog één stad: één keuze. Ik vermenigvuldig: 6 · 5 · 4 · 3 · 2 · 1 = 720." |
| 7 | "Maar A B C D E F G A en A G F E D C B A zijn dezelfde ronde, achterstevoren. Elke ronde zit er twee keer in. Ik deel door 2: 360." |

Daarna eerlijk: "Ik controleer met een kleiner geval: bij vijf steden kwam ik op 12 en dat klopte met onze lijst."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Hoeveel rondreizen bij 7 steden? | B (360) | 1 | Slide 4 terug: keuzes, product, deling |
| 2 | 10 | Alles proberen bij 18 steden (1,8 · 10¹⁴ rondreizen): een dag genoeg? | C (nee, ongeveer 2 dagen) | 2 | Eerst delen door 10⁹ (seconden), dan door 86 400 (dagen) |
| 3 | 13 | Welke zin klopt over het handelsreizigersprobleem? | D (nakijken is snel, maar een snelle methode om te vinden is onbekend) | 3 | Slide 11 opnieuw: 20 tegen 6 · 10¹⁶ |
| 4 | 14 | Opdracht 1c: 9 steden | 20 160 | 1 | Opdracht 1c nog een keer samen; zelfstandig werken wordt korter |

**Begeleide inoefening (slide 14, 5 minuten), werkblad opdracht 1.** 1a (ik doe): "Zes steden. A ligt vast, vijf keuzes erna: 5 · 4 · 3 · 2 · 1 = 120, gedeeld door 2: 60." 1b (wij doen, tweetallen): 8 steden, 2520. 1c (jij doet): 9 steden, 20 160. Na 1c op het wisbordje, pas dan klik ik.

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling rekent 7 · 7. C: de leerling vergeet te delen door 2. D: de leerling neemt 7! in plaats van 6!, dus vergeet dat A vastligt.
- Moment 2, A en B: de leerling verwart 10¹⁴ met 10¹³ of rekent in minuten. D: de leerling onthoudt dat 20 steden twee jaar duurt en kiest dat.
- Moment 3, A: de leerling verwart nakijken met alles proberen. B: onbekend is niet hetzelfde als onmogelijk bewezen. C: de leerling denkt dat de computer het probleem is.
- Moment 4: 40 320 (vergeet de deling door 2), 362 880 (9! in plaats van 8!), 81 of 18.

## Zelfstandig werken

**Slide 15, 11 minuten.** Begin pas als moment 3 en 4 goed gingen. Ging moment 4 slecht, dan doe ik opdracht 1c opnieuw klassikaal en de leerlingen doen alleen opdracht 2a tot en met 2c en 3a tot en met 3c.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4a; vwo opdracht 2, 3 en 5a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: havo opdracht 4b, vwo opdracht 5b, of opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Past alles proberen in een dag? Drie aantallen steden | 2a tot en met 2c in de les, 2d huiswerk | idem | 3 |
| 3 | vastzetting | Rondreizen nakijken en zeker weten | 3a tot en met 3c in de les, 3d huiswerk | idem | 3 |
| 4 | verdieping | Een 1000 keer snellere computer | 4a in de les, 4b en 4c huiswerk | niet | 3 |
| 5 | verdieping | Een slimmere methode: n² · 2ⁿ; n! tegenover 10ⁿ | niet | 5a in de les, 5b en 5c huiswerk | 4 |
| 6 | verdieping | Python: alle rondreizen proberen en meten | huiswerk | huiswerk | 15 |

Wat in elf minuten past, opstarten meegeteld. Havo: werkblad pakken (1 minuut), opdracht 2a tot en met 2c (3 minuten), 3a tot en met 3c (3 minuten), 4a (3 minuten), controle en marge (1 minuut). Vwo: werkblad pakken (1 minuut), opdracht 2a tot en met 2c (3 minuten), 3a tot en met 3c (3 minuten), 5a (4 minuten). Alles gaat op papier; een rekenmachine mag. De waarden van de faculteiten staan op het werkblad.

Huiswerk havo: opdracht 2d (3 minuten), 3d (1 minuut), 4b en 4c (4 minuten) en 6 (15 minuten, computer opstarten meegeteld): ongeveer 25 minuten. Huiswerk vwo: opdracht 2d (3 minuten), 3d (1 minuut), 5b en 5c (6 minuten) en 6 (15 minuten): ongeveer 25 minuten. Opdracht 6 heeft een computer nodig; het bestand [`rondreis.py`](rondreis.py) staat klaar.

Ik loop eerst langs de leerlingen die bij moment 3 of 4 twijfelden. Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2a, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?", bij 3 en 4 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Hoeveel rondreizen zijn er bij 6 steden? (doel 1; 60)
2. Past alles proberen binnen een dag bij 15 steden? En bij 25? (doel 2; ja, ongeveer 44 seconden; nee, ongeveer 9,8 miljoen jaar)
3. Een rondreis nakijken is snel, de beste vinden niet. Leg uit. (doel 3; nakijken is n optellingen, alles proberen is (n − 1)! / 2, niemand kent een snelle methode die altijd werkt)

Na de les noteer ik per vraag het percentage. Vraag 1: 60 … %, anders … %. Vraag 2: beide goed … %, één goed … %, geen … %. Vraag 3: contrast genoemd … %, alleen "moeilijk" … %. Wie "moeilijk" schrijft zonder het contrast tussen nakijken en alles proberen, heeft het idee nog niet. Die leerlingen krijgen een opmerking op hun briefje en doen thuis opdracht 3d opnieuw. Is minder dan 80% goed bij vraag 3, dan begin ik de volgende les met één mondelinge vraag: "Wat kost nakijken van een rondreis, en wat kost alle rondreizen proberen?"

**Slide 17, 1 minuut.** Vooruitblik: "Is dit het enige moeilijke probleem?" Dat is G1.4.

## Differentiatie havo/vwo

- **Havo:** rondreizen tellen, haalbaar binnen een dag, nakijken tegenover vinden, en wat een snellere computer oplevert (opdracht 2, 3 en 4). Geen formule voor n! tegenover cⁿ.
- **Vwo:** daarnaast de slimmere methode met n² · 2ⁿ stappen en het inzicht dat "slimmer" nog steeds exponentieel kan zijn (opdracht 5a en 5b), en waarom n! vroeg of laat elk cⁿ inhaalt (opdracht 5c). Ze koppelen "nakijken is snel, vinden niet" aan wat in G1.6 de klasse NP heet; dat woord valt vandaag niet.
- **Sneller klaar (beide):** havo opdracht 4b, vwo opdracht 5b (staat ook op slide 15), of opdracht 6: in Python meten dat de tijd per extra stad ongeveer met n − 1 vermenigvuldigt.
- **Meer steun nodig:** de keuzes uit opdracht 1 schrijven ze eerst uit als 5 · 4 · 3 · 2 · 1 voor ze rekenen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Langs alle steden en terug | rondreis | Een route langs alle steden die eindigt waar ze begon | A, C, B, E, D, A | A, C, B (zonder terug) |
| Het product n · (n − 1) · … · 1 | faculteit | n! is het product van alle getallen van n tot 1 | 5! = 120 | 5 · 2 |
| Bekend probleem zonder snelle methode | klassiek moeilijk probleem | Een bekend probleem waarvoor niemand een methode kent die voor elke invoer snel is | De kortste rondreis vinden | Een rondreis nakijken |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het aantal rondreizen is n! of n² | 720 of 49 bij 7 steden | Eerst de keuzes tellen vanaf een vaste startstad (slide 4) | Terug naar slide 4: keuzes, product, deling | Hypothese |
| Heen en terug zijn twee rondreizen | 24 in plaats van 12 bij 5 steden | Bij de ontdekking vragen "welke rondreis is dezelfde als deze?" | Eén rondreis achterstevoren opschrijven | Hypothese |
| Moeilijk betekent onmogelijk | Antwoord B op controle 3 | Zeggen dat "onbekend" iets anders is dan "bewezen onmogelijk" | "Kleine gevallen kan het wel; bewezen onmogelijk is het niet" | Hypothese |
| Een snellere computer lost het op | Antwoord C op controle 3 | Slide 5 eerst laten voorspellen | 1000 keer sneller geeft maar 3 steden erbij (opdracht 4a) | Hypothese |
| Als de computer snel genoeg is, hoef ik geen slimme methode | Zegt dit bij slide 5 | Het getal voor 25 steden naast de leeftijd van het heelal zetten | Opdracht 4c: een miljoen keer sneller geeft 5 steden erbij | Hypothese |
| Een rondreis vinden is net zo makkelijk als nakijken | Antwoord A op controle 3 | Nakijken en vinden apart voordoen op slide 11 | Slide 11: 20 optellingen tegen 6 · 10¹⁶ rondreizen | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- G1.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling (met de afstandentabel voor de ontdekking van doel 1), en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (de controlemomenten), briefjes voor het exit-ticket, rekenmachines (doel 2: de tijdberekening met grote getallen).
- [`rondreis.py`](rondreis.py) voor opdracht 6 (doel 2: zelf meten hoe de tijd per stad erbij groeit), klaar te zetten in de digitale leeromgeving (bijvoorbeeld Thonny). `from itertools import permutations` krijgt op het werkblad één regel uitleg. Het programma geeft geen foutmeldingen, dus er is geen verschil tussen Python 3.11 en oudere versies. Waarschuwing aan de leerlingen: n = 11 duurt ongeveer tien seconden en n = 13 ongeveer twintig minuten.
- Slide 4, 5, 7, 9 en 11 hangen alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Gebruikte feiten: de rekenafspraak van 10⁹ rondreizen per seconde (G1.1). Het aantal rondreizen (n − 1)! / 2 geldt voor een symmetrische afstandentabel. De methode van Held en Karp (1962) heeft een looptijd van ongeveer n² · 2ⁿ (bron: Held, M. & Karp, R.M. (1962). A Dynamic Programming Approach to Sequencing Problems. J. SIAM 10(1), 196-210. doi:10.1137/0110015, https://scilit.com/publications/85beff6ab0b88b87170de46138c1eac2, geraadpleegd 2026-12-08). Grote invoeren (tienduizenden steden) zijn met gespecialiseerde programma's opgelost, bijvoorbeeld met de Concorde-oplosser tot 85 900 steden (bron: W. Cook, Milestones in the solution of TSP instances (University of Waterloo), https://math.uwaterloo.ca/tsp/history/milestone.html, en Applegate, Bixby, Chvátal, Cook, Espinoza, Goycoolea, Helsgaun: pla85900, https://math.uwaterloo.ca/tsp/pla85900/index.html, geraadpleegd 2026-12-08). De leeftijd van het heelal, ongeveer 13,8 miljard jaar, komt uit metingen van de Planck-satelliet (2018) (bron: Planck Collaboration, Planck 2018 results. VI. Cosmological parameters, A&A 641, A6 (2020), arXiv:1807.06209, https://arxiv.org/pdf/1807.06209, geraadpleegd 2026-12-08).
