# Lesplan N1.3: Kwetsbare software: hoe een aanvaller binnenkomt

Bestel min drie broodjes in de kantine-app en je saldo gaat omhoog. Het programma doet precies wat er staat, alleen had de maker hier nooit aan gedacht. De leerlingen voorspellen wat vreemde invoer doet en schrikken van de uitkomst. Daarna schrijven ze zelf een controle die zulke invoer weigert, en leren ze waarom een programma tekst van een ander nooit als opdracht mag lezen.

| | |
| --- | --- |
| **Code** | N1.3 |
| **Domein** | N Security (keuzethema), subdomein N1 Risicoanalyse |
| **Eindtermen** | N1 (risico's, bedreigingen en kwetsbaarheden analyseren, technisch en menselijk: hier de technische kant, kwetsbaarheden in software), D2 (programmacode lezen en aanpassen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N1.2 Wat beveilig je? Vertrouwelijk, kloppend, beschikbaar |
| **Volgende les** | N1.4 Kwetsbare mensen: phishing en andere trucs |
| **Voorkennis** | kwetsbaarheid, bedreiging en aanvaller (N1.1); de drie eigenschappen en wat uitval kost (N1.2, E2.1); `type()` en `int()` (D1.3); `in` bij een dictionary, `KeyError` en `if naam in ...` (D1.16); een bibliotheek importeren (D1.21); een tekst als rij tekens met `for` en `lower()` (D1.15), `or` (D1.6), een `for`-lus over een lijst (D1.14), een lijst en een dictionary samen gebruiken (D1.13, D1.16); gewoon, rand en ongeldig testgeval en `assert` (D2.3); niet nodig: de lus over een dictionary (voor havo geen leerstof, D1.16) en updates als maatregel (E2.3) |

N1.1 gaf het woord kwetsbaarheid; deze les laat zien waar die in code zit: op de plek waar een programma iets van buiten aanneemt zonder te kijken wat het is. De lijn door de les: **invoer is alles wat van buiten komt, en van buiten is nooit te vertrouwen.** De ongeldige testgevallen van D2.3 zijn de ingang: wie zijn code test met ongeldige invoer, doet wat een aanvaller zou doen, maar dan als maker.

**Alleen defensief.** Alle code is een klein programma voor de eigen computer en bestaat niet echt. De injectie werkt in een speelgoedformaat (een tekst met een puntkomma) en is niet te gebruiken tegen een echt systeem. Zegt een leerling "dan probeer ik dit op de website van school", zeg dan: "Zonder toestemming is dat strafbaar. Wel kun je een zwakke plek melden."

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een klein Python-programma een invoer **noemen** die het breekt of iets laat doen wat de maker niet bedoelde, en zeggen welke eigenschap daardoor geraakt wordt (toepassen). Je ziet het bij moment 5 en exit-vraag 1.
2. een invoercontrole **schrijven** (type, bereik, toegestane tekens) en testen met gewone, rand- en ongeldige invoer (toepassen). Je ziet het bij moment 2 en 5 en werkblad opdracht 3 en 4c.
3. **uitleggen** dat invoer nooit als opdracht gelezen mag worden (injectie) en dat je een bibliotheek met een bekende zwakke plek bijwerkt (begrijpen). Je ziet het bij moment 3 en 4 en exit-vraag 2.

De doelen komen pas op slide 6: de klas heeft dan zelf gezien dat -3 het programma breekt, en doel 1 zou dat verklappen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Moment 1, een mondelinge vraag over een dictionary | Schrijft een letter op, antwoordt |
| 0:03 | Ontdekken | 3 tot 5 | De bestelfunctie, de voorspelrijen | Voorspelt in tweetallen wat `bestel()` geeft |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: invoercontrole | 7 tot 9 | Dezelfde invoer met en zonder controle, moment 2 | Voorspelt, schrijft een letter op |
| 0:17 | Uitleg: injectie | 10 tot 13 | De profielregel, moment 3 | Voorspelt, schrijft een letter op |
| 0:23 | Uitleg: bibliotheken | 14 en 15 | Een bibliotheek met een bekende zwakke plek, moment 4 | Voorspelt de uitvoer, schrijft een letter op |
| 0:27 | Voordoen | 16 | Denkt hardop met drie vragen bij andermans code | Zegt de uitkomst voor |
| 0:31 | Begeleide inoefening | 17 | Korting: ik doe, wij doen, jij doet, moment 5 | Werkblad opdracht 1, wisbordje |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 16: 4 minuten, waarin de klas vanaf klik 2 eerst de uitkomst zegt.

> **Loopt de les uit?** Sla slide 14 en 15 over; opdracht 6c wordt dan de plek voor bibliotheken, en doel 3 controleer je alleen voor injectie. Kort het zelfstandig werken in tot opdracht 2. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Begin mondeling, met een naamstokje en drie seconden wachttijd: bij `cijfers = {"Sam": 7.5, "Noor": 8.1}`, wat geeft `cijfers["Noor"]`? Goed is 8.1. Weet de klas het niet, loop `cijfers["Sam"]` dan op het bord na, want je hebt het nodig op slide 16.

Daarna moment 1: je test een functie die 1 tot en met 10 broodjes accepteert met -3. Welke soort testgeval is dat?

- Goed: C, een ongeldig geval (D2.3).
- B (randgeval): "raar" verward met "grens". Vraag: "Is -3 een grens of ver daarbuiten?"
- A (gewoon): een gewoon geval valt binnen de eis.

Overgang: "Bij testen zoek jij zelf de ongeldige invoer. Vandaag: wat als iemand anders hem zoekt?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een programma doet precies wat er staat, ook met invoer die de maker niet bedacht | Een naam |
| 1 | 7 tot 9 | Een invoercontrole voor je rekent: type en bereik | `try` en `except` |
| 2 | 10 tot 13 | Gegevens die als opdracht gelezen worden, heten injectie; laat alleen toegestane tekens toe | Injectie in databases of webpagina's |
| 3 | 14 en 15 | De zwakke plek kan in andermans code zitten: bekende kwetsbaarheden en updates | Lijsten met bekende zwakke plekken lezen |

**Slide 3, 4 minuten.** De kantine-app uit N1.1: een broodje kost 2,50 en het saldo gaat eraf. In tweetallen voorspellen de leerlingen op papier wat `bestel(...)` geeft voor 2, 0, -3, 1000 en het woord "2" (werkblad opdracht 0). Vraag eerst wat het programma print (5.0), zeg niets over fouten en kijk wie bij -3 stilvalt.

**Slide 4, 3 minuten.** Per rij eerst voorspellen, dan klikken; de klas let op het saldo. Bij -3 is het moment: saldo min -7,5 is 17,5, dus het saldo gaat omhoog. Laat een leerling uitleggen waarom.

**Slide 5, 1 minuut.** Een leerling zegt de ontdekking: het programma doet precies wat er staat, maar de maker bedacht niet dat iemand -3 zou typen. Pas daarna geef je de naam: het programma vertrouwt zijn invoer. Vraag dan: "Is de constante `PRIJS` in de code ook invoer?" Nee, die komt niet van buiten (moment 1b). Helpende vraag: "Wie heeft de fout gemaakt, de gebruiker of de maker?"

**Slide 7 en 8, 4 minuten.** Zeg op slide 8 dat dezelfde invoer als op slide 4 nu met controle terugkomt, en dat de controle de eis uit D2.3 is, nu in code. De klas voorspelt per invoer wat de controle doet; een leerling legt uit waarom 2.5 broodjes wordt afgewezen. Loop `bestel_veilig(-3)` hardop na: "aantal is -3, het type klopt, maar -3 is kleiner dan 1, dus de functie geeft de melding terug."

**Slide 10 tot en met 12, 5 minuten.** De profielregel `naam=Sam;rol=gast`. De klas voorspelt per naam wat `is_beheerder` geeft en let op de puntkomma; een leerling legt uit hoe de naam een opdracht werd. Op slide 12 krijgt dat de naam injectie. Vraag na slide 13: "Is een naam met een typfout, zoals `Saam`, injectie?" Nee, er wordt niets als opdracht gelezen (moment 3b).

**Slide 14, 3 minuten.** Een lijst bibliotheken met versies, en een lijst met bekende zwakke versies. De klas voorspelt de uitvoer: welke bibliotheek moet worden bijgewerkt?

## Voordoen (hardop denken)

**Slide 16, 4 minuten.** Op de slide staat `cijfers = {"Sam": 7.5, "Noor": 8.1}` met `def cijfer_van(naam): return cijfers[naam]`. Stel steeds dezelfde drie vragen: waar komt invoer binnen, wat neemt de code aan, wat gebeurt er als dat niet klopt? Vanaf klik 2 zegt de klas eerst de uitkomst.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Invoer komt binnen bij naam. De code neemt aan dat de naam in de dictionary staat." |
| 1 | "Sam staat erin. 7.5. Goed." |
| 2 | "Daan staat er niet in. KeyError, het programma stopt. Wat raakt dat? Beschikbaarheid: het programma valt om voor iedereen." |
| 3 | "En de lege naam? Ook een KeyError. Wie niets intypt, kan het programma stilleggen." |

Sluit af met de reparatie: "Ik controleer eerst `if naam in cijfers`. Zo niet, dan geef ik een nette melding terug en draait het programma door." Haken leerlingen af, ga dan terug naar `bestel(2)` op slide 3 en loop die code eerst nog een keer na.

## Begeleide inoefening en controle van begrip

Bij elk moment antwoordt iedereen tegelijk op het wisbordje, en je gaat pas verder bij ongeveer 80% goed. Lukt dat niet, doe dan wat in de laatste kolom staat en geef een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Je test met -3 broodjes: wat voor testgeval? | C, ongeldig | voorkennis | De drie soorten op het bord, met een getal erbij |
| 1b | 5 | Is de constante `PRIJS` in de code invoer? (ja of nee) | Nee | 1 | Zeg: invoer komt van buiten het programma; `PRIJS` staat in de code |
| 2 | 9 | Welke leeftijd wijst een goede controle af (0 tot en met 120)? | B (-4) | 2 | De eis op het bord, en per getal ja of nee |
| 2b | 9 | Het programma rekent eerst en toont daarna een melding als het saldo negatief is. Is dat een invoercontrole? (ja of nee) | Nee | 2 | Zeg: een invoercontrole komt vóór het rekenen; loop slide 8 nog eens na |
| 3 | 13 | Welke controle voorkomt injectie bij de naam? | A, alleen letters toestaan | 3 | Slide 11, derde rij: welk teken maakte de opdracht mogelijk? |
| 3b | 13 | Is een naam met een typfout, zoals `Saam`, injectie? (ja of nee) | Nee | 3 | Vraag: "Wordt er iets als opdracht gelezen?"; slide 11, derde rij |
| 4 | 15 | Een bibliotheek heeft een bekende zwakke plek: wat eerst? | D, updaten | 3 | Terug naar de lijst: welke versie is de zwakke? |
| 5 | 17 | Korting: één invoer die breekt en de controle ervoor | zie hieronder | 1 en 2 | Opdracht 1b samen doen |

Wat de foute antwoorden zeggen:

- Moment 1b, ja: de leerling denkt dat alles in de code invoer is.
- Moment 2b, ja: de leerling denkt dat een melding achteraf ook een controle is.
- Moment 2, C of D (120 of 0): de rand gezien als fout; randgevallen horen erbij (D2.3). A: "afwijzen" verkeerd gelezen.
- Moment 3b, ja: de leerling noemt elke vreemde invoer injectie.
- Moment 3, B (het scherm mooier): de leerling denkt aan het uiterlijk. C of D: een langere naam of kleine letters veranderen niets aan de opdracht.
- Moment 4, A (wachten): wachten tot de schade er is. B: de reparatie bestaat al. C: de bibliotheek niet meer noemen verandert niets; de zwakke code zit nog in je programma.
- Moment 5, "een groot getal" zonder reden: vraag "Wat breekt er dan, en welke eigenschap raakt het?"

**Slide 17, 5 minuten: werkblad opdracht 1, een kortingsfunctie.**

- Ik doe: `korting(40, 25)` geeft 30.0, dat werkt. Dan de drie vragen: invoer komt binnen bij prijs en percentage; de code neemt aan dat het percentage tussen 0 en 100 ligt; anders wordt de prijs negatief (`korting(40, 150)` is -20.0) of hoger (`korting(40, -50)` is 60.0).
- Wij doen: de controle erbij; de klas zegt voor: `if percentage < 0 or percentage > 100: return "ongeldig"`.
- Jij doet: moment 5, op het wisbordje. Laat het werkblad omgedraaid liggen tot na klik 1. Goed is bijvoorbeeld een negatieve prijs (`korting(-40, 25)` is -30.0) of een tekst als prijs (TypeError), met de controle ervoor.

## Zelfstandig werken

**Slide 18, 10 minuten.** Begin pas als moment 2, 3 en 5 goed gingen; anders eerst opdracht 1b klassikaal. De slide toont de instructie:

- Wat: havo opdracht 2 en 3, vwo opdracht 2, 3 en 5. Vond je opdracht 1 lastig, begin dan met 1b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hoe lang: 10 minuten, met de timer op de slide.
- Hulp: eerst een hint onder aan het werkblad, dan de buur, dan jij.
- Klaar: opdracht 6. Opdracht 4 is huiswerk, ongeveer 15 minuten. Zonder computer schrijft de leerling bij 4a tot en met 4c op wat hij verwacht.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1b | De kortingscontrole aanvullen | wie 1 lastig vond | wie 1 lastig vond | 3 |
| 2 | Een registratieformulier doorlichten | in de les | in de les | 5 (havo), 3 (vwo) |
| 3 | De naamcontrole testen op papier | in de les | in de les | 5 (havo), 3 (vwo) |
| 4 | Uitvoeren, testen met `assert`, uitbreiden | huiswerk (a tot en met d) | huiswerk (a tot en met f) | 15 |
| 5 (vwo) | Waarom één controle niet genoeg is | extra | in de les | 4 |
| 6 (extra) | Je eigen code doorlichten | extra | extra | 15 |

Loop eerst langs wie bij de wisbordjes twijfelde; wie bij moment 2, 3 of 5 fout zat, werkt de eerste minuten met jou aan opdracht 1b. Geef feedback op de aanpak, bijvoorbeeld "Wat is je volgende stap?" of "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten.** Drie vragen op het briefje onderaan het werkblad, met naam, inleveren bij de deur:

1. Welke invoer breekt `def half(x): return 100 / x`, en wat raakt dat? (doel 1, goed: x = 0 geeft een ZeroDivisionError, het programma stopt, dus beschikbaarheid; ook goed: een tekst)
2. Wat is injectie, in één zin? (doel 3, goed: gegevens die het programma als opdracht leest)
3. Wat snap je nog niet helemaal?

Noteer na de les per vraag het percentage goed. Is vraag 2 onder 80%, begin N1.4 dan met een korte herhaling van injectie op het bord.

**Slide 20, 1 minuut.** Vooruitblik: een programma vertrouwt zijn invoer, en mensen vertrouwen ook. Dat is N1.4.

## Differentiatie havo/vwo

- **Havo:** opdracht 2 en 3 in de les, thuis opdracht 4a tot en met 4d. Invoer doorlichten bij een formulier en de naamcontrole op papier testen.
- **Vwo:** daarnaast opdracht 5 (een controle in de app is te omzeilen, dus controleer ook op de server; toelaten wat mag is sterker dan weigeren wat verboden is) en thuis opdracht 4e en 4f.
- **Sneller klaar:** opdracht 6, je eigen code doorlichten.
- **Meer steun nodig:** opdracht 1b, waar de kortingscontrole half is ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Alles wat van buiten komt | invoer | Alles wat van buiten het programma komt: getypt, een bestand, een bericht | Het aantal broodjes dat iemand typt | De constante `PRIJS` in de code |
| Kijken of de invoer past | invoercontrole | Type, bereik en toegestane tekens controleren voor je rekent | `if aantal < 1 or aantal > 10` | Een melding tonen nadat het misging |
| Gegevens die opdracht worden | injectie | Gegevens die het programma als opdracht leest | De naam `Sam;rol=beheerder` | Een naam met een typfout |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Als de code werkt, is hij goed genoeg (en dus veilig) | "Bij mij werkt het" | Eerst laten voorspellen wat `bestel(-3)` geeft (slide 4) | Slide 4: de code werkte ook, met -3 | [Bijlsma e.a. (2021)](https://doi.org/10.1109/ICSE-SEET52601.2021.00029), blz. 1–2 (arXiv-versie) |
| Een gebruiker typt alleen wat hij moet typen | "Niemand typt dat" (moment 2) | Bij elke invoer de ongeldige gevallen uit D2.3 noemen | Voordoen: ook de lege naam breekt het programma | [Bijlsma e.a. (2021)](https://doi.org/10.1109/ICSE-SEET52601.2021.00029), blz. 2 (arXiv-versie) |
| Een controle in de app is genoeg | Opdracht 5a | Vragen waar de app staat | De app staat bij de gebruiker: controleer ook op de server | [Sherman e.a. (2017)](https://arxiv.org/abs/1706.05092), §3, blz. 4 |
| Aanvallers moeten slim zijn | "Dat is moeilijk" | De puntkomma-naam op slide 11 laten voorspellen | -3 intypen is niet moeilijk, een puntkomma in een naam ook niet | [Wash (2010)](http://www.rickwash.com/papers/rwash-homesec-soups10-final.pdf), §2.2.1 |

## Materiaal

- De [dia's](slides.md). Slide 4, 8, 11 en 16 gaan per klik, ook terug.
- Het [werkblad](werkblad.md), één per leerling, met het exit-ticket onderaan. Deel het uit bij slide 3. Het kader onder opdracht 0 lezen de leerlingen pas na slide 12. De hints staan achteraan.
- Wisbordjes en stiften.
- Een computer met Python 3.11 of nieuwer, thuis, voor opdracht 4 en 6. De foutmeldingen in deze les zijn die van 3.11 en nieuwer.
- Voor jou als achtergrond: binnendringen zonder toestemming is computervredebreuk (artikel 138ab Wetboek van Strafrecht). Een zwakke plek meld je bij het NCSC of volgens het meldbeleid van de organisatie. De lijst met bekende kwetsbaarheden waar slide 14 naar verwijst, heet CVE; de les noemt geen echte nummers of bibliotheken.
- Bronnen, geraadpleegd 8 december 2026: [Wetboek van Strafrecht, artikel 138ab](https://wetten.overheid.nl/BWBR0001854), [NCSC, kwetsbaarheid melden (Engels)](https://www.ncsc.nl/en/services/report-a-vulnerability) en [CVE Program](https://www.cve.org/About/Overview).
