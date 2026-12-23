# Lesplan D2.3: Testen, testgevallen en randen

Een functie krijgt drie tests en alle drie kloppen. Is de functie goed? De meesten zeggen ja, tot de klas zelf cijfers mag proberen en er toch een fout in blijkt te zitten, precies op de grens tussen voldoende en onvoldoende. De leerlingen kiezen daarna gewone gevallen, randgevallen en ongeldige invoer. Ze maken een testtabel en laten de computer nakijken met `assert`.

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
| **Voorkennis** | een test met een invoer en een verwachte uitkomst, voor elke tak één (D1.9); een functie los testen (D1.19); een gewoon geval en een randgeval, vóór het uitvoeren opgeschreven (D1.23); na een verandering alle tests opnieuw doen (D1.24); `==`, `>` en `>=` geven `True` of `False` (D1.5); `//` (D1.4); de drie soorten fouten, verwacht en gekregen (D2.2); sporen (D2.1) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een functie met een eis testgevallen **kiezen** in drie soorten: gewoon, rand en ongeldig, met bij elke grens een waarde aan elke kant (toepassen). Je laat het zien bij controle 1 en 4, exit-ticket vraag 1 en opdracht 1 en 2.
2. een testtabel **maken** met invoer, verwacht, gekregen en klopt, waarbij verwacht vooraf uit de eis komt, en zeggen welke test een fout aanwijst (toepassen). Je laat het zien bij controle 2, exit-ticket vraag 2 en opdracht 1a en 1b.
3. een test **opschrijven** als `assert functie(invoer) == verwacht` en voorspellen wat er gebeurt: niets als de bewering waar is, een `AssertionError` als hij niet waar is (toepassen). Je laat het zien bij controle 3, exit-ticket vraag 3 en opdracht 3a.

De doelen komen op slide 6, na de getallenlijn: de klas vindt eerst zelf dat de fout precies op de grens zit.

Vaste woorden: een **testgeval** is één invoer met de uitkomst die je verwacht (in D1 heette dat "een test"; zeg dat het hetzelfde is). De soorten heten **gewoon**, **rand** (een **randgeval**) en **ongeldig**. Een **grens** is de waarde waar de uitkomst omslaat. **Verwacht** en **gekregen** zoals in D2.2. In D1.23 was een randgeval "de gekste invoer"; nieuw is dat de rand de plek is waar de uitkomst omslaat, en dat je hem test met een paar.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de soorten fouten | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Drie geslaagde tests, dan de getallenlijn met een fout | Stemt, kiest cijfers om te testen |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: drie soorten | 7 | Gewoon, rand en ongeldig | Telt de grenzen van `oordeel` |
| 0:14 | Controle 1 | 8 | Wisbordvraag: welk randgeval? | Schrijft een letter op |
| 0:16 | Voordoen: testtabel | 9 | Bouwt hardop een testtabel | Zegt de randgevallen voor |
| 0:23 | Controle 2 | 10 | Wisbordvraag: waar komt verwacht vandaan? | Schrijft een letter op |
| 0:25 | Uitleg: `assert` | 11 | Schrijft drie rijen als `assert` | Voorspelt wat regel 13 doet |
| 0:29 | Controle 3 | 12 | Wisbordvraag: wat gebeurt er? | Schrijft een letter op |
| 0:31 | Begeleide inoefening, controle 4 | 13 | Doet rij 1 voor, test daarna versie B en C | Opdracht 1 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 7 minuten, en de klas zegt vóór klik 2 en 3 de leeftijden voor.

> **Loopt de les uit?** Test op slide 13 alleen versie B. Is dat niet genoeg, kort het zelfstandig werken in tot 6 minuten; opdracht 3a (havo) en opdracht 4 (vwo) worden dan huiswerk. Sla slide 11 (`assert`), controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Het programma geeft geen melding en toch een verkeerde uitkomst. Welke soort fout? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (denkfout).
- A of B: haalt de soorten door elkaar; die geven altijd een melding.
- D: gelooft een programma dat geen melding geeft.

Vraag daarna: "Hoe kom je er dan achter?" Je moet zelf weten wat eruit hoort te komen. Schrijf op het bord `leeftijd = 12` met `if leeftijd < 12: print("kind")` en `else: print("volwassene")`. Vraag: "Wat print dit?" `volwassene`, want 12 is niet kleiner dan 12. Wie `kind` zegt, leest `<` als `<=`.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Tests in het midden bewijzen weinig; de fout zit op de grens | Namen van de soorten |
| 1 | 7 | Drie soorten testgevallen; bij elke grens een paar | Tekst waar een getal hoort (opdracht 5); `try` |
| 2 | 9 | Verwacht komt uit de eis, vóór je uitvoert | De code lezen om tests te bedenken |
| 3 | 11 | Een rij van de tabel als `assert`: niets is goed, een `AssertionError` is fout | pytest, een apart testbestand |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over randen of grenzen. Bewaar versie B en C voor slide 13.

1. Slide 3: drie tests van `oordeel` kloppen. Op het wisbordje: is de functie goed, ja of nee? Turf. De meesten schrijven ja.
2. Slide 4, versie A: "Er zit één fout in. Wie vindt hem in zo weinig mogelijk tests?" Vraag bij elk cijfer eerst "Wat verwacht je?" en klik dan. De klas schrijft mee (werkblad, Ontdekken).
3. Noemt iemand meteen 5,5, zeg dan: "Bewaar hem." Laat eerst drie of vier gewone tests slagen. Stokt het: "Waar zou de schrijver zich vergist kunnen hebben?"
4. Bij 5,5: verwacht voldoende, gekregen onvoldoende. Zet **Toon de grenzen** aan: vier stukken.
5. Een leerling zegt waar je fouten vindt. Dan slide 5: "Fouten zitten op de rand."

**Slide 7, 2 minuten.** De drie soorten. Laat de klas bij `oordeel` de grenzen tellen en bij elke grens het paar noemen. Noem opdracht 5 voor tekst waar een getal hoort.

**Verbinding:** een test is het naspelen uit D2.2, met een verwachte uitkomst. De `assert` op slide 11 is het opnieuw testen uit D1.24, maar dan door de computer.

## Voordoen (hardop denken)

Kan de klas een rij niet voorzeggen, ga dan een klik terug en laat een leerling die rij uit de eis halen.

**Slide 9, 7 minuten.** De eis van `tarief(leeftijd)` in vier regels; de code staat er niet bij. Stel jezelf steeds dezelfde drie vragen: "Welke stukken zijn er?", "Waar liggen de grenzen?" en "Wat mag niet?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik lees de code niet. Ik lees de eis." |
| 1 | "Drie groepen, dus drie gewone waarden: 8, 30 en 70. Ik verwacht kind, volwassene, senior." |
| 2 | "Waar houdt kind op? Bij 11. Volwassene begint bij 12. Aan elke kant één." |
| 3 | "De tweede grens: 64 is nog volwassene, 65 is senior." |
| 4 | "Wat mag niet? Een leeftijd onder de 0: ongeldig." |
| vóór 5 | "Verwacht is vol en ik heb nog niets uitgevoerd. Wie durft te zeggen dat alle negen kloppen?" |
| 5 | "Acht kloppen. Bij 65 verwacht ik senior en krijg ik volwassene: een fout op de rand." |
| na 5 | "Had ik verwacht pas na het uitvoeren ingevuld, dan had ik deze fout goedgekeurd." |

**Slide 11, 4 minuten.** Drie rijen van de tabel als code, onder de functie. De functie staat op regel 1 tot en met 9, dus de asserts beginnen bij regel 11.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "assert betekent: ik beweer dat dit waar is. Is het waar, dan gebeurt er niets. Geen nieuws is goed nieuws." |
| vóór 1 | "Regel 11 en 12 kloppen. Wat gebeurt er bij regel 13?" |
| 1 | "Niet waar: het programma stopt met een AssertionError op regel 13. De print komt niet meer." |
| 2 | "Ik herstel de functie en voer opnieuw uit. Nu zie ik alleen mijn print. Deze tests bewaar ik." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Gratis verzending vanaf 20 euro. Welke invoer is een randgeval? | B (20) | 1 | Slide 4, **Toon de grenzen**: samen de paren aanwijzen |
| 2 | 10 | Waar haal je de kolom verwacht vandaan? | D (uit de eis) | 2 | Terug naar slide 9, klik 4 en 5 |
| 2b | 10 | `oordeel(5.5)` zonder dat je weet wat eruit moet komen. Is dat een testgeval, ja of nee? | Nee | 2 | Slide 9: een testgeval heeft een verwacht uit de eis |
| 3 | 12 | Wat gebeurt er als je dit uitvoert? | A (`AssertionError` op regel 5) | 3 | Slide 11: de asserts hardop één voor één uitvoeren |
| 3b | 12 | Is `print(tarief(65))` een assert, ja of nee? | Nee | 3 | Slide 11: een assert beweert wat waar is en stopt als dat niet zo is |
| 4 | 13 | Je twee randgevallen bij de bovenste grens, met verwacht | 10 voldoende, 10,5 (of 11) ongeldig | 1, 2 | Samen de paren aanwijzen voordat je de versies test |

Wat een fout antwoord betekent:

- Moment 1, A of C: noemt een gewoon geval. D: noemt een ongeldige invoer.
- Moment 2, A of B: haalt verwacht uit de code of het programma, en neemt zo de fout van de schrijver over.
- Moment 2b, ja: de leerling vergeet dat een testgeval een verwachte uitkomst heeft. Moment 3b, ja: de leerling haalt print en assert door elkaar.
- Moment 3, B: denkt dat `assert` nooit stopt. C: denkt dat `assert` iets print. D: denkt dat elke `assert` stopt, of rekent `8 // 2` fout.
- Moment 4, 9 en 10: blijft aan één kant van de grens. Bij 10 "ongeldig": leest "boven de 10" als "vanaf 10", precies de fout van versie B.

**Slide 13, 5 minuten: werkblad opdracht 1.** Twee nieuwe versies van `oordeel`, elk met een andere fout.

1. Rij 1 (gewoon) vul je op het bord in; de klas zegt voor.
2. Rij 2 en de randgevallen bij 5,5 in tweetallen.
3. De randen bij 10 en bij 1 alleen.
4. Moment 4 op het wisbordje.
5. Test daarna op versie B en C de waarden die de klas noemt. Vraag: "Wiens tabel had deze fout gevangen?"

## Zelfstandig werken

**Slide 14, 9 minuten.** Begin pas als moment 4 goed ging; doe anders eerst opdracht 2a en de eerste twee rijen van 2b klassikaal. De eerste twee minuten werkt iedereen alleen. Eerst verwacht invullen, dan pas uitvoeren.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | Verzendkosten: testtabel, de fout vinden en herstellen | in de les | in de les |
| 3a | Voorspellen wat vier asserts doen | in de les | huiswerk |
| 3b tot en met 3d | De asserts uitvoeren en aanvullen | huiswerk | huiswerk |
| 4 | Randen bij een lijst, en een gat in de eis | extra | 4a tot en met 4c in de les, rest thuis |
| 5 | Tekst die geen getal is | extra | huiswerk |
| 6 | Een test die liegt, en tests voor je eigen functie | extra | extra |

Huiswerk: havo ongeveer 10 minuten, vwo ongeveer 25 minuten, met een computer. Opdracht 2 en 4 kunnen op papier: de leerling spoort de code om "gekregen" te vinden.

Loop eerst langs wie bij moment 4 aan één kant van de grens bleef. Vraag: "Waar slaat de uitkomst om?", "Welke waarde ligt er net naast?" en "Heb je verwacht ingevuld voordat je de code las?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** `mag_erin(lengte)` geeft `True` als je 120 cm of langer bent. Drie vragen op een briefje met naam, inleveren bij de deur.

1. Geef een gewoon geval en twee randgevallen. (doel 1: bijvoorbeeld 150, en 120 en 119)
2. Wat verwacht je bij elk van de drie? (doel 2: `True`, `True`, `False`)
3. Schrijf één randgeval op als assert. (doel 3: `assert mag_erin(120) == True`)

Twee randgevallen aan dezelfde kant (120 en 121) of 120 als gewoon geval: het paar zit er nog niet in. Is minder dan 80% goed bij vraag 1, begin D2.4 met één eis waarbij de klas het paar op het wisbordje schrijft. Is minder dan 80% goed bij vraag 3, laat de klas daar eerst bij één rij voorspellen wat de `assert` doet.

**Slide 16, 1 minuut.** "Lezen, fouten zoeken en testen kun je nu alle drie. In D2.4 heb je ze samen nodig, bij code die iemand anders schreef."

## Differentiatie havo/vwo

- **Havo:** testgevallen kiezen bij een eis met getallen, de testtabel invullen en asserts lezen (opdracht 2 en 3a). Zelf asserts schrijven gebeurt thuis (3b tot en met 3d).
- **Vwo:** kiest randgevallen bij een functie met een lijst (opdracht 4) en ontdekt dat een test ook een gat in de eis kan aanwijzen. Thuis opdracht 5: invoer die geen getal is.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** opdracht 1 nog een keer met de getallenlijn erbij; bij opdracht 2 eerst alleen 2a en 2b.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een invoer met de verwachte uitkomst | testgeval | Eén invoer met wat er volgens de eis uit moet komen | `oordeel(5.5)`, verwacht voldoende | Een invoer zonder verwachting |
| Waar de uitkomst omslaat | rand | Een paar: aan elke kant van de grens één waarde | 10 en 10,5 bij de bovenste grens | Een rare waarde zoals 1000 |
| Een test als regel code | assert | Doet niets als hij waar is, stopt als hij niet waar is | `assert tarief(65) == "senior"` | Een `print` van de uitkomst |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Als het één keer werkt, werkt het | Schrijft ja bij slide 3 | De klas laten stemmen (slide 3) | Drie vinkjes en toch een fout (slide 4) | [Bijlsma e.a. (2021)](https://doi.org/10.1109/icse-seet52601.2021.00029), §VIII, punt 3 |
| Willekeurige testwaarden zijn genoeg | Kiest tien waarden in het midden | "Wat verwacht je?" bij elke test (slide 4) | 8, 2, 6 vinden niets, 5,5 wel | [Bijlsma e.a. (2021)](https://doi.org/10.1109/icse-seet52601.2021.00029), §VII.C (wrong test strategies) |
| Een randgeval is een rare of grote waarde (de rand is waar de uitkomst omslaat) | Noemt 1000 of −3 bij moment 1 | De rand is waar de uitkomst omslaat (slide 7) | "Bij welke waarde verandert het antwoord?" | [Bijlsma e.a. (2021)](https://doi.org/10.1109/icse-seet52601.2021.00029), §VI.F (boundary values) |
| Verwacht lees je af van het programma | Moment 2, A of B | De code weglaten (slide 9) | Slide 9, na klik 5 | [Bijlsma e.a. (2021)](https://doi.org/10.1109/icse-seet52601.2021.00029), samenvatting |
| Alle tests slagen, dus het programma is goed | Zegt dit bij de afsluiting | De drie tests op slide 3 laten beoordelen | Opdracht 4: de lijst met één cijfer | [Bijlsma e.a. (2021)](https://doi.org/10.1109/icse-seet52601.2021.00029), §VIII, punt 4 (incomplete test sets) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Computers met Python 3 zijn handig bij opdracht 3 en 5, maar niet nodig in de les.
- Slide 4 en 13 zijn interactief: bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. Versie A rekent 5,5 als onvoldoende, B rekent 10 als ongeldig, C rekent alles onder de 1 als onvoldoende. Ga je van de slide af, dan zijn de tests gewist.
- Slide 9 is een animatie. Je kunt erin terugklikken of naar een slide springen: het beeld blijft hetzelfde.
- De foutmelding op slide 11 en in opdracht 3 is die van Python 3.11 en nieuwer (nagelopen met 3.11 en 3.13 op 6 december 2026). Op 3.10 en ouder ontbreken de dakjes onder de assert. Een `AssertionError` heeft geen tekst achter de naam; dat hoort zo.
