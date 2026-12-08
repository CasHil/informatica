# Lesplan N1.3: Kwetsbaarheden in software

| | |
| --- | --- |
| **Code** | N1.3 |
| **Domein** | N Security (keuzethema), subdomein N1 Risicoanalyse |
| **Eindtermen** | N1 (risico's, bedreigingen en kwetsbaarheden analyseren, technisch en menselijk: hier de technische kant, kwetsbaarheden in software), D2 (programmacode lezen en aanpassen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N1.2 Vertrouwelijk, kloppend, beschikbaar |
| **Volgende les** | N1.4 Kwetsbaarheden in mensen (titel in curriculum.md) |
| **Voorkennis** | kwetsbaarheid, bedreiging en aanvaller (N1.1); de drie eigenschappen en wat uitval kost (N1.2, E2.1); `type()` en `int()` (D1.3); `in` bij een dictionary, `KeyError` en `if naam in ...` (D1.16); een bibliotheek importeren (D1.21); een tekst als rij tekens met `for` en `lower()` (D1.15), `or` (D1.6), een `for`-lus over een lijst (D1.14), een lijst en een dictionary samen gebruiken (D1.13, D1.16); gewoon, rand en ongeldig testgeval en `assert` (D2.3); bewust niet nodig: de lus over een dictionary (voor havo geen leerstof, D1.16) updates als maatregel (E2.3) |

**Aansluiting.** E2.1 gaf de bedreiging "misbruik van een fout" in de toepassingslaag, zonder te zeggen hoe zo'n fout ontstaat. N1.1 gaf het woord kwetsbaarheid. Deze les laat zien waar in code een kwetsbaarheid zit: op de plek waar een programma iets van buiten aanneemt zonder te kijken wat het is. Dat is de lijn door de les: **invoer is alles wat van buiten komt, en van buiten is nooit te vertrouwen.** De ongeldige testgevallen van D2.3 zijn hier de ingang: wie zijn code test met ongeldige invoer, doet wat een aanvaller zou doen, maar dan als maker.

**Defensief en klein.** Alle code is een klein, verzonnen programma voor de eigen computer: een kantine-bestelling (de kantine-app uit N1.1), een profielregel, een lijst bibliotheken. Er is geen echt systeem, geen echte site en geen stappenplan om iets te openen. De injectie-opdracht werkt in een speelgoedformaat (een tekst met een puntkomma) en is dus niet te gebruiken tegen een echt systeem. Zegt een leerling "dan probeer ik dit op de website van school", dan zeg ik: "Dat is niet de opdracht, en zonder toestemming is het strafbaar. Wel kun je een zwakke plek melden." De wettelijke grond staat onder Materiaal. De zwakke plekken in deze les repareren leerlingen zelf.

**Wat bewust weg is.** Echte injectie in databases en webpagina's (de bekende vormen) en hoe je ze uitbuit; geheugenfouten; exploits; hoe je een bibliotheek aanvalt. Het woord injectie krijgt één naam op slide 12; wie het keuzethema databases volgt, ziet het daar uitgebreid.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een klein Python-programma een invoer **noemen** die het breekt of laat doen wat de maker niet bedoelde, en zeggen welke eigenschap (geheim, kloppend, bereikbaar) daardoor geraakt wordt (toepassen). Je laat het zien door bij de korting op het wisbordje zo'n invoer te noemen en bij `half` in het exit-ticket;
2. een invoercontrole **schrijven** (type, bereik, toegestane tekens) en testen met gewone, rand- en ongeldige invoer (toepassen). Je laat het zien door bij de korting op het wisbordje de controle te schrijven en door in opdracht 4b de tests te schrijven;
3. **uitleggen** dat invoer nooit als opdracht mag worden gelezen (injectie) en dat een bibliotheek met een bekende zwakke plek bijgewerkt moet worden (begrijpen). Je laat het zien door injectie in één zin uit te leggen en bij moment 4 voor updaten te kiezen.

Waarom dit ertoe doet: de meeste kwetsbaarheden in software zijn geen slimme trucs, maar plekken waar een maker niet bedacht wat er kon binnenkomen. Wie dat leert zien, schrijft veiligere code en kan code van anderen beoordelen.

De doelen komen op slide 6, na de ontdekking. Dat is bewust: de klas heeft dan zelf gezien dat -3 het programma breekt, en doel 1 zou dat verklappen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 3 | Voorkennis activeren | 2 | Ophaalvraag over testgevallen (controle 1) | Schrijft een letter, steekt op |
| 0:03 | 8 | Ontdekken | 3, 4, 5 | De bestelfunctie, voorspelrij | Voorspelt in tweetallen wat bestel() geeft, ziet het saldo omhoog gaan |
| 0:11 | 1 | Leerdoelen | 6 | Noemt de drie doelen en het waarom | Luistert |
| 0:12 | 5 | Uitleg stap 1 | 7, 8, 9 | Invoercontrole, dezelfde invoer met en zonder (controle 2) | Voorspelt, schrijft, steekt op |
| 0:17 | 6 | Uitleg stap 2 | 10, 11, 12, 13 | Profielregel, injectie, wisbordvraag (controle 3) | Voorspelt, schrijft, steekt op |
| 0:23 | 4 | Uitleg stap 3 | 14, 15 | Een bibliotheek met een bekende zwakke plek (controle 4) | Voorspelt de uitvoer, schrijft, steekt op |
| 0:27 | 4 | Voordoen | 16 | Denkt hardop met drie vragen bij andermans code | Zegt de uitkomst voor |
| 0:31 | 5 | Begeleide inoefening | 17 | Ik doe, wij doen, jij doet met een kortingsfunctie (controle 5) | Werkblad opdracht 1, wisbordje |
| 0:36 | 10 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | 4 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 + 8 + 1 + 5 + 6 + 4 + 4 + 5 + 10 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 16: 4 minuten, waarin de klas vanaf klik 2 de uitkomst eerst zegt.

**Loopt de les uit:** laat stap 3 (slide 14 en 15) vervallen en maak er een opdracht bij het zelfstandig werken van (werkblad opdracht 6, tweede deel); doel 3 wordt dan alleen voor injectie gecontroleerd. Kort daarna het zelfstandig werken in tot opdracht 2. Het exit-ticket gaat nooit weg.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Je test een functie die 1 tot en met 10 broodjes accepteert met -3. Welke soort testgeval is dat? Iedereen schrijft een letter en steekt op mijn teken tegelijk op.

- Goed antwoord: C, een ongeldig geval (D2.3).
- Wie B kiest (randgeval), verwart "raar" met "grens". Vraag: "Is -3 een grens of ver daarbuiten?"
- Wie A kiest (gewoon): een gewoon geval valt binnen de eis.
- Mondelinge ophaalvraag uit D1.16, een traceervraag: bij `cijfers = {"Sam": 7.5, "Noor": 8.1}` vraag ik "Wat geeft `cijfers["Noor"]`?" (8.1). Ik stel hem als eerste, wacht drie seconden en kies een leerling met een naamstokje; een tweede leerling zegt in eigen woorden wat er tussen de haken staat. Wie het niet weet, is nog niet klaar voor de code van vandaag: ik loop `cijfers["Sam"]` dan op het bord na. De wisbordvraag over testgevallen (D2.3) blijft daarna staan.
- Overgang: "Bij testen zoek jij zelf de ongeldige invoer. Vandaag: wat als iemand anders hem zoekt?"

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een programma doet precies wat er staat, ook met invoer die de maker niet bedacht (zelf ontdekt) | Nog geen naam |
| 1 | 7, 8, 9 | Een invoercontrole voor je rekent: type en bereik | Foutmeldingen netjes tonen, try en except |
| 2 | 10, 11, 12, 13 | Gegevens die als opdracht worden gelezen heten injectie; laat alleen toegestane tekens toe (`in` op tekst is een klein hulpmiddel, geen eigen stap) | Echte injectie in databases of webpagina's |
| 3 | 14, 15 | De zwakke plek kan in andermans code zitten: bekende kwetsbaarheden en updates | Hoe je een lijst bekende zwakke plekken zoekt of leest |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, 4 minuten (3 minuten tweetallen, 1 minuut voor lezen en nagaan): de kantine-app uit N1.1. Een broodje kost 2,50, de functie rekent het bedrag uit en het saldo gaat eraf. In tweetallen voorspellen de leerlingen op papier wat `bestel(...)` geeft voor 2, voor 0, voor -3, voor 1000 en voor het woord "2" (werkblad opdracht 0). Ik loop rond en kijk wie bij -3 stilvalt.
2. Slide 4, 3 minuten: de uitkomsten, per rij eerst voorspellen, dan klikken. Bij -3 is het moment: saldo - (-7,5) is 17,5. Het saldo gaat omhoog.
3. Slide 5, 1 minuut: een leerling zegt de ontdekking in eigen woorden: "het programma doet precies wat er staat, maar de maker bedacht niet dat iemand -3 zou typen". Pas daarna de naam: het programma vertrouwt zijn invoer.

De klas let bij slide 4 op wat het saldo doet bij elke invoer; na de klik bij -3 verklaart een leerling waarom het saldo omhoog gaat.

**Controle (slide 7 en 8, 5 minuten).** Bij slide 8 voorspelt de klas eerst per invoer wat de controle doet. Ze let op de gele cellen die verdwijnen; een leerling verklaart waarom 2.5 broodjes wordt afgewezen. Bij slide 11 let de klas op de puntkomma in de naam; een leerling verklaart hoe de naam een opdracht werd.

**Verbinding:** op slide 8 zeg ik dat dezelfde invoer als op slide 4 nu met controle terugkomt (twee weergaven van hetzelfde: zonder en met controle), en dat de controle de eis van D2.3 is, nu in code.

Vragen die helpen: "Wie heeft de fout gemaakt, de gebruiker of de maker?" "Wat zou een aanvaller hier willen?" (saldo omhoog, het programma stilleggen).

## Voordoen (hardop denken)

**Slide 16, 4 minuten.** De code staat op de slide (4 regels): `cijfers = {"Sam": 7.5, "Noor": 8.1}`, `def cijfer_van(naam): return cijfers[naam]`. Ik stel steeds dezelfde drie vragen: waar komt invoer binnen, wat neemt de code aan, wat gebeurt er als dat niet klopt.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Invoer komt binnen bij naam. De code neemt aan dat de naam in de dictionary staat." |
| 1 | "Sam staat erin. 7.5. Goed." |
| 2 | "Daan staat er niet in. KeyError, het programma stopt. Wat raakt dat? Beschikbaarheid: het hele programma valt om voor iedereen." |
| 3 | "En de lege naam? Ook een KeyError. Wie leeg intypt, kan het programma stilleggen." |

Ik loop de code regel voor regel na en zeg de waarden hardop: "naam is Sam. `cijfers` heeft de sleutel Sam, dus 7.5." Bij Daan: "naam is Daan. Die sleutel staat er niet in, dus KeyError." Op slide 7 doe ik hetzelfde met `bestel_veilig(-3)`: "aantal is -3, het type klopt, maar -3 is kleiner dan 1, dus de functie geeft de melding terug." Haken leerlingen af, dan ga ik terug naar slide 3 (`bestel(2)`) en loop ik die code eerst nog een keer na.

Daarna de reparatie, hardop: "Ik controleer eerst: `if naam in cijfers`. Zo niet, dan geef ik een nette melding terug en het programma draait door." Vanaf klik 2 laat ik de klas de uitkomst eerst zeggen.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Je test met -3 broodjes: wat voor testgeval? | C, ongeldig | voorkennis | De drie soorten op het bord met een getal erbij |
| 2 | 9 | Welke leeftijd wijst een goede controle af (0 tot en met 120)? | B (-4) | 2 | De eis op het bord en per getal ja of nee |
| 3 | 13 | Welke controle voorkomt injectie bij de naam? | A, alleen letters toestaan | 3 | Slide 11, derde rij: welk teken maakte de opdracht mogelijk? |
| 4 | 15 | Een bibliotheek heeft een bekende zwakke plek: wat eerst? | D, updaten | 3 | Terug naar de dictionary: welke versie is de zwakke? |
| 5 | 17 | Korting: één invoer die breekt en de controle ervoor | zie hieronder | 1 en 2 | Opdracht 1b samen doen |

**Begeleide inoefening (slide 17, 5 minuten), werkblad opdracht 1.** Een verzonnen webshop met `korting(prijs, percentage)`.

- Ik doe: `korting(40, 25)` geeft 30.0, dat werkt. Dan mijn drie vragen: invoer komt binnen bij prijs en percentage; de code neemt aan dat het percentage tussen 0 en 100 ligt; anders wordt de prijs negatief (`korting(40, 150)` is -20.0) of hoger (`korting(40, -50)` is 60.0).
- Wij doen: de controle erbij, de klas zegt voor: `if percentage < 0 or percentage > 100: return "ongeldig"`.
- Jij doet: op het wisbordje één andere invoer die ook breekt en de controle ervoor (controle 5). Goed: een negatieve prijs (`korting(-40, 25)` is -30.0); een tekst als prijs of percentage (TypeError). Fout: "een groot getal" zonder te zeggen wat er breekt.

Wat de foute antwoorden betekenen:

- Moment 2, antwoord C of D (120 of 0): de leerling ziet de rand als fout. Terug naar D2.3: randgevallen horen erbij. Antwoord A: de leerling leest "afwijzen" verkeerd.
- Moment 3, antwoord B (het scherm mooier): de leerling denkt aan het uiterlijk. Antwoord C of D: de lengte of hoofdletters veranderen niets aan de opdracht.
- Moment 4, antwoord A (wachten): de leerling wacht tot de schade er is. Antwoord B: de reparatie bestaat al. Antwoord C: weggooien helpt niet.
- Moment 5, "een groot getal" zonder reden: vraag "Wat breekt er dan, en welke eigenschap raakt het?"

## Zelfstandig werken

**Slide 18, 10 minuten.** Begin pas als controle 2, 3 en 5 goed gingen. Anders eerst opdracht 1b klassikaal en het zelfstandig werken inkorten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 2, 3 en 5. Vond je 1 lastig, begin dan met 1b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 4 doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Min | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1b | vastzetting | De kortingscontrole aanvullen | 3 | wie 1 lastig vond | wie 1 lastig vond |
| 2 | verdieping | Een registratieformulier doorlichten | 5 | in de les | in de les (3 minuten) |
| 3 | vastzetting | De naamcontrole lezen en testen op papier | 5 | in de les | in de les (3 minuten) |
| 4 | synthese | Python: uitvoeren, testen met assert, uitbreiden | 15 | huiswerk (4a tot en met 4c) | huiswerk (4a tot en met 4d) |
| 5 | verdieping | Waarom één controle niet genoeg is | 4 | extra | in de les |
| 6 | synthese | Eigen code doorlichten | 15 | extra | extra |

Het zelfstandig werken is 10 minuten en telt de opstarttijd van een computer niet: opdracht 4 en 6 zijn huiswerk of extra. Huiswerk: havo ongeveer 12 minuten (4a tot en met 4c), vwo ongeveer 20 minuten (4a tot en met 4d). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 2, 3 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 1b en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij opdracht 3 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur.

1. Welke invoer breekt `def half(x): return 100 / x`, en wat raakt dat? (doel 1: x = 0 geeft een ZeroDivisionError, het programma stopt, dus beschikbaarheid; ook goed: een tekst)
2. Wat is injectie, in één zin? (doel 3: gegevens die het programma als opdracht leest, omdat het gegeven en opdracht niet scheidt)
3. Wat snap je nog niet helemaal?

Doel 2 is gecontroleerd bij moment 2 en 5 en zit in opdracht 3 en 4b van het werkblad. Na de les noteer ik per antwoord het percentage. Vraag 1: x = 0 of een tekst met de goede eigenschap … %, een andere invoer … %. Vraag 2: injectie goed uitgelegd … %, anders … %. Is minder dan 80% goed bij vraag 2, dan begin ik N1.4 met een korte herhaling van injectie op het bord (dat staat niet in het lesplan van N1.4 en kost 1 minuut).

Slide 20 is de vooruitblik: een programma vertrouwt zijn invoer, mensen vertrouwen ook. Dat is N1.4 (titel in `curriculum.md`: kwetsbaarheden in mensen).

## Differentiatie havo/vwo

- **Havo:** invoer doorlichten bij een formulier (opdracht 2), de naamcontrole lezen en testen op papier (opdracht 3), thuis de code uitvoeren en een controle toevoegen (opdracht 4a tot en met 4c).
- **Vwo:** opdracht 5 (een controle in de app kan worden omzeild, dus controleer ook aan de kant van de server; weigeren wat verboden is tegenover toelaten wat mag) en opdracht 4d (zelf een wachtwoordcontrole schrijven en testen).
- **Sneller klaar (beide):** opdracht 6, eigen code doorlichten.
- **Meer steun nodig:** opdracht 1b, waar de kortingscontrole half is ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Alles wat van buiten komt | invoer | Alles wat van buiten het programma komt: getypt, een bestand, een bericht | Het aantal broodjes dat iemand typt | De constante `PRIJS` in de code |
| Kijken of de invoer past | invoercontrole | Type, bereik en toegestane tekens controleren voor je rekent | `if aantal < 1 or aantal > 10` | Een melding tonen nadat het misging |
| Gegevens die opdracht worden | injectie | Gegevens die het programma als opdracht leest | De naam `Sam;rol=beheerder` | Een naam met een typfout |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Als de code werkt, is hij veilig | "bij mij werkt het" | Eerst laten voorspellen wat `bestel(-3)` geeft (slide 4) | Slide 4: de code werkte ook, met -3 | Hypothese |
| Alleen domme fouten maken zwakke plekken | "dat zou ik nooit doen" | De vraag "wie heeft de fout gemaakt?" bij slide 4 en 5 | Slide 5: een programma doet precies wat er staat, ook wat je niet bedacht | Hypothese |
| Een gebruiker typt alleen wat hij moet typen | "niemand typt dat" (moment 2) | Bij elke invoer de ongeldige gevallen van D2.3 noemen | Voordoen: ook de lege naam breekt hem | Hypothese |
| Een controle in de app is genoeg | Opdracht 5a | Vragen waar de app staat: bij de gebruiker | De app staat bij de gebruiker: controleer ook aan de kant van de server | Hypothese |
| Aanvallers moeten slim zijn | "dat is moeilijk" | De puntkomma-naam op slide 11 laten voorspellen | Slide 4: -3 intypen is niet moeilijk. Slide 11: een puntkomma in een naam ook niet | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- N1.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften voor de controle van begrip (alle doelen), briefjes voor het exit-ticket (doel 1 en 3).
- Een computer met Python 3.11 of nieuwer voor het huiswerk (opdracht 4 en 6). Foutmeldingen in de antwoorden zijn de wording van Python 3.11 en nieuwer. Op oudere versies (3.8 tot en met 3.10) zijn `TypeError` en `ZeroDivisionError` in deze les gelijk; dat is op 3.11 en 3.13 getest, voor 3.14 nakijken.
- Slide 4, 8, 11 en 16 zijn click-driven: één klik per stap, ook terug klikken kan. De voorspelrijen op slide 4 en 16 dienen doel 1 en de controleband op slide 8 doel 2.
- Wettelijke achtergrond voor de docent (leerlingen oefenen dit nooit): binnendringen in een computer of netwerk zonder toestemming heet computervredebreuk (artikel 138ab Wetboek van Strafrecht). Een zwakke plek melden kan bij het NCSC (ncsc.nl) of volgens het meldbeleid van een organisatie. De lijst met bekende kwetsbaarheden die slide 14 benoemt heet CVE (cve.org); er komt in de les geen echt nummer of echte bibliotheek in voor (bron: Wetboek van Strafrecht, art. 138ab (wetten.overheid.nl); NCSC (ncsc.nl/onderwerpen/kwetsbaarheid-melden-cvd); CVE Program (cve.org/About/Overview), https://wetten.overheid.nl/BWBR0001854, geraadpleegd 2026-12-08).

Aanname: de woorden kwetsbaarheid, bedreiging en aanvaller komen uit N1.1 en de drie eigenschappen uit N1.2 (die lessen heb ik zelf gebouwd). N1.4 (kwetsbaarheden in mensen) en N1.5 (risicoanalyse) ken ik alleen van de titel in `curriculum.md`; ik beloof er niets van. De kantine-app uit N1.1 komt hier terug als voorbeeld; wie N1.1 niet volgde, kan de les volgen want slide 3 beschrijft hem opnieuw.
