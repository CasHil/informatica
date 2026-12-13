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
| **Voorkennis** | de drie paradigma's imperatief, functioneel en objectgeoriënteerd, en waarin ze verschillen: wat er verandert en waar de regel staat (J1.7); een nieuwe eis die in elk programma ergens anders ingrijpt (J1.7, de fles); functies zonder bijwerkingen, `map` en `filter` (J1.2, J1.3); klasse, object, polymorfie (J1.5, J1.6); een lijst van dictionaries (D1.17) |

**Aansluiting.** De termen komen uit J1.1 tot en met J1.7: paradigma, toestand, bijwerking, `map` en `filter`, klasse, subklasse, polymorfie en "overheerst". Het logische paradigma (J1.8, alleen vwo) komt niet voor. De keuzekaart is nieuw; J2.2 en J2.3 gebruiken hem.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een probleem een paradigma **kiezen** met de drie vragen: blijven er dingen bestaan die veranderen, gaan gegevens door een reeks bewerkingen, is het een vaste volgorde van stappen (toepassen). Je laat het zien door de vraag te noemen die ja was.
2. die keuze **onderbouwen** met twee van de criteria begrijpelijk, wijzigbaar en testbaar, plus één nadeel en één alternatief (evalueren). Je laat het zien door een keuzekaart in te vullen.
3. een zwak argument **aanwijzen**, zoals "het is nieuwer", "ik ken alleen dit" of "functioneel is altijd sneller" (analyseren). Je laat het zien door in één zin te zeggen wat eraan ontbreekt.

De doelen komen op slide 6, na het sorteren: de klas heeft dan zelf gezien dat je naar het probleem kijkt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over J1.7, dan een minuut overzicht | Schrijft een letter op |
| 0:03 | Ontdekken | 4 en 5 | Zes problemen sorteren, de kolommen onthullen | Kiest per probleem (opdracht 1) |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: drie vragen | 7 | De drie vragen | Wijst aan welke vraag ja was |
| 0:15 | Controle 1 | 8 | Wisbordvraag over de vissen | Schrijft een letter op |
| 0:17 | Voordoen | 9 | Denkt hardop bij de keuzekaart van de bibliotheek | Zegt mee |
| 0:24 | Uitleg: criteria | 10 | De drie criteria | Geeft bij elk een voorbeeld |
| 0:26 | Controle 2 | 11 | Wisbordvraag over het criterium | Schrijft een letter op |
| 0:28 | Uitleg: zwakke argumenten | 12 | Drie zwakke argumenten | Zegt waarom ze zwak zijn |
| 0:29 | Controle 3 | 13 | Wisbordvraag over het zwakke argument | Schrijft een letter op |
| 0:31 | Begeleide inoefening | 14 | Eerste zin voor, tweede samen, derde alleen | Werkblad opdracht 2 |
| 0:36 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 7 minuten.

> **Loopt de les uit?** Behandel slide 10 en 12 in één keer, met drie voorbeelden, en sla controle 2 over; het criterium komt terug in controle 4. Opdracht 3b wordt dan huiswerk. Sla controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slides 2 en 3, 3 minuten.** Alle drie de programma's van J1.7 gaven 18. Wat verschilde dan? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (wat verandert en waar de regel staat).
- A: kijkt naar de uitkomst, en die was gelijk.
- C: denkt dat een paradigma een taal is. Alle drie waren Python.
- D: dat is niet gemeten, en bij zo'n kleine mand zie je geen verschil.

Had meer dan een kwart van de klas bij het exit-ticket van J1.7 vraag 1 of 2 fout? Zet dan eerst een functie met `map` en `sum` op het bord en laat de klas het kenmerk noemen (twee minuten, gaat af van de ontdekking).

Vraag daarna mondeling: "`leden = [{"naam": "Sam"}, {"naam": "Noor"}]`. Wat geeft `leden[1]["naam"]`?" (`Noor`). Wie `Sam` zegt, telt vanaf 1. Slide 3 is een minuut overzicht: "Vandaag kies je een paradigma en leg je uit waarom. In J2.2 zet je een programma om, in J2.3 bouw je zelf."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 en 5 | Je kijkt naar het probleem, niet naar je favoriete paradigma | De vragen, de criteria |
| 1 | 7 | Drie vragen bij een probleem | Eén "juiste" keuze: mengen mag |
| 2 | 9 en 10 | Een keuze onderbouw je met een criterium, een nadeel en een alternatief | Snelheid en geheugen (G1, K) |
| 3 | 12 | Een zwak argument noemt het probleem niet | Welk paradigma het beste is |

**Slides 4 en 5, 9 minuten.** Zeg nog niets over vragen of criteria.

1. Klik 0: de zes problemen liggen op de stapel. Tweetallen maken in 3 minuten werkblad opdracht 1, zonder met andere tweetallen te overleggen.
2. Vraag vóór elke klik: "Wie zei imperatief? Functioneel? Objectgeoriënteerd?" Laat handen opsteken, klik dan en lees de reden voor.
3. Bij de webwinkel en de agenda verschillen de meningen: dat is de bedoeling. Vraag: "Wat zou je nodig hebben om hierover te beslissen?"
4. Een leerling zegt waar de klas naar keek. Schrijf drie woorden op het bord: veranderen, bewerkingen, volgorde. Dan pas slide 5.

**Slide 7, 2 minuten.** Wijs bij elke vraag terug naar de kolom op slide 4. Zeg: "Meer dan één ja? Dan mag je mengen. Echte programma's doen dat vaak, zoals Daans klasse met een lus."

**Slide 10, 2 minuten.** Geef bij elk criterium een voorbeeld uit J1.7: begrijpelijk (Sams lus leest van boven naar beneden), wijzigbaar (de fles bij Daan: één klasse erbij), testbaar (Noors `met_korting` probeer je los uit). Zeg dat er meer criteria zijn; snelheid en geheugen komen in G1 en K.

**Slide 12, 1 minuut.** Eén zin per klik. "Nieuwer" zegt niets over het probleem. "Ik ken alleen dit" is een reden om te leren, niet om te kiezen. "Altijd sneller": snelheid hangt vooral af van het algoritme.

## Voordoen (hardop denken)

**Slide 9, 7 minuten.** De keuzekaart voor de bibliotheek, één klik per zin.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst het probleem in één zin: leden lenen boeken en brengen ze terug. Blijft er iets bestaan dat verandert? Ja: een boek is uitgeleend of staat in de kast." |
| 2 | "Dus ik kies objectgeoriënteerd, omdat elk boek een status heeft die verandert. Een keuze zonder 'omdat' is een gok." |
| 3 | "Wat levert het op? Wijzigbaar: komt er een dvd bij, dan maak ik één klasse erbij en blijft de rest staan." |
| 4 | "Wat kost het? Meer regels vooraf. Voor drie boeken is een lijst met dictionaries genoeg. Een keuze waar niets tegenover staat, is geen afweging." |

Noem bij klik 4 ook het alternatief: imperatief met een lijst van dictionaries kan, maar dan staan de uitleenregels verspreid in de lussen. Vwo herkent de afweging uit J1.7 opdracht 4c (veertig soorten producten).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Vijftig vissen groeien, eten en sterven: welk paradigma? | C (objectgeoriënteerd) | 1 | Terug naar slide 7: "Wat blijft bestaan en verandert?" |
| 2 | 11 | "Een nieuwe eis is één klasse erbij": welk criterium? | A (wijzigbaar) | 2 | Drie zinnen op het bord; de klas noemt het criterium |
| 3 | 13 | Welk argument is zwak? | D (nieuwer) | 3 | Slide 12 nog eens, met een voorbeeld per argument |
| 4 | 14 | Sensoren: paradigma, criterium en nadeel | Functioneel, testbaar of begrijpelijk, een echt nadeel | 1 en 2 | Maak opdracht 2 samen, zin voor zin |

Wat een fout antwoord betekent:

- Moment 1, A: kan, maar elke nieuwe soort maakt de lus langer. Vraag: "Wat doe je met een nieuwe soort?" B: ziet de bewerkingen, mist dat elke vis iets onthoudt.
- Moment 2, B of C: de zin gaat over de grootte van de ingreep. D: de zin zegt niets over tijd.
- Moment 3, A, B of C: ziet een criterium als zwak. Het zijn sterke argumenten als het probleem erbij past.
- Moment 4, geen nadeel: reclame in plaats van een afweging. Vraag: "Wat zou iemand zeggen die dit niet kiest?"

**Slide 14, 5 minuten: werkblad opdracht 2.**

- De eerste zin doe jij voor: "Gegevens gaan door een reeks bewerkingen en er hoeft niets onthouden te worden."
- Het criterium vullen de tweetallen samen in. Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
- Het nadeel schrijft iedereen alleen op. Dan gaan paradigma, criterium en nadeel op het wisbordje: dat is moment 4. Tel hoeveel leerlingen een nadeel noemen.

Imperatief is ook goed, als de reden klopt.

## Zelfstandig werken

**Slide 15, 10 minuten.** Begin pas als moment 3 en 4 goed gingen; maak anders eerst opdracht 2 klassikaal. De slide noemt de routes. De eerste twee minuten werkt iedereen zonder hulp; daarna eerst de buur, dan jij. Alles is op papier.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3a | vastzetting | Keuzekaart voor het rooster | in de les | in de les |
| 3b | vastzetting | Keuzekaart voor de bioscoop | in de les | huiswerk |
| 4 | verdieping | Twee keer ja: mengen en afwegen | overslaan | in de les (4c thuis) |
| 5 | synthese | Zwakke argumenten sterker maken | extra | extra |

Huiswerk: havo ongeveer 10 minuten (3b afmaken), vwo ongeveer 15 minuten (3b en 4c).

Wie bij moment 3 of 4 fout had, maakt eerst met jou 3a. Wat je vaak ziet, en wat je dan vraagt:

- Een keuzekaart zonder nadeel: "Wat zou iemand zeggen die dit niet kiest?"
- Een keuze zonder het probleem: "Welke van de drie vragen was ja?"
- Bij opdracht 4 "het moet allebei": dat mag. Denk aan Daans klasse met een lus.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje, met naam, inleveren bij de deur:

1. Een app volgt zestig bankrekeningen. Welk paradigma? Eén reden. (doel 1; objectgeoriënteerd, want elke rekening heeft een saldo dat verandert)
2. Noem twee criteria en één nadeel van je keuze. (doel 2)
3. "Het is sneller." Wat zeg je daarop? (doel 3; een zwak argument: snelheid hangt vooral af van het algoritme)

Na de les: vraag 2 met nadeel … %, zonder nadeel … %. Is minder dan 80% goed, begin J2.2 dan met de keuzekaart van de bibliotheek en laat de klas het nadeel aanwijzen. Vooruitblik: volgende les zet je een programma om naar een ander paradigma, met de uitvoer als vangnet.

## Differentiatie havo/vwo

- **Havo:** de drie vragen en drie criteria toepassen op problemen met een duidelijke keuze (opdracht 1 tot en met 3).
- **Vwo:** ook een probleem waar twee vragen ja zijn (opdracht 4), met een gemengde oplossing.
- **Sneller klaar:** opdracht 5.
- **Meer steun nodig:** leg de keuzekaart van de bibliotheek (slide 9) ernaast en doe alleen 3a.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Keuzekaart | keuzekaart | Vijf zinnen: probleem, keuze, voordeel, nadeel, alternatief | De bibliotheek (slide 9) | "Ik kies objectgeoriënteerd." |
| Criterium | criterium | Een eigenschap waarop je een oplossing weegt | Wijzigbaar: een nieuwe eis is één klasse erbij | Snel (hangt vooral af van het algoritme) |
| Zwak argument | zwak argument | Een reden die het probleem niet noemt | "Het is nieuwer" | "Een nieuwe eis past op één plek" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Er is één beste paradigma | "Objectgeoriënteerd is gewoon beter" | Eerst zelf sorteren (slide 4) | Bij een script is objectgeoriënteerd meer werk | Hypothese |
| Je mag niet mengen | Zoekt één label bij een klasse met een lus | Zeg dat meer dan één ja mag (slide 7) | Opdracht 4 | Hypothese |
| Functioneel is sneller | Exit-ticket vraag 3 | Slide 12 | Snelheid hangt vooral af van het algoritme (G1) | Hypothese |
| Een nadeel noemen is zwak | Keuzekaart zonder nadeel | Noem het nadeel altijd hardop (slide 9, klik 4) | Zonder nadeel is het geen afweging | Hypothese |
| Kiezen is een mening | "Het is maar wat je leuk vindt" | Elke keuze begint met "omdat" en het probleem | Een mening mag, als het probleem erin staat | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket, de gesorteerde exit-tickets van J1.7.
- Geen computers nodig; de les toont geen code.
- Slide 4 is interactief en werkt met klikken. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
