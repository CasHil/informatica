# Lesplan D1.11: Parameters en return

| | |
| --- | --- |
| **Code** | D1.11 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal, met abstractie: functies met invoer en uitvoer) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.10 Functies: een stuk code een naam geven |
| **Volgende les** | D1.12 Wat een functie wel en niet kan zien (scope) |
| **Voorkennis** | een functie definiëren met `def` en aanroepen, definitie tegenover aanroep (D1.10); variabelen als vakjes (D1.2); een expressie wordt eerst één waarde, rekenvolgorde en haakjes (D1.4); `if`, `elif`, `else` (D1.5, D1.6, alleen in opdracht 4 en 7); het spel "raad het getal" (D1.9, alleen in opdracht 7); het functiebegrip uit de wiskundeles (bij elke invoer één uitkomst) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een functie met één of twee parameters en een `return` **schrijven** en aanroepen met de argumenten in de goede volgorde (toepassen). Je laat het zien door `kwadraat(x)` en `gemiddelde(a, b)` te schrijven (opdracht 1b en 1d).
2. **voorspellen** wat een regel print waarin een aanroep in een som staat: de aanroep wordt vervangen door de waarde die terugkomt (toepassen). Je laat het zien door de uitvoer van `print(plus_tien(5) * 2)` en `print(drievoud(2) + 1)` op te schrijven.
3. het verschil tussen `print` en `return` **uitleggen** (begrijpen), ook wat er gebeurt als een functie print in plaats van teruggeeft (`None`). Je laat het zien door het verschil in eigen woorden op te schrijven.

De doelen komen op slide 6, na het raadspel met de machine. Dan heeft de klas zelf ervaren dat een machine iets binnenkrijgt en iets teruggeeft; daarna krijgen de twee kanten hun naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over definitie en aanroep | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Bedient de raadmachine, opent de doos | Raadt de regel, speelt in tweetallen machine |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: parameter | 7 en 8 | Speelt het programma af, wisbordvraag | Voorspelt en schrijft op |
| 0:16 | Uitleg: `return` | 9 en 10 | Denkt hardop bij de functiemachine, wisbordvraag | Voorspelt, zegt mee |
| 0:22 | Uitleg: twee parameters | 11 en 12 | Twee vakjes in de machine, wisbordvraag | Voorspelt wat omdraaien doet |
| 0:25 | Uitleg: `print` of `return` | 13 en 14 | Laat voorspellen, toont de lege terugweg | Voorspelt, ziet `None` |
| 0:30 | Begeleide inoefening | 15 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 4 minuten, waarin de klas eerst voorspelt en daarna meezegt.

> **Loopt de les uit?** Sla eerst het spel in tweetallen op slide 4 over (2 minuten). Is dat niet genoeg, sla dan slide 11 over en leg de volgorde van de argumenten uit bij het nabespreken van slide 12. Sla slide 13 en 14 en het exit-ticket nooit over: het verschil tussen `print` en `return` is de kern van de les.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een functie `groet()` die `Hoi` print, met twee aanroepen: hoe vaak komt `Hoi` op het scherm? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (2 keer).
- D (3 keer): de definitie telt mee als uitvoering. Herhaal: definiëren is onthouden, aanroepen is uitvoeren.
- B (1 keer): een functie werkt volgens de leerling maar één keer.

Vraag daarna mondeling, uit S.2: "`herhaal 3 keer: vooruit, draai links`. Hoeveel opdrachten voert de robot uit?" Zes; wie drie zegt, schrijft ze alle zes uit. Sluit af met: "`groet()` zegt elke keer hetzelfde. Ik wil Sam groeten en daarna Noor. Moet ik dan twee functies schrijven?" Laat de vraag hangen tot slide 7.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een machine krijgt iets binnen en geeft iets terug | De woorden parameter, argument en `return` |
| 1 | 7 | Een parameter is een vakje dat bij elke aanroep wordt gevuld met het argument | Iets teruggeven; meer dan één parameter |
| 2 | 9 | `return` geeft een waarde terug, en die komt op de plek van de aanroep | `return` halverwege een functie (vwo, opdracht 4) |
| 3 | 11 | Bij twee parameters bepaalt de volgorde welk argument in welk vakje komt | Standaardwaarden, argumenten op naam |
| 4 | 13 en 14 | `print` en `return` zijn twee verschillende uitgangen; zonder `return` komt er `None` terug | Functies die allebei doen |

Niet in deze les: waar de vakjes blijven na de aanroep, en of de functie bij de vakjes van het programma kan (D1.12). Op slide 7 en 9 is te zien dat het vakje na de aanroep weer weg is; noem dat in één zin.

**Slides 3 tot 5, 7 minuten.** Het raadspel haalt de machientjes uit de wiskundeles op.

1. Slide 3, 2 minuten: klik twee voorbeelden door (3 wordt 6, 5 wordt 10). Niemand zegt de regel hardop. Bij 10 schrijft iedereen de uitkomst op het wisbordje; daarna de klik: 20.
2. Slide 4, 2 minuten: een tweede machine, 2 wordt 5 en 4 wordt 9. Bij 10 weer het wisbordje: 21. Vraag wie 11 of 15 schrijft: "Klopt jouw regel ook bij de 4?"
3. Nog op slide 4, 2 minuten: in tweetallen bedenkt de een een machine en raadt de ander de regel. Na een minuut wisselen ze.
4. Laatste klik op slide 4, 1 minuut: de doos gaat open en er zit een Python-functie in. Vraag: "Waar gaat het getal naar binnen? Waar komt het eruit?" De leerlingen wijzen `x` en `return` aan voordat die een naam hebben.
5. Slide 5: "Een functie is een machine: iets erin, iets eruit."

**Verbinding:** op slide 7 krijgt de functie van slide 2, die altijd hetzelfde zei, iets mee. Op slide 9 koppel je de aanroep aan D1.4: daar werd een stuk som vervangen door de uitkomst, hier een aanroep door de waarde die terugkomt.

## Voordoen (hardop denken)

Zeg bij alle code de waarden hardop: wat er in het vakje zit en wat er terugkomt. Kan een leerling niet zeggen wat er in het vakje zit, ga dan terug naar de vakjes op slide 7.

**Slide 7, 3 minuten.** De functie `groet(naam)` met twee aanroepen.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "`def`: ik onthoud de naam `groet`. Tussen de haakjes staat `naam`: een vakje van de functie. Het is nog leeg." |
| 2 | "Een aanroep. Tussen de haakjes staat `"Sam"`. Die waarde neem ik mee naar de functie." |
| 3 | "Ik spring naar de functie en stop Sam in het vakje `naam`." |
| 4 | "`print("Hoi", naam)`. In het vakje zit Sam: Hoi Sam." |
| 5 | "De functie is klaar en het vakje is weer weg. Volgende regel: weer een aanroep, nu met `"Noor"`." |
| 6 | "Een nieuw vakje `naam`, nu met Noor erin." |
| 7 | "Dezelfde regel als net, maar met iets anders in het vakje: Hoi Noor." |

Vraag voor klik 3: "Waar blijft die Sam?" en voor klik 7: "Wat komt er nu op het scherm?" Geef na klik 4 de twee woorden: "De parameter is het vakje, het argument is wat erin gaat."

**Slide 9, 4 minuten.** De functiemachine met `dubbel(x)` en `print(dubbel(4) + 1)`. De klas voorspelt eerst; reageer nog niet. Stel bij elke aanroep dezelfde drie vragen:

1. "Wat gaat erin?"
2. "Wat rekent de functie uit?"
3. "Wat komt er terug, en waar komt dat te staan?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik kan `dubbel(4) + 1` nog niet uitrekenen: er staat een aanroep in. Eerst doet de functie haar werk." |
| 2 | "Wat gaat erin? De 4, in het vakje `x`." |
| 3 | "Wat rekent de functie uit? `return x * 2`, en `x` is 4. Dus 4 keer 2." |
| 4 | "Dat is 8. Achter `return` staat nu één waarde." |
| 5 | "Wat komt er terug? De 8, precies op de plek van de aanroep. Er stond `dubbel(4)`, nu staat er 8." |
| 6 | "Nu is het een gewone som: 8 plus 1 is 9. De functie zelf heeft niets geprint; de 9 komt van de `print` in het programma." |

Zeg de kernzin bij klik 5 en na klik 6: "De aanroep wordt vervangen door de waarde die terugkomt."

**Slide 11, 2 minuten.** Dezelfde machine met `verschil(10, 3)`. Zeg bij klik 2: "Twee vakjes. De eerste waarde gaat in het eerste vakje, de tweede in het tweede. Python kijkt alleen naar de volgorde." Vraag dan: "En als ik de 10 en de 3 omdraai?" Dat is de wisbordvraag op slide 12.

**Slide 14, 3 minuten.** De klas heeft op slide 13 voorspeld. Nu de machine met een functie die print en niets teruggeeft.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Rechts van de `=` staat `groet("Sam")`. Eerst de functie." |
| 2 | "Wat gaat erin? Sam, in het vakje `naam`." |
| 3 | "De functie print. Kijk waar dat heen gaat: naar het scherm, niet terug naar het programma." |
| 4 | "Wat komt er terug? Kijk naar de pijl: niets. Er staat geen `return`, dus zet Python `None` op de plek van de aanroep. `None` betekent niets." |
| 5 | "In `resultaat` zit dus `None`, en dat laat de laatste regel zien." |

Sluit af met: "`print` is voor de mens die naar het scherm kijkt. `return` is voor het programma, dat met de waarde verder wil."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `herhaal(woord)` met twee aanroepen: wat komt er op het scherm? | C (ha ha en dan hi hi) | 1 | Slide 7, klik 2 tot en met 4; een leerling zegt wat er in het vakje zit |
| 1b | 8 | Is `"ha"` in `herhaal("ha")` een parameter, ja of nee? | Nee | 1 | Slide 7, klik 3: de parameter is het vakje, het argument is wat erin gaat |
| 2 | 10 | `print(plus_tien(5) * 2)` | A (30) | 2 | Schrijf de regel drie keer onder elkaar: met de aanroep, met 15, met 30 |
| 3 | 12 | `print(verschil(3, 10))` | B (-7) | 1 | Slide 11, klik 2: welke waarde gaat in welk vakje? |
| 4 | 13 | Een functie die print, en `resultaat = groet("Sam")` | C (Hoi Sam en dan None) | 3 | Slide 14 laat het zien; moment 6 controleert het opnieuw |
| 5 | 15 | Werkblad 1e: wat print `print(gemiddelde(6, 9))`? | 7.5 | 1 en 2 | 1d en 1e samen op het bord |
| 6 | 15 | Werkblad 1f: en als er `print` staat in plaats van `return`? | 7.5 en dan None | 3 | Slide 14 opnieuw vanaf klik 3; ook vwo maakt dan eerst 2c, 2e en 2f |

Moment 4 is een voorspelling vóór de uitleg en telt niet als bewijs voor doel 3; moment 6 wel. Wat een fout antwoord betekent:

- Moment 1, A (woord woord): de parameter gelezen als tekst. Een naam zonder aanhalingstekens is een vakje (D1.2). B: gestopt na de eerste aanroep.
- Moment 1b, ja: de leerling haalt het vakje en wat erin gaat door elkaar.
- Moment 2, B (25): `x + 10` in de som geplakt en `5 + 10 * 2` uitgerekend. C (15): de rest van de regel vergeten.
- Moment 3, A (7): niet op de volgorde gelet.
- Moment 4, B (twee keer Hoi Sam): wat geprint is, wordt volgens de leerling ook teruggegeven. Dit is de belangrijkste misconceptie van de les.
- Moment 5, `10.5`: de haakjes in `(a + b) / 2` vergeten (D1.4).
- Moment 6, alleen `7.5`: print of return maakt volgens de leerling niet uit. Twee keer `7.5`: dezelfde fout als B bij moment 4.

**Slide 15, 6 minuten: werkblad opdracht 1.**

1. 1a vul jij op het bord in; de klas zegt voor. Schrijf bij de derde rij de tussenstap `7 * 2` op.
2. 1b en 1c in tweetallen: `kwadraat(x)` en de uitkomst 25.
3. 1d tot en met 1f alleen. Daarna 1e op het wisbordje (moment 5) en meteen 1f (moment 6).

Kijk bij het rondlopen naar één ding: staat er `return` of `print` in de functie?

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als moment 5 goed ging. Anders doe je 1d en 1e samen op het bord en maakt iedereen alleen opdracht 2 (havo) of 3a en 3b (vwo).

De slide geeft de route: havo maakt opdracht 2 en 3, vwo opdracht 3 en 4. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 7. Opdracht 2 is op papier, opdracht 3 en 4 op de computer.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Vier keer bijna hetzelfde programma: `print` of `return`? | in de les | overslaan |
| 3a tot c | vastzetting | `oppervlakte` en `omtrek` schrijven en in een som gebruiken | in de les | in de les |
| 3d en e | verdieping | Het programma met invoer, en waar de `input()` hoort | huiswerk | huiswerk |
| 4 | verdieping | Een functie met `if`, en `return` die de functie stopt | overslaan | in de les |
| 5 | verdieping | Functies koppelen, verband met wiskunde | overslaan | huiswerk |
| 6 | verdieping | Raad de machine, en een fout met `print` | huiswerk | huiswerk |
| 7 | synthese | "Hoger of lager" uit D1.9 als functie | extra | extra |

Huiswerk havo: opdracht 3d, 3e en 6, ongeveer 20 minuten. Huiswerk vwo: opdracht 3d, 3e, 5 en 6, ongeveer 30 minuten. Wat van de eigen route niet af is, komt erbij.

Wie bij moment 5 of 6 fout had, begint met jou aan opdracht 3a. Loop daarna eerst langs wie bij de wisbordjes twijfelde. Vraag bij opdracht 2 en 3 "Hoe controleer je dat?" en bij 4 en 6 "Wat is je volgende stap?". Veel gezien:

- `print` in de functie waar `return` moet;
- de functie aanroepen zonder iets met de uitkomst te doen (er komt niets op het scherm, en de leerling denkt dat de functie stuk is);
- `return` niet ingesprongen.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Schrijf een functie `drievoud(x)` die drie keer x teruggeeft. (doel 1)
2. Wat print `print(drievoud(2) + 1)`? (doel 2, antwoord 7)
3. Wat is het verschil tussen print en return? (doel 3)
4. Wat snap je nog niet?

Na de les: vraag 1 met `return` … %, met `print` … %. Vraag 2 goed … %, 6 … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 1 of 3 goed, geef dan in D1.12 extra tijd aan de ophaalvraag: een leerling zegt het verschil in één zin en je zet opdracht 2c van D1.11 op het bord.

**Slide 18.** Vooruitblik: na de aanroep waren de vakjes van de machine weer leeg. Waar is het vakje `x` gebleven?

## Differentiatie havo/vwo

- **Havo:** functies met één en twee parameters schrijven, de uitkomst in een som gebruiken en `print` en `return` herkennen in gegeven programma's (opdracht 2 en 3).
- **Vwo:** slaat opdracht 2 over en maakt opdracht 4: een functie die kiest met `if`, en `return` die de functie stopt. Thuis opdracht 5: functies koppelen, zoals samengestelde functies bij wiskunde. Dat is de aanloop naar functies die functies aanroepen in D1.12.
- **Sneller klaar:** opdracht 7, de vergelijking uit "raad het getal" als functie die niets print.
- **Meer steun nodig:** maak bij opdracht 3 eerst op papier een tabel zoals bij 1a voor `oppervlakte(3, 5)`: wat gaat erin, wat komt terug? Daarna pas typen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Parameter | parameter | Een vakje van de functie dat bij elke aanroep wordt gevuld | `x` in `def dubbel(x):` | `4` in `dubbel(4)` |
| Argument | argument | De waarde die je bij de aanroep tussen de haakjes zet | `4` in `dubbel(4)` | `x` in `def dubbel(x):` |
| Teruggeven | `return` | Een waarde terugsturen naar de plek van de aanroep | `return x * 2` | `print(x * 2)` |
| Niets teruggeven | `None` | Wat Python teruggeeft als er geen `return` is | `resultaat = groet("Sam")` geeft `None` | De tekst `"niets"` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `print` en `return` zijn hetzelfde | B bij moment 4; `print` in de functie bij opdracht 1 | Laat slide 13 eerst voorspellen | Slide 14: twee uitgangen. Opdracht 2 en 6: met `None` kun je niet rekenen | hypothese |
| `return` laat de waarde ook zien | Verwacht uitvoer bij opdracht 2a | Slide 9: het scherm blijft leeg tot de `print` in het programma | Loop opdracht 2a samen na | hypothese |
| De parameter moet dezelfde naam hebben als de variabele die je meegeeft | Durft `oppervlakte` niet aan te roepen met andere namen of met getallen | Opdracht 3b: aanroepen met getallen | Slide 11: alleen de volgorde telt, de waarde gaat erin | hypothese |
| De parameter is tekst | A bij moment 1, of `def f("x")` | Zeg bij slide 7: geen aanhalingstekens, dus een vakje | Terug naar D1.2 | hypothese |
| De functie geeft een stuk som terug | B bij moment 2 | Laat bij slide 9 elke stap voorspellen | Slide 9, klik 3 en 4: eerst één waarde, dan terug | hypothese |
| Na `return` gaat de functie verder | Verwacht bij opdracht 4b `groot` en `klein` | Laat 4b eerst voorspellen | Opdracht 4c tot en met 4f | hypothese |
| Zonder `return` volgt een foutmelding of een lege tekst | A of D bij moment 4 | Laat slide 13 eerst voorspellen | `None` is een echte waarde die niets betekent; je kunt hem printen | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3, 4 en 7. Opdracht 1, 2, 5 en 6 zijn op papier.
- De `TypeError`-meldingen bij opdracht 1, 2e en 6b zijn in alle versies van Python 3 gelijk. Op de slides staat geen foutmelding.
- Slide 3, 4, 9, 11 en 14 zijn animaties. Je kunt erin terugklikken of naar een slide springen: het beeld blijft hetzelfde.
