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
| **Voorkennis** | 2ⁿ en "tien erbij is ongeveer 1000 keer zoveel" (G1.1, B1.10); polynomiaal tegenover exponentieel en haalbaar (G1.1); het handelsreizigersprobleem, nakijken tegenover vinden (G1.3); kandidaat en nakijken bij rugzak en kleuren (G1.4); stappen tellen en lineair (B1.7); lijsten en `for` met index (D1.13, D1.14); een functie met `return` (D1.10, D1.11) |

**Aanname over de buren.** G1.5 gaat over heuristieken (goed genoeg, niet per se beste); ik neem alleen de titel aan en leun er niet op. Uit G1.3 en G1.4 neem ik aan dat de leerlingen het handelsreizigers-, rugzak- en kleurprobleem kennen en dat ze weten dat een gegeven rondreis, rugzak of kleuring snel na te kijken is terwijl vinden onhaalbaar groeit. Als G1.4 de woorden **kandidaat** en **nakijken** gebruikte, zeg ik op slide 4 dat vandaag **voorstel** en **controleren** hetzelfde betekenen. G2.1 begint met de Turingmachine; ik beloof daar niets over, de laatste slide is alleen een vraag. Havo-leerlingen kennen deze les niet. In G2 hoeft dat niet uit te maken: G2 gaat over wat een machine kan, niet over hoe snel.

**Nieuwe woorden in deze les.** **Voorstel** (een mogelijke oplossing, zoals een groep getallen, een rondreis of een kleuring), **controleren** (van één voorstel nagaan of het klopt), **P** (problemen die je in polynomiale tijd kunt oplossen), **NP** (problemen waarbij je een voorstel in polynomiale tijd kunt controleren), **P = NP** (de open vraag of die twee hetzelfde zijn). De vraag is steeds een ja-nee-vraag: "is er een groep met som 267?".

Wat deze les niet doet: **NP-volledig** en reducties (een probleem omzetten in een ander), het bewijs dat een probleem moeilijk is, het machinemodel achter de N van NP (de naam komt van "nondeterministic", dat is G2-stof), problemen met een ander antwoord dan ja of nee, en slimme methoden voor de deelsom (dynamisch programmeren).

**Eerlijkheid over de puzzel.** De deelsom met twaalf getallen onder 100 is met slimme methoden snel op te lossen (dynamisch programmeren). Dat werkt alleen omdat de getallen klein zijn. Bij getallen van honderden cijfers geldt voor zover bekend: alles proberen is de enige echte weg. Ik kies de puzzel omdat nakijken er zo zichtbaar kort is, en zeg dat bij vragen.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een probleem (deelsom, rondreis, rugzak, kleuren) **uitleggen** wat het voorstel is, hoe je het controleert en hoeveel stappen dat kost (begrijpen). Je laat het zien door het voorstel en de controle in een tabel in te vullen en het aantal stappen te noemen;
2. **uitleggen** wat P en NP zijn en waarom P binnen NP ligt (begrijpen). Je laat het zien door P en NP in eigen woorden te omschrijven en bij een probleem P, NP of onbekend te zeggen;
3. **uitleggen** wat de vraag P = NP inhoudt en wat het zou betekenen als het antwoord ja is (begrijpen). Je laat het zien door de vraag in één zin op te schrijven.

Waarom dit ertoe doet: roosters, routes, ladingen en het vouwen van eiwitten zijn van dit soort. De vraag of snel controleren genoeg is om ook snel te vinden staat al ruim vijftig jaar open en is een van de grote vragen van de informatica.

De doelen komen op slide 8, na de puzzel: de leerlingen hebben dan zelf gemerkt dat controleren makkelijk is en zoeken niet. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over 2ⁿ bij n = 30, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3 | Geeft de puzzel: een groep met som 267, drie minuten | Zoekt in tweetallen op papier |
| 0:06 | Ontdekken | 4 | Laat Daans groep nareken | Telt op, voelt hoe snel dat gaat |
| 0:08 | Ontdekken | 5 | Voorspelvraag, dan de tabel per klik | Voorspelt het aantal groepen |
| 0:10 | Ontdekken | 6 | Vraag over 60 getallen, wisbordjes | Rekent, schrijft, steekt op |
| 0:11 | Ontdekken | 7 | De ontdekking in één zin | Zegt hem na in eigen woorden |
| 0:12 | Leerdoelen | 8 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 9, 10 | De controle als korte lus, controle 1 | Schrijft, steekt op |
| 0:17 | Uitleg stap 2 | 11, 12 | P en NP als cirkels, controle 2 | Voorspelt, schrijft, steekt op |
| 0:23 | Begeleide inoefening | 13, 14 | Vier rijen: P, NP of onbekend; controle 3 en 4 | Schrijft per rij, steekt op |
| 0:30 | Uitleg stap 3 | 15, 16 | De open vraag P = NP, controle 5 | Schrijft, steekt op |
| 0:34 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 + 3 + 2 + 2 + 1 + 1 + 1 + 4 + 6 + 7 + 4 + 12 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen van P en NP op slide 11: 4 minuten, waarin de klas bij elke klik voorspelt wat er in de cirkel hoort.

**Loopt de les uit.** Eerst vervalt slide 6 (60 getallen) en gaat opdracht 3 van het werkblad helemaal naar huis; daarna wordt het zelfstandig werken drie minuten korter (alleen opdracht 1 en de eerste twee onderdelen van opdracht 2). Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit G1.1 en B1.10: een algoritme doet 2ⁿ stappen, hoeveel bij n = 30? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (ongeveer 1 miljard; 2³⁰ = 1 073 741 824).
- Wie A (60) of B (900) kiest, rekent 2 · 30 of 30 · 30: lineair of kwadratisch gedacht. Vraag: "Wat verdubbelt er bij elke n erbij?"
- Wie D (1 biljoen) kiest, schat 2⁴⁰. Terug naar "tien erbij is ongeveer duizend keer zoveel".
- Ik schrijf 2³⁰ ≈ 1 miljard op het bord: ik heb het getal zo nodig bij de puzzel.

Tweede vraag, mondeling, uit B1.2 (een eerdere unit): "Je zoekt met lineair zoeken in 1000 getallen. Hoeveel vergelijkingen in het ergste geval?" 1000: één keer langs alles. Dat heb ik straks nodig bij de controle van een voorstel, dat ook één keer langs alle getallen loopt (slide 9). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.

Daarna de puzzel zelf (slide 3): die haalt de ervaring op uit G1.3 en G1.4 dat zoeken en nakijken verschillen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 7 | Controleren is snel, zoeken is traag (zelf ontdekt) | Nog geen namen |
| 1 | 9 | Controleren is één lus langs de getallen: n stappen | Hoe je alle voorstellen maakt (werkblad 4) |
| 2 | 11 | P en NP: twee namen, P ligt binnen NP | NP-volledig, reducties |
| 3 | 15 | De open vraag: is NP gelijk aan P? | Bewijzen, gevolgen voor beveiliging |

**Ontdekken (slide 3 tot en met 7, 11 minuten).**

1. Slide 3: elk tweetal krijgt de twaalf getallen op papier: 57, 90, 31, 96, 49, 72, 39, 85, 64, 78, 95, 70. Opdracht: "Zoek een groep getallen met som 267. Elk getal mag je één keer gebruiken." Drie minuten, geen computer. Ik zeg niets over het aantal groepen. Ik loop rond en noteer hoeveel pogingen een tweetal doet. Er is precies één groep: 31, 49, 39, 78 en 70.
2. Slide 4: ik laat Daans groep zien en iedereen rekent na. Ik vraag: "Hoe lang deed je erover? Moest je nadenken?" Een halve minuut, zonder nadenken. Zoeken kostte drie minuten en lukte meestal niet; controleren kostte een halve minuut en lukte altijd.
3. Slide 5: eerst voorspellen. "Elk getal zit er wel of niet in. Hoeveel groepen zijn er bij 12 getallen?" Dan klik ik: 4096, bij 20 getallen ruim een miljoen, bij 30 getallen ruim een miljard. Links in de tabel: controleren kost steeds n stappen.
4. Slide 6: wisbordvraag over 60 getallen (2⁶⁰ ≈ 1,15 · 10¹⁸ groepen, bij een miljard per seconde ongeveer 36 jaar).
5. Slide 7: de ontdekking in één zin, daarna zegt een leerling hem in eigen woorden.

**Verbinding:** op slide 9 laat ik zien dat de lus dezelfde controle is als wat ze op slide 4 met pen en papier deden (van weergave naar weergave: som op papier en code), en op slide 11 zeg ik dat de problemen van G1.3 en G1.4 in de cirkel NP staan.

Bij de demo's (slide 5 en 13) voorspelt de klas eerst; ik zeg waar ze op moet letten: op slide 5 op het getal in de kolom "alles proberen" tegenover "controleren", op slide 13 op wat het voorstel is en of ik het snel kan controleren. Een leerling verklaart het verschil tussen voorspelling en beeld.

Vragen die helpen: "Waarom was Daans groep zo snel na te rekenen?" "Hoeveel zou je moeten proberen?"

## Voordoen (hardop denken)

**Slide 9, 3 minuten.** Ik loop de code regel voor regel na en zeg de waarden van `som` hardop (na elk getal dat in de groep zit). Haakt een leerling af, dan reken ik Daans groep nog eens op papier en wijs ik per getal de bijbehorende regel aan. De functie `controleer` bij Daans voorstel: `keuze` is `[False, False, True, False, True, False, True, False, False, True, False, True]`. Ik zeg per klik:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik loop langs elk van de twaalf getallen. Zit het in de groep? Dan tel ik het erbij. Twaalf keer kijken, hoogstens twaalf keer optellen." |
| 2 | "Aan het eind vergelijk ik de som met het doel. Dat is alles." |
| 3 | "Er zit geen lus in een lus. Verdubbel ik de lijst, dan verdubbelt mijn werk. Dat is lineair, dus polynomiaal." |

**Slide 11, 4 minuten.** De cirkels, drie klikken:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Dit is NP. Problemen waarbij ik een voorstel snel kan controleren, in polynomiale tijd. Daans groep. Handelsreiziger: is er een rondreis onder 900 kilometer? Het voorstel is een rondreis, ik tel de afstanden. Rugzak en kleuren ook." |
| 2 | "En dit is P. Problemen die ik zelf snel kan oplossen. Sorteren, de kortste route van A naar B. Waarom ligt P in NP? Als ik het zelf snel kan oplossen, kan ik elk voorstel ook snel controleren: ik los het zelf op en vergelijk." |
| 3 | "Dit stuk is de vraag. Voor handelsreiziger, rugzak en kleuren kent niemand een snelle methode. Maar niemand heeft bewezen dat zo'n methode niet bestaat." |

Daarna zeg ik expliciet: "NP betekent niet 'niet polynomiaal'. NP betekent: een voorstel is snel te controleren." De N staat voor "nondeterministic"; de naam komt uit een machinemodel dat bij G2 past, dus ik zeg er alleen bij dat dat volgt als je meer over machines weet.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Twee keer zoveel getallen: hoeveel meer controlewerk? | A (ongeveer twee keer zoveel) | 1 | Terug naar slide 9, klik 3: één lus |
| 2 | 12 | Hoe controleer je een rondreis onder 900 km? | C (elke stad langs, afstanden optellen) | 1 | Slide 11, klik 1: wat is het voorstel? |
| 3 | 13 | P, NP of onbekend, vier rijen | P, NP, NP, onbekend | 2 | Werkblad opdracht 1, eerste regel samen |
| 4 | 14 | Een probleem zit in P. Zit het ook in NP? | B (ja, wat je snel vindt, controleer je snel) | 2 | De redenering hardop: "ik los het zelf op en vergelijk" |
| 5 | 16 | Wat zou P = NP betekenen? | D (wat je snel controleert, vind je ook snel) | 3 | Slide 11 zonder klikken: welke cirkel verdwijnt? |

**Begeleide inoefening (slide 13, 5 minuten).** Per rij schrijft iedereen "P" of "NP" (of een vraagteken) op het wisbordje, dan klik ik.

- Rij 1 doe ik voor (ik doe): "Sorteren vind ik zelf snel. Dus P, en dus ook in NP."
- Rij 2 en 3 doen we samen (wij doen): "Wat is het voorstel? Kan ik het snel controleren? Kan ik het snel vinden?" Antwoord: NP, voor zover bekend geen snelle methode.
- Rij 4 doet de klas alleen (jij doet): "Kortste rondreis?", dus: is dit de kortste rondreis? Antwoord: een vraagteken. Controleren vraagt om alle andere rondreizen te vergelijken. De ja-nee-vorm "is er een rondreis onder 900 km?" is wel te controleren.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (4096 keer): de leerling denkt aan alles proberen, niet aan controleren. Vraag: "Over welke van de twee gaat de vraag?"
- Moment 1, antwoord C (hetzelfde werk): de leerling ziet niet dat de lus langs alle getallen gaat. Antwoord D (kwadratisch): de leerling ziet een lus in een lus die er niet is.
- Moment 2, antwoord A: de leerling haalt vinden en controleren door elkaar. Vraag: "Moet Daan voor mijn controle alle andere groepen proberen?"
- Moment 2, antwoord B of D: de leerling weet niet wat bij een voorstel hoort: een hele rondreis met een lengte.
- Moment 3, rij 4 met NP: de leerling kijkt niet naar de vorm van de vraag ("is dit de kortste" in plaats van "is er een rondreis onder 900"). Rij 1 met NP: dat is niet fout, want P ligt in NP, maar ik vraag naar het kleinste hokje.
- Moment 4, antwoord A (nee): de leerling leest P en NP als twee losse hokjes. Antwoord C of D: de leerling haalt "alleen als" of "alleen bij kleine n" erbij, terwijl "polynomiaal" over de groei bij grote n gaat.
- Moment 5, antwoord C: het omgekeerde. Antwoord A of B: de leerling denkt aan snellere computers of verwart het met de definitie van NP.

## Zelfstandig werken

**Slide 17, 12 minuten.** Alleen starten als moment 3 tot en met 5 goed gingen (ongeveer 80%). Anders eerst opdracht 1 klassikaal en het zelfstandig werken met vier minuten inkorten.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: iedereen opdracht 1; basis daarna opdracht 2, verdieping opdracht 3a en 3b.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: de opdracht van de andere route.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten (in de les) |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Voorstel, controle en P of NP bij vijf problemen | in de les | in de les | 6 |
| 2 | vastzetting | Kleuren: een kleuring controleren en tellen | in de les | overslaan | 6 |
| 3a, 3b | verdieping | Controleren tegenover alles proberen, in stappen | extra | in de les | 5 |
| 3c | verdieping | Het antwoord "nee" controleren | extra | huiswerk | geen |
| 4 | verdieping | Python: controleren en alles proberen met de tijd | huiswerk | huiswerk | geen |
| 5 | verdieping | Factoriseren: een getal in delers | extra | huiswerk | geen |

De basisroute doet 1 en 2 (12 minuten), de verdiepingsroute 1, 3a en 3b (11 minuten, de laatste minuut is ruimte om af te ronden). Opdracht 4 heeft een computer nodig en is huiswerk, dus het opstarten telt niet mee in de les. Wie bij moment 3, 4 of 5 fout had, werkt de eerste minuten met mij aan de makkelijkste opdracht (de eerste regel van opdracht 1) en gaat daarna zelfstandig verder. Ik loop eerst langs wie twijfelde. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Hoe controleer je dat?", bij opdracht 3 "Wat is je volgende stap?".

Opdracht 4 is de enige opdracht met code (`som.py`, huiswerk) en laat code draaien en tijd meten; er zijn geen opdrachten die code schrijven. Daarom staan er geen labels traceren, uitleggen of schrijven op het werkblad.

**Huiswerk (ongeveer):** basis opdracht 4, 15 minuten; verdieping opdracht 3c, 4 en 5, 30 minuten.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat is bij kleuren met drie kleuren het voorstel, en hoe controleer je het? (doel 1; goed: een kleur per gebied, langs elke grens kijken of de kleuren verschillen)
2. Wat zijn P en NP? Zit P in NP? (doel 2; goed: P is snel te vinden, NP is een voorstel snel te controleren, P ligt binnen NP)
3. Wat is de open vraag? (doel 3; goed: is P gelijk aan NP, ofwel is alles wat je snel controleert ook snel te vinden)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: P binnen NP … %, P en NP als losse hokjes … %, NP als "niet polynomiaal" … %. Vraag 3: goed … %, anders … %. Is minder dan 80% goed bij vraag 2, dan begin ik de volgende vwo-les met één voorbeeld van een probleem in P dat ook in NP ligt.

Slide 19 is de vooruitblik: met P en NP vergeleken we de snelheid van algoritmen. Wat een computer überhaupt kan, is de vraag van G2.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over.
- **Vwo basis:** het voorstel en de controle benoemen en tellen (opdracht 1 en 2), P en NP uit de cirkels halen. Geen formules.
- **Vwo verdieping:** controleren (n stappen) tegen alles proberen (n · 2ⁿ stappen) in getallen (opdracht 3a en 3b), en thuis de asymmetrie bij "nee" (opdracht 3c). Voor wie sneller klaar is: opdracht 5, factoriseren.
- **Meer steun nodig:** opdracht 1, eerste regel samen invullen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een mogelijke oplossing | voorstel | Een mogelijke oplossing, goed of niet (in G1.4 heette dit kandidaat) | Daans groep getallen | De som 267 (dat is het doel) |
| Snel op te lossen | P | Problemen die je zelf in polynomiale tijd oplost | Sorteren | Kortste rondreis |
| Snel te controleren | NP | Problemen waarvan je een voorstel in polynomiale tijd controleert | Is er een rondreis onder 900 km? | Is dit de kortste rondreis? |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| NP betekent "niet polynomiaal" of "heel moeilijk" | Zegt dit bij moment 3 of in het exit-ticket (vraag 2) | Slide 11: ik zeg expliciet dat NP niet "niet polynomiaal" betekent | Slide 11: NP is "snel te controleren", P ligt erbinnen | Hypothese |
| P en NP zijn twee losse hokjes | Antwoord A bij moment 4 | Slide 11: de cirkel van P ligt binnen die van NP | De cirkel: P ligt in NP | Hypothese |
| Controleren en vinden zijn hetzelfde werk | Antwoord A of B bij moment 2 | Slide 4: Daan rekent zijn groep na, de klas voelt hoe snel dat gaat | Daan: alleen optellen, niet alle groepen proberen | Hypothese |
| "Kortste rondreis" is een NP-vraag | Rij 4 van moment 3 met NP | Slide 11, klik 1: de vraag is "is er een rondreis onder 900 km?" | De ja-nee-vorm "is er een rondreis onder k?" | Hypothese |
| Dat niemand een snelle methode kent, betekent dat die niet bestaat | Zegt "het is bewezen dat het niet kan" (bij slide 15) | Slide 11, klik 3: "niemand heeft bewezen dat het niet bestaat" | Slide 15: niemand heeft het bewezen, de vraag staat open | Hypothese |
| Met een snellere computer is het probleem opgelost | Antwoord A bij moment 5 | Slide 6: 60 getallen duren ruim 36 jaar | Slide 6: 10 getallen erbij is 1000 keer zoveel | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- G1.6` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Papier met de twaalf getallen van de puzzel (of het werkblad; de puzzel dient doel 1), wisbordjes en stiften (controle van begrip bij alle drie de doelen), briefjes voor het exit-ticket.
- Computers met Python voor opdracht 4 (mag ook thuis; dient doel 1). Het bestand [som.py](som.py) is de uitwerking.
- Slide 3, 4, 5 en 11 hangen aan het kliknummer: bedien ze in het venster dat de klas ziet.
- Feit dat verandert: de open vraag P = NP staat sinds 2000 op de lijst van zeven Millenniumproblemen van het Clay Mathematics Institute, met een prijs van een miljoen dollar, en is nog open (bron: Clay Mathematics Institute, Millennium Problems, https://www.claymath.org/millennium-problems, geraadpleegd 2026-12-08). Voor opdracht 5d: factoriseren (als beslisvraag) zit in NP, maar het is niet bekend of het in P zit (bron: W. Gasarch, Very few problems are in NP intersect coNP but not known to be in P (Computational Complexity blog, 2024), https://blog.computationalcomplexity.org/2024/09/very-few-problems-are-in-np-intersect.html, geraadpleegd 2026-12-08).
