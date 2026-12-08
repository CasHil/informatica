# Lesplan H1.3: Van model naar tabellen

| | |
| --- | --- |
| **Code** | H1.3 |
| **Domein** | H Databases, subdomein H1 Informatiemodellering (keuzethema) |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: het model omzetten in tabellen met sleutels en verwijzingen), met C5 als voorkennis |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H1.2 Een ER-diagram tekenen |
| **Volgende les** | H1.4 Dubbele gegevens voorkomen: normaliseren |
| **Voorkennis** | tabel, rij, kolom, primaire sleutel en verwijzing (C5.1); het ER-diagram met sleutels en de getallen 1 en N (H1.2); één-op-veel en veel-op-veel (H1.1). De les is op papier |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. van een kader in een ER-diagram een tabel **maken**: een kolom per attribuut en de sleutel als primaire sleutel (toepassen). Je laat het zien door bij een kader de tabel met kolommen op te schrijven;
2. bij een één-op-veel lijn de verwijzing in de juiste tabel **plaatsen**, de tabel aan de kant van de N (toepassen). Je laat het zien door de tabel te noemen waar de verwijzing komt en er de kolom bij te schrijven;
3. bij een veel-op-veel lijn een tussentabel met twee verwijzingen **maken** en er de gegevens van de combinatie in zetten (toepassen). Je laat het zien door de tussentabel met zijn kolommen op te schrijven.

Waarom dit ertoe doet: een database kent alleen tabellen. Een verwijzing aan de verkeerde kant geeft cellen met meerdere waarden, een ontbrekende tussentabel geeft lege kolommen of verloren gegevens. Dit is het bouwplan voor H1.5.

De doelen komen op slide 6, na de ontdekking: de klas probeert zelf het toernooi van een lid in een kolom te zetten en loopt vast bij Yara, die aan drie toernooien meedoet, en bij het gegeven betaald. Daarna krijgt de oplossing een naam: tussentabel. De slide toont per doel het werkwoord en het criterium.

**Aanname:** H1.1 en H1.2 zijn de vorige lessen (door mij gebouwd): de klas kent entiteit, attribuut, verband, de getallen 1 en N bij het kader waar je naartoe kijkt, en de sleutel (verzonnen nummer). H1.1 beloofde dat het gegeven "betaald" in H1.3 een plek krijgt, en H1.2 dat een veel-op-veel lijn in H1.3 in tabellen wordt gezet: dat gebeurt op slide 3 tot en met 5 en 11 tot en met 13. In C5.1 heet de verwijzing "verwijzing"; ik gebruik dat woord, en geen "vreemde sleutel" (nakijken: of het schoolboek dat wel doet; het idee is hetzelfde). H1.4 (normaliseren) bestaat en pakt de slotvraag van slide 18 op in zijn ophaalvraag, met de schoolbieb als eigen casus (tabellen `leden`, `boeken`, `uitleningen`, `klassen`); daarom zet ik de tabelnamen hier in het meervoud, zoals C5 en H1.4 tot en met H1.6. Het kader blijft enkelvoud. In H1.4 staan namen als sleutel; die les legt dat zelf uit. Een samengestelde sleutel (vwo opdracht 5a) komt in H1.5 en H1.6 niet terug; H1.6 doet wel `UNIQUE` op één kolom. Opdracht 5a blijft dus een denkvraag.

Woorden in deze les: **tabel**, **kolom**, **rij**, **primaire sleutel**, **verwijzing** (uit C5.1), **tussentabel** (een tabel waarin elke rij één combinatie van twee dingen is, met de verwijzingen naar beide en de gegevens van de combinatie). Een kader uit H1.2 wordt een tabel, een attribuut een kolom, een exemplaar een rij. De regel: de verwijzing komt in de tabel aan de kant van de N.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de sleutel, wisbordjes | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4 | Smash-kaartjes, laat zoeken, dan de pogingen op het scherm | Probeert het toernooi van een lid vast te leggen |
| 0:12 | Naam geven | 5 | Tussentabel | Luistert |
| 0:13 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1, controle 1 | 7, 8 | Kader wordt tabel | Schrijft, steekt op |
| 0:18 | Uitleg stap 2, voordoen, controle 2 | 9, 10 | Verwijzing aan de N-kant, hardop | Zegt mee, schrijft, steekt op |
| 0:24 | Uitleg stap 3 en controle 3 | 11, 12, 13 | Veel-op-veel wordt een tussentabel | Schrijft, steekt op |
| 0:30 | Begeleide inoefening, controle 4 | 14, 15 | Ik doe, wij doen, jij doet | Werkblad opdracht 2, wisbordje |
| 0:35 | Zelfstandig werken | 16 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 4 + 8 + 1 + 1 + 4 + 6 + 6 + 5 + 10 + 5 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 5 minuten, waarin de klas bij elke poging zegt of het in één cel past.

Loopt de les uit: sla slide 12 (de tabellen van de tussentabel) over en laat de leerlingen de tabel op het werkblad maken (opdracht 2b), doe controle 3 mondeling, en kort het zelfstandig werken in tot 8 minuten (alleen opdracht 3). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit H1.2: waarom is de naam geen goede sleutel voor Lid? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (twee leden kunnen dezelfde naam hebben).
- Wie A of C kiest, kijkt naar de tekening in plaats van naar de eigenschap uniek.
- Wie D kiest, draait het om: een goede sleutel verandert nooit, een naam wel.
- Tweede vraag, mondeling, uit C5.4: "Je wilt `cijfers` en `leerlingen` combineren met JOIN. Welke kolom staat in allebei?" `leerling_id`. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Wie een andere kolom noemt, ziet nog niet dat de verwijzing de schakel is; dat heb ik straks nodig bij slide 9.

Daarna zeg ik: "Vorige les tekenden we het model. Een database kent geen kaders en lijnen, alleen tabellen. Vandaag zetten we het diagram om. Dat is het bouwplan."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een kolom bij het lid past niet voor drie toernooien: het hoort bij een derde tabel (zelf ontdekt) | Nog geen naam |
| 1 | 5, 7 | Een kader wordt een tabel | Nog geen verwijzing |
| 2 | 9 | Eén-op-veel: de verwijzing komt bij de N | Nog geen veel-op-veel |
| 3 | 11, 12 | Veel-op-veel: een tussentabel met twee verwijzingen | Geen regels voor dubbele rijen (vwo 5a), geen SQL (H1.5) |

**Ontdekken (slide 3 en 4, 8 minuten).**

1. Slide 3, 4 minuten: werkblad opdracht 1. Op het werkblad staan de tabellen leden, teams en toernooien (met naam en nummer). Drie vragen: a) waar leg je vast dat Sam in Jeugd 16 speelt, b) waar leg je vast dat Yara aan drie toernooien meedoet, c) waar leg je vast dat een inschrijving betaald is. Ik zeg niets over tussentabel. Ik loop rond en kijk wie bij b en c vastloopt. Vragen die helpen: "Wat gebeurt er als Yara een vierde toernooi doet?" "Voor welke toernooien heeft Sam betaald?"
2. Slide 4, 4 minuten: de pogingen op het scherm, met `<TabellenSpoor>`. Eerst voorspellen: "Waar komt het toernooi te staan?" Klik 1 (een kolom toernooi_id: Yara heeft er drie in één cel), klik 2 (een kolom per toernooi: bijna alles leeg), klik 3 (waar zet je betaald?), klik 4 (een derde tabel, een rij per inschrijving). Ik vraag: "Wat is hier anders?" Een leerling zegt: elke inschrijving heeft een eigen rij, met een nummer voor het lid en een nummer voor het toernooi.
3. Slide 5, 1 minuut: "Een veel-op-veel verband wordt een tussentabel." Ik koppel terug naar H1.1: daar noemde ik dit de inschrijving.

**Verbinding:** op slide 7 zeg ik dat het kader en de tabel dezelfde entiteit zijn in twee weergaven (van weergave naar weergave), en op slide 9 dat de verwijzing `team_id` dezelfde verwijzing is als `leerling_id` uit C5.1.

**Demo's.** Bij slide 4 voorspelt de klas eerst of het past. De klas let op wat er in één cel moet en hoeveel cellen leeg blijven, en een leerling verklaart waarom de derde tabel wel past.

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Lid en Team, in vier denkstappen. Ik zeg elke keer dezelfde vraag: "Past dit in één cel?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Lid N, Team 1. Een lid speelt in één team. Waar zet ik de verwijzing, bij Lid of bij Team? Ik probeer het uit." |
| 1 | "Ik maak eerst van elk kader een tabel, zoals net." |
| 2 | "Eerste poging: de verwijzing bij Team. Dames 1 heeft drie leden. Dat past niet in één cel." |
| 3 | "Tweede poging: bij Lid. Elk lid heeft één team, dus één team_id. Dat past. Dit is de verwijzing, net als leerling_id in C5.1." |

Daarna zeg ik de regel hardop en de klas schrijft hem op: "De verwijzing komt in de tabel aan de kant van de N. Daar kan elke rij maar één waarde hebben."

**Slide 11, 3 minuten.** Veel-op-veel in het diagram: "Lid N, Toernooi N. Een veel-op-veel lijn kan ik niet in tabellen zetten. Ik zet er een kader in voor wat er echt gebeurt: de inschrijving. Nu zijn er twee lijnen, en beide zijn één-op-veel, met de N bij Inschrijving. De regel van slide 9: de verwijzing komt in Inschrijving."

## Begeleide inoefening en controle van begrip

Vier controlemomenten plus de ophaalvraag. Regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke kolommen krijgt de tabel toernooien? | C (toernooi_id, naam, datum, plaats) | 1 | Slide 7 nog eens: tel de attributen in het kader en de kolommen in de tabel |
| 2 | 10 | Team N, Trainer 1: waar komt trainer_id? | B (in Team) | 2 | Slide 9 nog eens met trainer en team: "Past een trainer_id in één cel van Trainer?" |
| 3 | 13 | Leerling volgt meerdere vakken, vak heeft meerdere leerlingen. Welke tabellen? | D (een derde tabel met leerling_id en vak_id) | 3 | Slide 4 klik 2 en 3 nog eens met leerling en vak |
| 4 | 15 | De Leeshoek: Afdeling 1 bevat N Boek, Boek N en Lid N. Welke tabellen? | A (leden, boeken met afdeling_id, afdelingen, uitleningen met lid_id en boek_id) | 2 en 3 | Opdracht 2 klassikaal afmaken met de regel |

**Wij doen (slide 14, 3 minuten), werkblad opdracht 2.** De Leeshoek uit H1.2 opdracht 3. De klas zegt bij elke lijn het verband, ik klik: "Afdeling en Boek: waar staat de N? Bij Boek. Dus Boek krijgt afdeling_id." Dan Boek en Lid: veel-op-veel, een tussentabel (uitleningen) met boek_id en lid_id. Het gegeven "geleend op" (de datum) hoort bij de uitlening: dat bleef in H1.2 hangen.

**Jij doet (slide 15, 2 minuten).** Eerst alleen op het wisbordje (controle 4), daarna afmaken in werkblad opdracht 2.

Doel 1 controleer ik bij moment 1 en in opdracht 2a (de tabel afdeling en boek). Doel 2 bij moment 2 en 4. Doel 3 bij moment 3 en 4.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: de leerling vergeet de sleutel. Antwoord B: hij vergeet attributen. Antwoord D: hij zet al een verwijzing in, die hoort er niet bij.
- Moment 2, antwoord A: de leerling zet de verwijzing aan de kant van de 1. Antwoord C: hij bewaart het twee keer. Antwoord D: hij gebruikt de oplossing van veel-op-veel.
- Moment 3, antwoord A of B: de leerling zet een kolom bij één kant: past niet, want beide kanten hebben veel. Antwoord C: de leerling pakt de eerste poging van slide 4.
- Moment 4, antwoord B: de verwijzing staat aan de 1-kant. Antwoord C: de tussentabel ontbreekt. Antwoord D: alleen de kaders zijn omgezet.

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als controle 3 en 4 goed gingen. Anders eerst opdracht 2 klassikaal afmaken en het zelfstandig werken inkorten.

De les is op papier: potlood, geen computer. De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 3 en 4; vwo opdracht 3 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | De sportschool: diagram naar tabellen en een tussentabel invullen | in de les | in de les | 7 |
| 4 | verdieping | Tabellen terug lezen naar een verband | in de les (3) | huiswerk | 3 |
| 5 | verdieping | Sleutels in de tussentabel, a en b | niet | in de les (3) | 3 |
| 6 | synthese | Een eigen situatie in tabellen | huiswerk | huiswerk | n.v.t. |

Dus: havo doet in de les opdracht 3 en 4 (10 minuten), vwo doet opdracht 3 en 5 (10 minuten).

**Huiswerk:** havo opdracht 6 (ongeveer 20 minuten). Vwo opdracht 4, 5c en 6 (ongeveer 30 minuten).

Wie bij controle 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2 en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Wat is je volgende stap?" en "Hoe controleer je dat?" (past elke waarde in één cel?). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Bij opdracht 3 controleer ik drie dingen: elke tabel heeft een primaire sleutel, de verwijzing staat aan de N-kant, en de tussentabel heeft twee verwijzingen en de datum.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een klant plaatst veel bestellingen, een bestelling hoort bij één klant. Teken de twee tabellen met hun kolommen. Waar staat de verwijzing? (doel 1 en 2)
2. Een leerling volgt veel vakken en een vak heeft veel leerlingen. Welke tabellen heb je nodig? (doel 3)
3. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, de verwijzing in klanten … %, de verwijzing ontbreekt … %, anders … %. Vraag 2: goed … %, een kolom bij één kant … %, anders … %. Is minder dan 80% goed bij vraag 1, dan doe ik aan het begin van de volgende les (H1.4, in de ophaalvraag van 3 minuten) één extra voorbeeld van de N-kant op het bord. H1.4 zelf rekent daar niet op.

**Slide 18, 1 minuut:** vooruitblik. De tabellen staan. Maar bewaar je een feit, zoals het adres van een klant, op meer dan één plek, dan kunnen ze elkaar tegenspreken. Hoe voorkom je dat? Dat is H1.4.

## Differentiatie havo/vwo

- **Havo:** opdracht 3 en 4. De regel toepassen op een diagram met een één-op-veel en een veel-op-veel lijn, en een tabel terug lezen.
- **Vwo:** opdracht 3 en 5. Opdracht 5 vraagt na te denken over de sleutel van de tussentabel (een samengestelde sleutel voorkomt dubbele inschrijvingen) en over een tussentabel zonder eigen gegevens. Het volledige Smash-schema (5c) is huiswerk.
- **Sneller klaar (beide):** opdracht 6, eigen situatie.
- **Meer steun nodig:** bij opdracht 3 eerst alleen de vier tabellen met sleutels, en bij elke lijn de vraag "Waar staat de N?" op de rand.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Uniek nummer in een tabel | primaire sleutel | De kolom die elke rij uniek maakt | `team_id` in `teams` | De naam van een team |
| Kolom die naar een andere tabel wijst | verwijzing | Een kolom met de sleutel van een rij in een andere tabel | `team_id` in `leden` | Een teamnaam in `leden` |
| Tabel voor een veel-op-veel verband | tussentabel | Een tabel waarin elke rij één combinatie van twee dingen is | `inschrijvingen` met `lid_id` en `toernooi_id` | Een kolom `toernooi_1`, `toernooi_2` in `leden` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De verwijzing komt aan de kant van de 1 | Moment 2 antwoord A, `lid_id` in teams | Bij elke poging op slide 9 "Past dit in één cel?" vragen | "Past dit in één cel?" Dames 1 heeft drie leden | Hypothese |
| Veel-op-veel kan met een kolom per toernooi | `toernooi_1`, `toernooi_2` | Eerst laten voorspellen of het past (slide 4) | Slide 4 klik 2: bijna alles blijft leeg, en een vierde toernooi geeft een nieuwe kolom voor iedereen | Hypothese |
| Het gegeven van de combinatie hoort bij één van de twee kanten | "betaald" bij lid | De vraag "Voor welk toernooi?" stellen bij slide 4 klik 3 | "Voor welk toernooi?" Het hoort bij de inschrijving | Hypothese |
| De tussentabel is een rommelbak | Leerling weet niet waarom hij nodig is | Bij slide 12 zeggen dat elke rij één feit is | Elke rij is één feit: "dit lid doet mee aan dit toernooi" | Hypothese |
| Een kader wordt twee tabellen of de sleutel verdwijnt | Tabel zonder primaire sleutel | Op slide 7 de onderstreepte sleutel aanwijzen | De sleutel is onderstreept in het kader; hij blijft de primaire sleutel | Hypothese |
| De verwijzing is een naam in plaats van een nummer | `team` = "Jeugd 16" in leden | Op slide 9 het nummer `team_id` gebruiken, geen naam | Het nummer is de sleutel van de andere tabel. Namen kunnen dubbel zijn | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- H1.3` vanuit `tooling/projects/informatica`). De gegevens van de slides staan in `data.ts`.
- [Werkblad](werkblad.md), één per leerling; [Antwoorden](antwoorden.md).
- Wisbordjes en stiften (voor de controlemomenten, doel 1 tot en met 3), briefjes voor het exit-ticket, potloden.
- Slide 4, 7, 9 en 12 gebruiken `<TabellenSpoor>` (dient doel 1 tot en met 3; klikgestuurd: het beeld hangt alleen van het kliknummer af), slide 7, 9, 10, 11, 14 `<ErDiagram>`. Beide staan in `components/`.
- Alle personen, clubs en gegevens zijn verzonnen.
- Geen bronnen of cijfers die kunnen verouderen. Termen als "verwijzing" (C5.1) en "tussentabel" verschillen per schoolboek (vreemde sleutel, koppeltabel): nakijken.
