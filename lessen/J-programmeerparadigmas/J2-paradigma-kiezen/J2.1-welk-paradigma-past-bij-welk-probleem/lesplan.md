# Lesplan J2.1: Welk paradigma past bij welk probleem?

| | |
| --- | --- |
| **Code** | J2.1 |
| **Domein** | J Programmeerparadigma's, subdomein J2 Keuze van een paradigma |
| **Eindtermen** | J2 (voor een probleem een afweging maken tussen paradigma's), J1 (kenmerken van paradigma's beschrijven) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J1.7 Eén probleem, drie paradigma's |
| **Volgende les** | J2.2 Practicum: een programma in een nieuw paradigma |
| **Voorkennis** | de drie paradigma's imperatief, functioneel en objectgeoriënteerd, en waarin ze verschillen: wat er verandert en waar de regel woont (J1.7); een nieuwe eis die in elk programma ergens anders ingrijpt (J1.7, de fles); functies zonder bijwerkingen, `map` en `filter` (J1.2, J1.3); klasse, object, polymorfie (J1.5, J1.6); een lijst van dictionaries (D1.17) |

**Aanname over de buurlessen.** Nagekeken tegen de echte J1.1 tot en met J1.7. De termen kloppen met die lessen: paradigma, imperatief, functioneel, objectgeoriënteerd, toestand, zuivere functie en bijwerking (J1.1, J1.2), `map` en `filter` met `def`-functies (J1.3), klasse, subklasse en polymorfie (J1.5, J1.6), "overheerst" (J1.7). Het logische paradigma (J1.8, alleen vwo) komt hier niet voor; recursie (J1.4) ook niet, alleen als een mogelijke oplossing bij een leerlingantwoord. Wat J1.7 aan deze les overliet, staat hier: het exit-ticket van J1.7 bepaalt of ik met een herkenningsronde begin (slide 2), en de vraag over veertig soorten producten (J1.7 opdracht 4c, vwo) is hier het voorbeeld van de keuzekaart. De keuzekaart is nieuw. J2.2 en J2.3 gebruiken hem.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een beschrijving van een probleem een paradigma kiezen, met de drie vragen (blijven er dingen bestaan die veranderen, gaan gegevens door een reeks bewerkingen, is het een vaste volgorde van stappen);
2. die keuze onderbouwen met twee van de criteria begrijpelijk, wijzigbaar en testbaar, en één nadeel en één alternatief noemen;
3. een zwak argument herkennen ("het is nieuwer", "ik ken alleen dit", "functioneel is altijd sneller") en zeggen waarom het zwak is.

Waarom dit ertoe doet: wie een paradigma kiest omdat hij het kent, bouwt het programma dat hij kan bouwen en niet het programma dat past. Voor het schoolexamen telt bovendien niet welk paradigma je kiest, maar of je kunt uitleggen waarom. Dit is eindterm J2.

De doelen komen op slide 5, na het sorteren: de klas heeft dan zelf gezien dat je naar het probleem kijkt. De woorden "criterium" en "afweging" vallen pas daarna.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de drie programma's van J1.7 | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3 | Laat zes problemen zien, laat de klas kiezen, onthult de kolommen | Kiest per probleem een paradigma (opdracht 1), steekt hand op, hoort waarom |
| 0:12 | Leerdoelen | 4, 5 | Noemt wat de klas ontdekte, en de doelen | Luistert |
| 0:13 | Uitleg stap 1 | 6 | De drie vragen | Wijst bij de zes problemen aan welke vraag ja was |
| 0:15 | Controle 1 | 7 | Wisbordvraag over de vissen | Schrijft, steekt op |
| 0:17 | Voordoen | 8 | Maakt hardop een keuzekaart voor de bibliotheek | Zegt mee, schrijft de zinnen over |
| 0:24 | Uitleg stap 2 | 9 | De drie criteria | Zegt bij elk criterium een voorbeeld |
| 0:26 | Controle 2 | 10 | Wisbordvraag over het criterium | Schrijft, steekt op |
| 0:28 | Uitleg stap 3 | 11 | Drie zwakke argumenten | Zegt waarom zwak |
| 0:29 | Controle 3 | 12 | Wisbordvraag over het zwakke argument | Schrijft, steekt op |
| 0:31 | Begeleide inoefening | 13 | Ik doe, wij doen, jij doet met de sensoren | Opdracht 2; controle 4: wisbordje met keuze, criterium en nadeel |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Eigen route (10 minuten) |
| 0:46 | Afsluiting | 15 | Exit-ticket | Schrijft het briefje |

Optelling: 3 + 9 + 1 + 2 + 2 + 7 + 2 + 2 + 1 + 2 + 5 + 10 + 4 = 50 minuten.

Loopt de les uit: stap 2 en 3 (slide 9 en 11) neem ik samen in één adem met drie voorbeelden en controle 2 vervalt; het criterium komt terug in controle 4 en het exit-ticket. Daarna kort ik het zelfstandig werken in en wordt het tweede probleem van opdracht 3 huiswerk. Controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit J1.7: alle drie de programma's gaven 18. Wat verschilde dan wel? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (wat verandert en waar de regel woont).
- Wie A kiest, kijkt naar de uitkomst: die was gelijk.
- Wie C kiest, denkt dat een paradigma een taal is. Alle drie waren Python.
- Wie D kiest, noemt iets wat we niet hebben gemeten. Bij zo'n kleine mand is er geen verschil te zien.
- Als meer dan een kwart van de klas bij het exit-ticket van J1.7 vraag 1 of 2 fout had, doe ik nu eerst één herkenningsronde: een functie met `map` en `sum` op het bord, de klas zegt het kenmerk. Dat kost twee minuten en gaat af van de ontdekking.
- Brugzin: "Vorige les zag je drie manieren. Vandaag kies je er één, en je zegt waarom."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Je kijkt naar het probleem, niet naar je favoriete paradigma (zelf ontdekt) | Nog geen vragen, nog geen criteria |
| 1 | 6 | Drie vragen bij een probleem | Geen "juiste" keuze: mengen mag |
| 2 | 8, 9 | Een keuze onderbouw je met een criterium, een nadeel en een alternatief | Geen snelheid of geheugen: dat komt in G1 en K |
| 3 | 11 | Zwakke argumenten herken je omdat ze het probleem niet noemen | Geen discussie over wat het beste paradigma is |

**Ontdekken (slide 3, 9 minuten).**

1. Klik 0. De zes problemen liggen op de stapel. In tweetallen, 3 minuten, werkblad opdracht 1: per probleem één letter (I, F of O) en vijf woorden waarom. Niet overleggen met andere tweetallen.
2. Per klik legt het probleem zich in zijn kolom en komt er een reden onder. Voor elke klik vraag ik: "Wie zei imperatief? Functioneel? Objectgeoriënteerd?" Handen. Bij het webwinkel- en het afsprakenprobleem verschillen de meningen: dat is de bedoeling. Vraag: "Wat zou je nodig hebben om hierover te beslissen?"
3. Een leerling zegt in eigen woorden waar de klas naar keek bij het kiezen. Ik schrijf drie woorden op het bord: dingen die veranderen, een reeks bewerkingen, een volgorde van stappen. Dan pas slide 4.

Vragen die helpen: "Waarom dit paradigma?", "Wat gaat er mis als je een ander kiest?", "Kan het ook anders?".

## Voordoen (hardop denken)

**Slide 8, 7 minuten.** Ik maak de keuzekaart voor de bibliotheek. Eén klik per onderdeel; de keuzekaart staat ook op het werkblad (opdracht 2). Ik zeg hardop:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst het probleem in één zin. Wat moet het programma doen? Leden lenen boeken en brengen ze terug. Welke dingen blijven bestaan? Boeken en leden. Verandert er iets aan? Ja: een boek is uitgeleend of in de kast. Dat is vraag 1 uit de drie vragen." |
| 2 | "Dus ik kies objectgeoriënteerd, en ik zeg erbij waarom: omdat elk boek een status heeft die verandert. Een keuze zonder 'omdat' is een gok." |
| 3 | "Wat levert het op? Ik kies een criterium: wijzigbaar. Komt er een dvd bij? Dan maak ik één klasse erbij en laat de rest staan." |
| 4 | "En wat kost het? Meer regels vooraf: een klasse `Boek`, een klasse `Lid`. Voor drie boeken is een lijst met dictionaries genoeg en veel korter. Dat zeg ik erbij, want een keuze waar niets tegenover staat, is geen afweging. Het alternatief noem ik ook: imperatief met een lijst van dictionaries kan ook, maar dan staan de uitleenregels verspreid in lussen." |

Vwo: dit is hetzelfde als J1.7 opdracht 4c (veertig soorten producten). Wie dat deed, herkent de afweging.

## Begeleide inoefening en controle van begrip

Vier controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2. Ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Vijftig vissen groeien, eten en sterven, er komen soorten bij: welk paradigma? | C (objectgeoriënteerd) | 1 | Terug naar de drie vragen: "Wat blijft bestaan en verandert?" |
| 2 | 10 | "Een nieuwe eis is één klasse erbij": welk criterium? | A (wijzigbaar) | 2 | Drie zinnen op het bord, de klas zegt per zin het criterium |
| 3 | 12 | Welk argument is zwak? | D ("Dit paradigma is nieuwer") | 3 | Slide 11 nog eens met één voorbeeld per zwak argument |
| 4 | 13 | Sensoren: paradigma, criterium en één nadeel op het wisbordje | Functioneel, criterium testbaar of begrijpelijk, een echt nadeel | 1 en 2 | Opdracht 2 samen, zin voor zin |

**Begeleide inoefening (slide 13, 5 minuten), werkblad opdracht 2.** Een app rekent elk uur de temperaturen van 100 sensoren om en middelt ze per dag. Ik doe de eerste zin (het probleem in één zin: gegevens door een reeks bewerkingen, niets te onthouden). Wij doen de tweede in tweetallen (criterium). Jij doet de derde alleen: wat kost het? Controle 4: iedereen schrijft paradigma, criterium en nadeel op het wisbordje; op mijn teken omhoog. Ik tel hoeveel leerlingen een nadeel noemen.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (imperatief): kan met losse lijsten, maar elke nieuwe soort maakt de lus langer. Vraag: "Wat doe je met de nieuwe soort?"
- Moment 1, antwoord B (functioneel): de leerling ziet de bewerkingen maar mist dat elke vis iets onthoudt. Een functie zonder bijwerkingen kan niets onthouden.
- Moment 2, antwoord B (begrijpelijk) of C (testbaar): de zin gaat over de grootte van de ingreep. Vraag: "Wat zou je zeggen als de zin ging over één functie los uitproberen?"
- Moment 2, antwoord D (snel): de zin zegt niets over tijd.
- Moment 3, antwoord A, B of C: de leerling noemt een criterium als zwak. Het zijn sterke argumenten, mits het probleem erbij past.
- Moment 4, geen nadeel: de leerling maakt een reclame in plaats van een afweging. Vraag: "Wat gaat er mis als iemand anders dit moet lezen?"

## Zelfstandig werken

**Slide 14, 10 minuten.** Alleen starten als controle 3 en 4 goed gingen. Anders eerst opdracht 2 klassikaal, en het zelfstandig werken inkorten.

| Opdracht | Inhoud | Richttijd | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3a | Rooster controleren: keuzekaart | 5 minuten | in de les | in de les |
| 3b | Bioscoopstoelen: keuzekaart | 5 minuten | in de les (of huiswerk) | huiswerk |
| 4 | Een probleem waar twee vragen ja zeggen: mengen en afwegen (4a en 4b; 4c is huiswerk) | 5 minuten | overslaan | in de les |
| 5 | Zwakke argumenten omschrijven | 5 minuten | extra | extra |

Havo: 3a en 3b, samen 10 minuten. Vwo: 3a en 4, samen 10 minuten. Alles op papier: er is geen computer nodig, dus er gaat geen tijd naar opstarten.

**Huiswerk:** havo ongeveer 10 minuten (3b afmaken, of 5). Vwo ongeveer 15 minuten (3b, 4c en 4 afmaken, of 5).

Wat ik veel zie, en wat ik dan vraag:

- Een keuzekaart zonder nadeel: "Wat zou iemand die dit niet kiest, zeggen?"
- Een keuze voor het paradigma dat de leerling het beste kent, zonder het probleem te noemen: "Welke van de drie vragen was ja?"
- Op opdracht 4: "Het moet allebei": dat mag. Wijs op de tabel van de bibliotheek: een klasse met binnenin een lus.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een app volgt zestig bankrekeningen. Welk paradigma? Eén reden. (doel 1)
2. Noem twee criteria en één nadeel van je keuze. (doel 2)
3. "Het is sneller." Wat zeg je daarop? (doel 3)

Goed: (1) objectgeoriënteerd, want elke rekening heeft een saldo dat verandert; ook goed is imperatief met een duidelijke reden; (2) twee van begrijpelijk, wijzigbaar en testbaar, plus een echt nadeel; (3) dat is een zwak argument: snelheid hangt vooral van het algoritme af, niet van het paradigma, en bij kleine problemen merk je niets.

Na de les sorteer ik de briefjes op vraag 2. Wie geen nadeel noemt, krijgt in J2.2 een extra vraag aan tafel. Slide 15 sluit af met de vooruitblik: volgende les bouw je zelf een programma in een nieuw paradigma, met de tests als vangnet.

## Differentiatie havo/vwo

- **Havo:** drie vragen en drie criteria toepassen op problemen waar de keuze duidelijk is (opdracht 1 tot en met 3). Het nadeel noem je in je eigen woorden.
- **Vwo:** ook een probleem waar twee vragen ja zeggen (opdracht 4), met een gemengde oplossing en een afweging over wat je waar gebruikt.
- **Sneller klaar (beide):** opdracht 5: zwakke argumenten van een fictieve klasgenoot omschrijven tot sterke.
- **Meer steun nodig:** de keuzekaart van de bibliotheek op slide 8 naast zich leggen, en alleen opdracht 3a doen.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Er is één beste paradigma | "Objectgeoriënteerd is gewoon beter" | Slide 3: bij een script of een berekening is het meer werk, niet minder |
| Een keuze mag niet gemengd zijn | De leerling zoekt één label bij een programma met een klasse en een lus | Slide 6: meer dan één ja mag; Python staat het toe |
| Functioneel is sneller | Antwoord bij exit-ticket vraag 3 | Slide 11: snelheid hangt vooral van het algoritme af (G1) |
| Een nadeel noemen is zwak | Keuzekaart zonder nadeel | Voordoen klik 4: een keuze waar niets tegenover staat, is geen afweging |
| Kiezen is een mening | "Het is maar wat je leuk vindt" | Een mening mag, mits het probleem erin staat |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met de zes problemen en de keuzekaart; [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, de gesorteerde exit-tickets van J1.7.
- Geen computers nodig.
- Slide 3 gebruikt het eigen onderdeel `Sorteer` (in `components/`). Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Deze les toont geen code en geen foutmeldingen. De claim over snelheid (slide 11) is bewust voorzichtig: ik zeg niet dat paradigma's even snel zijn, maar dat de snelheid vooral van het algoritme afhangt.
