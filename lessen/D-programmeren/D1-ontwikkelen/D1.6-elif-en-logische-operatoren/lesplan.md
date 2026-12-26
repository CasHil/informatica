# Lesplan D1.6: Meer keuzes met elif, and, or en not

Een kind van 8 koopt een bioscoopkaartje en krijgt twee prijzen te zien. Bij 15 en 30 gaat het goed, dus waar zit de fout? De klas volgt de leeftijd langs alle vragen en ziet dat Python na het eerste ja gewoon doorvraagt. Met `elif` stopt dat. Daarna schrijven de leerlingen regels met `and` en `or`, zoals wie er korting krijgt of de zaal in mag.

| | |
| --- | --- |
| **Code** | D1.6 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: keuzes met meer takken en samengestelde voorwaarden) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.5 Keuzes maken met if en else |
| **Volgende les** | D1.7 Herhalen met while |
| **Voorkennis** | vergelijkingen met `==`, `!=`, `<`, `>`, `<=`, `>=` geven `True` of `False`; `if` en `else` met een ingesprongen blok; de inspringing bepaalt wat bij een blok hoort (D1.5); `input()`, `int()` en `float()` (D1.3); een expressie wordt eerst één waarde (D1.4) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een keten van `if`, `elif` en `else` en een gegeven invoer het blok **voorspellen** dat draait (toepassen). Je laat het zien door de uitvoer op te schrijven en in één zin te zeggen waarom de rest van de keten wordt overgeslagen.
2. de uitkomst van een voorwaarde met `and` of `or` **bepalen** (toepassen). Je laat het zien door onder elke vergelijking True of False te schrijven en dan de uitkomst van het geheel.
3. een voorwaarde met `and` of `or` voor een regel in gewone taal **schrijven** (toepassen). Je laat het zien door de voorwaarde op te schrijven, bijvoorbeeld "jonger dan 12 of 65 of ouder".

De doelen komen pas op slide 6, na de fout met de kaartjes.

`not` en een if in een if staan alleen op het werkblad (opdracht 5 tot en met 7), want de les heeft al vier nieuwe ideeën. De leerdoelen en het exit-ticket vragen er niet naar.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `if` en `else` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Laat de fout zoeken, toont de muntsorteerder | Voert het programma met de hand uit, vindt de fout |
| 0:09 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:10 | Voordoen | 7 | Denkt hardop bij de keten met `elif` | Voorspelt het bakje, zegt mee |
| 0:14 | Controle van begrip | 8 | Wisbordvraag | Schrijft op |
| 0:16 | Uitleg: de volgorde | 9 | De vragen omgewisseld | Schrijft de prijs op |
| 0:19 | Ontdekken: `and` | 10 | Vier bezoekers, dan de naam `and` | Schrijft per rij ja of nee |
| 0:22 | Ontdekken: `or` | 11 | Vier klanten, dan de naam `or` | Schrijft per rij ja of nee |
| 0:25 | Voordoen | 12 | Denkt hardop bij `and` in een programma | Zegt links en rechts mee |
| 0:28 | Controle van begrip | 13 | Wisbordvraag | Schrijft op |
| 0:30 | Begeleide inoefening | 14 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:35 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 4 minuten, met een voorspelling van de klas bij elke munt.

> **Loopt de les uit?** Klik op slide 4 de munt 30 snel door, sla de vervolgvraag op slide 9 over en laat bij opdracht 1 de rij met 25 vallen. Havo maakt opdracht 2 dan thuis. Sla slide 13 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Je typt 12. Wat print het programma met `if leeftijd < 12`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`geen kind`). `12 < 12` is False, dus het blok onder `else` draait.
- A: `<` gelezen als `<=`. C: beide blokken draaien. D: het programma stopt bij False.

Vraag daarna mondeling:

- "Hoeveel wegen heeft dit programma?" Twee. "Vandaag hebben we er meer nodig."
- Uit S.2 (de les met de robot): "Wat doet de robot als je twee opdrachten in de verkeerde volgorde zet?" Hij voert ze gewoon in die volgorde uit. Dat heb je nodig op slide 9.

Ging vraag 2 van het exit-ticket van D1.5 (keuzes met if en else) slecht? Teken dan eerst het stroomschema van die les op het bord, met 12 als balletje.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Losse ifs stellen elk hun eigen vraag; je wilt stoppen bij de eerste True | Het woord `elif` |
| 1 | 7 en 8 | `if`, `elif` en `else` vormen één keten: alleen het blok bij de eerste True draait | Een if in een if |
| 2 | 9 | De volgorde van de vragen doet ertoe | `12 <= x < 18` |
| 3 | 10 | `and`: alleen True als allebei True zijn | `and` en `or` door elkaar |
| 4 | 11 en 12 | `or`: True als minstens één True is; links en rechts staat een hele vergelijking | `not`, voorrang van `and` boven `or` |

Zeg de hele les "keten" voor `if`, `elif` en `else` samen, "blok" voor de ingesprongen regels en "voorwaarde" voor alles tussen `if` of `elif` en de dubbele punt.

**Slides 3 tot 5, 6 minuten.** Zeg tot slide 5 niets over `elif`.

1. Slide 3: onder de 12 betaal je 5 euro, van 12 tot en met 17 betaal je 8 euro, vanaf 18 betaal je 12 euro. Tweetallen voeren het programma met de hand uit voor 30, 15 en 8, op het wisbordje.
2. Na twee minuten: bordjes omhoog voor 8. Er komen twee regels, `5 euro` en `8 euro`. Vraag: "Waarom gaat het bij 30 en 15 goed?" en "Hoe zou jij dit oplossen?" Schrijf de voorstellen op het bord.
3. Slide 4: de muntsorteerder met losse ifs. Laat voor de munt 8 eerst voorspellen langs hoeveel vragen hij komt (alle drie, en twee keer True).
4. Vraag: "Welke vraag had Python voor de 8 niet meer hoeven stellen?" Dan pas slide 5: "Stop bij de eerste True", en de naam `elif`.

Stelt een leerling voor de tweede vraag strenger te maken ("12 of ouder en jonger dan 18"), schrijf dat dan op het bord. Op slide 10 kom je erop terug: dat is `and`.

**Slide 9, 3 minuten.** De eerste twee vragen zijn omgewisseld. Laat eerst op het wisbordje schrijven wat een kind van 8 betaalt (moment 2), klik dan. Vervolgvraag: "Voor welke leeftijd komt de munt in het bakje van 5 euro?" Voor geen enkele. Vuistregel: "Zet de strengste vraag bovenaan." Pas hem meteen toe op het wisbordje: "Als `cijfer >= 5.5` boven `cijfer >= 8` staat, wat print `9` dan?" (`voldoende`, dus `>= 8` moet bovenaan).

**Slides 10 en 11, 6 minuten.** Elke slide heeft vier rijen, één per bezoeker of klant.

1. Slide 10: "Je mag naar binnen als je 16 of ouder bent en een kaartje hebt." Per rij schrijft iedereen ja of nee, dan klik je (moment 3).
2. Vraag na rij 4: "Wanneer is het antwoord ja?" Alleen als allebei ja zijn. Klik 5: dat heet `and`. Pas het meteen toe op het wisbordje: "Een leerling is 16 en heeft geen kaartje: `True` of `False`?" (`False`).
3. Slide 11: "Je krijgt korting met een schoolpas of met een kortingsbon." Rij 1 is de belangrijkste: wie allebei heeft, krijgt ook korting (moment 4).
4. Vraag na rij 4: "Wanneer is het antwoord nee?" Alleen als allebei nee zijn. Klik 5: dat heet `or`.

**Verbinding:** op slide 12 worden de rijen van slide 10 een voorwaarde in code. De klas leest de uitkomst van `True and False` af in de tabel.

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** Het kaartjesprogramma als keten. Wijs eerst aan wat er veranderd is: de tweede `if` is `elif` geworden, de derde `else`. `elif` heeft een eigen voorwaarde, `else` niet. Stel bij elke munt dezelfde twee vragen:

1. "Wat is de volgende vraag?"
2. "True of False? Bij True stop ik, bij False ga ik door."

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik typ 8. In het vakje leeftijd zit 8." |
| 2 | "Wat is de eerste vraag? Is 8 kleiner dan 12?" |
| 3 | "True. Ik stop: '5 euro'. De rest van de keten stelt Python niet eens." |
| 4 | "Opnieuw, nu typ ik 15." |
| 5 | "Is 15 kleiner dan 12?" |
| 6 | "False, dus ik ga door. Is 15 kleiner dan 18?" |
| 7 | "True: '8 euro'. Hier kom ik alleen als de eerste vraag False was." |
| 8 | "Nu 30." |
| 9 | "Is 30 kleiner dan 12?" |
| 10 | "False, door. Is 30 kleiner dan 18?" |
| 11 | "Weer False, en er zijn geen vragen meer. Dan draait het blok onder else: '12 euro'." |

Vanaf klik 5 zegt de klas de twee vragen mee, en voor de laatste klik van elke munt voorspelt de klas het bakje. Sluit af met: "Er draait altijd precies één blok." Haakt iemand af, ga dan terug naar slide 4.

**Slide 12, 3 minuten.** De regel van de zaal als programma, met 17 en nee.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik typ 17. Dat wordt een getal." |
| 2 | "Ik typ nee. Dat blijft tekst." |
| 3 | "Eerst links: 17 is groter dan of gelijk aan 16, True. Dan rechts: is 'nee' gelijk aan 'ja'? False. True and False is False." |
| 4 | "De hele voorwaarde is False, dus het blok onder else draait: 'Helaas.'" |

Schrijf bij klik 3 `True and False` op het bord en daaronder `False`. Zeg erbij: "Ik schrijf niet `leeftijd >= 16 and "ja"`. Links en rechts van and staat een hele vergelijking." Sluit af met moment 5 op het wisbordje: "Is `leeftijd >= 16 and "ja"` een goede voorwaarde, ja of nee?" (nee).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Je typt 9 bij de keten met cijfers | A (`goed`) | 1 | De keten als muntsorteerder op het bord, met 9 en 6 |
| 2 | 9 | Vragen omgewisseld: wat betaalt een kind van 8? | 8 euro | 1 | Klik 1 tot 3 opnieuw: welke vraag wordt nooit gesteld? |
| 3 | 10 | Vier bezoekers: mag hij naar binnen? | ja, nee, nee, nee | 2 | Lees de regel voor met nadruk op "en" |
| 4 | 11 | Vier klanten: krijgt hij korting? | ja, ja, ja, nee | 2 | Beide tabellen naast elkaar op het bord |
| 5 | 12 | Is `leeftijd >= 16 and "ja"` een goede voorwaarde, ja of nee? | Nee | 3 | Zet `kaartje == "ja"` eronder: links en rechts moet een hele vergelijking staan |
| 6 | 13 | In `x` zit 7. Welke voorwaarde is True? | B (`x > 5 or x > 10`) | 2 | Schrijf onder elke vergelijking van A en B True of False |
| 7 | 14 | Opdracht 1d bij zaterdag en 19 | `gesloten` | 2 | 1d samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, B: `elif` gelezen als een losse `if`, de fout van de kaartjes. C: de laatste vraag gezocht die klopt. D: `else` draait altijd.
- Moment 2, 5 euro: de leerling zoekt de vraag die het best past. Python neemt de eerste die True is.
- Moment 3, ja bij rij 2 of 3: "en" gelezen als "of".
- Moment 4, nee bij rij 1: "of" gelezen als "het een of het ander, niet allebei".
- Moment 5, ja: de leerling denkt dat een losse waarde genoeg is rechts van `and` of `or`. Aan beide kanten moet een hele vergelijking staan.
- Moment 6, A: alleen links gekeken. C: alleen rechts gekeken. D: de tekens omgedraaid gelezen.
- Moment 7, `open`: `or` gelezen als `and`.

**Slide 14, 5 minuten: werkblad opdracht 1.** Per vraag schrijft de leerling True, False of "niet gesteld".

1. Rij a (invoer 20) vul jij op het bord in; de klas zegt voor: False, False, True, stoppen. Uitvoer: `lekker`.
2. Rij b en c (5 en 25) in tweetallen. Bij 5 is de derde vraag niet gesteld; bij 25 zijn alle drie False. Vraag bij wie twijfelt: "Welke vraag was al True?"
3. 1d alleen, eerst de rij met zaterdag en 19. Daarna de uitvoer op het wisbordje (moment 7). De andere twee rijen komen bij het zelfstandig werken.

## Zelfstandig werken

**Slide 15, 10 minuten.** Begin pas als moment 6 en 7 goed gingen. Anders doe je 1d klassikaal en maakt iedereen alleen opdracht 3a en 3b.

De slide geeft de route: havo maakt opdracht 2 en 3, vwo opdracht 3 en 5. Iedereen vult eerst de laatste twee rijen van 1d in. De eerste twee minuten werkt iedereen alleen. Wie vastloopt, leest eerst een hint onderaan het werkblad. Wie klaar is, begint aan opdracht 4, daarna 6 en 8. Opdracht 3 en 4a zijn op de computer.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Een keten en een `or` nalopen | samen | samen |
| 2 | vastzetting | Acht voorwaarden: True of False | in de les | overslaan |
| 3 | vastzetting en verdieping | De kaartjes repareren, een vierde prijs | a en b in de les, c en d thuis | in de les |
| 4 | synthese en verdieping | Een programma met `and`; de fout met `or` | huiswerk | huiswerk |
| 5 | verdieping | `not` | huiswerk | in de les |
| 6 | verdieping | Een if in een if tegenover `and` | extra | huiswerk |
| 7 | verdieping | Een voorwaarde met `not` herschrijven (De Morgan) | overslaan | huiswerk |
| 8 | verdieping | De kaartjes zonder `elif`: wat kost een nieuwe grens? | extra | extra |

Huiswerk: havo maakt 3c, 3d, 4 en 5 (ongeveer 25 minuten), vwo 4, 6 en 7 (ongeveer 30 minuten). Wie thuis geen Python heeft, schrijft de programma's op papier. Zet bij het begin van D1.7 (herhalen met while) de antwoorden van opdracht 5 op het bord; de leerlingen kijken zelf na.

Loop eerst langs wie bij de wisbordjes twijfelde; wie moment 6 of 7 fout had, begint met jou aan 3a. Vraag "Wat is je volgende stap?" (opdracht 2) of "Hoe controleer je dat?" (opdracht 3 en 4). Veel gezien:

- `elif` of `else` laten inspringen;
- een voorwaarde achter `else` zetten, of `else if` typen;
- aan één kant van `or` geen hele vergelijking (`dag == "zaterdag" or "zondag"`). Dat geeft geen foutmelding; opdracht 4b gaat erover.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur. De slide toont een keten: `goud` vanaf 20 punten, `zilver` vanaf 10, anders `brons`.

1. In `punten` zit 25. Wat print het programma, en waarom maar één regel? (doel 1, `goud`)
2. True of False: `3 > 5 or 3 < 4` en `3 > 5 and 3 < 4`? (doel 2, True en False)
3. Schrijf de voorwaarde: jonger dan 12 of 65 of ouder. (doel 3, `leeftijd < 12 or leeftijd >= 65`)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 `goud` … %, `zilver` of beide … %. Vraag 2 goed … %, andersom … %. Vraag 3 goed … %, `and` … %, rechts geen hele vergelijking … %. Heeft minder dan 80% vraag 3 goed, schrijf dan aan het begin van D1.7 samen één voorwaarde op: `teller > 0`.

**Slide 17, 1 minuut.** Vooruitblik: je programma kan nu kiezen, maar loopt nog steeds één keer van boven naar beneden. Hoe laat je iets herhalen?

## Differentiatie havo/vwo

- **Havo:** voorwaarden uitrekenen (opdracht 2) hoort bij de basis. De vierde prijs en `not` zijn huiswerk. Havo hoeft voorwaarden niet te herschrijven.
- **Vwo:** slaat opdracht 2 over, leert `not` in de les (opdracht 5) en redeneert thuis over voorwaarden die hetzelfde doen (opdracht 6 en 7). De naam De Morgan hoeft de leerling niet te kennen.
- **Sneller klaar:** opdracht 4, dan 6 en 8.
- **Meer steun nodig:** teken bij opdracht 3 eerst de muntsorteerder van slide 7 na en laat de munt 8 erlangs vallen. Bij opdracht 2: eerst onder elke vergelijking True of False, dan pas `and` of `or`.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Keten | keten | `if`, `elif` en `else` samen, waarvan hoogstens één blok draait | `if leeftijd < 12:` met `elif` en `else` eronder | Drie losse `if`s onder elkaar |
| Voorwaarde | voorwaarde | Alles tussen `if` of `elif` en de dubbele punt | `leeftijd >= 16 and kaartje == "ja"` | `print("5 euro")` |
| and | `and` | True als allebei de kanten True zijn | `3 < 5 and 4 < 5` | `3 < 5 and 4 > 5` (False) |
| or | `or` | True als minstens één kant True is | `3 < 5 or 4 > 5` | `dag == "zaterdag" or "zondag"` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `elif` is hetzelfde als nog een `if` | B bij moment 1 | Eerst de losse ifs met de munt 8 (slide 4) | Slide 4 naast slide 7 | [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.1 (1)(b)(i); [Alzahrani en Vahid (2021)](https://peer.asee.org/36814.pdf), tabel 7, 'Using multiple "if" flow structure instead of "if-else"' |
| Python kiest de vraag die het best past | 5 euro bij moment 2 | Zeg vaak "de eerste True" | Slide 9: de rest wordt niet gesteld | [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.1 (1)(a)(ii) |
| `else` draait altijd aan het eind | D bij moment 1 | Slide 7, munt 8: het else-blok doet niet mee | Slide 7, munt 8 | [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.1 (3)(c)(i); [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 27 |
| Je hoeft de variabele maar één keer te noemen | Ja bij moment 5; `dag == "zaterdag" or "zondag"` | Zeg op slide 12: links en rechts een hele vergelijking | Opdracht 4b | [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §6.1.1 J en tabel in §6.2.1 |
| Achter `else` hoort een voorwaarde | `else leeftijd >= 18:` | Zeg op slide 7: `else` heeft geen eigen vraag | `else` is alles wat overblijft | [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §6.1.1 G |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Per leerling een wisbordje, een stift en een briefje voor het exit-ticket.
- Een computer met Python 3.11 of nieuwer per leerling, voor opdracht 3, 4 en 6.
- Wie `else if` typt of een voorwaarde achter `else` zet, krijgt in Python 3.10 en nieuwer `SyntaxError: expected ':'`, in oudere versies `SyntaxError: invalid syntax`.
- Unplugged, als alternatief: [Dobbelen met booleans](https://www.informaticaunplugged.nl/de-werkvormen/dobbelen-met-booleans/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 20 minuten). Een dobbelspel met regels als NIET (3 OF 6); dient doel 2. Haal de bestanden van hun site.
