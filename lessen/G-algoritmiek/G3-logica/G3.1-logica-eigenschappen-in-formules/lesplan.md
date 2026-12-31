# Lesplan G3.1: Logica: precies opschrijven wat een programma doet

"De deur gaat open bij een geldige pas en lesuur of alarm." De pas is ongeldig en het alarm gaat af. Open of dicht? De klas is verdeeld, want je kunt de zin op twee manieren lezen. In deze les schrijven de leerlingen zulke eisen op als formule, zodat er nog maar één lezing overblijft. Met een waarheidstabel zoeken ze het geval waarin een programma de eis breekt, en daar maken ze een test van.

| | |
| --- | --- |
| **Code** | G3.1 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G3 Logica |
| **Eindtermen** | G3 (eigenschappen van digitale artefacten uitdrukken in logische formules) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G2.5 Eindopdracht: is dit probleem haalbaar voor een computer? (G3.1 staat los van G1 en G2) |
| **Volgende les** | geen in thema G (dit is de laatste les van het thema) |
| **Voorkennis** | vergelijkingen geven `True` of `False` (D1.5); `and`, `or`, `not` en samengestelde voorwaarden (D1.6); een functie met `return` (D1.10, D1.11); testgevallen en een tegenvoorbeeld (D2.3, B1.8); `for` met een lijst (D1.14) voor het huiswerk |

**De kern van de les.** Gewone taal is dubbelzinnig, een formule niet. De klas leert zinnen over een programma omzetten in formules met ¬, ∧, ∨ en →, en zoekt bij een eis de invoer die hem breekt: het tegenvoorbeeld uit B1.8. De implicatie (→) is voor iedereen nieuw. Hebben de leerlingen thema K (K1.1, K1.2) al gehad, dan is slide 8 herhaling; daar ging het om schakelingen, hier om eisen aan programma's.

**Nieuwe woorden.** **Stelling**: een bewering die waar of onwaar is. **Formule**: stellingen verbonden met ¬ (niet), ∧ (en), ∨ (of), → (als-dan, de **implicatie**) en haakjes. **Waarheidstabel**: alle combinaties van W (waar) en O (onwaar), met de uitkomst. **Eis**: een formule die moet gelden voor elk gebruik van het programma. **Tegenvoorbeeld**: een invoer waarbij de eis onwaar wordt.

Niet in deze les: logische wetten en formules omzetten (alleen De Morgan, voor vwo), bewijzen, kwantoren, predicaatlogica en tijd in formules.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een zin over een programma **omzetten** in een formule met ¬, ∧, ∨, → en haakjes (toepassen). Je laat het zien door bij een zin de formule op te schrijven.
2. een waarheidstabel **invullen** voor twee of drie stellingen en **zeggen** wanneer p → q onwaar is (toepassen). Je laat het zien door de enige onware rij van p → q aan te wijzen.
3. bij een eis aan een programma het **tegenvoorbeeld vinden** en daar een test van maken (toepassen). Je laat het zien door bij een eis en een functie zo'n invoer op te schrijven.

De doelen komen op slide 7, nadat de klas zelf heeft gezien dat een zin twee betekenissen kan hebben.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over `and`, overzicht van de les | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot en met 6 | De deurregel, twee lezingen in een tabel | Beslist per situatie open of dicht |
| 0:10 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: de tekens | 8 tot en met 10 | ¬, ∧ en ∨ naast Python, zin naar formule, controle 1 | Zegt de lezing |
| 0:18 | Uitleg: als-dan | 11 tot en met 13 | De belofte, de tabel van p → q, controle 2 | Voorspelt per rij |
| 0:24 | Uitleg: eis en test | 14 tot en met 18 | Eis als formule, de rij die breekt, de test; controle 4 en 5 | Zoekt het tegenvoorbeeld |
| 0:32 | Begeleide inoefening | 19 | Opdracht 1: ik doe, wij doen, jij doet (controle 6) | Vertaalt drie zinnen |
| 0:35 | Zelfstandig werken | 20 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 21 en 22 | Exit-ticket, afsluiting | Vult het briefje in |

Het langste stuk uitleg is stap 3 op slide 14 tot en met 16: 6 minuten, met een voorspelling bij de rij en bij de test.

> **Loopt de les uit?** Vul slide 15 zelf in, zonder de klas te laten voorspellen. Kort het zelfstandig werken met drie minuten in: iedereen maakt opdracht 3a tot en met 3d, en opdracht 2 en 4 gaan naar huis. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** `leeftijd = 16`, `heeft_kaart = True`. Wat is `leeftijd >= 18 and heeft_kaart`?

- Goed: B (`False`). A kijkt alleen naar `heeft_kaart`. C of D leest de vergelijking niet als `True` of `False`.
- Vraag daarna: "Wat verandert er bij `or`?" (dan `True`).
- Vraag ook, uit B1.8 (testen en tegenvoorbeelden): "Een functie slaagt voor drie tests. Is hij dan goed?" Nee: één tegenvoorbeeld bewijst dat hij fout is, drie tests bewijzen niet dat hij goed is. Dat heb je nodig bij slide 16.

**Slide 3, 1 minuut.** Zeg wat er komt: een regel voor een deur, de tekens, als-dan en de fout in een programma. Verklap nog niet dat de regel twee lezingen heeft.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee |
| --- | --- | --- |
| Ontdekken | 4 tot en met 6 | Gewone taal is dubbelzinnig, een formule niet |
| 1 | 8 en 9 | De tekens ¬, ∧, ∨ en haakjes |
| 2 | 11 en 12 | p → q is alleen onwaar als p waar is en q onwaar |
| 3 | 14 tot en met 16 | Een eis is een formule, en de rij die hem breekt is een test |

Elke stap eindigt met een nieuw geval, dat de klas nog niet gezien heeft:

- Stap 1 (slide 8): "Wat is ¬p ∧ q als p onwaar is en q waar?" (waar: ¬p is waar).
- Stap 2 (slide 12): "Een lift is overbelast, en je belooft: als de lift overbelast is, rijdt hij niet. Nu is hij leeg en rijdt hij. Is de belofte gebroken?" (nee: p is onwaar).
- Stap 3 (slide 16): "Eén andere functie, `return not geblokkeerd`: welke invoer breekt de eis b → ¬m (bedrag groter dan saldo, dan niet opnemen)?" (dat is controle 5 op slide 18).

**Slide 4, 3 minuten.** De regel "De deur gaat open als de pas geldig is en het lesuur is of het alarm afgaat", met vier situaties. In tweetallen beslissen ze per situatie open of dicht. Zeg niets over haakjes; bij situatie 3 (pas ongeldig, geen lesuur, alarm aan) verschillen de antwoorden.

**Slide 5, 3 minuten.** De tabel met lezing A en B. Laat eerst voorspellen: "In hoeveel van de acht rijen verschillen ze?" (twee). Klik 3 maakt die rijen blauw; vraag welke lezing je bij brand wilt.

**Slide 6, 1 minuut.** De ontdekking in één zin. Een leerling zegt hem na.

**Slide 8, 2 minuten.** De tekens ¬, ∧ en ∨ naast `not`, `and` en `or`. Zeg dat ¬ alleen geldt voor wat er direct achter staat.

**Slide 11 en 12, 5 minuten.** De belofte "Als het regent, neem ik een paraplu mee". Per rij schrijft iedereen eerst "gehouden" of "gebroken" op, dan klik je.

- Rij 1 (regen, paraplu): gehouden.
- Rij 2 (regen, geen paraplu): de enige manier om de belofte te breken.
- Rij 3 en 4 (droog): je beloofde alleen iets voor regen, dus je breekt niets.
- Slide 12: → lees je als "als p, dan q". Er is één onwaar in de kolom, en p → q is hetzelfde als ¬p ∨ q.

**Slide 14 tot en met 16, 6 minuten.** De eis "een geblokkeerde pas mag nooit geld opnemen" wordt g → ¬m. Op slide 15 wordt de rij die de eis breekt blauw: g waar, m waar. Op slide 16 voorspelt de klas wat `mag_opnemen` geeft; alleen de test uit de blauwe rij vindt de fout. Dat is het tegenvoorbeeld uit B1.8.

## Voordoen (hardop denken)

**Slide 9, 3 minuten.** De zin "De deur gaat open als het alarm afgaat, of als de pas geldig is en het lesuur is." Eén klik per denkstap; de zinnen staan in de notities. Vraag daarna: "Is dit lezing A of B?" (A: het alarm staat los van de pas.)

**Slide 14, de code.** Loop `mag_opnemen` regel voor regel na en noem de waarden hardop: "Saldo 50, bedrag 20, geblokkeerd. 20 is kleiner dan 50, dus `bedrag <= saldo` is `True`. Dan is de hele `or` al `True`." Haakt iemand af, ga dan terug naar de tabel op slide 15 en vul in die rij g en m in.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Controle | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Deur open en geen lesuur: welke formule? | C (d ∧ ¬l) | 1 | Nog een zin samen vertalen, eerst zonder ontkenning |
| 2 | 13 | p onwaar en q onwaar: wat is p → q? | A (waar) | 2 | De rijen van de belofte nalopen: gebroken of niet? |
| 3 | 14 | Mondeling: is "een geblokkeerde pas mag nooit geld opnemen" een eis, ja of nee? En "`mag_opnemen(50, 20, True)` geeft `False`"? | Ja, en nee (dat is één testgeval) | 3 | Vraag: "Geldt dit voor elke pas en elk bedrag?" Een eis geldt voor elk gebruik |
| 4 | 17 | "Bedrag groter dan saldo, dan niet opnemen": welke formule? | D (b → ¬m) | 1 | Vraag: wanneer is de eis gebroken? (b en m) |
| 5 | 18 | `return not geblokkeerd`: welke invoer breekt de eis? | B ((50, 80, False)) | 3 | Per optie b en m invullen op het bord |
| 6 | 19 | Vertaal "De lift rijdt alleen als de deur dicht is" | r → d | 1 | Vraag: "Mag de lift rijden als de deur open is?" |

Foute antwoorden:

- Controle 1: A leest "en" als "of", B vergeet de ontkenning, D draait d en l om.
- Controle 2: B denkt dat → onwaar is als p onwaar is. C en D zoeken een uitzondering; elke rij heeft een uitkomst.
- Controle 3: ja bij het testgeval betekent dat de leerling een eis en één voorbeeld door elkaar haalt (zie "Een eis beschrijft wat het programma nu doet").
- Controle 4: A schrijft een situatie op die juist mag (b en niet m), niet de eis; B draait de belofte om (¬b → m), C draait p en q om.
- Controle 5: bij A en D is b onwaar, bij C is m onwaar: dan is de eis niet gebroken.
- Controle 6: d → r draait "alleen als" om.

**Slide 19, 3 minuten: werkblad opdracht 1.** Zin a doe je voor ("knop is k, niet overbelast is ¬o"), zin b doe je samen (o → ¬r), zin c doet iedereen alleen (controle 6). Help wie twijfelt bij zin b met een vraag: "Wat weet je nu al?" (welke stellingen staan er, en welk woord staat ertussen?).

## Zelfstandig werken

**Slide 20, 11 minuten.** Begin pas als controle 2, 5 en 6 goed gingen; anders maak je opdracht 1 eerst klassikaal af. Stel tijdens het zelfstandig werken de regelvraag van G2.5 aan wie nog geen niveau heeft. Geef die leerling eerst het eigen advies terug. Vertel:

- Wat: havo opdracht 2 en 3a tot en met 3d, vwo opdracht 3a tot en met 3d en 4. De routes staan bovenaan het werkblad.
- Hoe: alleen. De eerste twee minuten loop je alleen rond.
- Hulp: eerst de buur, dan de docent.
- Klaar: havo maakt opdracht 4, vwo opdracht 5.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1 | Drie zinnen vertalen | samen (slide 19) | samen (slide 19) | 3 |
| 2 | Waarheidstabellen, wanneer een eis onwaar is | in de les | overslaan | 5 |
| 3a tot en met 3d | Tegenvoorbeeld zoeken en de functie herstellen | in de les | in de les | 6 |
| 3e tot en met 3g | Python: alle gevallen nalopen | thuis | thuis | 10 |
| 4 | De Morgan en de omgekeerde implicatie | als je klaar bent | in de les | 5 |
| 5 | Twee eisen die elkaar tegenspreken (e is extra) | extra | thuis | 15 |

Begin bij wie bij controle 2, 5 of 6 twijfelde: werk de eerste minuten samen aan opdracht 1. Vraag bij opdracht 2 "Wat is je volgende stap?" en bij opdracht 3 "Hoe controleer je dat?"

**Huiswerk.** Havo: opdracht 3e tot en met 3g, ongeveer 10 minuten. Vwo: 3e tot en met 3g en opdracht 5, ongeveer 25 minuten.

### Uitkomsten van het werkblad

- **Opdracht 1.** a: k ∧ ¬o. b: o → ¬r. c: r → d. Veelgemaakt: bij c d → r (draait "alleen als" om), bij a ¬(k ∧ o) (de ontkenning gaat over de hele combinatie).
- **Opdracht 2.** a: p ∧ ¬q geeft O, W, O, O; ¬p ∨ q geeft W, O, W, W; p → q geeft W, O, W, W (in de rijen WW, WO, OW, OO). b: ¬p ∨ q en p → q zijn gelijk; p ∧ ¬q is juist de ontkenning van p → q. c: o → ¬r is alleen onwaar bij o waar en r waar. d: `not o or not r`.
- **Opdracht 3.** a: r → d is onwaar als r waar is en d onwaar: de lift rijdt terwijl de deur niet dicht is. b en c: `(False, False, True)`: de functie geeft `True`, dus de lift rijdt met een open deur. Dit is het enige tegenvoorbeeld van de acht combinaties. d: `return deur_dicht and knop and not overbelast`; bij `(False, False, True)` geeft dat `False`. e: voorspelling één tegenvoorbeeld; het bestand print `Tegenvoorbeeld: False False True`. f: na de verbetering geen uitvoer. g: bij drie ja-nee-invoeren zijn er maar 2³ = 8 gevallen; dan kun je alle gevallen nalopen in plaats van een paar tests, wat bij gewone getallen niet kan.
- **Opdracht 4.** a en b: ¬(p ∧ q) en ¬p ∨ ¬q zijn in alle vier de rijen gelijk (O, W, W, W); dat is de wet van De Morgan. c: `not a or not b`. d: p → q geeft W, O, W, W; q → p geeft W, W, O, W. e: de straat is nat door een sproeier of een schoonmaakwagen: p onwaar, q waar, dus p → q klopt en q → p niet.
- **Opdracht 5.** a: eis 1 is onwaar in rij 1 en 3 van de tabel (o waar, r waar); eis 2 is onwaar in rij 2 en 6 (k waar, r onwaar); "beide" is waar in rij 4, 5, 7 en 8. b: o waar en k waar: de eisen spreken elkaar tegen (eis 1 wil niet rijden, eis 2 wil rijden). c en d: eis 2 wordt (k ∧ ¬o) → r; bij o waar is het linkerdeel onwaar, dus de eis is waar en het conflict is weg.

## Afsluiting (exit-ticket)

**Slide 21, 3 minuten.** Laat eerst de werkbladen omdraaien. Drie vragen op een briefje met naam:

1. Zet om: "Als het alarm afgaat, is de deur open." (a: alarm, d: deur open) (doel 1: a → d)
2. Wanneer is p → q onwaar? (doel 2: alleen als p waar is en q onwaar)
3. `return bedrag < 100`. Eis: is het bedrag groter dan het saldo, dan geen `True`. Bij welk saldo en bedrag gaat het mis? (doel 3: bedrag groter dan het saldo en kleiner dan 100, bijvoorbeeld saldo 50 en bedrag 80)

Is minder dan 80% goed bij vraag 2, begin de volgende les dan met de tabel van slide 12 en een wisbordvraag. Wie bij vraag 1 d → a schrijft, draait de zin om.

**Slide 22, 1 minuut.** Met alleen waar en onwaar kun je alle gevallen testen: bij n stellingen zijn dat 2ⁿ rijen.

## Differentiatie havo/vwo

Eindterm G3 is voor havo en vwo gelijk, dus de leerdoelen ook. Alleen het zelfstandig werken verschilt.

- **Havo:** eerst tabellen invullen, dan een tegenvoorbeeld zoeken en de functie herstellen (opdracht 2 en 3).
- **Vwo:** meteen het tegenvoorbeeld (opdracht 3), daarna De Morgan en de omgekeerde implicatie (opdracht 4), en thuis twee eisen die elkaar tegenspreken (opdracht 5).
- **Meer steun nodig:** ook vwo begint dan met opdracht 2. Schrijf bij elke zin eerst de stellingen met hun letter op.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Implicatie | implicatie | Een als-dan-stelling p → q, die alleen onwaar is als p waar is en q onwaar | "Als het regent, neem ik een paraplu mee" met droog weer: waar | Dezelfde belofte met regen en zonder paraplu: onwaar |
| Eis | eis | Een formule die moet gelden voor elk gebruik van het programma | "Een geblokkeerde pas mag nooit geld opnemen", als g → ¬m | Eén testgeval, zoals `mag_opnemen(50, 20, True)` geeft `False` |
| Tegenvoorbeeld | tegenvoorbeeld | Een invoer waarbij de eis onwaar wordt | g waar en m waar: een geblokkeerde pas die toch geld krijgt | Een invoer waarbij de eis waar blijft, zoals (50, 20, False) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| p → q is onwaar als p onwaar is (het geval "p onwaar" telt niet mee) | B bij controle 2 | Slide 11 tot en met 13: de belofte, en de klas voorspelt per rij | De belofte: droog weer breekt niets (slide 12) | [Hoyles en Küchemann (2002)](https://doi.org/10.1023/A:1023629608614), inleiding: leerlingen en volwassenen vinden het moeilijk dat een implicatie het geval met onware aanleiding meetelt |
| "p alleen als q" is q → p (een implicatie en haar omgekeerde zeggen hetzelfde) | d → r bij controle 6 | Opdracht 1 (slide 19): zin a voordoen, zin b samen, zin c alleen | "Moet de lift rijden als de deur dicht is? Dat zegt de zin niet." | [Hoyles en Küchemann (2002)](https://doi.org/10.1023/A:1023629608614), inleiding en samenvatting: leerlingen behandelen een implicatie en haar omgekeerde als gelijkwaardig |
| Een paar voorbeelden nalopen bewijst dat het klopt | "Ik heb drie tests gedaan, dus het is goed" | Slide 16: de klas voorspelt eerst wat `mag_opnemen` geeft | Slide 16: alleen de test uit de blauwe rij vond de fout | [Herman e.a. (2008)](https://doi.org/10.1145/1404520.1404527), §4.7 (bewijs door onvolledig opsommen) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling. Deel het uit bij slide 19: het kader verklapt als-dan.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- De lijst voor de regelvragen en de adviezen van G2.5.
- [`lift.py`](lift.py) voor opdracht 3e tot en met 3g, thuis of op school met Python. Geen computer thuis? Dan vult de leerling voor 3e zelf alle acht combinaties in een tabel in.
- Slide 5, 9, 11, 12, 15 en 16 bouwen zich per klik op: bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
