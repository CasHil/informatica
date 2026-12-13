# Lesplan B1.3: Binair zoeken

| | |
| --- | --- |
| **Code** | B1.3 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (standaardalgoritme herkennen en gebruiken, efficiëntie onderzoeken), D2 (programmacode lezen en aanpassen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | B1.2 Lineair zoeken |
| **Volgende les** | B1.4 Sorteren: waarom en hoe |
| **Voorkennis** | lijsten en indexen (D1.13), `while` (D1.7), functies met return (D1.10, D1.11), lineair zoeken en het ergste geval (B1.2) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. binair zoeken met de hand **uitvoeren** op een gesorteerde lijst van hoogstens 15 getallen (toepassen). Je laat het zien door per ronde `laag`, `hoog` en `midden` te noteren.
2. **uitleggen** waarom binair zoeken alleen werkt op een gesorteerde lijst (begrijpen). Je laat het zien in twee zinnen.
3. het grootste aantal vergelijkingen **voorspellen** door te halveren, en dat vergelijken met lineair zoeken (toepassen). Je laat het zien voor 8, 32, 500 en 1 miljoen getallen. Vwo gebruikt ook ⌊log₂ n⌋ + 1.

De doelen komen pas op slide 6, na het raadspel: de klas ontdekt het halveren eerst zelf.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Stelt een wisbordvraag over lineair zoeken | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Raadspel, daarna de vakjesdemo | Raadt in tweetallen, stuurt de demo |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: gesorteerd | 7 | Stelt de voorwaarde, met een wisbordvraag | Schrijft ja of nee |
| 0:16 | Voordoen | 8 | Denkt hardop bij de drie wijzers | Zegt mee vanaf ronde 2 |
| 0:22 | Controle van begrip | 9 en 10 | Twee wisbordvragen | Schrijft op |
| 0:25 | Uitleg: de code | 11 | Koppelt elke regel aan een zin van slide 8 | Wijst de regel aan |
| 0:29 | Begeleide inoefening | 12 | Doet ronde 1 voor, laat dan los | Werkblad opdracht 1 |
| 0:34 | Uitleg: halveren | 13 en 14 | Laat voorspellen, dan tellen | Voorspelt, kijkt |
| 0:37 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 6 minuten, en de klas zegt vanaf ronde 2 mee.

> **Loopt de les uit?** Sla 8 miljard op slide 13 over en kort het zelfstandig werken in. Opdracht 4 wordt dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Hoeveel vergelijkingen kost lineair zoeken bij 1000 getallen in het ergste geval? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (1000).
- B (500): de leerling denkt aan het gemiddelde geval. Leg het verschil uit.
- D (1 000 000): de leerling denkt dat je alles met alles vergelijkt.

Daarna nog twee vragen, mondeling:

- "En als de lijst tien keer zo lang wordt?" Tien keer zoveel. Dat contrast heb je straks nodig.
- "Welke index heeft het eerste element?" Nul. Dat heb je straks nodig bij `laag = 0`.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Met elke vraag valt de helft af | Namen, code |
| 1 | 7 | Het werkt alleen op een gesorteerde lijst | De wijzers |
| 2 | 8 | Drie wijzers: `laag`, `hoog`, `midden` | Python |
| 3 | 11 | Dezelfde stappen als code; stoppen als `laag` groter is dan `hoog` | Een teller |
| 4 | 13 | Het aantal vergelijkingen groeit heel langzaam | Havo: de logaritme |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over halveren.

1. Eén ronde klassikaal: jij hebt een getal onder de 100, de klas vraagt "hoger of lager dan …?". Turf de vragen op het bord.
2. Eén ronde in tweetallen: wie heeft de minste vragen nodig?
3. Vakjesdemo (slide 4): 31 dichte vakjes. Ronde 1 vrij, ronde 2 met **Toon wat wegvalt** aan. Vraag: "Kan het met minder?" Laat de klas voorspellen hoeveel vakjes lineair en binair openen, en speel beide af.
4. Een leerling zegt de strategie in eigen woorden. Pas daarna slide 5: "Met elke vraag valt de helft af."

Helpende vragen: "Waarom dat vakje?" en "Wat weet je nu over alles links ervan?"

**Slide 13, 2 minuten.** De klas voorspelt hoeveel vergelijkingen 1000 getallen hoogstens kosten. Klik dan en tel de balken. Een leerling legt uit waarom het er zo weinig zijn.

**Verbinding:** op slide 11 wijst een leerling bij elke regel code de zin van slide 8 aan. Op slide 8 en 13 zet je binair zoeken naast lineair zoeken uit B1.2.

## Voordoen (hardop denken)

**Slide 8, 6 minuten.** Een rij van 15 getallen, je zoekt 37. Eén klik per denkstap. Zeg elke ronde dezelfde drie zinnen:

1. "Waar is het midden?"
2. "Wat staat daar?"
3. "Welke helft valt af?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Het kan nog overal zitten. Laag is 0, hoog is 14." |
| 2 | "Waar is het midden? 0 plus 14 is 14, gedeeld door 2 is 7. Daar staat 31." |
| 3 | "31 is kleiner dan 37. Alles links ervan valt af, en 31 zelf ook. Laag wordt 8." |
| 4 | "Waar is het midden? 8 plus 14 is 22, de helft is 11. Daar staat 52." |
| 5 | "52 is te groot. Alles rechts ervan valt af. Hoog wordt 10." |
| 6 | "Midden: 8 plus 10 is 18, de helft is 9. Daar staat 41." |
| 7 | "Te groot. Hoog wordt 8. Laag en hoog wijzen nu naar hetzelfde vakje." |
| 8 | "Midden is 8. Daar staat 37. Gevonden, in vier vergelijkingen. Lineair waren het er negen." |

Vanaf klik 4 zegt de klas de drie zinnen mee. Zeg duidelijk dat het midden zelf ook afvalt.

**Slide 11, 4 minuten.** Vraag bij elke gemarkeerde regel: "Welke zin van net is dit?" Zeg de waarden van `laag`, `hoog` en `midden` hardop. Haakt iemand af, ga dan terug naar slide 8.

Nieuw bij de laatste regel: wat als het getal er niet in zit? Doe het voor op het bord met 3 7 11 14 19 23 28, je zoekt 20:

- "Midden is 3, daar staat 14. Te klein, laag wordt 4."
- "Midden is 5, daar staat 23. Te groot, hoog wordt 4."
- "Midden is 4, daar staat 19. Te klein, laag wordt 5."
- "Laag is 5 en hoog is 4. Er is geen vakje meer over, dus 20 zit er niet in. De functie geeft -1 terug."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Kan binair zoeken op een rij die door elkaar staat? | Nee | 2 | Loop de rechterkolom van slide 7 samen na |
| 1b | 7 | Je loopt een gesorteerde lijst van begin tot eind één voor één langs. Is dat binair zoeken? (ja of nee) | Nee | 1 | Zeg: dat is lineair zoeken; bij binair zoeken valt elke stap de helft af |
| 2 | 9 | `laag` = 0, `hoog` = 9. Wat is `midden`? | A (4) | 1 | Nog een voorbeeld: `laag` = 5, `hoog` = 8 |
| 2b | 9 | Op plek 0 staat 2 en op plek 9 staat 90. Is `midden` gelijk aan 46? (ja of nee) | Nee | 1 | Herhaal: `midden` is een index (plek 4), niet het gemiddelde van de getallen |
| 3 | 10 | Op `midden` staat 20, je zoekt 35. Wat verandert? | B (`laag` = `midden` + 1) | 1 | Terug naar slide 8, klik 2 en 3 |
| 4 | 12 | `laag`, `hoog`, `midden` in ronde 3, en het aantal vergelijkingen | 4, 6, 5 en 3 | 1 | Zoek samen 90 op het bord |
| 5 | 14 | Lijst twee keer zo lang: hoeveel erbij? | A (1) | 3 | Terug naar slide 13: vergelijk 1000 en 1 miljoen |
| 5b | 14 | Je vindt het getal in ronde 1. Is 1 vergelijking het ergste geval? (ja of nee) | Nee | 3 | Herhaal: het ergste geval is het grootste aantal vergelijkingen dat je ooit nodig hebt |

Wat een fout antwoord betekent:

- Moment 1b, ja: de leerling denkt dat zoeken in een gesorteerde lijst automatisch binair zoeken is.
- Moment 2, B (4,5): de leerling ziet niet dat een index een heel getal is.
- Moment 2, C (5): de leerling rondt af naar boven. `//` rondt altijd naar beneden af.
- Moment 2b, ja: de leerling neemt het gemiddelde van de getallen in plaats van de indexen.
- Moment 3, A: de richting klopt, maar het midden doet nog mee. Werkblad opdracht 4 laat zien dat de lus dan blijft hangen.
- Moment 3, C of D: de richting is omgedraaid.
- Moment 4, 4 vergelijkingen: de leerling zoekt door na de vondst. 2: de laatste ronde is niet meegeteld.
- Moment 5, C: de leerling denkt nog lineair.
- Moment 5b, ja: de leerling verwart het beste geval met het ergste geval.

**Slide 12, 5 minuten: werkblad opdracht 1.** Zoek 23.

- Ronde 1 vul jij op het bord in; de klas zegt voor.
- Ronde 2 in tweetallen. Help wie twijfelt met een vraag: "Welke helft valt af?"
- Ronde 3 alleen. Daarna moment 4 op het wisbordje.

## Zelfstandig werken

**Slide 15, 9 minuten.** Begin pas als moment 4 en 5 goed gingen.

De slide zegt het al: havo maakt opdracht 2, 3 en 4, vwo opdracht 3, 4 en 6. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7. Opdracht 5 is huiswerk (computer nodig, ongeveer 15 minuten).

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Zoek 23 | samen | samen |
| 2 | vastzetting | Zoek 60, dat er niet in staat | in de les | overslaan |
| 3 | vastzetting | Vergelijkingen voorspellen | in de les | in de les |
| 4 | verdieping | Uitvoer voorspellen, een fout opsporen | in de les | in de les |
| 5 | synthese | Python: een teller toevoegen | huiswerk | huiswerk |
| 6 | verdieping | De formule, en waarom het algoritme klopt | extra | in de les |
| 7 | synthese | De computer raadt jouw getal | extra | extra |

Wie bij moment 4 of 5 fout had, zoekt eerst met jou 90 op en gaat daarna zelf verder. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 1 en 2) of "Hoe controleer je dat?" (opdracht 3 en 4).

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Waarom moet de lijst gesorteerd zijn? (doel 2)
2. Een lijst heeft 100 getallen. Hoeveel vergelijkingen hoogstens? (doel 3, antwoord 7)
3. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2: 7 … %, 6 … %, 50 … %, 100 … %, anders … %. Heeft minder dan 80% vraag 2 goed, begin B1.4 dan met één extra halveeropgave.

**Slide 17.** Vooruitblik: binair zoeken is snel, maar iemand moet de lijst eerst sorteren. Wat kost dat?

## Differentiatie havo/vwo

- **Havo:** het aantal vergelijkingen bepalen door te halveren en te tellen. Geen logaritme. Opdracht 2 (zoeken naar iets wat er niet staat) hoort bij de basis.
- **Vwo:** de formule ⌊log₂ n⌋ + 1 (het werkblad legt de notatie uit) en in opdracht 6 de redenering waarom het algoritme altijd klopt. Dat bereidt correctheid in B1.8 voor.
- **Sneller klaar:** opdracht 7, het raadspel omgedraaid in Python.
- **Meer steun nodig:** zoek samen 90 op het bord voordat de leerling aan opdracht 2 begint.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Binair zoeken | binair zoeken | Zoeken in een gesorteerde lijst, waarbij elke vergelijking de helft weggooit | Een woord opzoeken in een woordenboek | Elk element langslopen |
| Midden | midden | De index halverwege het stuk dat nog over is | `laag` = 0 en `hoog` = 9 geeft index 4 | Het gemiddelde van de getallen |
| Ergste geval | ergste geval | Het grootste aantal vergelijkingen dat je ooit nodig hebt | 7 bij 100 getallen | Het getal meteen in ronde 1 vinden |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Binair zoeken werkt op elke lijst | Moment 1 | Eerst "wat valt weg?" (slide 4) | Slide 7: "14 is te klein. En nu?" | hypothese |
| Midden is het middelste getal qua waarde | Moment 2, B | Zeg altijd "de plek in het midden" | Midden is een plek, geen waarde | hypothese |
| Het midden doet nog mee (`laag = midden`) | Moment 3, A | Zeg op slide 8 dat het midden ook afvalt | Werkblad opdracht 4: de lus blijft hangen | hypothese |
| Twee keer zo lang is twee keer zoveel werk | Moment 5, C | Laat slide 13 eerst voorspellen | Van 1000 naar 1 miljoen is 10 erbij | hypothese |
| Binair zoeken is altijd beter | Bij de afsluiting | De vraag "wie sorteert?" (slide 17) | Sorteren kost ook tijd (B1.4) | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 5 en 7 (mag ook thuis).
- Slide 4 en 13 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Unplugged, als opening of herhaling: [Zeeslag](https://www.informaticaunplugged.nl/de-werkvormen/zeeslag/) (ronde 1 en 2, ongeveer 20 minuten) of [Communiceren met knipperen](https://www.informaticaunplugged.nl/de-werkvormen/communiceren-met-knipperen/) (ongeveer 15 minuten), allebei van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0). Ze dienen doel 3. Haal de bestanden van hun site.
