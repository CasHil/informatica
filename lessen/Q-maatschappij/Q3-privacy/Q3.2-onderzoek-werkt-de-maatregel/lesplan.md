# Lesplan Q3.2: Onderzoeken of een privacymaatregel werkt

De halve klas krijgt een kaartje waarop locatie delen al aan staat, de andere helft een kaartje waarop het uit staat. Wat doen ze? Pas daarna hoort de klas dat ze zelf het onderzoek was. Is het verschil echt, of gewoon toeval? De leerlingen schudden de kaartjes opnieuw om dat uit te zoeken. Daarna zetten ze zelf een onderzoek op en schrijven ze een conclusie die niet te veel beweert.

| | |
| --- | --- |
| **Code** | Q3.2 |
| **Domein** | Q Maatschappelijke en individuele invloed van informatica (keuzethema), subdomein Q3 Privacy |
| **Eindtermen** | Q3 (effecten van technische, juridische en sociale maatregelen onderzoeken), D1 (een programma lezen dat een meting uitvoert) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | Q3.1 Privacy beschermen met techniek, wet en gedrag |
| **Volgende les** | Q4.1 Kunst, muziek en games in een digitale wereld |
| **Voorkennis** | maatregel, de drie soorten (technisch, juridisch, sociaal), het gat en de kleinste groep k ([Q3.1](../Q3.1-privacy-beschermen/lesplan.md)); een dictionary als teller en `.get`, `.values()`, `min` (D1.14, D1.16); een lijst van dictionaries (D1.17); de schudtest uit [O2.4](../../../O-usability/O2-gebruikerstesten/O2.4-twee-versies-vergelijken/lesplan.md) is een gewone bonus, geen voorwaarde |

**Voor de les.** Uit Q3.1 kent de klas de ledenlijst van zwemclub De Brasem, de drie soorten maatregelen, het gat en k. Lees de exit-tickets van Q3.1; vragen over "het gat" kun je bij slide 13 beantwoorden. De schudtest staat ook in O2.4. Heeft de klas O2.4 gehad, zeg dan dat dit dezelfde test is; anders gebruik je alleen "hoe vaak" en nooit het woord toevalskans. Significantie, p-waarden en steekproefgrootte blijven weg. Knip vóór de les de kaartjes A en B uit (achteraan het werkblad), half A en half B, in een bakje.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een maatregel een onderzoek **opzetten** met een doel, een meting en een vergelijking (toepassen). Je ziet het bij controle 1 en 5, opdracht 2 en 3 en exit-ticket vraag 1;
2. bij een verschil tussen twee groepen **beoordelen** of het toeval kan zijn, door te lezen hoe vaak schudden een even groot verschil geeft (evalueren). Je ziet het bij controle 2 en 3, opdracht 1 en exit-ticket vraag 2;
3. een conclusie **schrijven** in drie delen (uitkomst, bewijst wel, bewijst niet) en een te sterke conclusie herkennen (toepassen). Je ziet het bij controle 4, opdracht 4 en exit-ticket vraag 3.

De doelen komen op slide 5, nadat de klas met de kaartjes heeft ervaren dat een verschil nog niets bewijst.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over k, traceervraag uit D1.14 | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Deelt kaartjes uit, telt, typt de getallen in | Trekt een kaartje, voorspelt, opdracht 1a en 1b |
| 0:12 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg, voordoen, controle 1 | 6 en 7 | Doel, meting, vergelijking | Kiest de meting |
| 0:18 | Uitleg, voordoen, controle 2 en 3 | 8 tot en met 10 | Schudt de kaartjes opnieuw | Telt de gele balken, opdracht 1c |
| 0:26 | Uitleg en controle 4 | 11 tot en met 14 | Het programma dat k meet, de conclusie in drie delen | Voorspelt, kiest de te sterke conclusie |
| 0:34 | Begeleide inoefening, controle 5 | 15 | De tweede stap | Opdracht 2 |
| 0:39 | Zelfstandig werken | 16 | Loopt rond | Havo 3 en 4, vwo 4 en 5a |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 11 tot en met 13: 7 minuten, met op slide 12 een voorspelling op het wisbordje.

> **Loopt de les uit?** Sla slide 11 en 12 (het programma) en controle 3 over. Het zelfstandig werken wordt dan 5 minuten en opdracht 4 wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** "k = 2 in een ledenlijst. Wat betekent dat?" Bordjes tegelijk omhoog.

- Goed: A (er passen minstens twee leden bij je gegevens).
- B: verwart k = 2 met "staat alleen". Teken op het bord drie groepen: 1, 2 en 3.
- C of D: haalt er iets bij wat niet in de lijst staat.

Schrijf daarna op het bord: `totaal = 0`, `for getal in [4, 1, 5]:`, `    totaal = totaal + getal`. Vraag met een naamstokje: "Welke waarde heeft totaal na de lus?" (10). Wie dit niet kan volgen, kan straks de code van slide 11 niet volgen; doe dan één ronde samen op het bord.

Zeg: "Vorige les zeiden we dat een grotere k iemand moeilijker te vinden maakt. Hoe weten we dat een maatregel echt werkt?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Een standaardinstelling verandert wat mensen doen, maar een verschil kan toeval zijn | Het woord schudtest |
| 1 | 6 | Een onderzoek heeft drie vragen: doel, meting, vergelijking | Onderzoeksontwerp in het algemeen |
| 2 | 8 | Toeval testen door opnieuw te schudden en te tellen | Kansen uitrekenen |
| 3 | 11 tot en met 13 | Een programma kan meten; een conclusie heeft drie delen | Statistische toetsen |

**Slides 3 en 4, 9 minuten.**

1. Slide 3: elke leerling trekt een kaartje uit het bakje en laat het aan niemand zien. Zeg niet dat de kaartjes verschillen.
2. Iedereen schrijft D of N op het kaartje. Haal ze op en deel pas daarna het werkblad uit. Vertel dan het verschil: op A stond het delen aan, op B uit. Iedereen vult opdracht 1a in (welk kaartje deelt vaker?). Tel daarna.
3. Slide 4: typ de getallen in. Iedereen vult opdracht 1b in.
4. Vraag: "Bewijst dit dat de standaard iets doet?" Laat drie meningen horen, zonder oordeel. Helpende vragen: "Wat als één leerling iets anders had gekozen?" en "Krijgen we morgen met een andere klas hetzelfde?"
5. Noem na de uitslag kort het onderzoek van Johnson en Goldstein (2003) naar orgaandonatie: standaardinstellingen sturen gedrag.

Geen kaartjes? Verdeel de klas dan in twee helften. Dat werkt, maar de groepen kunnen dan al verschillen; dat is een goed gesprek bij controle 3.

**Slide 11, 3 minuten.** Loop `kleinste_groep` na met het lid `{"wijk": "741", "geslacht": "v"}` en de velden `["wijk", "geslacht"]`. Zeg de waarden hardop: `sleutel` wordt `""`, dan `"741 "`, dan `"741 v "`; `groepen` wordt `{"741 v ": 1}`. Vraag bij klik 2: "Welke zin uit Q3.1 is dit?" (een groep is een stel rijen die precies hetzelfde zijn).

**Slide 12, 2 minuten.** De klas voorspelt de drie uitkomsten op het wisbordje (3, 3 en 1). Een leerling legt uit waarom twee kolommen samen een kleinere k geven: ieder apart lijken ze veilig, samen wijzen ze iemand aan.

**Slide 13, 2 minuten.** Eén klik per deel. Zeg: "Hoe sterker het woord, hoe meer bewijs je nodig hebt. 'Veilig' is een sterk woord." En: "Een voorbeeld laat zien wat kan gebeuren; het is geen meting." Q4.1 bouwt daarop voort.

## Voordoen (hardop denken)

**Slide 6, 3 minuten.** Eén klik per vraag.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik wil weten of 'standaard uit' helpt. Wat moet het tegenhouden? Dat je zomaar je locatie deelt, zonder erbij na te denken." |
| 2 | "Welk getal laat zien of dat lukt? Hoeveel leerlingen er delen. Niet hoe leuk ze de app vinden: het getal moet over het doel gaan." |
| 3 | "Waarmee vergelijk ik? Twaalf van veertien delen: is dat veel? Ik vergelijk met een groep die de andere standaard kreeg. Daarom had iedereen een willekeurig kaartje." |

**Slide 8, 5 minuten.** De schudtest.

1. Zeg: "Stel dat de letter op het kaartje niets uitmaakt. Dan schud ik alle kaartjes opnieuw en verdeel ik ze willekeurig over A en B. Hoe groot is het verschil dan?"
2. Klik op **Schud 1 keer**, dan **10 keer**, dan **100 keer**. De gele balken zijn de keren met een verschil dat even groot is als dat van de klas, of groter.
3. Vraag: "In hoeveel van de keren was het verschil even groot? Is dat vaak of zelden?" De klas zegt de conclusie: alleen bij zelden is het waarschijnlijk geen toeval.
4. Iedereen vult werkblad opdracht 1c in.

Met de voorbeeldgetallen (12 van 14 tegen 5 van 14, 50 procentpunten) is het verschil in ongeveer 2% van de schudbeurten even groot. Met de getallen van de klas is dat anders, en dat is precies het punt.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Wachtwoordmanager tegen gehackte accounts: welke meting past? | B (hoeveel accounts gehackt worden) | 1 | Slide 6: "Gaat dit getal over het doel?" |
| 2 | 9 | Welk verschil is het minst waarschijnlijk toeval? | C (11 tegen 3 van 12) | 2 | Typ 9 en 6 in op slide 8 en schud 100 keer |
| 3 | 10 | Waarom trokken jullie een willekeurig kaartje? | A (zodat de groepen niet al verschillen) | 1 en 2 | "Als alle sportieve leerlingen A hadden gekozen, wat weet je dan?" |
| 4 | 14 | Welke conclusie is te sterk? | D (daarom is de lijst veilig) | 3 | Slide 13: "Welk woord is groter dan het bewijs?" |
| 5 | 15 | Waarmee vergelijk je bij de tweede stap? | Een groep zonder, of dezelfde school ervoor | 1 | Maak opdracht 2c klassikaal |

Wat een fout antwoord betekent:

- Moment 1, A: meet gebruik in plaats van effect. C: meet smaak. D: meet een tussenstap.
- Moment 2, A, B of D: kijkt of er een verschil is, niet hoe groot het is vergeleken met toeval. Vraag: "Zou je dit ook zien als niets uitmaakt?"
- Moment 3, B: blind testen is hier niet de reden. C: willekeurig is eerlijker, niet sneller. D: een vooroordeel.
- Moment 4, A, B of C: leest "te sterk" niet goed. A is precies wat k = 3 bewijst, B en C zijn eerlijke grenzen.
- Moment 5, "kijken of het lukt": er is niets om mee te vergelijken. "Het kwartaal ervoor" is goed, maar zwak: vraag wat er in dat kwartaal nog meer anders was.

**Slide 15, 5 minuten: werkblad opdracht 2.**

1. Klik 1: zeg het doel voor (minder gehackte leerlingaccounts).
2. Klik 2: een tweetal zegt de meting (gehackte accounts per 100 leerlingen per kwartaal).
3. Klik 3: iedereen schrijft alleen de vergelijking op het wisbordje. Dat is controle 5.

## Zelfstandig werken

**Slide 16, 7 minuten.** Begin pas als moment 2 en 5 goed gingen; maak anders eerst opdracht 2c klassikaal. Zeg: "Werk alleen. De eerste twee minuten zonder hulp. Vast? Eerst je buur, dan ik."

| Opdracht | Inhoud | Havo | Vwo | Tijd |
| --- | --- | --- | --- | --- |
| 3 | Zelf een onderzoek opzetten | in de les | overslaan | 4 minuten |
| 4 | Een conclusie in drie delen | in de les | in de les | 3 minuten |
| 5a | Dezelfde percentages, meer kaartjes | extra | in de les | 4 minuten |
| 5b tot en met d | De meldingen van datalekken | extra | huiswerk | 5 minuten |
| 6 | Python: k meten, een functie aanpassen (d en e vwo) | huiswerk | huiswerk | 15 minuten |

Wie bij moment 2 of 5 fout had, maakt eerst met jou opdracht 2c. Vraag bij het rondlopen: "Gaat je meting over het doel?" Wie thuis geen computer heeft, maakt 6a op papier.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. De school wil dat leerlingen minder wachtwoorden delen en geeft er een les over. Noem het doel, de meting en de vergelijking. (doel 1)
2. Bij kaartje A deelden 9 van de 12, bij kaartje B 6 van de 12. Wat kun je zeggen? (doel 2; 25 procentpunten, maar bij 12 tegen 12 komt dat bij toeval in ongeveer 4 van de 10 keer voor: dit bewijst nog niets)
3. Schrijf één zin die zegt wat een uitkomst niet bewijst. (doel 3)
4. Wat snap je nog niet?

Na de les: vraag 1 alle drie goed … %, twee goed … %. Vraag 2 "bewijst niets, meer kaartjes nodig" … %, "A deelt meer, dus het werkt" … %. Vraag 3 met een echte grens … %. Heeft minder dan 80% vraag 2 goed, stel dan bij het eerste voorbeeld in Q4.1 de vraag "Bewijst dit iets?"

**Slide 18.** Vooruitblik op Q4.1: hoe verandert techniek wat mensen maken?

## Differentiatie havo/vwo

- **Havo:** een onderzoek opzetten (opdracht 2 en 3) en een conclusie in drie delen schrijven (opdracht 4). De schudtest lezen als "hoe vaak even groot", zonder kansen.
- **Vwo:** opdracht 5: dezelfde percentages zijn bij meer kaartjes sterker bewijs, en een meting kan iets anders meten dan je bedoelt (meldingen van datalekken).
- **Sneller klaar:** opdracht 6a op papier.
- **Meer steun nodig:** opdracht 2 met zinsbeginnen: "Het doel is …", "Ik meet …", "Ik vergelijk met …".

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Onderzoek naar een maatregel | onderzoek | Doel, meting en vergelijking | Gehackte accounts per 100 leerlingen, voor en na de tweede stap | "Kijken of het lukt" |
| Toeval testen | schudtest | Opnieuw verdelen en tellen hoe vaak het verschil even groot of groter is | 100 keer schudden en de gele balken tellen | Een formule voor kansen |
| Wat een uitkomst niet laat zien | bewijst niet | De grens van de conclusie | "Dat de lijst veilig is" | Een tweede uitkomst |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een verschil tussen de groepen in de steekproef is een echt verschil | "A deelt meer, dus het werkt" | Laat eerst voorspellen, vraag dan "kan dit toeval zijn?" | Slide 8: schud en tel de gele balken | [Castro Sotos e.a. (2007)](https://doi.org/10.1016/j.edurev.2007.04.001), §3.1.1, pp. 101–102 (wet van de kleine aantallen) |
| Zelfde percentages, zelfde bewijs | Opdracht 5a: "gelijk" | Noem bij controle 2 de groepsgrootte | Laat de tabel van werkblad opdracht 5 zien: bij 120 per groep was een even groot verschil er 0 of 1 keer van de 5000, bij 12 per groep ongeveer 2000 keer | [Castro Sotos e.a. (2007)](https://doi.org/10.1016/j.edurev.2007.04.001), §3.1.1, pp. 101–102 (wet van de kleine aantallen) |
| Zelf of systematisch indelen is eerlijker dan loten | Moment 3 | Laat de kaartjes zelf trekken | Wie zelf kiest, bepaalt de groep al | [Fry (2017)](https://fpce.uc.pt/iase-web/documents/dissertations/17.ElizabethBrondosFry.Dissertation.pdf), pp. 25–26, over Garfield, delMas en Chance (2002) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling; print het blad met de kaartjes apart en deel het werkblad pas na het ophalen van de kaartjes uit).
- De kaartjes A en B, uitgeknipt, half A en half B, in een bakje.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Slide 4 en 8 zijn de schudtest: bedien hem in het venster dat de klas ziet. Typ op slide 4 de getallen van de klas in (de voorbeeldgetallen zijn 12 van 14 tegen 5 van 14); ze blijven staan als je tussen slide 4 en 8 wisselt.
- Thuis een computer met Python 3.11 of nieuwer voor opdracht 6.  Geef het programma van opdracht 6 als .py-bestand mee.
- **Bronnen en feiten** (alles hieronder is gecontroleerd tegen de bron, geraadpleegd 2026-12-07):
  - standaardinstellingen sturen gedrag: Eric Johnson en Daniel Goldstein, "Do Defaults Save Lives?", Science 302 (2003), over toestemming voor orgaandonatie in landen met opt-in en opt-out. (Science 302(5649), pp. 1338–1339; bron: Johnson en Goldstein, 2003, https://doi.org/10.1126/science.1091721, geraadpleegd 2026-12-07);
  - AVG artikel 25 lid 2 (gegevensbescherming door standaardinstellingen), artikel 33 (melding van een datalek aan de toezichthouder binnen 72 uur): Verordening (EU) 2016/679, van toepassing sinds 25 mei 2018 (bron: Verordening (EU) 2016/679, https://eur-lex.europa.eu/eli/reg/2016/679/oj, art. 25 lid 2, 33 en 99 lid 2, geraadpleegd 2026-12-07);
  - de meldplicht datalekken gold in Nederland al sinds 1 januari 2016 (Wet bescherming persoonsgegevens) en het aantal meldingen bij de Autoriteit Persoonsgegevens steeg daarna sterk (bron: Autoriteit Persoonsgegevens, Rapportages datalekken, https://autoriteitpersoonsgegevens.nl/over-de-ap/wie-zijn-wij/rapportages-datalekken, en Staatsblad 2015, 230 en 281, geraadpleegd 2026-12-07); de cijfers per jaar staan op autoriteitpersoonsgegevens.nl;
  - de schudtest is een permutatietest; de getallen bij de controles (ongeveer 40% bij 9 tegen 6 van 12, ongeveer 0,2% bij 11 tegen 3 van 12, ongeveer 2% bij 12 tegen 5 van 14) zijn met python3 berekend (20.000 keer schudden, vaste reeks).
