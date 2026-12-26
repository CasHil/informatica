# Lesplan D1.4: Rekenen in Python

Een filmmarathon duurt 200 minuten. Hoeveel uur is dat? Uit het hoofd zegt iedereen 3 uur en 20 minuten, maar Python zegt 3.33. Wat je in je hoofd deed, blijken twee aparte sommen te zijn, met de tekens `//` en `%`. Daarna rekenen de leerlingen expressies uit in de volgorde van Python en zetten ze haakjes waar het nodig is, bijvoorbeeld bij een gemiddelde.

| | |
| --- | --- |
| **Code** | D1.4 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: rekenen met expressies) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.3 Invoer van de gebruiker en datatypes |
| **Volgende les** | D1.5 Keuzes maken met if en else |
| **Voorkennis** | variabelen als vakjes, `x = x + 1` met "eerst rechts uitrekenen" (D1.2); `input()` geeft tekst, de types `str`, `int` en `float`, omzetten met `int()` en `float()`, `+` telt getallen op (D1.3); de rekenvolgorde uit de wiskundeles (onderbouw) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de uitkomst van een som met `+`, `-`, `*`, `/`, `//`, `%` en `**` **voorspellen**, en zeggen of het een heel getal of een kommagetal is (toepassen). Je laat het zien door de uitkomst en het type op te schrijven.
2. een expressie met meer tekens stap voor stap **uitrekenen** in de volgorde van Python, en met haakjes die volgorde veranderen (toepassen). Je laat het zien door elke stap op een nieuwe regel te schrijven.
3. een aantal **verdelen** in hele keren en een rest met `//` en `%` (toepassen). Je laat het zien door voor 135 minuten de expressies voor de uren en de minuten te schrijven.

De doelen komen pas op slide 6, na de filmmarathon: de klas heeft "hoe vaak past het" en "wat blijft over" dan zelf nodig gehad.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `input()` en `int()` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Filmmarathon, `/`, dan de balk | Rekent uit het hoofd, voorspelt |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Controle van begrip | 7 | Wisbordvraag over `//` en `%` | Schrijft op |
| 0:14 | Uitleg: `/` | 8 | Vier sommen, eerst voorspellen | Voorspelt per som |
| 0:17 | Uitleg: de volgorde | 9 tot 11 | Keer en macht, dan de volgorde | Kiest 20 of 14 |
| 0:23 | Voordoen | 12 en 13 | Rekent het gemiddelde uit, denkt hardop | Zegt mee vanaf slide 13 |
| 0:27 | Controle van begrip | 14 | Wisbordvraag | Schrijft op |
| 0:28 | Uitleg: expressie | 15 | Een expressie wordt eerst één waarde | Voorspelt wat er in het vakje komt |
| 0:31 | Begeleide inoefening | 16 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar loopt van slide 9 tot 13: 10 minuten, met een wisbordvraag op slide 10 en een voorspelling bij elke klik.

> **Loopt de les uit?** Laat op slide 15 alleen de eerste twee klikken zien en zeg: "Eerst uitrekenen, dan bewaren." Sla 1b over. Kort het zelfstandig werken en het exit-ticket niet in.

## Voorkennis activeren

**Slide 2, 3 minuten.** Je typt 7 in een programma dat `int()` gebruikt en het getal verdubbelt. Wat komt er op het scherm? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`14`).
- A (`77`): de leerling slaat `int()` over. Vraag: "Welk type zit er in het vakje getal?"
- D (foutmelding): verward met tekst plus getal.

Vraag daarna mondeling: "Welke som kan dit programma nog meer, behalve optellen?" (nog geen). Tweede vraag, uit S.2: "Wat deed je na elke stap met de plek van de robot?" (de nieuwe plek opschrijven en daarmee verder). Zeg: "Python rekent ook stap voor stap."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Verdelen geeft twee antwoorden: hele keren en een rest | De tekens, tot klik 5 van slide 5 |
| 1 | 5 | `//` is "hoe vaak past het", `%` is "wat blijft over" | Negatieve getallen, delen door nul |
| 2 | 8 | `/` geeft altijd een kommagetal | Afrondverschillen, `round()` |
| 3 | 9 tot 11 | Een vaste volgorde: haakjes, machten, keer en delen, plus en min | `-3 ** 2`, machten achter elkaar |
| 4 | 15 | Een expressie wordt eerst één waarde, dan pas bewaard | `+=` (werkblad opdracht 7) |

Zeg tot slide 15 "som"; daar valt het woord expressie.

**Slides 3 tot 5, 8 minuten.** Zeg tot klik 5 van slide 5 niets over `//` of `%`.

1. Slide 3: "Een filmmarathon duurt 200 minuten. Hoeveel uur en minuten is dat?" Alleen, uit het hoofd, op het wisbordje. Vraag twee leerlingen hoe ze het deden en schrijf hun woorden op het bord: "hoe vaak past het" en "wat blijft over".
2. Slide 4: "Wat doet Python als ik 200 door 60 deel?" Laat voorspellen, klik dan: `3.3333333333333335`. Het klopt, maar niemand zegt "de film duurt 3,33 uur".
3. Slide 5: laat eerst voorspellen hoeveel hele uren erin passen. Klik 1 tot 3: steeds een uur eraf, met de vraag "Past er nog een in?". Klik 4: 20 over.
4. Klik 5 en 6: pas nu de tekens. `200 // 60` is 3, `200 % 60` is 20. Een leerling legt uit waarom er twee antwoorden zijn.

Helpende vragen: "Hoe wist je dat het geen 4 uur was?" en "Wat doe je met die laatste 20?" Vraagt iemand naar de 5 aan het eind van `3.3333333333333335`: de computer bewaart een kommagetal met een beperkt aantal cijfers. Meer niet.

**Slide 8, 3 minuten.** Laat bij alle vier de sommen eerst voorspellen. Rij 2 (`6 / 2` is `3.0`) is de verrassing.

**Slides 9 en 11, 3 minuten.** Zeg bij `**` hardop: "2 keer 2 keer 2." Keer is altijd een sterretje.

**Slide 15, 3 minuten.** Laat voorspellen wat er in `uren` komt en klik door. Sluit af met moment 5 op het wisbordje: "Is de hele regel `uren = minuten // 60` een expressie, ja of nee?" (nee: alleen `minuten // 60` is de expressie; de regel bewaart de waarde in `uren`).

**Verbinding:** koppel op slide 5 de balk aan `//` en `%`: dezelfde verdeling als plaatje en als code. Koppel op slide 15 de expressie aan `x = x + 1` uit D1.2: eerst rechts uitrekenen, dan bewaren.

## Voordoen (hardop denken)

**Slide 10, 3 minuten.** `2 + 3 * 4`. De klas kiest eerst op het wisbordje: 20 of 14 (moment 3). Elke stap is twee klikken: eerst licht het stuk op dat aan de beurt is, dan komt de kortere som eronder.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik zoek het sterkste teken. Keer is sterker dan plus, dus 3 keer 4 is eerst." |
| 2 | "3 keer 4 is 12. Ik schrijf de som opnieuw op, met 12 op die plek." |
| 3 | "Nog één teken over, de plus." |
| 4 | "2 plus 12 is 14. Wie 20 had, rekende van links naar rechts. Python doet dat niet." |

**Slide 12, 2 minuten.** Je wilt het gemiddelde van 7, 8 en 6 en typt `7 + 8 + 6 / 3`. Zeg bij elke stap dezelfde twee zinnen: "Welk teken is het sterkst?" en "Wat komt ervoor in de plaats?"

| Klik | Wat je zegt |
| --- | --- |
| 1 en 2 | "Delen gaat voor plus: 6 gedeeld door 3 is 2.0. Met een punt, want delen geeft altijd een kommagetal." |
| 3 en 4 | "Twee plussen, even sterk: van links naar rechts. 7 plus 8 is 15." |
| 5 en 6 | "15 plus 2.0 is 17.0. Kan het gemiddelde van een 7, een 8 en een 6 een 17 zijn? Nee. Alleen de 6 is door 3 gedeeld." |

Vraag: "Wat moet er anders?" Een leerling zegt: eerst alles optellen, dan delen.

**Slide 13, 2 minuten.** Dezelfde som met haakjes: `(7 + 8 + 6) / 3`. Vanaf klik 3 zegt de klas de twee zinnen mee.

| Klik | Wat je zegt |
| --- | --- |
| 1 tot 4 | "Haakjes gaan voor alles. Binnen de haakjes van links naar rechts: 15, dan 21." |
| 5 en 6 | "21 gedeeld door 3 is 7.0. Dezelfde getallen, een andere volgorde. Met haakjes bepaal ik de volgorde." |

Zeg erbij: "Twijfel je, zet dan haakjes. Te veel haakjes is nooit fout."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje. Bij moment 3 en bij rij 2 van moment 2 mag de klas het fout hebben: daar begint de uitleg.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | `17 // 5` en `17 % 5` | A (3 en 2) | 3 | Balk op het bord: `14 // 4` en `14 % 4` |
| 2 | 8 | `7 / 2`, `6 / 2`, `7 // 2`, `7 % 2` | 3.5, 3.0, 3 en 1 | 1 | Extra: wat print `print(10 / 5)`? (`2.0`) |
| 3 | 10 | `2 + 3 * 4`: 20 of 14? | 14 | 2 | De animatie laat het zien |
| 4 | 14 | `10 - 4 / 2` | B (`8.0`) | 1 en 2 | Samen op het bord uitschrijven |
| 5 | 15 | Is de hele regel `uren = minuten // 60` een expressie, ja of nee? | Nee | 2 | Zet `minuten // 60` en `uren = minuten // 60` naast elkaar: welke reken je alleen uit, en welke bewaart ook iets? |
| 6 | 16 | Opdracht 1d: `1 + 2 ** 3 / 4` | `3.0` | 1 en 2 | 1d samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, B (3.4 en 0): gewoon gedeeld. C (2 en 3): de tekens omgewisseld. D (3 en 5): de rest is altijd kleiner dan het getal waardoor je deelt.
- Moment 2, `3` bij `6 / 2`: goed gerekend, het type vergeten. `3.5` of `4` bij `7 // 2`: gewoon gedeeld of afgerond.
- Moment 4, A (`3.0`): van links naar rechts. C (`8`): het kommagetal vergeten. D (`3`): beide fouten.
- Moment 5, ja: de leerling ziet de hele toekenning als expressie. Alleen `minuten // 60`, rechts van `=`, is de expressie; de regel als geheel bewaart die waarde in `uren`.
- Moment 6, `3`: het kommagetal vergeten. `6.75`: van links naar rechts. `2.5`: `**` gelezen als keer.

**Slide 16, 5 minuten: werkblad opdracht 1.**

1. 1a schrijf je op het bord; de klas zegt voor.
2. 1b en 1c in tweetallen: de een zegt welk stuk aan de beurt is, de ander schrijft. Vraag bij wie twijfelt: "Welk teken is het sterkst?"
3. 1d alleen. Daarna de uitkomst op het wisbordje (moment 6).

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als moment 4 en 6 goed gingen. Anders doe je 1d klassikaal en maakt iedereen alleen opdracht 3.

De slide geeft de route: havo maakt opdracht 2, 3 en 4, vwo 3, 4 en 5a. Wie moment 4 of 6 lastig vond, begint met 3. Opdracht 2 en 4 zijn op papier, opdracht 3 op de computer. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7 of 5e. Huiswerk: havo maakt 4 af en doet 6 (ongeveer een kwartier), vwo doet 5b tot en met 5d en 6 (ongeveer twintig minuten).

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Negen sommen voorspellen, met het type | in de les | overslaan |
| 3 | synthese | Minuten omrekenen naar uren en minuten | in de les | in de les |
| 4 | verdieping | Haakjes zetten | beginnen, thuis afmaken | in de les |
| 5a tot 5d | verdieping | Twee keer verdelen; even en oneven met `%` | extra | 5a in de les, de rest thuis |
| 5e | synthese | Wisselgeld in munten | extra | extra |
| 6 | synthese | Pizzapunten verdelen, een fout in een gemiddelde | huiswerk | huiswerk |
| 7 | verdieping | De korte schrijfwijze `+=` | extra | extra |

Loop eerst langs wie bij de wisbordjes twijfelde; wie moment 4 of 6 fout had, begint met jou aan opdracht 3. Vraag over de aanpak: "Hoe controleer je dat?" of "Wat is je volgende stap?" Veel gezien: `/` waar `//` moet, en `int()` vergeten bij de invoer (een TypeError).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Wat is `3 + 4 * 2`? En `(3 + 4) * 2`? (doel 2, 11 en 14)
2. Wat print `print(9 / 3)`? En `print(9 // 2, 9 % 2)`? (doel 1, `3.0` en `4 1`)
3. Een film duurt 135 minuten. Schrijf de expressie voor de hele uren en die voor de minuten die overblijven. (doel 3, `135 // 60` en `135 % 60`)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, 14 en 14 … %. Vraag 2 goed … %, `3` … %. Vraag 3 goed … %, `//` en `%` omgewisseld … %. Heeft minder dan 80% vraag 3 goed, teken dan bij de ophaalvraag van D1.5 (`getal % 2`) de balk op het bord.

**Slide 19, 1 minuut.** Vooruitblik: je programma kan vragen en rekenen, maar doet altijd hetzelfde. Volgende les laat je het kiezen.

## Differentiatie havo/vwo

- **Havo:** uitkomsten voorspellen (opdracht 2) hoort bij de basis. Bij `//` en `%` blijft het bij één keer verdelen.
- **Vwo:** slaat opdracht 2 over en verdeelt in opdracht 5 twee keer achter elkaar: de rest van de eerste deling is de invoer van de tweede.
- **Sneller klaar:** opdracht 7 (`+=`) of 5e (wisselgeld). Wie opdracht 7 niet maakt, mist niets voor D1.5.
- **Meer steun nodig:** teken eerst de balk van slide 5 voor 135 minuten, en vul dan opdracht 3 aan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Expressie | expressie | Code die Python uitrekent tot één waarde | `minuten // 60` | De hele regel `uren = minuten // 60` |
| Rest | rest | Wat overblijft als je in hele keren verdeelt, met `%` | `200 % 60` is 20 | Het stuk achter de komma |
| Kommagetal | kommagetal (type `float`) | Een getal met een punt erin | `3.0` | `3` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Python rekent van links naar rechts | Kiest 20 op slide 10; A bij moment 4 | Laat eerst kiezen tussen 20 en 14 | Slide 10 en 12: het sterkste teken eerst | [Bye e.a. (2024)](https://doi.org/10.5964/jnc.14103), samenvatting; [Alzahrani en Vahid (2021)](https://peer.asee.org/36814.pdf), tabel 5, 'Misunderstanding of operator precedence' |
| `6 / 2` is `3`, want een getal is een getal | Rij 2 op slide 8; C bij moment 4 | Laat slide 8 eerst voorspellen | `/` geeft altijd een kommagetal | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 155 |
| `%` heeft iets met procenten te maken | Rekent 60 procent van 200 uit | Eerst de balk (slide 5), dan het teken | Slide 5: het laatste stuk van de balk is de rest | [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §6.1.1 I |
| In het vakje zit de som | Denkt dat `uren` meeverandert met `minuten` | "Eerst uitrekenen, dan bewaren" (slide 15) | Slide 15, klik 5: alleen de 3 gaat het vakje in | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 15; [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §5.3 en §5.4.2 |
| Keer mag je weglaten of als x schrijven | Typt `2x` of `2(3 + 4)` | Slide 9: keer is een sterretje | `2 * (3 + 4)` | [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §6.1.2 S |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 3, 5b, 5e, 6 en 7.
