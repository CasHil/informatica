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

Aan het eind van deze les kan de leerling:

1. een functie met één of twee parameters schrijven en aanroepen met argumenten in de goede volgorde;
2. een functie met `return` een waarde laten teruggeven, en voorspellen wat een regel doet waarin de aanroep in een expressie staat (de aanroep wordt vervangen door de waarde);
3. het verschil tussen `print` en `return` uitleggen, en voorspellen wat er gebeurt als een functie print waar hij had moeten teruggeven (`None`).

Waarom dit ertoe doet: een functie die iets meekrijgt en iets teruggeeft, kun je overal gebruiken. Je schrijft één keer hoe je iets uitrekent en gebruikt de uitkomst waar je wilt: in een som, in een `if`, in een andere functie. Alle functies die de leerlingen al kennen, werken zo: `int("7")` krijgt tekst en geeft een getal terug.

De doelen komen op slide 6, na het raadspel met de machine. Dat is een bewuste keuze: de leerlingen hebben dan zelf ervaren dat een machine iets binnenkrijgt en iets teruggeeft, daarna krijgen de twee kanten hun naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over definitie en aanroep, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Bedient de raadmachine, laat tweetallen zelf een machine spelen, opent de doos | Raadt de regel, voorspelt de uitkomst, speelt machine |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 en controle 1 | 7, 8 | Speelt het programma met een parameter af, wisbordvraag | Voorspelt, schrijft, steekt op |
| 0:16 | Uitleg stap 2, voordoen en controle 2 | 9, 10 | Denkt hardop bij de functiemachine, wisbordvraag | Voorspelt, zegt mee, schrijft |
| 0:22 | Uitleg stap 3 en controle 3 | 11, 12 | Twee parameters in de machine, wisbordvraag | Voorspelt wat er gebeurt als je omdraait |
| 0:25 | Uitleg stap 4 en controle 4 | 13, 14 | Laat voorspellen, toont de lege terugweg | Voorspelt op het wisbordje, ziet `None` |
| 0:30 | Begeleide inoefening en controle 5 en 6 | 15 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 7 + 1 + 5 + 6 + 3 + 5 + 6 + 10 + 4 = 50 minuten.

Dit is een volle les: vier stappen in negentien minuten. Het past doordat stap 3 klein is (hetzelfde beeld als stap 2, met één vakje erbij) en doordat de machine van het raadspel elke stap draagt. Loopt de les uit: eerst vervalt het spel in tweetallen op slide 4 (2 minuten). Is dat niet genoeg, dan sla ik slide 11 over en ga ik meteen naar de wisbordvraag van slide 12; de volgorde van de argumenten leg ik dan uit bij het nabespreken van die vraag. Er schuift niets door naar D1.12: die les is zelf vol en gebruikt functies met twee parameters. Stap 4 en het exit-ticket sla ik nooit over: het verschil tussen `print` en `return` is de kern van de les.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.10: een functie `groet()` die `Hoi` print, met twee aanroepen. Hoe vaak komt `Hoi` op het scherm? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (2 keer).
- Wie D (3 keer) kiest, telt de definitie mee als uitvoering. Ik herhaal: definiëren is onthouden, aanroepen is uitvoeren.
- Wie B (1 keer) kiest, denkt dat een functie maar één keer werkt.

Brug naar vandaag: "`groet()` zegt elke keer precies hetzelfde. Ik wil Sam groeten, en daarna Noor. Moet ik dan twee functies schrijven?" Ik laat de vraag hangen. Hij wordt beantwoord op slide 7.

Het raadspel daarna haalt voorkennis van buiten het vak op: bij wiskunde hebben de leerlingen functies en machientjes gezien waar een getal ingaat en een getal uitkomt.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een machine krijgt iets binnen en geeft iets terug; een Python-functie is zo'n machine (zelf ontdekt) | Nog geen woorden "parameter", "argument" of "return" |
| 1 | 7 | Een parameter is een vakje van de functie dat bij elke aanroep wordt gevuld met het argument | Nog niets teruggeven. Eén parameter |
| 2 | 9 | `return` geeft een waarde terug, en die komt op de plek van de aanroep | Geen `return` halverwege een functie (vwo, opdracht 4) |
| 3 | 11 | Bij twee parameters bepaalt de volgorde welk argument in welk vakje komt | Geen standaardwaarden, geen argumenten op naam |
| 4 | 13, 14 | `print` en `return` zijn twee verschillende uitgangen; zonder `return` komt er `None` terug | Geen functies die allebei doen. Geen uitleg over het type van `None` |

Bewust niet in deze les: waar de vakjes van de functie blijven na de aanroep, en of de functie bij de vakjes van het programma kan (D1.12). Op slide 7 en 9 is wel te zien dat het vakje na de aanroep weer leeg is. Ik benoem dat in één zin en zeg dat de volgende les erover gaat.

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3 (2 minuten). Een zwarte doos. Ik klik twee voorbeelden door (3 wordt 6, 5 wordt 10). Niemand zegt de regel hardop. Bij de derde klik gaat 10 erin: iedereen schrijft op het wisbordje wat eruit komt. Tegelijk omhoog, dan de klik: 20. Een leerling zegt de regel.
2. Slide 4 (2 minuten). Een tweede machine: 2 wordt 5, 4 wordt 9. Bij 10 weer het wisbordje: 21. De regel is keer twee plus één. Wie 11 of 15 schrijft, vraag ik: "Klopt jouw regel ook bij de 4?"
3. Nog op slide 4 (2 minuten). In tweetallen: de een bedenkt een machine, de ander geeft getallen en raadt de regel. Na een minuut wisselen.
4. Laatste klik op slide 4 (1 minuut). De doos gaat open: er zit een Python-functie van twee regels in. Ik vraag: "Wat herken je?" (`def` en de naam). "Waar gaat het getal naar binnen? Waar komt het eruit?" De leerlingen wijzen `x` en `return` aan voordat die een naam hebben.
5. Slide 5: de zin "een functie is een machine: iets erin, iets eruit".

## Voordoen (hardop denken)

**Slide 7, 3 minuten.** De functie `groet(naam)` met twee aanroepen. Ik speel de computer, één klik per denkstap.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "`def`: ik onthoud de naam `groet`. Nieuw: tussen de haakjes staat `naam`. Dat is een vakje van de functie. Het is nu nog leeg, het wordt pas gevuld als iemand de functie aanroept." |
| 2 | "Een aanroep. Tussen de haakjes staat `"Sam"`. Die waarde neem ik mee naar de functie." |
| 3 | "Ik spring naar de functie en stop wat ik bij me heb in het vakje `naam`." |
| 4 | "`print("Hoi", naam)`. Ik kijk in het vakje `naam`: daar zit Sam. Hoi Sam." |
| 5 | "De functie is klaar. Het vakje `naam` is weer weg. Volgende regel: weer een aanroep, nu met `"Noor"`." |
| 6 | "Een nieuw vakje `naam`, nu met Noor erin." |
| 7 | "Dezelfde regel als net, maar in het vakje zit iets anders. Hoi Noor." |

Voor klik 3 vraag ik: "Waar blijft die Sam?" Voor klik 7: "Wat komt er nu op het scherm?" Na klik 4 geef ik de twee woorden: de naam tussen de haakjes van de `def` heet een parameter, de waarde tussen de haakjes van de aanroep heet een argument. Mijn ezelsbrug: "De parameter is het vakje, het argument is wat erin gaat."

**Slide 9, 4 minuten.** De functiemachine met `dubbel(x)` en de regel `print(dubbel(4) + 1)`. Eerst voorspelt de klas wat er geprint wordt; ik reageer nog niet. Ik stel bij elke aanroep dezelfde drie vragen, zodat de leerlingen het patroon horen:

1. "Wat gaat erin?"
2. "Wat rekent de functie uit?"
3. "Wat komt er terug, en waar komt dat te staan?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Python wil deze regel uitvoeren, maar hij kan `dubbel(4) + 1` nog niet uitrekenen. Er staat een aanroep in. Eerst moet de functie zijn werk doen." |
| 2 | "Wat gaat erin? De 4. Die gaat in het vakje `x`." |
| 3 | "Wat rekent de functie uit? Er staat `return x * 2`. Ik kijk in het vakje: `x` is 4. Dus er staat 4 keer 2." |
| 4 | "4 keer 2 is 8. Achter `return` staat nu één waarde." |
| 5 | "Wat komt er terug? De 8. En waar komt die te staan? Precies op de plek van de aanroep. Er stond `dubbel(4)`, er staat nu 8. De vakjes van de functie zijn weer leeg." |
| 6 | "Nu is het een gewone som: 8 plus 1 is 9, en `print` laat 9 zien. Let op: de functie zelf heeft niets geprint. De 9 komt van de `print` in het programma." |

De kernzin zeg ik twee keer, bij klik 5 en na klik 6: "De aanroep wordt vervangen door de waarde die terugkomt." Ik verwijs naar D1.4: daar werd een stuk som vervangen door zijn uitkomst, hier gebeurt hetzelfde met een aanroep.

**Slide 11, 2 minuten.** Dezelfde machine met `verschil(a, b)` en `verschil(10, 3)`. Ik zeg alleen bij klik 2 iets nieuws: "Twee vakjes. De eerste waarde gaat in het eerste vakje, de tweede in het tweede. Python kijkt alleen naar de volgorde." Daarna vraag ik: "En als ik de 10 en de 3 omdraai?" Dat is de wisbordvraag op slide 12.

**Slide 14, 3 minuten.** De klas heeft op slide 13 voorspeld. Nu de machine met een functie die print en niets teruggeeft.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Weer een aanroep. Rechts van de `=` staat `groet("Sam")`. Eerst de functie." |
| 2 | "Wat gaat erin? Sam, in het vakje `naam`." |
| 3 | "De functie print. Kijk waar dat heen gaat: naar het scherm. Niet terug naar het programma." |
| 4 | "Wat komt er terug? Kijk naar de pijl: niets. Er staat geen `return`. Python zet dan `None` op de plek van de aanroep. `None` is het woord van Python voor niets." |
| 5 | "In het vakje `resultaat` zit dus `None`. En dat laat de laatste regel zien." |

Mijn afsluitende zin: "`print` is voor de mens die naar het scherm kijkt. `return` is voor het programma, dat met de waarde verder wil. Wil je met de uitkomst nog iets doen, gebruik dan `return`."

## Begeleide inoefening en controle van begrip

Zes controlemomenten, plus twee keer het wisbordje in het raadspel. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `herhaal(woord)` met twee aanroepen: wat komt er op het scherm? | C (ha ha en dan hi hi) | 1 | Slide 7 opnieuw, klik 2 tot en met 4; een leerling zegt wat er in het vakje zit |
| 2 | 10 | `print(plus_tien(5) * 2)` | A (30) | 2 | De regel drie keer onder elkaar op het bord: met aanroep, met 15, met 30 |
| 3 | 12 | `print(verschil(3, 10))` | B (-7) | 1 | Slide 11, klik 2: welke waarde gaat in welk vakje? |
| 4 | 13 | Een functie die print, en `resultaat = groet("Sam")`: wat komt er op het scherm? | C (Hoi Sam en dan None) | 3 | Niets extra's: slide 14 laat het zien. Dit is de verrassing van stap 4 |
| 5 | 15 | Werkblad 1c: wat print `print(gemiddelde(6, 9))`? | 7.5 | 1, 2 | 1c samen op het bord, zelfstandig werken inkorten |
| 6 | 15 | Werkblad 1c, tweede vraag: en als er in je functie `print` staat in plaats van `return`? | 7.5 en dan None | 3 | Slide 14 opnieuw vanaf klik 3; daarna maakt ook vwo eerst opdracht 2c en 2e |

Moment 4 is een voorspelling vóór de uitleg en telt dus niet als bewijs dat doel 3 gehaald is. Daarom vraag ik het na de uitleg nog een keer aan iedereen (moment 6). Doel 3 komt daarna terug in opdracht 2 (havo) en in het exit-ticket (vraag 1 en 3).

**Begeleide inoefening (slide 15, 6 minuten), werkblad opdracht 1.**

- 1a: de functie `plus_drie` staat er al. Ik vul de tabel op het bord in, de klas zegt voor (ik doe, jullie helpen). Bij de derde rij schrijf ik de tussenstap `7 * 2` op.
- 1b: in tweetallen (wij doen). Zelf een functie `kwadraat(x)` schrijven, en uitrekenen wat `kwadraat(3) + kwadraat(4)` wordt.
- 1c: alleen (jij doet). Een functie `gemiddelde(a, b)` met twee parameters. Daarna op het wisbordje wat `print(gemiddelde(6, 9))` laat zien (moment 5), en meteen daarna de tweede vraag van 1c: wat komt er op het scherm als er in de functie `print` staat in plaats van `return` (moment 6)? Dat kost één minuut.

Ik loop bij 1b en 1c langs en kijk naar één ding: staat er `return` of `print` in de functie?

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (woord woord): de leerling leest de parameter als tekst. Een naam zonder aanhalingstekens is een vakje (D1.2).
- Moment 1, antwoord B: gestopt na de eerste aanroep. Antwoord D: de leerling denkt dat de twee argumenten samen in één aanroep gaan.
- Moment 2, antwoord B (25): de leerling plakt `x + 10` in de som en rekent `5 + 10 * 2` uit. De functie geeft één waarde terug, geen stuk som.
- Moment 2, antwoord C (15): de rest van de regel vergeten. Antwoord D (20): eerst keer twee gedaan en 10 aan de functie gegeven.
- Moment 3, antwoord A (7): niet op de volgorde gelet, of de leerling denkt dat de functie zelf de grootste vooraan zet.
- Moment 4, antwoord B (twee keer Hoi Sam): de leerling denkt dat wat geprint is ook wordt teruggegeven. Dit is de belangrijkste misconceptie van de les.
- Moment 4, antwoord A: de leerling denkt dat het vakje leeg blijft en `print` dan niets laat zien.
- Moment 5, `10.5`: haakjes vergeten in `(a + b) / 2`. Dat is D1.4, niet de stof van vandaag. `None` of twee regels uitvoer: `print` in de functie gezet.
- Moment 6, alleen `7.5`: de leerling denkt dat het niet uitmaakt of een functie print of teruggeeft. Twee keer `7.5`: de leerling denkt dat wat geprint is ook terugkomt (dezelfde fout als antwoord B bij moment 4). Alleen `None`: de `print` in de functie vergeten.

## Zelfstandig werken

**Slide 16, 10 minuten.** Alleen starten als moment 5 goed ging. Anders doe ik 1c samen op het bord en schrijf de klas daarna zonder hulp een functie `som(a, b)`; het zelfstandig werken kort ik dan in tot opdracht 2 (havo) of 3a en 3b (vwo).

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | Vier keer bijna hetzelfde programma: `print` of `return`? Op papier | in de les | overslaan |
| 3 a tot c | Functies `oppervlakte` en `omtrek` schrijven en in een som gebruiken | in de les | in de les |
| 3d | Het programma met invoer, en waar de `input()` hoort | huiswerk | huiswerk |
| 4 | Een functie met `if`, en `return` die de functie beëindigt | extra | in de les |
| 5 | Functies koppelen, verband met wiskunde | extra | huiswerk |
| 6 | Raad de machine (drie tabellen) en een fout met `print` | huiswerk | huiswerk |
| 7 | "Hoger of lager" uit D1.9 als functie | extra | extra |

Wat de leerling in tien minuten doet: havo vijf korte voorspellingen op papier (3 minuten) en ongeveer acht regels typen en testen (7 minuten). Vwo dezelfde acht regels, en daarna een functie van vijf regels met een `if` en twee voorspellingen.

Huiswerk havo: opdracht 3d en 6, ongeveer 20 minuten (3d op de computer, 6 mag op papier). Huiswerk vwo: opdracht 3d, 5 en 6, ongeveer 30 minuten. Wat van de eigen route in de les niet af is, komt erbij.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: `print` in de functie waar `return` moet, de functie aanroepen zonder iets met de uitkomst te doen (er komt dan niets op het scherm, en de leerling denkt dat de functie stuk is), en `return` niet ingesprongen.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf een functie `drievoud(x)` die drie keer x teruggeeft. (doel 1 en 2)
2. Wat print `print(drievoud(2) + 1)`? (doel 2, antwoord: 7)
3. Wat is het verschil tussen print en return? (doel 3)
4. Wat snap je nog niet?

Na de les sorteer ik de briefjes op vraag 1: staat er `return` of `print`? Zijn er veel met `print`, dan sta ik in D1.12 langer stil bij de ophaalvraag (antwoord C van die vraag vangt precies deze fout) en zet ik er opdracht 2c naast op het bord.

Slide 18 is de vooruitblik: na de aanroep waren de vakjes van de machine weer leeg. Waar is het vakje `x` gebleven?

## Differentiatie havo/vwo

- **Havo:** functies met één en twee parameters schrijven, de uitkomst gebruiken in een som, en het verschil tussen `print` en `return` herkennen in gegeven programma's (opdracht 2 en 3).
- **Vwo:** slaat de herkenopdracht over en doet opdracht 4: een functie die kiest met `if`, en het inzicht dat `return` de functie ook beëindigt. Als huiswerk opdracht 5: functies koppelen (`dubbel(plus_een(3))`), met het verband naar samengestelde functies bij wiskunde. Dat is de aanloop naar functies die functies aanroepen in D1.12.
- **Sneller klaar (beide):** opdracht 7, de vergelijking uit "raad het getal" als functie die niets print.
- **Meer steun nodig:** bij opdracht 3 eerst op papier de tabel van 1a maken voor `oppervlakte(3, 5)`: wat gaat erin, wat komt terug? Daarna pas typen.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| `print` en `return` zijn hetzelfde | Antwoord B bij moment 4, `print` in de functie bij opdracht 1 | Slide 14: twee uitgangen. Opdracht 2 en 6b: met `None` kun je niet rekenen |
| `return` laat de waarde ook zien | Verwacht uitvoer bij opdracht 2a | De machine op slide 9: het scherm blijft leeg tot de `print` in het programma |
| De parameter moet dezelfde naam hebben als de variabele die je meegeeft | Leerling durft `oppervlakte(l, b)` niet aan te roepen met andere namen of met getallen | Slide 11: Python kijkt alleen naar de volgorde. De waarde gaat erin, niet de naam |
| De parameter is tekst | Antwoord A bij moment 1, of `def f("x")` | Geen aanhalingstekens, dus een vakje (D1.2) |
| De functie geeft een stuk som terug | Antwoord B bij moment 2 | Slide 9, klik 3 en 4: eerst uitrekenen tot één waarde, dan pas terug |
| Na `return` gaat de functie verder | Vwo, opdracht 4b: verwacht `groot` en `klein` | Opdracht 4c en 4d |
| Een functie die niets teruggeeft, geeft een foutmelding of een lege tekst | Antwoord A of D bij moment 4 | `None` is een echte waarde die "niets" betekent; je kunt hem printen |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.11` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3, 4 en 7. Opdracht 1, 2, 5 en 6a zijn op papier.
- De foutmeldingen in de antwoorden (de `TypeError` bij opdracht 1, 2e en 6b) zijn nagelopen met Python 3.11 tot en met 3.13. Deze meldingen zijn in oudere versies van Python 3 gelijk; op de slides staat geen foutmelding.
- Slide 3 en 4 gebruiken het onderdeel `RaadMachine`, slide 9, 11 en 14 het onderdeel `Functiemachine` (beide in `components/`), slide 7 de gedeelde `CodeSpoor`. Alles hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
