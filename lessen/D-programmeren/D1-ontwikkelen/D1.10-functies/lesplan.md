# Lesplan D1.10: Functies: een stuk code een naam geven

Een band wil één regel van het refrein veranderen, maar dat refrein staat drie keer in het programma. Hoe lost een liedboekje dat op? Daar staat het refrein er maar één keer in. Zo komen de leerlingen op het idee van een functie: een stuk code met een naam. Ze schrijven er zelf een, volgen in welke volgorde Python de regels uitvoert en veranderen iets op één plek in plaats van op drie.

| | |
| --- | --- |
| **Code** | D1.10 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal, met abstractie en zo gestructureerd dat anderen ze kunnen begrijpen: een eigen functie maken en gebruiken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.9 Practicum: een raadspel programmeren |
| **Volgende les** | D1.11 Functies met parameters en return |
| **Voorkennis** | `print()` en opdrachten in volgorde (D1.1); variabelen (D1.2); inspringen bepaalt wat bij een blok hoort, bij `if` (D1.5), `while` (D1.7) en `for` met `range()` (D1.8). De leerlingen gebruiken al functies van Python (`print`, `input`, `int`, `range`) zonder te weten hoe je er zelf een maakt |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een functie zonder parameters met `def` en een ingesprongen blok **schrijven** en die functie aanroepen (toepassen). Je laat het zien door in het exit-ticket een functie te definiëren en twee keer aan te roepen.
2. van een programma met functies de volgorde van de regels en de uitvoer **voorspellen**, ook als een functie nooit of te laat wordt aangeroepen (toepassen). Je laat het zien door de regelnummers in volgorde en de uitvoer op te schrijven.
3. **uitleggen** waarom een functie beter is dan kopiëren (begrijpen): er is één plek om iets te veranderen en het programma leest beter. Je laat het zien door dat in één zin op te schrijven.

De doelen komen pas op slide 6: de klas voelt eerst zelf hoe vervelend kopieerwerk is en bedenkt de oplossing (het refrein één keer opschrijven).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over inspringen bij `for` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Zet de tweetallen aan het lied, bespreekt het na | Zoekt de regels die moeten veranderen |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: definiëren | 7 en 8 | Laat voorspellen, speelt het programma af | Voorspelt op het wisbordje |
| 0:16 | Voordoen: aanroepen | 9 | Speelt de computer, legt de bladwijzer | Zegt vanaf klik 8 de regelnummers voor |
| 0:21 | Controle van begrip | 10 en 11 | Twee wisbordvragen | Schrijft op |
| 0:25 | Uitleg: waarom | 12 | Terug naar het lied | Zegt voor hoe het lied eruitziet met een functie |
| 0:28 | Begeleide inoefening | 13 | Doet 2a voor, laat dan los | Werkblad opdracht 2 |
| 0:34 | Zelfstandig werken | 14 | Loopt rond, tekent D1.9 af | Werkblad, eigen route |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 5 minuten, met een voorspelling bij klik 3 en 6 en vanaf klik 8 zegt de klas mee.

> **Loopt de les uit?** Sla slide 11 over (opdracht 3b gaat over dezelfde fout). Havo maakt dan alleen opdracht 3 en 4a tot 4c, vwo alleen opdracht 3 en 4; havo 5 en vwo 6 worden huiswerk. Sla slide 12 en het exit-ticket nooit over.

Uit D1.9 liggen nog programma's die je niet hebt afgetekend, en leerlingen die fase 2 niet haalden. Doe beide tijdens het zelfstandig werken: eerst aftekenen, daarna vijf minuten met de leerlingen van fase 2 aan één tafel.

## Voorkennis activeren

**Slide 2, 3 minuten.** Hoeveel regels print een `for`-lus met `range(3)` en daaronder een `print` tegen de kantlijn? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (4): drie keer `Hoi`, één keer `Doei`.
- C (6): `print("Doei")` hoort volgens de leerling bij de lus. Wijs het inspringen aan.
- A (3): de laatste regel vergeten.

Vraag daarna mondeling, uit S.2: "Je schreef `herhaal 4 keer:` in plaats van een rij losse regels. Wat won je daarmee?" Korter, en je past het op één plek aan. Zeg: "Een lus herhaalt iets direct achter elkaar. Wat als de herhaling verspreid door het programma zit?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Schrijf een herhaald blok één keer en geef het een naam | `def`, het woord "functie" tot slide 5 |
| 1 | 7 en 8 | Definiëren met `def`: Python onthoudt het blok en voert het niet uit | De aanroep, iets tussen de haakjes |
| 2 | 9 | Aanroepen met de naam en haakjes: springen, uitvoeren, terug naar de bladwijzer | Functies die functies aanroepen (vwo, opdracht 6) |
| 3 | 12 | Waarom: één plek om te veranderen, en een naam die zegt wat het blok doet | Wanneer iets een functie moet worden (D1.19) |

Niet in deze les: parameters en `return` (D1.11) en variabelen in een functie (D1.12). Alleen in opdracht 4d staat een variabele die binnen de functie blijft; dat gaat vanzelf goed.

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over functies.

1. Slide 3, 4 minuten: de tweetallen maken opdracht 1. Het lied heeft drie coupletten met na elk couplet hetzelfde refrein, en de band wil één regel van het refrein veranderen. Vragen die helpen: "Weet je zeker dat je ze allemaal hebt?" "Hoe staat een refrein in een liedboekje?"
2. Slide 4, 3 minuten: een leerling zegt het aantal, dan klik je: drie plekken. Vraag: "Kan een for-lus dit oplossen?" Nee, want tussen de refreinen staat steeds een ander couplet. Tweede klik: drie keer hetzelfde blok. Een leerling zegt hoe het liedboekje het doet.
3. Slide 5, 1 minuut: "Schrijf het blok één keer en geef het een naam." Nu pas: zo'n blok heet een functie. "Jullie gebruiken ze al weken: print, input, int, range. Vandaag maak je er zelf een."

**Slides 7 en 8, 4 minuten.** Op slide 7 voorspelt de klas wat een programma met alleen een definitie en `print("Start")` laat zien (moment 1). Op slide 8:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik lees def: definieer. Ik onthoud dat de naam refrein bij dit blok hoort. Ik voer het blok niet uit. Op het scherm komt niets." |
| 2 | "Regel 2 en 3 horen bij de functie, die sla ik over. Ik ga verder bij regel 5: Start." |

Zeg daarna: "Een functie definiëren is een recept opschrijven. Daar wordt niemand van gevoed: koken doe je pas als je het recept gebruikt." Stel moment 2 op het wisbordje: "Is `refrein()` een definitie, ja of nee?" (nee: een definitie begint met `def`, `refrein()` is een aanroep). Vraag daarna: "Het refrein is nooit geprint. Wat moet ik doen om het wel te krijgen?"

**Slide 12, 3 minuten.** Terug naar het lied. Een leerling zegt voor hoe het eruitziet met een functie. Na de tweede klik lees je regel 6 tot en met 11 hardop: "couplet, refrein, couplet, refrein". Zeg: "Het programma leest nu als de opbouw van het lied. De naam refrein zegt wat het blok doet." Sluit af op het wisbordje: "In een spel komt hetzelfde menu vier keer voor. Op hoeveel plekken pas je een regel aan als het menu een functie is?" (één).

**Verbinding:** op slide 12 ligt het lied van slide 4 naast de versie met een functie. Op slide 5 koppel je `print`, `input`, `int` en `range` aan het nieuwe woord functie.

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Een definitie, twee coupletten, twee aanroepen. Zeg bij elke aanroep dezelfde drie zinnen:

1. "Is dit een aanroep?" (een naam met haakjes)
2. "Bladwijzer leggen en springen."
3. "Blok klaar, terug naar de bladwijzer."

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "def: ik onthoud de naam refrein en het blok. Ik voer niets uit." |
| 2 | 5 | "De eerste regel tegen de kantlijn: Couplet 1." |
| 3 | 6 | "Een naam met haakjes: een aanroep. Ken ik refrein? Ja. Ik leg een bladwijzer bij regel 6 en spring naar de functie." |
| 4 | 2 | "Ik ben in de functie: La la la. Bij regel 6 ligt de bladwijzer nog." |
| 5 | 3 | "De tweede regel van het blok. Daarna is het blok op." |
| 6 | 6 | "Terug naar de bladwijzer. Regel 6 is af, de bladwijzer mag weg." |
| 7 | 7 | "Verder met de regel na de aanroep: Couplet 2." |
| 8 | 8 | "Een aanroep. Bladwijzer bij regel 8, en springen." |
| 9 | 2 | "Dezelfde regels als net, voor de tweede keer." |
| 10 | 3 | "Het blok is weer klaar." |
| 11 | 8 | "Terug naar de bladwijzer, die nu bij regel 8 ligt. Het programma is klaar." |

Vraag voor klik 3: "Welke regel komt hierna?" en voor klik 6: "Waar ga ik nu heen?" Vanaf klik 8 zegt de klas de regelnummers voor. Zeg bij klik 11: "De functie weet niet waar hij vandaan kwam; de bladwijzer onthoudt dat." Zeg ook: "refrein() met haakjes is een aanroep. refrein zonder haakjes is alleen de naam en doet niets." Stel moment 3 op het wisbordje: "Roept `refrein` zonder haakjes de functie aan, ja of nee?" (nee). Haakt iemand af, ga dan terug naar klik 1 en laat een leerling de bladwijzer aanwijzen.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Alleen een definitie en `print("Start")`: wat komt er op het scherm? | B (alleen Start) | 2 | Slide 8 laat het zien |
| 2 | 8 | Is `refrein()` een definitie, ja of nee? | Nee | 1 | Wijs `def refrein():` en `refrein()` naast elkaar aan |
| 2b | 8 | Drie `print`-regels onder elkaar, zonder `def` erboven. Is dat een functie, ja of nee? | Nee | 1 | Zeg: een functie heeft een naam en begint met `def` |
| 3 | 9 | Roept `refrein` zonder haakjes de functie aan, ja of nee? | Nee | 1 | Wijs de haakjes bij regel 6 aan: zonder haakjes gebeurt er niets |
| 3b | 9 | De aanroep staat op regel 6. Is regel 2, de eerste regel van het blok, de bladwijzer? (ja of nee) | Nee | 2 | Klik terug naar klik 3: de bladwijzer ligt bij de aanroep |
| 4 | 10 | Twee functies, drie aanroepen: wat is de uitvoer? | B (pong ping pong) | 2 | Speel het op het bord na met een bladwijzer |
| 5 | 11 | De aanroep staat boven de definitie | C (een foutmelding) | 1 en 2 | Slide 8, klik 1: wanneer kent Python de naam? |
| 6 | 13 | Opdracht 2c: de uitvoer | tak tik tik tak | 2 | 2c samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, A (alles wordt geprint): Python voert volgens de leerling het blok uit bij het lezen. Dit kiezen de meeste leerlingen; ga niet in discussie, slide 8 laat het zien. C: de naam wordt geprint. D: regel 5 gemist.
- Moment 2, ja: de leerling haalt definiëren (`def`) en aanroepen (`refrein()`) door elkaar.
- Moment 3, ja: de leerling vergeet dat de haakjes bij de aanroep horen.
- Moment 2b, ja: de leerling denkt dat elk blok code een functie is.
- Moment 3b, ja: de leerling denkt dat de bladwijzer in het blok ligt en niet bij de aanroep.
- Moment 4, A (ping pong): de blokken gelezen als uitvoer. C: de blokken uitgevoerd bij het lezen én bij de aanroepen. D: de volgorde van de definities gevolgd.
- Moment 5, A (Hoi): Python leest volgens de leerling eerst het hele programma. B (niets): verwacht geen fout.
- Moment 6, `tik tak tik tik tak`: blokken uitgevoerd bij het lezen. `tak tik tak`: de lus doet de aanroep twee keer.

**Slide 13, 6 minuten: werkblad opdracht 2.** De leerlingen schrijven de regelnummers op in de volgorde waarin ze draaien, en de uitvoer.

1. 2a vul jij op het bord in; de klas zegt voor. Teken bij elke aanroep een pijl naar het blok en een pijl terug.
2. 2b in tweetallen. Vraag bij wie twijfelt: "Naar welke regel ga je terug als het blok klaar is?"
3. 2c alleen. Daarna de uitvoer op het wisbordje (moment 6).

## Zelfstandig werken

**Slide 14, 12 minuten.** Begin pas als moment 6 goed ging. Anders doe je 2c samen op het bord en maakt iedereen alleen opdracht 3 en 4a (havo) of 4 (vwo).

De slide geeft de route: havo maakt opdracht 3 en 4, vwo opdracht 3, 4 en 6. De eerste twee minuten werkt iedereen alleen; daarna teken je de programma's van D1.9 af. Wie klaar is, begint aan opdracht 7. Opdracht 4, 5 en 7 zijn op de computer, de rest op papier.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | Het refrein op drie plekken veranderen | samen | samen |
| 2 | vastzetting | Speel de computer: volgorde en uitvoer | samen | samen |
| 3 | verdieping | Vier programma's met een fout herstellen | in de les | in de les |
| 4 | vastzetting en synthese | Kopieerwerk vervangen door `aftellen()`; vwo ook een lus erin | a tot c in de les | in de les |
| 5 | synthese | Een functie `lijn()` schrijven en op één plek aanpassen | huiswerk | overslaan |
| 6 | verdieping | Een functie die een functie aanroept: twee bladwijzers | extra | in de les, d en e thuis |
| 7 | synthese | Een eigen lied met een refrein als functie | huiswerk | huiswerk |

Huiswerk: havo maakt opdracht 5 en 7 (ongeveer 20 minuten), vwo maakt opdracht 6d, 6e en 7 (ongeveer 20 minuten), en wat van de eigen route niet af is.

Loop eerst langs wie bij de wisbordjes twijfelde; wie moment 6 fout had, begint met jou aan 2b. Vraag "Wat is je volgende stap?" (opdracht 3) of "Is de uitvoer gelijk gebleven?" (opdracht 4 en 6). Veel gezien:

- de haakjes vergeten bij de aanroep (er gebeurt niets, zonder foutmelding);
- de dubbele punt na `def naam()` vergeten;
- de aanroep per ongeluk ingesprongen, zodat hij in het blok van de functie staat.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Schrijf een functie `hoera()` die `Hoera!` print. Roep hem twee keer aan. (doel 1)
2. Wat print het programma op de slide? (doel 2, 2, 1 en 3 onder elkaar)
3. Waarom is een functie beter dan kopiëren? (doel 3: één plek om iets te veranderen, of beter leesbaar)
4. Wat snap je nog niet?

Na de les: vraag 1 goed … %, haakjes vergeten … %, geen dubbele punt of niet ingesprongen … %. Vraag 2 goed … %, `1 2 1 3` of `1 2 3` … %. Vraag 3 goed … %, "sneller" … %. Heeft minder dan 80% vraag 2 goed, begin D1.11 dan met het naspelen van één programma met de bladwijzer.

**Slide 16, 1 minuut.** Vooruitblik: de functie van vandaag doet elke keer precies hetzelfde. Wat als het refrein elke keer iets anders moet zijn?

## Differentiatie havo/vwo

- **Havo:** fouten opsporen (opdracht 3), kopieerwerk weghalen met een functie (opdracht 4) en thuis zelf een functie schrijven (opdracht 5). Het hoofdprogramma roept een functie aan; meer niveaus zijn er niet.
- **Vwo:** slaat opdracht 5 over, vervangt in 4d het blok door een lus zonder dat de aanroeper iets merkt, en volgt in opdracht 6 een functie die een functie aanroept, met twee bladwijzers tegelijk. Dat is de aanloop naar D1.12 en recursie (D1.28).
- **Sneller klaar:** opdracht 7, een eigen lied.
- **Meer steun nodig:** opdracht 2b nog een keer met pijlen erbij, daarna opdracht 3 met het kader van opdracht 2 ernaast.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Functie | functie | Een blok code met een naam | `def refrein():` met het blok eronder | Een losse regel `print("Hoi")` |
| Definitie | definiëren | Met `def` de naam bij het blok zetten, zonder het uit te voeren | `def refrein():` | `refrein()` |
| Aanroep | aanroepen | Met de naam en haakjes het blok uitvoeren | `refrein()` | `refrein` zonder haakjes |
| Bladwijzer | bladwijzer | De plek waar Python verdergaat als het blok klaar is | Regel 6 bij de aanroep `refrein()` | De eerste regel van het blok |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Python voert het blok uit bij de definitie | A bij moment 1; volgorde begint met 1, 2 bij opdracht 2 | Laat slide 7 eerst voorspellen | Slide 8: een recept opschrijven is niet koken | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 6 |
| De naam zonder haakjes roept de functie aan | Ja bij moment 3; typt `lijn` en ziet niets gebeuren | Zeg op slide 9 dat de haakjes bij de aanroep horen | Opdracht 3a | [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §6.1.3 V |
| Een functie mag je maar één keer aanroepen | Kopieert de definitie voor een tweede aanroep | Slide 9 met twee aanroepen | Slide 9, klik 8 | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 39 |
| De volgorde van de definities bepaalt de uitvoer | D bij moment 4 | Zeg op slide 10: alleen de aanroepen tellen | Volg alleen de aanroepen tegen de kantlijn | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 37 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 4, 5 en 7.
- De foutmeldingen zijn die van Python 3.11 en nieuwer. De `IndentationError` van opdracht 3c luidt in Python 3.9 en ouder alleen `expected an indented block`, zonder `after function definition on line 1`. De `NameError` is in alle versies gelijk.
- Unplugged, als alternatief: [Liedjes schrijven](https://www.informaticaunplugged.nl/de-werkvormen/liedjes-schrijven/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 15 minuten). Herhaling in een liedtekst vervangen door functies; dient doel 3. Haal de bestanden van hun site.
