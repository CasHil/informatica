# Lesplan K1.1: Waar of onwaar: rekenen met AND, OR en NOT

| | |
| --- | --- |
| **Code** | K1.1 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K1 Booleaanse algebra |
| **Eindtermen** | K1 (rekenen met formules uit de Booleaanse algebra) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.3 Ophalen en uitvoeren (laatste kernles over de processor); dit is de eerste les van thema K |
| **Volgende les** | K1.2 Waarheidstabellen en formules vereenvoudigen |
| **Voorkennis** | `and`, `or` en `True`/`False` in Python (D1.6); een bit is 1 of 0 en een tabel telt binair op (C4.1); de processor rekent met bits (E1.2) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. voor AND, OR en NOT **uitleggen** wanneer de uitkomst 1 is (begrijpen). Je laat het zien door de drie tabellen in te vullen en de regel in één zin te zeggen.
2. een formule met twee variabelen en hoogstens drie operatoren **uitrekenen** voor gegeven waarden, met haakjes eerst en dan NOT, AND, OR (toepassen). Je laat het zien door elke tussenstap op te schrijven.
3. de waarheidstabel van zo'n formule **opstellen** (toepassen). Je laat het zien met een tussenkolom per operator.

De doelen komen pas op slide 6, na de dozen: de klas vindt de drie regels eerst zelf.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over `and`, daarna het overzicht | Schrijft een letter op |
| 0:03 | Ontdekken | 4 en 5 | Bedient drie dozen met schakelaars en een lamp | Voorspelt, vult opdracht 1 in |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: AND, OR, NOT | 7 tot 9 | Geeft elke doos een naam en een tabel | Koppelt doos aan naam |
| 0:17 | Controle van begrip | 10 | Wisbordvraag over OR | Schrijft op |
| 0:20 | Voordoen | 11 en 12 | Rekent twee formules hardop uit | Zegt mee vanaf klik 2 |
| 0:24 | Controle van begrip | 13 | Wisbordvraag over voorrang | Schrijft op |
| 0:25 | Voordoen: de tabel | 14 | Bouwt de tabel kolom voor kolom op | Voorspelt elke kolom |
| 0:29 | Controle van begrip | 15 | Wisbordvraag over de laatste kolom | Schrijft op |
| 0:31 | Begeleide inoefening | 16 en 17 | Doet voor, doet samen, laat los | Werkblad opdracht 2 |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 7 tot 9: 4 minuten, met een klik per tabel en de klas die meezegt.

> **Loopt de les uit?** Laat de klas de tabel van doos 3 samen invullen en sla slide 12 (haakjes) over. Kort het zelfstandig werken in tot opdracht 3 en 5. Sla controle 2, 6 en 7 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** `leeftijd >= 12 and heeft_kaartje` met `leeftijd = 15` en `heeft_kaartje = False`. Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`False`).
- A (`True`): de leerling leest `and` als `or`, of kijkt alleen naar de leeftijd.
- C of D: de leerling ziet een voorwaarde niet als één `True` of `False`. Ga terug naar D1.6.

Vraag daarna mondeling: "Hoeveel bits heeft een lamp die aan of uit kan zijn?" Goed is één. Wie "twee" zegt, telt aan en uit als twee bits: één bit heeft twee standen.

**Slide 3, 1 minuut.** Zeg: "Dit thema gaat over wat onder de processor zit. Vandaag leer je rekenen met AND, OR en NOT. Volgende les schrijf je formules korter. Daarna zie je in K2 hoe schakelingen dit doen."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 en 5 | In elke doos zit een regel; een tabel met alle standen laat hem zien | Namen |
| 1 | 7 | De waarheidstabel, 1 en 0, en AND | Formules met meer operatoren |
| 2 | 8 | OR: ook allebei 1 geeft 1 | Combinaties |
| 3 | 9 | NOT: één invoer, draait om | Combinaties |
| 4 | 11 en 12 | Een formule uitrekenen: haakjes, dan NOT, AND, OR | Vereenvoudigen (K1.2) |
| 5 | 14 | Een tabel met een kolom per tussenstap | Drie variabelen (K1.2) |

**Slides 4 en 5, 9 minuten.** Noem AND, OR en NOT nog niet.

1. Slide 4: "In elke doos zit een geheime regel. Zoek uit wanneer de lamp brandt." Vraag: "Hoeveel standen zijn er bij twee schakelaars?" (vier).
2. Slide 5: de klas zegt welke stand je probeert en voorspelt de lamp. De leerlingen vullen opdracht 1 in. Doos 1 en 2 kosten elk drie minuten, doos 3 een minuut.
3. Vraag bij doos 2, stand 1 1: "Brandt de lamp? Had je dat verwacht?"
4. Een leerling zegt per doos de regel in eigen woorden.

Helpende vragen: "Bij welke stand brandt de lamp?" en "Welke doos laat de lamp het vaakst branden?"

**Slides 7 tot 9, 4 minuten.** Elke klik toont de kolom van één doos. Zeg bij slide 7: "Let op de volgorde 00, 01, 10, 11. Dat is binair tellen, zoals in C4.1." Laat de klas op het wisbordje antwoorden op moment 1 (waarheidstabel) en vraag: "Regen is 1 en jas is 0. Wat geeft regen AND jas?" (0). Wijs bij slide 8 naar de laatste rij: "Allebei 1, en toch 1." Vraag op het wisbordje: "Kaartje is 0 en pas is 1. Wat geeft kaartje OR pas?" (1). Vraag bij slide 9 op het wisbordje: "Deur open is 1. Wat geeft NOT deur open?" (0).

**Verbinding:** op slide 7 koppel je AND aan `and` uit slide 2 (D1.6). Op slide 14 wijs je rij 3 aan: dat is de som van slide 11.

## Voordoen (hardop denken)

**Slide 11, 2 minuten.** `A AND NOT B` met A = 1 en B = 0. Eén klik per denkstap.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Wat komt eruit als A 1 is en B 0?" |
| 1 | "Eerst vul ik de waarden in. A wordt 1, B wordt 0." |
| 2 | "Wat reken ik eerst? NOT hoort alleen bij B, en NOT gaat voor AND. NOT 0 is 1. Nu staat er 1 AND 1." |
| 3 | "1 AND 1 is 1. De uitkomst is 1." |

Sluit slide 11 af met moment 3 op het wisbordje (wel of geen formule).

**Slide 12, 2 minuten.** `NOT (A OR B)` met A = 0 en B = 1, met dezelfde zinnen. Bij klik 2: "Er staan haakjes, dus daar begin ik. 0 OR 1 is 1. Pas daarna het NOT." Zeg erbij: "Zonder haakjes hoort NOT alleen bij A."

**Slide 14, 4 minuten.** De tabel van `A AND NOT B`. Laat de klas elke kolom voorspellen voordat je klikt.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik begin met het deel dat voorgaat: NOT B. B is 0 in rij 1 en 3, dus daar staat een 1." |
| 2 | "Nu de AND van A en de kolom hiernaast. Alleen in rij 3 zijn ze allebei 1." |

Sluit slide 14 af met moment 5 op het wisbordje (wat is een tussenkolom).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Je schrijft alleen de stand op waarbij de lamp brandt. Is dat een waarheidstabel? | Nee | 1 | Wijs op slide 7 alle vier de rijen aan: elke stand hoort erbij |
| 2 | 10 | A OR B bij A = 1 en B = 1 | A (1) | 1 | Loop de laatste rij van de OR-tabel samen na |
| 3 | 11 | Is `A + B` een formule met AND, OR en NOT? | Nee | 2 | Zet `A + B` naast `A AND NOT B`: hier reken je alleen met AND, OR en NOT |
| 4 | 13 | NOT A OR B bij A = 0 en B = 1 | D (1) | 2 | Nog een voorbeeld: `NOT A AND B` bij A = 1, B = 0 |
| 5 | 14 | Is de laatste kolom van een tabel een tussenkolom? | Nee | 3 | Wijs `NOT B` en de laatste kolom aan: een tussenkolom is één tussenstap |
| 6 | 15 | Laatste kolom van NOT A OR B | C (1 1 0 1) | 3 | Doe samen kolom NOT A, dan de OR |
| 7 | 17 | Laatste kolom van NOT (A OR B) | D (1 0 0 0) | 2 en 3 | Doe opdracht 2b klassikaal |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling denkt dat een waarheidstabel alleen de 1-gevallen toont.
- Moment 2, B (0): de leerling leest OR als "het een of het ander, niet allebei".
- Moment 3, Ja: de leerling ziet `+` als onderdeel van dezelfde rekentaal met 1 en 0.
- Moment 4, B: de leerling zet haakjes om `A OR B`. NOT geldt alleen voor wat er direct achter staat.
- Moment 4, A: OR gelezen als AND. C: de leerling denkt dat NOT 0 gelijk is aan 0.
- Moment 5, Ja: de leerling haalt een tussenstap en de einduitkomst door elkaar.
- Moment 6, A: alleen de tussenkolom NOT A. B: kolom B. D: de hele formule omgedraaid.
- Moment 7, A: het NOT vergeten. B: NOT (A AND B) gerekend. C: AND in plaats van OR.

**Slides 16 en 17, 5 minuten: werkblad opdracht 2.**

1. Jij doet 2a voor: kolom NOT B op het bord, de klas zegt voor. "Eerst de tussenstap, dan de OR."
2. Samen: de laatste kolom van 2a, rij voor rij (1 0 1 1). Vraag bij twijfel: "Welke twee kolommen kijk je nu na?"
3. Iedereen maakt 2b alleen. Daarna moment 7 op het wisbordje.

## Zelfstandig werken

**Slide 18, 10 minuten.** Begin pas als moment 7 goed ging.

De route staat op de slide: havo maakt opdracht 3, 4a, 4b en 5a tot en met 5c, vwo opdracht 3c, 3d, 4c, 4d en 5. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 6 of 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | De drie dozen | samen | samen |
| 2 | vastzetting | Een tabel met een tussenkolom | samen | samen |
| 3 | vastzetting | Formules uitrekenen | in de les | c en d |
| 4a en 4b | vastzetting | Tabel van `NOT A AND NOT B` | in de les | overslaan |
| 4c en 4d | verdieping | Tabel van "precies één van de twee" | huiswerk | in de les |
| 5 | verdieping | Van zin naar formule | a tot en met c | in de les |
| 6 | synthese | Een tabel in Python | huiswerk | huiswerk |
| 7 | synthese | Hoeveel tabellen zijn er? | extra | extra, anders huiswerk |

Huiswerk: havo ongeveer 15 minuten (4c, 4d en 6), vwo ongeveer 12 minuten (6 en wat nog niet af is). Opdracht 6 vraagt een computer met Python.

Wie bij moment 7 onder de balk zat, doet eerst met jou opdracht 2b. Vraag tijdens het rondlopen: "Welke operator reken je eerst, en waarom?" (opdracht 3) of "Hoe controleer je je tabel?" (opdracht 4).

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Wanneer is A AND B gelijk aan 1? En A OR B? (doel 1)
2. Reken uit: A = 1, B = 1, formule `NOT (A AND B)`. (doel 2, antwoord 0)
3. Wat snap je nog niet helemaal?

Na de les: vraag 1 beide goed … %, één goed … %, fout … %. Vraag 2: 0 … %, 1 … %, anders … %. Heeft minder dan 80% vraag 2 goed, begin K1.2 dan met een extra uitrekenopgave.

**Slide 20.** Vooruitblik: lijken `NOT (A AND B)` en `NOT A OR NOT B` op elkaar, en doen ze hetzelfde?

## Differentiatie havo/vwo

- **Havo:** formules uitrekenen en tabellen maken met twee variabelen. Opdracht 4c en 4d zijn huiswerk.
- **Vwo:** opdracht 4c en 4d (de formule voor "precies één van de twee", zonder naam; K2.2 noemt hem XOR) en opdracht 7: 16 mogelijke tabellen, 2 tot de macht 4. Dat bereidt K1.2 voor.
- **Sneller klaar:** opdracht 6 in de les.
- **Meer steun nodig:** doe opdracht 2b samen nog een keer, met een tussenkolom per operator.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Waarheidstabel | waarheidstabel | Een tabel met alle standen van de invoer en de uitkomst | De tabel van doos 1 | Alleen de stand waarbij de lamp brandt |
| Formule | formule | Een uitdrukking met AND, OR en NOT die 1 of 0 geeft | `A AND NOT B` | `A + B` |
| Tussenkolom | tussenkolom | Een kolom met de uitkomst van één stap | `NOT B` bij `A AND NOT B` | De laatste kolom |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| OR is "het een of het ander, niet allebei" | Moment 2, B | De klas vult de OR-doos zelf in (slide 5) | De laatste rij van de OR-tabel; `or` in Python | hypothese |
| NOT geldt voor alles wat erna komt | Moment 4, B | "NOT hoort alleen bij B" (slide 11) | `NOT A OR B` naast `NOT (A OR B)` (slide 12) | hypothese |
| AND en OR zijn hetzelfde | Verwisselt de kolommen | Eerst de regel van de doos, dan de naam | "Wanneer brandt hij alleen bij 1 1?" | hypothese |
| Een tabel kan zonder tussenkolom | Rekenfouten in langere formules | Elke tussenstap een eigen kolom (slide 14) | Slide 14 nog eens | hypothese |
| 1 is een getal, niet "waar" | Rekent 1 + 1 = 2 | Slide 7: 1 betekent aan, of waar | Een bit is 1 of 0, zoals True en False | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Slide 5 (de dozen) is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. Met **Wis** begin je opnieuw.
- Een computer met Python voor opdracht 6 (mag thuis).
- De les schrijft AND, OR en NOT in woorden, zoals in Python. Welke symbolen (·, +, ¬) het schoolexamen verwacht: nakijken: bij de eigen sectie of de examenopdracht.
