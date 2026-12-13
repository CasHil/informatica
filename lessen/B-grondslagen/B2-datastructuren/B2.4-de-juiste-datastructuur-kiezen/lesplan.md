# Lesplan B2.4: De juiste datastructuur kiezen

| | |
| --- | --- |
| **Code** | B2.4 |
| **Domein** | B Grondslagen, subdomein B2 Datastructuren |
| **Eindtermen** | B2 (abstracte datastructuren vergelijken op elegantie en efficiëntie: de kosten van bewerkingen per structuur), C3 (gegevens representeren in een geschikte datastructuur: kiezen op de vorm van de gegevens en op de bewerking die het vaakst voorkomt) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B2.3 Bomen |
| **Volgende les** | B3.1 Toestanden en overgangen |
| **Voorkennis** | lineair zoeken kost in het ergste geval n vergelijkingen (B1.2); de rij (Python-lijst) en de keten met hun stappen: index opvragen 1 tegen hoogstens n, voorin invoegen n + 1 tegen 2 (B2.1); tupel en record (B2.2); de zoekboom (B2.3). Vwo, opdracht 5: binair zoeken met ⌊log₂ n⌋ + 1 (B1.3) en de scheve zoekboom (B2.3) |

Deze les vergelijkt de structuren van B2.1 tot en met B2.3. De kostentabel (slide 3 en bovenaan het werkblad) telt met de telregels van B2.1, bij **n = 10 000**: het ergste geval voor de rij en de keten, en een zoekboom in balans met 14 niveaus.

| Bewerking | Rij | Keten | Boom | Waar het vandaan komt |
| --- | --- | --- | --- | --- |
| Zoeken op waarde | 10 000 | 10 000 | 14 | lineair zoeken (B1.2); zoekboom (B2.3) |
| Opvragen op index | 1 | 10 000 | kan niet | B2.1 |
| Toevoegen, plek maakt niet uit | 1 | 2 | 15 | rij achteraan, keten voorin (B2.1); 14 bekijken en 1 maken |
| Voorin invoegen | 10 001 | 2 | kan niet | 10 000 opschuiven en 1 neerzetten (B2.1) |

Tupel en record (B2.2) staan niet in de tabel: ze hebben een vast aantal gegevens, dus opvragen is 1 stap en toevoegen kan niet. Ze komen terug bij de vorm (slide 9) en de elegantie (slide 13). De tabel is een model: er blijven steeds 10 000 elementen, ook als een klus er duizend toevoegt. Dat verandert geen enkele winnaar. Niet in deze les: O-notatie, geheugengebruik en weghalen. De gesorteerde rij en de scheve zoekboom zijn alleen voor vwo (opdracht 5).

Woorden in deze les: **bewerking**, **mix** (hoe vaak je elke bewerking doet), **kostentabel**, **elegant** (past bij de vorm, korte code, weinig kans op fouten) en **efficiënt** (weinig stappen voor wat je het vaakst doet). Zeg **rij** en **keten**, en noem één keer dat de keten de gekoppelde lijst is.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. met een kostentabel de stappen van een mix van bewerkingen **uitrekenen** voor een rij, een keten en een boom (toepassen). Je laat het zien door twee totalen uit te rekenen en de structuur met de minste stappen aan te wijzen.
2. bij een beschreven situatie een structuur **kiezen** (toepassen). Je laat het zien door de vorm van de gegevens te noemen en de structuur die erbij past: tupel, record, rij, keten of boom.
3. een keuze **onderbouwen** met de bewerking die het vaakst voorkomt, of met elegantie als n klein is (evalueren). Je laat het zien in een of twee zinnen.

Waarom het ertoe doet: een verkeerde keuze kost tijd (traag) of geduld (ingewikkelde code). Eindterm B2 vraagt structuren te vergelijken op elegantie en efficiëntie. De doelen komen op slide 8, na de duels: de klas ziet eerst zelf dat er geen beste structuur is.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over zoeken en een index in een rij | Schrijft een letter op |
| 0:03 | Voorkennis: de kostentabel | 3 | Klikt rij voor rij; de klas voorspelt | Schrijft per rij drie getallen op |
| 0:07 | Ontdekken: drie duels | 4 tot 6 | Drie klussen; de klas voorspelt de winnaar | Steekt de hand op bij een structuur |
| 0:14 | Naam geven en leerdoelen | 7, 8 | Zegt de ontdekking in één zin, noemt de doelen | Luistert |
| 0:16 | Uitleg en controle 1 | 9, 10 | Zes vormen van gegevens | Noemt de structuur, schrijft een letter op |
| 0:20 | Voordoen en controle 2 | 11, 12 | Rekent een mix voor, daarna de klas | Zegt de som mee |
| 0:25 | Uitleg en controle 3 | 13, 14 | Elegant tegenover efficiënt bij een kleine n | Vergelijkt twee stukken code |
| 0:29 | Begeleide inoefening en controle 4 | 15 | Drie gevallen: ik, wij, jij | Werkblad opdracht 1a |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 4 minuten, waarin de klas de som meezegt.

> **Loopt de les uit?** Laat duel 2 (slide 5) vallen. Kort het zelfstandig werken in tot 7 minuten: havo maakt 2a en 3a tot en met 3d, vwo 2a, 3 en 5a; de rest wordt huiswerk. Sla controle 2, controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een rij met 10 000 namen: wat kost zoeken op naam (hoogstens), en wat kost `namen[500]`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (10 000 en 1).
- A: draait de twee om. C: denkt dat je naar plek 500 moet lopen; een index is een sprong. D: rekent met het gemiddelde in plaats van het ergste geval.
- Mondeling: "En in een keten?" Dan kost index 500 echt 501 stappen (B2.1).
- Mondeling, uit B1.3: "Binair zoeken in 1000 gesorteerde getallen: hoogstens hoeveel vergelijkingen?" Tien. Wacht drie seconden, kies een leerling met een naamstokje en laat een tweede het in eigen woorden herhalen.

**Slide 3, 4 minuten: de kostentabel.** Geen nieuwe stof, maar wat de klas al weet, nu bij 10 000. Bij elke rij schrijft iedereen eerst de drie getallen op, dan klik je. Zeg erbij:

- "Kan niet" is geen traag antwoord maar geen antwoord: een boom heeft geen index en geen voorkant, dus hij valt af.
- 10 001 en 2 zijn de 1001 en 2 van B2.1. Wie 10 000 schrijft, vergeet het neerzetten; reken dat goed.
- De 14 en 15 gelden voor een zoekboom in balans; een scheve boom is een keten.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 6 | Welke structuur wint, hangt af van de klus | Nog geen regel, geen vormen |
| 1 | 9 | De vorm van de gegevens geeft een eerste keuze | Nog niet tellen |
| 2 | 11 | Totaal = per bewerking aantal keer × stappen, dan optellen | Geen formules met n |
| 3 | 13 | Bij een kleine n beslist de elegantie | Geen geheugengebruik |

**Slides 4 tot 6, 7 minuten: drie duels.** Lees de klus voor. De klas steekt de hand op bij de structuur die volgens hen wint; schrijf het aantal handen op het bord. Klik dan, en vraag: "Welke bewerking beslist hier?" Een leerling verklaart de winnaar.

| Duel | Klus | Winnaar | De rest |
| --- | --- | --- | --- |
| 1 | Telefoonboek: 1000 keer zoeken, 10 keer toevoegen | boom, 14 150 | rij 10 000 010, keten 10 000 020 |
| 2 | Afspeellijst: 5000 keer opvragen op index, 10 keer toevoegen | rij, 5010 | keten 50 000 020, boom kan niet |
| 3 | Laatst geopend: 10 000 keer voorin invoegen | keten, 20 000 | rij 100 010 000, boom kan niet |

Vraag na duel 3: "Welke structuur is nu de beste?" De klas zegt zelf dat het afhangt van de klus. Slide 7 zegt het in één zin. Zegt een leerling dat je het nieuwste ook achteraan kunt zetten en de rij achterstevoren kunt lezen, geef de leerling dan gelijk: precies zo'n keuze is waar deze les over gaat.

## Voordoen (hardop denken)

**Slide 11, 4 minuten: een nieuwsfeed.** 1000 keer voorin invoegen en 200 keer opvragen op index. Zeg bij elke bewerking dezelfde drie zinnen: "Welke bewerking, en hoe vaak? Wat kost één keer, per structuur? Keer het aantal, dan optellen."

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Voorin invoegen, 1000 keer. De rij schuift alles op en zet de nieuwe neer: 10 001, keer 1000 is 10 001 000. De keten maakt een knoop en past de kop aan: 2, keer 1000 is 2000. Een boom heeft geen voorkant: die valt af." |
| 2 | "Opvragen op index, 200 keer. De rij springt erheen: 200. De keten loopt hoogstens 10 000 knopen langs: 2 000 000." |
| 3 | "Optellen. Rij 10 001 200, keten 2 002 000." |
| 4 | "De keten wint, met ongeveer een factor vijf. Vraag ik 2000 keer op in plaats van 200, dan kost de keten 20 002 000 en wint de rij." |

Zeg erbij: tellen wint van gokken, want de uitkomst kantelt als de mix verandert.

**Slide 13, 3 minuten: elegant.** Twee stukken code die hetzelfde doen: een rij met twee gegevens en een record met veldnamen. "Hoeveel stappen kost links? En rechts? Merk je het verschil? Nee. Maar rechts staat het woord cijfer in de code, en de volgorde doet er niet toe. Bij een kleine n beslist de elegantie. Bij 10 000 gegevens telt de snelheid wel: dan is een zoekboom ruim 700 keer zo snel als een rij." Noem het tupel: net als de rij, maar niet te veranderen, elegant voor een gegeven dat vast moet blijven.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat, met een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Welke structuur past bij een boek met hoofdstukken, paragrafen en subparagrafen? | C (boom) | 2 | Slide 9: zeg bij elk plaatje de zin hardop |
| 1b | 10 | Is "een boek met hoofdstukken en paragrafen" een bewerking? (ja of nee) | Nee | 2 | Herhaal: een bewerking is iets wat je met de gegevens doet; dit is de vorm van de gegevens |
| 2 | 12 | 300 keer voorin invoegen, 30 keer opvragen op index: wie wint? | D (keten, 300 600) | 1 | Reken beide kolommen samen uit op het bord |
| 2b | 12 | Is "zoeken op naam" een mix? (ja of nee) | Nee | 1 | Herhaal: zoeken is één bewerking; een mix zegt hoe vaak je elke bewerking doet |
| 3 | 14 | Kaartspel van 52 kaarten in vaste volgorde: welke keuze? | B (rij) | 3 | Slide 13: hoeveel stappen scheelt het bij twee gegevens? |
| 3b | 14 | Is de structuur met de minste stappen altijd de elegantste? (ja of nee) | Nee | 3 | Herhaal: elegant is passen bij de vorm, met korte code en weinig fouten; bij een kleine n beslist dat |
| 4 | 15 | Toernooi met 8 teams, één keer doorlopen: structuur en één woord waarom | rij: 8 is klein, de volgorde telt | 2, 3 | Doe nog één geval samen |

Wat een fout antwoord betekent:

- Moment 1: A ziet alleen de volgorde van de bladzijden. B denkt aan de velden van één boek. D denkt aan een vast aantal gegevens.
- Moment 1b, ja: de leerling haalt de vorm van de gegevens en de bewerking door elkaar.
- Moment 2b, ja: de leerling ziet een mix als één bewerking.
- Moment 3b, ja: de leerling neemt elegant en snel voor hetzelfde.
- Moment 2: A kiest het hoogste totaal. B zet het totaal van de rij bij de keten. C rekent goed maar noemt de verkeerde structuur. Wie 300 300 uitrekent, vergeet dat ook de kop wordt aangepast.
- Moment 3: A kiest altijd de snelste, ook bij een kleine n. C rekent met een bewerking die hier niet voorkomt. D beschrijft één kaart (een record), niet het spel.
- Moment 4: "boom" kiest de snelste ondanks de kleine n. "keten" kiest op voorin invoegen, maar er komt niets bij.

**Slide 15, 6 minuten: werkblad opdracht 1a.** Bij elk geval: de vorm, de bewerking die het vaakst voorkomt, de structuur.

- Ik doe (webwinkel): "Veel producten, elk met een nummer. Het vaakst: zoeken op nummer, 20 000 keer. Zoekboom: 14 stappen per keer, samen 280 000. Met een rij 200 miljoen."
- Wij doen (één leerling met naam, klas en cijfer): de klas zegt voor, jij schrijft. Record. Vraag: "Wat is het verschil met een tupel?" Een tupel heeft plekken, geen namen.
- Jij doet (toernooi): alleen, op het wisbordje (moment 4).

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als controle 2, 3 en 4 goed gingen. Zo niet, doe opdracht 1a dan nog één keer klassikaal en kort het zelfstandig werken in tot 7 minuten.

Op de slide staat:

- Opdracht 2a, 2b en 3; vwo ook 5a en 5b.
- De eerste twee minuten werk je alleen.
- Vast? Eerst je buur, dan ik.
- Klaar? Opdracht 6.

Alles op papier; een rekenmachine mag.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1b | De webwinkel uitrekenen | huiswerk | huiswerk |
| 2a, 2b | Totalen van twee mixen | in de les, 4 min. | in de les, 3 min. |
| 2c | Derde mix, met "kan niet" | huiswerk | huiswerk |
| 3 | Zes situaties: vorm en structuur | in de les, 6 min. | in de les, 4 min. |
| 4a tot en met 4e | Sam op drie manieren, elegantie vergelijken | huiswerk | huiswerk |
| 4f | Drie situaties in Python, met computer | huiswerk | huiswerk |
| 5a, 5b | Gesorteerde rij en scheve zoekboom erbij | overslaan | in de les, 3 min. |
| 5c tot en met 5f | Wanneer wint de gesorteerde rij; de zwakke plek van de zoekboom | overslaan | huiswerk |
| 6 | Zelf drie klussen bedenken | extra | extra |

Huiswerk: havo ongeveer 16 minuten, vwo ongeveer 23 minuten. Loop eerst langs wie bij de wisbordjes twijfelde. Wie bij controle 2, 3 of 4 onder de 80% zat, begint met jou aan opdracht 2a. Vraag "Hoe controleer je dat?" bij opdracht 2 en "Wat is je volgende stap?" bij opdracht 3.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier korte vragen op een briefje met naam, inleveren bij de deur.

1. 5000 keer voorin invoegen en 5 keer opvragen op index, bij 10 000 elementen: rij of keten? Reken. (doel 1: rij 50 005 005, keten 60 000; de keten)
2. Een adres met straat, huisnummer en plaats: welke structuur? (doel 2: een record; een tupel mag als de leerling zegt dat het aantal vast is)
3. Tien namen die je één keer doorloopt: waarom hoef je niet te tellen? (doel 3: bij 10 elementen merk je het verschil niet, dus kies je de elegantste, een rij)
4. Wat snap je nog niet helemaal?

Noteer na de les per vraag het percentage goed. Wie vraag 1 fout heeft, maakt opdracht 2 nog eens als huiswerk. Is vraag 1 onder de 80%, begin B3.1 dan met één wisbordvraag waarin de klas een mix uitrekent.

**Slide 18, 1 minuut.** Vooruitblik op B3.1: een eindige automaat onthoudt een toestand en gaat bij elke invoer naar een volgende toestand, zoals een verkeerslicht.

## Differentiatie havo/vwo

- **Havo:** de kostentabel gebruiken, de vorm van de gegevens noemen en een keuze kort onderbouwen. In opdracht 4 vergelijkt havo drie manieren om dezelfde gegevens op te slaan.
- **Vwo:** daarnaast de gesorteerde rij (B1.3) en de scheve zoekboom (B2.3) in opdracht 5: het telefoonboek uitrekenen, bepalen wanneer de gesorteerde rij loont, en de zwakke plek van de zoekboom uitleggen.
- **Sneller klaar:** opdracht 6, zelf drie klussen bedenken waarin elke structuur een keer wint.
- **Meer steun nodig:** doe het "ik doe"-geval van opdracht 1a nog eens; laat bij opdracht 2 eerst alleen de rij en de keten uitrekenen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Iets doen met de gegevens | bewerking | Zoeken, opvragen op index, toevoegen of voorin invoegen | 1000 keer zoeken op naam | De vorm van de gegevens |
| Hoe vaak je elke bewerking doet | mix | Het aantal keer per bewerking in één klus | 1000 keer voorin invoegen en 200 keer opvragen | Eén bewerking los |
| Past bij de vorm | elegant | Past bij de vorm van de gegevens, met korte code en weinig kans op fouten | Een record voor naam en cijfer | De structuur met de minste stappen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Er is één beste structuur | Zegt "de boom, want die is het snelst" | Laat bij de duels eerst de winnaar voorspellen | Duel 2: de boom kan het niet, de rij wint | hypothese |
| Een boom is altijd beter | Kiest de boom bij het toernooi (moment 4) | Vraag bij elk geval eerst de vorm, dan de bewerking | Slide 13: bij een kleine n beslist de elegantie | hypothese |
| "Kan niet" betekent traag | Zet een groot getal in plaats van "kan niet" | Zeg bij slide 3 dat "kan niet" een structuur laat afvallen | Een boom heeft geen index en geen voorkant | hypothese |
| De vorm is hetzelfde als de volgorde van gebruik | D bij moment 1 | Laat op slide 9 de vormen noemen voor de namen komen | Slide 9: de vorm is een eigenschap van de gegevens | hypothese |
| Een rij is overal traag, een keten overal snel | Kiest de keten ook bij opvragen op index | Laat de tabel van slide 3 eerst voorspellen | Tabel, rij 2: opvragen kost in een keten 10 000 | hypothese |
| Bij een kleine n maakt de keuze niet uit | Kiest zonder reden | Laat bij moment 4 één woord waarom zeggen | Elegant is een eis: past bij de vorm, korte code, weinig fouten | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 4f, thuis.
- Slide 3 tot en met 6, 9 en 11 zijn animaties: vooruit en terug klikken geeft steeds hetzelfde beeld. Bedien ze in het venster dat de klas ziet.
- De kostentabel telt stappen, geen seconden. Echte tijd hangt af van de computer en de Python-versie.
