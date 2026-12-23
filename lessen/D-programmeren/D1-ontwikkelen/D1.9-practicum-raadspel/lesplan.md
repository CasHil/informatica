# Lesplan D1.9: Practicum, lussen en keuzes in één spel

De computer heeft een getal in gedachten en je klas raadt het, hoger of lager. Daarna bouwen de leerlingen dat spel zelf na. Eerst schrijven ze op wat het moet kunnen, dan werken ze het in drie fasen uit en testen ze elke fase. Alles van de afgelopen lessen komt samen: invoer, keuzes en een lus. Aan het eind heeft iedereen een werkend spel, sommigen met een eigen uitbreiding.

| | |
| --- | --- |
| **Code** | D1.9 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: herhaling en keuze combineren), A1 (ontwerpen en ontwikkelen: eisen opstellen, een ontwerp maken, in stappen bouwen en testen) |
| **Niveau** | havo en vwo, met een eigen eindpunt: havo tot en met fase 3, vwo tot en met fase 4 (fase 5 is extra) |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.8 Herhalen met for en range |
| **Volgende les** | D1.10 Functies: een stuk code een naam geven |
| **Voorkennis** | `input()` met `int()` (D1.3); `if`, `elif`, `else` en vergelijkingen (D1.5); `and` (D1.6); `while` met een voorwaarde, een lus met invoer, een oneindige lus stoppen (D1.7); kiezen tussen `for` en `while`, een vakje dat vóór de lus een startwaarde krijgt en in de lus groeit (D1.8); een probleem opdelen in stappen (S.2) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. vóór het typen de eisen van een fase en een plan in gewone woorden **opstellen**, en voor een nieuwe uitbreiding een eis schrijven die te testen is (creëren). Je laat het zien door per fase het plan in te vullen en in het exit-ticket één eis met een test te schrijven.
2. een `while`-lus en `if`, `elif`, `else` combineren en zo een raadspel **bouwen** dat doorgaat tot het getal geraden is en de pogingen telt (toepassen; vwo: met een grens aan het aantal pogingen). Je laat het zien met een programma dat de tests van de fase doorstaat.
3. per fase met tests **laten zien** dat het programma aan de eisen voldoet (toepassen). Je laat het zien door de testtabel in te vullen en bij het aftekenen uit te leggen wat een regel van je programma doet.

De doelen komen pas op slide 5, nadat de klas het spel heeft gespeeld en zelf heeft opgeschreven wat het moet kunnen.

Dit is een practicum: er komt geen nieuwe programmeerstof bij. Nieuw is de werkwijze (eisen, plan, bouwen, testen). De uitleg is daarom kort, en de leerlingen bouwen 23 minuten zelf. De controle van begrip zit in drie wisbordvragen en in het aftekenen per fase.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de regel van de lus | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Speelt het spel met de klas, laat opschrijven wat het moet kunnen | Raadt, schrijft drie zinnen met "Het programma …" |
| 0:08 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:09 | Voordoen | 6 tot 8 | Speelt de computer in het schema, bouwt fase 1 live en test elke tak | Wijst het volgende blokje aan, zegt mee |
| 0:16 | Controle van begrip | 9 en 10 | Twee wisbordvragen | Schrijft op |
| 0:20 | Practicum, deel 1 | 11 | Loopt rond, tekent fasen af | Bouwt fase 1 en 2 |
| 0:32 | Controle van begrip | 12 | Wisbordvraag over de teller | Schrijft op |
| 0:34 | Practicum, deel 2 | 13 | Loopt rond, tekent fasen af | Havo fase 3, vwo fase 4 |
| 0:45 | Afsluiting | 14 en 15 | Exit-ticket, huiswerk, vooruitblik | Bewaart het programma, vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6 tot en met 8: 7 minuten, met een voorspelling op slide 6 en een test na elk stukje code op slide 8.

> **Loopt de les uit?** Sla slide 7 over (lees de eisen van fase 1 voor van het werkblad) en speel op slide 3 één spel. Daarna gaat de tijd af van deel 2: havo maakt fase 3 thuis, vwo begint thuis aan fase 4. Sla slide 10, slide 12 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** De speler raadt tot het goed is. Welke regel hoort daarbij? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`while gok != geheim:`). Je weet niet hoe vaak, dus `while`, en de voorwaarde zegt wanneer je doorgaat.
- A (`for`): een vast aantal rondes. Vraag: "Weet je vooraf hoe vaak?"
- C (`if`): herhaalt niet. D (`while gok == geheim:`): schrijft op wanneer de lus stopt.

Vraag daarna mondeling:

- "Hoe lees je `!=` hardop?" Is niet gelijk aan.
- "Het geheim is 5 en `gok` is 0. Is `gok != geheim` waar? Gaat de lus dan draaien?" Waar, dus ja. Dat heb je nodig bij planvraag c van fase 2.
- Uit S.2: "Je vond de fout in het stappenplan van Sam door het regel voor regel uit te voeren. Hoe heet dat bij een programma?" Testen. Vandaag test je elke fase voordat je verdergaat.

Ging vraag 4 van het exit-ticket van D1.8 slecht, of is slide 15 daar vervallen, zeg dan hier de regel: "Weet je vooraf hoe vaak, dan for. Moet het doorgaan tot er iets gebeurt, dan while." Doe slide 7 dan korter.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Je kunt opschrijven wat een programma moet kunnen voordat er code is. Dat heet een eis | Soorten eisen (P.2) |
| 1 | 6 | Een plan in een schema: wat doet de computer één keer, en wat steeds opnieuw? | Officiële symbolen van een stroomschema |
| 2 | 7 en 8 | Klein beginnen: fase 1 heeft geen lus. Elke eis wordt een stukje code, en elk stukje test je meteen | Hoe `import` en `random` werken (D1.21) |
| 3 | 11 tot 13 | Per fase: plan, bouwen, testen, aftekenen. Een test heeft een invoer en een verwachte uitkomst | Functies, `break`, controle van de invoer |

Niet in deze les: `def` (D1.10), de halveertactiek (komt terug in B1.3) en foute invoer (wie letters typt, krijgt een ValueError; dat mag vandaag).

**Slides 3 en 4, 5 minuten.**

1. Slide 3: start het spel (de oplossing van fase 3) op het grote scherm, met de code uit beeld. De klas raadt, jij typt. Eén spel, hooguit twee. Zeg niets over tactiek.
2. Slide 4: "Dit spel ga je bouwen. Wat moet het programma allemaal kunnen? Schrijf met je buur drie dingen op. Begin elke zin met: Het programma …" Eén wisbordje per tweetal, anderhalve minuut.
3. Schrijf op het bord wat je ziet: kiest een getal, vraagt een gok, zegt hoger of lager, gaat door tot het goed is, telt de pogingen.
4. Vraag: "Wat doet het programma maar één keer? Wat steeds opnieuw?"
5. Nu pas de naam: dit zijn eisen. Een eis zegt wat het programma moet kunnen, niet hoe de code eruitziet. Stel moment 2 op het wisbordje: "Is `while gok != geheim:` een eis, ja of nee?" (nee). Zet daarna een streep in de lijst: erboven fase 1, eronder fase 2 en 3.

**Verbinding:** op slide 8 hoort bij elk stuk code een eis van slide 7 en een blokje van het schema van slide 6.

## Voordoen (hardop denken)

**Slide 6, 2 minuten: het plan in een schema.** Je speelt de computer. Het geheim is 37, de speler gokt 50, 25 en 37.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst kies ik een getal: 37. Dat doe ik één keer." |
| 2 | "Ik vraag een gok. De speler zegt 50." |
| 3 | "Ik vergelijk. 50 is groter dan 37." |
| 4 | "De gok is te hoog, dus het geheim is lager. Ik zeg Lager." |
| 5 | Vraag eerst: "Naar welk blokje ga ik nu?" Klik dan. "Niet naar boven, want dan kies ik een nieuw getal. Terug naar Vraag een gok. Deze pijl is de lus." |
| 6 en 7 | "25 is kleiner dan 37. Ik zeg Hoger." |
| 8 | "Weer terug langs de pijl. Een nieuwe gok: 37." |
| 9 en 10 | "Gelijk. Goed geraden, en nu ga ik niet terug. Drie gokken, één geheim getal." |

**Slide 7, 1 minuut: de eisen van fase 1.** Zeg: "Ik begin met het kleinste stuk dat al iets doet: één gok, geen lus."

| Klik | Wat je zegt |
| --- | --- |
| 1 | "De computer kiest een geheim getal van 1 tot en met 100. Daar krijg je een regel voor." |
| 2 | "De speler doet één gok. Dat is input, en ik wil vergelijken, dus int." |
| 3 | "Het programma zegt Lager, Hoger of Goed: if, elif, else. Afspraak: Lager betekent dat het geheim lager is dan de gok." |

Zeg daarna: "Hoe weet ik of het klopt als ik het geheim niet ken? Tijdens het bouwen laat ik het printen: de spiekregel."

**Slide 8, 4 minuten: fase 1 bouwen.** Typ live in de editor. Klik na elk stukje, zodat de klas ziet waar je bent, en voer het programma uit.

| Klik | Regels | Wat je zegt |
| --- | --- | --- |
| 1 | 1 tot 3 | "Eis 1. Deze twee regels krijg je cadeau. Ik zet de spiekregel eronder en voer twee keer uit: steeds een ander getal." |
| 2 | 4 | "Eis 2. input geeft tekst, dus int eromheen. Uitvoeren: hij vraagt iets en stopt. Goed." |
| 3 | 5 en 6 | "Eis 3, eerst één geval. Is de gok groter dan het geheim, dan zit het geheim lager. Ik typ iets boven het spiekgetal: Lager. Klopt." |
| 4 | 7 en 8 | "De gok is te laag: elif. Ik typ iets onder het spiekgetal: Hoger." |
| 5 | 9 en 10 | "Niet te hoog en niet te laag? Dan is hij goed: else. Ik typ het spiekgetal: Goed geraden." |

Sluit af met: "Drie tests, voor elke tak één. Fase 1 werkt en ik bewaar hem. Gaat fase 2 stuk, dan zit de fout in het nieuwe stuk." Stel moment 3 op het wisbordje: "Is 'ik heb het gespeeld en het werkte' een goede test, ja of nee?" (nee: een test noemt een invoer en de verwachte uitkomst). Haakt iemand af, zet slide 8 dan terug en laat een leerling zeggen welke tak nu draait. De regel met `while` doe je niet voor: die stond op slide 2.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 4 | Drie dingen die het programma moet kunnen | Zinnen die zeggen wat, niet hoe | 1 | Geen norm: dit is het begin van de eisen |
| 2 | 4 | Is `while gok != geheim:` een eis, ja of nee? | Nee | 1 | Vergelijk op het bord met een zin die begint met "Het programma …" |
| 3 | 8 | Is "ik heb het gespeeld en het werkte" een goede test, ja of nee? | Nee | 3 | Wijs de kolommen van de testtabel op het werkblad aan: invoer en verwacht |
| 4 | 9 | Geheim 37, gok 50. Wat zegt het programma? | B (Lager) | 2 | Slide 8 terug, de drie tests hardop |
| 5 | 10 | Fase 2: welke regels komen in de lus? | C (4 tot en met 10) | 2 | Slide 6, klik 5. Niemand typt voor dit goed gaat |
| 6 | 12 | Fase 3: waar zet je `pogingen = 0`? | A (boven de lus) | 2 | Spoortabel op het bord met `gok` en `pogingen` |

Wat een fout antwoord betekent:

- Moment 2, ja: de leerling verwart een eis (wat het programma doet) met code (hoe je het bouwt).
- Moment 3, ja: de leerling denkt dat één keer spelen genoeg is. Een test noemt de invoer én de verwachte uitkomst, voor elke tak één.
- Moment 4, A (Hoger): leest de melding als oordeel over de gok. Herhaal de afspraak: de melding zegt waar het geheim zit. D (niets): denkt dat er zonder lus niets gebeurt.
- Moment 5, A (3 tot 10): elke ronde een nieuw geheim, het spel is niet te winnen. B (alleen 4): geen aanwijzing meer. D (5 tot 10): de gok verandert nooit, een oneindige lus.
- Moment 6, B (bovenaan in de lus): de teller begint elke ronde opnieuw, zoals `totaal = 0` in het blok (D1.8, opdracht 4d). C (onderaan in de lus) en D (onder de lus): een NameError, want het vakje bestaat nog niet als er 1 bij moet.

Formuleer na moment 5 samen met de klas het plan van fase 1 op het bord (drie zinnen voor op het werkblad). Help met een vraag ("Wat doet het programma als eerste?") in plaats van het voor te zeggen. Daarna begint het practicum.

**Het aftekenen.** De leerling steekt een hand op als een fase klaar is. Je doet drie dingen:

1. Kijk of het plan op het werkblad is ingevuld. Leeg plan: eerst invullen.
2. Laat de leerling de tests van het werkblad uitvoeren terwijl je kijkt.
3. Stel één vraag over de eigen code.

| Fase | Aftekenvraag | Goed antwoord |
| --- | --- | --- |
| 1 | Wat gebeurt er als je `int()` weghaalt? | TypeError: tekst kun je niet met een getal vergelijken |
| 2 | Waarom staat de regel met `randint` niet in de lus? | Dan kiest de computer elke ronde een nieuw getal |
| 3 | Wat zegt je programma als `pogingen = 0` bovenaan in de lus staat? | Altijd 1 poging |
| 4 | Wat gebeurt er als de speler bij de zevende poging goed raadt? | De speler wint; de leerling laat de test zien |
| 5 | Welke regels moesten mee de buitenste lus in? | Het kiezen van het geheim en de twee startwaarden |

Fase 1 mag een buur aftekenen die zelf fase 1 door jou afgetekend heeft. Fase 2 en hoger teken je zelf af. Wat je niet haalt, teken je af tijdens het zelfstandig werken van D1.10.

## Zelfstandig werken

**Slides 11 tot 13, 23 minuten**, met de wisbordvraag van slide 12 ertussen. Begin pas als moment 5 goed ging. Wie daarna nog twijfelt, bouwt fase 1 de eerste minuten met jou, met slide 8 erbij.

Slide 11 geeft de route: fase 1, 2 en 3. De eerste twee minuten werkt iedereen alleen. Slide 13: havo tot en met fase 3, vwo tot en met fase 4. Wie in een tweetal werkt aan één computer: wie niet typt, leest het plan voor en bedenkt de test, en per fase wissel je. Bij het aftekenen kies jij wie antwoordt.

| Fase | Soort | Inhoud | Havo | Vwo | Richttijd |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Eén gok: Lager, Hoger of Goed | in de les | in de les | 6 minuten |
| 2 | verdieping | Raden tot het goed is | in de les | in de les | 6 minuten |
| 3 | verdieping | De pogingen tellen | in de les, anders thuis | in de les | 4 minuten |
| 4 | synthese | Hoogstens zeven pogingen, eigen eisen en tests | extra | in de les beginnen, thuis afmaken | 12 minuten |
| 5 | synthese | Nog een keer spelen | extra | extra | 8 minuten |
| Uitbreiden | synthese | Gok buiten de grenzen, enkelvoud, niveaus | extra | extra | |
| Terugblik | verdieping | Twee vragen over testen in fasen | huiswerk | huiswerk | |

Let op de tijd:

- 0:26: help eerst wie fase 1 nog niet af heeft.
- 0:32: wisbordvraag van slide 12, ook voor wie nog in fase 2 zit.
- 0:43: "Bewaar je programma. Schrijf op je werkblad tot welke fase je bent gekomen."

Geef geen code; wijs naar het plan of stel een vraag. Veel gezien:

| Wat je ziet | Wat je vraagt |
| --- | --- |
| NameError in fase 2: `gok` bestaat nog niet | "Wat zit er in gok als de lus de vraag stelt?" (planvraag c) |
| Een oneindige lus in fase 2 | "Stop hem. Welke regel moet gok veranderen? Staat die in het blok?" |
| De teller in de verkeerde tak in fase 3 | "Speel het na met een spoortabel: gok 50, gok 25, gok goed." |
| Testen zonder spiekregel | "Hoe weet je nu of Lager klopt?" |

## Afsluiting (exit-ticket)

**Slide 14, 5 minuten.** Eerst bewaren. Dan vier vragen op een briefje met naam, inleveren bij de deur:

1. Een nieuwe fase: het programma zegt `Warm` bij een bijna goede gok. Schrijf één eis en één test op. (doel 1; voorbeeld: "Zit de gok minder dan 5 naast het geheim, dan zegt het programma Warm." Test: geheim 37, gok 40, verwacht Warm)
2. Waarom staat de regel met `randint` niet in de lus? (doel 2: dan kiest de computer elke ronde een nieuw getal)
3. Welke fase is afgetekend? (doel 2 en 3)
4. Wat snap je nog niet helemaal?

Let bij vraag 1 op twee dingen: is de eis te testen (er staat een getal in, niet "bijna"), en heeft de test een invoer én een verwachte uitkomst?

Huiswerk: het spel afmaken tot en met de eigen fase (havo 3, vwo 4) en de terugblik. Havo ongeveer 15 minuten, vwo ongeveer 25. Fase 5 en de uitbreidingen zijn vrijwillig. Inleveren: het programma en het werkblad. Beoordeel op plan, eisen, werking, testen, leesbaarheid en uitleg bij het aftekenen.

Na de les: vraag 1 eis en test goed … %, eis zonder test … %, eis niet te testen … %. Vraag 2 goed … %. Vraag 3 fase 3 of hoger … %, fase 2 … %, fase 1 of niets … %. Wie fase 2 niet haalde, krijgt de oplossing van fase 2 mee en maakt er thuis een spoortabel bij (geheim 37, gokken 50, 25 en 37). Loop in D1.10 tijdens het zelfstandig werken eerst bij die leerlingen langs. Heeft minder dan 80% vraag 1 goed, bespreek dan de beste eis met test klassikaal.

**Slide 15, 1 minuut.** Vooruitblik: het programma is één lang stuk code geworden. Volgende les geef je een stuk code een naam.

## Differentiatie havo/vwo

- **Havo:** het doel is fase 3. De eisen staan op het werkblad, het plan maakt de leerling met gerichte vragen. Een eigen eis schrijft havo één keer, in het exit-ticket.
- **Vwo:** het doel is fase 4. Vanaf fase 4 schrijft de leerling de eisen en de tests zelf, met een randgeval (winnen bij de zevende poging). De voorwaarde krijgt twee delen met `and`, en na de lus zoekt de leerling uit waarom de lus stopte.
- **Sneller klaar:** fase 5 (een lus in een lus) of een uitbreiding.
- **Meer steun nodig:** fase 1 mag worden nagebouwd met slide 8 erbij. Het schema op het werkblad is het plan voor fase 2. Wie vastloopt, speelt het programma na in een spoortabel met `gok` en `pogingen`.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Eis | eis | Een zin die zegt wat het programma moet kunnen, zodat je het kunt testen | "Het programma zegt Lager als de gok groter is dan het geheim" | `while gok != geheim` |
| Plan | plan | In gewone woorden opschrijven wat je gaat bouwen, voordat je typt | "Herhaal zolang de gok niet gelijk is aan het geheim" | De code zelf |
| Fase | fase | Een klein stuk van het spel dat je bouwt, test en laat aftekenen | Fase 1: één gok | Het hele spel in één keer |
| Test | test | Een invoer met de uitkomst die je verwacht | Geheim 18, gok 50, verwacht `Lager` | "Ik heb het gespeeld en het werkte" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Alles wat bij het spel hoort, moet in de lus | A bij moment 5; `randint` in het blok | Laat op slide 6 voorspellen waar de pijl heen gaat | Slide 6: wat één keer, wat steeds opnieuw? | [Alzahrani en Vahid (2021)](https://peer.asee.org/36814.pdf), tabel 8, 'Code inside a loop that does not belong there' |
| Een vakje heeft al een beginwaarde voordat je het vult | NameError bij `while gok != geheim:` | Planvraag 2c vóór het typen | De vraag wordt al vóór de eerste gok gesteld | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 10; [Alzahrani en Vahid (2021)](https://peer.asee.org/36814.pdf), tabel 4, 'Uninitialized variables' |
| De voorwaarde zegt wanneer de lus stopt | `while gok == geheim:`; D op slide 2 | Lees de regel op slide 2 hardop | "Zolang … ga ik door" | [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.2 (5)(a)(ii) |
| Als het één keer werkt, werkt het | Ja bij moment 3; test alleen de goede gok | De testtabel vóór het aftekenen | Voor elke tak één test | [Bijlsma e.a. (2021)](https://doi.org/10.1109/icse-seet52601.2021.00029), §VIII, punt 3 (lack of systematic testing) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Een computer met Python per leerling (bijvoorbeeld Thonny), of per tweetal. Controleer vooraf dat leerlingen een bestand kunnen bewaren.
- Het spel (de oplossing van fase 3) klaar in de editor op het grote scherm, voor slide 3.
- Wisbordjes en stiften, briefjes voor het exit-ticket, een pen om af te tekenen.
