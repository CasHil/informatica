# Lesplan G1.5: Goed genoeg: heuristieken

| | |
| --- | --- |
| **Code** | G1.5 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G1 Complexiteit |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo klassieke moeilijke problemen herkennen en omgaan met onhaalbare groei, vwo het verschil tussen exponentiële en polynomiale complexiteit uitleggen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G1.4 Meer moeilijke problemen: rugzak, roosters, kleuren |
| **Volgende les** | G1.6 P en NP (alleen vwo); anders G2.1 Wat is rekenen? De Turingmachine |
| **Voorkennis** | 2ⁿ en "tien erbij is 1024 keer zoveel" (G1.1, G1.4); alles proberen en nakijken, de rugzak van 10 kilo (G1.4); het handelsreizigersprobleem (G1.3); polynomiaal en exponentieel (G1.1); lijsten, dictionaries en `return` (D1.10, D1.13, D1.16) |

**Nieuwe woorden.** **Gulzige regel**: steeds de beste keuze van dit moment, nooit terug. **Heuristiek**: een regel die snel een goede oplossing geeft, zonder garantie dat het de beste is. **Kwaliteit**: hoeveel procent langer dan het beste (bij een minimum) of hoeveel procent van het beste (bij een maximum). **Ruil**: een kruising weghalen door het stuk ertussen om te keren. De naam 2-opt noem je niet.

Niet in deze les: slimme exacte methoden, andere heuristieken, bewezen grenzen en P en NP. Gaf G1.3 de gulzige regel al, dan is slide 6 herhaling en kan die in vier minuten.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een gulzige regel stap voor stap **uitvoeren** (de dichtstbijzijnde stad, of het voorwerp met de meeste punten per kilo) (toepassen). Je laat het zien door bij elke stap de keuze op te schrijven.
2. **uitrekenen** hoeveel procent langer een route is dan de beste, of hoeveel procent van het beste een rugzak haalt (toepassen). Je laat het zien met de som erbij.
3. **uitleggen** wat het weghalen van een kruising met de route doet en wanneer je stopt (begrijpen). Je laat het zien in twee zinnen.

De doelen komen op slide 5, na het zoeken van een ronde: de klas heeft dan zelf al een regel gebruikt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: 50 voorwerpen alles proberen | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Twee minuten zoeken, daarna rondes intikken | Zoekt een korte ronde, noemt zijn regel |
| 0:10 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:11 | Voordoen: gulzig | 6 | Eén klik per stad, geeft de namen, controle 1 | Voorspelt de volgende stad, wisbordje |
| 0:16 | Controle 2 | 7 | Wisbordvraag | Schrijft een letter op |
| 0:17 | Uitleg: de code | 8 | De regel als programma | Zegt wat elke regel doet |
| 0:20 | Controle 3 | 9 | Wisbordvraag | Schrijft een letter op |
| 0:21 | Uitleg: kwaliteit | 10 | Alle 20 160 rondes, procent langer | Voorspelt waar 28,3 ligt |
| 0:24 | Controle 4 | 11 | Wisbordvraag | Schrijft een letter op |
| 0:25 | Voordoen: kruisingen | 12 | Twee klikken per ruil | Wijst de kruising aan |
| 0:30 | Controle 5 | 13 | Wisbordvraag | Schrijft een letter op |
| 0:31 | Begeleide inoefening | 14 tot 16 | Rugzak met twee regels, controle 6 | Werkblad opdracht 2 |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6 of 12: 5 minuten, en de klas voorspelt voor elke klik.

> **Loopt de les uit?** Sla slide 8 over en zeg: "Per stap loop je één keer langs alle steden." Zet bij controle 3 de som 19 × 20 op het bord. Kort het zelfstandig werken in tot 7 minuten: opdracht 3a tot en met 3c en 5a en 5b, de rest is huiswerk. Sla controle 1, 2, 4, 5 en 6 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Bij 40 voorwerpen kost alles proberen 18 minuten. Hoe lang bij 50? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (ongeveer 13 dagen). Tien erbij is 2¹⁰ = 1024 keer zoveel: 18 minuten × 1000.
- A: de leerling rekent lineair (tien erbij, tien keer zoveel).
- B: de leerling schat 100 keer zoveel.
- D: de leerling noemt het getal voor 60 voorwerpen.

Vraag daarna: "Kunnen we dit dan nooit oplossen?" Laat de vraag hangen. Vraag ook, mondeling: "Lineair zoeken in 1000 getallen: hoeveel vergelijkingen in het ergste geval?" (1000, één keer langs alles). Dat heb je op slide 8 nodig.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Met een regel vind je een goede ronde, zonder alles te proberen | Een naam voor de regel |
| 1 | 6 | De gulzige regel; zo'n regel zonder garantie heet heuristiek | Andere heuristieken |
| 2 | 8 | De regel is snel: per stap één keer langs alle steden, dus ongeveer n × n | O-notatie |
| 3 | 10 | Kwaliteit meten: procent langer dan de beste | Bewezen grenzen |
| 4 | 12 | Een kruising weghalen maakt de route korter; stop als er geen ruil meer is | De naam 2-opt |

**Slides 3 en 4, 7 minuten.** Zeg tot slide 6 niets over "gulzig" of "heuristiek".

1. Slide 3, 4 minuten: werkblad opdracht 1. Iedereen zoekt in twee minuten een ronde vanaf A en telt de lengte op. Loop rond en kijk welke regel ze volgen.
2. Slide 4, 3 minuten: tik twee of drie routes van leerlingen in (de kortste, de langste, een tussenin). Schrijf de regels die ze volgden op het bord.
3. Klik op **Toon de beste**: 21,8. Vraag: "Een computer kan niet kijken. Welke regel moet je hem geven?"

**Slide 10, 3 minuten.** Vraag eerst: "Hoe zijn de 20 160 rondes verdeeld? Waar ligt 28,3?" Klik dan door.

1. Klik 1: de beste, 21,8, helemaal links.
2. Klik 2: de gulzige route is korter dan 20 085 van de 20 160 rondes; 74 zijn korter. Zet de som op het bord: (28,3 − 21,8) ÷ 21,8 ≈ 30%.
3. Klik 3: een gemiddelde ronde is 41,9, bijna twee keer de beste.

Zeg erbij: "Bij 20 steden kun je niet alle rondes proberen. Dan vergelijk je met de beste die je kent."

**Verbinding:** op slide 8 wijst een leerling bij elke regel code de zin van slide 6 aan. Op slide 14 en 15 komt de rugzak van G1.4 terug.

## Voordoen (hardop denken)

**Slide 6, 5 minuten.** Vraag voor elke klik: "Welke stad kies ik?" Zeg bij elke stap dezelfde twee zinnen: "Welke steden heb ik nog niet? Welke ligt het dichtst bij?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik sta in A. C ligt op 1,0, dat is het dichtst. Ik ga naar C." |
| 2 | "Vanuit C: B is 4,0, D is 4,1. Net B. A telt niet mee: daar was ik al." |
| 3 | "Vanuit B: F op 2,2." |
| 4 | "Vanuit F is B dichterbij, maar daar was ik al. I is 3,0, dus I." |
| 5 | "Vanuit I: H op 3,2." |
| 6 | "Vanuit H: D op 1,0." |
| 7 | "In D zijn alleen G (7,3) en E (7,6) nog over. Een lange stap, maar de regel zegt: de kleinste." |
| 8 | "G naar E: 1,0." |
| 9 | "Alles bezocht. Terug naar A: 5,7. Totaal 28,3." |

Geef daarna de namen: "Een regel die steeds het beste van nu kiest en nooit terugkijkt, heet gulzig. Een regel die snel een goede oplossing geeft, zonder te beloven dat het de beste is, heet een heuristiek." Zeg erbij dat de beste ronde 21,8 was. Stel meteen moment 1 op het wisbordje: "Is 'alle 20 160 rondes proberen' een heuristiek, ja of nee?" (Nee: alles proberen geeft wel garantie op de beste, maar is niet snel.)

**Slide 8, 3 minuten.** Loop de code per klik na en zeg de waarden van `kortste` en `beste` hardop: "Kortste is 1000, beste is leeg. Stad B op 4,1: dichterbij, dus kortste wordt 4,1." Vraag: "Hoeveel steden bekijk ik per stap?" Alle negen, en dat acht keer. Haakt iemand af, ga dan terug naar slide 6.

**Slide 12, 5 minuten.** Twee klikken per ruil: eerst de kruising, dan de nieuwe route.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Dit is de gulzige route, 28,3. Welke lijnen kruisen?" |
| 1 | "C–B en D–G kruisen. Wie kruist, loopt een omweg." |
| 2 | "Ik haal die twee weg en keer het stuk ertussen om. Nu 24,3." |
| 3 | "Nog een kruising: C–D en E–A." |
| 4 | "Ruilen. Nu 22,7." |
| 5 | "C–E en G–B kruisen." |
| 6 | "Ruilen. 21,8, en er kruist niets meer. Ik stop." |

Zeg erbij: "Dit is toevallig de beste route. Een route zonder kruisingen hoeft niet de beste te zijn." Opdracht 5 laat dat zien. De kant C–D loopt vlak langs A: wijs de uiteinden aan als de klas twijfelt.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 6 | Is "alle 20 160 rondes proberen" een heuristiek, ja of nee? | Nee | 1 | Zeg beide kenmerken opnieuw: snel, maar zonder garantie op de beste |
| 2 | 7 | In F, al bezocht A, C en B: waar gaat de regel heen? | B (I, op 3,0) | 1 | Terug naar slide 6, klik 4: "Mag ik hier nog heen?" |
| 3 | 9 | 20 steden: hoeveel afstanden bekijkt de regel? | A (ongeveer 400) | 2 | Terug naar slide 8, tel de lus samen |
| 4 | 11 | 28,3 tegenover 21,8: hoeveel procent langer? | D (30%) | 2 | De som op het bord: verschil gedeeld door de beste |
| 5 | 13 | Je haalt een kruising weg: wat weet je zeker? | A (korter) | 3 | Terug naar slide 12, klik 1 en 2: lengte voor en na |
| 6 | 16 | 28 van 30 punten: hoeveel procent van het beste? | C (93%) | 1 en 2 | Opdracht 2d samen |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling denkt dat elke aanpak voor een moeilijk probleem een heuristiek is.
- Moment 2, A: de leerling kijkt niet of B al bezocht is. C: neemt de op één na dichtstbijzijnde.
- Moment 3, B: telt maar één keer langs de steden. C of D: verwart n × n met exponentiële groei of met alles proberen.
- Moment 4, A: geeft het verschil en deelt niet. B: deelt andersom. C: geeft hoeveel procent van de beste (130%), niet hoeveel langer.
- Moment 5, B: denkt dat "geen kruising" "de beste" betekent. D: op slide 12 kwam er juist een nieuwe kruising bij.
- Moment 6, A of B: rekent met het verschil van 2 punten. D: deelt andersom.

**Slides 14 tot 16, 4 minuten: werkblad opdracht 2.**

1. Slide 14, jij doet: de regel "meeste punten eerst". Tent, eten, slaapzak, en dan past niets meer: 24 punten, 80% van het beste. Vraag bij elk voorwerp: "Past het nog?"
2. Slide 15, samen: de regel "meeste punten per kilo". De klas vult de kolom van opdracht 2a in en voorspelt op het wisbordje welk voorwerp als eerste erin gaat; geef hulp als vraag ("Welk voorwerp geeft de meeste punten per kilo? Past het er nog bij?"). Klik dan: camera, regenjas, waterfles, eten, kookset, 28 punten en 9 kilo.
3. Slide 16, alleen: moment 6 op het wisbordje.

Zeg: "Dezelfde aanpak, een andere regel, een veel betere uitkomst. De keuze van de regel doet ertoe."

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als moment 2, 4 en 6 goed gingen. Ging dat slecht, doe dan opdracht 3a klassikaal en laat iedereen alleen opdracht 3 maken.

De slide zegt het al: havo maakt opdracht 3, 4 en 5, vwo opdracht 4, 5 en 6. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7b. Opdracht 7 is huiswerk (computer nodig, ongeveer 15 minuten).

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Zelf een korte ronde zoeken | samen | samen |
| 2 | Rugzak op punten per kilo | samen | samen |
| 3 | Gulzige route vanaf E en H, procent langer | a tot en met c in de les, d en e huiswerk | overslaan |
| 4 | Van het beste of langer dan het beste | a in de les, b huiswerk | in de les |
| 5 | Kruisingen weghalen | a tot en met d in de les, e en f huiswerk | in de les |
| 6 | Wanneer gulzig misgaat; n × n tegenover alles proberen | niet | a tot en met d in de les, e huiswerk |
| 7 | Python: de gulzige regel vanaf elke stad | huiswerk | huiswerk |

Wie bij moment 2, 4 of 6 fout had, begint met jou aan opdracht 3a en gaat daarna zelf verder. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 3 en 4) of "Wat is je volgende stap?" (opdracht 5 en 6).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Je staat in H. Nog niet bezocht: B 4,5, D 1,0, F 3,6. Waar gaat de gulzige regel heen? (doel 1, antwoord D)
2. Gulzig geeft 24, het beste is 30. Hoeveel procent van het beste? (doel 2, antwoord 80%)
3. Je haalt een kruising weg. Wat gebeurt er met de lengte? Wanneer stop je? (doel 3)

Na de les: vraag 1 goed … %. Vraag 2: 80% … %, 6, 20% of 25% … %, anders … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, begin de volgende les dan met één extra percentagesom. Wie met het verschil rekent, maakt opdracht 4a opnieuw.

**Slide 19, 1 minuut.** Vooruitblik: "Sommige problemen zijn te zwaar, en dan neem je genoegen met goed genoeg. Maar is alles wat je kunt opschrijven ook uit te rekenen?" Beloof niets over het antwoord.

## Differentiatie havo/vwo

- **Havo:** de gulzige regel uitvoeren, de kwaliteit uitrekenen en kruisingen weghalen (opdracht 3, 4 en 5).
- **Vwo:** daarnaast een voorbeeld waarin gulzig ver naast het beste zit (opdracht 6: 63%), en n × n tegenover alles proberen. Dat koppelt aan polynomiaal en exponentieel uit G1.1.
- **Sneller klaar:** opdracht 7b, de gulzige regel vanaf elke stad.
- **Meer steun nodig:** begin met opdracht 3 en volg de regel met de vinger op de kaart, één stad per stap.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Steeds het beste van nu | gulzige regel | Kiest steeds de beste stap van dit moment en kijkt nooit terug | Steeds naar de dichtstbijzijnde stad | Alle rondes proberen |
| Snelle regel zonder garantie | heuristiek | Geeft snel een goede oplossing, maar belooft niet de beste | De gulzige regel bij de rugzak | Alle rugzakken proberen |
| Een kruising weghalen | ruil | Twee kruisende kanten vervangen door twee nieuwe | C–B en D–G ruilen (slide 12) | Een stad overslaan |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De gulzige regel geeft de beste oplossing | "Dit is dus de beste ronde" | Noem op slide 6 dat de beste 21,8 is | Slide 10; opdracht 3d: 30,5 vanaf H | hypothese |
| Een bezochte stad doet nog mee | Moment 2, A | Zeg bij elke klik "Welke steden heb ik nog niet?" | Wijs de bezochte steden op slide 6 aan | hypothese |
| Een heuristiek is gokken | "Dat is gewoon gokken" | Slide 8: de regel bestaat uit duidelijke stappen | Alleen de garantie ontbreekt | hypothese |
| Geen kruisingen betekent de beste route | Moment 5, B | Zeg op slide 12 dat de beste route toeval was | Opdracht 5e: 29% langer | hypothese |
| Procent langer en procent van het beste door elkaar | Moment 4, C; moment 6, A of B | De som op het bord bij slide 10 | Vraag eerst: is groter of kleiner beter? | hypothese |
| Een snellere computer lost het op | "Gewoon een snellere computer" | Slide 2: tien erbij is 1000 keer zoveel | Slide 2 en 9 nog eens | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) met de [kaart](kaart.svg) en de afstandstabel (één per leerling).
- [`rondes.py`](rondes.py) in de digitale leeromgeving voor opdracht 7. Het draait in een paar seconden in elke Python 3-omgeving.
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines.
- Slide 4 is interactief: bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- De getallen op een rij: de beste ronde is 21,8 uit alle 20 160, de gulzige route vanaf A is 28,3, het gemiddelde is 41,9, de ruilen op slide 12 geven 28,3, 24,3, 22,7 en 21,8 en de route van opdracht 5 geeft 30,5, 28,2 en 28,1. 10⁹ stappen per seconde is de afspraak van G1.1.
- Dat bezorgdiensten en roosters heuristieken gebruiken, noem je alleen mondeling en als "bijvoorbeeld". Nakijken: hiervoor is geen bron opgezocht.
