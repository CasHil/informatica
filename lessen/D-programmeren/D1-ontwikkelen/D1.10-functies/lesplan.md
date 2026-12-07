# Lesplan D1.10: Functies, een stuk code een naam geven

| | |
| --- | --- |
| **Code** | D1.10 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal, met abstractie en zo gestructureerd dat anderen ze kunnen begrijpen: een eigen functie maken en gebruiken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.9 Practicum: lussen en keuzes in één spel |
| **Volgende les** | D1.11 Parameters en return |
| **Voorkennis** | `print()` en opdrachten in volgorde (D1.1); variabelen (D1.2); inspringen bepaalt wat bij een blok hoort, bij `if` (D1.5), `while` (D1.7) en `for` met `range()` (D1.8); `random.randint` als gegeven regel (D1.9, alleen in de extra opdracht). De leerlingen gebruiken al functies van Python (`print`, `input`, `int`, `range`) zonder te weten hoe je er zelf een maakt |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een functie zonder parameters definiëren met `def` en een ingesprongen blok, en die functie aanroepen;
2. van een programma met functies voorspellen in welke volgorde de regels worden uitgevoerd en wat de uitvoer is, ook als de definitie nooit of te laat wordt gebruikt;
3. herhaalde regels in een programma vervangen door een functie, en twee redenen noemen waarom dat beter is dan kopiëren (één plek om iets te veranderen, beter leesbaar).

Waarom dit ertoe doet: elk programma van meer dan een scherm bestaat uit functies. Je schrijft iets één keer, verbetert het op één plek, en de naam vertelt wat het blok doet. Het is de eerste vorm van abstractie in dit vak: een naam gebruiken zonder steeds te kijken wat erachter zit.

De doelen komen op slide 6, na het lied. Dat is een bewuste keuze: de leerlingen voelen eerst zelf hoe vervelend kopieerwerk is en bedenken de oplossing (het refrein één keer opschrijven), daarna krijgt die een naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over inspringen bij `for`, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Zet de tweetallen aan het werk, bespreekt na met het beeld van het lied | Zoekt alle regels die moeten veranderen, bedenkt hoe het slimmer kan |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en controle 1 | 7, 8 | Leest de definitie voor, laat voorspellen, speelt het programma af | Voorspelt op het wisbordje |
| 0:16 | Uitleg stap 2 en voordoen | 9 | Speelt de computer, denkt hardop, legt de bladwijzer | Kijkt, zegt vanaf klik 8 de regelnummers voor |
| 0:21 | Controle 2 en 3 | 10, 11 | Twee wisbordvragen | Schrijft, steekt op |
| 0:25 | Uitleg stap 3 | 12 | Terug naar het lied: één plek, en een naam die iets zegt | Zegt voor hoe het lied eruitziet met een functie |
| 0:28 | Begeleide inoefening en controle 4 | 13 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad op de computer, eigen route |
| 0:46 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 8 + 1 + 4 + 5 + 4 + 3 + 6 + 12 + 4 = 50 minuten.

Loopt de les uit: sla moment 3 (slide 11) over, want opdracht 4b van het huiswerk behandelt dezelfde fout, en kort het zelfstandig werken in tot opdracht 2 (havo) of opdracht 3 (vwo). Opdracht 3 (havo) en opdracht 5 (vwo) worden dan huiswerk. Stap 3 (slide 12) en het exit-ticket sla ik nooit over.

Uit D1.9 liggen er nog twee dingen: programma's die ik niet heb kunnen aftekenen, en leerlingen die fase 2 van het spel niet haalden. Het begin van deze les is klassikaal en heeft de lussen uit het spel niet nodig. Ik doe beide daarom tijdens het zelfstandig werken (slide 14): eerst aftekenen bij wie het programma klaar heeft, daarna vijf minuten met de leerlingen van fase 2 aan één tafel. Zij maken opdracht 3 thuis af.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.8: hoeveel regels print een `for`-lus met `range(3)` en een `print` die weer tegen de kantlijn staat? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (4): drie keer `Hoi`, één keer `Doei`.
- Wie C (6) kiest, denkt dat `print("Doei")` ook bij de lus hoort. Ik wijs het inspringen aan: wat ingesprongen staat, hoort bij het blok.
- Wie A (3) kiest, vergeet de laatste regel.

Ik haal precies dit op omdat de les er twee keer op leunt. Een functie heeft net als een lus een ingesprongen blok. En een lus herhaalt iets direct achter elkaar; vandaag gaat het om herhaling die verspreid door het programma zit. Mijn brugzin: "Inspringen zegt wat bij elkaar hoort. Dat heb ik zo weer nodig. Een lus herhaalt iets direct achter elkaar. Wat als de herhaling verspreid zit?"

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Schrijf een herhaald blok één keer en geef het een naam (zelf ontdekt) | Nog geen `def`, nog geen woord "functie" tot slide 5 |
| 1 | 7, 8 | Definiëren met `def`: Python onthoudt het blok en voert het niet uit | Nog geen aanroep. Niets tussen de haakjes |
| 2 | 9 | Aanroepen met de naam en haakjes: springen, uitvoeren, terug naar de bladwijzer | Geen functies die functies aanroepen (vwo, opdracht 5) |
| 3 | 12 | Waarom: één plek om te veranderen, en een naam die zegt wat het blok doet | Geen regels over wanneer iets een functie moet worden (D1.19) |

De volgorde "eerst definiëren, dan pas aanroepen" (slide 11) is geen eigen stap. Het volgt uit stap 1 en ik behandel het als controlevraag.

Bewust niet in deze les: parameters en `return` (D1.11), variabelen in een functie en wat de functie wel en niet kan zien (D1.12). In de voorbeelden op de slides staan daarom geen variabelen in een functie. Alleen in de extra opdracht 7 en in opdracht 3d staat een variabele die binnen de functie blijft; dat gaat vanzelf goed.

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3 (4 minuten). De tweetallen doen de opdracht Ontdekken op het werkblad. Het programma print een lied van twaalf regels: drie coupletten, na elk couplet hetzelfde refrein van drie regels. De band wil één regel van het refrein veranderen. Ze omcirkelen elke regel die anders moet (a), denken na over twintig coupletten (b), en beschrijven hoe een liedboekje dit oplost (c).
2. Ik loop rond en zeg niets over functies. Vragen die helpen: "Weet je zeker dat je ze allemaal hebt?" "Wat als je er één vergeet?" "Hoe staat een refrein in een liedboekje, of in een songtekst op internet?"
3. Slide 4 (3 minuten). Een leerling zegt het aantal, dan klik ik: drie plekken. Ik vraag: "Kan een `for`-lus dit oplossen?" Nee, want tussen de refreinen staat steeds een ander couplet. Tweede klik: drie keer hetzelfde blok. Een leerling zegt hoe het liedboekje het doet.
4. Slide 5 (1 minuut). De zin van de leerling op het scherm: schrijf het blok één keer en geef het een naam. Nu pas zeg ik: zo'n blok met een naam heet een functie. "Jullie gebruiken ze al weken: `print`, `input`, `int`, `range`. Iemand anders heeft die geschreven. Vandaag maak je er zelf een."

## Voordoen (hardop denken)

**Slide 8, 2 minuten.** Het programma met alleen een definitie en `print("Start")`. De klas heeft op slide 7 al voorspeld. Wat ik hardop zeg per klik:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik lees `def`. Dat betekent: definieer. Ik onthoud dat de naam `refrein` bij dit blok hoort. Rechts zie je dat ik de naam nu ken. Ik voer het blok niet uit. Op het scherm komt niets." |
| 2 | "Regel 2 en 3 sla ik over, die horen bij de functie. Ik ga verder bij de eerste regel die weer tegen de kantlijn staat: regel 5. Start." |

Daarna de vergelijking: "Een functie definiëren is een recept opschrijven. Daar wordt niemand van gevoed. Koken doe je pas als je het recept gebruikt." En de vraag die naar stap 2 leidt: "Het refrein is nooit geprint. Wat moet ik doen om het wel te krijgen?"

**Slide 9, 5 minuten.** Het lied in het klein: een definitie, twee coupletten, twee aanroepen. Ik speel de computer, één klik per denkstap. Ik zeg bij elke aanroep dezelfde drie zinnen, zodat de leerlingen het patroon horen:

1. "Is dit een aanroep?" (een naam met haakjes)
2. "Bladwijzer leggen en springen."
3. "Blok op, terug naar de bladwijzer."

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "`def`: ik onthoud de naam `refrein` en het blok. Ik voer niets uit." |
| 2 | 5 | "De eerste regel tegen de kantlijn. Gewoon uitvoeren: Couplet 1." |
| 3 | 6 | "Hier staat een naam met haakjes. Is dit een aanroep? Ja. Ken ik `refrein`? Ja, die heb ik op regel 1 onthouden. Ik leg een bladwijzer bij regel 6, want hier moet ik straks verder. En ik spring naar de functie." |
| 4 | 2 | "Ik ben nu in de functie. De eerste regel van het blok: La la la. Kijk naar regel 6: daar ligt de bladwijzer nog, geel met een pijl." |
| 5 | 3 | "De tweede regel van het blok. Daarna staat er niets ingesprongens meer: het blok is op." |
| 6 | 6 | "Blok op, terug naar de bladwijzer. Regel 6 is nu af. De bladwijzer mag weg." |
| 7 | 7 | "Ik ga verder met de regel na de aanroep: Couplet 2." |
| 8 | 8 | "Is dit een aanroep? Ja. Bladwijzer bij regel 8, en springen." |
| 9 | 2 | "Dezelfde regels als net, voor de tweede keer." |
| 10 | 3 | "Het blok is weer op." |
| 11 | 8 | "Terug naar de bladwijzer. Die ligt nu bij regel 8, niet bij regel 6. Er komt niets meer: het programma is klaar." |

Voor klik 3 vraag ik: "Welke regel komt hierna?" Voor klik 6: "Het blok is op. Waar ga ik nu heen?" Vanaf klik 8 zegt de klas de regelnummers voor en zeg ik alleen de drie zinnen. Bij klik 11 benoem ik dat de functie niet weet waar hij vandaan kwam: de bladwijzer onthoudt dat.

Ik benoem ook de haakjes: `refrein()` is een aanroep, `refrein` zonder haakjes is alleen de naam en doet niets.

**Slide 12, 3 minuten.** Terug naar het lied van het begin. Voor de eerste klik zegt een leerling voor hoe het programma eruitziet met een functie. Na de tweede klik lees ik regel 6 tot en met 11 hardop: "couplet, refrein, couplet, refrein, couplet, refrein". Mijn zin: "Het hoofdprogramma leest nu als de opbouw van het lied. De naam `refrein` vertelt wat het blok doet, ik hoef de regels niet meer te lezen."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Programma met alleen een definitie en `print("Start")`: wat komt er op het scherm? | B (alleen Start) | 2 | Niets extra's: slide 8 laat het zien. Dit is de verrassing van stap 1 |
| 2 | 10 | Twee functies, drie aanroepen in een andere volgorde: wat is de uitvoer? | B (pong ping pong) | 2 | Het programma op het bord naspelen met een bladwijzer |
| 3 | 11 | De aanroep staat boven de definitie: wat gebeurt er? | C (een foutmelding) | 1, 2 | Slide 8, klik 1 opnieuw: wanneer kent Python de naam? |
| 4 | 13 | Werkblad 1c: de uitvoer | tak tik tik tak | 2 | 1c samen op het bord, zelfstandig werken inkorten |

Doel 1 en doel 3 controleer ik tijdens het zelfstandig werken (opdracht 2 en 3, ik kijk mee op de schermen) en in het exit-ticket (vraag 1 en 3).

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1.** De leerlingen spelen de computer op papier: ze schrijven de regelnummers op in de volgorde waarin ze draaien, en de uitvoer.

- 1a: ik vul de volgorde op het bord in, de klas zegt voor (ik doe, jullie helpen). Ik teken bij elke aanroep een pijl naar het blok en een pijl terug.
- 1b: in tweetallen (wij doen). Twee functies.
- 1c: alleen (jij doet). Een aanroep in een `for`-lus. Daarna op het wisbordje de uitvoer.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (alles wordt geprint): de leerling denkt dat Python het blok uitvoert zodra hij het leest. Dit is de belangrijkste misconceptie van de les en de meeste leerlingen kiezen dit. Ik ga niet in discussie, slide 8 laat het zien.
- Moment 1, antwoord C: de leerling denkt dat de naam van de functie wordt geprint. Antwoord D: regel 5 over het hoofd gezien.
- Moment 2, antwoord A (ping pong): de def-blokken gelezen als uitvoer, de aanroepen overgeslagen.
- Moment 2, antwoord C (ping pong pong ping pong): de blokken uitgevoerd bij het lezen en daarna nog eens bij de aanroepen. Terug naar slide 8.
- Moment 2, antwoord D (ping pong ping): de volgorde van de definities gevolgd in plaats van die van de aanroepen.
- Moment 3, antwoord A (Hoi): de leerling denkt dat Python eerst het hele programma doorleest. Antwoord B (niets): de leerling weet dat er iets niet klopt, maar verwacht geen fout.
- Moment 4, `tik tak tik tik tak`: def-blokken uitgevoerd bij het lezen. `tak tik tak`: de lus doet de aanroep twee keer, niet één keer.

## Zelfstandig werken

**Slide 14, 12 minuten.** Alleen starten als moment 4 goed ging. Anders doe ik 1c samen op het bord, laat ik de klas daarna 1b nog eens zonder hulp doen en kort ik het zelfstandig werken in tot opdracht 2 (havo) of 3 (vwo).

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | Een functie `lijn()` schrijven en drie keer gebruiken, daarna op één plek aanpassen | in de les | overslaan |
| 3 a tot c | Kopieerwerk vervangen door een functie `aftellen()` | in de les | in de les |
| 3d | Het blok van de functie vervangen door een lus | extra | in de les |
| 4 | Vier programma's met een fout: wat gebeurt er, en verbeter het | huiswerk | huiswerk |
| 5 | Een functie die een functie aanroept: uitvoer, volgorde en twee bladwijzers | extra | in de les |
| 6 | Een eigen lied met een refrein als functie | huiswerk | huiswerk |
| 7 | De dobbelsteen uit D1.9 als functie | extra | extra |

Opdracht 2 en 3 zijn op de computer. Wat de leerling in twaalf minuten typt: havo ongeveer zeven regels voor opdracht 2 en negen voor opdracht 3; vwo negen regels voor opdracht 3, een lus erbij, en opdracht 5a tot en met 5c op papier. Dat past. Opdracht 5d (voorspellen en testen) maakt wie tijd over heeft; anders hoort hij bij het huiswerk.

Huiswerk: opdracht 4 en 6, en wat van de eigen route niet af is. Opdracht 4 is op papier en kost ongeveer tien minuten, opdracht 6 is op de computer en kost ongeveer vijftien minuten. Samen is dat voor beide routes ongeveer 25 minuten; voor vwo komt daar zo nodig opdracht 5d bij (5 minuten).

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: de haakjes vergeten bij de aanroep (er gebeurt dan niets, en er komt geen foutmelding), de dubbele punt na `def naam()` vergeten, en de aanroep per ongeluk ingesprongen zodat hij in het blok van de functie terechtkomt.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf een functie `hoera()` die `Hoera!` print. Roep hem twee keer aan. (doel 1)
2. Wat print het programma op de slide? (doel 2, antwoord: 2, 1, 3 onder elkaar)
3. Waarom is een functie beter dan kopiëren? (doel 3)
4. Wat snap je nog niet?

Na de les sorteer ik de briefjes op vraag 2. Wie `1 2 1 3` of `1 2 3` schrijft, heeft de definitie en de aanroep nog niet uit elkaar. Zijn dat er veel, dan begin ik D1.11 met het naspelen van één programma met de bladwijzer.

Slide 16 is de vooruitblik: de functie van vandaag doet elke keer precies hetzelfde. Wat als het refrein elke keer iets anders moet zijn?

## Differentiatie havo/vwo

- **Havo:** een functie schrijven, aanroepen en gebruiken om kopieerwerk weg te halen (opdracht 2 en 3). De volgorde van uitvoering met één niveau: het hoofdprogramma roept een functie aan.
- **Vwo:** slaat de eenvoudigste schrijfopdracht over en doet opdracht 3 inclusief 3d (de binnenkant van een functie veranderen zonder dat de aanroeper iets merkt, een eerste blik op abstractie) en opdracht 5: een functie die een functie aanroept, met twee bladwijzers tegelijk. Dat is de aanloop naar de stapel van aanroepen in D1.12 en naar recursie in D1.28.
- **Sneller klaar (beide):** opdracht 7, de dobbelsteen als functie in een lus.
- **Meer steun nodig:** opdracht 1b nog een keer met pijlen erbij getekend, daarna opdracht 2 met het voorbeeld uit het blok "Dit heb je nodig" op het werkblad ernaast.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Python voert het blok uit bij de definitie | Antwoord A bij moment 1, volgorde begint met 1, 2 bij opdracht 1 | Slide 8: het recept opschrijven is niet koken. Vraag: "Staat hier een aanroep?" |
| De naam zonder haakjes roept de functie aan | Leerling typt `lijn` en ziet niets gebeuren | Opdracht 4a. De haakjes zijn het teken voor "doe het nu" |
| Na het blok gaat Python verder met de regel onder het blok | Bij opdracht 1a na regel 2 door naar regel 4 | De bladwijzer op slide 9. Laat een pijl terug tekenen |
| Een functie mag je maar één keer aanroepen | Leerling kopieert de definitie voor een tweede aanroep | Slide 9, klik 8: dezelfde naam, hetzelfde blok, nog een keer |
| De volgorde van de definities bepaalt de uitvoer | Antwoord D bij moment 2 | Alleen de aanroepen tegen de kantlijn bepalen de volgorde |
| Python leest eerst het hele programma en kent dan alle namen | Antwoord A bij moment 3 | Slide 11: van boven naar beneden, net als bij een variabele |
| Een functie is hetzelfde als een lus | "Dat kan toch ook met for?" | Slide 4: een lus herhaalt direct achter elkaar, een functie waar jij wilt |

## Materiaal

- Unplugged-alternatief: [Liedjes schrijven](https://www.informaticaunplugged.nl/de-werkvormen/liedjes-schrijven/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 15 minuten). Gebruik: herhaling in een liedtekst vervangen door functies met parameters. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- D1.10` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 2, 3 en 7. De opdracht Ontdekken, opdracht 1, 4 en 5 zijn op papier.
- De foutmeldingen op slide 11 en in de antwoorden zijn die van Python 3.11 en nieuwer (nagelopen met Python 3.11 tot en met 3.13). De `NameError` van slide 11 en opdracht 4b is in elke versie van Python 3 gelijk. De `IndentationError` van opdracht 4c luidt in Python 3.9 en ouder alleen `expected an indented block`, zonder `after function definition on line 1`.
- Slide 4 en 12 gebruiken het onderdeel `Lied` en slide 8 en 9 het gedeelde onderdeel `GeheugenSpoor` (`Lied` staat in `components/`). Ze hangen alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
