# Lesplan Q3.2: Onderzoek: werkt deze maatregel?

| | |
| --- | --- |
| **Code** | Q3.2 |
| **Domein** | Q Maatschappelijke en individuele invloed van informatica (keuzethema), subdomein Q3 Privacy |
| **Eindtermen** | Q3 (effecten van technische, juridische en sociale maatregelen onderzoeken), D1 (een programma lezen dat een meting uitvoert) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | Q3.1 Privacy beschermen: techniek, wet en gedrag |
| **Volgende les** | Q4.1 Kunst, muziek en games in een digitale wereld |
| **Voorkennis** | maatregel, de drie soorten (technisch, juridisch, sociaal), het gat en de kleinste groep k ([Q3.1](../Q3.1-privacy-beschermen/lesplan.md)); een dictionary als teller en `.get`, `.values()`, `min` (D1.14, D1.16); een lijst van dictionaries (D1.17); de schudtest uit [O2.4](../../../O-usability/O2-gebruikerstesten/O2.4-twee-versies-vergelijken/lesplan.md) is een gewone bonus, geen voorwaarde |

**Wat de vorige lessen opleveren.** Uit Q3.1 komen de ledenlijst van zwemclub De Brasem (12 leden, zonder namen: geboortejaar, postcode, geslacht, bijzonderheid), de drie soorten maatregel (techniek, wet, gedrag), "het gat" (wat een maatregel openlaat), de kleinste groep k en de ruil tussen veilig en bruikbaar. De ophaalvraag van slide 2 is bijna die van het exit-ticket van Q3.1 (vraag 2). Q3.1 beloofde dat deze les onderzoekt of een maatregel werkt en hoe je dat weet (de slides over het gat en de vooruitblik van Q3.1): dat is hier doel 1. Gaf Q3.1 veel fouten bij k (briefjes van vraag 2), tel dan vóór de ophaalvraag op het bord de zes leden van slide 12 (groepen 3, 3 en 1 bij wijk en geslacht samen: k = 1). De briefjes van Q3.1 met "wat snap je nog niet?" lees je vooraf: veel vragen over "gat" kun je bij slide 13 ("bewijst niet") beantwoorden.

**Schudtest en O2.4.** De schudtest (alle uitkomsten in één pot, schudden, opnieuw verdelen, tellen hoe vaak het verschil even groot is) staat ook in [O2.4](../../../O-usability/O2-gebruikerstesten/O2.4-twee-versies-vergelijken/lesplan.md) en komt daar terug in [UX2.6](../../../UX-user-experience/UX2-ontwerp/UX2.6-effecten-meten/lesplan.md). Q is een apart keuzethema: leerlingen kunnen O2.4 hebben gehad, maar hoeven niet. Deze les werkt zonder O2.4 en gebruikt dezelfde woorden: **schudtest**, **toeval**, **even groot of groter**. Heeft de klas O2.4 gehad, zeg dan: "Dit is de schudtest van O2.4. Het deel van de schudrondes met een even groot verschil is de toevalskans", en gebruik ook "aangetoond" en "niet aangetoond" bij de conclusie ("niet aangetoond" is niet "bewezen dat er niets is"). Heeft de klas O2.4 niet gehad, gebruik dan alleen "hoe vaak" en zeg "bewijst niet" in plaats van "niet aangetoond"; het woord toevalskans komt dan niet voor. Het verschil met O2.4: daar draait Python de schudtest op nullen en enen; hier schudt de klas met kaartjes en het deck, zonder code.

**Opzet.** De les is op papier, met één interactief onderdeel en een stuk Python dat de leerlingen lezen (het uitvoeren is huiswerk); de leerlingen hebben geen computer nodig in de les. Statistiek is niet nodig. De app Ritmo, de scholen en alle personen zijn verzonnen.

**Wat Q3.1 deed en wat nu komt.** Q3.1 liet zien dat elke maatregel een gat heeft en dat k te tellen is. Q3.2 vraagt het volgende: hoe weet je dat een maatregel werkt? Drie nieuwe dingen: (1) een onderzoek bestaat uit doel, meting en vergelijking; (2) een verschil tussen twee groepen kan toeval zijn, en met de schudtest zie je hoe vaak toeval zo'n verschil geeft; (3) een conclusie heeft drie delen: uitkomst, wat het wel bewijst en wat het niet bewijst. De uitkomst van het onderzoek komt uit de klas zelf, met een beknopt experiment (kaartje A tegen kaartje B). Het onderzoek van een juridische maatregel (met bronnen) is huiswerk-extra in opdracht 5b voor vwo.

**Wat bewust weg is:** significantie, p-waarde, steekproefgrootte uitrekenen, betrouwbaarheidsintervallen, enquêteontwerp. De schudtest is een beeld, geen rekenmethode: de klas telt "hoe vaak", niet "hoe waarschijnlijk".

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een maatregel een onderzoek opzetten met een doel (wat moet hij tegenhouden), een meting (welk getal laat dat zien) en een vergelijking (waarmee vergelijk je);
2. bij een verschil tussen twee groepen zeggen of het toeval kan zijn, door te lezen hoe vaak een willekeurige verdeling een even groot verschil geeft;
3. een conclusie schrijven in drie delen (uitkomst, wat dat wel bewijst, wat dat niet bewijst) en zien wanneer een conclusie te sterk is.

Waarom dit ertoe doet: bedrijven, scholen en politici zeggen vaak dat een maatregel "werkt". Wie weet hoe je dat onderzoekt, ziet wanneer een bewijs sterk is en wanneer het alleen zo klinkt. Dat heb je ook nodig voor de eindopdracht (Q4.2): een standpunt met bewijs dat een lezer kan nakijken.

De doelen komen op slide 5, na het kaartjesspel. Dat is bewust: de klas ervaart eerst dat een verschil niets bewijst zolang je niet weet of het toeval kan zijn.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over k uit Q3.1, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Deelt kaartjes uit, telt, typt de getallen in, vraagt "toeval?" | Trekt een kaartje, schrijft D of N, voorspelt, geeft een mening |
| 0:12 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1, voordoen, controle 1 | 6, 7 | Doel, meting, vergelijking, hardop denken | Zegt de volgende vraag mee, kiest de meting |
| 0:18 | Uitleg stap 2, voordoen, controle 2 en 3 | 8, 9, 10 | Schudt de kaartjes opnieuw, telt de gele balken | Voorspelt, kiest, steekt op |
| 0:26 | Uitleg stap 3, controle 4 | 11, 12, 13, 14 | Het programma dat k meet, de drie delen van een conclusie | Voorspelt uitkomsten, kiest de te sterke conclusie |
| 0:34 | Begeleide inoefening | 15 | Ik doe, wij doen, jij doet met de tweede stap | Werkblad opdracht 3 |
| 0:39 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Tijd: 3 + 9 + 1 + 5 + 8 + 8 + 5 + 7 + 4 = 50 minuten.

Loopt de les uit: sla de slides 11 en 12 (het programma) over en geef k als een getal dat de klas al kent; sla controle 3 over (het willekeurig trekken komt terug in de eindopdracht); het zelfstandig werken wordt dan 5 minuten en opdracht 4 wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit Q3.1: "k = 2 in een ledenlijst. Wat betekent dat?" Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (er passen minstens twee leden bij je gegevens).
- Wie B kiest (twee leden staan er alleen), verwart k = 2 met k = 1: een groep van één staat alleen. Teken op het bord drie groepen: 1, 2, 3.
- Wie C of D kiest, haalt iets erbij wat niet in de lijst zit.
- Brug: "Vorige les zeiden we dat een grotere k iemand moeilijker te vinden maakt. Hoe weten we dat zo'n maatregel echt werkt? Dat onderzoeken we vandaag."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een standaardinstelling verandert wat mensen doen, en een verschil tussen twee groepjes kan toeval zijn (zelf ervaren) | Nog geen woord voor "schudden", geen conclusie |
| 1 | 6 | Een onderzoek heeft drie vragen: doel, meting, vergelijking | Onderzoeksontwerp in het algemeen |
| 2 | 8 | Toeval testen door de kaartjes opnieuw te schudden en te tellen hoe vaak het verschil even groot is | p-waarde, kansen uitrekenen |
| 3 | 11, 12, 13 | Een meting kan een programma zijn; een conclusie heeft drie delen, de derde is wat het niet bewijst | Statistische toetsen, meer dan twee groepen |

**Ontdekken (slide 3 en 4, 9 minuten).**

1. Slide 3 (4 minuten): elke leerling trekt een kaartje A of B. De klas weet niet dat de kaartjes verschillen. Voorspelling op het wisbordje: welke letter deelt vaker (A, B of gelijk)? Dan schrijft iedereen D of N op zijn kaartje. Ik haal ze op en tel.
2. Slide 4 (5 minuten): ik typ de getallen in. De balken en het verschil verschijnen. Dan terug naar de voorspellingen en de vraag: "Bewijst dit dat de standaard iets doet?" Ik laat drie meningen horen, zonder oordeel. Vragen die helpen: "Wat als het één leerling anders was geweest?" "Zouden we hetzelfde krijgen met een andere klas?"

De kaartjes staan in de bijlage van het werkblad. Het verschil tussen A en B zit alleen in de woorden AAN en UIT; ik zeg dat niet voor de uitslag.

## Voordoen (hardop denken)

**Slide 6, 3 minuten (stap 1).** Eén klik per vraag. Vaste zinnen: "Wat moet het tegenhouden?" "Welk getal laat dat zien?" "Waarmee vergelijk ik?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik wil weten of 'standaard uit' helpt. Wat moet het tegenhouden? Dat je zomaar je locatie deelt, zonder erbij na te denken. Dat is mijn doel, in één zin." |
| 2 | "Welk getal laat zien of dat lukt? Hoeveel leerlingen er delen. Niet: hoe leuk ze de app vinden. Het getal moet over het doel gaan." |
| 3 | "Waarmee vergelijk ik? Een getal alleen zegt niks. Twaalf van veertien delen: is dat veel? Ik vergelijk met een groep die de standaard anders kreeg. Daarom had iedereen een willekeurig kaartje." |

**Slide 8, 5 minuten (stap 2).** De schudtest. Ik denk hardop: "Stel dat de letter helemaal niets uitmaakt. Dan zijn die D's gewoon mensen die D schreven, ongeacht hun kaartje. Ik schud alle kaartjes opnieuw en verdeel ze willekeurig over A en B. Hoe groot is het verschil dan?" Eerst één keer schudden, dan tien, dan honderd. "Kijk: in [aantal] van de [totaal] keer was een willekeurig verdeeld verschil net zo groot als dat van ons. Is dat vaak of zelden?" De gele balken zijn "even groot of groter dan ons verschil". Alleen als het zelden gebeurt, zeg ik: "dit verschil komt waarschijnlijk niet door toeval."

Voor mijzelf: met de voorbeeldgetallen (12 van 14 tegen 5 van 14, 50 procentpunten) was het verschil bij 20.000 keer schudden in ongeveer 2% van de beurten zo groot (python3). Met de eigen getallen van de klas is dat anders: dat is het punt. Bij een klein verschil (bijvoorbeeld 8 van 14 tegen 6 van 14) is het verschil vaak toeval.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. De letters van de goede antwoorden lopen af: A (voorkennis), B, C, A, D; moment 5 is een open antwoord.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Wachtwoordmanager tegen gehackte accounts: welke meting past? | B (hoeveel accounts er gehackt worden) | 1 | Slide 6 opnieuw, bij elk antwoord: "gaat dit getal over het doel?" |
| 2 | 9 | Welk verschil is het minst waarschijnlijk toeval (12 kaartjes per groep)? | C (11 van 12 tegen 3 van 12) | 2 | Schud-slide: 9 en 6 intypen, 100 keer schudden, gele balken tellen |
| 3 | 10 | Waarom trokken jullie een willekeurig kaartje? | A (zodat de groepen niet al van elkaar verschillen) | 1, 2 | "Als alle sportieve leerlingen kaartje A hadden gekozen, wat weet je dan na afloop?" |
| 4 | 14 | Welke conclusie is te sterk (na k = 3)? | D (daarom is de lijst veilig) | 3 | Slide 13 klik 2 en 3 nalopen: "Welk woord is groter dan het bewijs?" |
| 5 | 15 | Waarmee vergelijk je bij "tweede stap standaard aan"? | Een groep zonder, of dezelfde school ervoor, of willekeurig half-half | 1 | Opdracht 3c klassikaal, korter zelfstandig werken |

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 3.** Een school zet de tweede stap bij het inloggen standaard aan voor alle leerlingen.

- Ik doe: het doel (klik 1): minder gehackte leerlingaccounts.
- Wij doen: de meting (klik 2): aantal gehackte accounts per 100 leerlingen per kwartaal. Eerst vraag ik: "Welk getal?" en een tweetal zegt het.
- Jij doet: de vergelijking (klik 3), alleen, op het wisbordje, tegelijk omhoog. Dat is controle 5.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: de leerling meet gebruik in plaats van effect. Antwoord C: hij meet smaak. Antwoord D: hij meet een tussenstap (lange wachtwoorden zijn nuttig, maar het doel is minder gehackte accounts).
- Moment 2, antwoord A, B of D: de leerling kijkt naar "er is een verschil" in plaats van naar hoe groot het is vergeleken met wat toeval doet. Vraag: "Zou je dit ook zien als niets uitmaakt?"
- Moment 3, antwoord B: de leerling haalt blind testen erbij; dat kan soms een reden zijn, maar hier niet. Antwoord C: het is niet sneller, het is eerlijker. Antwoord D: een vooroordeel.
- Moment 4, antwoord A, B of C: de leerling leest "te sterk" niet; A is precies wat k = 3 bewijst, B en C zijn eerlijke grenzen.
- Moment 5, "kijken of het lukt" of "het aantal nu": er is niets om het mee te vergelijken. "Het kwartaal ervoor" is goed maar zwak: er kan iets anders zijn veranderd (een toetsweek, een lek bij een andere dienst).

## Zelfstandig werken

**Slide 16, 7 minuten.** Alleen starten als moment 2 en 5 goed gingen. Anders eerst opdracht 3c klassikaal en het zelfstandig werken inkorten. Werkblad en pen volstaan; geen computer in de les.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 2 | Een onderzoek opzetten voor één van drie maatregelen | in de les | overslaan | 4 |
| 4 | Een conclusie in drie delen bij gegeven getallen | in de les | in de les | 3 |
| 5a | De schudtest voor twee groepsgroottes | extra | in de les | 4 |
| 5b | De datalekmeldingen: wat meet het aantal meldingen? | extra | huiswerk | 0 |
| 6 | Python: het programma op de ledenlijst, een eigen functie | huiswerk | huiswerk | 15 |

Per route: havo 4 + 3 = 7 minuten, vwo 3 + 4 = 7 minuten. De 4 minuten van opdracht 2 zijn: maatregel kiezen (1) en drie regels invullen (3). Wat niet af is, is huiswerk: havo maakt opdracht 4 af (ongeveer 5 minuten extra), vwo doet 5b thuis (ongeveer 5 minuten extra). Huiswerk: opdracht 6 voor iedereen, ongeveer 15 minuten, met een computer en Python (Thonny is een voorbeeld), niet inleveren. Wie geen computer thuis heeft, doet 6a en 6b op papier (ongeveer 8 minuten).

Ik loop eerst langs de leerlingen die bij moment 2 of 4 twijfelden. Zijn er drie of meer met een fout bij opdracht 4, dan lezen we één conclusie klassikaal.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Briefje met naam, inleveren bij de deur.

1. De school wil dat leerlingen minder wachtwoorden delen en geeft een les over wachtwoorden. Noem het doel, de meting en de vergelijking. (doel 1)
2. Bij kaartje A deelden 9 van 12, bij kaartje B 6 van 12. Wat kun je zeggen? (doel 2; antwoord: het verschil is 25 procentpunten; bij 12 tegen 12 komt dat bij toeval vaak voor (ongeveer 4 van 10 keer); dit bewijst nog niets, je hebt meer kaartjes nodig)
3. Schrijf één zin die zegt wat een uitkomst niet bewijst. (doel 3; antwoord: elke zin met een echte grens: toeval, te weinig leerlingen, een andere oorzaak, het meet iets naast het doel)
4. Wat snap je nog niet helemaal?

Ik sorteer de briefjes na de les op vraag 2: het lastigste idee. Bij veel fouten begin ik Q4.1 niet met extra uitleg maar laat ik bij het eerste voorbeeld de vraag "bewijst dit iets?" terugkomen; toeval en bewijs komen later terug in de eindopdracht (Q4.2).

Slide 18 is de vooruitblik: Q4.1 gaat over cultuur: hoe techniek verandert wat mensen maken en kiezen.

## Differentiatie havo/vwo

- **Havo:** een onderzoek opzetten voor een gegeven maatregel (opdracht 2 en 3) en een conclusie in drie delen schrijven (opdracht 4). De schudtest lezen als "hoe vaak even groot", zonder kansen. Het accent ligt op "gaat het getal over het doel?" en "waarmee vergelijk je?".
- **Vwo:** opdracht 5 laat zien dat dezelfde percentages bij meer kaartjes sterker bewijs zijn (9 van 12 tegen 6 van 12: toeval is gewoon; 90 van 120 tegen 60 van 120: bijna nooit toeval) en dat een meting iets anders kan meten dan je bedoelt (meldingen van datalekken). Voor mijzelf: dat is "meetvaliditeit" en "steekproefgrootte"; ik noem de woorden niet.
- **Sneller klaar (beide):** opdracht 6a en 6b op papier, of een eigen onderzoeksvraag bedenken voor een maatregel uit Q3.1.
- **Meer steun nodig:** opdracht 3 met de drie vragen als zinsbegin ("Het doel is ...", "Ik meet ...", "Ik vergelijk met ...").

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een verschil bewijst dat de maatregel werkt | "A deelt meer, dus de standaard doet iets" | Slide 8: schud de kaartjes en tel de gele balken |
| Meer kaartjes geven hetzelfde percentage, dus hetzelfde bewijs | Opdracht 5a, het antwoord "gelijk" | Schud-slide: 90 van 120 tegen 60 van 120 intypen |
| De meting is het doel | Antwoord A of D bij controle 1 | Slide 6: "Gaat dit getal over het doel?" |
| Een willekeurig kaartje is toeval en dus slordig | "Waarom niet gewoon kiezen?" | Controle 3: wie kiest, bepaalt de groep al |
| Een conclusie moet stellig zijn | "Dus de lijst is veilig" | Slide 13: de derde regel, wat het niet bewijst |
| Een regel (wet) werkt zodra hij bestaat | "Meer meldingen, dus de wet werkt niet" (opdracht 5b) | Eerst vragen wat de meting meet: meldingen, niet lekken |
| Een voorbeeld of model bewijst hoe het echt gaat | "Dus het gaat altijd zo" | Slide 13: een voorbeeld laat zien wat kan gebeuren, het is geen meting; Q4.1 leunt hierop |
| Een onderzoek is alleen met cijfers | "Ik kan dat niet meten" | Ook een kwaliteitsmeting telt: hoeveel mensen zeggen dat ze het deden; zeg wat de meting niet meet |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- Q3.2` vanuit `tooling/projects/informatica`). Slide 4 en 8 zijn interactief (`components/Schudden.vue`, twee fasen: tel en schud) en hangen niet aan het kliknummer; de schudbeurten komen uit een vaste reeks, dus dezelfde getallen geven hetzelfde beeld. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave. De getallen blijven staan als je tussen slide 4 en 8 wisselt. De voorbeeldgetallen (12 van 14 tegen 5 van 14) vervang je door de getallen van de klas.
- [Werkblad](werkblad.md), één per leerling (met de kaartjes A en B in de bijlage, knip ze vóór de les uit, half A en half B, in een bakje), en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, een bakje voor de kaartjes.
- Computers met Python 3.11 of nieuwer voor opdracht 6 (huiswerk); in de les niet nodig.
- **Bronnen en feiten** (ik kon de bronnen vanuit mijn sessie niet openen; alles hieronder staat uit eigen kennis en is gemerkt met "nakijken:"):
  - standaardinstellingen sturen gedrag: Eric Johnson en Daniel Goldstein, "Do Defaults Save Lives?", Science 302 (2003), over toestemming voor orgaandonatie in landen met opt-in en opt-out. nakijken: tijdschrift, jaar, de cijfers;
  - AVG artikel 25 lid 2 (gegevensbescherming door standaardinstellingen), artikel 33 (melding van een datalek aan de toezichthouder binnen 72 uur): Verordening (EU) 2016/679, van toepassing sinds 25 mei 2018. nakijken: artikelnummers;
  - de meldplicht datalekken gold in Nederland al sinds 1 januari 2016 (Wet bescherming persoonsgegevens) en het aantal meldingen bij de Autoriteit Persoonsgegevens steeg daarna sterk. nakijken: datum en de cijfers per jaar op autoriteitpersoonsgegevens.nl;
  - de schudtest is een permutatietest; de getallen bij de controles (ongeveer 40% bij 9 tegen 6 van 12, ongeveer 0,2% bij 11 tegen 3 van 12, ongeveer 2% bij 12 tegen 5 van 14) heb ik met python3 berekend (20.000 keer schudden, vaste reeks).
- Python-versie: 3.11 of nieuwer; de code in dit werkblad gebruikt niets nieuws.
