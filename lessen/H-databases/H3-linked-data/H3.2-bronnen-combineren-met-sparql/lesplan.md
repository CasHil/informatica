# Lesplan H3.2: Bronnen combineren met SPARQL

| | |
| --- | --- |
| **Code** | H3.2 |
| **Domein** | H Databases, subdomein H3 Linked data (keuzethema, alleen vwo) |
| **Eindtermen** | H3 (data uit verschillende bronnen met elkaar in verband brengen; deze les: met een SPARQL-vraag gegevens uit meer bronnen combineren), met C5 als voorkennis |
| **Niveau** | alleen vwo, met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H3.1 Linked data: gegevens die naar elkaar wijzen |
| **Volgende les** | geen: dit is de laatste les van keuzethema H |
| **Voorkennis** | triple, URI, Turtle (H3.1); `SELECT` en `WHERE` (C5.2); `JOIN ... ON` (C5.4); tabel en primaire sleutel (C5.1) |

**De kern van de les.** Een vraag is een feit met een gat. De klas zoekt eerst met de hand in twee bronnen welke leerlingen bij een club in Utrecht spelen, en merkt dat elke stap het antwoord van de vorige gebruikt. Daarna schrijft de klas zulke vragen als SPARQL-patronen, waarin één variabele de bronnen koppelt.

**Nieuwe woorden.** **SPARQL**: de taal waarmee je vragen stelt aan triples. **Query**: een vraag in SPARQL, met `PREFIX`, `SELECT` en `WHERE`. **Patroon**: een triple waarin een deel een **variabele** is, een naam met een `?` ervoor. Verdieping: `FILTER`, `ORDER BY` en `DISTINCT`. Noem de uitkomst gewoon "tabel".

De klas kent uit H3.1 de triple, het adres met `ex:` en Turtle; uit C5.2 en C5.4 `SELECT`, `WHERE` en `JOIN`. De puntkomma en `owl:sameAs` deed alleen de verdieping van H3.1; de les gebruikt ze niet.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **voorspellen** hoeveel rijen een SPARQL-query met één, twee of drie patronen oplevert (toepassen). Je laat het zien door bij controle 1 en 2 het aantal rijen te noemen en op het exit-ticket de uitkomst van een query te schrijven;
2. een vraag over meer bronnen **schrijven** als patronen met `SELECT` en `WHERE` (toepassen). Je laat het zien door bij controle 5 de patronen voor drie vragen te schrijven en op het exit-ticket één patroon;
3. **uitleggen** hoe een variabele in twee patronen de bronnen koppelt, en waarom de query geen bron hoeft te noemen (begrijpen). Je laat het zien op het exit-ticket, in één zin.

Waarom dit ertoe doet: gemeenten, musea en kennisbanken publiceren gegevens als triples. Met één vraag haal je gegevens uit verschillende bronnen bij elkaar, wat in H1 en H2 niet kon. De doelen komen op slide 6, na de ontdekking.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Een regel Turtle lezen | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot en met 5 | Welke leerlingen spelen in Utrecht? Dan de naam | Zoekt met de hand in tweetallen |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg | 7 en 8 | Het patroon, dan `PREFIX`, `SELECT` en `WHERE` | Voorspelt, schrijft mee |
| 0:19 | Controle 1 | 9 | Hoeveel rijen? | Schrijft een letter op |
| 0:20 | Voordoen | 10 | Twee patronen met één variabele | Voorspelt, zegt mee |
| 0:25 | Controle 2 en 3 | 11 en 12 | Aantal rijen, welke variabele koppelt | Schrijft een letter op |
| 0:27 | Uitleg en controle 4 | 13 en 14 | Drie bronnen, vier patronen | Voorspelt |
| 0:31 | Begeleide inoefening, controle 5 | 15 | Opdracht 1, en de patronen draaien in `sparql.py` | Schrijft patronen op |
| 0:35 | Zelfstandig werken | 16 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 7 en 8: 6 minuten, waarin de klas voorspelt en meeschrijft.

> **Loopt de les uit?** Sla slide 13 en 14 over. Laat opdracht 3c en 4 thuis maken. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Wat zegt `ex:leerling9 ex:speeltBij ex:rijnoord .`?

- Goed: C (leerling9 speelt bij rijnoord).
- A: draait onderwerp en object om.
- B of D: leest het predicaat niet mee.

Vraag daarna mondeling: "Wat deed `SELECT` in SQL, en wat deed `WHERE`?" (C5.2: de kolommen die je wilt zien, en de rijen die je wilt hebben). Dat komt vandaag terug.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot en met 5 | Een vraag is een feit met een gat | Schrijfwijze |
| 1 | 7 | Een patroon is een triple met een variabele; de tabel bevat alle manieren om het gat te vullen | Meer patronen |
| 2 | 8 | De schrijfwijze: `PREFIX`, `SELECT`, `WHERE` | `FILTER`, `ORDER BY`, `DISTINCT` (verdieping) |
| 3 | 10 | Dezelfde variabele in twee patronen koppelt | Een derde patroon |
| 4 | 13 | De query noemt geen bron; de gedeelde adressen doen het werk | `owl:sameAs`, `OPTIONAL`, `UNION` |

**Slide 3, 3 minuten, werkblad opdracht 0a.** In tweetallen op papier: welke leerlingen spelen bij een club in Utrecht? (leerling7 en leerling9.) Zeg nog niets over patronen.

**Slide 4, 4 minuten, werkblad opdracht 0b en 0c.** De namen staan in een andere bron, bij de school: Daan en Yara. Vraag: "Hoe vaak moest je zoeken, en wat nam je mee van de ene stap naar de andere?"

**Slide 5, 1 minuut.** "Een vraag is een feit met een gat. `?club ligtIn utrecht` is een feit waarin de club ontbreekt." Noem nu pas de woorden patroon en variabele.

**Slide 7, 3 minuten.** Laat eerst voorspellen welke feiten op `?club ligtIn utrecht` passen. Klik 1: "Ik loop alle feiten langs. Past het feit, dan komt de waarde van `?club` in de tabel. Rijnoord en domtoren passen; zwaluwen niet, want dat ligt in Houten."

**Slide 8, 3 minuten.** Eén klik per regel, met steeds de tegenhanger uit SQL:

1. "`PREFIX ex:` is de afkorting, zoals `@prefix` in Turtle, maar zonder apenstaartje en zonder punt."
2. "`SELECT`: de variabelen die ik terug wil zien, zoals de kolommen in SQL."
3. "`WHERE`: tussen de accolades staan de patronen, zoals de voorwaarde in SQL. Elk patroon eindigt met een punt."

**Slide 13, 3 minuten.** Drie bronnen, vier patronen. Laat bij elke klik voorspellen welke kolom erbij komt. Een leerling legt uit waarom Mees afvalt. Zeg: "Nergens in de query staat een bron. De gedeelde adressen doen het werk."

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Vraag eerst: "Hoeveel rijen verwacht je?" Stel bij elke klik drie vragen: welk patroon komt nu, welke feiten passen, wat blijft over?

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Dit zijn de twee stappen van de ontdekking, als twee patronen: eerst de clubs in Utrecht, dan de spelers van die clubs." |
| 1 | "Eerste patroon: `?club ligtIn utrecht`. Rijnoord en domtoren passen. Twee rijen." |
| 2 | "Tweede patroon: `?leerling speeltBij ?club`. Bij rijnoord spelen leerling7 en leerling9. Bij domtoren speelt niemand, dus die rij valt weg. Twee rijen." |
| 3 | "`?club` staat op twee plekken. Waar dezelfde variabele staat, moet dezelfde waarde staan. Dat doet hier wat `JOIN ... ON` in SQL deed." |

Haakt iemand af, loop de feiten dan een voor een langs op het bord en zeg bij elk feit "past" of "past niet".

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | `SELECT ?x WHERE { ?x ex:woontIn ex:utrecht . }`: hoeveel rijen? | B (2) | 1 | Slide 7: de feiten met `woontIn` een voor een langs |
| 1b | 9 | Mondeling: is `ex:rijnoord ex:ligtIn ex:utrecht .` een patroon, ja of nee? | Nee (er is geen variabele) | 1 | Slide 5: "Een patroon is een feit met een gat" |
| 2 | 11 | Twee patronen, club in Houten: hoeveel rijen? | A (1) | 1 | Slide 10, klik 2, nu met Houten |
| 2b | 11 | Mondeling: is `ex:leerling7 ex:naam "Daan" .` een query, ja of nee? | Nee (een Turtle-regel, geen vraag) | 1 | Slide 8: `PREFIX`, `SELECT` en `WHERE` horen bij een query |
| 3 | 12 | Welke variabele koppelt de twee patronen? | D (`?club`) | 3 | Slide 10, klik 3 |
| 3b | 12 | Mondeling: is `ex:utrecht` een variabele, ja of nee? En `?club`? | Nee, en ja | 3 | Slide 7: een variabele begint met een vraagteken |
| 4 | 14 | Een vierde bron gebruikt ook `ex:utrecht`. Wat doet de query? | C (passende feiten tellen vanzelf mee) | 3 | Slide 13, klik 3 |
| 5 | 15 | Schrijf de patronen voor drie vragen (opdracht 1) | 1a `?club ex:ligtIn ex:houten .`; 1b erbij `?leerling ex:speeltBij ?club .`; 1c Zwolle, `speeltBij` en `?leerling ex:naam ?naam .` | 2 | Maak opdracht 1 klassikaal af; het zelfstandig werken wordt 3 minuten korter |

Wat een fout antwoord betekent:

- Moment 1b, ja: de leerling ziet elke regel met `ex:` voor een patroon. Moment 2b, ja: de leerling houdt een Turtle-regel voor een vraag. Moment 3b, ja bij `ex:utrecht`: de leerling ziet een vast adres voor een variabele.
- Moment 1, A: vergeet leerling7. C: telt Yara mee, maar Zeist is een andere plaats. D: telt alle leerlingen; een patroon filtert.
- Moment 2, B: telt de club en de speler als twee rijen. C of D: denkt dat het tweede patroon het eerste niet beperkt.
- Moment 3, A: kiest een variabele die maar op één plek staat. B: ziet geen verschil tussen variabele en predicaat. C: kiest een vast adres.
- Moment 4, A of B: denkt nog in tabellen en JOINs. D: gaat uit van de naam in plaats van het adres.
- Moment 5: twee verschillende variabelen voor dezelfde club (`?club` en `?c`), zodat de patronen niet koppelen. Ga terug naar slide 10, klik 3.

**Slide 15, 4 minuten, werkblad opdracht 1.**

1. Schrijf 1a (clubs in Houten) op het bord.
2. Maak 1b samen met de klas: voeg aan 1a het patroon voor de spelers toe. Voer hem uit met `sparql.py` (uitkomst: leerling31).
3. Iedereen schrijft 1c alleen op het wisbordje (controle 5). Voer hem daarna uit (uitkomst: "Mees").

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als controle 4 en 5 goed gingen. Alles gaat op papier. Vertel:

- Basis: opdracht 2 en 3. Verdieping: opdracht 3a, 3b en 4.
- De eerste twee minuten werkt iedereen alleen. Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 5 en 6.

| Opdracht | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- |
| 2 | Voorspel de uitkomst van drie queries | in de les | niet | 3 |
| 3 | Schrijf een query | a, b en c in de les | a en b in de les | 5 / 3 |
| 4 | Drie patronen, `FILTER`, `DISTINCT` | niet | in de les | 7 |
| 5 | Dezelfde vraag in SQL | extra | thuis | 15 |
| 6 | Queries draaien met `sparql.py` | thuis | thuis | 15 |
| 7 | Wikidata | extra | extra | 15 |

**Huiswerk.** Iedereen: opdracht 6, ongeveer 15 minuten, met computer. Verdieping ook opdracht 5, ongeveer 15 minuten. Wie opdracht 3 of 4 niet af had, maakt die eerst.

Wie bij controle 4 of 5 fout had, maakt eerst met jou opdracht 2. Vraag tijdens het rondlopen: "Wat is je volgende stap?" of "Hoe controleer je dat?"

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje met naam:

1. Schrijf het patroon: welke leerlingen wonen in Zeist? (doel 2; `?leerling ex:woontIn ex:zeist .`)
2. Wat levert `?l ex:speeltBij ?c . ?c ex:ligtIn ex:zwolle .` op met `SELECT ?c`? (doel 1; ijsselstreek)
3. Welke variabele koppelt, en waarom werkt dat? (doel 3; `?c`: dezelfde waarde op twee plekken, en beide bronnen gebruiken hetzelfde adres)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Er komt geen les meer in thema H. Heeft minder dan 80% vraag 3 goed, herhaal slide 10, klik 3 dan als je het werkblad terugbespreekt.

**Slide 18, 1 minuut.** Afsluiting van de unit.

## Differentiatie havo/vwo

- **Havo:** volgt deze les niet; thema H eindigt voor havo bij H2.4.
- **Vwo basis:** opdracht 2 en 3: queries voorspellen en schrijven met één tot drie patronen.
- **Vwo verdieping:** opdracht 3a, 3b en 4: dezelfde variabele in drie patronen, `FILTER`, `ORDER BY` en `DISTINCT`. Thuis het verband met `JOIN` in SQL (opdracht 5).
- **Sneller klaar:** opdracht 6 en 7.
- **Meer steun nodig:** opdracht 1 klassikaal, daarna opdracht 2a en 2b.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een triple met een gat | patroon | Een triple waarin een deel een variabele is | `?club ex:ligtIn ex:utrecht .` | `ex:rijnoord ex:ligtIn ex:utrecht .` |
| Het gat | variabele | Een naam met een vraagteken die voor een waarde staat | `?club` | `ex:utrecht` |
| Een vraag in SPARQL | query | `SELECT` en `WHERE` met een of meer patronen | `SELECT ?club WHERE { ?club ex:ligtIn ex:utrecht . }` | Een Turtle-regel |

| Misconceptie | Herkennen | Herstellen |
| --- | --- | --- |
| Twee verschillende variabelen koppelen ook | `?club` en `?c` voor dezelfde club | Slide 10, klik 3: dezelfde variabele koppelt |
| `PREFIX` schrijf je als `@prefix` | `@prefix ... .` in een query | Slide 8, klik 1: in SPARQL geen apenstaartje en geen punt |
| De query moet de bron noemen | A bij controle 4 | Slide 13: de adressen doen het werk |
| Een query geeft alles met die naam | D bij controle 1 | Een patroon filtert op de vaste delen (slide 7) |
| De uitkomst wordt opgeslagen | Vraagt waar de uitkomst "staat" | De tabel is het antwoord; er wordt niets opgeslagen |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Slide 7, 10 en 13 hebben een animatie. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- In één map op de computer van de docent, en voor opdracht 5 en 6 ook bij de leerlingen: `sparql.py`, `school.ttl`, `club.ttl`, `gemeente.ttl`, `vraag.rq` en `naar_sql.py`. Alles werkt offline met Python 3.11 of nieuwer, zonder iets te installeren.
- `sparql.py` is een kleine SPARQL-machine voor de les. Het kent `PREFIX`, `SELECT` (ook `DISTINCT` en `*`), patronen, `FILTER` met één vergelijking, `ORDER BY` en `LIMIT`; geen `OPTIONAL`, `UNION` of `GROUP BY`. De foutmeldingen wijken af van echte SPARQL-machines.
- Opdracht 7 gebruikt Wikidata en is niet offline te controleren. Probeer de query zelf voordat je hem uitdeelt.
- Bron: W3C, SPARQL 1.1 Query Language (2013).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
