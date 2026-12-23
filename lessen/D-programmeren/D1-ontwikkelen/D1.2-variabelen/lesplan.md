# Lesplan D1.2: Variabelen: een naam voor een waarde

Python bewaart a in b, en daarna verandert a. Verandert b dan mee? De klas stemt, overtuigt elkaar en stemt opnieuw. De meesten denken eerst van wel, en juist daardoor blijft het antwoord hangen: b kreeg alleen de waarde. De leerlingen houden met vakjes op papier bij wat elke variabele bevat en kiezen namen die zeggen wat erin zit.

| | |
| --- | --- |
| **Code** | D1.2 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een programmeertaal) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.1 Je eerste programma: opdrachten in volgorde |
| **Volgende les** | D1.3 Invoer en datatypes |
| **Voorkennis** | een programma loopt van boven naar beneden, `print` met tekst tussen aanhalingstekens en met een komma tussen stukken tekst, commentaar met `#`, een foutmelding lezen (regelnummer, laatste regel) en de startroutine in de editor (alles D1.1) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. van een programma van hoogstens zes regels met toekenningen per regel **bijhouden** welke waarde elke variabele heeft, en de uitvoer voorspellen (toepassen). Je laat het zien in een tabel met de waarden na elke regel.
2. **uitleggen** wat het teken `=` doet (begrijpen): eerst de waarde rechts bepalen, dan die bewaren in de variabele links, en de oude waarde verdwijnt. Je laat het zien in één zin.
3. voor een variabele een naam **kiezen** die in Python mag en die zegt wat erin zit (toepassen). Je laat het zien door bij een lijst namen te zeggen welke mag, en zelf een goede naam te bedenken.

De doelen komen pas op slide 7, na de drie voorspelrondes: de klas loopt eerst zelf tegen de verrassing aan dat `b` niet meeverandert met `a`.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `print` uit D1.1 | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 6 | Drie voorspelrondes zonder uitleg | Werkblad opdracht 1, overtuigt de buur |
| 0:11 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:12 | Voordoen | 8 | Speelt de computer met één vakje | Zegt per klik: geheugen of scherm? |
| 0:15 | Voordoen | 9 | Twee vakjes: eerst rechts, dan links | Voorspelt wat er in `b` komt |
| 0:18 | Controle van begrip | 10 | Wisbordvraag | Schrijft op |
| 0:20 | Voordoen | 11 | `punten = punten + 1`, leest `=` als "wordt" | Stemt: fout of niet? |
| 0:23 | Controle van begrip | 12 | Wisbordvraag | Schrijft op |
| 0:25 | Uitleg: namen | 13 en 14 | Regels en afspraak voor namen, wisbordvraag | Kiest een naam |
| 0:29 | Begeleide inoefening | 15 | Vult regel 1 en 2 in op het bord, laat dan los | Werkblad opdracht 2 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:43 | Nabespreken | 17 | Bedient de wisselpuzzel | Zegt de regels voor |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8 en 9: 6 minuten, en de klas voorspelt bij elke klik.

> **Loopt de les uit?** Kort het zelfstandig werken in en sla de wisselpuzzel op slide 17 over. Vwo heeft hem dan al in opdracht 5 gehad. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat zet `print("Hoi", "Sam")` met daaronder `# print("Doei")` op het scherm? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (`Hoi Sam`).
- B (`HoiSam`): de spatie van de komma vergeten. C (met `Doei`): het hekje vergeten. D: de aanhalingstekens meegeprint.
- Twijfelt de klas, loop dan de vier antwoorden één voor één langs. Wie hier fout traceert, is nog niet klaar voor variabelen.

Vraag daarna mondeling: "Wat moet ik veranderen als het programma Noor moet groeten?" (de tekst in de code). Dat contrast heb je straks nodig. Tweede vraag, uit S.1: "Wat was een toestand in de puzzel met de wolf, de geit en de kool?" (de situatie op één moment, bijvoorbeeld `WK | BG`).

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Een naam staat voor een waarde; `b = a` geeft `b` de waarde, niet `a` zelf | Vakjes, vaktermen |
| 1 | 8 | Een variabele is een vakje met een naam; er past één waarde in | Datatypes (D1.3) |
| 2 | 9 | Eerst de waarde rechts bepalen, dan links bewaren; `b = a` kopieert | Lijsten, waar kopiëren anders werkt (D1.13) |
| 3 | 11 | `=` betekent "wordt": `punten = punten + 1` | Ander rekenwerk, `+=` (D1.4) |
| 4 | 13 | De regels van Python voor namen, en onze afspraak | Woorden die Python zelf gebruikt |

**Slides 3 tot 6, 8 minuten: werkblad opdracht 1.** Leg niets uit. Per ronde schrijft iedereen eerst de voorspelling op het werkblad, dan de letter op het wisbordje; daarna klik je.

1. Slide 3: `leeftijd = 15`, `print(leeftijd)`. Goed: 15. Vraag: "Er staan geen aanhalingstekens om leeftijd. Wat doet Python dan blijkbaar?"
2. Slide 4: `score` krijgt eerst 10, dan 25. Goed: 25. Vraag: "Waar is de 10 gebleven?"
3. Slide 5: `a = 5`, `b = a`, `a = 7`, `print(b)`. Tel de bordjes en zeg niet wat goed is. Een minuut in tweetallen: "Overtuig je buur." Stem opnieuw, klik dan. Goed: 5; de meeste klassen kiezen eerst 7.
4. Vraag: "Wat heeft `b` dus gekregen op regel 2?" Een leerling zegt het in eigen woorden. Dan slide 6, en pas nu het woord variabele.

**Slide 13, 2 minuten.** "Beide programma's doen voor de computer precies hetzelfde. Welke lees jij liever over een maand terug?" Noem dan de regels (letters, cijfers en `_`; geen spaties; niet beginnen met een cijfer; `Score` en `score` zijn twee vakjes) en onze afspraak (kleine letters, woorden aan elkaar met `_`, de naam zegt wat erin zit).

**Verbinding:** zeg op slide 8 dat de vakjes de toestand uit S.1 zijn (`WK | BG`): toen wat waar stond, nu wat in welk vakje zit.

## Voordoen (hardop denken)

Je speelt drie keer de computer: links de code, rechts de vakjes, onder het scherm. Zeg bij elke toekenning dezelfde twee zinnen:

1. "Eerst rechts: welke waarde staat daar?"
2. "Dan links: in welk vakje gaat die waarde?"

**Slide 8, 3 minuten.** Vraag voor elke klik: "Wat verandert er: het geheugen of het scherm?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik maak een vakje, plak de naam score erop en stop er 10 in. Op het scherm gebeurt niets." |
| 2 | "Geen aanhalingstekens, dus score is een naam. Ik kijk in het vakje en zet de 10 op het scherm." |
| 3 | "Het vakje bestaat al. Ik stop er 25 in. De 10 is weg, voorgoed." |
| 4 | "Dezelfde regel als regel 2, andere uitvoer. Het hangt af van wat er nu in het vakje zit." |

Geef daarna de woorden: variabele, waarde, toekennen. Sluit af met moment 1 op het wisbordje: "Is `"score"` met aanhalingstekens een variabele, ja of nee?" (nee).

**Slide 9, 3 minuten.** Vraag voor klik 2: "Wat komt er in het vakje b: de letter a of een getal?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Vakje a, daar gaat 5 in." |
| 2 | "Ik begin rechts. Daar staat a, en in a zit 5. Dan links: die 5 gaat in een nieuw vakje b. Er loopt geen draadje tussen de vakjes." |
| 3 | "In a gaat 7. Over b staat niets in deze regel, dus b blijft 5." |
| 4 | "Ik kijk in a: 7. In b: 5. Op het scherm komt 7 5." |

Stel daarna moment 2 op het wisbordje: "In `a = 5`: wat is de waarde, `a` of `5`?" (`5`).

**Slide 11, 3 minuten.** Vraag voor klik 2: "Bij wiskunde is punten = punten + 1 onzin. Is dit dan een fout?" Laat stemmen met de hand.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Vakje punten, daar gaat 10 in." |
| 2 | "Ik lees = als wordt: punten wordt punten plus 1. Eerst rechts: 10 plus 1 is 11. Dan links: 11 gaat in punten." |
| 3 | "print laat zien wat er nu in het vakje zit: 11." |

Zeg vanaf nu bij elke `=` hardop "wordt". Stel moment 4 op het wisbordje: "Is `print(punten)` een toekenning, ja of nee?" (nee).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje. De voorspelrondes op slide 3 tot 5 tellen niet mee: daar mag de klas het fout hebben.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Is `"score"` met aanhalingstekens een variabele, ja of nee? | Nee | 1 | Vergelijk `print("score")` met `print(score)` op het bord |
| 2 | 9 | In `a = 5`: wat is de waarde, `a` of `5`? | `5` | 1 | Wijs op het vakje op slide 9: `a` is het etiket, `5` zit erin |
| 3 | 10 | `eerste` en `tweede` met Sam en Noor | A (`Noor Sam`) | 1 en 2 | Twee vakjes op het bord, een leerling vult ze in |
| 4 | 11 | Is `print(punten)` een toekenning, ja of nee? | Nee | 2 | Wijs `=` aan: alleen een regel met `=` kent een waarde toe |
| 5 | 12 | `beurt` twee keer plus 1 | C (3) | 1 en 2 | Regel 2 hardop lezen met "wordt" |
| 6 | 14 | Welke naam mag niet? | C (`1e_speler`) | 3 | De regels van slide 13 langs elk antwoord |
| 7 | 15 | Uitvoer van opdracht 2 | `0 3 5` | 1 | Opdracht 3a klassikaal op het bord |

Wat een fout antwoord betekent:

- Moment 1, ja: de leerling verwart de naam van een vakje met tekst tussen aanhalingstekens.
- Moment 2, `a`: de leerling verwart de naam van het vakje met de inhoud.
- Moment 3, B (`Noor Noor`): `tweede` zit volgens de leerling vast aan `eerste`. Terug naar slide 9, klik 2 en 3. C (`Sam Sam`): de eerste waarde blijft. Terug naar slide 8, klik 3.
- Moment 4, ja: de leerling denkt dat elke regel met een variabelenaam iets verandert. `print` kijkt alleen in het vakje.
- Moment 5, D (foutmelding): de leerling leest `=` als "is gelijk aan". B (2): bij regel 3 de oude waarde 1 gepakt.
- Moment 6, D (`Score`): mag wel, maar is een ander vakje dan `score`. A of B: de leerling denkt dat cijfers of `_` nergens mogen.
- Moment 7, `0 3 0`: `bonus` verandert mee met `munten`. `5 3 5`: regel 5 overgeslagen. `0 3 4`: bij regel 4 de oude waarde van `munten` gepakt.

**Slide 15, 5 minuten: werkblad opdracht 2.**

1. Vul regel 1 en 2 hardop in op het bord: "munten wordt 4. levens bestaat nog niet, daar zet ik een streepje."
2. Regel 3 en 4 in tweetallen: de een zegt hardop wat er gebeurt, de ander schrijft. Vraag een tweetal: "Wat staat er rechts? Wat zit daar nu in?"
3. Regel 5 en 6 alleen. Daarna de uitvoer op het wisbordje (moment 7).

## Zelfstandig werken

**Slide 16, 9 minuten.** Begin pas als moment 7 goed ging. Anders doe je eerst opdracht 3a klassikaal en vervalt de wisselpuzzel.

De slide geeft de route: havo maakt opdracht 3 en 4a, vwo 3b tot en met 3d, 4c, 4d en 5a tot en met 5d. Wie moment 7 lastig vond, begint met 3a. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 6. Huiswerk: havo 4b en 6 (ongeveer 20 minuten), vwo 4a, 4b en 6 (ongeveer 25 minuten). Opdracht 6 heeft een computer nodig.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3a | vastzetting | Vakjes bijhouden met tekst | in de les | overslaan |
| 3b | vastzetting | Kopiëren en overschrijven | in de les | in de les |
| 3c, 3d | vastzetting | `print("stad")` tegenover `print(stad)` | in de les | in de les |
| 4a | vastzetting | Welke namen mogen? | in de les | huiswerk |
| 4b | verdieping | Betere namen kiezen | huiswerk | huiswerk |
| 4c, 4d | verdieping | Een tikfout in een naam | extra | in de les |
| 5a tot 5d | verdieping | `5 = aantal` en de wisselpuzzel | extra | in de les |
| 5e | verdieping | Drie waarden doorschuiven | extra | extra |
| 6 | synthese | Een eigen programma op de computer | huiswerk | huiswerk |

Loop eerst langs wie bij moment 3 of 7 fout had: laat vakjes tekenen en hardop "wordt" zeggen. Vraag over de aanpak: "Hoe controleer je dat?" of "Wat is je volgende stap?"

**Slide 17, 3 minuten: de wisselpuzzel.** Havo ziet hem nu voor het eerst. Jij bedient de slide, de klas zegt de regels.

1. "a moet 8 worden en b 3. Ik mag alleen regels van de vorm naam = naam gebruiken. Wat is de eerste regel?" Meestal `a = b`.
2. Laat voorspellen: "Wat zit er daarna in a? En waar is de 3 dan?" Klik: de 3 staat in geen enkel vakje meer.
3. "Stap terug. Hoe redden we de 3?" Laat een vwo-leerling het zeggen: `hulp = a`, `a = b`, `b = hulp`.
4. Sluit af: "In een vakje past één waarde. Wie iets nieuws in een vakje stopt, is het oude kwijt."

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. `x = 2`, `y = x`, `x = 9`, `print(x, y)`: wat komt er op het scherm? (doel 1, `9 2`)
2. Wat doet `teller = teller + 1`? Leg het uit in één zin. (doel 2: 1 optellen bij de waarde van `teller` en de uitkomst weer in `teller` bewaren)
3. Bedenk een goede naam voor het aantal doelpunten. (doel 3, bijvoorbeeld `doelpunten`)

Na de les: vraag 1 `9 2` … %, `9 9` … %, `2 2` … %, anders … %. Vraag 2 goed … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 1 goed, teken dan bij de ophaalvraag van D1.3 de twee vakjes op het bord.

**Slide 19, 1 minuut.** Vooruitblik: vandaag stond elke waarde in de code. Volgende les typt de gebruiker iets in, en zien we dat tekst en getallen verschillende soorten waarden zijn.

## Differentiatie havo/vwo

- **Havo:** vakjes bijhouden met de tabel (3a, 3b), het verschil tussen een naam en tekst (3c, 3d) en de regels voor namen (4a). De wisselpuzzel zien ze klassikaal op slide 17.
- **Vwo:** slaat 3a over, leest een foutmelding bij een tikfout in een naam (4c, 4d) en redeneert in opdracht 5 waarom `5 = aantal` niet kan en hoe je twee waarden omwisselt. 5e is voor wie tijd over heeft.
- **Sneller klaar:** opdracht 6 op de computer.
- **Meer steun nodig:** bij elke regel vakjes tekenen in plaats van de tabel, en opdracht 3a samen met jou.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Variabele | variabele | Een vakje met een naam waar één waarde in past | `score` in `score = 10` | De tekst `"score"` tussen aanhalingstekens |
| Waarde | waarde | Wat er op dit moment in het vakje zit | `10` of `"Sam"` | De naam van het vakje |
| Toekennen | toekennen | Eerst rechts bepalen, dan links bewaren | `punten = punten + 1` | `print(punten)` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `b = a` koppelt `b` aan `a` | 7 in voorspelronde 3, B bij moment 3, `9 9` op het exit-ticket | Voorspelronde 3 vóór de uitleg | Slide 9, klik 2 en 3: "Er loopt geen draadje." | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 3 en 15; [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §5.2.1 |
| `=` betekent "is gelijk aan" | D bij moment 5; schrijft `5 = aantal` | Lees vanaf slide 11 elke `=` als "wordt" | Opdracht 5a | [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §5.2.1 en §6.1.1 B |
| De computer leest een toekenning van links naar rechts | Weet niet wat er bij `b = a` in `b` komt | De twee vaste zinnen op slide 8 en 9 | Eerst rechts, dan links | [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §5.2.1 (naar Putnam e.a.); [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 11 |
| Een variabele onthoudt zijn oude waarden | Verwacht dat wisselen in twee regels lukt | "De 10 is weg, voorgoed" (slide 8) | Slide 8, klik 3; de wisselpuzzel | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 9; [Swidan e.a. (2018)](https://doi.org/10.1145/3230977.3230995), samenvatting; [Alzahrani en Vahid (2021)](https://peer.asee.org/36814.pdf), tabel 11, 'Swap two variables without using a helper variable' |
| `print("score")` en `print(score)` doen hetzelfde | A bij voorspelronde 1; fout bij opdracht 3c | Slide 8, klik 2 | Met aanhalingstekens tekst, zonder een naam | [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §6.1.1 H |
| De computer begrijpt de naam | Verwacht een fout bij `leeftijd = "Yara"` | Twee programma's naast elkaar (slide 13) | Voor de computer zijn `x` en `leeftijd` gelijk | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 17; [Swidan e.a. (2018)](https://doi.org/10.1145/3230977.3230995), samenvatting |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3 alleen voor opdracht 6 (huiswerk, of in de les voor wie klaar is). In Thonny laat het venster "Variables" de vakjes zien.
- Slide 17 is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- De foutmeldingen zijn die van Python 3.11 en nieuwer. Bij opdracht 4 staan `^^^^^^^` er vanaf 3.11 en `Did you mean` vanaf 3.10; regelnummer en `name 'leeftjd' is not defined` zijn overal gelijk. Bij `5 = aantal` zegt Python 3.9 en ouder alleen `cannot assign to literal`.
- Unplugged, als alternatief: [Steen-schaar-papier](https://www.informaticaunplugged.nl/de-werkvormen/steen-schaar-papier/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 10 minuten). Standen bijhouden: wat verandert en wat niet; dient doel 1. Haal de bestanden van hun site.
