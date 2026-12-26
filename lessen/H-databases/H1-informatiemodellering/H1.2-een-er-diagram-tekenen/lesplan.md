# Lesplan H1.2: ER-diagram: je database tekenen

Drie leden heten Sam. Twee daarvan zijn in hetzelfde jaar geboren en wonen ook nog in dezelfde plaats. Hoe houd je die uit elkaar? De klas probeert steeds meer gegevens te combineren, tot blijkt dat alleen een eigen nummer altijd werkt. Met zo'n sleutel tekenen de leerlingen daarna een ER-diagram: één tekening van de hele club die iedereen hetzelfde leest.

| | |
| --- | --- |
| **Code** | H1.2 |
| **Domein** | H Databases, subdomein H1 Informatiemodellering (keuzethema) |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: het model als ER-diagram tekenen en lezen), met C5 als voorkennis |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H1.1 Een database ontwerpen: entiteiten en verbanden |
| **Volgende les** | H1.3 Van ER-diagram naar tabellen |
| **Voorkennis** | entiteit, attribuut, verband, één-op-veel en veel-op-veel met de twee vragen (H1.1); primaire sleutel (C5.1). De les is op papier |

**De kern van de les.** Het model uit H1.1 wordt een tekening die iedereen hetzelfde leest: een ER-diagram. De klas ontdekt eerst dat naam, geboortejaar en woonplaats samen twee leden niet altijd uit elkaar houden; daarom krijgt elke entiteit een sleutel. In C5.1 heette dat de primaire sleutel.

**Nieuwe woorden.** **Sleutel**: een gegeven dat elk exemplaar uniek maakt en nooit verandert. **ER-diagram**: de tekening van het model. **Kader**: de tekening van één entiteit. **Lijn**: de tekening van één verband, met een werkwoord en bij elk kader een 1 of N (veel). Het getal zegt hoeveel van dat kader horen bij één van het andere kader.

Niet in deze les: het veel-op-veel-verband in tabellen (H1.3). De kraaienpoot leren de leerlingen alleen herkennen; vwo tekent hem in opdracht 5. Welke notatie het schoolboek gebruikt, kun je het best even nakijken.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. voor een entiteit een sleutel **kiezen** of bedenken en **zeggen** waarom de naam vaak niet genoeg is (toepassen). Je laat het zien met een sleutel en een voorbeeld van twee dingen met dezelfde naam.
2. een ER-diagram **tekenen**: kaders met attributen en een onderstreepte sleutel, lijnen met een werkwoord en een 1 of N bij elk kader (toepassen). Je laat het zien door bij een verhaal een diagram te tekenen.
3. een lijn in twee zinnen **opschrijven** en een fout in de getallen **aanwijzen** (analyseren). Je laat het zien met de twee zinnen en het getal dat niet klopt.

Waarom dit ertoe doet: het diagram is de afspraak tussen wie de database bouwt en wie hem gebruikt. De doelen komen op slide 6, nadat de klas zelf heeft gemerkt dat de gegevens niet altijd uniek zijn.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een verband | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot en met 5 | Zes leden met drie keer Sam, de test op het scherm | Zoekt een gegeven dat elk lid uniek maakt (opdracht 1) |
| 0:13 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: sleutel en kader | 7 en 8 | Controle 1, het kader tekenen | Schrijft een letter op, tekent mee |
| 0:19 | Voordoen: de lijn | 9 en 10 | De lijn tekenen en lezen, controle 2 | Tekent mee (opdracht 2a) |
| 0:26 | Begeleide inoefening | 11 tot en met 13 | Wij doen, controle 3, jij doet (controle 4) | Tekent opdracht 2b tot en met 2d |
| 0:34 | Andere notatie | 14 | De kraaienpoot | Kijkt |
| 0:35 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg is het voordoen op slide 9: 5 minuten, en de klas tekent mee.

> **Loopt de les uit?** Sla slide 14 (de kraaienpoot) over, doe controle 3 mondeling en kort het zelfstandig werken in tot 8 minuten: iedereen maakt opdracht 3, opdracht 4 en 5 gaan naar huis. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Een boek heeft één schrijver, een schrijver schrijft meer boeken. Welk verband?

- Goed: B (één schrijver, veel boeken).
- A kijkt alleen vanaf de schrijver. C draait de kanten om; vraag: "Bij één boek, hoeveel schrijvers?" D ziet niet dat een schrijver meer boeken schrijft.

Vraag daarna, uit C5.1: "Wat is één rij in de tabel `leerlingen`?" (één leerling met alle gegevens). Hadden veel leerlingen bij het exit-ticket van H1.1 de twee zinnen fout, doe dan nu één verband hardop, zoals klas en leerling.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee |
| --- | --- | --- |
| Ontdekken | 3 tot en met 5 | Soms is geen gegeven uniek: dan bedenk je er een, de sleutel |
| 1 | 7 | Een sleutel maakt elk exemplaar uniek en verandert nooit |
| 2 | 8 | Het kader: naam in enkelvoud, attributen, onderstreepte sleutel |
| 3 | 9 | De lijn: werkwoord, 1 of N bij het kader waar je naartoe kijkt, lezen in twee zinnen |

**Slide 3, 4 minuten.** Werkblad opdracht 1: zes leden, drie keer Sam, twee keer met alles hetzelfde. Zeg niets over sleutels; luister wie een combinatie probeert en wie een nummer bedenkt.

**Slide 4, 4 minuten.** De test op het scherm. Laat eerst voorspellen: werkt de naam, naam met geboortejaar, alle drie? Klik 1 tot en met 3 maken de rijen geel die gelijk blijven; klik 4 toont `lid_id`. Vraag: "Wat is er anders aan dit gegeven?" (je bedenkt het zelf, en geen twee leden krijgen hetzelfde).

**Slide 5, 1 minuut.** "Een sleutel is een gegeven dat elke rij uniek maakt." In C5.1 heette dat de primaire sleutel.

**Slide 8, 3 minuten.** Eén kader in drie klikken: de naam, de attributen, de streep onder de sleutel. Zeg: "Ik bedenk `lid_id`, want Sam komt drie keer voor." Pas het meteen toe: de klas zegt welke naam, welke attributen en welke sleutel het kader Boek krijgt.

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Lid en Team, één klik per denkstap. Teken op het bord; de klas tekent mee in opdracht 2a.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Twee kaders, Lid en Team, elk met een sleutel. Ze horen bij elkaar. Hoe zeg ik dat op papier?" |
| 1 | "Ik trek een lijn met een werkwoord, zodat je hem kunt lezen: speelt in." |
| 2 | "Bij één lid, hoeveel teams? Eén. Dat getal zet ik bij het kader waar ik naartoe kijk: bij Team." |
| 3 | "Bij één team, hoeveel leden? Veel, dat is N. Die zet ik bij Lid." |
| 4 | "Nu lees ik de lijn in twee zinnen: een lid speelt in één team. Een team heeft veel leden." |

Zeg erbij: het getal staat bij het kader waar je naartoe kijkt, niet waar je vandaan komt.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Controle | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke sleutel past bij een treinrit? | D (bedenk een ritnummer) | 1 | Slide 4 met drie ritten, twee naar Utrecht |
| 2 | 10 | Klant 1, Bestelling N: wat zegt het diagram? | A (één klant, veel bestellingen) | 3 | Slide 9, klik 2 en 3, met de twee vragen |
| 3 | 12 | Elk lid speelt in één team. Wat klopt er niet aan Lid 1, Team N? | C (1 en N omgewisseld) | 3 | Lees de tekening hardop en vergelijk met het verhaal |
| 4 | 13 | Een film draait meer keren, een vertoning is van één film. Welke getallen? | B (Film 1, Vertoning N) | 2 | Slide 9, klik 2 en 3, met film en vertoning |
| 5 | 12 | Mondeling: is een kader "Leden" goed, ja of nee? En een kader "Lid"? | Nee, en ja | 2 | Vraag: "Is dit het soort of één exemplaar?" Het kader is het soort, in enkelvoud |

Foute antwoorden:

- Controle 1: A, B en C testen maar één rit. Vraag: "Kunnen twee ritten dit gegeven delen?"
- Controle 2 en 4: B (controle 2) en A (controle 4) zetten het getal bij het kader waar ze vandaan komen. De andere fouten kijken maar naar één kant.
- Controle 3: A en B kijken naar de lijn in plaats van naar de getallen.
- Controle 5: ja bij "Leden" of "Sam" betekent dat de leerling het kader voor een groep of één exemplaar houdt.

**Slide 11, 4 minuten: werkblad opdracht 2b.** Team en Trainer samen. De klas noemt de attributen, kiest de sleutels en het werkwoord, en voorspelt waar de N komt voordat je klikt. Zegt iemand "de naam van het team" als sleutel, vraag dan: "Krijgen twee teams nooit dezelfde naam?"

**Slide 13, 2 minuten: werkblad opdracht 2c en 2d.** Film en vertoning: eerst alleen op het wisbordje (controle 4), dan tekenen en de twee zinnen opschrijven. Kijk bij het rondlopen of elk kader een sleutel heeft en of de getallen goed staan.

**Slide 14, 1 minuut.** De kraaienpoot is dezelfde lijn, anders getekend: een poot is veel, een streepje is één.

## Zelfstandig werken

**Slide 15, 10 minuten.** Begin pas als controle 3 en 4 goed gingen; anders teken je de film en vertoning eerst klassikaal. Vertel:

- Wat: havo opdracht 3 en 4, vwo opdracht 3 en 5.
- Hoe: alleen, met potlood en liniaal. De eerste twee minuten loop je alleen rond.
- Hulp: eerst de buur, dan de docent.
- Klaar: opdracht 6.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 3 | De Leeshoek tekenen: drie kaders, twee lijnen | in de les | in de les | 7 |
| 4 | Diagrammen lezen, een fout verbeteren | in de les | thuis | 3 |
| 5 | Kraaienpoot tekenen, een sleutel beoordelen | niet | in de les | 3 |
| 6 | Een eigen situatie tekenen | thuis | thuis | 20 |

Begin bij wie bij controle 3 of 4 twijfelde: werk de eerste minuten samen aan opdracht 2c en 2d. Kijk bij opdracht 3 naar de vier punten uit het controlekader op het werkblad.

**Huiswerk.** Havo: opdracht 6, ongeveer 20 minuten. Vwo: opdracht 4 en 6, ongeveer 25 minuten.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje met naam:

1. Een kinderopvang bewaart kinderen (naam, geboortedatum) en groepen (naam, ruimte). Elk kind zit in één groep. Teken het ER-diagram met sleutels. (doel 1 en 2)
2. Schrijf je lijn op in twee zinnen. (doel 3: een kind zit in één groep, een groep heeft veel kinderen)
3. Wat snap je nog niet helemaal?

Zet minder dan 80% de getallen goed, doe dan aan het begin van H1.3 één diagram hardop met de klas.

**Slide 17, 1 minuut.** Een database kent alleen tabellen. Een één-op-veel-lijn koppel je met een verwijzing, zoals `leerling_id` in C5.1. Lid en toernooi is veel-op-veel, en daar hoort "betaald" bij: dat lossen jullie op in H1.3.

## Differentiatie havo/vwo

- **Havo:** een sleutel bedenken, het diagram tekenen en lezen (opdracht 3 en 4). De kraaienpoot alleen herkennen.
- **Vwo:** de kraaienpoot tekenen en een sleutel beoordelen (opdracht 5): een e-mailadres is uniek, maar kan veranderen, ontbreken of gedeeld worden. Dat is de aanloop naar H1.6.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** bij opdracht 3 eerst alleen de kaders met sleutels tekenen, en de twee vragen in de kantlijn schrijven.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Sleutel | sleutel | Een gegeven dat elk exemplaar uniek maakt en nooit verandert | `lid_id`, of een bedacht ritnummer | De naam van een lid (drie keer Sam) |
| Kader | kader | De tekening van één entiteit, met de naam in enkelvoud | Een kader "Lid" | Een kader "Leden" of "Sam" |
| Lijn | lijn | De tekening van één verband, met een werkwoord en een 1 of N bij elk kader | Lid 1 speelt in Team N | Een lijn zonder werkwoord, of met een naam van een entiteit erop |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een naam of nummer dat in het voorbeeld uniek lijkt, is een goede sleutel | Onderstreept de naam | Opdracht 1 (drie keer Sam): zeg niets over sleutels en laat de klas zelf een combinatie of een nummer proberen | "Kunnen twee dingen dezelfde naam hebben?" (de drie Sams) | [Abdelaziz e.a. (2025)](https://doi.org/10.3389/feduc.2025.1554089), misconceptie 7 (§3.1) |
| Het getal staat bij het kader waar je vandaan komt | B bij controle 2, A bij controle 4 | Slide 9: het getal staat bij het kader waar je naartoe kijkt, niet waar je vandaan komt | "Bij één lid, hoeveel teams?" Het antwoord staat bij Team | [Abdelaziz e.a. (2025)](https://doi.org/10.3389/feduc.2025.1554089), misconceptie 5 (§3.1) |
| "Betaald" hoort bij één kant | Zet "betaald" bij Lid | Slide 17: lid en toernooi is veel-op-veel, en daar hoort "betaald" bij; dat lossen jullie op in H1.3 | Het hoort bij lid en toernooi samen (H1.3) | [Abdelaziz e.a. (2025)](https://doi.org/10.3389/feduc.2025.1554089), misconceptie 3 en 4 (§3.1) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, potloden en linialen, briefjes voor het exit-ticket.
- Slide 4, 8 tot en met 12 en 14 hebben een animatie. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
