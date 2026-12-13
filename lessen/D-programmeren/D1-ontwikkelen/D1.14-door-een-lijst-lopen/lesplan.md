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
| **Voorkennis** | een lijst maken, een element opvragen en veranderen met een index, `len()`, de laatste index is `len - 1`, `append()` (D1.13); `for` met `range()`, een totaal dat vóór de lus op 0 staat en elke ronde groeit (D1.8); de spoortabel (D1.7); `if` met een vergelijking (D1.5); `/` geeft een kommagetal, `%` (D1.4); een parameter krijgt de waarde, er loopt geen draadje terug (D1.12). Voor vwo, opdracht 5: functies met parameters en `return` (D1.11) en twee namen voor één lijst (D1.13, opdracht 6) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een `for`-lus over een lijst met de hand **uitvoeren** (toepassen). Je laat het zien door in een spoortabel per ronde het element en het onthoudvakje te noteren (opdracht 1).
2. met één lus over een lijst een totaal, een aantal of het grootste element **bepalen** (toepassen). Je laat het zien bij moment 2 en 3, in exit-ticket vraag 1 en 2 en met de lussen van opdracht 3.
3. **kiezen** tussen `for element in lijst` en `for i in range(len(lijst))` en met de tweede vorm een lijst veranderen (toepassen). Je laat het zien in exit-ticket vraag 3 en in opdracht 4c.

De doelen komen op slide 6, na het kaartspel: de leerlingen vinden de aanpak eerst zelf, met hun wisbordje als geheugen. Woorden in deze les: **door een lijst lopen**, **lusvariabele** en **ronde** (zoals in D1.7). Noem het vakje waarin je iets bijhoudt bij zijn naam (`aantal`, `totaal`, `grootste`), en in het algemeen "het onthoudvakje": het wisbordje uit het spel.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `len` en de laatste index | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Draait kaarten één voor één om, vraagt naar de aanpak | Houdt op het wisbordje één getal bij |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: de lus | 7 | Speelt de computer bij `for cijfer in cijfers` | Zegt vanaf de tweede ronde het element voor |
| 0:15 | Controle | 8 | Wisbordvraag | Schrijft op |
| 0:17 | Uitleg: tellen | 9 | Tellen met een `if` in de lus | Zegt bij elk element of het meetelt |
| 0:21 | Controle | 10 | Wisbordvraag | Schrijft op |
| 0:23 | Uitleg: het grootste | 11 | Hardop denken | Zegt mee: "Groter dan wat ik heb?" |
| 0:26 | Controle | 12 | Wisbordvraag | Schrijft op |
| 0:28 | Uitleg: de index | 13 en 14 | Laat voorspellen, toont dat de lijst niet verandert, dan de lus over de indexen | Voorspelt, ziet het verschil |
| 0:31 | Controle | 15 | Wisbordvraag | Schrijft op |
| 0:33 | Begeleide inoefening | 16 | Doet 1a voor, laat dan los | Werkblad opdracht 1: spoortabellen |
| 0:38 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7 of 9: 4 minuten, waarin de klas meezegt.

> **Loopt de les uit?** Stel de tweede ronde van het kaartspel (slide 4) alleen mondeling; dat scheelt twee minuten. Is dat niet genoeg, sla dan moment 4 (slide 15) over: opdracht 4 en exit-ticket vraag 3 controleren hetzelfde. Sla slide 13 en 14, moment 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** `cijfers = [7, 5, 8, 6]` en `print(cijfers[len(cijfers) - 1])`. Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (6).
- B (8): telt vanaf 1. C (4): stopt bij `len`. D (een `IndexError`): verward met `cijfers[len(cijfers)]`.

Viel het exit-ticket van D1.13 tegen, doe dan één extra voorbeeld: `namen = ["Sam", "Noor", "Daan"]`. "Wat is `len(namen)`? Welke index heeft Daan?"

Vraag daarna mondeling, uit S.2: "Je schreef `herhaal 4 keer:` met drie ingesprongen regels. Waarom sprong je die in?" Het inspringen laat zien wat bij de herhaling hoort, net als bij `for`. Sluit af met: "Je kunt nu één element pakken. Bij dertig cijfers heb je dan dertig regels nodig. Dat moet anders."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Je loopt één keer langs alle elementen en onthoudt in één vakje wat je nodig hebt | Code, het woord lus |
| 1 | 7 | `for element in lijst`: de lusvariabele krijgt elke ronde het volgende element | `break`, een lus in een lus |
| 2 | 9 | Een `if` in de lus: je telt alleen de elementen die meedoen | `+=`; het totaal is D1.8 met een lijst |
| 3 | 11 | Het grootste zoeken: onthoud het grootste tot nu toe, en begin met het eerste element | `max()`, `min()`, `sum()`; de index van het grootste (vwo, opdracht 4e) |
| 4 | 13 en 14 | De lusvariabele is een los vakje; om de lijst te veranderen loop je over de indexen | `enumerate`, elementen weghalen tijdens het lopen |

Niet in deze les: `sum()`, `max()` en `min()` (vandaag gaat het om het recept erachter), lineair zoeken (B1.2) en, voor havo, een functie die een lijst verandert. Vwo doet dat laatste in opdracht 5, als vervolg op opdracht 6 van D1.13.

**Slides 3 tot 5, 7 minuten.** Zeg tot slide 5 niets over lussen of lijsten: het spel is het programma, de klas is de computer.

1. Slide 3, 4 minuten: acht dichte kaarten. Elke klik draait de volgende om en legt de vorige dicht. Op het wisbordje mag steeds maar één getal staan; uitvegen mag. Aan het eind wil je het grootste getal zien. Klik rustig, één kaart per vijf seconden. Na kaart 8 gaan de bordjes omhoog, dan de laatste klik: de 12 licht op.
2. Vraag: "Wat stond er na de eerste kaart op je bordje? Wanneer heb je het uitgeveegd?" Luister naar "het grootste tot nu toe" en "alleen als de nieuwe hoger is". Vraag wie alles probeerde te onthouden: "Hoeveel getallen had je echt nodig?"
3. Slide 4, 2 minuten: hoeveel kaarten zijn hoger dan 5? Vraag eerst: "Wat schrijf je op je bordje voordat de eerste kaart komt?" 0. Na de laatste klik: 4. "Wat deed je bij elke kaart?" Kijken of die meetelt, en dan één erbij.
4. Slide 5, 1 minuut: één keer langs, met één vakje om te onthouden. Nu pas de naam: door een lijst lopen, met een `for`-lus.

**Verbinding:** op slide 9 en 11 is het wisbordje het vakje `aantal` of `grootste`. Op slide 7 koppel je de lusvariabele aan `for i in range(3)` uit D1.8.

## Voordoen (hardop denken)

Zeg bij elke ronde welk element aan de beurt is en wat er in het vakje zit. Kan een leerling niet zeggen wat er in `cijfer` zit, ga dan terug naar slide 7 en laat die leerling bij de volgende klik het element voorzeggen.

**Slide 7, 4 minuten.** Rechts de lijst als rij vakjes, daaronder het losse vakje `cijfer`. Stel bij elke ronde twee vragen hardop: "Welk element is aan de beurt?" en "Wat zit er nu in `cijfer`?"

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "Een lijst met drie elementen." |
| 2 | 2 | "`for cijfer in cijfers`: voor elk cijfer in de lijst cijfers. Het eerste is aan de beurt. Ik stop 7 in het vakje `cijfer`." |
| 3 | 3 | "Het blok: in `cijfer` zit 7. Die print ik." |
| 4 | 2 | "Terug naar boven. Het volgende element: `cijfer` wordt 4. In de lijst staat de 7 nog." |
| 5 | 3 | "Het blok, nu met 4." |
| 6 | 2 | "Het derde element: 9." |
| 7 | 3 | "Het blok, met 9." |
| 8 | 2 | "Er is geen element meer, dus de lus is klaar. Ik hoef nergens te zeggen hoe lang de lijst is." |
| 9 | 4 | "Verder onder het blok." |

Vanaf klik 4 zegt de klas het element voor. Zeg na klik 9: "Bij `for i in range(3)` kreeg `i` de getallen van range. Nu krijgt `cijfer` de elementen van de lijst, niet de index." Wijs ook op de namen: de lijst in het meervoud, de lusvariabele in het enkelvoud.

**Slide 9, 4 minuten.** De tweede ronde van het kaartspel als programma; `aantal` is het wisbordje. Vaste vraag per element: "Telt dit element mee?"

- Klik 2: "Wat stond er op mijn bordje voor de eerste kaart? 0. Dat staat hier vóór de lus."
- Klik 4: "Telt 7 mee? 7 is minstens 6: ja. Er komt 1 bij."
- Klik 6: "Telt 4 mee? Nee. Ik sla het blok van de `if` over."
- Klik 10: "De print staat buiten de lus: ik wil het aantal één keer zien."

Zeg daarna: "Optellen gaat net zo: `totaal = 0` voor de lus, `totaal = totaal + cijfer` in het blok, zoals in D1.8. Het gemiddelde is `totaal / len(cijfers)`."

**Slide 11, 3 minuten.** De eerste ronde van het kaartspel als programma.

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "De eerste vier kaarten van het spel." |
| 2 | 2 | "Wat schreef je bij de eerste kaart op? Die kaart zelf. Dus `grootste` begint met het eerste element: 4." |
| 3 | 4 | "`getal` is 4. Groter dan wat ik heb? Nee." |
| 4 | 5 | "`getal` is 9. Groter dan wat ik heb? Ja: `grootste` wordt 9." |
| 5 | 4 | "`getal` is 2. Groter? Nee." |
| 6 | 5 | "`getal` is 12. Groter? Ja: `grootste` wordt 12." |
| 7 | 6 | "De elementen zijn op. Wat nu op mijn bordje staat, is het grootste van de hele lijst." |

Vanaf klik 4 zegt de klas de vraag mee. Vraag na klik 7: "Waarom begin ik niet met `grootste = 0`?" Bij temperaturen onder nul print het programma dan 0, een getal dat niet in de lijst staat (werkblad opdracht 2d).

**Slides 13 en 14, 3 minuten.** Laat eerst voorspellen: "Deze lus maakt elk getal 1 hoger. Wat print regel 4?" De meesten zeggen `[8, 5]`.

- Slide 13, klik 2: "In het vakje `getal` komt 7: een kopie."
- Klik 3: "`getal` wordt 8. In de lijst staat nog steeds 7."
- Klik 6: "De lijst is niet veranderd. De lusvariabele is een eigen vakje, zoals de parameter `x` in D1.12."
- Zeg dan: "Een vakje van de lijst verander je met de naam en de index: `rij[0] = ...`. De lus moet dus indexen leveren."
- Slide 14, klik 1: "De lengte is 2. `range(2)` levert 0 en 1: precies de indexen."
- Klik 2 en 3: "`i` is een index. Daarmee kan ik bij het vakje zelf."
- Klik 5: "Nu is de lijst veranderd."

Zeg de keuzeregel hardop; die staat ook in het kader op het werkblad: "Heb je alleen de elementen nodig, gebruik dan `for getal in rij`. Heb je de index nodig, gebruik dan `for i in range(len(rij))`."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje. Het kaartspel telt niet mee.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `for getal in getallen: print(getal)` met `[10, 20, 30]` | A (10 20 30) | 1 | Slide 7; een leerling wijst bij klik 2, 4 en 6 het element aan |
| 1b | 8 | Is `cijfers` in `for cijfer in cijfers:` de lusvariabele, ja of nee? | Nee | 1 | Wijs op slide 7 het losse vakje `cijfer` aan: dat is de lusvariabele |
| 1c | 8 | Is `print(cijfers[0])` door een lijst lopen, ja of nee? | Nee | 1 | Zeg: bij lopen komt elk element één keer langs |
| 1d | 8 | Hoeveel rondes doet `for getal in [3, 8, 5, 10]`? | 4 | 1 | Speel de lus na: elke ronde krijgt `getal` één element |
| 2 | 10 | Hoeveel van `[3, 8, 5, 10]` zijn groter dan 4? | A (3) | 2 | Spoortabel op het bord met `punt`, telt mee? en `aantal` |
| 3 | 12 | Je zoekt het kleinste getal. Wat verander je? | A (het teken) | 2 | Het kaartspel nog één keer met "het kleinste" |
| 4 | 15 | `for i in range(len(rij)): print(i, rij[i])`: de tweede regel | A (1 6) | 3 | De drie rondes op het bord, met de indexen onder de lijst |
| 5 | 16 | Werkblad 1c: de kolom `snelste` | 14 12 12 9 9 | 1 en 2 | 1c samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, B (0 1 2): de lusvariabele is volgens de leerling de index. Dit moet deze vraag vangen. C (30): alleen de laatste ronde.
- Moment 1b, ja: de leerling noemt de lijst de lusvariabele. Moment 1c, ja: de leerling denkt dat één element opvragen al lopen is. Moment 1d, 3 of 5: de leerling telt de elementen of rondes verkeerd.
- Moment 2, B (4): de `if` niet gelezen. C (23): de elementen opgeteld in plaats van geteld. D (1): `aantal` begint volgens de leerling elke ronde opnieuw.
- Moment 3, B: de startwaarde bepaalt volgens de leerling wat je vindt. D: Python begrijpt volgens de leerling de naam.
- Moment 4, B (2 6): rondes geteld vanaf 1. C (6 6): `i` gezien als het element.
- Moment 5, `14 12 15 9 11`: elke ronde de tijd gekopieerd, de `if` niet gelezen. Alleen `9`: het antwoord zonder het spoor.

**Slide 16, 5 minuten: werkblad opdracht 1.** Drie spoortabellen, per ronde één regel.

1. 1a vul jij op het bord in; de klas zegt voor. Een totaal en het gemiddelde.
2. 1b in tweetallen: tellen met een `if`.
3. 1c alleen: de snelste tijd. Daarna de kolom `snelste` op het wisbordje (moment 5).

## Zelfstandig werken

**Slide 17, 8 minuten.** Begin pas als moment 5 goed ging. Anders doe je 1c samen op het bord, maakt iedereen opdracht 2 en wordt opdracht 3 huiswerk.

De slide geeft de route: havo maakt opdracht 2 en 3, vwo opdracht 3 en 4. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 7. Opdracht 2 is op papier, opdracht 3 en 4 op de computer.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Drie spoortabellen | samen | samen |
| 2 | vastzetting | Vier lussen voorspellen, met in 2d tot en met 2f de verkeerde startwaarde | in de les | overslaan |
| 3a tot c | vastzetting | Temperaturen van een week: een werkend programma aanpassen tot het gemiddelde, en het aantal warme dagen toevoegen | in de les | in de les |
| 3d | vastzetting | De hoogste temperatuur | huiswerk | in de les |
| 4a tot c | verdieping | Alle prijzen in de lijst 2 euro hoger | huiswerk | in de les |
| 4d | verdieping | Een genummerde namenlijst | huiswerk | huiswerk |
| 4e | verdieping | Op welke index staat de hoogste score? | overslaan | huiswerk |
| 5 | verdieping | Functies met een lijst als parameter | overslaan | huiswerk |
| 6 | synthese | Rapport: onvoldoendes printen en tellen, het gemiddelde | huiswerk | huiswerk |
| 7 | synthese | Honderd worpen; twee zessen achter elkaar | extra | extra |

Huiswerk havo: opdracht 3d, 4a tot en met 4d en 6, ongeveer 25 minuten op de computer. Huiswerk vwo: opdracht 4d, 4e, 5 en 6, ongeveer 30 minuten. Wat van de eigen route niet af is, komt erbij.

Wie bij moment 4 of 5 fout had, begint met jou aan opdracht 2. Loop daarna eerst langs wie twijfelde. Veel gezien:

- de startwaarde (`aantal = 0`) in de lus;
- de print in het blok, zodat er elke ronde een regel op het scherm komt;
- `cijfers[cijfer]`, omdat de lusvariabele voor een index wordt aangezien. Vraag: "Wat zit er in `cijfer`: een element of een index?"

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Wat print het programma op de slide? Een totaal dat alleen de getallen groter dan 3 uit `[2, 7, 4, 9]` optelt. (doel 1 en 2, antwoord 20)
2. Je zoekt het grootste getal. Wat onthoud je, en wanneer verander je dat? (doel 2)
3. Je wilt elk element verdubbelen. Welke lus, en waarom? (doel 3: `for i in range(len(lijst))`, want om een vakje te veranderen heb je de index nodig)
4. Wat snap je nog niet?

Na de les: vraag 1 20 … %, 22 … %, 3 … %. Vraag 2 goed … %. Vraag 3 `range(len(lijst))` met reden … %, `for getal in lijst` … %. Heeft minder dan 80% vraag 1 goed, speel dan bij de ophaalvraag van D1.15 het programma na met een spoortabel.

**Slide 19.** Vooruitblik: een woord is ook een rij. Uit hoeveel vakjes bestaat het?

## Differentiatie havo/vwo

- **Havo:** een lus over een lijst naspelen en de drie patronen (optellen, tellen, grootste) naar een voorbeeld schrijven (opdracht 2 en 3). De lus over de indexen komt in de les aan bod en wordt thuis geoefend (opdracht 4a tot en met 4d).
- **Vwo:** slaat opdracht 2 over en gebruikt de lus over de indexen al in de les. Thuis de plek van het grootste element bijhouden (4e) en de patronen in functies stoppen (5), met een functie die de lijst verandert tegenover een functie die een nieuwe lijst teruggeeft.
- **Sneller klaar:** opdracht 7, honderd worpen en twee zessen achter elkaar: een lus over de indexen die één eerder stopt.
- **Meer steun nodig:** leg bij opdracht 3 het programma van opdracht 1 ernaast en pas alleen de namen en de voorwaarde aan. Teken bij opdracht 2 een spoortabel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Elk element één keer langs | door een lijst lopen | Een `for`-lus die elk element één keer langs laat komen | `for cijfer in cijfers:` | `cijfers[0]` |
| Het vakje dat het volgende element krijgt | lusvariabele | Het losse vakje dat elke ronde het volgende element krijgt | `cijfer` in `for cijfer in cijfers:` | `cijfers`, de lijst zelf |
| Eén keer het blok | ronde | Eén keer het blok van de lus uitvoeren | De eerste ronde, met `cijfer` gelijk aan 7 | De hele lus |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De lusvariabele is de index | B bij moment 1; schrijft `cijfers[cijfer]` | Vraag bij slide 7: "Een element of een index?" | Slide 7: `cijfer` krijgt het element | hypothese |
| De lusvariabele veranderen verandert de lijst | Voorspelt `[8, 5]` op slide 13 | Laat slide 13 eerst voorspellen | Slide 13, klik 3: het losse vakje wordt 8, de lijst blijft 7 | hypothese |
| De startwaarde hoort in de lus | Uitkomst 0 of 1; D bij moment 2 | Noem bij het kaartspel wanneer je de 0 opschrijft | "Wanneer schreef je de 0 op? Voor de eerste kaart, één keer" | hypothese |
| Tellen en optellen zijn hetzelfde | C bij moment 2 | Stel bij slide 9 steeds de vraag "Telt dit element mee?" | Zet "hoeveel?" en "hoeveel samen?" naast elkaar op het bord | hypothese |
| Het grootste zoeken begint altijd bij 0 | Opdracht 2d: vindt 0 bij negatieve getallen | Begin bij slide 11 met het eerste element | Slide 11, klik 2 | hypothese |
| De print hoort in de lus | Elke ronde een regel uitvoer bij opdracht 3 | Zeg bij slide 9 dat de print buiten de lus staat | "Hoe vaak wil je het antwoord zien?" | hypothese |
| `range(len(lijst))` levert de elementen | C bij moment 4 | Laat bij slide 14 voorspellen wat `range(2)` levert | Slide 14, klik 1 en 2: range levert indexen | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften (ook voor het kaartspel), naamstokjes, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3 tot en met 7. Opdracht 1 en 2 zijn op papier.
- De `IndexError` (`list index out of range`) bij opdracht 7e is in elke versie van Python 3 gelijk.
- Slide 3, 4, 7, 9, 11, 13 en 14 zijn animaties. Bij het kaartspel klik je zelf en niet terug tijdens een ronde, anders ligt een oude kaart weer open. Bij de andere slides blijft het beeld hetzelfde als je terugklikt of naar een slide springt.
- Unplugged, als alternatief: [Tellen met kaarten](https://www.informaticaunplugged.nl/de-werkvormen/tellen-met-kaarten/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-SA 4.0, ongeveer 30 minuten). Uitvoerder en geheugen zoeken samen het minimum, maximum of gemiddelde; dient doel 2. Haal de bestanden van hun site.
