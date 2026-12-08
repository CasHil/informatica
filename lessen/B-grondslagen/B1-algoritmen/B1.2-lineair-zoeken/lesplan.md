# Lesplan B1.2: Lineair zoeken

| | |
| --- | --- |
| **Code** | B1.2 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (een standaardalgoritme herkennen en gebruiken: lineair zoeken; efficiëntie onderzoeken door vergelijkingen te tellen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | B1.1 Wat is een algoritme? |
| **Volgende les** | B1.3 Binair zoeken |
| **Voorkennis** | de drie eisen van een algoritme, invoer en uitvoer (B1.1); lijsten, index en `len()` (D1.13); `for i in range(len(lijst))` als je de index nodig hebt (D1.14); functies met parameters en `return` (D1.10, D1.11), en dat `return` de functie beëindigt (vwo in D1.11, opdracht 4; een `return` midden in een lus zag alleen wie D1.17 opdracht 7 maakte, dus voor de meeste havo-leerlingen is dat nieuw in deze les); spoortabel en sporen (D1.7, D2.1); gewoon geval, randgeval en ongeldig (D2.3) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. lineair zoeken **uitvoeren** op een lijst die door elkaar staat (toepassen). Je laat het zien door de plek van het doel te geven of -1 als het er niet in zit, en te zeggen welke regel van `lineair_zoeken` de functie stopt;
2. het aantal vergelijkingen **tellen** dat lineair zoeken doet voor een gegeven doel (toepassen). Je laat het zien door het getal op te schrijven en het beste en het ergste geval te noemen voor een lijst van n elementen;
3. **voorspellen** hoe het ergste geval groeit als de lijst langer wordt (toepassen): twee keer zo lang is twee keer zoveel vergelijkingen. Je laat het zien door het ergste geval op te schrijven voor een lijst van 300 en van 900 namen.

Waarom dit ertoe doet: zoeken is wat een computer het vaakst doet. Lineair zoeken is het eenvoudigste zoekalgoritme en het werkt altijd, ook als de lijst door elkaar staat. Door vergelijkingen te tellen meet je voor het eerst hoeveel werk een algoritme doet. Dat getal heb je volgende les nodig, als binair zoeken het veel beter blijkt te doen.

De doelen komen op slide 5, na het kaartspel. De slide toont per doel het werkwoord en het criterium. De leerlingen merken eerst zelf dat bij een rij door elkaar geen slimme truc helpt, en dat je voor "zit er niet in" alle kaarten om moet draaien.

Woorden in deze les: **doel** (het getal dat je zoekt, zoals in B1.3), **plek** (de index van een element: "plek 3" is hetzelfde als "index 3". In domein D zeiden we index; in B1 zeggen we meestal plek, omdat het over vakjes in een rij gaat. Dat zeg ik op slide 6 één keer hardop), **vergelijking** (één keer een element naast het doel leggen: is het gelijk?), **beste geval** en **ergste geval**. Elementen zijn hier steeds getallen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over de eisen van een algoritme, wisbordjes, en een traceervraag over `range` | Schrijft een letter, steekt op, zegt de uitvoer |
| 0:03 | Ontdekken | 3, 4 | Kaartspel: drie rondes zoeken in een rij door elkaar | Zegt welke kaart om moet, telt, zegt de aanpak |
| 0:12 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en voordoen | 6 | Lineair zoeken stap voor stap, hardop, met de teller | Kijkt, zegt mee vanaf klik 3 |
| 0:18 | Controle 1 | 7 | Wisbordvraag: hoeveel vergelijkingen? | Kiest een letter |
| 0:20 | Uitleg stap 2 | 8, 9 | De functie in Python; voorspellen en sporen als het doel er niet in zit | Wijst de regel aan bij een zin, voorspelt |
| 0:25 | Controle 2 | 10 | Wisbordvraag: twee keer hetzelfde getal | Kiest een letter |
| 0:27 | Begeleide inoefening, controle 3 | 11 | Spoortabel 1a op het bord, dan loslaten | Werkblad opdracht 1 |
| 0:32 | Uitleg stap 3 | 12 | Beste en ergste geval | Zegt voor bij elke regel |
| 0:34 | Uitleg stap 4 | 13 | Hoe groeit het ergste geval? | Voorspelt per regel |
| 0:36 | Controle 4 | 14 | Wisbordvraag: 300 en 900 namen | Kiest een letter |
| 0:38 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6: 5 minuten, waarin de klas vanaf klik 3 meezegt. Stap 2 op slide 8 en 9 duurt ook 5 minuten, met een voorspelling en een spoor.

De tijden per fase: 3 + 9 + 1 + 5 + 2 + 5 + 2 + 5 + 2 + 2 + 2 + 8 + 4 = 50 minuten.

Loopt de les uit: eerst vervalt ronde 3 van het kaartspel (scheelt 1 minuut). Dan klik ik slide 9 (sporen als het doel er niet in zit) snel door en vertel ik alleen klik 9 tot en met 11 (scheelt 2 minuten). Is dat niet genoeg, dan kort ik het zelfstandig werken in tot 6 minuten: havo maakt opdracht 2d thuis, vwo opdracht 4. Controle 4 en het exit-ticket sla ik nooit over: B1.3 begint met een vraag over het ergste geval.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit B1.1: "Draai de kaarten één voor één om tot je de 7 ziet." Is dit een algoritme? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (nee, zonder 7 gaat het mis). Een algoritme moet voor elke invoer werken, ook voor een rij zonder 7. Dan zijn de kaarten op en staat nergens wat je dan doet, dus er komt geen uitvoer.
- Wie A kiest, test alleen het gewone geval: er ligt een 7. Vraag: "En als er geen 7 ligt?" Dat is het randgeval uit D2.3.
- Wie B kiest, vindt omdraaien vaag. Het is precies genoeg: één kaart, de volgende.
- Wie D kiest, ziet dat het plan alleen de 7 zoekt. Dat klopt, maar het is geen fout: de invoer is hier de rij kaarten. Een plan voor elk doel maken we straks.
- Ophaalvraag uit een eerdere unit (D1.14), mondeling en als traceervraag: `for i in range(3): print(i)`. "Wat staat er op het scherm?" 0, 1, 2. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie 1, 2, 3 zegt, weet nog niet dat `range(3)` bij 0 begint; dat gaat straks mis bij de plekken (slide 8).
- Vervolgvraag, mondeling: "Hoe maak je het af?" Een leerling zegt: "Zijn de kaarten op, dan zeg je: hij zit er niet in." Dat zinnetje gebruik ik straks bij de -1.

Ging vraag 1 van het exit-ticket van B1.1 slecht, dan neem ik voor deze vervolgvraag een minuut extra en laat ik de drie eisen nog één keer opnoemen. Die minuut gaat van het kaartspel af (ronde 3 vervalt).

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Staat de rij door elkaar, dan helpt alleen één voor één kijken; voor "zit er niet in" moet je alles bekijken (zelf ontdekt) | Nog geen naam, geen code, geen tellen in getallen |
| 1 | 6 | Lineair zoeken: van plek 0 naar achteren, stoppen bij de vondst; elke keer kijken is één vergelijking | Geen Python |
| 2 | 8, 9 | De functie: een `return` in de lus stopt bij de vondst; pas als de lus helemaal klaar is, geeft de functie -1 | Geen teller in de code (vwo in opdracht 4 krijgt alle plekken, de teller komt in B1.3) |
| 3 | 12 | Het aantal vergelijkingen hangt af van de plek: beste geval 1, ergste geval n | Geen gemiddeld geval (vwo, opdracht 5) |
| 4 | 13 | Het ergste geval groeit even hard als de lijst: twee keer zo lang, twee keer zoveel | Geen formule, geen vergelijking met andere algoritmen (B1.3) |

Bewust niet in deze les: profiteren van een lijst die op volgorde staat. Lineair zoeken kijkt nooit naar de volgorde, ook niet als die er is. Dat is precies de vraag van de vooruitblik en van B1.3. Ook niet: de ingebouwde `in` en `index()` van Python; wie die kent, mag ze noemen ("die doen intern hetzelfde").

**Ontdekken (slide 3 en 4, 9 minuten).** Ik bedien de kaarten in het venster dat de klas ziet.

1. Ronde 1 (2 minuten). Zestien dichte kaarten, door elkaar. "Zoek 58. Jullie zeggen welke kaart om moet. Hoe minder kaarten, hoe beter." Ik draai om wat de klas roept. Ze springen meestal heen en weer. 58 ligt op plek 11. Ik vraag niets, ik tel alleen hardop.
2. Ronde 2 (3 minuten). "Zoek 44." De klas roept, ik draai. 44 zit er niet in, maar dat zeg ik niet. Na een tijdje: "Wanneer mag je zeggen dat 44 er niet in zit?" Pas als alle zestien om zijn. Meestal raakt de klas de tel kwijt: welke hadden we al? Dan zeg ik: "Hoe zorg je dat je er geen overslaat en er geen twee keer omdraait?" Iemand zegt: gewoon van links naar rechts.
3. Ronde 3 (1 minuut). "Zoek 8, nu van voor naar achter." Ik klik op "Van voor naar achter": de kaarten gaan om tot 8, op plek 3. Vier kaarten.
4. De vraag waar het om gaat (2 minuten): "Is er een slimmere manier dan van voor naar achter?" Iemand probeert vaak "in het midden beginnen". "Wat weet je als in het midden 50 ligt?" Niets: de rij staat door elkaar, 58 kan overal liggen. "Hoeveel kaarten heb je nodig als je pech hebt?" Alle zestien.
5. Slide 4 (1 minuut). De zin van de klas: zonder volgorde, één voor één. Nu de naam: lineair zoeken, omdat je langs een lijn loopt.

**Verbinding:** op slide 8 zegt de klas bij elke regel van de functie welke vraag van de wijzer op slide 6 dat is ("Welke plek is aan de beurt?", "Is het mijn doel?"): van weergave naar weergave. Op slide 6 koppel ik de plek aan de index uit D1 (de vorige unit).

Ik zeg tot slide 4 niets over een aanpak. Help-vragen: "Welke kaart hadden we al?", "Wat weet je over de kaarten die nog dicht liggen?"

**Stap 2 (slide 8 en 9, 5 minuten).** Slide 8: de functie in Python. Bij elke klik licht een regel op en vraag ik: "Welke zin van net is dit?"

- Regel 2: "Welke plek is aan de beurt? Alle plekken, van 0 tot en met `len - 1`. Dit is de lus over de indexen uit D1.14: we hebben de plek nodig, want die geven we terug."
- Regel 3: "Is het mijn doel? Eén vergelijking."
- Regel 4: "Gevonden: geef de plek terug. De `return` stopt de functie meteen, ook midden in de lus. De rest van de lus gebeurt niet meer. Voor de meesten is dat nieuw; wie D1.17 opdracht 7 maakte, heeft het al gezien."
- Regel 5: "Deze regel staat ná de lus. Hier kom je alleen als de lus alle plekken heeft gehad zonder vondst. Dan geven we -1 terug: een afspraak voor 'zit er niet in'. De plekken lopen van 0 tot en met `len - 1`, dus -1 kan nooit een echte vondst zijn."

Slide 9: eerst voorspellen, hardop: "Wat print dit?" Dan spoor ik met `LijstSpoor` de aanroep met `[12, 7, 30]` en doel 9. De belangrijkste klikken: klik 9 ("Geen plek meer: de lus is klaar") en klik 10 ("Pas nu: return -1"). Ik wijs erop dat regel 5 tegen de rand van de `for` staat, niet in de `if`: "Stond hij in de lus, wat dan?" Dan gaf de functie al na plek 0 op.

**Stap 3 (slide 12, 2 minuten).** "Hoeveel vergelijkingen kost het?" De klas zegt voor, ik klik de regels op. Doel op plek 0: één vergelijking, het beste geval. Doel op plek p: p + 1 (op plek 6 dus 7, zoals op slide 6). Doel achteraan of niet in de lijst: n vergelijkingen, het ergste geval. "Bij het ergste geval reken je altijd met pech. Dan weet je zeker dat het nooit langer duurt."

**Stap 4 (slide 13, 2 minuten).** Per regel eerst voorspellen, dan klikken: 10 elementen, ergste geval 10; 100 geeft 100; 1000 geeft 1000; 2000 geeft 2000. "Wat valt je op?" Het ergste geval groeit precies even hard als de lijst. Twee keer zo lang, twee keer zoveel. "Dat noemen we lineair: daar komt de naam ook vandaan."

## Voordoen (hardop denken)

**Slide 6, 5 minuten.** Een rij van tien getallen door elkaar, ik zoek 36. Eén klik per vergelijking, de wijzer `i` loopt naar rechts, wat bekeken is wordt grijs, en onderaan telt de teller de vergelijkingen. Voor de eerste klik zeg ik één keer: "De nummers onder de vakjes zijn de plekken. Plek en index betekenen hetzelfde: in D1 zeiden we index, hier zeggen we meestal plek." Bij elke klik stel ik dezelfde drie vragen hardop:

1. "Welke plek is aan de beurt?"
2. "Wat staat daar?"
3. "Is het mijn doel?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik begin vooraan. Welke plek is aan de beurt? Plek 0. Wat staat daar? 27. Is het 36? Nee. Eén vergelijking." |
| 2 | "Plek 1. Daar staat 8. Is het 36? Nee. Twee vergelijkingen. Ik ga niet springen: de rij staat door elkaar, dus 8 zegt me niets over de rest." |
| 3 | "Plek 2: 41. Nee. Drie." |
| 4 | "Plek 3: 15. Nee. Vier." |
| 5 | "Plek 4: 63. Nee. Vijf." |
| 6 | "Plek 5: 4. Nee. Zes." |
| 7 | "Plek 6: 36. Is het mijn doel? Ja. Gevonden op plek 6. Ik stop: de rest bekijk ik niet. Zeven vergelijkingen: de plek plus één, omdat de plekken bij 0 beginnen." |

Vanaf klik 3 zegt de klas de drie vragen mee en roept het antwoord voor ik klik. Na klik 7 vraag ik: "En als ik 45 had gezocht?" Alle tien om, tien vergelijkingen, en dan pas weet ik dat het er niet in zit. Dat komt terug op slide 9.

**Slide 8 en 9, 5 minuten.** Ik loop de code regel voor regel na en noem de waarden van `i`, `lijst[i]` en `doel` hardop. Haken leerlingen af, dan ga ik terug naar de wijzer op slide 6 en loop ik één vergelijking opnieuw na met de waarden. Op slide 9 voorspelt de klas eerst wat de aanroep print. Waarop de klas let: wanneer regel 5 aan de beurt komt. Na klik 10 verklaart een leerling waarom regel 5 pas na de lus komt. Zie stap 2 hierboven. Wat ik hardop zeg bij de klikken die ertoe doen:

- Klik 2: "De aanroep. `lijst` krijgt de rij `[12, 7, 30]`, `doel` krijgt 9."
- Klik 4: "Regel 3: is `lijst[0]` gelijk aan 9? 12 is niet 9. De `if` gaat niet door, de `return` gebeurt niet."
- Klik 9: "Regel 2 nog een keer: is er nog een plek? `range(3)` is op. De lus is klaar."
- Klik 10: "Nu pas regel 5: `return -1`. Ik heb elke plek gehad: drie vergelijkingen, en 9 zit er niet in."
- Klik 11: "De print laat -1 zien."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | In de rij van slide 6 staat 63 op plek 4. Hoeveel vergelijkingen kost het om 63 te vinden? | B (5) | 2 | Terug naar slide 6, klik 1 tot en met 5, en tel hardop mee |
| 2 | 10 | Wat geeft `lineair_zoeken([5, 8, 5, 2], 5)` terug? | A (0) | 1 | Slide 9 met de vraag: "Wat doet `return` midden in de lus?" |
| 3 | 11 | Werkblad 1c: zoek 30. Uitvoer en aantal vergelijkingen | -1 en 10 | 1, 2 | 1c samen op het bord, zelfstandig werken inkorten |
| 4 | 14 | Ergste geval in 300 namen: 300 vergelijkingen. En in 900 namen? | C (900) | 3 | Terug naar slide 13: "Hoeveel keer zo lang? Dus hoeveel keer zoveel?" |

**Begeleide inoefening (slide 11, 5 minuten), werkblad opdracht 1.** Drie keer zoeken in dezelfde lijst van tien getallen, met een spoortabel (plek, element, gelijk aan het doel?).

- 1a, zoek 15: ik vul de tabel in op het bord, de klas zegt voor (ik doe, jullie helpen). Plek 3, vier vergelijkingen.
- 1b, zoek 37: in tweetallen (wij doen). Plek 6, zeven vergelijkingen.
- 1c, zoek 30: alleen (jij doet). Daarna op het wisbordje de uitvoer en het aantal vergelijkingen. Dat is moment 3.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (4): de leerling telt de plek, niet de vergelijkingen. De plekken beginnen bij 0, dus het zijn er één meer. Antwoord C (10): de leerling denkt dat lineair zoeken altijd de hele lijst afloopt, ook na de vondst. Antwoord D (1): de leerling denkt dat je direct naar plek 4 kunt kijken; dat kan alleen als je de plek al weet.
- Moment 2, antwoord B (2): de leerling denkt dat de lus doorloopt en de laatste vondst onthoudt. Antwoord C (`[0, 2]`): de leerling denkt dat de functie alle plekken verzamelt (dat doet vwo in opdracht 4). Antwoord D (-1): de leerling denkt dat twee keer hetzelfde getal een fout is.
- Moment 3, -1 met 9 vergelijkingen: de laatste plek niet meegeteld. 10 zonder -1: de uitvoer vergeten. Een plek in plaats van -1: de leerling schrijft het dichtstbijzijnde getal op.
- Moment 4, antwoord A (301) of B (600): de leerling ziet dat het meer wordt, maar rekent niet met "drie keer zo lang". Antwoord D (90 000): de leerling vermenigvuldigt 300 met 300; vraag: "Kijk je elke naam één keer of vaker?"

## Zelfstandig werken

**Slide 15, 8 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders doe ik 1c samen op het bord en kort ik het zelfstandig werken in; wat dan niet lukt, is huiswerk.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 2, dan 3a en 3b; vwo opdracht 2d, 3a, 3b en 4.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat niet af is en opdracht 3c en 5 doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 a tot en met c | vastzetting | Vergelijkingen tellen: beste en ergste geval in een lijst van 12 | in de les (3 min) | overslaan |
| 2d | vastzetting | Het ergste geval bij 500, 1000 en een miljoen elementen | in de les (2 min) | in de les (1 min) |
| 3 a en b | vastzetting | Uitvoer van `lineair_zoeken` voorspellen, ook met tekst | in de les (3 min) | in de les (2 min) |
| 3c | synthese | De functie typen en testen met een gewoon geval en randgevallen | huiswerk (15 min) | huiswerk (15 min) |
| 4 | synthese | Alle plekken van het doel teruggeven | extra | in de les (5 min, op papier) |
| 5 | verdieping | Redeneren: het gemiddelde geval, en waarom elk zoekalgoritme hier n nodig heeft | niet | huiswerk (10 min) |
| 6 | verdieping | Extra: zoeken in een lijst van dictionaries | extra | extra |

Wat de leerling in acht minuten doet. Havo: opdracht 2 (5 minuten) en 3a en 3b (3 minuten), op papier. Vwo: 2d (1 minuut), 3a en 3b (2 minuten) en 4 op papier (5 minuten). Er is geen computer nodig in de les; 3c is huiswerk, de computer opstarten zit in de 15 minuten.

Huiswerk havo: opdracht 3c en wat niet af is, ongeveer 20 minuten. Huiswerk vwo: opdracht 3c en 5, ongeveer 25 minuten.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik vaak verwacht: leerlingen tellen de plek in plaats van de vergelijkingen (één te weinig) en laten bij opdracht 4 de `return` in de lus staan. Mijn vraag: "Wanneer stopt de functie?" Wie bij moment 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 1b en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?", bij 3 en 4 "Wat is je volgende stap?"

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur. De lijst staat op de slide: `[14, 3, 22, 9, 3, 17]`.

1. Je zoekt 17 met lineair zoeken. Wat geeft de functie terug, en hoeveel vergelijkingen kost het? (doel 1 en 2, antwoord: 5, zes vergelijkingen)
2. Een lijst heeft 1000 elementen. Hoeveel vergelijkingen kost lineair zoeken in het ergste geval, en wanneer gebeurt dat? (doel 2 en 3, antwoord: 1000, als het doel achteraan staat of er niet in zit)
3. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: 5 en zes … %, anders … %. Vraag 2: 1000 … %, 500 … %, anders … %. B1.3 opent met bijna dezelfde vraag (1000 elementen, ergste geval). Wie hier 500 schreef, denkt aan het gemiddelde; dat verschil benoemt B1.3 bij die ophaalvraag. Is minder dan 80% goed bij vraag 2, dan neem ik aan het begin van B1.3 een minuut extra voor die vraag.

**Slide 17, 1 minuut.** Vooruitblik: "Lineair zoeken kijkt nooit naar de volgorde. Maar wat als de rij wél op volgorde staat, zoals de namen in je contacten? Kan het dan sneller?" Ik laat de vraag open.

## Differentiatie havo/vwo

- **Havo:** (vastzetting) lineair zoeken met de hand en in een spoortabel, vergelijkingen tellen, beste en ergste geval noemen, en het ergste geval voor grote lijsten voorspellen. De functie lezen en de uitvoer voorspellen hoort bij de basis; zelf typen en testen is huiswerk.
- **Vwo:** (synthese en verdieping) slaat het tellen in een kleine lijst over en schrijft in de les op papier een variant die alle plekken teruggeeft (opdracht 4). Die variant loopt altijd de hele lijst af: altijd n vergelijkingen. Thuis redeneert vwo over het gemiddelde geval ((n + 1) / 2 als het doel er zeker in zit en elke plek even vaak voorkomt) en over waarom geen enkel algoritme bij een rij door elkaar minder dan n vergelijkingen kan garanderen (opdracht 5). Dat is de aanloop naar efficiëntie in B1.7.
- **Sneller klaar (beide):** opdracht 6, zoeken op naam in een lijst van dictionaries (D1.17).
- **Meer steun nodig:** bij opdracht 2 de rij uit opdracht 1 met de plekken eronder ernaast leggen; tel met een vinger mee.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Lineair zoeken | lineair zoeken | Een lijst van voor naar achter langslopen tot je het doel vindt of de plekken op zijn | De functie `lineair_zoeken` | Beginnen in het midden |
| Plek | plek | De index van een element in de lijst | Plek 3 is het vierde element | Het aantal vergelijkingen |
| Vergelijking | vergelijking | Eén keer een element naast het doel leggen | Plek 0 bekijken is één vergelijking | Het element ophalen zonder te vergelijken |
| Ergste geval | ergste geval | Het grootste aantal vergelijkingen dat je nodig kunt hebben | n bij een doel achteraan of afwezig | Het gemiddelde |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het aantal vergelijkingen is de plek | Antwoord A bij moment 1 | Bij de eerste klik van slide 6 zeggen dat de teller bij plek 0 al op één staat | Tel op slide 6 hardop mee: "plek 0 is al één vergelijking" | Hypothese |
| Lineair zoeken bekijkt altijd alles | Antwoord C bij moment 1 | Op slide 6 na klik 7 stoppen en zeggen dat ik de rest niet bekijk | Slide 6, klik 7: na de vondst stop ik | Hypothese |
| `return -1` hoort in de lus, bij een `else` | Code in opdracht 3c die na één element -1 geeft | Op slide 9 de regel tegen de rand van de `for` laten zien | Slide 9: "Wanneer weet je zeker dat het er niet in zit?" Pas na de laatste plek | Hypothese |
| De functie vindt het laatste of alle exemplaren | Antwoord B of C bij moment 2 | Bij regel 4 hardop zeggen dat `return` meteen stopt | Slide 9: de `return` stopt de functie meteen | Hypothese |
| Met slim springen kan het sneller, ook door elkaar | "Begin in het midden" bij het kaartspel | Het kaartspel zonder uitleg laten spelen en daarna vragen wat de klas weet | Kaartspel ronde 2: wat weet je na de middelste kaart? Niets | Hypothese |
| Het ergste geval is het gemiddelde | Antwoord 500 bij exit-vraag 2 | Bij slide 12 "met pech" zeggen | "Ergste geval betekent: met pech. Dan staat hij achteraan" | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B1.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (controle van begrip bij doel 1, 2 en 3), briefjes voor het exit-ticket.
- Geen computers in de les. Opdracht 3c is huiswerk op de computer, met Python (bijvoorbeeld Thonny).
- Slide 3 gebruikt `ZoekKaarten` uit `components/` (dient doel 2: het ergste geval zelf ontdekken): interactief, het hangt niet aan het kliknummer. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. De rondes liggen vast: ronde 1 zoekt 58 (plek 11), ronde 2 zoekt 44 (zit er niet in), ronde 3 zoekt 8 (plek 3).
- Slide 6 gebruikt `LineairSpoor` uit `components/`, slide 9 de gedeelde `LijstSpoor`. Bij beide hangt het beeld alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. `LineairSpoor` ziet eruit als `BinairSpoor` in B1.3, zodat de klas de twee volgende les herkent.
- Deze les toont geen foutmeldingen.
