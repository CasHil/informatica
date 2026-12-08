# Lesplan D1.14: Door een lijst lopen

| | |
| --- | --- |
| **Code** | D1.14 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: herhaling over de elementen van een lijst, met de vaste patronen tellen, optellen en het grootste zoeken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.13 Lijsten: veel waarden onder één naam |
| **Volgende les** | D1.15 Tekst als rij tekens |
| **Voorkennis** | een lijst maken, een element opvragen en veranderen met een index, `len()`, de laatste index is `len - 1`, `append()` (D1.13); `for` met `range()`, een totaal dat vóór de lus op 0 staat en elke ronde groeit (D1.8); de spoortabel (D1.7); `if` met een vergelijking (D1.5); `/` geeft een kommagetal, `%` (D1.4); een parameter krijgt de waarde, er loopt geen draadje terug (D1.12). Voor vwo, opdracht 5: functies met parameters en `return` (D1.11) en twee namen voor één lijst (D1.13, opdracht 5) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een `for`-lus over een lijst met de hand **uitvoeren** (toepassen). Je laat het zien door in een spoortabel per ronde te noteren welk element de lusvariabele heeft en wat er in het onthoudvakje zit (opdracht 1);
2. met één lus over een lijst een totaal, een aantal of het grootste element **bepalen** (toepassen). Je laat het zien door de uitvoer van zo'n lus te voorspellen en te zeggen wat het onthoudvakje bijhoudt (moment 2 en 3, exit-ticket vraag 1 en 2), en door de lussen van opdracht 3 te schrijven;
3. **kiezen** tussen `for element in lijst` en `for i in range(len(lijst))` en met de tweede vorm de elementen van een lijst veranderen (toepassen). Je laat het zien door bij exit-ticket vraag 3 de goede lus te noemen met een reden, en door opdracht 4a te maken.

Waarom dit ertoe doet: een lijst heb je om er iets mee te doen. Het gemiddelde van een klas, het aantal onvoldoendes, de hoogste score, de laagste prijs. Dat is steeds hetzelfde recept: één keer langs alle elementen, met een vakje waarin je onthoudt wat je nodig hebt. Zoeken en sorteren (domein B) zijn uitbreidingen van dit recept.

De doelen komen op slide 6, na het kaartspel. Dat is een bewuste keuze: de leerlingen vinden de aanpak eerst zelf, met hun wisbordje als geheugen. Daarna krijgt die een naam. De slide toont per doel het werkwoord en het criterium.

Woorden in deze les: **door een lijst lopen** (elk element één keer langs), **lusvariabele** (het vakje dat elke ronde het volgende element krijgt), **ronde** (één keer het blok, zoals in D1.7). Het vakje waarin je iets bijhoudt, noem ik steeds bij zijn naam (`aantal`, `totaal`, `grootste`) en in het algemeen "het onthoudvakje": het wisbordje uit het spel.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `len` en de laatste index, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Draait kaarten één voor één om, vraagt naar de aanpak | Houdt op het wisbordje één getal bij, zegt hoe |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 en voordoen | 7 | Speelt de computer bij `for cijfer in cijfers` | Zegt vanaf de tweede ronde het element voor |
| 0:15 | Controle 1 | 8 | Wisbordvraag | Schrijft, steekt op |
| 0:17 | Uitleg stap 2 | 9 | Tellen met een `if` in de lus | Zegt bij elk element "telt mee" of "telt niet mee" |
| 0:21 | Controle 2 | 10 | Wisbordvraag | Schrijft, steekt op |
| 0:23 | Uitleg stap 3 en voordoen | 11 | Het grootste zoeken, hardop denken | Zegt mee: "Groter dan wat ik heb?" |
| 0:26 | Controle 3 | 12 | Wisbordvraag | Schrijft, steekt op |
| 0:28 | Uitleg stap 4 | 13, 14 | Laat voorspellen, toont dat de lijst niet verandert, daarna de lus over de indexen | Voorspelt, ziet het verschil |
| 0:31 | Controle 4 | 15 | Wisbordvraag | Schrijft, steekt op |
| 0:33 | Begeleide inoefening en controle 5 | 16 | 1a op het bord, daarna loslaten | Werkblad opdracht 1: spoortabellen |
| 0:38 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, deels op de computer |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 7 + 1 + 4 + 2 + 4 + 2 + 3 + 2 + 3 + 2 + 5 + 8 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 7 of slide 9: 4 minuten, waarin de klas meezegt.

Dit is een volle les: vier stappen in achttien minuten. Het past doordat stap 2 en 3 de twee rondes van het kaartspel zijn, die de klas dan al zelf heeft gespeeld, en doordat het totaal uit D1.8 bekend is. Loopt de les uit, dan vervalt in deze volgorde: eerst de tweede ronde van het kaartspel (slide 4; ik stel de vraag alleen mondeling, dat scheelt twee minuten), dan controle 4 (slide 15; opdracht 4 en vraag 3 van het exit-ticket controleren hetzelfde). Er schuift niets door naar D1.15. Stap 4 zelf (slide 13 en 14), controle 5 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.13: `cijfers = [7, 5, 8, 6]` en `print(cijfers[len(cijfers) - 1])`. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (6). De lengte is 4, min 1 is 3, en op index 3 staat 6.
- Wie B (8) kiest, telt vanaf 1: het derde element.
- Wie C (4) kiest, stopt bij `len` en ziet de rechte haken eromheen niet.
- Wie D (een IndexError) kiest, denkt dat het laatste element buiten de lijst valt, of verwart dit met `cijfers[len(cijfers)]`.

Bij veel fouten, of als het exit-ticket van D1.13 op vraag 1 en 2 tegenviel: één extra voorbeeld op het bord, `namen = ["Sam", "Noor", "Daan"]`. "Wat is `len(namen)`? Welke index heeft Daan?"

Tweede vraag, mondeling, uit S.2: "In S.2 schreef je `herhaal 4 keer:` en daaronder drie ingesprongen regels. Waarom sprong je die regels in?" Het inspringen laat zien wat bij de herhaling hoort. Dat komt in Python precies zo terug bij `for`. Wie "voor de netheid" zegt, vraag ik welke regels de robot dan herhaalt.

Ik haal dit op omdat `len` en de index in stap 4 terugkomen. Mijn brugzin: "Je kunt nu één element pakken. Om alle vier te printen heb je vier regels nodig, en bij dertig cijfers dertig. Dat moet anders."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Je loopt één keer langs alle elementen en onthoudt in één vakje wat je nodig hebt (zelf ontdekt) | Nog geen code, nog geen woord "lus" |
| 1 | 7 | `for element in lijst`: de lusvariabele krijgt elke ronde het volgende element | Geen `break`, geen lus in een lus |
| 2 | 9 | Een `if` in de lus: je telt alleen de elementen die meedoen | Geen `+=`. Het totaal is geen nieuwe stap: dat is D1.8 met een lijst |
| 3 | 11 | Het grootste zoeken: onthoud het grootste tot nu toe, en begin met het eerste element | Geen `max()`, `min()` of `sum()`. De index van het grootste alleen voor vwo (opdracht 4c) |
| 4 | 13, 14 | De lusvariabele is een los vakje; om de lijst te veranderen loop je over de indexen met `range(len(lijst))` | Geen `enumerate`. Geen elementen weghalen tijdens het lopen |

**Verbinding:** op slide 9 en 11 koppel ik het kaartspel aan de code: het wisbordje was het vakje `aantal` of `grootste`, twee weergaven van dezelfde werkwijze. Op slide 7 koppel ik de lusvariabele aan `for i in range(3)` uit D1.8.

Bewust niet in deze les: de ingebouwde functies `sum()`, `max()` en `min()`. Wie ze kent, mag ze na deze les gebruiken; vandaag gaat het om het recept erachter, dat de leerlingen bij zoeken en sorteren weer nodig hebben. Ook niet: zoeken of een element in een lijst zit (lineair zoeken, B1.2), en een functie die een lijst verandert. Dat laatste doet vwo in opdracht 5, als vervolg op opdracht 5 van D1.13. De functies die havo deze les schrijft of gebruikt, lezen een lijst alleen.

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3 (4 minuten). Acht dichte kaarten. Elke klik draait de volgende kaart om en legt de vorige dicht. De regel: op je wisbordje mag steeds maar één getal staan; uitvegen en iets anders opschrijven mag. Aan het eind wil ik het grootste getal zien. De klas let op wat er na elke kaart op het bordje staat. Ik klik rustig, één kaart per vijf seconden. Na kaart 8 gaan de bordjes omhoog, dan de laatste klik: alle kaarten open, de 12 licht op.
2. De vraag waar het om gaat: "Wat stond er na de eerste kaart op je bordje? Wanneer heb je het uitgeveegd?" Twee leerlingen verklaren hun aanpak. Ik luister naar "het grootste tot nu toe" en "alleen als de nieuwe hoger is". Wie alle getallen probeerde te onthouden, vraag ik: "Hoeveel getallen had je echt nodig?"
3. Slide 4 (2 minuten). Tweede ronde, andere vraag: hoeveel kaarten zijn hoger dan 5? Voordat ik klik: "Wat schrijf je op je bordje voordat de eerste kaart komt?" 0. Na de laatste klik: 4. "Wat stond er nu op je bordje?" Een aantal, geen kaart. "Wat deed je bij elke kaart?" Kijken of hij meetelt, en dan één erbij.
4. Slide 5 (1 minuut). De aanpak van de klas in één zin: één keer langs, met één vakje om te onthouden. Nu pas de naam: door een lijst lopen, en dat doet een `for`-lus.

Ik zeg tot slide 5 niets over lussen of lijsten. Het spel is het programma; de klas is de computer.

## Voordoen (hardop denken)

Bij alle code in deze les loop ik de code regel voor regel na en zeg ik de waarden hardop: welk element aan de beurt is en wat er in het vakje zit. Haakt een leerling af (hij kan niet zeggen wat er in `cijfer` zit), dan ga ik terug naar slide 7 en laat ik hem bij de volgende klik het element voorzeggen.

**Slide 7, 4 minuten.** Rechts de lijst als rij vakjes, daaronder het losse vakje `cijfer`. Ik speel de computer, één klik per denkstap. Bij elke ronde stel ik dezelfde twee vragen hardop: "Welk element is aan de beurt?" en "Wat zit er nu in `cijfer`?"

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "Een lijst met drie elementen." |
| 2 | 2 | "`for cijfer in cijfers`. Ik lees het als: voor elk cijfer in de lijst cijfers. Welk element is aan de beurt? Het eerste. Ik maak een vakje `cijfer` en stop er 7 in." |
| 3 | 3 | "Het blok. Wat zit er in `cijfer`? 7. Die print ik." |
| 4 | 2 | "Het blok is op, terug naar boven. Welk element is aan de beurt? Het volgende. `cijfer` wordt 4. De 7 is uit het vakje, in de lijst staat hij nog." |
| 5 | 3 | "Het blok, nu met 4." |
| 6 | 2 | "Welk element is aan de beurt? Het derde: 9." |
| 7 | 3 | "Het blok, met 9." |
| 8 | 2 | "Welk element is aan de beurt? Er is er geen meer. De elementen zijn op, dus de lus is klaar. Ik hoef nergens te zeggen hoe lang de lijst is." |
| 9 | 4 | "Verder onder het blok." |

Vanaf klik 4 zegt de klas het element voor ik klik. Na klik 9 leg ik de link met D1.8: "Bij `for i in range(3)` kreeg `i` de getallen van range. Nu krijgt `cijfer` de elementen van de lijst. In `cijfer` zit het element zelf, niet de index." En de namen: de lijst in het meervoud, de lusvariabele in het enkelvoud. Dat leest als een zin.

**Slide 9, 4 minuten.** De tweede ronde van het kaartspel, nu als programma. Het vakje `aantal` is het wisbordje. Per element twee klikken: het element pakken, en beslissen. Mijn vaste vraag: "Telt hij mee?"

- Klik 2: "Wat stond er op mijn bordje voor de eerste kaart? 0. Dat staat hier vóór de lus."
- Klik 4: "Telt hij mee? 7 is minstens 6: ja. Er komt 1 bij."
- Klik 6: "Telt hij mee? 4: nee. Ik sla het blok van de `if` over. `aantal` blijft 1."
- Klik 10: "De print staat buiten de lus: ik wil het aantal één keer zien, aan het eind."

Daarna in twee zinnen het totaal: "Optellen gaat net zo: `totaal = 0` voor de lus, `totaal = totaal + cijfer` in het blok. Dat kennen jullie uit D1.8. Het gemiddelde is dan `totaal / len(cijfers)`."

**Slide 11, 3 minuten.** De eerste ronde van het kaartspel als programma. Per element één klik: ik zeg het element, stel de vraag en beslis.

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "De eerste vier kaarten van het spel." |
| 2 | 2 | "Wat schreef je op je bordje bij de eerste kaart? Die kaart zelf. Dus `grootste` begint met het eerste element: 4." |
| 3 | 4 | "`getal` is 4. Groter dan wat ik heb? 4 is niet groter dan 4. Ik verander niets." |
| 4 | 5 | "`getal` is 9. Groter dan wat ik heb? Ja. Uitvegen: `grootste` wordt 9." |
| 5 | 4 | "`getal` is 2. Groter dan wat ik heb? Nee. Ik verander niets." |
| 6 | 5 | "`getal` is 12. Groter dan wat ik heb? Ja. `grootste` wordt 12." |
| 7 | 6 | "De elementen zijn op. Wat er nu op mijn bordje staat, is het grootste van de hele lijst." |

Vanaf klik 4 zegt de klas de vraag mee. Na klik 7: "Waarom begin ik niet met `grootste = 0`?" Bij temperaturen onder nul is 0 groter dan elk element, en dan print het programma 0, een getal dat niet in de lijst staat (werkblad opdracht 2d).

**Slide 13 en 14, 3 minuten.** Eerst voorspellen, hardop: "Deze lus maakt elk getal 1 hoger. Wat print regel 4?" De meesten zeggen `[8, 5]`. De klas let op het losse vakje en de lijst, en een leerling verklaart daarna waarom de lijst niet verandert.

- Slide 13, klik 2: "In het vakje `getal` komt 7. De waarde, een kopie."
- Klik 3: "`getal` wordt 8. Kijk nu naar de lijst. Daar staat nog steeds 7. Het losse vakje is veranderd, de lijst niet."
- Klik 6: "De lijst is precies zoals hij was. De lusvariabele is een eigen vakje, er loopt geen draadje terug. Dat zagen jullie in D1.12 bij de parameter `x`: `score` bleef ook 10."
- "Hoe verander je een vakje van de lijst wel? Met de naam van de lijst en de index: `rij[0] = ...`. De lus moet dus indexen leveren."
- Slide 14, klik 1: "De lengte is 2. `range(2)` levert 0 en 1. Dat zijn precies de indexen van de lijst. Daarom komt tellen vanaf 0 zo goed uit."
- Klik 2 en 3: "`i` is geen element, `i` is een index. Met de index kan ik bij het vakje zelf: eerst rechts lezen, dan links erin stoppen."
- Klik 5: "Nu is de lijst veranderd."

De regel om te kiezen, die ik hardop zeg en die op het werkblad staat: heb je alleen de elementen nodig, dan `for getal in rij`. Heb je de index nodig, om te veranderen of om de plek te weten, dan `for i in range(len(rij))`.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje; een tweede leerling herhaalt een goed antwoord in eigen woorden. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken. Het kaartspel telt niet mee: dat komt vóór de uitleg.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `for getal in getallen: print(getal)` met `[10, 20, 30]`: wat komt er op het scherm? | A (10 20 30) | 1 | Terug naar slide 7; bij klik 2, 4 en 6 wijst een leerling aan welk vakje naar `cijfer` gaat |
| 2 | 10 | Tellen hoeveel van `[3, 8, 5, 10]` groter zijn dan 4 | A (3) | 2 | Spoortabel op het bord met de kolommen `punt`, telt mee? en `aantal` |
| 3 | 12 | Je zoekt het kleinste getal. Wat verander je? | A (het teken) | 2 | Het kaartspel nog één keer met "het kleinste", daarna samen de `if` aanpassen |
| 4 | 15 | `for i in range(len(rij)): print(i, rij[i])`: wat is de tweede regel van de uitvoer? | A (1 6) | 3 | De drie rondes op het bord, met de indexen onder de lijst |
| 5 | 16 | Werkblad 1c: de kolom `snelste` | 14 12 12 9 9 | 1, 2 | 1c samen op het bord, zelfstandig werken inkorten |

**Begeleide inoefening (slide 16, 5 minuten), werkblad opdracht 1.** Drie spoortabellen, per ronde één regel.

- 1a: ik vul de tabel op het bord in, de klas zegt voor (ik doe, jullie helpen). Een totaal en het gemiddelde.
- 1b: in tweetallen (wij doen). Tellen met een `if`.
- 1c: alleen (jij doet). De snelste tijd. Daarna op het wisbordje de kolom `snelste`.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (0 1 2): de leerling denkt dat de lusvariabele de index is, zoals `i` bij `range`. Dit is de fout die deze vraag moet vangen. Antwoord C (30): alleen de laatste ronde, of de print buiten het blok gedacht. Antwoord D: de lusvariabele wordt gezien als de hele lijst.
- Moment 2, antwoord B (4): alle rondes geteld, de `if` niet gelezen. Antwoord C (23): de elementen zelf opgeteld (8 + 5 + 10) in plaats van steeds 1; de leerling haalt tellen en optellen door elkaar. Antwoord D (1): de leerling denkt dat `aantal` elke ronde opnieuw begint.
- Moment 3, antwoord B: de leerling denkt dat de startwaarde bepaalt wat je vindt. Antwoord C: de leerling denkt dat de looprichting uitmaakt. Antwoord D: de leerling denkt dat Python de naam begrijpt.
- Moment 4, antwoord B (2 6): rondes geteld vanaf 1. Antwoord C (6 6): `i` wordt gezien als het element. Antwoord D (1 5): de index is goed, het element ernaast gepakt.
- Moment 5, `14 12 15 9 11`: de leerling kopieert elke ronde de tijd en kijkt niet naar de `if`. `14 12 12 9 11`: de laatste vergelijking verkeerd (11 is niet kleiner dan 9). Alleen `9`: het antwoord zonder het spoor.

## Zelfstandig werken

**Slide 17, 8 minuten.** Begin pas als moment 5 goed ging. Anders doe ik 1c samen op het bord en maakt iedereen daarna opdracht 2; opdracht 3 wordt dan huiswerk.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 3 en 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Vier lussen voorspellen, met in 2d de verkeerde startwaarde. Op papier | in de les | overslaan |
| 3 a en b | vastzetting | Temperaturen van een week: gemiddelde en aantal warme dagen | in de les | in de les |
| 3c | vastzetting | De hoogste temperatuur | huiswerk | in de les |
| 4a | verdieping | Alle prijzen in de lijst 2 euro hoger | huiswerk | in de les |
| 4b | verdieping | Een genummerde namenlijst | huiswerk | huiswerk |
| 4c | verdieping | Op welke index staat de hoogste score? | overslaan | huiswerk |
| 5 | verdieping | Functies met een lijst als parameter; een functie die de lijst verandert | extra | huiswerk |
| 6 | synthese | Rapport: onvoldoendes printen en tellen, het gemiddelde | huiswerk | huiswerk |
| 7 | synthese | Honderd worpen in een lijst; twee zessen achter elkaar | extra | extra |

Wat de leerling in acht minuten doet: havo vier korte voorspellingen op papier (4 minuten) en opdracht 3a en 3b op de computer: de lijst overtypen en twee lussen van vier regels schrijven naar het voorbeeld van opdracht 1 (4 minuten; wie 3b niet afkrijgt, maakt hem thuis). Vwo: opdracht 3a tot en met 3c (5 minuten) en 4a (3 minuten).

Huiswerk havo: opdracht 3c, 4a, 4b en 6, ongeveer 25 minuten (op de computer). Huiswerk vwo: opdracht 4b, 4c, 5 en 6, ongeveer 30 minuten. Wat van de eigen route in de les niet af is, komt erbij.

Wie bij moment 4 of 5 fout had, werkt de eerste minuten met mij aan opdracht 2 en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Hoe controleer je dat?", bij 4 "Wat is je volgende stap?". Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: de startwaarde (`aantal = 0`) in de lus zetten, de print in het blok laten staan zodat er elke ronde een regel op het scherm komt, en `cijfers[cijfer]` schrijven omdat de lusvariabele voor een index wordt aangezien. Bij de laatste vraag ik: "Wat zit er in `cijfer`: een element of een index?"

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat print het programma op de slide? `getallen = [2, 7, 4, 9]`, een totaal dat alleen de getallen groter dan 3 optelt. (doel 1 en 2; antwoord: 20)
2. Je zoekt het grootste getal. Wat onthoud je, en wanneer verander je dat? (doel 2; antwoord: het grootste tot nu toe, en alleen als het nieuwe element groter is)
3. Je wilt elk element verdubbelen. Welke lus, en waarom? (doel 3; antwoord: `for i in range(len(lijst))`, want om een vakje van de lijst te veranderen heb je de index nodig)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: 20 … %, 22 … %, 3 … %, anders … %. Vraag 2: goed (het grootste tot nu toe, alleen veranderen als het nieuwe groter is) … %, fout … %. Vraag 3: `range(len(lijst))` met reden … %, `for getal in lijst` … %, anders … %. Heeft minder dan 80% vraag 1 goed, dan speel ik bij de ophaalvraag van D1.15 (een lus met een `if` over een lijst) het programma regel voor regel na op het bord, met een spoortabel.

Slide 19 is de vooruitblik: een woord is ook een rij. Uit hoeveel vakjes bestaat het?

## Differentiatie havo/vwo

- **Havo:** een lus over een lijst naspelen en de drie patronen (optellen, tellen, grootste) herkennen en naar een voorbeeld schrijven (opdracht 2 en 3, vastzetting). De lus over de indexen komt in de les aan bod en wordt thuis geoefend (opdracht 4a en 4b, verdieping). Opdracht 2 (voorspellen) hoort bij de basis.
- **Vwo:** slaat de voorspelopdracht over, schrijft de drie patronen zelf en gebruikt de lus over de indexen al in de les. In het huiswerk komt erbij: de plek van het grootste element bijhouden (4c), en de patronen in functies stoppen (5), met een functie die de lijst zelf verandert tegenover een functie die een nieuwe lijst teruggeeft. Dat laatste is het vervolg op opdracht 5 van D1.13.
- **Sneller klaar (beide):** opdracht 7, een lijst vullen met honderd worpen en zoeken naar twee zessen achter elkaar. Dat vraagt een lus over de indexen die één eerder stopt.
- **Meer steun nodig:** bij opdracht 3 eerst het programma van opdracht 1a, 1b of 1c ernaast leggen en alleen de namen en de voorwaarde aanpassen. Bij opdracht 2 een spoortabel tekenen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Elk element één keer langs | door een lijst lopen | Een `for`-lus die elk element van de lijst één keer langs laat komen | `for cijfer in cijfers:` | `cijfers[0]` |
| Het vakje dat het volgende element krijgt | lusvariabele | Het losse vakje dat elke ronde het volgende element krijgt | `cijfer` in `for cijfer in cijfers:` | `cijfers`, de lijst zelf |
| Eén keer het blok | ronde | Eén keer het blok van de lus uitvoeren | De eerste ronde met `cijfer` gelijk aan 7 | De hele lus |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De lusvariabele is de index | Antwoord B bij moment 1; schrijft `cijfers[cijfer]` | Bij slide 7 steeds vragen: "Wat zit erin, een element of een index?" | Slide 7: het vakje `cijfer` krijgt het element | Hypothese |
| De lusvariabele veranderen verandert de lijst | Voorspelt `[8, 5]` op slide 13 | Eerst laten voorspellen op slide 13 | Slide 13, klik 3: het losse vakje wordt 8, de lijst blijft 7 | Hypothese |
| De startwaarde hoort in de lus | Uitkomst is 0 of 1; antwoord D bij moment 2 | Bij het kaartspel benoemen wanneer je de 0 opschrijft | Het kaartspel: "Wanneer schreef je de 0 op? Voor de eerste kaart, één keer" | Hypothese |
| Tellen en optellen zijn hetzelfde | Antwoord C bij moment 2 | Bij slide 9 de vraag "Telt hij mee?" steeds stellen | Twee vragen naast elkaar op het bord: "hoeveel?" (steeds 1 erbij) en "hoeveel samen?" (het element erbij) | Hypothese |
| Het grootste zoeken begint altijd bij 0 | Opdracht 2d: vindt 0 in een lijst met negatieve getallen | Bij slide 11 beginnen met het eerste element | Slide 11, klik 2: begin met het eerste element, zoals op je wisbordje | Hypothese |
| De print hoort in de lus | Elke ronde een regel uitvoer bij opdracht 3 | Bij slide 9 zeggen dat de print buiten de lus staat | Vraag: "Hoe vaak wil je het antwoord zien?" Eén keer, dus onder het blok | Hypothese |
| `range(len(lijst))` levert de elementen | Antwoord C bij moment 4 | Slide 14 eerst laten voorspellen wat `range(2)` levert | Slide 14, klik 1 en 2: range levert getallen vanaf 0, dat zijn indexen | Hypothese |

Deze misconcepties worden getoetst bij moment 1, 2 en 4 en in het exit-ticket.

## Materiaal

- Unplugged-alternatief: [Tellen met kaarten](https://www.informaticaunplugged.nl/de-werkvormen/tellen-met-kaarten/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-SA 4.0, ongeveer 30 minuten). Gebruik (doel 2): uitvoerder en geheugen zoeken samen het minimum, maximum of gemiddelde: variabelen in een lus. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- D1.14` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (ook nodig voor het kaartspel), briefjes voor het exit-ticket. Doel: iedereen antwoordt tegelijk bij elk controlemoment (doel 1 tot en met 3), en het wisbordje is in het kaartspel het onthoudvakje.
- Naamstokjes voor de willekeurige beurt.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3 tot en met 7. Opdracht 1 en 2 zijn op papier.
- Deze les toont geen foutmeldingen op de slides. In de antwoorden staat één `IndexError` (`list index out of range`); die melding is in elke versie van Python 3 gelijk.
- Slide 3 en 4 gebruiken het onderdeel `Kaarten` uit `components/` (doel: de klas vindt zelf het recept voor doel 2): een rij dichte kaarten waarvan er steeds één open ligt. Slide 7, 9, 11, 13 en 14 gebruiken `LijstSpoor` (dezelfde als in D1.13): de code, de lijst als rij vakjes en de losse vakjes. Bij beide hangt het beeld alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Bij het kaartspel klik ik zelf; de klas kijkt alleen naar het scherm. Klik niet terug tijdens een ronde, dan ligt een oude kaart weer open.
