# Lesplan J2.2: Practicum: een programma omzetten naar een ander paradigma

Yara stond op de lijst met voldoendes en na het ombouwen van het programma is ze verdwenen. Welke regel deed dat? De klas vindt de fout, en ziet waarom je de oude uitvoer bewaart voordat je iets verandert. Daarna gaan de leerlingen zelf aan de slag. Ze zetten een programma stap voor stap om naar een andere stijl en controleren elke keer of alles nog klopt.

| | |
| --- | --- |
| **Code** | J2.2 |
| **Domein** | J Programmeerparadigma's, subdomein J2 Keuze van een paradigma |
| **Eindtermen** | J1 (van minstens één extra paradigma de kenmerken beschrijven en er programma's in ontwikkelen en evalueren), J2 (voor een probleem een afweging maken tussen paradigma's), D2 (programmacode lezen, testen en aanpassen) |
| **Niveau** | havo en vwo, met eigen basiseisen voor het programma |
| **Duur** | 50 minuten; practicumles, de voorbereiding op de eindopdracht J2.3 |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J2.1 Welk paradigma past bij welk probleem? |
| **Volgende les** | J2.3 Eindopdracht: een programma bouwen en je paradigma verantwoorden |
| **Voorkennis** | functioneel programmeren: functies zonder bijwerkingen, `map`, `filter` en `reduce` (J1.2, J1.3); klasse, object, methode en `self` (J1.5); het herschrijven van D2.5 (de code verandert, het gedrag niet, de tests blijven gelijk), het zoekgebied van D2.2, lijst van dictionaries (D1.17); drie criteria en een keuzekaart (J2.1) |

**Aansluiting.** Uit J1.3 kent de klas `reduce` met een beginwaarde; de functionele route gebruikt het alleen in `beste`. Uit J1.5 kent ze `__init__`, `self`, attributen en methoden. Nieuw zijn een methode die een andere methode van hetzelfde object aanroept (`self.gemiddelde()`) en een klasse `Klas` met een lijst objecten; die staan als bouwsteen op het werkblad. `lambda`, `__str__`, `@property` en overerving komen niet voor.

**Dit is een practicumles.** Er komt geen nieuwe stof bij: 18 minuten uitleg, 24 minuten werken. Er is geen cijfer; de mijlpalen zijn de voorwaarde om aan J2.3 te beginnen. Wie mijlpaal 3 niet haalt, begint wel aan J2.3, maar bespreekt eerst het plan met je. Het beoordelingsmodel van het eindwerk staat in het lesplan van J2.3.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een imperatief programma stap voor stap **omzetten** naar functioneel of objectgeoriënteerd (toepassen). Je laat het zien door na elke stap de uitvoer gelijk te houden aan het vangnet.
2. in het eigen omgezette programma **aanwijzen** waar de kenmerken van het paradigma zitten (analyseren). Je laat het zien door één regel te noemen en te zeggen wat die laat zien.
3. het oude en het nieuwe programma **vergelijken** met één van de criteria begrijpelijk, wijzigbaar en testbaar, en één nadeel noemen (evalueren). Je laat het zien door een criterium met een reden en een nadeel op te schrijven.

De doelen komen op slide 5, na de ontdekking: de klas heeft dan zelf gezien dat een omzetting ongemerkt een grens kan verschuiven.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over herschrijven | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Twee uitvoeren naast elkaar | Zoekt in tweetallen de oorzaak |
| 0:08 | Leerdoelen en route | 5 en 6 | Noemt de doelen, deelt bij slide 6 het werkblad uit | Leest mee op het werkblad |
| 0:11 | Controle 1 | 7 | Wisbordvraag over de grens | Schrijft een letter op |
| 0:13 | Voordoen | 8 | Zet `is_voldoende` om, met het vangnet | Voorspelt wat misgaat |
| 0:18 | Controle 2 | 9 | Wisbordvraag over `self` | Schrijft een letter op |
| 0:20 | Practicum, deel 1 | 10 | Doet de eerste stap samen, loopt rond | Werkblad stap 1 tot en met 3 |
| 0:30 | Controle 3 | 11 | Wisbordvraag: de uitvoer klopt niet meer | Handen van het toetsenbord |
| 0:32 | Practicum, deel 2 | 12 | Loopt rond, tekent mijlpaal 2 af | Werkblad stap 4 en 5, dan 6 |
| 0:46 | Afsluiting | 13 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten.

> **Loopt de les uit?** Sla op slide 8 de klik over waarin `self` ontbreekt en stel controle 2 mondeling. Kort het werken niet in. Sla controle 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Je zet een programma om. Wat mag niet veranderen? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (het gedrag).
- A: draait het om; de code verandert juist.
- C: denkt dat een paradigma een taal is. De drie programma's van J1.7 waren allemaal Python.
- D: het aantal regels mag veranderen.

Vraag daarna mondeling: "Wat staat er bij `gemiddelde([4.0, 6.0])` na de lus in `totaal`, en wat geeft de functie terug?" (10.0 en 5.0). Wie dit niet kan nalopen, is niet klaar om het programma om te zetten; loop de regels dan samen na.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | De uitvoer van het oude programma, met de grensgevallen, is je vangnet | `assert`, testprogramma's |
| 1 | 6 | Vier mijlpalen | Een cijfer |
| 2 | 8 | Eén stuk tegelijk omzetten, na elke stap het vangnet | `@property`, overerving, `lambda` |

**Slides 3 en 4, 5 minuten.** Zeg nog niets over een vangnet.

1. Tweetallen krijgen een minuut: "Het origineel heeft de regel `gemiddelde >= 5.5`. Wat ging er bij het omzetten mis?" Ze schrijven de nieuwe regel op (verwacht: `>=` werd `>`).
2. Klik 1: Yara is onvoldoende en staat niet meer in de lijst. Klik 2: Yara heeft precies 5,5.
3. Vraag: "Wie had dit gemerkt?" Alleen wie Yara had meegenomen. Dan slide 4: de naam vangnet.

Helpende vragen: "Welke leerling kun je weglaten zonder dat je iets mist?" en "Waarom is Yara belangrijk?"

**Slide 6, 2 minuten.** Wijs de vier mijlpalen aan. Havo en vwo kiezen één route; vwo zet ook `rapport` om. Mijlpaal 1 tekent de buur af. Mijlpaal 3 tekent de buur af: die vergelijkt de uitvoer regel voor regel met het vangnet. Bij mijlpaal 2 vraag je: "Wijs aan waar het paradigma zit." Mijlpaal 4 is huiswerk. Laat aan het eind van de slide de computers aanzetten en `startcode.py` openen. Daarna gaan de handen van het toetsenbord.

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Je zet `is_voldoende` om naar een methode van `Leerling`, met rechts het vangnet. Doe de objectgeoriënteerde route voor; de functionele kent de klas uit J1.7. Eén klik per stand.

De zinnen per klik staan in de notities.

Haakt een leerling af, ga dan terug naar de laatste groene stand en vraag wat daar verandert.

## Begeleide inoefening en controle van begrip

**Wij doen, slide 10, van 0:22 tot 0:24.** Eerst draait iedereen `startcode.py`, vergelijkt met het vangnet en omcirkelt een route; de buur tekent mijlpaal 1 af. Daarna doet de klas de eerste stap van het werkblad samen, op wisbordjes. Functioneel: wat wordt `gemiddelde` met `sum` en `len`? Objectgeoriënteerd: wat komt er in `__init__` van `Leerling`? Help met een vraag, niet met het antwoord: "Wat weet je nu al?" Daarna werkt iedereen alleen.

Bij de controlemomenten antwoordt iedereen tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke leerling laat een fout bij de grens zien? | D (Yara) | 1 | Slide 3 nog eens: "Wie liet het verschil zien?" |
| 2 | 9 | Wat ontbrak er in de methode? | A (`self.` voor `cijfers`) | 1 en 2 | "Waar komt `cijfers` vandaan in `is_voldoende`?" |
| 3 | 11 | De uitvoer klopt niet meer. Wat doe je eerst? | C (de laatste stap bekijken) | 1 | Laat één afwijkende uitvoer zien; de klas wijst de laatste stap aan |

Wat een fout antwoord betekent:

- Moment 1, B (Noor): zit onder de grens en verandert niet als `>=` een `>` wordt. A of C: ver van de grens.
- Moment 2, B, C of D: die stonden er al. De leerling kijkt niet welke namen in de methode bestaan.
- Moment 3, B (het vangnet aanpassen): dan verander je het gedrag. Vraag: "Wat blijft er dan over van het vangnet?" A of D: tijd verspillen of op toeval hopen.

**Aftekenen.** Je tekent alleen mijlpaal 2 af, van 0:26 tot 0:44: zet een paraaf achter de naam op de klassenlijst en op het werkblad. Mijlpaal 1 tekent de buur af. Mijlpaal 3 tekent de buur af: die vergelijkt de uitvoer regel voor regel met het vangnet.

| Mijlpaal | Wat je ziet | Wanneer |
| --- | --- | --- |
| 1 | De route staat op het werkblad en `startcode.py` geeft de zes regels van het vangnet; de buur tekent af | rond 0:22 |
| 2 | Eén stuk is omgezet en de uitvoer klopt nog; de leerling wijst aan waar het paradigma zit; jij tekent af | 0:26 tot 0:44 |
| 3 | De uitvoer is gelijk: havo regel 1 en 2, vwo alle zes; de buur tekent af | rond 0:46 |
| 4 | De vergelijking in vier zinnen, ingeleverd bij J2.3 | huiswerk |

Bij mijlpaal 2 is goed: een functie zonder bijwerking met `map` of `filter`, of een klasse met attribuut en methode. Niet goed: "hier staat `def`".

## Zelfstandig werken

**Slides 10 en 12, 24 minuten** (10 en 14), met controle 3 ertussen. Begin pas als controle 1 en 2 goed gingen; doe anders eerst het voordoen opnieuw met de functionele route. De leerlingen werken alleen; hardop meedenken met de buur mag. Na het wij doen werkt iedereen twee minuten zonder hulp; daarna eerst een hint achter op het werkblad, dan de buur, dan jij.

| Stap | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 en 2 | vastzetting | Opstarten, vergelijken, route kiezen (mijlpaal 1) | in de les | in de les |
| 3 | vastzetting | Eerste stuk omzetten (mijlpaal 2) | in de les | in de les |
| 4 | vastzetting | `namen_voldoende` en `beste` omzetten | in de les | in de les |
| 5 | verdieping | `rapport` omzetten | extra | in de les |
| 6 | synthese | De vergelijking in vier zinnen (mijlpaal 4) | huiswerk | huiswerk |
| 7 | synthese | Een nieuwe eis in beide versies doorvoeren | extra | huiswerk |

Deel 2 is krap: wat niet af is, wordt huiswerk, en mijlpaal 3 mag voor havo ook aan het begin van J2.3. Huiswerk: havo ongeveer 20 minuten (stap 6), vwo ongeveer 30 minuten (stap 5 afmaken, 6 en 7). Zonder computer thuis schrijft een leerling de aanpassing op papier en test die de volgende les.

Tijdbewaking:

- 0:22: iedereen heeft een route en een uitvoer die klopt (mijlpaal 1).
- 0:30: controle 3, ook voor wie nog typt.
- 0:44: "Handen van het toetsenbord. Schrijf in je logboek wat af is en wat je thuis doet."

Wie bij een controle fout had, maakt eerst met jou stap 3. Wat je vaak ziet, en wat je dan vraagt:

- Het oude programma staat er nog naast: "Welk deel gebruik je nu echt?"
- `print(filter(...))` zonder `list`: "Wat zie je op het scherm?"
- `self` vergeten in een methode (`NameError`) of tussen de haakjes (`TypeError` over het aantal argumenten).
- Een functie met `print` in plaats van `return`: "Wat kan `map` met een functie die niets teruggeeft?"
- Elke stap: "Hoe weet je dat deze stap het gedrag niet veranderde?"

## Afsluiting (exit-ticket)

**Slide 13, 4 minuten.** Drie vragen op een briefje, met naam, inleveren bij de deur:

1. Wat bleef gelijk en wat veranderde bij je omzetting? (doel 1; de uitvoer bleef gelijk, de code veranderde)
2. Wijs aan waar het paradigma zit: noem één regel en wat die laat zien. (doel 2)
3. Kies één criterium: is je nieuwe versie beter, slechter of gelijk? Waarom? (doel 3)

Na de les: vraag 3 met reden … %, "beter" zonder reden … %. Is minder dan 80% goed, laat dan aan het begin van J2.3 een vergelijking met reden zien. Vooruitblik: volgende les start de eindopdracht, met een eigen probleem.

## Differentiatie havo/vwo

- **Havo:** één route, `namen_voldoende` en `beste` omzetten (stap 1 tot en met 4), thuis de vergelijking. Het vangnet voor mijlpaal 3 zijn de eerste twee regels.
- **Vwo:** ook `rapport` (stap 5), alle zes regels, en thuis de nieuwe eis (stap 7).
- **Sneller klaar:** zet één functie ook in de andere route om en zeg welke je beter vindt voor dit programma.
- **Meer steun nodig:** leg de stappen van slide 8 naast het werkblad en zet alleen `namen_voldoende` om.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Vangnet | vangnet | De uitvoer van het oude programma, met de grensgevallen erin | De zes regels van `startcode.py` | Een test die je aanpast tot hij klopt |
| Omzetten | omzetten | De code veranderen en het gedrag gelijk houden | `is_voldoende` van functie naar methode | Opnieuw beginnen met een lege pagina |
| Zoekgebied | zoekgebied | De code die veranderde sinds de uitvoer nog klopte | De laatste stap | Het hele programma |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Klopt de uitvoer bij gewone invoer, dan klopt alles | "Het geeft hetzelfde" na één proef | Slide 3 (Yara op de grens) | Het vangnet moet de grensgevallen bevatten | [Bijlsma e.a. (2021)](https://doi.org/10.1109/ICSE-SEET52601.2021.00029), §V.B.1a (Happy path testing), zoals genummerd in de [arXiv-versie](https://arxiv.org/abs/2102.09368) |
| Een klasse is een dictionary in een andere vorm | Zet functies zonder methoden in een klasse | Vraag bij het voordoen welke gegevens bij welk gedrag horen | Dezelfde vraag, bij de eigen code | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 143 (Holland e.a., 1997) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling. Deel het uit bij slide 6: eerder verklapt het de ontdekking over Yara.
- `startcode.py` in deze map (46 regels). Zet het vooraf op de computers; de code staat ook op het werkblad.
- Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny). Laat ze aan het eind van slide 6 aanzetten.
- Wisbordjes en stiften, de klassenlijst voor de parafen, briefjes voor het exit-ticket.
- Slide 6 en 8 zijn interactief en werken met klikken: op slide 8 zijn geslaagde tests groen en falende rood. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
