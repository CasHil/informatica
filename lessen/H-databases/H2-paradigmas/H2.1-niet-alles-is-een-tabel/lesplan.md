# Lesplan H2.1: Niet alles is een tabel: documenten en grafen

| | |
| --- | --- |
| **Code** | H2.1 |
| **Domein** | H Databases, subdomein H2 Databaseparadigma's (keuzethema) |
| **Eindtermen** | H2 (naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen; deze les: het document en de graaf leren kennen en gegevens erin opschrijven en lezen), met C5.6, D1.16, D1.17 en B1.9 als voorkennis |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H1.6 Regels bewaken: sleutels en beperkingen |
| **Volgende les** | H2.2 Welk paradigma past bij welke toepassing? |
| **Voorkennis** | een dictionary met een lijst of dictionary erin lezen (D1.16, D1.17, C5.6); het woord graaf met knoop en kant (B1.9); de graaf als dictionary van lijsten is nieuw en wordt op slide 13 uitgelegd; `in` bij een dictionary (D1.16); de tabellen en JOIN uit C5 en het lege vakje NULL (H1.6, bij `NOT NULL`). De les is op papier; alleen opdracht 5 (huiswerk) heeft een computer nodig |

**De kern van de les.** Een tabel geeft elk ding dezelfde kolommen; een document brengt zijn eigen vakjes mee. De klas schrijft eerst drie boeken op kaartjes en in één tabel, en telt de lege vakjes. Daarna komen het document (een dictionary met lijsten erin) en de graaf (een dictionary van lijsten), en de vraag welke vorm bij welke vraag past.

**Nieuwe woorden.** **Document**: één ding met al zijn gegevens, als dictionary met lijsten en dictionaries erin, zoals een JSON-bestand. **Vakje**: een sleutel met zijn waarde in een document. **Documentdatabase**: een database die documenten bewaart. **Graaf** met **knoop** en **lijn** (in B1.9 heette een lijn een kant; hier zeg je "lijn", want de lijn is zelf een gegeven: "is bevriend met", "las"). Het woord **paradigma** komt pas in H2.2; zeg in deze les "vorm".

Er is geen echte documentdatabase of graafdatabase: alles blijft Python en papier. De klas kent JSON en `json.load` uit C5.6 en `boek["titel"]` en `if sleutel in dictionary` uit D1.16 en D1.17.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. gegevens als document (een dictionary met lijsten en dictionaries erin) en als graaf (een dictionary van lijsten) **opschrijven** (toepassen). Je laat het zien door *Sterrenkijken* als document en een vriendengraaf als dictionary van lijsten op te schrijven;
2. **voorspellen** wat een uitdrukking op een document oplevert, ook als een vakje ontbreekt (toepassen). Je laat het zien door de uitkomst of de foutmelding op het wisbordje te schrijven;
3. bij een vraag de vorm die het eerst past (tabel, document of graaf) **kiezen** en zeggen waarom (analyseren). Je laat het zien door op het exit-ticket de vorm te noemen met een reden.

Waarom dit ertoe doet: wie alleen tabellen kent, perst elk probleem in een tabel. De doelen komen op slide 7, na de ontdekking.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag, dan het overzicht van de unit | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot en met 6 | Drie boeken op kaartjes en in één tabel | Schrijft in tweetallen, telt lege vakjes |
| 0:11 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:12 | Voordoen: het document | 8 en 9 | Een document, hardop, controle 1 | Zegt mee, schrijft een letter op |
| 0:17 | Uitleg: een vakje ontbreekt | 10 en 11 | De lus met `in`, controle 2 | Voorspelt |
| 0:21 | Uitleg: de graaf | 12 tot en met 14 | Tips via vrienden, dan in Python, controle 3 | Volgt de lijnen |
| 0:30 | Uitleg: tabel of graaf | 15 | Het aantal stappen ligt niet vast | Luistert, vult aan |
| 0:32 | Controle 4 | 16 | Welke vorm past? | Schrijft T, D of G |
| 0:34 | Begeleide inoefening | 17 | Opdracht 1, controle 5 | Schrijft een boek als document |
| 0:38 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar zijn slide 12 en 13: 8 minuten, waarin de klas eerst voorspelt en dan de code meeleest.

> **Loopt de les uit?** Sla slide 15 over (de vergelijking met JOIN komt in H2.2 terug) en doe controle 4 mondeling. Kort het zelfstandig werken in tot 5 minuten: iedereen maakt opdracht 3. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** Wat print `leerling["cijfers"][1]["cijfer"]`?

- Goed: C (6.5): index 1 is het tweede element, daarvan het vakje `cijfer`.
- A (7.0): telt vanaf 1. B of D: pakt het vakje `vak`.

Heeft minder dan 80% het goed, ontleed de uitdrukking dan op het bord: eerst `leerling["cijfers"]`, dan `[1]`, dan `["cijfer"]`. Vraag daarna mondeling: "Wat is in een graaf een knoop en wat is een kant?" (B1.9).

**Slide 3, 1 minuut.** Het overzicht van de unit. Zeg: "Aan het eind van deze unit kun je verantwoorden welke vorm van opslag bij een situatie past." Noem de vier lessen: vormen leren (H2.1), kiezen en afwegen (H2.2), een database bouwen (H2.3), een eigen model met verantwoording (H2.4).

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot en met 6 | Een tabel geeft elk ding dezelfde vakjes; een document zijn eigen | Paradigma, echte databases |
| 1 | 8 | Een document is een dictionary met lijsten en dictionaries erin | JSON-regels |
| 2 | 10 | Een vakje kan ontbreken: vraag eerst met `in` | `.get()`, `try` |
| 3 | 12 en 13 | In een graaf zijn de verbindingen het gegeven | Breedte eerst, gewichten |
| 4 | 15 | Bij een graaf ligt het aantal stappen niet vast | Recursieve SQL, kosten (H2.2) |

**Slide 4, 5 minuten, in tweetallen op papier.** Eerst elk boek op een eigen kaartje, met alles wat je weet; daarna alle drie in één tabel. Dit staat niet op het werkblad. Zeg niets over documenten. Helpende vragen: "Waar zet je Lisa Mol?" en "Wat zet je bij Sterrenkijken onder pagina's?"

**Slide 5, 2 minuten.** Laat eerst voorspellen: "Hoeveel vakjes in jullie tabel blijven leeg?" Klik 1: vijf lege vakjes lichten op. Klik 2: dezelfde gegevens op drie kaartjes, zonder lege vakjes. Laat een leerling uitleggen waarom het kaartje geen leeg vakje heeft.

**Slide 6, 1 minuut.** Een leerling zegt de ontdekking in eigen woorden. Geef dan de naam: document. Zegt iemand "dan maak je toch een aparte tabel voor auteurs": "Klopt, zoals in H1.3. Dat kost een tabel en een koppeling. Straks vergelijken we."

**Slide 12, 5 minuten.** Welke boeken moet Sam nog lezen? Laat voorspellen en klik dan: eerst de vrienden van Sam, dan hun boeken. Vraag waarom *Het stille meer* wegvalt (Sam las het zelf).

**Slide 13, 3 minuten.** Zet de tekening van slide 12 naast de twee dictionaries in Python. Lees de code regel voor regel en zeg de waarden hardop.

**Slide 15, 2 minuten.** Zet de lijnen van de graaf tegenover de JOINs uit C5.4: "In een zoekopdracht schrijf je elke stap uit. Bij vrienden van vrienden van vrienden weet je niet vooraf hoeveel stappen het worden."

## Voordoen (hardop denken)

**Slide 8, 4 minuten.** Eén klik per gedachte.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Elk vakje heeft een naam en een waarde. Titel en soort zijn tekst. Dit is de dictionary van D1.16." |
| 2 | "Er zijn twee auteurs. Geen kolom auteur 2: de auteurs zijn zelf een lijst, de waarde van één vakje." |
| 3 | "Pagina's, een getal. Een e-boek heeft dit vakje niet, en dat mag." |
| 4 | "Reviews: een lijst met kleine dictionaries erin. Alles over dit boek staat op één plek." |

Zeg daarna: "Zo staat het ook in `boeken.json`. JSON kennen jullie uit C5.6."

**Slide 10, 3 minuten.** Doe de lus voor met de drie documenten en zeg de waarde van `totaal` hardop:

1. "Heeft dit document het vakje `paginas`? Dat vraag je met `in`."
2. "Het stille meer: ja, totaal wordt 312. Code en koffie: ja, 552. Sterrenkijken: nee, overslaan."
3. "Zonder de `if` ging het bij Sterrenkijken mis."

Haakt iemand af, schrijf dan op het bord een kolom per variabele en laat hem de waarden invullen.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Wat geeft `boek["auteurs"][1]`? | A (Lisa Mol) | 2 | Op het bord: `boek["reviews"][0]["lezer"]` (Noor) |
| 1b | 9 | Mondeling: mag het ene boek een vakje hebben dat een ander boek niet heeft, ja of nee? | Ja (een document brengt zijn eigen vakjes mee) | 1 | Slide 5: drie kaartjes zonder lege vakjes |
| 2 | 11 | Wat gebeurt er als je de `if` weglaat? | B (KeyError bij Sterrenkijken) | 2 | Slide 10: de lus met de hand voor Sterrenkijken |
| 2b | 11 | Mondeling: is een kolom die elke rij moet hebben een vakje, ja of nee? | Nee (een vakje kan ontbreken, een kolom niet) | 2 | Slide 5: de vijf lege vakjes in de tabel |
| 3 | 14 | Wat geeft `gelezen[vrienden["Lotte"][0]]`? | C (`['Sterrenkijken']`) | 1 en 2 | Slide 12, klik 2 en 3; de uitdrukking in twee stappen |
| 3b | 14 | Mondeling: is "is bevriend met" tussen Sam en Noor een lijn, ja of nee? En de tekening van de graaf? | Ja, en nee | 1 | Slide 12: de lijn is zelf een gegeven |
| 4 | 16 | Tabel, document of graaf, bij drie vragen | T, D, G | 3 | Slide 5 en 12 nog een keer |
| 5 | 17 | Schrijf *Tijd voor thee* als document | Een dictionary met titel, soort, `auteurs` als lijst, `paginas`, `jaar` en `reviews` als lijst met één dictionary | 1 | Opdracht 2 samen, vóór het zelfstandig werken |

Wat een fout antwoord betekent:

- Moment 1b, nee: de leerling denkt dat elk document dezelfde vakjes moet hebben. Moment 2b, ja: de leerling ziet een vakje voor een kolom. Moment 3b, omgekeerd: de leerling houdt de tekening voor de lijn.
- Moment 1, B: telt vanaf 1. C: pakt de reviews. D: denkt dat index 1 niet bestaat.
- Moment 2, A: denkt dat de lus zelf weet welk vakje er is. C: denkt dat een ontbrekend vakje 0 is. D: denkt dat Python de fout zelf vermijdt.
- Moment 3, A: stopt na de eerste dictionary. B: leest `gelezen["Lotte"]`. D: ziet niet dat "Milan" een sleutel is in `gelezen`.
- Moment 4: D bij vraag 1 of T bij vraag 3 "omdat het ook kan". Zeg: "Het gaat om de vorm die het makkelijkst past, niet om de enige die het kan."
- Moment 5: een auteur zonder blokhaken, of `reviews` als losse dictionary. Zeg: "Een boek kan meer auteurs en reviews krijgen. Een lijst past bij allebei."

**Slide 17, 4 minuten: werkblad opdracht 1, en controle 5.**

1. Schrijf samen de eerste twee vakjes en zeg hardop: "Titel is tekst, dus aanhalingstekens."
2. Vraag bij `auteurs`: "Tekst of lijst?"
3. Iedereen schrijft de rest zelf en houdt het blad omhoog. Kijk naar blokhaken, aanhalingstekens en komma's.

## Zelfstandig werken

**Slide 18, 8 minuten.** Begin pas als controle 3, 4 en 5 goed gingen. Alles gaat op papier. Vertel:

- Havo: opdracht 2a tot en met 2g en 3a tot en met 3c. Vwo: opdracht 3a tot en met 3c, 4a en 4b.
- De eerste twee minuten werkt iedereen alleen. Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 6.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 2a tot en met 2g | Een document lezen | in de les | niet | 3 |
| 2h | Een regel met een foutmelding herstellen | thuis | niet | |
| 3a tot en met 3c | De graaf van vijf lezers: een begin afmaken, dan tips zoeken | in de les | in de les | 5 |
| 3d | Vriend van een vriend | thuis | thuis | |
| 4a en 4b | Welke vorm past? | niet | in de les | 3 |
| 4c en 4d | Welke vorm past? | niet | thuis | |
| 5 | `leesclub.py` op de computer | thuis (a tot en met d) | thuis | 15 |
| 6 | Een eigen document | extra | extra | |

**Huiswerk.** Havo: opdracht 2h, 3d en 5a tot en met 5d, ongeveer 20 minuten. Vwo: opdracht 3d, 4c, 4d en 5, ongeveer 30 minuten. Zonder computer schrijft de leerling de functies op papier.

Wie bij controle 3, 4 of 5 fout had, maakt eerst met jou opdracht 2. Vraag tijdens het rondlopen: "Wat is je volgende stap?" of "Hoe controleer je dat?"

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten.** Vier vragen op een briefje met naam:

1. Schrijf *Sterrenkijken* op als document. (doel 1)
2. Schrijf de vriendengraaf op: Sam kent Noor en Daan, Noor kent ook Yara. (doel 1)
3. Welke vorm past bij "via via"? Waarom? (doel 3; de graaf)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, `auteurs` zonder lijst … %. Vraag 2 goed … %, lijn maar één kant op … %. Vraag 3: graaf … %, tabel … %, document … %. Heeft minder dan 80% vraag 3 goed, begin H2.2 dan met één extra voorbeeld van een vraag over lijnen.

**Slide 20, 1 minuut.** Geef H2.2 één vraag mee: "Eva Lind verandert haar naam. In de tabel pas je één rij aan. En in de documenten?"

## Differentiatie havo/vwo

- **Havo:** documenten lezen en schrijven, een kleine graaf opschrijven en tips volgen (opdracht 2 en 3). De vorm kiest de klas samen bij controle 4.
- **Vwo:** zelf beredeneren welke vorm past, en waarom een document geen "tabel met één rij" is (opdracht 4). In opdracht 5e een functie over de reviews.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** opdracht 2 samen, en bij opdracht 1 het eerste vakje voorschrijven.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een ding met al zijn gegevens | document | Een dictionary met lijsten en dictionaries erin, zoals een JSON-bestand | `boek` op slide 8 | Een rij in een tabel |
| Een gegeven in een document | vakje | Een sleutel met zijn waarde; het kan ontbreken | `paginas` bij *Code en koffie* | Een kolom die elke rij moet hebben |
| Een gegeven dat twee dingen verbindt | lijn | De verbinding tussen twee knopen, zelf ook een gegeven | "is bevriend met" tussen Sam en Noor | De tekening van de graaf |

| Misconceptie | Herkennen | Herstellen |
| --- | --- | --- |
| Een document is een tabel met één rij | Opdracht 4d | Een cel heeft één waarde; `auteurs` is een lijst |
| Eén element hoeft geen lijst te zijn | `"auteurs": "Mira Vos"` bij controle 5 | Een boek kan een tweede auteur krijgen |
| Een ontbrekend vakje is 0 of leeg | C bij controle 2 | Het vakje bestaat niet; vraag eerst met `in` |
| Een graaf is een tekening | Weet niet hoe hij in Python moet | Slide 13: een dictionary van lijsten per soort lijn |
| Een lijn gaat maar één kant op | Sam en Noor maar één keer (exit-ticket vraag 2) | Opdracht 3a: "Kun je van Sam zijn vrienden vinden?" |
| Documenten en grafen zijn beter dan tabellen | D bij controle 4 "omdat het kan" | Ze zijn beter in andere dingen; afwegen komt in H2.2 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Slide 5 en 12 hebben een animatie. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Wisbordjes en stiften, kladpapier of kaartjes (drie per tweetal), briefjes voor het exit-ticket.
- Voor opdracht 5 (huiswerk): `leesclub.py` en `boeken.json` uit deze map, samen in één map, en Python 3.11 of nieuwer. `KeyError: 'paginas'` is in elke versie van Python 3 gelijk; de tekst van een `JSONDecodeError` (een vergeten komma bij 5b) verschilt per versie.
