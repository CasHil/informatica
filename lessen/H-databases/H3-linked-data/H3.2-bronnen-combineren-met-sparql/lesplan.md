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

**Aanname:** de klas heeft H3.1 gehad: triple (onderwerp, predicaat, object), een eigen adres voor elk ding (URI, hier met `ex:` als afkorting), waarden tussen aanhalingstekens, Turtle met `@prefix`. Ook `owl:sameAs` en de puntkomma zijn alleen in H3.1 verdieping. In de les gebruik ik die twee niet; ik noem `owl:sameAs` hooguit bij controle 4. Over H2.2 tot en met H2.4 neem ik niets aan.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **voorspellen** hoeveel rijen een SPARQL-query met één, twee of drie patronen oplevert (toepassen). Je laat het zien door op een wisbordje het aantal rijen te noemen (moment 1 en 2) en bij het exit-ticket de uitkomst van een query te schrijven;
2. een vraag over gegevens uit meer bronnen **schrijven** als SPARQL-patronen met `SELECT` en `WHERE` (toepassen). Je laat het zien door voor drie vragen de patronen op een wisbordje te schrijven (moment 5) en bij het exit-ticket één patroon op te schrijven;
3. **uitleggen** hoe een variabele die in twee patronen staat de bronnen koppelt, en waarom de query geen bron hoeft te noemen (begrijpen). Je laat het zien door in één zin op te schrijven welke variabele koppelt en waarom dat werkt (exit-ticket 3).

Waarom dit ertoe doet: gemeenten, musea en kennisbanken publiceren gegevens als triples. Met één vraag haal je gegevens uit verschillende bronnen bij elkaar, zonder dat iemand ze eerst in één tabel stopt. Dat is wat H1 en H2 niet konden: daar stond alles in één database.

De doelen komen op slide 6, na de ontdekking. De leerlingen zoeken eerst met de hand in twee bronnen en ontdekken dat een vraag een feit met een gat is, voordat ze het woord patroon of variabele krijgen. De doelen-slide toont per doel het werkwoord en het criterium.

Woorden in deze les (de tabel `Begrippen` bij de misconcepties noemt de vaste termen): **SPARQL** (de taal waarmee je vragen stelt aan triples), **patroon** (een triple waarin een deel een variabele is), **variabele** (begint met `?`, het gat), **query** (een vraag in SPARQL), `PREFIX`, `SELECT`, `WHERE`. Verdieping: `FILTER`, `ORDER BY`, `DISTINCT`. Ik zeg "tabel" voor de uitkomst, niet "resultaatverzameling".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Een regel Turtle lezen, wisbordjes | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4, 5 | Twee bronnen, de vraag "welke leerlingen spelen in Utrecht?", daarna de naam | Zoekt met de hand in tweetallen, zegt zijn volgorde |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 7 | Het patroon met een variabele, klas voorspelt | Voorspelt de tabel |
| 0:16 | Uitleg stap 2 | 8 | `PREFIX`, `SELECT`, `WHERE` naast SQL | Schrijft mee |
| 0:19 | Controle 1 | 9 | Wisbordvraag | Schrijft, steekt op |
| 0:20 | Uitleg stap 3 en voordoen | 10 | Twee patronen met één variabele | Voorspelt, zegt de zinnen mee |
| 0:25 | Controle 2 en 3 | 11, 12 | Twee wisbordvragen | Schrijft, steekt op |
| 0:27 | Uitleg stap 4 | 13 | Drie bronnen, vier patronen | Voorspelt welke bron waar |
| 0:30 | Controle 4 | 14 | Wisbordvraag | Schrijft, steekt op |
| 0:31 | Begeleide inoefening, controle 5 | 15 | Patronen schrijven, draait ze in `sparql.py` | Schrijft patronen op het wisbordje |
| 0:35 | Zelfstandig werken | 16 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket | Vult briefje in |

Tijden: 4 + 8 + 1 + 3 + 3 + 1 + 5 + 1 + 1 + 3 + 1 + 4 + 10 + 5 = 50 minuten.

Het langste stuk uitleg achter elkaar is slide 7 en 8 samen (0:13 tot 0:19): 6 minuten, met een voorspelling en meeschrijven van de klas. Daarna volgt controle 1.

Loopt de les uit: sla stap 4 (slide 13 en 14) over en gebruik de bronnen als verdieping bij de begeleide inoefening; kort het zelfstandig werken in (opdracht 3c en 4 worden huiswerk). Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit H3.1: wat zegt de regel `ex:leerling9 ex:speeltBij ex:rijnoord .`? Iedereen schrijft een letter, op mijn teken tegelijk omhoog.

- Goed antwoord: C (leerling9 speelt bij rijnoord).
- Wie A kiest, draait onderwerp en object om.
- Wie B of D kiest, leest het predicaat niet mee.
- Daarna mondeling uit C5.2 (een eerdere unit): "Wat deed `SELECT`, wat deed `WHERE`?" (kolommen die je wilt zien; de rijen die je wilt hebben.) Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het antwoord in eigen woorden herhalen. Dat komt vandaag terug in SPARQL.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een vraag is een feit met een gat (zelf ontdekt) | Geen schrijfwijze |
| 1 | 7 | Een patroon is een triple met een variabele; de tabel bevat alle manieren om het gat te vullen | Geen schrijfwijze, één patroon |
| 2 | 8 | De schrijfwijze: `PREFIX`, `SELECT`, `WHERE` met patronen | `FILTER`, `ORDER BY`, `DISTINCT` (verdieping) |
| 3 | 10 | Dezelfde variabele in twee patronen koppelt | Geen derde patroon, geen bronnen |
| 4 | 13 | De query noemt geen bron; de gedeelde adressen doen het werk | Geen `owl:sameAs`, geen OPTIONAL of UNION |

**Ontdekken (slide 3, 4 en 5, 8 minuten).**

1. Slide 3: een deel van de clubgegevens (zes regels). Vraag: welke leerlingen spelen bij een club in Utrecht? In tweetallen, drie minuten, op papier (werkblad opdracht 0a). Antwoord: leerling7 en leerling9.
2. Slide 4: de namen staan in een andere bron, bij de school. Hoe heten ze? (Daan en Yara.) Vraag: hoeveel keer moest je zoeken en wat gebruikte je van de vorige keer?
3. Slide 5: "Een vraag is een feit met een gat." Ik zeg: "`?club ligtIn utrecht` is een feit waar de club ontbreekt." Dan pas de woorden patroon en variabele.

**Verbinding:** op slide 8 zeg ik bij elk onderdeel de SQL-tegenhanger uit C5.2 (`SELECT` en `WHERE`), en op slide 10 zet ik de gedeelde variabele naast de `JOIN ... ON` uit C5.4 (van SQL naar SPARQL).

**Demo's (slide 7, 10 en 13).** De klas voorspelt voor elke klik. Op slide 7 let ze op welke feiten op het patroon passen en wat er per feit in de tabel komt; een leerling verklaart waarom zwaluwen niet past. Op slide 10 let ze op de kolom `?club` en de twee patronen; een leerling verklaart waarom domtoren wegvalt. Op slide 13 let ze op welke kolom bij elke klik erbij komt; een leerling verklaart waarom Mees afvalt.

Ik zeg tot slide 5 niets over patronen. Vragen die helpen: "In welke volgorde zocht je?", "Wat nam je mee van de ene stap naar de andere?"

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Voor de klik vraag ik: "Hoeveel rijen verwacht je?" Eén klik per denkstap, ik zeg bij elke klik de drie zinnen: "Welk patroon komt nu? Welke feiten passen? Wat blijft over?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Dit zijn de twee stappen van de ontdekking, als twee patronen. Eerst de clubs in Utrecht, dan de spelers van die clubs. Wat verwacht je?" |
| 1 | "Eerste patroon: ?club ligtIn utrecht. Twee clubs passen, rijnoord en domtoren. De tabel heeft twee rijen." |
| 2 | "Tweede patroon: ?leerling speeltBij ?club. Ik pak de rij met rijnoord en zoek wie bij rijnoord speelt: leerling7 en leerling9. Bij domtoren speelt niemand, dus die rij valt weg. Twee rijen." |
| 3 | "Kijk naar de twee patronen: ?club staat op twee plekken. Dat is de draad. Waar dezelfde variabele staat, moet dezelfde waarde staan. Geen JOIN, geen ON: dezelfde variabele." |

**Slide 7, 3 minuten.** Voor de klik laat ik de klas voorspellen welke feiten op `?club ligtIn utrecht` passen. Klik 1: "Ik loop alle feiten langs. Past het feit? Dan zet ik de waarde van ?club in de tabel. Rijnoord past, domtoren past, zwaluwen niet, want dat ligt in Houten."

**Slide 8, 3 minuten.** Eén klik per onderdeel: regel 1 "PREFIX ex: is de afkorting, zoals @prefix in Turtle. Maar in SPARQL staat er geen apenstaartje voor en geen punt achter." Regel 2: "SELECT: welke variabelen wil ik terug zien, zoals de kolommen in SQL." Regel 3 tot 5: "WHERE: tussen de accolades staan de patronen, zoals de voorwaarde in SQL." Regel 4: "Het patroon, zoals je het net zag. Het sluit af met een punt."

Bij de code (slide 8 en 10) loop ik de query regel voor regel na en noem ik de waarden hardop. Haken leerlingen af (controle 1 of 2 valt tegen), dan loop ik de feiten een voor een langs op het bord en zeg ik bij elk feit "past" of "past niet".

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | `SELECT ?x WHERE { ?x ex:woontIn ex:utrecht . }` met vier regels: hoeveel rijen? | B (2) | 1 | Slide 7, de feiten met `woontIn` een voor een langs |
| 2 | 11 | Twee patronen, club in Houten: hoeveel rijen? | A (1) | 1 | Slide 10 klik 2 nog eens, nu met Houten |
| 3 | 12 | Welke variabele koppelt de twee patronen? | D (`?club`) | 3 | Slide 10 klik 3 |
| 4 | 14 | Een vierde bron gebruikt ook `ex:utrecht`: wat doet de query? | C (passende feiten tellen vanzelf mee) | 3 | Slide 13 klik 3 nog eens |
| 5 | 15 | Schrijf de patronen voor drie vragen | patronen zoals in de antwoorden | 2 | Opdracht 1 klassikaal afmaken (3 minuten), zelfstandig werken 3 minuten korter |

Wat de foute antwoorden betekenen:

- Moment 1, A: vergeet leerling7 of telt alleen Sam. C: telt Yara mee (Zeist is een andere plaats). D: telt alle leerlingen; een patroon filtert.
- Moment 2, B: telt de club en de speler als twee rijen (zwaluwen en leerling31). C of D: telt alle spelers (er spelen er vier ergens); het tweede patroon beperkt het eerste niet.
- Moment 3, A: kiest de variabele die maar op één plek staat. B: ziet geen verschil tussen variabele en predicaat. C: kiest een vast adres, geen koppeling.
- Moment 4, A of B: denkt nog in tabellen en JOINs. D: gaat uit van de naam in plaats van het adres.
- Moment 5: twee verschillende variabelen voor dezelfde club (`?club` en `?c`): de patronen koppelen niet. Terug naar slide 10, klik 3.

**Begeleide inoefening (slide 15, 4 minuten), werkblad opdracht 1.** Ik doe 1 (clubs in Houten) op het bord. Wij doen 2 (wie speelt bij een club in Houten): samen twee patronen; dan draai ik hem in de terminal (`python3 sparql.py vraag.rq school.ttl club.ttl gemeente.ttl`, uitkomst: leerling31). Jij doet 3 (namen van spelers van clubs in Zwolle) alleen op het wisbordje, daarna ook in de terminal (uitkomst: "Mees").

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als moment 4 en 5 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1 klassikaal en kort het zelfstandig werken in.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: basis opdracht 2 en 3; verdieping opdracht 3 en 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat je niet afkrijgt, en opdracht 5 en 6, doe je thuis.
- Klaar: opdracht 5 en 6.

| Opdracht | Soort | Inhoud | Basisroute | Verdiepingsroute | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Voorspel de rijen van drie queries | in de les | overslaan | 3 |
| 3 | synthese | Een vraag schrijven (a, b, c) | in de les | a en b in de les | 5 / 3 |
| 4 | verdieping | Dezelfde variabele in drie patronen, `FILTER`, `DISTINCT` | niet | in de les | 7 |
| 5 | verdieping | Dezelfde vraag in SQL met `JOIN` | huiswerk (extra) | huiswerk | 15 |
| 6 | vastzetting | `sparql.py` zelf draaien | huiswerk | huiswerk | 15 |
| 7 | verdieping | Wikidata (extra) | extra | extra | 15 |

Basis: 3 + 5 = 8 minuten, twee minuten buffer. Verdieping: 3 + 7 = 10 minuten. Huiswerk: opdracht 6 (ongeveer 15 minuten, computer); verdieping ook opdracht 5 (ongeveer 15 minuten). Wie 4 niet afkreeg, maakt die thuis af (ongeveer 5 minuten). Opdracht 0 tot en met 4 gaan op papier, dus er is geen opstarttijd. Wie bij moment 4 of 5 fout had, werkt de eerste minuten met mij aan de makkelijkste opdracht (opdracht 2) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Wat is je volgende stap?", bij 4 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten, slide 18 de afsluiting.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf het patroon: welke leerlingen wonen in Zeist? (doel 2; antwoord: `?leerling ex:woontIn ex:zeist .`)
2. Wat levert `?l ex:speeltBij ?c . ?c ex:ligtIn ex:zwolle .` op met `SELECT ?c`? (doel 1; antwoord: ijsselstreek)
3. Welke variabele koppelt, en waarom werkt dat? (doel 3; antwoord: `?c`, dezelfde waarde op twee plekken, en beide bronnen gebruiken hetzelfde adres)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Er is geen les na deze in thema H. Is minder dan 80% goed bij vraag 3, dan herhaal ik slide 10 klik 3 bij het inleveren van het werkblad.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over (thema H eindigt voor havo bij H2.4).
- **Vwo basis:** opdracht 2 en 3: queries voorspellen en schrijven met één tot drie patronen.
- **Vwo verdieping:** opdracht 3a en b, daarna 4: dezelfde variabele in drie patronen (wonen en spelen in dezelfde plaats), `FILTER`, `ORDER BY` en `DISTINCT`; thuis het verband met `JOIN` in SQL (opdracht 5).
- **Sneller klaar:** opdracht 6 en 7. **Meer steun nodig:** opdracht 1 klassikaal, daarna opdracht 2a en b.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een triple met een gat | patroon | Een triple waarin een deel een variabele is | `?club ex:ligtIn ex:utrecht .` | `ex:rijnoord ex:ligtIn ex:utrecht .` |
| Het gat | variabele | Een naam met een vraagteken die voor een waarde staat | `?club` | `ex:utrecht` |
| Een vraag in SPARQL | query | `SELECT` en `WHERE` met een of meer patronen | `SELECT ?club WHERE { ?club ex:ligtIn ex:utrecht . }` | Een Turtle-regel |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Twee verschillende variabelen koppelen ook | `?club` en `?c` voor dezelfde club | Op slide 10 de klas laten voorspellen en de variabele laten aanwijzen | Slide 10 klik 3: dezelfde variabele is de draad | Hypothese |
| `PREFIX` schrijf je als `@prefix` | `@prefix ... .` in een query | Op slide 8 klik 1 het verschil met Turtle zeggen | Slide 8 klik 1: in SPARQL geen apenstaartje en geen punt | Hypothese |
| De query moet de bron noemen | Antwoord A bij moment 4 | Op slide 13 zeggen dat in de query nergens een bron staat | Slide 13: de adressen doen het werk | Hypothese |
| Een query geeft alle gegevens met die naam | Antwoord D bij moment 1 | Eerst laten voorspellen welke feiten passen (slide 7) | Een patroon filtert op de vaste delen | Hypothese |
| Het resultaat is een nieuwe tabel in de database | Vraagt waar de uitkomst "staat" | Zeggen dat de tabel het antwoord is | De tabel is het antwoord, niets wordt opgeslagen | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- H3.2` vanuit `tooling/projects/informatica`). Slide 7, 10 en 13 hangen aan het kliknummer (component `PatroonSpoor`), dus voor- en achteruit klikken en springen werken.
- [Werkblad](werkblad.md) en [antwoorden](antwoorden.md).
- `sparql.py` (de SPARQL-machine voor in de les, dient doel 1 en 2: de uitkomst van de klas nacontroleren, alleen de standaardbibliotheek, werkt offline), de bronnen `school.ttl`, `club.ttl`, `gemeente.ttl`, de voorbeeldvraag `vraag.rq` en `naar_sql.py` (zet de bronnen om naar SQLite voor opdracht 5). Zet alles in één map op de computer van de docent (en op die van de leerlingen voor opdracht 6).
- `sparql.py` kan: `PREFIX`, `SELECT` (ook `DISTINCT` en `*`), patronen met een punt ertussen, `FILTER (?x > 5)` met één vergelijking, `ORDER BY`, `LIMIT`. Het kan niet: `OPTIONAL`, `UNION`, `GROUP BY`, talen bij teksten. De foutmeldingen zijn van `sparql.py` zelf en wijken af van echte SPARQL-machines. Gedraaid met Python 3.11, 3.12 en 3.13 (zelfde uitkomsten); er is niets in gebruikt dat nieuwer is dan Python 3.8. Er staan geen Python-foutmeldingen op de slides, dus de lesplan-regel over oudere versies is niet nodig.
- `sparql.py` is een eigen, kleine machine (geen `rdflib` nodig). De nagekeken queries uit de antwoorden (opdracht 0, 1, 2, 3, 4 en de slides) geven met `rdflib` dezelfde rijen; de drie `.ttl`-bestanden zijn geldige Turtle.
- De componenten `PatroonSpoor.vue`, `rekenen.ts` en `data.ts` staan in `components/`; `data.ts` is gemaakt uit de `.ttl`-bestanden. Wijzig je een bestand, maak `data.ts` dan opnieuw (de rijen volgen de volgorde school, club, gemeente).
- Bron voor het idee en de naam: W3C, SPARQL 1.1 Query Language (2013). Opdracht 7 (Wikidata, de nummers Q146 en P31) is niet offline te controleren: probeer de query zelf voor je hem uitdeelt, want Wikidata verandert.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Doel: controle van begrip bij alle vijf momenten (doel 1 tot en met 3).
