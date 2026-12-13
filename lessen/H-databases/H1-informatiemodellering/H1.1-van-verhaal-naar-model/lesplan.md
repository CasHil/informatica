# Lesplan H1.1: Van verhaal naar model: entiteiten en verbanden

| | |
| --- | --- |
| **Code** | H1.1 |
| **Domein** | H Databases, subdomein H1 Informatiemodellering (keuzethema, opent het thema) |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: de entiteiten, attributen en verbanden uit een verhaal halen), met C2 en C5 als voorkennis |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen vaste vorige les (keuzethema); de kern eindigt voor dit thema bij C5.4 Tabellen combineren met JOIN |
| **Volgende les** | H1.2 Een ER-diagram tekenen |
| **Voorkennis** | een "ding" met gegevens en "een kaart per ding" (C2.1); tabel, primaire sleutel en verwijzing (C5.1); een vraag over meerdere tabellen beantwoorden met JOIN (C5.4, alleen als achtergrond). De les is op papier |

**De kern van de les.** Voordat je tabellen bouwt, bepaal je wat erin hoort en hoe het samenhangt. De klas haalt uit het verhaal van volleybalclub Smash de entiteiten, attributen en verbanden, en ontdekt door lijnen te tellen dat "deze twee horen bij elkaar" niet genoeg is: je moet weten hoeveel, aan allebei de kanten. De Smash-casus komt terug in H1.2 en H1.3; H1.4 tot en met H1.6 werken met de schoolbieb.

**Nieuwe woorden.** **Entiteit**: een soort ding waar je gegevens van bewaart (lid, team). **Attribuut**: één gegeven over een entiteit (geboortejaar). **Verband**: hoe twee entiteiten bij elkaar horen (in boeken ook "relatie"). **Eén-op-veel** en **veel-op-veel**. **Model**: de entiteiten met hun attributen en verbanden samen. Eén exemplaar (Sam, Dames 1) heet een kaartje, zoals in C2.1. Eén-op-één noem je alleen als een leerling ernaar vraagt.

Niet in deze les: de tekenafspraken van een ER-diagram (H1.2), sleutels en tabellen (H1.3). De 1 en N op slide 12 en 14 zijn alleen een hulpmiddel bij het zeggen.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. in een verhaal de entiteiten **aanwijzen** en bij een entiteit twee of drie attributen **noemen** (toepassen). Je laat het zien door entiteiten te onderstrepen en bij één ervan attributen op te schrijven.
2. bij twee entiteiten het verband **bepalen** door aan allebei de kanten "hoeveel?" te vragen: één-op-veel of veel-op-veel (toepassen). Je laat het zien met de twee antwoorden en de naam van het verband.
3. dat verband in twee zinnen **opschrijven**, één zin per kant (toepassen). Je laat het zien met twee zinnen bij een verband.

Waarom dit ertoe doet: een verband dat je verkeerd bepaalt, zit straks verkeerd in elke tabel. De doelen komen op slide 8, nadat de klas zelf de lijnen heeft geteld.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over een verwijzing, overzicht van de unit | Schrijft een letter op |
| 0:04 | Ontdekken | 4 tot en met 7 | Het verhaal van Smash, lijnen trekken en tellen | Noemt de dingen, trekt lijnen (opdracht 1) |
| 0:13 | Leerdoelen | 8 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: entiteit en attribuut | 9 tot en met 11 | Entiteit, attribuut, controle 1 | Schrijft een letter op |
| 0:18 | Voordoen: één-op-veel | 12 en 13 | De twee vragen hardop, controle 2 | Zegt mee |
| 0:24 | Uitleg: veel-op-veel | 14 en 15 | Veel-op-veel, controle 3 | Schrijft een letter op |
| 0:28 | Begeleide inoefening | 16 | Opdracht 2: ik doe, wij doen, jij doet (controle 4) | Vult de tabel in |
| 0:33 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg is het voordoen op slide 12: 4 minuten, en de klas zegt de twee vragen mee.

> **Loopt de les uit?** Laat opdracht 1c (lid en toernooi) weg, doe controle 1 mondeling en kort het zelfstandig werken in tot 8 minuten: iedereen maakt opdracht 3, de rest gaat naar huis. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** In de tabel `cijfers` staat `leerling_id = 3`. Wat is dat?

- Goed: B (een verwijzing naar `leerlingen`).
- A verwart de eigen sleutel van de tabel met een verwijzing. C leest de kolomnaam niet. D ziet geen verband met een andere tabel.

Vraag daarna, uit C2.1: "Noem één gegeven van een leerling, en zeg bij welk ding het hoort." Wie het gegeven zelf een ding noemt, haalt ding en gegeven door elkaar; dat komt terug bij slide 9 en 10. Zeg dan: "In C5 stonden de tabellen er al. Iemand heeft ze eerst bedacht; dat doen we vandaag."

**Slide 3, 1 minuut.** De unit in zes lessen: een model bedenken, tekenen, tabellen maken, dubbele gegevens voorkomen, bouwen met SQL en regels bewaken.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee |
| --- | --- | --- |
| Ontdekken | 4 tot en met 7 | Tel de lijnen aan allebei de kanten |
| 1a | 9 | Een entiteit is een soort ding in het verhaal |
| 1b | 10 | Een attribuut is één gegeven over een entiteit |
| 2 | 12 | Eén-op-veel: stel de vraag aan allebei de kanten |
| 3 | 14 | Veel-op-veel: aan beide kanten veel |

**Slide 4, 3 minuten.** De klas leest het verhaal van Smash op het werkblad en schrijft op een wisbordje welke dingen de club bijhoudt. Laat een of twee lijsten voorlezen, klik dan: lid, team, trainer, toernooi. Noemt iemand "inschrijving", zeg dan dat die later terugkomt. Noemt iemand "zaal" of "dag", vraag dan: "Bewaart de club gegevens van de dag?"

**Slide 5, 3 minuten.** Werkblad opdracht 1a en 1b: lijnen trekken en tellen. Loop rond en zeg niets over één-op-veel.

**Slide 6, 2 minuten.** De lijnen van lid en team op het scherm; dezelfde lijnen als op het werkblad. Laat eerst voorspellen. Klik 2 (Sam: 1 lijn) en klik 3 (Dames 1: 3 lijnen). Vraag: "Wat valt je op aan de getallen links, en aan die rechts?"

**Slide 7, 1 minuut.** Lid en toernooi. Vraag eerst: "Wat verandert er?" Klik 2 (Yara: 3), klik 3 (Voorjaarscup: 4), klik 4 (Fenna: 0), klik 5: "Tel aan allebei de kanten: één of veel?" Een leerling zegt het in eigen woorden.

**Slide 9 en 10, 3 minuten.** Een entiteit is een soort ding waar je gegevens van bewaart; een attribuut is één gegeven erover. De toets: heeft het zelf gegevens? Een gebeurtenis, zoals een toernooi of een vertoning, is ook een ding (C2.1). Pas het meteen toe: de klas noemt een attribuut van trainer dat niet in het verhaal staat (zoals telefoonnummer) en zegt of "Joris" een entiteit of een attribuut is (controle 5).

## Voordoen (hardop denken)

**Slide 12, 4 minuten.** Lid en team, één klik per denkstap. Stel steeds dezelfde twee vragen, zodat de klas het patroon hoort.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Twee entiteiten: lid en team. Ze horen bij elkaar, maar hoeveel? Dat bekijk ik twee keer." |
| 1 | "Vanaf het lid: bij één lid, hoeveel teams? Elk lid speelt in precies één team. Dus één." |
| 2 | "Vanaf het team: bij één team, hoeveel leden? Jeugd 16 heeft Sam, Noor en Ravi. Dus veel." |
| 3 | "Eén aan de ene kant, veel aan de andere: één-op-veel. In twee zinnen: een lid speelt in één team, en een team heeft veel leden." |

**Slide 14, 2 minuten.** Lid en toernooi: Yara doet aan drie toernooien mee, de Voorjaarscup heeft vier leden. Beide kanten veel: veel-op-veel. Fenna doet nergens aan mee, maar ze kan zich nog inschrijven: veel betekent dat het er meer dan één kunnen zijn.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Controle | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 11 | Welke is een entiteit van de club? | C (toernooi) | 1 | Slide 10: "Heeft het zelf gegevens?" |
| 2 | 13 | Een team heeft één trainer, een trainer kan meer teams hebben. Welk verband? | B (één trainer, veel teams) | 2 | Slide 12 nog eens, met trainer en team |
| 3 | 15 | Een docent heeft meer klassen, een klas heeft meer docenten | D (veel-op-veel) | 2 | Slide 7: Yara en de Voorjaarscup hebben allebei meer lijnen |
| 4 | 16 | Een film draait meer keren, een vertoning is van één film | A (één film, veel vertoningen) | 2 | Rij c van opdracht 2 samen op het bord |
| 5 | 11 | Mondeling: is geboortejaar een attribuut van lid, ja of nee? En Sam? | Ja, en nee (Sam is één lid) | 1 | Slide 10: "Is dit één gegeven over het lid?" |

Foute antwoorden:

- Controle 1: A, B en D zijn gegevens van een lid of team.
- Controle 2: C draait de kanten om (laat opdracht 1b zien: Joris heeft twee lijnen). A vergeet dat een team maar één trainer heeft.
- Controle 3: A of B kijkt maar één kant op.
- Controle 4: B of C kijkt niet welke kant "veel" is. D ziet een vertoning niet als ding.
- Controle 5: ja bij Sam betekent dat de leerling een exemplaar voor een gegeven aanziet, of een attribuut voor een entiteit.

**Slide 16, 5 minuten: werkblad opdracht 2.** Rij a doe je voor, rij b doet de klas met jou, rij c doet iedereen eerst alleen op het wisbordje (controle 4) en daarna op het werkblad. Laat een leerling de twee zinnen van rij c voorlezen: dat is doel 3.

## Zelfstandig werken

**Slide 17, 12 minuten.** Begin pas als controle 3 en 4 goed gingen; anders doe je rij c van opdracht 2 eerst klassikaal. Vertel:

- Wat: havo opdracht 3 en 4, vwo opdracht 3 en 5.
- Hoe: alleen. De eerste twee minuten loop je alleen rond.
- Hulp: eerst de buur, dan de docent.
- Klaar: opdracht 6.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 3 | De Leeshoek: entiteiten, attributen, verbanden | in de les | in de les | 8 |
| 4 | Vier korte situaties | in de les | thuis | 4 |
| 5 | Attribuut of entiteit? | niet | in de les | 4 |
| 6 | Een model van een eigen situatie | thuis | thuis | 15 |

Begin bij wie bij controle 3 of 4 twijfelde: werk de eerste minuten samen aan rij c van opdracht 2. Vraag bij opdracht 3 "Heb je beide kanten bekeken?"

**Huiswerk.** Havo: opdracht 6, ongeveer 15 minuten. Vwo: opdracht 4 en 6, ongeveer 20 minuten.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met naam:

1. Een webwinkel verkoopt producten aan klanten. Noem twee entiteiten en twee attributen van één ervan. (doel 1)
2. Een klant koopt meer producten, een product wordt door meer klanten gekocht. Welk verband is dat? Zeg het in twee zinnen. (doel 2 en 3: veel-op-veel)
3. Wat snap je nog niet helemaal?

Is minder dan 80% goed bij vraag 2, doe dan aan het begin van H1.2 één verband hardop met de klas.

**Slide 19, 1 minuut.** De club houdt bij of een inschrijving betaald is. Dat gegeven hoort niet bij het lid en niet bij het toernooi, maar bij allebei samen. Dat lossen jullie op in H1.3; eerst tekenen jullie in H1.2 het model.

## Differentiatie havo/vwo

- **Havo:** het verband bepalen met de twee vragen (opdracht 3 en 4) en een entiteit herkennen aan eigen gegevens.
- **Vwo:** opdracht 5 vraagt om een regel: wil je van iets zelf gegevens bewaren, dan wordt het een entiteit. Dat is de aanloop naar H1.4; verklap dat nog niet.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** bij opdracht 3 eerst alleen de entiteiten zoeken; de twee vragen staan in de tabelkop.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Entiteit | entiteit | Een soort ding waar je gegevens van bewaart | Lid, team, toernooi | Sam (één lid) of "dinsdag" |
| Attribuut | attribuut | Eén gegeven over een entiteit | Geboortejaar van een lid | Lid zelf, of "Sam" |
| Eén-op-veel | één-op-veel | Eén kant heeft één, de andere kant veel | Eén team heeft veel leden, een lid speelt in één team | Lid en toernooi: beide kanten veel |
| Veel-op-veel | veel-op-veel | Aan beide kanten veel | Een lid doet aan meer toernooien mee, een toernooi heeft meer leden | Lid en team: een lid zit in één team |

| Misconceptie | Herkennen | Herstellen |
| --- | --- | --- |
| Elk woord uit het verhaal is een entiteit | Noemt "dinsdag" of "zaal" | "Heeft het zelf gegevens?" Een trainingsdag is een gegeven van het team |
| Het verband loopt maar één kant op | A of B bij controle 3 | Stel altijd beide vragen: vanaf het lid, vanaf het team |
| Veel betekent minstens twee | "Fenna heeft geen verband met toernooien" | Een verband gaat over wat kan; Fenna kan zich nog inschrijven |
| Een gebeurtenis is geen entiteit | D bij controle 4 | Een vertoning heeft eigen gegevens (tijd, zaal) |
| Eén-op-één is de gewone situatie | "Eén-op-één" bij lid en team | Stel de vraag: kan een team meer leden hebben? |
| "Betaald" hoort bij het lid | Zet betaald bij lid | Slide 19: het hoort bij lid en toernooi samen (H1.3) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling, met het verhaal van Smash.
- Wisbordjes en stiften, potloden, briefjes voor het exit-ticket. Er zijn geen computers nodig.
- Slide 6, 7, 9 en 10 hebben een animatie. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
