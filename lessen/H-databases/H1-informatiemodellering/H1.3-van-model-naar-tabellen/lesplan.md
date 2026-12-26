# Lesplan H1.3: Van ER-diagram naar tabellen

Sam speelt in één team, dat past in een kolom. Maar Yara doet mee aan drie toernooien. Zet je die samen in één cel? Maak je drie kolommen? De leerlingen proberen het en lopen vast op volle cellen en lege kolommen. Dan vinden ze de oplossing: een tabel ertussen. Na deze les zetten ze een ER-diagram stap voor stap om in tabellen.

| | |
| --- | --- |
| **Code** | H1.3 |
| **Domein** | H Databases, subdomein H1 Informatiemodellering (keuzethema) |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: het model omzetten in tabellen met sleutels en verwijzingen), met C5 als voorkennis |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H1.2 ER-diagram: je database tekenen |
| **Volgende les** | H1.4 Normaliseren: dubbele gegevens voorkomen |
| **Voorkennis** | tabel, rij, kolom, primaire sleutel en verwijzing (C5.1); het ER-diagram met sleutels en de getallen 1 en N (H1.2); één-op-veel en veel-op-veel (H1.1). De les is op papier |

**De kern van de les.** Een database kent geen kaders en lijnen, alleen tabellen. De klas probeert eerst zelf vast te leggen dat Yara aan drie toernooien meedoet, en loopt vast; daarna leert ze de regel. Een kader wordt een tabel, bij één-op-veel komt de verwijzing aan de N-kant, en veel-op-veel wordt een tussentabel. Zo krijgt "betaald" uit H1.1 een plek.

**Nieuwe woorden.** **Tussentabel**: een tabel waarin elke rij één combinatie van twee dingen is, met verwijzingen naar beide en de gegevens van de combinatie. **Tabel**, **kolom**, **rij**, **primaire sleutel** en **verwijzing** kennen ze uit C5.1. Tabelnamen staan in het meervoud (zoals in C5 en H1.4 tot en met H1.6); een kader blijft enkelvoud. Schoolboeken zeggen soms "vreemde sleutel" of "koppeltabel": kijk na welke woorden jouw boek gebruikt.

Niet in deze les: SQL (H1.5) en regels tegen dubbele rijen (vwo-opdracht 5 is een denkvraag).

## Leerdoelen

Aan het eind van de les kan de leerling:

1. van een kader een tabel **maken**, met een kolom per attribuut en de sleutel als primaire sleutel (toepassen). Je laat het zien door bij een kader de tabel met kolommen op te schrijven.
2. bij een één-op-veel-lijn de verwijzing in de tabel aan de N-kant **plaatsen** (toepassen). Je laat het zien door de tabel en de kolom te noemen.
3. bij een veel-op-veel-lijn een tussentabel **maken** met twee verwijzingen en de gegevens van de combinatie (toepassen). Je laat het zien door de tussentabel met kolommen op te schrijven.

Waarom dit ertoe doet: een verwijzing aan de verkeerde kant geeft cellen met meer waarden, en zonder tussentabel raak je gegevens kwijt. De doelen komen op slide 6, nadat de klas zelf is vastgelopen bij Yara.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de sleutel | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot en met 5 | De Smash-tabellen, de pogingen op het scherm | Probeert de toernooien vast te leggen (opdracht 1) |
| 0:13 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: kader wordt tabel | 7 en 8 | Kader en tabel naast elkaar, controle 1 | Schrijft een letter op |
| 0:18 | Voordoen: één-op-veel | 9 en 10 | Verwijzing aan de N-kant, controle 2 | Zegt mee |
| 0:24 | Uitleg: veel-op-veel | 11 tot en met 13 | De tussentabel, controle 3 | Schrijft een letter op |
| 0:30 | Begeleide inoefening | 14 en 15 | Opdracht 2 samen, controle 4 | Vult opdracht 2 in |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg is het voordoen op slide 9: 5 minuten, en bij elke poging zegt de klas of het in één cel past.

> **Loopt de les uit?** Sla slide 12 over en laat de klas de tussentabel maken in opdracht 2b. Doe controle 3 mondeling en kort het zelfstandig werken in tot 8 minuten: iedereen maakt opdracht 3. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Waarom is de naam geen goede sleutel voor Lid?

- Goed: B (twee leden kunnen dezelfde naam hebben).
- A en C kijken naar de tekening in plaats van naar uniek zijn. D draait het om: een goede sleutel verandert nooit.

Vraag daarna, uit C5.4: "Je combineert `cijfers` en `leerlingen` met JOIN. Welke kolom staat in allebei?" (`leerling_id`). Dat heb je nodig bij slide 9. Zeg dan: "Vorige les tekenden we het model. Vandaag zetten we het om in tabellen: het bouwplan."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee |
| --- | --- | --- |
| Ontdekken | 3 tot en met 5 | Drie toernooien passen niet in een kolom bij het lid: daar hoort een derde tabel bij |
| 1 | 7 | Een kader wordt een tabel |
| 2 | 9 | Eén-op-veel: de verwijzing komt bij de N |
| 3 | 11 en 12 | Veel-op-veel: een tussentabel met twee verwijzingen |

**Slide 3, 4 minuten.** Werkblad opdracht 1: waar leg je vast dat Sam in Jeugd 16 speelt, dat Yara aan drie toernooien meedoet en dat een inschrijving betaald is? Zeg niets over een tussentabel. Vraag wie vastloopt: "Wat gebeurt er als Yara een vierde toernooi doet?"

**Slide 4, 4 minuten.** De pogingen op het scherm. Laat eerst voorspellen. Klik 1: een kolom `toernooi_id` (drie waarden in één cel). Klik 2: een kolom per toernooi (bijna alles leeg). Klik 3: waar zet je "betaald"? Klik 4: een derde tabel met een rij per inschrijving. Vraag: "Wat is hier anders?" Laat de leerlingen daarna hun antwoord bij opdracht 1 nakijken.

**Slide 5, 1 minuut.** "Een veel-op-veel-verband wordt een tussentabel." In H1.1 heette dit de inschrijving.

**Slide 7, 2 minuten.** Het kader en de tabel zijn dezelfde entiteit in twee vormen: een attribuut wordt een kolom, de onderstreepte sleutel de primaire sleutel.

**Slide 11 en 12, 4 minuten.** Lid N, Toernooi N. Zet er een kader tussen voor wat er echt gebeurt: de inschrijving. Nu zijn er twee lijnen, allebei één-op-veel met de N bij Inschrijving, dus de verwijzingen komen in `inschrijvingen`. Elke rij is één feit: "dit lid doet mee aan dit toernooi".

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Lid en Team. Vraag bij elke stap: "Past dit in één cel?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Lid N, Team 1: een lid speelt in één team. Komt de verwijzing bij Lid of bij Team? Ik probeer het." |
| 1 | "Eerst maak ik van elk kader een tabel." |
| 2 | "Eerste poging: bij Team. Dames 1 heeft drie leden; dat past niet in één cel." |
| 3 | "Tweede poging: bij Lid. Elk lid heeft één team, dus één `team_id`. Dat past. Dit is een verwijzing, net als `leerling_id` in C5.1." |

Zeg daarna de regel en laat de klas hem opschrijven: de verwijzing komt in de tabel aan de N-kant.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Controle | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke kolommen krijgt de tabel `toernooien`? | C (toernooi_id, naam, datum, plaats) | 1 | Slide 7: tel de attributen en de kolommen |
| 2 | 10 | Team N, Trainer 1: waar komt `trainer_id`? | B (in Team) | 2 | Slide 9 met trainer en team: past het in één cel? |
| 3 | 13 | Een leerling volgt meer vakken, een vak heeft meer leerlingen. Welke tabellen? | D (een derde tabel met leerling_id en vak_id) | 3 | Slide 4, klik 2 en 3, met leerling en vak |
| 4 | 15 | De Leeshoek: welke tabellen? | A (met afdeling_id in boeken en de tabel uitleningen) | 2 en 3 | Opdracht 2 klassikaal afmaken met de regel |
| 5 | 10 | Mondeling: is `toernooi_id` in `toernooien` een primaire sleutel, ja of nee? En `trainer_id` in `teams`? | Ja, en nee (dat is een verwijzing) | 1 | Vraag: "Wijst deze kolom naar een andere tabel?" Slide 9 nog eens |

Foute antwoorden:

- Controle 1: A vergeet de sleutel, B attributen. D zet er al een verwijzing in.
- Controle 2: A zet de verwijzing aan de 1-kant, C bewaart het twee keer, D maakt een tussentabel.
- Controle 3: A en B zetten een kolom bij één kant, C is de eerste poging van slide 4.
- Controle 4: B zet de verwijzing aan de 1-kant, C mist de tussentabel, D zet alleen de kaders om.
- Controle 5: ja bij `trainer_id` in `teams` betekent dat de leerling sleutel en verwijzing door elkaar haalt.

**Slide 14, 3 minuten: werkblad opdracht 2.** De Leeshoek uit H1.2. De klas zegt per lijn het verband; jij klikt. Afdeling en Boek: de N staat bij Boek, dus `boeken` krijgt `afdeling_id`. Boek en Lid: veel-op-veel, dus de tussentabel `uitleningen` met `boek_id`, `lid_id` en "geleend op".

**Slide 15, 2 minuten.** Iedereen kiest eerst alleen op het wisbordje (controle 4) en maakt daarna opdracht 2 af.

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als controle 3 en 4 goed gingen; anders maak je opdracht 2 eerst klassikaal af. Vertel:

- Wat: havo opdracht 3 en 4, vwo opdracht 3 en 5a tot en met 5c.
- Hoe: alleen. De eerste twee minuten loop je alleen rond.
- Hulp: eerst de buur, dan de docent.
- Klaar: opdracht 6.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 3 | De sportschool: tabellen en een tussentabel invullen | in de les | in de les | 7 |
| 4 | Tabellen terug lezen | in de les | thuis | 3 |
| 5a tot en met 5c | Sleutels in de tussentabel | niet | in de les | 3 |
| 5d | Alle tabellen van Smash | niet | thuis | 10 |
| 6 | Een eigen situatie in tabellen | thuis | thuis | 20 |

Begin bij wie bij controle 3 of 4 twijfelde: werk de eerste minuten samen aan opdracht 2. Kijk bij opdracht 3 of elke tabel een primaire sleutel heeft, de verwijzing aan de N-kant staat en de tussentabel twee verwijzingen en de datum heeft.

**Huiswerk.** Havo: opdracht 6, ongeveer 20 minuten. Vwo: opdracht 4, 5d en 6, ongeveer 30 minuten.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje met naam:

1. Een klant plaatst veel bestellingen, een bestelling hoort bij één klant. Schrijf de twee tabellen op met hun kolommen. Waar staat de verwijzing? (doel 1 en 2)
2. Een leerling volgt veel vakken en een vak heeft veel leerlingen. Welke tabellen heb je nodig? (doel 3)
3. Wat snap je nog niet helemaal?

Is minder dan 80% goed bij vraag 1, zet dan aan het begin van H1.4 één extra voorbeeld van de N-kant op het bord.

**Slide 18, 1 minuut.** Bewaar je een feit, zoals het adres van een klant, op meer plekken, dan kunnen die elkaar tegenspreken. Hoe je dat voorkomt, is H1.4.

## Differentiatie havo/vwo

- **Havo:** de regel toepassen op een diagram met een één-op-veel- en een veel-op-veel-lijn, en tabellen terug lezen (opdracht 3 en 4).
- **Vwo:** nadenken over de sleutel van de tussentabel en over een tussentabel zonder eigen gegevens (opdracht 5); het volledige Smash-schema thuis.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** bij opdracht 3 eerst alleen de tabellen met sleutels, en bij elke lijn "Waar staat de N?" in de kantlijn.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Primaire sleutel | primaire sleutel | De kolom die elke rij van een tabel uniek maakt | `toernooi_id` in `toernooien` | `trainer_id` in `teams` (dat is een verwijzing) |
| Verwijzing | verwijzing | Een kolom met de sleutel van een rij in een andere tabel | `trainer_id` in `teams` | De naam van de trainer in `teams` |
| Tussentabel | tussentabel | Een tabel waarin elke rij één combinatie van twee dingen is | `inschrijvingen` met `lid_id`, `toernooi_id` en betaald | Een kolom `toernooi_1`, `toernooi_2` in `leden` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De verwijzing komt aan de 1-kant | A bij controle 2, `lid_id` in `teams` | Slide 9: vraag bij elke stap "Past dit in één cel?" | "Past dit in één cel?" Dames 1 heeft drie leden | [Abdelaziz e.a. (2025)](https://doi.org/10.3389/feduc.2025.1554089), misconceptie 4 (§3.1, voorbeeld Manage) |
| Het gegeven van de combinatie hoort bij één kant | "betaald" bij lid | Slide 4, klik 3 en 4: waar zet je "betaald"? Een derde tabel met een rij per inschrijving | "Voor welk toernooi?" Het hoort bij de inschrijving | [Abdelaziz e.a. (2025)](https://doi.org/10.3389/feduc.2025.1554089), misconceptie 3 en 4 (§3.1) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, potloden, briefjes voor het exit-ticket. Er zijn geen computers nodig.
- Slide 4, 7, 9, 10, 11, 12 en 14 hebben een animatie. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
