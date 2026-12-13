# Lesplan B2.2: Tupels en records

| | |
| --- | --- |
| **Code** | B2.2 |
| **Domein** | B Grondslagen, subdomein B2 Datastructuren |
| **Eindtermen** | B2 (datastructuren vergelijken op elegantie: tupels, records en rijen; een record met veldnamen en elementaire datatypen per veld; kiezen tussen tupel, record en rij) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: nog niet |
| **Vorige les** | B2.1 Rij of keten: array en gekoppelde lijst |
| **Volgende les** | B2.3 Bomen |
| **Voorkennis** | een lijst maken en een element opvragen met een index (D1.13); een dictionary met tekst als sleutels, `d[sleutel]` lezen en veranderen (D1.16); een lijst van dictionaries en `lijst[i]["sleutel"]` (D1.17); de datatypes `str`, `int` en `float` (D1.3); een rij en opvragen op index in één stap (B2.1). Vwo, opdracht 6: een klasse met `__init__` en attributen (D1.26) |

B2.1 vergeleek twee manieren om veel gelijke dingen te bewaren. Deze les gaat over een kleine groep gegevens die bij elkaar horen, zoals een plek of een leerling, vaak van verschillende soorten. De rij komt terug als verpakking: een klas is een rij van records. De SLO-handreiking noemt bij B2 tupels, records, rijen, lijsten en bomen, met de begrippen datatype, elementaire datatypen, veldnamen en index (<https://www.slo.nl/handreikingen/havo-vwo/handreiking-se-info-hv/>, gelezen op 12 december 2026). Bomen volgen in B2.3.

Woorden in deze les: **tupel**, **record**, **veldnaam**, **rij**, **index**, **datatype** en de vier **elementaire datatypen** (tekst, geheel getal, kommagetal, waar of onwaar). Zeg "veldnaam" bij het record en "sleutel" bij de dictionary, en leg de koppeling één keer uit. "Rij" blijft de vaste term uit B2.1; zeg "lijst" alleen voor het Python-type. D1.3 noemt `bool` alleen bij naam: leg in één zin uit dat de waarde `True` of `False` is.

Niet in deze les: bomen, `namedtuple` (alleen opdracht 7), klassen voor havo, gegevensmodelleren.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een tupel, een record en een rij **onderscheiden** (analyseren). Je laat het zien door bij vijf gegevens te zeggen welke het is, met een reden.
2. een record **schrijven** met veldnamen en een datatype per veld, en in Python een waarde opvragen met de veldnaam (toepassen). Je laat het zien door een dictionary op te schrijven en bij elk veld het datatype te noemen.
3. bij een taak een tupel, record of rij **kiezen** en die keuze **verdedigen** (evalueren). Je laat het zien in één zin, bijvoorbeeld "een rij van records, want veel leerlingen met elk drie velden".

Waarom het ertoe doet: als een lezer meteen ziet wat elke waarde betekent, maak je minder fouten. Dat noemt eindterm B2 elegantie, naast de efficiëntie van B2.1. De doelen komen op slide 6, na de ontdekking.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over index en sleutel, twee mondelinge vragen | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Welk getal is wat? Tupel tegenover rij, zes waarden zonder namen | Voorspelt, bedenkt met de buur wat elke waarde is |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg en controle 1 | 7, 8 | Van tupel naar record: veldnamen en datatypen | Voorspelt, schrijft een letter op |
| 0:17 | Uitleg en controle 2 | 9, 10 (11 voor vwo) | Tupel, record en rij van records in Python | Schrijft een letter op |
| 0:22 | Voordoen en controle 3 | 12, 13 | Een boek bewaren: drie vragen, hardop | Denkt mee, schrijft een letter op |
| 0:27 | Begeleide inoefening en controle 4 | 14 | Vijf situaties: tupel, record of rij? | Schrijft het antwoord op, verklaart |
| 0:32 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 16, 17 | Exit-ticket (4 minuten), vooruitblik (1 minuut) | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten. Slide 11 (klasse) is alleen voor vwo; bij havo klik je door.

> **Loopt de les uit?** Klik op slide 4 klik 3 en 4 samen door en bespreek situatie 4 en 5 van slide 14 na het zelfstandig werken. Kort het zelfstandig werken in tot 10 minuten; opdracht 4 wordt huiswerk. Sla controle 3 en 4 en het exit-ticket nooit over: daar zitten doel 1 en 3.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een dictionary en een lijst met dezelfde gegevens, en `print(leerling["klas"], rij[1])`. Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (`4a 4a`). De sleutel `"klas"` en de index 1 komen allebei op de klas uit.
- A (foutmelding): denkt dat dictionary en lijst niet in één `print` kunnen. B (`Noor 4a`): telt vanaf 1. D (`4a Noor`): haalt de twee door elkaar.

Daarna twee vragen, mondeling. Wacht drie seconden en kies een leerling met een naamstokje.

- `leerlingen = [{"naam": "Noor"}, {"naam": "Daan"}]` en `print(leerlingen[1]["naam"])`? Daan. Wie Noor zegt, telt vanaf 1; wie een foutmelding verwacht, kent lijst en dictionary samen nog niet. Doe dan slide 9 klik 3 extra rustig.
- "Hoeveel stappen kost index 500 opvragen uit een rij van 1000 namen?" Eén (B2.1).

Brug: "Twee manieren om dezelfde gegevens op te schrijven. Het verschil merk je pas als iemand anders je code leest."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een tupel is iets anders dan een rij, en zonder namen moet je raden | Nog geen record of veldnaam, geen Python |
| 1 | 7 | Een record geeft elke waarde een veldnaam en een datatype | Nog geen Python |
| 2 | 9 | Tupel, record en rij van records in Python | Geen `namedtuple`, geen klassen voor havo |
| 3 | 12 | Kiezen met drie vragen: hetzelfde soort, vast aantal, eigen betekenis | Geen efficiëntie: dat deed B2.1 |

**Slides 3 tot 5, 8 minuten: ontdekken.** Laat bij elke slide eerst voorspellen op het wisbordje.

1. Slide 3 (2 minuten): "Welk getal in (52.37, 4.89) is de breedtegraad?" Het eerste, het tweede of "weet ik niet". Vertel dan dat het Amsterdam is en dat de volgorde een afspraak is. Zeg het woord tupel nog niet.
2. Slide 4 (4 minuten): tupel naast rij. Klik 1: de getallen omgedraaid geven een andere plek (de Indische Oceaan). Klik 2 en 3: bij de rij temperaturen komt een dag. Klik 4: bij het tupel geeft dat een foutmelding. Zeg erbij dat het onderscheid een afspraak is over wat je ermee bedoelt.
3. Slide 5 (2 minuten): zes waarden van een leerling, zonder namen. Tweetallen bedenken wat elke waarde is en vergelijken (214: kluisnummer? leerlingnummer?). Vraag: "Hoe voorkom je dat je moet raden?"

**Slide 7.** Zet het tupel van slide 5 naast het record: dezelfde zes gegevens, alleen de namen komen erbij.

## Voordoen (hardop denken)

**Slide 12, 4 minuten: een boek bewaren.** Eén klik per vraag; de klas denkt mee.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Zijn de waarden van hetzelfde soort? Titel is tekst, het jaar een getal, uitgeleend ja of nee. Nee, dus een rij past minder goed." |
| 2 | "Is het aantal vast? Ja, vier. Dus een vaste groep: een tupel of een record." |
| 3 | "Heeft elke waarde een eigen betekenis die ik wil zien? Ja. Bij `boek[2]` weet over een jaar niemand meer dat dat het jaar is. Ik wil namen." |
| 4 | "Dus een record. In Python een dictionary: titel, auteur, jaar en uitgeleend, met de datatypen tekst, tekst, geheel getal en waar of onwaar." |

Slotvraag: "Hoe bewaar ik álle boeken?" Een rij van records. Een leerling zegt het in eigen woorden.

**Slide 9, 4 minuten: de code.** Klik 1: "Een tupel schrijf je met ronde haken. `plek[0]` is 52.37. `breedte, lengte = plek` pakt ze allebei uit." Klik 2: "Een record is een dictionary; de veldnamen zijn de sleutels. `leerling["klas"]` geeft `"4a"`. Een record kun je veranderen, een tupel niet." Klik 3: "Een rij van records. `leerlingen[1]["naam"]`: eerst de index, dan de veldnaam." Haakt iemand af, schrijf dan op het bord: "plek is een tupel, leerling is een record, leerlingen is een rij van records."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat, met een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk datatype heeft het veld kluisnummer (214)? | B (geheel getal) | 2 | Slide 7 klik 2: zeg bij elk veld het datatype hardop |
| 1b | 8 | Is `"7.4"`, met aanhalingstekens, een kommagetal? (ja of nee) | Nee | 2 | Herhaal: wat tussen aanhalingstekens staat, is tekst, ook als het op een getal lijkt |
| 2 | 10 | Welke regel geeft de klas van Noor? | D (`leerling['klas']`) | 2 | Slide 9 klik 2 opnieuw; kleur de veldnaam tussen de haken |
| 2b | 10 | Is `["Noor", "4a"]` een record? (ja of nee) | Nee | 2 | Herhaal: een record heeft veldnamen; hier moet je de index onthouden |
| 2c | 10 | Is `("Noor", "4a", 214)` een rij? (ja of nee) | Nee | 1 | Herhaal: in een rij staan waarden van hetzelfde soort; dit is een tupel of record met verschillende soorten |
| 3 | 13 | 1000 berichten met afzender, tekst en tijd: welke structuur? | A (een rij van records) | 3 | Slide 12: de drie vragen voor de berichten |
| 3b | 13 | Is `[18, 21, 19]`, de temperaturen van drie dagen, een tupel? (ja of nee) | Nee | 1 | Herhaal: een tupel is een vaste groep; deze lijst kan groeien met een dag, dus het is een rij |
| 4 | 14 | Vijf situaties: tupel, record of rij? | 1 tupel, 2 rij, 3 record, 4 tupel, 5 record | 1, 3 | De drie vragen hardop voor situatie 4 en 5 |

Wat een fout antwoord betekent:

- Moment 1: A (tekst) kijkt naar het nummer als label; zeg dat een telefoonnummer vaak tekst is omdat je er niet mee rekent, maar 214 hier een geheel getal. C (kommagetal) denkt aan "alle getallen". D haalt `aanwezig` en `kluisnummer` door elkaar.
- Moment 1b, ja: de leerling kijkt naar het uiterlijk van de waarde en niet naar het datatype.
- Moment 2b, ja: de leerling ziet elke groep waarden als een record.
- Moment 2c, ja: de leerling noemt elke groep waarden een rij.
- Moment 3b, ja: de leerling noemt elke lijst met haken een tupel.
- Moment 2: A (`leerling[1]`) gebruikt een index bij een dictionary: `KeyError: 1`. B (`leerling.klas`) kent de punt van klassen (D1.26), maar die werkt hier niet. C haalt de haken door elkaar.
- Moment 3: B (één record met 1000 velden) kan niets meer opzoeken. C of D bewaart één bericht, of mist de veldnamen.
- Moment 4: "rij" bij 4 (robot) mist dat elke plek een eigen betekenis heeft (x, y). "tupel" bij 3 (leerling) mist de verschillende soorten waarden. "record" bij 2 (temperaturen) ziet de dagen als velden, maar het aantal verschilt per maand.

**Slide 14, 5 minuten: tupel, record of rij?** Bij elke situatie eerst het wisbordje, dan kies je op de slide en lees je de reden voor.

- Situatie 1, ik doe: "Een punt op de kaart. Hetzelfde soort? Ja, twee getallen. Vast aantal? Ja. Eigen betekenis in een vaste volgorde: een tupel."
- Situatie 2 en 3, wij doen: in tweetallen, 2 minuten.
- Situatie 4 en 5, jij doet: alleen, wisbordjes tegelijk omhoog (moment 4).

De andere drie situaties staan in de visualisatie "Tupel, record of rij kiezen".

## Zelfstandig werken

**Slide 15, 13 minuten.** Begin pas als moment 3 en 4 goed gingen. Ging moment 4 slecht, doe dan opdracht 1 eerst klassikaal en geef havo opdracht 4 mee als huiswerk.

Op de slide staat:

- Havo: opdracht 1, 2, 3 en 4. Vwo: opdracht 2, 3, 4, 5a en 5b.
- Alleen, op papier. De eerste twee minuten zonder hulp.
- Vast? Eerst je buur, dan ik.
- Klaar? Opdracht 5c of 7.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Tupel, record of rij bij vijf gegevens | in de les, 3 min. | overslaan (zit in opdracht 4) |
| 2 | Een boek als record: tabel, dictionary, opvragen en veranderen | in de les, 4 min. | in de les, 3 min. |
| 3 | Code lezen: uitvoer, foutmelding, index tegen veldnaam | in de les, 3 min. | in de les, 2 min. |
| 4 | Kiezen en verdedigen, met de pixel als lastig geval | in de les, 3 min. | in de les, 3 min. |
| 5a, 5b | Een rij van records lezen en er een lus op schrijven | huiswerk | in de les, 3 min. |
| 5c, 5d | De functie `namen_in_klas` | extra | huiswerk |
| 6 | Hetzelfde record als klasse (D1.26) | overslaan | huiswerk |
| 7 | Een tupel met veldnamen (`namedtuple`), met computer | extra | extra |

De instructie kost bij vwo 2 minuten, zodat beide routes op 13 minuten uitkomen. Huiswerk: havo 5a en 5b (ongeveer 8 minuten), vwo 5c, 5d en 6 (ongeveer 17 minuten).

Loop eerst langs wie bij moment 1 of 2 twijfelde. Wie bij moment 3 of 4 onder de 80% zat, begint met jou aan opdracht 1. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 1 en 2) of "Wat is je volgende stap?" (opdracht 3 tot en met 5).

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur. Lees de vragen voluit voor.

1. Tupel, record of rij: een plek `(3, 5)`, de prijzen op een kassabon, een speler met naam en score? Zeg waarom. (doel 1: tupel, rij, record)
2. Schrijf een fiets op als record met merk, kleur en aantal versnellingen. (doel 2: bijvoorbeeld `{"merk": "Gazelle", "kleur": "rood", "versnellingen": 7}`, met een geheel getal voor de versnellingen)
3. Je bewaart 500 leerlingen met naam en klas. Welke structuur kies je, en waarom? (doel 3: een rij van records)

Noteer na de les per vraag het percentage goed. Is vraag 1 onder de 80%, laat dan aan het begin van B2.3 slide 14 van deze les zien en laat de drie vragen hardop beantwoorden voor een nieuwe situatie. Is vraag 3 onder de 80%, open B2.3 dan met de vraag welke structuur bij een mappenstructuur past.

**Slide 17, 1 minuut.** Vooruitblik: sommige gegevens passen niet in een rij, zoals de mappen op een computer of een stamboom. Daar past een boom bij: B2.3.

## Differentiatie havo/vwo

- **Havo:** tupel, record en rij onderscheiden, een record als dictionary schrijven en lezen, code voorspellen. De nadruk ligt op de drie vragen.
- **Vwo:** schrijft ook een functie op een rij van records (opdracht 5c) en bouwt het record als klasse (opdracht 6). Daar vergelijkt vwo op elegantie: een typfout geeft een `KeyError` of een `AttributeError`, en bij een klasse kent de editor de namen.
- **Sneller klaar:** opdracht 7, `namedtuple`: een tupel met namen is een record dat je niet kunt veranderen.
- **Meer steun nodig:** vul bij opdracht 2 de eerste regel van de tabel samen in en laat de leerling bij opdracht 1 de drie vragen uit het kader hardop lezen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Tupel | tupel | Een vaste groep waarden in een vaste volgorde | `(52.37, 4.89)` | `[18, 21, 19]` (een rij die kan groeien) |
| Record | record, veldnaam | Een groep waarden met veldnamen, vaak van verschillende soorten | `{"naam": "Noor", "klas": "4a"}` | `["Noor", "4a"]` (geen veldnamen) |
| Rij | rij, index | Veel waarden van hetzelfde soort, op te vragen met een index | `["Noor", "Daan", "Eva"]` | `("Noor", "4a", 214)` (verschillende soorten) |
| Datatype | datatype | Het soort waarde | `7.4` is een kommagetal | `"7.4"` (dat is tekst) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een tupel is een lijst met ronde haken | Zegt "een tupel is hetzelfde als een lijst" | Slide 4: vaste groep tegenover een rij die groeit | Slide 4 klik 3 en 4: de rij groeit, het tupel niet | hypothese |
| Een record is een lijst van waarden | Schrijft `["Noor", "4a"]` (exit-ticket 2) | Slide 7: eerst komen de veldnamen erbij | Slide 7 klik 4: wissel de volgorde en vraag wat de index geeft | hypothese |
| Alle gegevens van één ding horen in een rij | Kiest "rij" bij situatie 3 of 4 | Slide 12: de drie vragen, steeds in dezelfde volgorde | Slide 12 voor die situatie opnieuw | hypothese |
| Een datatype is hetzelfde als een veldnaam | Zegt "het datatype van klas is klas" | Slide 7 klik 2: naam, waarde en datatype onder elkaar | Wijs de drie regels van het veld aan | hypothese |
| Je vraagt een record op met een index | A bij moment 2 | Slide 9: bij een dictionary werkt alleen de veldnaam | Voer `leerling[1]` uit: `KeyError: 1` | hypothese |
| Een rij van records is een record van records | "Een record" bij moment 3 of exit-ticket 3 | Slide 12: veel van hetzelfde soort is een rij | Opdracht 5a: eerst de index, dan de veldnaam | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Geen computers in de les. Opdracht 5c, 5d en 6 (vwo) en opdracht 7 kunnen thuis op de computer.
- Slide 4 (de tupeldoos) en slide 7 (de recordkaart) zijn animaties: vooruit en terug klikken geeft steeds hetzelfde beeld. Slide 14 is interactief: bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. Ga je van de slide af, dan begint de oefening opnieuw.
- `amsterdam.breedte = 53` (opdracht 7) geeft een `AttributeError` waarvan de tekst per Python-versie verschilt; de antwoorden noemen daarom alleen de soort fout.
- Bron: `(52.37, 4.89)` is Amsterdam. Omgekeerd ligt de plek in de Indische Oceaan, voor de kust van Somalië.
