# Lesplan D2.3: Testen, testgevallen en randen

| | |
| --- | --- |
| **Code** | D2.3 |
| **Domein** | D Programmeren, subdomein D2 Inspecteren en aanpassen |
| **Eindtermen** | D2 (werking van gegeven programmacomponenten uitleggen en ze aanpassen na evaluatie), A1 (ontwerpen en ontwikkelen: testen of een programma aan de eisen voldoet) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D2.2 Debuggen: soorten fouten en een aanpak |
| **Volgende les** | D2.4 Andermans code aanpassen |
| **Voorkennis** | een eis die te testen is, en een test met een invoer en een verwachte uitkomst (D1.9); voor elke tak één test (D1.9); een functie los testen door hem aan te roepen met waarden waarvan je de uitkomst kent (D1.19); tests opschrijven vóór je uitvoert, met een gewoon geval en een randgeval (D1.23); na een verandering alle tests opnieuw doen (D1.24); vergelijkingen met `==`, `>` en `>=` geven `True` of `False` (D1.5); `//` (D1.4); de drie soorten fouten, verwacht tegenover gekregen, naspelen en inperken (D2.2); code lezen en sporen (D2.1) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een functie met een eis testgevallen **kiezen** in drie soorten: gewoon, rand en ongeldig, met bij elke grens een waarde aan elke kant (toepassen). Je laat het zien door acht rijen invoer en verwacht in te vullen (controle 1 en 4, exit-ticket vraag 1, werkblad opdracht 1 en 2);
2. een testtabel **maken** met de kolommen invoer, verwacht, gekregen en klopt, waarbij verwacht vooraf uit de eis komt, en zeggen welke test een fout aanwijst (toepassen). Je laat het zien door verwacht in te vullen voordat je uitvoert en de rij aan te wijzen die de fout vangt (controle 2, exit-ticket vraag 2, werkblad opdracht 1a en 1b);
3. een test **opschrijven** als `assert functie(invoer) == verwacht`, en voorspellen wat er gebeurt als de bewering waar is (niets) en als hij niet waar is (`AssertionError`) (toepassen). Je laat het zien door een assert te schrijven en te zeggen wat hij doet (controle 3, exit-ticket vraag 3, werkblad opdracht 3a).

Waarom dit ertoe doet: een programma dat bij jouw ene voorbeeld werkt, is nog niet goed. De denkfout uit D2.2 geeft geen melding; je vindt hem alleen als je zelf weet wat eruit moet komen. Wie zijn tests slim kiest, vindt met acht tests meer dan met tachtig willekeurige. Tests die je bewaart, voer je na elke verandering opnieuw uit (in D1.24 deden de leerlingen dat met de hand): dat is het vangnet voor de rest van D2, waar bestaande code wordt aangepast en herschreven.

De doelen komen op slide 6, na de getallenlijn. De slide toont per doel het werkwoord en het criterium. Dat is een bewuste keuze: de leerlingen vinden eerst zelf dat de fout precies op de grens zit, daarna krijgt dat een naam.

Wat al bekend is en wat nieuw is. De woorden "gewoon geval" en "randgeval" kennen de leerlingen uit het practicum (D1.23): daar was een randgeval een lege lijst of een naam die niet voorkomt, "de gekste invoer die je kunt bedenken". Nieuw in deze les: bij een eis met getallen is de rand de plek waar de uitkomst omslaat, en je test hem met een paar (aan elke kant één); ongeldige invoer is een eigen soort; de testtabel krijgt de kolommen gekregen en klopt; en een test kun je als `assert` opschrijven.

Vaste woorden in deze les: een **testgeval** is één invoer met de uitkomst die je verwacht (in D1.9 en D1.19 heette dat "een test"; ik zeg erbij dat het hetzelfde is). De drie soorten heten **gewoon** (het gewone geval uit D1.23), **rand** (een **randgeval**, ook uit D1.23) en **ongeldig**. Een **grens** is de waarde waar de uitkomst omslaat. **Verwacht** en **gekregen** zoals in D2.2. De **testtabel** is de tabel uit D1.9, met de kolom gekregen erbij.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de drie soorten fouten, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Laat drie geslaagde tests zien, daarna de getallenlijn met een verstopte fout | Stemt ja of nee, kiest cijfers om te testen, zegt waar de fout zat |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7 | De drie soorten testgevallen | Telt de grenzen van `oordeel` |
| 0:14 | Controle van begrip 1 | 8 | Wisbordvraag: welk randgeval? | Schrijft, steekt op |
| 0:16 | Uitleg stap 2 en voordoen | 9 | Bouwt hardop een testtabel bij een nieuwe eis | Zegt de randgevallen voor |
| 0:23 | Controle van begrip 2 | 10 | Wisbordvraag: waar komt verwacht vandaan? | Schrijft, steekt op |
| 0:25 | Uitleg stap 3 | 11 | Schrijft drie rijen van de tabel als `assert` | Voorspelt wat regel 13 doet |
| 0:29 | Controle van begrip 3 | 12 | Wisbordvraag: wat gebeurt er? | Schrijft, steekt op |
| 0:31 | Begeleide inoefening, controle 4 | 13 | Rij 1 op het bord, daarna loslaten; test de tabellen op versie B en C | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Tijd: 3 + 8 + 1 + 2 + 2 + 7 + 2 + 4 + 2 + 5 + 9 + 5 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 7 minuten, waarin de klas de leeftijden voor klik 2 en klik 3 zegt.

Loopt de les uit: op slide 13 test ik alleen versie B en laat ik versie C weg. Scheelt dat te weinig, dan kort ik het zelfstandig werken in tot 6 minuten; opdracht 3a (havo) en opdracht 4 (vwo) worden dan huiswerk. Stap 3 (`assert`) sla ik niet over: doel 3 hangt eraan. Controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D2.2: het programma geeft geen melding en toch een verkeerde uitkomst. Welke soort fout? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (denkfout).
- Wie A of B kiest, haalt de soorten door elkaar: een syntaxfout en een uitvoeringsfout geven altijd een melding.
- Wie D kiest, gelooft een programma dat geen melding geeft.
- Vervolgvraag, mondeling: "Hoe kom je er dan achter?" Je moet zelf weten wat eruit hoort te komen: verwacht tegenover gekregen.
- Deze vraag blijft een uitlegvraag over soorten fouten. Daarachter stel ik een traceervraag, mondeling, uit D1.5 (een eerdere unit): ik schrijf `leeftijd = 12` en `if leeftijd < 12: print("kind")` met `else: print("volwassene")` op het bord. "Wat print dit?" Antwoord: `volwassene`, want 12 is niet kleiner dan 12. Dat heb ik straks nodig bij de rand tussen kind en volwassene. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie `kind` zegt, leest `<` als `<=` en traceert nog niet precies genoeg voor randen.
- Brug: "Vorige les wist je al dat er een fout was. Vandaag zoek je hem voordat iemand anders hem vindt."

Vooraf lees ik de exit-tickets van D2.2, vraag 3 ("Je krijgt 12, je verwachtte 15. Wat doe je eerst?"). Schreven veel leerlingen "de code doorlezen" of "het vragen", dan vraag ik na de ophaalvraag door: "En wat doe je als verwacht en gekregen verschillen?" Het antwoord: naspelen met een kleine invoer, dan inperken met een print. Dat kost hoogstens een minuut en gaat van het ontdekken af.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Tests die slagen bewijzen weinig als ze in het midden liggen; de fout zit op de grens (zelf ontdekt) | Nog geen namen voor de soorten |
| 1 | 7 | Testgevallen kies je in drie soorten: gewoon, rand en ongeldig. Bij elke grens hoort een paar | Geen tekst waar een getal hoort (staat in opdracht 5). Geen `try` en `except` |
| 2 | 9 | Verwacht vul je in uit de eis, vóór je uitvoert. Gekregen komt van het programma | Niet de code lezen om tests te bedenken. Geen tests voor programma's met `input` |
| 3 | 11 | Een rij van de testtabel schrijf je als `assert`: niets betekent goed, een `AssertionError` betekent dat de test niet klopt | Geen tekst achter de `assert`, geen testbibliotheek (pytest), geen apart testbestand |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3: een klasgenoot heeft `oordeel(cijfer)` geschreven. De code zie je niet. Drie tests kloppen. Op het wisbordje: ja of nee, is de functie goed? Ik turf. De meesten schrijven ja.
2. Slide 4, de getallenlijn (versie A): "Er zit één fout in. Jullie mogen cijfers testen. Wie vindt hem in zo weinig mogelijk tests?" De klas roept een cijfer, ik vraag eerst "Wat verwacht je?" en klik dan. De leerlingen schrijven de tests mee op het werkblad (opdracht Ontdekken).
3. De eerste voorstellen (8, 2, 6) kloppen allemaal. Noemt iemand meteen 5,5 omdat hij het randgeval uit D1.23 herkent, dan test ik hem nog niet: "Bewaar hem. Eerst wil ik weten wat de rest zou testen." Na drie of vier tests die kloppen mag hij zijn cijfer zeggen, met de reden erbij. Als het stokt: "Jullie testen cijfers waar je zeker van bent. Waar zou de schrijver zich vergist kunnen hebben?"
4. Iemand noemt 5,5: verwacht voldoende, gekregen onvoldoende. Ik zet "Toon de grenzen" aan: de lijn bestaat uit vier stukken.
5. Een leerling zegt in eigen woorden waar je fouten vindt. Daarna pas slide 5 met de zin "Fouten zitten op de rand".

De klas let op welke cijfers de test vinden: de waarden midden in een stuk, of die op de grens. Daarna verklaart een leerling waar je fouten vindt.

Ik zeg tot slide 5 niets over randen of grenzen. De versies B en C bewaar ik voor slide 13.

**Verbinding:** op slide 9 koppel ik de testtabel aan het naspelen uit D2.2 (een test is naspelen met een verwachte uitkomst), en op slide 11 de `assert` aan het opnieuw testen met de hand uit D1.24 (van de vorige les en een eerdere unit naar deze).

Tekst waar een getal hoort (iemand typt "vijf") is ook ongeldige invoer. D1.3 heeft beloofd dat de leerlingen later leren wat je daaraan doet. Dat past niet in de uitleg van deze les: de functies krijgen hier steeds een getal. Het staat in opdracht 5 van het werkblad, met `isdigit()` als gegeven methode. Vwo maakt die thuis, havo als extra. Ik noem de opdracht bij stap 1.

## Voordoen (hardop denken)

Bij code loop ik de regels één voor één na en noem ik de waarden hardop. Haakt een deel van de klas af (de klas kan een rij niet meer voorzeggen), dan ga ik terug naar de vorige klik en laat ik een leerling die rij uit de eis halen voordat ik verder klik.

**Slide 9, 7 minuten.** Een nieuwe functie, `tarief(leeftijd)`, met een eis in vier regels. De code staat er expres niet bij. Ik stel mezelf steeds dezelfde drie vragen:

1. "Welke stukken zijn er?"
2. "Waar liggen de grenzen?"
3. "Wat mag niet?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik heb de functie niet geschreven en ik lees de code nu ook niet. Ik lees de eis." |
| 1 | "Welke stukken zijn er? Drie groepen in de eis, dus drie gewone waarden: 8, 30 en 70. Wat ik verwacht, haal ik uit de eis: kind, volwassene, senior." |
| 2 | "Nu de randen. Waar houdt kind op? Bij 11. Waar begint volwassene? Bij 12. Aan elke kant één." |
| 3 | "De tweede grens: 64 is nog volwassene, 65 is senior." |
| 4 | "Wat mag niet? Een leeftijd onder de 0. De eis zegt: ongeldig." |
| vóór 5 | "De kolom verwacht is vol en ik heb nog niets uitgevoerd. Wie durft te zeggen dat alle acht kloppen?" |
| 5 | "Nu pas voer ik uit. Zeven kloppen. Bij 65 verwacht ik senior en krijg ik volwassene: een fout op de rand." |
| na 5 | "Had ik de kolom verwacht pas na het uitvoeren ingevuld, dan had ik bij 65 volwassene opgeschreven en gedacht: zal wel kloppen. En ik weet nu waar ik moet zoeken: bij de vergelijking met 65. De test is het naspelen van vorige les." |

Vóór klik 2 en klik 3 zegt de klas de twee leeftijden, daarna klik ik. Vóór klik 5 voorspelt de klas welke rijen kloppen; de klas let op de rij bij 65, en een leerling verklaart waarom die fout de test vangt.

**Slide 11, 4 minuten.** Drie rijen van de tabel als code, onder de functie in hetzelfde bestand. De functie is regel 1 tot en met 9; de regelnummers op de slide beginnen daarom bij 11, zodat ze kloppen met de melding.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "assert betekent: ik beweer dat dit waar is. Links van de == staat de aanroep, rechts wat ik verwacht. Is de bewering waar, dan gebeurt er niets en gaat Python door. Geen nieuws is goed nieuws." |
| vóór 1 | "Regel 11 en 12 kloppen volgens mijn tabel. Wat gebeurt er bij regel 13?" |
| 1 | "De bewering is niet waar. Het programma stopt met een AssertionError, en het regelnummer zegt welke test het was. De print wordt niet meer bereikt." |
| 2 | "Ik herstel de functie en voer opnieuw uit. Alle drie de regels komen voorbij, en ik zie alleen mijn eigen print. Deze tests bewaar ik: na elke verandering voer ik ze opnieuw uit." |

## Begeleide inoefening en controle van begrip

Vier controlemomenten na de uitleg. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort; pas daarna gaat de klas zelfstandig werken. (De stemming op slide 3 is ook een wisbordronde, maar telt niet als controle: hij komt vóór de uitleg.)

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Gratis verzending vanaf 20 euro. Welke invoer is een randgeval? | B (20) | 1 | Terug naar slide 4, "Toon de grenzen": bij elke grens samen het paar aanwijzen |
| 2 | 10 | Waar haal je de kolom verwacht vandaan? | D (uit de eis) | 2 | Terug naar slide 9, klik 4 en 5 |
| 3 | 12 | Wat gebeurt er als je dit uitvoert? | A (`AssertionError` op regel 5) | 3 | Terug naar slide 11: de drie asserts hardop één voor één uitvoeren |
| 4 | 13 | Schrijf je twee randgevallen bij de bovenste grens op, met wat je verwacht | 10 met voldoende, 10,5 (of 11) met ongeldig | 1, 2 | "Toon de grenzen" en samen de paren aanwijzen voordat ik de versies test |

**Begeleide inoefening (slide 13, 5 minuten), werkblad opdracht 1.** Dezelfde eis als bij het ontdekken, twee nieuwe versies van de functie met elk een andere fout. De leerlingen vullen een testtabel van acht rijen in: invoer en verwacht.

- Rij 1 (gewoon): ik vul hem op het bord in, de klas zegt voor (ik doe, jullie helpen).
- Rij 2 en de twee randgevallen bij 5,5: in tweetallen (wij doen).
- De randen bij 10 en bij 1: alleen (jij doet).
- Daarna controle 4 op het wisbordje, en dan pas de demo: ik test op versie B en versie C de waarden die de klas noemt. "Wiens tabel had deze fout gevangen?" De klas let op welke rij van de eigen tabel de fout vindt.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A of C: de leerling noemt een gewoon geval, een gewone waarde aan één kant van de grens.
- Moment 1, antwoord D: de leerling noemt een ongeldige invoer.
- Moment 2, antwoord B: de leerling test het programma met zichzelf. Dan klopt elke test, ook met een fout erin.
- Moment 2, antwoord A: bijna hetzelfde. Wie de code naleest om te weten wat eruit moet komen, neemt de fout van de schrijver over.
- Moment 3, antwoord B: de leerling denkt dat `assert` nooit stopt.
- Moment 3, antwoord C: de leerling denkt dat `assert` de uitkomst print. `assert` print niets.
- Moment 3, antwoord D: de leerling denkt dat elke `assert` stopt, of rekent `8 // 2` verkeerd uit.
- Moment 4, 9 en 10: de leerling blijft aan één kant van de grens.
- Moment 4, bij 10 "ongeldig": de leerling leest "boven de 10" als "vanaf 10". Dat is precies de fout van versie B.

## Zelfstandig werken

**Slide 14, 9 minuten.** Begin pas als moment 4 goed ging. Anders doe ik opdracht 2a en de eerste twee rijen van 2b klassikaal en kort ik de tijd in.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 2 en daarna 3a; vwo opdracht 2 en daarna 4a en 4b. Wie bij moment 4 onder de balk bleef, werkt eerst met mij aan opdracht 2a en de eerste twee rijen van 2b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond. Eerst verwacht invullen, dan pas uitvoeren.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee en geef geen cijfer. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Verzendkosten: grenzen zoeken, testtabel maken, de fout vinden en herstellen | in de les | in de les |
| 3a | vastzetting | Voorspellen wat vier asserts doen | in de les | huiswerk |
| 3b, 3c | vastzetting | De tabel van opdracht 2 als asserts schrijven en uitvoeren | huiswerk | huiswerk |
| 4 | verdieping | Testgevallen voor `eindcijfer` uit D2.2: randen bij een lijst, en een gat in de eis | extra | in de les |
| 5 | verdieping | Ongeldige invoer van een gebruiker: tekst die geen getal is | extra | huiswerk |
| 6 | synthese | Een test die liegt (kommagetallen), en tests voor je eigen functie | extra | extra |

Wat de leerling in negen minuten doet. Havo: opdracht 2 (zeven rijen kiezen, de code sporen voor de randgevallen en één regel herstellen, 7 minuten) en opdracht 3a (2 minuten). Vwo: opdracht 2 (5 minuten) en opdracht 4a en 4b (4 minuten); 4c en 4d gaan mee naar huis als ze niet af zijn.

Huiswerk: havo opdracht 3b en 3c, ongeveer 10 minuten met een computer. Vwo opdracht 3, opdracht 5 en wat van opdracht 4 over is, ongeveer 25 minuten.

Opdracht 2 en 4 kunnen op papier: de leerling bepaalt "gekregen" door de code te sporen (D2.1). Wie een computer heeft, mag de functie uitvoeren, maar pas als de kolom verwacht vol is.

Ik loop eerst langs de leerlingen die bij moment 4 aan één kant van de grens bleven. Mijn vaste vragen: "Waar slaat de uitkomst om?", "Welke waarde ligt er net naast?", "Heb je verwacht ingevuld voor je de code las?" Naast die vragen over de taak stel ik een vraag over de aanpak: "Hoe weet je dat je de grens goed hebt gekozen?" Ik geef opmerkingen, geen cijfer.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** De functie `mag_erin(lengte)` geeft `True` als je de achtbaan in mag. De eis: je moet 120 cm of langer zijn. Drie vragen op een briefje met naam, inleveren bij de deur:

1. Geef een gewoon geval en twee randgevallen. (doel 1; bijvoorbeeld 150, en als paar 120 en 119)
2. Wat verwacht je bij elk van de drie? (doel 2; `True`, `True` en `False`, uit de eis)
3. Schrijf één randgeval op als assert. (doel 3; `assert mag_erin(120) == True` of `assert mag_erin(119) == False`)

Na de les noteer ik per antwoord het percentage. Vraag 1: paar aan weerszijden (120 en 119) … %, twee randgevallen aan dezelfde kant (120 en 121) … %, 120 een gewoon geval genoemd … %, anders … %. Vraag 2: `True`, `True`, `False` … %, anders … %. Vraag 3: goede assert … %, een enkele `=` … %, anders … %. Wie twee randgevallen aan dezelfde kant heeft, of 120 een gewoon geval noemt, heeft het paar nog niet.

Is minder dan 80% goed bij vraag 1, dan begin ik D2.4 met één eis op het bord waarvoor de klas op een wisbordje het paar bij de grens schrijft. Is minder dan 80% goed bij vraag 3, dan laat ik de klas aan het begin van D2.4 eerst bij één rij van een tabel voorspellen wat de `assert` doet.

**Slide 16, 1 minuut.** Vooruitblik: lezen, fouten zoeken en testen heb je nu alle drie. In D2.4 heb je ze samen nodig, bij code die iemand anders schreef.

## Differentiatie havo/vwo

- **Havo:** testgevallen kiezen bij een eis met getallen en één of twee grenzen, de testtabel invullen en een bestaande rij asserts lezen (opdracht 2 en 3a, vastzetting). Zelf asserts schrijven en uitvoeren is huiswerk (3b en 3c).
- **Vwo:** doet opdracht 2 sneller en kiest daarna randgevallen bij een functie die een lijst krijgt (opdracht 4, verdieping): de kortste lijst, gelijke waarden, het laagste cijfer dat twee keer voorkomt. Vwo ontdekt daar dat een test ook een gat in de eis kan aanwijzen (een lijst met één cijfer). In het huiswerk (opdracht 5, verdieping) test vwo een functie die tekst van een gebruiker controleert.
- **Sneller klaar (beide):** opdracht 6 (synthese), over kommagetallen in een test en over tests voor een functie uit het eigen practicum.
- **Meer steun nodig:** opdracht 1 nog een keer met de getallenlijn van het werkblad erbij, en bij opdracht 2 eerst alleen 2a en 2b.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een invoer met de uitkomst die je verwacht | testgeval | Eén invoer met wat er volgens de eis uit moet komen | `oordeel(5.5)` met verwacht voldoende | Een invoer zonder verwachte uitkomst |
| De plek waar de uitkomst omslaat | rand | Een paar: de waarde aan elke kant van de grens | 10 en 10,5 bij de bovenste grens | Een rare of grote waarde zoals 1000 |
| Een test als regel code | assert | Een bewering die niets doet als hij waar is en stopt als hij niet waar is | `assert tarief(65) == "senior"` | Een `print` van de uitkomst |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Als het één keer werkt, werkt het | Schrijft ja bij slide 3; test één waarde | Op slide 3 de klas laten stemmen voor ik iets zeg | De getallenlijn: drie groene vinkjes en toch een fout | Hypothese |
| Meer tests is beter, welke maakt niet uit | Kiest tien waarden in het midden | Op slide 4 eerst vragen "Wat verwacht je?" en laten kiezen | Versie A: 8, 2, 6, 7, 3 vinden niets, 5,5 wel | Hypothese |
| Een randgeval is een rare of grote waarde (zo kwam het in D1.23 binnen: "de gekste invoer") | Noemt 1000 of −3 bij moment 1 | Op slide 7 de rand beschrijven als de plek waar de uitkomst omslaat | Een rand is waar de uitkomst omslaat. Vraag: "Bij welke waarde verandert het antwoord?" | Hypothese |
| Eén waarde op de grens is genoeg | Antwoord 9 en 10 bij moment 4 | Op slide 7 bij elke grens het paar laten aanwijzen | Het paar: aan elke kant één. Versie B is goed bij 9,5 en fout bij 10 | Hypothese |
| Verwacht lees je af van het programma | Antwoord A of B bij moment 2; vult verwacht in na het uitvoeren | Op slide 9 de code bewust weglaten | Slide 9, na klik 5: dan had je de fout goedgekeurd | Hypothese |
| Als de asserts niets laten zien, werken ze niet | Leerling roept dat er niets gebeurt; antwoord B bij moment 3 | Op slide 11 vooraf zeggen dat niets betekent dat het goed is | Slide 11, klik 2: geen nieuws is goed nieuws; zet een print onderaan | Hypothese |
| Als alle tests slagen, is het programma goed | Zegt dit bij de afsluiting | Op slide 3 de drie geslaagde tests laten beoordelen | Tests laten zien dat er fouten zijn, niet dat ze er niet zijn. Opdracht 4: de lijst met één cijfer | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D2.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3 zijn handig bij opdracht 3 en 5, maar niet nodig in de les. Welke editor maakt niet uit; Thonny is een voorbeeld.
- De foutmelding op slide 11 en in opdracht 3 is die van Python 3.11 en nieuwer (nagelopen met Python 3.11 en 3.13 op 2026-12-06). Op Python 3.10 en ouder ontbreekt de regel met dakjes (`^^^^`) onder de assert; de rest is gelijk. Een `AssertionError` heeft achter de naam geen tekst, anders dan de meldingen uit D2.2: dat hoort zo. Op het scherm staat bij `File` het volledige pad van het bestand.
- Slide 4 en 13 gebruiken `Grenslijn` uit de map `components/` van deze les (dient doel 1 en 2). Die is interactief en hangt niet aan het kliknummer: bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. De drie versies: A rekent 5,5 als onvoldoende, B rekent 10 als ongeldig, C rekent alles onder de 1 als onvoldoende. Ga je van de slide af en weer terug, dan zijn de tests gewist.
- Slide 9 gebruikt `TestTabel` uit dezelfde map (dient doel 2). Die hangt alleen aan het kliknummer.
