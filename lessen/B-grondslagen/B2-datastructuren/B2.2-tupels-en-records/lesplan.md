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

**Wat de vorige les deed.** B2.1 vergeleek twee manieren om veel gelijke dingen te bewaren: de rij en de keten. Deze les gaat over iets anders: gegevens die bij elkaar horen, zoals een plek of een leerling. Dat zijn geen veel gelijke dingen maar een kleine groep, vaak van verschillende soorten. De rij komt terug als verpakking: een klas is een rij van records.

**Waar het in het programma vandaan komt.** De SLO-handreiking voor het schoolexamen noemt bij B2 "een aantal belangrijke datastructuren: tupels, records, rijen, lijsten en bomen", met als begrippen datatype, elementaire datatypen, veldnamen en index. Deze les doet tupel, record, rij en lijst; bomen volgen in B2.3. Gegevensmodelleren (C-domein) valt buiten het programma en komt hier niet voor. Bron: <https://www.slo.nl/handreikingen/havo-vwo/handreiking-se-info-hv/> (gelezen op 12 december 2026).

**Woorden in deze les (één vaste term per begrip).**

- **tupel**: een vaste groep waarden in een vaste volgorde, bijvoorbeeld een plek `(52.37, 4.89)`. Een tupel heeft een vaste lengte en je verandert er niets in.
- **record**: een groep waarden met **veldnamen**, vaak van verschillende soorten, bijvoorbeeld een leerling met naam, klas en kluisnummer. In Python een dictionary: de veldnamen zijn de sleutels. Ik zeg "veldnaam" voor het record en "sleutel" voor de dictionary, en leg de koppeling één keer uit.
- **rij**: veel waarden van hetzelfde soort achter elkaar, met een **index**; in Python een lijst. Het woord "rij" blijft de vaste term uit B2.1; "lijst" zeg ik alleen als ik het Python-type bedoel.
- **datatype**: het soort waarde. De vier **elementaire datatypen**: tekst (`str`), geheel getal (`int`), kommagetal (`float`) en waar of onwaar (`bool`; D1.3 noemt `bool` alleen bij naam, dus ik leg hem in één zin uit: een waarde die `True` of `False` is).

**Wat deze les niet doet.** Geen bomen, geen grafen, geen `namedtuple` in de les (dat is extra, opdracht 7), geen klassen voor havo, geen formele definitie van "abstracte datastructuur". Ook geen databasekeuzes of gegevensmodelleren.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een tupel, een record en een rij **onderscheiden** (analyseren). Je laat het zien door bij vijf gegevens te zeggen welke het is, met een reden over het soort waarden, het aantal en de betekenis van elke plek;
2. een record **schrijven** met veldnamen en een datatype per veld, en in Python een waarde opvragen met de veldnaam (toepassen). Je laat het zien door voor een gegeven situatie een dictionary op te schrijven en het datatype van elk veld te noemen;
3. bij een taak een tupel, record of rij **kiezen** en die keuze verdedigen (evalueren). Je laat het zien door de keuze in één zin te beargumenteren, bijvoorbeeld "een rij van records, want veel leerlingen van hetzelfde soort met elk drie velden".

Waarom dit ertoe doet: elke app bewaart dingen die bij elkaar horen, zoals een leerling, een boek, een plek op de kaart of een product. Als je ze zo opschrijft dat een lezer meteen ziet wat wat is, maak je minder fouten en is je programma makkelijker te veranderen. Dat is wat eindterm B2 "elegantie" noemt: hoe helder is de structuur, naast de efficiëntie (B2.1).

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de klas merkt eerst zelf dat je zonder namen moet raden wat een waarde betekent. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over index en sleutel, dan twee mondelinge vragen (D1.17 en B2.1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | De coördinaat `(52.37, 4.89)`: welk getal is wat? Dan tupel tegenover rij, dan zes waarden zonder namen | Voorspelt op het wisbordje, bedenkt met de buur wat elke waarde is |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, controle 1 | 7, 8 | Van tupel naar record: veldnamen, datatypen, dictionary | Voorspelt, schrijft een letter, steekt op |
| 0:17 | Uitleg stap 2, controle 2 | 9, 10 (11 voor vwo) | Tupel, record en rij van records in Python | Zegt bij elke regel wat de structuur is, schrijft een letter, steekt op |
| 0:22 | Voordoen en controle 3 | 12, 13 | Een boek bewaren: drie vragen, hardop | Denkt mee, schrijft een letter, steekt op |
| 0:27 | Begeleide inoefening, controle 4 | 14 | Tupel, record of rij? Vijf situaties, eerst op het wisbordje | Schrijft, steekt op, verklaart |
| 0:32 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 3 + 8 + 1 + 5 + 5 + 5 + 5 + 13 + 5 = 50 minuten (exit-ticket 4 minuten, vooruitblik 1 minuut).

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten, waarin de klas bij elke klik meedenkt. Slide 11 (klasse) is alleen voor vwo en heeft geen eigen minuten: havo klikt direct door.

Loopt de les uit: ik laat bij slide 14 situatie 4 en 5 vallen en bespreek ze na het zelfstandig werken, en ik klik slide 4 (tupel naast rij) sneller door (klik 3 en 4 samen). Daarna kort ik het zelfstandig werken in tot 10 minuten: opdracht 4 wordt huiswerk. Controle 3 en 4 en het exit-ticket sla ik nooit over: daar zitten doel 1 en 3.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.13 en D1.16: een dictionary en een lijst met dezelfde gegevens, en `print(leerling["klas"], rij[1])`. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (`4a 4a`). Beide komen op de klas uit: de sleutel `"klas"` en de index 1.
- Wie A (foutmelding) kiest, denkt dat een dictionary en een lijst niet in één `print` kunnen, of leest `rij[1]` niet. Wie B (`Noor 4a`) kiest, begint bij 1 te tellen of draait de volgorde van de `print` om. Wie D (`4a Noor`) kiest, haalt de twee regels door elkaar.
- Tweede vraag, mondeling, een traceervraag uit D1.17 (een eerdere unit): `leerlingen = [{"naam": "Noor"}, {"naam": "Daan"}]` en `print(leerlingen[1]["naam"])`. Antwoord: Daan. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie "Noor" zegt, begint bij 1 te tellen; wie een foutmelding verwacht, kent de combinatie van lijst en dictionary nog niet goed, en dan doe ik slide 9 klik 3 extra rustig.
- Derde vraag, mondeling, uit B2.1: "Hoeveel stappen kost het om index 500 uit een rij van 1000 namen op te vragen?" Eén. Dat komt terug bij de rij van records.
- Brug naar vandaag: "Twee manieren om dezelfde gegevens op te schrijven. Je merkt het verschil pas als je zoekt of als iemand anders je code leest. Daar gaat de les over."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een groepje waarden in een vaste volgorde (tupel) is iets anders dan een rij; en zonder namen moet je raden wat een waarde betekent (zelf ontdekt) | Nog niet het woord record of veldnaam, nog geen Python-schrijfwijze |
| 1 | 7 | Een record geeft elke waarde een veldnaam en een datatype | Geen Python-syntax in detail (dat is stap 2) |
| 2 | 9 | Tupel (ronde haken), record (dictionary) en rij van records in Python | Geen `namedtuple`, geen klassen voor havo |
| 3 | 12 | Kiezen met drie vragen: hetzelfde soort, vast aantal, eigen betekenis | Geen efficiëntie: dat deed B2.1 |

**Verbinding:** op slide 7 zet ik het tupel van slide 5 naast het record: dezelfde zes gegevens, alleen de namen komen erbij (van de ene weergave naar de andere). Op slide 12 leg ik de rij uit B2.1 naast het record: de rij is de verpakking, het record is wat erin zit.

**Ontdekken (slide 3 tot en met 5, 8 minuten).** Bij elke demo voorspelt de klas eerst op een wisbordje. Ik zeg waarop ze letten, en een leerling verklaart daarna het verschil.

1. Slide 3 (2 minuten): "Welk van de twee getallen in (52.37, 4.89) is de breedtegraad?" Iedereen schrijft het eerste, het tweede of "weet ik niet". Meestal weten weinig leerlingen het. Ik zeg: het zijn de gegevens van Amsterdam, en dat het eerste de breedtegraad is, is een afspraak. Het woord tupel zeg ik nog niet.
2. Slide 4 (4 minuten): een tupel naast een rij. Klik 1: wisselen we de getallen, dan krijgen we een andere plek (de Indische Oceaan). Klik 2 en 3: een rij met temperaturen, en er komt een dag bij. Klik 4: hetzelfde bij het tupel geeft een foutmelding. Eerst voorspelt de klas, dan klik ik. Ik zeg erbij dat een Python-lijst ook verschillende soorten kan bevatten en een tupel ook langer kan zijn dan twee: het onderscheid is een afspraak over wat je ermee bedoelt.
3. Slide 5 (2 minuten): zes waarden van een leerling in een tupel, zonder namen. Tweetallen bedenken wat elke waarde kan zijn. Ik laat ze verschillende antwoorden vergelijken (214: kluisnummer? leerlingnummer?). De les begint daar: hoe voorkom je dat je moet raden?

## Voordoen (hardop denken)

**Slide 12, 4 minuten: een boek bewaren.** Eén klik per vraag; ik zeg wat ik denk en de klas denkt mee.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst vraag ik: zijn de waarden van hetzelfde soort? Titel is tekst, het jaar is een getal, uitgeleend is ja of nee. Dus nee. Dan past een rij minder goed." |
| 2 | "Dan: weet ik hoeveel waarden het zijn, en blijft dat zo? Ja, vier. Ik zet er niet vanzelf een bij. Dus een vaste groep: een tupel of een record." |
| 3 | "Tot slot: heeft elke waarde een eigen betekenis die ik wil zien? Ja. Als ik `boek[2]` schrijf, weet over een jaar niemand meer dat dat het jaar is. Dus ik wil namen." |
| 4 | "Dus een record. In Python een dictionary: titel, auteur, jaar, uitgeleend, met bij elk veld zijn datatype: tekst, tekst, geheel getal, waar of onwaar." |

Slotvraag: "Hoe bewaar ik álle boeken van de bibliotheek?" Veel boeken van hetzelfde soort: een rij van records. Een leerling zegt het in eigen woorden. Waarop de klas let: de drie vragen, in dezelfde volgorde.

**Slide 9, 4 minuten: de code.** Ik loop de code regel voor regel na en zeg de waarden hardop. Klik 1: "Een tupel schrijf je met ronde haken. `plek[0]` is het eerste: 52.37. En `breedte, lengte = plek` pakt ze allebei uit." Klik 2: "Een record is een dictionary: de veldnamen zijn de sleutels. `leerling["klas"]` geeft `"4a"`. Daarna zet ik de klas op `"4b"`: een record kun je veranderen, een tupel niet." Klik 3: "Een rij van records, uit D1.17. `leerlingen[1]` pakt de tweede leerling, en `["naam"]` daarbinnen het veld. Eerst de index, dan de veldnaam." Haakt een leerling af, dan schrijf ik de zin op het bord: "plek is een tupel, leerling is een record, leerlingen is een rij van records."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk datatype heeft het veld kluisnummer (214)? | B (geheel getal) | 2 | Slide 7 klik 2: bij elk veld het datatype hardop zeggen |
| 2 | 10 | Welke regel geeft de klas van Noor? | D (`leerling['klas']`) | 2 | Slide 9 klik 2 nog eens, de veldnaam in de haken inkleuren |
| 3 | 13 | 1000 berichten, elk met afzender, tekst en tijd: welke structuur? | A (een rij van records) | 3 | Slide 12: de drie vragen voor de berichten beantwoorden |
| 4 | 14 | Tupel, record of rij? Vijf situaties, wisbordje | 1 tupel, 2 rij, 3 record, 4 tupel, 5 record | 1 en 3 | De drie vragen van slide 12 hardop doen voor situatie 4 en 5 |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (tekst): de leerling kijkt naar het nummer als label en niet naar de waarde. Ik zeg erbij dat een telefoonnummer vaak als tekst wordt bewaard omdat je er niet mee rekent, en dat hier de waarde 214 is: een geheel getal. Antwoord C (kommagetal): de leerling ziet geen komma, maar denkt aan "alle getallen". Antwoord D: de leerling haalt `aanwezig` en `kluisnummer` door elkaar.
- Moment 2, antwoord A (`leerling[1]`): de leerling gebruikt een index bij een dictionary; dat is een `KeyError: 1`. Antwoord B (`leerling.klas`): de leerling kent de punt-notatie van klassen (D1.26) of een andere taal, maar hier werkt hij niet. Antwoord C: de leerling haalt de haken door elkaar: ronde haken zijn voor functies.
- Moment 3, antwoord B (één record met 1000 velden): de leerling bewaart alles in één record, zodat er geen manier is om te zoeken. Antwoord C of D: de leerling bewaart één bericht, of mist de veldnamen.
- Moment 4: wie bij 4 (robot) "rij" kiest, ziet twee getallen van hetzelfde soort en mist dat de plek van elke waarde een eigen betekenis heeft. Wie bij 3 (leerling) "tupel" kiest, mist dat een leerling verschillende soorten waarden heeft die elk een naam verdienen. Wie bij 2 (temperaturen) "record" kiest, ziet de dagen als velden: maar het aantal verschilt per maand en alle waarden zijn van hetzelfde soort.

**Begeleide inoefening (slide 14, 5 minuten).** Elke situatie krijgt eerst een wisbordje van de hele klas, daarna kies ik op de slide en lees ik de reden voor. Situatie 1 doe ik voor (ik doe): "Een punt op de kaart. Hetzelfde soort? Ja, twee getallen. Vast aantal? Ja, twee. Eigen betekenis in een vaste volgorde: een tupel." Situatie 2 en 3 in tweetallen (wij doen), situatie 4 en 5 alleen (jij doet). Waarop de klas let: de drie vragen van slide 12. Een leerling verklaart bij elke situatie het antwoord met die vragen. De andere drie situaties staan op de visualisatiepagina `/vis/B2.2/tupel-record-of-rij-kiezen/`.

## Zelfstandig werken

**Slide 15, 13 minuten.** Begin pas als moment 3 en 4 goed gingen. Ging moment 4 slecht, dan doe ik opdracht 1 eerst klassikaal op het bord en wordt opdracht 4 voor havo huiswerk.

De instructie telt mee in de dertien minuten en staat ook op de slide:

- Wat: havo opdracht 1, 2, 3 en 4; vwo opdracht 2, 3, 4, 5a en 5b.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: dertien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 5c of 7 (met computer).

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Tupel, record of rij bij vijf gegevens, met een reden | in de les | overslaan | 3 |
| 2 | vastzetting | Een boek als record: veldnamen, waarden en datatypen, en de dictionary | in de les | in de les | 4 (havo), 3 (vwo) |
| 3 | vastzetting | Code lezen: wat geeft elke regel, en welke regel geeft een foutmelding | in de les | in de les | 3 (havo), 2 (vwo) |
| 4 | verdieping | Drie situaties: kiezen en verdedigen, ook een lastig geval | in de les | in de les | 3 |
| 5a, 5b | vastzetting | Een rij van records lezen en er een lus op schrijven | huiswerk | in de les | 3 (vwo) |
| 5c | synthese | De functie `namen_in_klas` schrijven | extra | huiswerk | 7 |
| 6 | verdieping | Hetzelfde record als klasse (D1.26) | niet | huiswerk | 10 |
| 7 | verdieping | Extra, computer: een tupel met veldnamen (`namedtuple`) | extra | extra | 8 |

Havo: 3 + 4 + 3 + 3 = 13 minuten. Vwo: 3 + 2 + 3 + 3 (5a en 5b) = 11, plus de instructie 2 minuten = 13. Opdracht 1 is voor vwo overgeslagen: vwo doet hetzelfde in opdracht 4.

Huiswerk: havo opdracht 5a en 5b, ongeveer 8 minuten. Vwo opdracht 5c en 6, ongeveer 17 minuten.

Ik loop eerst langs de leerlingen die bij moment 1 of 2 twijfelden. Wie bij moment 3 of 4 onder de 80% zat, werkt de eerste minuten met mij aan opdracht 1, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Hoe controleer je dat?", bij opdracht 3 tot en met 5 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur. Onderaan schrijft de leerling wat hij nog niet snapt. De vragen staan op de slide in kort Nederlands; ik lees ze voluit voor.

1. Is dit een tupel, een record of een rij: een plek `(3, 5)`, de prijzen op een kassabon, een speler met naam en score? Zeg erbij waarom. (doel 1: tupel, rij, record; elk met een reden over het soort waarden en de betekenis van de plek)
2. Schrijf een fiets op als record met merk, kleur en aantal versnellingen. (doel 2: een dictionary met veldnamen als tekst, tekst, tekst en een geheel getal als waarde voor de versnellingen, bijvoorbeeld `{"merk": "Gazelle", "kleur": "rood", "versnellingen": 7}`)
3. Je bewaart 500 leerlingen met naam en klas. Welke structuur kies je, en waarom? (doel 3: een rij van records, want veel leerlingen van hetzelfde soort met elk twee velden)

Na de les noteer ik per antwoord het percentage. Vraag 1: alle drie goed … %, twee goed … %, minder … %. Vraag 2: veldnamen en datatypen goed … %, alleen veldnamen … %, een lijst in plaats van een dictionary … %. Vraag 3: rij van records … %, record … %, tupel … %. Is bij vraag 1 minder dan 80% goed, dan toon ik aan het begin van B2.3 slide 14 van deze les (tupel, record of rij) en laat ik de klas de drie vragen nog een keer hardop beantwoorden voor een nieuwe situatie, voordat de les van B2.3 begint. Is bij vraag 3 minder dan 80% goed, dan laat ik B2.3 openen met de vraag welke structuur past bij een mappenstructuur, zodat de rij van records opnieuw aan bod komt.

**Slide 17, 1 minuut.** Vooruitblik: een leerling heeft een record, een klas is een rij van records. Maar sommige gegevens horen niet in een rij: de mappen op een computer, een stamboom. Daar past een boom bij. Dat is B2.3.

## Differentiatie havo/vwo

- **Havo:** (vastzetting en verdieping) tupel, record en rij onderscheiden aan de hand van situaties, een record als dictionary schrijven en lezen, en code voorspellen. De nadruk ligt op de drie vragen: hetzelfde soort, vast aantal, eigen betekenis.
- **Vwo:** (verdieping en synthese) schrijft ook zelf een functie op een rij van records (opdracht 5c) en bouwt hetzelfde record als klasse (opdracht 6, D1.26). In opdracht 6 vergelijkt vwo de twee op elegantie: een typfout in een veldnaam geeft bij een dictionary een `KeyError` en bij een klasse een `AttributeError`, en bij een klasse kent de editor de namen.
- **Sneller klaar (beide):** opdracht 7: een tupel met veldnamen, `namedtuple`. Dat laat zien dat tupel en record geen gescheiden werelden zijn: een tupel met namen is een record dat je niet kunt veranderen.
- **Meer steun nodig:** bij opdracht 1 en 2 de drie vragen van slide 12 naast het werkblad, en bij opdracht 2 de eerste regel van de tabel al ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Tupel | tupel | Een vaste groep waarden in een vaste volgorde, met een vaste lengte | `(52.37, 4.89)` | `[18, 21, 19]` (een rij die kan groeien) |
| Record | record, veldnaam | Een groep waarden met veldnamen, vaak van verschillende soorten | `{"naam": "Noor", "klas": "4a"}` | `["Noor", "4a"]` (geen veldnamen) |
| Rij | rij, index | Veel waarden van hetzelfde soort, opvraagbaar met een index | `["Noor", "Daan", "Eva"]` | `("Noor", "4a", 214)` (verschillende soorten) |
| Datatype | datatype | Het soort waarde: tekst, geheel getal, kommagetal of waar of onwaar | `7.4` is een kommagetal (`float`) | `"7.4"` (dat is tekst) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een tupel is gewoon een lijst met ronde haken | Zegt "een tupel is hetzelfde als een lijst" | Slide 4: eerst de afspraak (vaste groep) tegenover de rij (kan groeien) | Slide 4 klik 3 en 4: de rij groeit, het tupel niet | Hypothese |
| Een record is een lijst van waarden | Schrijft `["Noor", "4a"]` als record (exit-ticket 2) | Slide 7: de veldnamen komen er eerst bij | Slide 7 klik 4: wissel de volgorde en vraag wat de index geeft | Hypothese |
| Alle gegevens van één ding horen in een rij | Kiest "rij" bij situatie 3 of 4 van slide 14 | Slide 12: de drie vragen, in dezelfde volgorde | Slide 12 voor die situatie opnieuw | Hypothese |
| Een datatype is hetzelfde als een veldnaam | Zegt "het datatype van klas is klas" | Slide 7 klik 2: naam boven, waarde midden, datatype eronder | Slide 7: de drie rijen van het veld wijzen | Hypothese |
| Je kunt een record opvragen met een index | Antwoord A bij moment 2: `leerling[1]` | Slide 9: bij een dictionary werkt alleen de veldnaam | `leerling[1]` op papier uitvoeren: `KeyError: 1` | Hypothese |
| Een rij van records is een record van records | Schrijft "een record" bij moment 3 of bij exit-ticket 3 | Slide 12: "veel van hetzelfde soort: een rij" | Opdracht 5: `leerlingen[2]["naam"]` voorlezen: eerst de index, dan de veldnaam | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Doel: bij elk controlemoment en het exit-ticket antwoordt iedereen (doel 1, 2 en 3).
- Geen computers in de les. Opdracht 5c en 6 (vwo) en opdracht 7 (extra) zijn huiswerk op de computer, met Python 3.11 of nieuwer. Opdracht 7 gebruikt `collections.namedtuple` (nieuw; het werkblad legt het in één zin uit).
- Onderdelen in `components/`: `TupelDoos` (slide 4, dient doel 1: tupel naast rij), `RecordKaart` (slide 7, dient doel 2: veldnamen, datatypen en dictionary) en `KiesStructuur` (slide 14 en visualisatiepagina, dient doel 1 en 3: oefenen met kiezen). Slide 4 en 7 hangen alleen van het kliknummer af: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. `KiesStructuur` is interactief en hangt niet van het kliknummer af: bedien het in het venster dat de klas ziet, niet in de presentatorweergave. Ga je van de slide af en terug, dan begint de oefening opnieuw.
- Foutmeldingen in de antwoorden (Python 3.11 en nieuwer): `AttributeError: 'tuple' object has no attribute 'append'` en `TypeError: 'tuple' object does not support item assignment`. De teksten zijn in alle versies van Python 3 gelijk; vanaf 3.11 staan er soms dakjes (`^^^^`) onder de regel in de traceback, in oudere versies niet. De klasse-foutmelding uit opdracht 6 (`AttributeError: 'Leerling' object has no attribute 'kals'`) is vanaf Python 3.11 hetzelfde; `namedtuple` geeft bij `amsterdam.breedte = 53` een `AttributeError`, waarvan de tekst per versie verschilt (daarom staat die tekst niet in de antwoorden).
- De coördinaten `(52.37, 4.89)` zijn die van Amsterdam. Omgekeerd (`4.89` noorderbreedte, `52.37` oosterlengte) ligt in de Indische Oceaan voor de kust van Somalië. De leerlingen, boeken en producten in de voorbeelden zijn verzonnen.
