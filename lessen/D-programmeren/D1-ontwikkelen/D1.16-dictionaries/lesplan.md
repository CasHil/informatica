# Lesplan D1.16: Dictionaries: opzoeken op naam

| | |
| --- | --- |
| **Code** | D1.16 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: gegevens bewaren in een dictionary), B2 (datastructuren vergelijken: opzoeken met een index in een lijst tegenover opzoeken op sleutel in een dictionary), C3 (gegevens representeren in een geschikte datastructuur) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.15 Tekst als rij tekens |
| **Volgende les** | D1.17 Structuren in elkaar: een lijst van dictionaries |
| **Voorkennis** | een lijst maken, een element opvragen en veranderen met zijn index, de index begint bij 0, `append`, `len`, de `IndexError` (D1.13); met `for` door een lijst lopen (D1.14); variabelen als vakjes, eerst rechts uitrekenen en dan bewaren (D1.2); `input()` en `int()` (D1.3); `if` en `else` (D1.5); een foutmelding lezen: de laatste regel zegt wat er mis is (D1.1) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een dictionary met tekst als sleutels **schrijven** en voorspellen wat `d[sleutel]` oplevert (toepassen). Je laat het zien door de uitvoer van `print(prijzen["thee"])` op te schrijven en door zelf een dictionary te schrijven;
2. met een toekenning `d[sleutel] = waarde` een waarde of een paar **veranderen of toevoegen** (toepassen). Je laat het zien door op te schrijven hoe de dictionary er daarna uitziet;
3. **uitleggen** waardoor een `KeyError` ontstaat (begrijpen). Je laat het zien door op te schrijven wat er misgaat bij `punten["Yara"]` en hoe `in` dat voorkomt.

Waarom dit ertoe doet: heel veel gegevens zoek je op naam op en niet op index. De prijs van een product, het nummer van een contact, de punten van een speler. Met twee losse lijsten kan dat ook, maar dan kost opzoeken twee stappen en klopt er niets meer zodra één lijst verschuift. In een dictionary zit de waarde vast aan zijn naam. Bij de eindtermen B2 en C3 hoort ook de keuze: wanneer een lijst, wanneer een dictionary? Die keuze komt terug in het exit-ticket (vraag 3) en in opdracht 4.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen schrijven eerst zelf op hun wisbordje hoe je een naam en een cijfer bij elkaar houdt. Daarna krijgt dat een naam.

Vaste woorden in deze les: dictionary, sleutel, waarde, paar. Op de slides is een paar een laatje: op het laatje staat de sleutel, erin zit de waarde. Ik zeg "index" bij een lijst (het woord uit D1.13) en "sleutel" bij een dictionary, en haal die twee nooit door elkaar. Het woord "plek" gebruik ik niet als vakterm.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over opvragen met een index in een lijst, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Laat een cijfer opzoeken in twee lijsten, laat één lijst verschuiven, vraagt om een betere schrijfwijze | Zoekt op, ziet het misgaan, schrijft op het wisbordje hoe het beter kan |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en voordoen | 7 | Laatjes: een dictionary maken en erin opzoeken | Zegt de uitkomst voor de klik |
| 0:16 | Controle 1 | 8 | Wisbordvraag | Schrijft, steekt op |
| 0:18 | Uitleg stap 2 en voordoen | 9 | Laatjes: een waarde veranderen, een paar toevoegen | Voorspelt wat er met de laatjes gebeurt |
| 0:22 | Controle 2 | 10 | Wisbordvraag | Schrijft, steekt op |
| 0:24 | Uitleg stap 3 en voordoen | 11 | Laatjes: een sleutel die niet bestaat, en `in` | Voorspelt op het wisbordje, kijkt dan |
| 0:28 | Controle 3 | 12 | Wisbordvraag | Schrijft, steekt op |
| 0:30 | Begeleide inoefening en controle 4 | 13 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, deels op de computer |
| 0:46 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 8 + 1 + 4 + 2 + 4 + 2 + 4 + 2 + 6 + 10 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is 4 minuten (slide 7, 9 en 11 apart). Na elk stuk volgt een controlemoment.

Loopt de les uit: laat op slide 7 de tweede opzoeking (klik 3 en 4) weg en doe bij de begeleide inoefening 1b klassikaal in plaats van in tweetallen. Scheelt dat niet genoeg, dan kort ik het zelfstandig werken in tot zes minuten; havo maakt dan alleen opdracht 2 en neemt 3a en 3b mee als huiswerk, vwo maakt alleen opdracht 3. Stap 3 (slide 11 en 12) en het exit-ticket sla ik nooit over: zonder `in` lopen de programma's van D1.17 vast op de eerste typfout.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.13. Wat zet dit programma op het scherm?

```python
namen = ["Sam", "Noor", "Daan", "Yara"]
print(namen[2])
```

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op. Dit is een traceervraag: wie hier fout zit, is nog niet klaar om met sleutels te werken.

- Goed antwoord: B (Daan).
- Wie A (Noor) kiest, telt vanaf 1.
- Wie C (Yara) kiest, telt vanaf 0 maar telt één te ver.
- Wie D (een foutmelding) kiest, denkt dat index 2 niet bestaat of dat er een naam tussen de haken hoort.
- Vervolgvraag, mondeling: "Welke index heeft Yara? Hoe weet je dat?" Index 3; je moet de lijst aflopen en tellen. Dat tellen is de eerste van de twee stappen op slide 3.
- Tweede vraag, mondeling, uit S.1 (een eerdere unit): "In de puzzel van de wolf, de geit en de kool schreef je een toestand op, zoals `BWK | G`. Wat staat daar?" De boer, de wolf en de kool staan links van de rivier, de geit rechts. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Een vaste opschrijfwijze waarin je ziet wat bij wat hoort, heb ik straks nodig bij slide 3.

Waar deze les op bouwt, nagelopen in de lessen zelf:

- D1.13: een lijst schrijven met rechte haken, `lijst[index]` lezen en veranderen, de index begint bij 0, `append`, `len`. De woorden daar zijn "index", "element" en "lengte"; die neem ik over. D1.13 behandelt ook de `IndexError` (stap 2 daar). Bij stap 3 verwijs ik ernaar: een `KeyError` is hetzelfde soort fout bij een dictionary.
- D1.14: `for element in lijst:`. Ik gebruik dat alleen in opdracht 5 en 6 (vwo). Het woord `in` kennen de leerlingen uit de `for`-regel. Als vraag met True of False als antwoord is het nieuw (stap 3); alleen wie in D1.15 de extra opdracht 7 (galgje) maakte, heeft het al gezien.
- D1.15: een tekst kun je lezen en niet veranderen, en een tekst heeft methoden die een nieuwe tekst teruggeven (stap 5 daar: `upper()` en `lower()`, met het woord "methode"). Ik gebruik `.lower()` alleen in opdracht 3c, met een geheugensteun erbij. Havo oefent `.lower()` pas in het huiswerk van D1.15 (opdracht 3c daar); daarom is 3c ook hier voor havo huiswerk.
- D1.15 eindigt met de vraag hoe je het telefoonnummer van Sam opzoekt: op naam, niet op nummer. Op slide 5 kom ik daarop terug.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Bewaar een waarde bij zijn eigen naam in plaats van op een index (zelf ontdekt) | Nog geen woorden "dictionary", "sleutel" of "waarde", geen Python |
| 1 | 7 | Een dictionary schrijf je met accolades en paren `sleutel: waarde`; opzoeken doe je met `d[sleutel]` | Nog niets veranderen. Alleen tekst als sleutel |
| 2 | 9 | `d[sleutel] = waarde`: bestaat de sleutel, dan verandert de waarde; bestaat hij niet, dan komt er een paar bij | Geen paar weghalen (`del` staat in opdracht 7) |
| 3 | 11 | Opzoeken met een sleutel die niet bestaat geeft een `KeyError`; met `in` vraag je eerst of de sleutel er is | Geen `.get()`, geen `try` |

**Verbinding:** op slide 7 zet ik `namen[2]` uit D1.13 naast `cijfers["Daan"]`: dezelfde haken, maar een index tegenover een sleutel. Op slide 5 haal ik de vraag uit D1.15 terug: een telefoonnummer zoek je op naam.

**Demo's (slide 3, 9 en 11).** De klas voorspelt eerst op het wisbordje. Op slide 3 let de klas op welk cijfer er na de klik staat en of er een foutmelding komt; op slide 9 op wat er met de laatjes gebeurt; op slide 11 op wat Python doet. Daarna verklaart een leerling het resultaat in eigen woorden: waarom het cijfer van Noor verschijnt, waarom de waarde wordt vervangen, waarom er een `KeyError` komt.

Bewust niet in deze les: met een lus door een dictionary lopen (vwo, opdracht 6; D1.17 heeft het niet nodig, want daar loopt de lus over een lijst), `.keys()`, `.values()` en `.items()`, getallen als sleutel, en hoe een dictionary van binnen zo snel kan zoeken (de hashtabel, B2.6, alleen vwo).

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, voor de eerste klik. Twee lijsten: `namen` en `cijfers`. Op dezelfde index staan de naam en het cijfer van één leerling. Op het wisbordje: "Welk cijfer heeft Daan? En hoeveel stappen kostte het je?" Antwoord: 5.5, in twee stappen.
2. Klik 1 en 2 laten de twee stappen zien: eerst de index zoeken in `namen`, dan met die index naar `cijfers`.
3. Klik 3: Noor gaat van school. Iemand haalt haar naam uit `namen` en vergeet `cijfers`. De namen schuiven op. Op het wisbordje: "Welk cijfer geeft het programma nu voor Daan?" Klik 4: 8.0, het cijfer van Noor. Ik vraag: "Het programma geeft geen foutmelding. Waarom is dat juist erg?"
4. Slide 4. Tweetallen, één minuut, op het wisbordje: "Schrijf deze gegevens zo op papier dat een naam en zijn cijfer nooit uit elkaar raken." Ik zeg niets over Python. Bijna iedereen schrijft naam en cijfer naast elkaar met een streepje, een pijl of een dubbele punt. Twee bordjes laat ik zien. Vragen: "Noor gaat weg. Wat streep je door?" "Hoe zoek je Daan nu op?" Dan de klik: zo ziet het er bij de meesten uit.
5. Slide 5. De ontdekking in één zin: bewaar elke waarde bij zijn eigen naam. Nu pas de woorden: dictionary, sleutel, waarde, paar.

Ik zeg tot slide 5 niets over dictionaries. Vragen die helpen: "Wat hoort bij wat?", "Waar staat dat het cijfer 5.5 van Daan is?" (nergens, alleen de index zegt het).

## Voordoen (hardop denken)

Ik loop de code regel voor regel na en noem de waarden hardop. Haakt een leerling af (de voorspelling klopt niet), dan ga ik een klik terug en doe ik die stap nog eens met de laatjes op het bord.

Op slide 7, 9 en 11 staat dezelfde dictionary `cijfers` als rij laatjes. Op elk laatje staat de sleutel, erin zit de waarde. Eén klik per denkstap.

**Slide 7, 4 minuten: maken en opzoeken.** Bij elke opzoeking stel ik hardop twee vragen: "Welke sleutel staat er tussen de haken?" en "Wat zit er in dat laatje?"

| Klik | Code | Wat ik zeg |
| --- | --- | --- |
| 0 | `cijfers = {"Sam": 6.5, ...}` | "Accolades. Elk paar is een sleutel, een dubbele punt en een waarde. Tussen de paren staan komma's. De sleutel is hier tekst, dus met aanhalingstekens." |
| 1 | `print(cijfers["Daan"])` | "Tussen de rechte haken staat geen index, maar een sleutel. Ik zoek het laatje Daan." |
| 2 | | "In dat laatje zit 5.5. Eén stap, en ik hoef niet te weten waar het laatje staat." |
| 3 | `print(cijfers["Sam"])` | "Voorspel: wat komt er nu op het scherm?" De klas zegt het. |
| 4 | | "Welke sleutel staat er tussen de haken? Sam. Wat zit er in dat laatje? 6.5." |

Na klik 4 leg ik de lijst ernaast: "`namen[2]` zoekt met een index. `cijfers["Daan"]` zoekt met een sleutel. De haken zijn dezelfde, wat ertussen staat is anders."

**Slide 9, 4 minuten: veranderen en toevoegen.** Bij elke toekenning stel ik hardop één vraag: "Bestaat de sleutel al?"

| Klik | Code | Wat ik zeg |
| --- | --- | --- |
| 0 | `cijfers["Daan"] = 6.0` | "Daan heeft een herkansing gemaakt. Voorspel: wat gebeurt er met de laatjes?" |
| 1 | | "Bestaat de sleutel Daan al? Ja." |
| 2 | | "Dan komt de nieuwe waarde in de plaats van de oude. De 5.5 is weg. Net als bij een vakje: wat erin zat, is overschreven." |
| 3 | `cijfers["Tess"] = 7.5` | "Tess is nieuw in de klas. Bestaat de sleutel Tess al? Nee." Eerst laat ik de klas gokken: een fout, of een nieuw laatje? |
| 4 | | "Dan maakt Python een nieuw paar: sleutel Tess, waarde 7.5." |
| 5 | `print(cijfers["Tess"])` | "Opzoeken werkt meteen. Een sleutel komt maar één keer voor. Toekennen is dus: veranderen of toevoegen." |

**Slide 11, 4 minuten: de sleutel bestaat niet.**

| Klik | Code | Wat ik zeg |
| --- | --- | --- |
| 0 | `print(cijfers["Finn"])` | "Finn zit niet in deze klas. Voorspel op je wisbordje: wat doet Python?" |
| 1 | | "Ik zoek het laatje Finn. Sam, Noor, Daan, Yara, Tess. Het is er niet." |
| 2 | | "Python stopt met een KeyError. Ik lees de fout zoals in D1.1: de laatste regel zegt wat er mis is. Key betekent sleutel, en erachter staat welke sleutel hij niet kon vinden. In D1.13 gaf een index die niet bestaat een IndexError. Dit is hetzelfde soort fout, nu bij een sleutel." |
| 3 | `if "Finn" in cijfers:` | "Daarom vraag ik het eerst. Zit de sleutel Finn in cijfers? Het antwoord is True of False, net als bij een vergelijking. Hier: False." |
| 4 | `print("Finn staat er niet in")` | "Dus het blok onder else. Geen fout, en het programma loopt gewoon door." |

Na klik 2 zeg ik het verschil met slide 9 hardop: "Toekennen aan een sleutel die er niet is, mag: dan komt hij erbij. Opzoeken met een sleutel die er niet is, mag niet."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na een vraag wacht ik minstens drie seconden en bij een mondelinge vraag kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, voordat het zelfstandig werken begint. De voorspellingen op slide 3, 4 en 11 zijn geen controlemomenten: daar hoeft het antwoord nog niet goed te zijn.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `prijzen = {"cola": 2.5, "thee": 2.0, "tosti": 3.5}`: wat print `prijzen["thee"]`? | A (2.0) | 1 | Terug naar de laatjes; samen de twee vragen stellen bij `prijzen["tosti"]` |
| 2 | 10 | `speler` krijgt `levens` = 2 en `punten` = 10: hoe ziet hij eruit? | A (3 paren, levens is 2) | 2 | Slide 9, klik 1 tot en met 4 opnieuw |
| 3 | 12 | `if "Daan" in punten:` met een `else`: wat komt er op het scherm? | A (onbekend) | 3 | Het programma regel voor regel naspelen op het bord, met de laatjes erbij |
| 4 | 13 | Werkblad 1c: de uitvoer | `10 11` | 2, 3 | 1c samen op het bord, zelfstandig werken inkorten |

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1.** De dictionary `voorraad` van de kantine. Na elke stap schrijven de leerlingen op hoe de dictionary eruitziet.

- 1a: ik teken de laatjes op het bord en vul in, de klas zegt voor (ik doe, jullie helpen). Bij elke regel de vraag: "Bestaat de sleutel al?"
- 1b: in tweetallen (wij doen). Ik stel de tweetallen samen, met twee rollen: de een schrijft en zegt wat hij doet, de ander denkt mee en let op fouten. Ze wisselen bij 1c. Bij de regel met `appel` staat de dictionary links en rechts van de `=`: eerst rechts uitrekenen (12 - 1), dan bewaren.
- 1c: alleen (jij doet). Daarna op het wisbordje de uitvoer.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (thee): de leerling denkt dat je de sleutel terugkrijgt.
- Moment 1, antwoord C (2.5): de leerling pakt de eerste waarde en kijkt niet naar de sleutel.
- Moment 1, antwoord D (een foutmelding): de leerling verwacht een getal tussen de haken, zoals bij een lijst.
- Moment 2, antwoord B (4 paren, twee keer levens): de leerling denkt dat een toekenning altijd een paar toevoegt. Een sleutel komt maar één keer voor.
- Moment 2, antwoord C (levens is 5): de leerling telt op. Er staat geen plus; de oude waarde verdwijnt.
- Moment 2, antwoord D (een foutmelding): de leerling denkt dat je een sleutel die niet bestaat niet mag toekennen.
- Moment 3, antwoord C (KeyError): de leerling ziet niet dat regel 3 wordt overgeslagen. De vraag met `in` voorkomt de fout juist.
- Moment 3, antwoord B (0): de leerling denkt dat een sleutel die er niet is de waarde 0 heeft.
- Moment 3, antwoord D (Daan): de leerling leest de voorwaarde als een opdracht om Daan te printen.
- Moment 4, "KeyError": de leerling leest `voorraad["peer"] = 10` als een opzoeking. `10 12`: de verandering uit 1b is vergeten. Alleen `10`: de laatste regel is gelezen als deel van het `else`-blok.

Bij moment 2 beschrijft de dictionary voor het eerst één ding (een speler) in plaats van een opzoektabel. Ik benoem dat in één zin: "De sleutels zijn hier de eigenschappen van één speler." D1.17 begint met deze speler.

## Zelfstandig werken

**Slide 14, 10 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders doe ik 1c samen op het bord en kort ik het zelfstandig werken in; wat dan niet lukt, wordt huiswerk.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2, dan 3a en 3b; vwo opdracht 3, dan 5a en 5b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Vijf korte voorspellingen op papier, met een `KeyError` door een hoofdletter | in de les | overslaan |
| 3a, 3b | synthese | De kantine: een prijs opzoeken met `input`, met `in` ervoor; een product toevoegen | in de les | in de les |
| 3c | synthese | Het totaal uitrekenen; hoofdletters opvangen | huiswerk | in de les als er tijd is, anders huiswerk |
| 4 | verdieping | Lijst of dictionary kiezen bij zes situaties | huiswerk | huiswerk |
| 5a, 5b | verdieping | Stemmen tellen met een dictionary: met de hand, dan op de computer | extra | in de les |
| 5c | verdieping | Waarom de `if` met `in` nodig is | extra | huiswerk |
| 6 | verdieping | Met `for` door een dictionary lopen: gemiddelde en hoogste (de recepten van D1.14) | overslaan | huiswerk |
| 7 | synthese | Een overhoorprogramma | extra | extra |

Wie bij moment 3 of 4 fout had, werkt de eerste minuten met mij aan de makkelijkste opdracht (havo 2a, vwo 3a) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3a vraag ik "Wat is je volgende stap?", bij 3b en 5 "Hoe controleer je dat?".

Wat de leerling in tien minuten doet. Havo: vijf voorspellingen op papier (4 minuten), daarna 3a en 3b op de computer: twee regels overtypen, vier regels schrijven, twee keer testen, twee regels toevoegen (6 minuten). Vwo: 3a en 3b (5 minuten), daarna 5a met de hand en 5b overtypen en uitvoeren (5 minuten).

Huiswerk havo: 3c en 4, ongeveer 20 minuten (3c op de computer, 4 op papier). Huiswerk vwo: 4, 5c en 6, ongeveer 25 minuten (6 op de computer), plus 3c als die in de les niet af is. Wat van de eigen route in de les niet af is, komt erbij.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: ronde haken in plaats van rechte (`prijzen("thee")`), de aanhalingstekens om de sleutel vergeten (Python zoekt dan een variabele `thee`: een `NameError`), en een hoofdletter die niet klopt. Bij opdracht 3a zetten leerlingen de opzoeking soms vóór de `if`; dan komt de `KeyError` toch.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Op de slide staat `punten = {"Sam": 3, "Noor": 5}`, daarna `punten["Sam"] = 4` en `punten["Daan"] = 1`.

1. Hoe ziet `punten` er nu uit? (doel 1 en 2, antwoord: `{"Sam": 4, "Noor": 5, "Daan": 1}`)
2. `punten["Yara"]` opzoeken: wat gaat er mis, en hoe voorkom je dat? (doel 3)
3. De prijs per product: lijst of dictionary? (eindtermen B2 en C3, antwoord: een dictionary, want je zoekt op de naam van het product)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, twee keer Sam … %, anders … %. Vraag 2: `KeyError` met `in` … %, alleen `KeyError` … %, anders … %. Vraag 3: dictionary … %, lijst … %. Is minder dan 80% goed bij vraag 1, dan teken ik aan het begin van D1.17 bij de ophaalvraag de laatjes op het bord. Dat staat ook in de notities bij de titelslide van D1.17.

Slide 16 is de vooruitblik: bij een naam hoort nu één waarde. Wat als je van elke leerling ook de klas wilt weten?

## Differentiatie havo/vwo

- **Havo:** een dictionary lezen, veranderen en aanvullen, en een `KeyError` voorkomen. Opdracht 2 (voorspellen op papier) hoort bij de basis, daarna een klein programma dat een prijs opzoekt (opdracht 3).
- **Vwo:** slaat de voorspelopdracht over en gebruikt de dictionary als gereedschap: tellen hoe vaak iets voorkomt (opdracht 5) en met een lus door een dictionary lopen om een gemiddelde en een hoogste waarde te vinden (opdracht 6). De lus over een dictionary is voor havo geen leerstof in deze unit.
- **Sneller klaar (beide):** opdracht 7, een overhoorprogramma met `while`, waarin de gebruiker zelf woorden toevoegt.
- **Meer steun nodig:** bij opdracht 2 en 3 eerst de laatjes tekenen, en bij elke regel de vraag van slide 9 stellen: "Bestaat de sleutel al?"

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Dictionary | dictionary | Een verzameling paren die je opzoekt met een sleutel | `{"Sam": 6.5, "Noor": 8.0}` | Een lijst, die zoek je op met een index |
| Sleutel | sleutel | Het label waarmee je een waarde opzoekt, en dat maar één keer voorkomt | `"Daan"` in `cijfers["Daan"]` | Een index zoals `2` |
| Waarde | waarde | Wat bij een sleutel hoort en wat je terugkrijgt als je opzoekt | `5.5` bij de sleutel `"Daan"` | De sleutel zelf |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een dictionary heeft indexen, net als een lijst | Schrijft `cijfers[0]`; antwoord D bij moment 1 | Op slide 7 `namen[2]` naast `cijfers["Daan"]` zetten | Slide 7: op het laatje staat een sleutel, geen nummer. Opdracht 2e | Hypothese |
| Je krijgt de sleutel terug in plaats van de waarde | Antwoord B bij moment 1 | Bij elke opzoeking dezelfde twee vragen stellen | De twee vragen: "Welke sleutel?" "Wat zit erin?" | Hypothese |
| Een toekenning voegt altijd een paar toe | Antwoord B bij moment 2; twee keer Sam bij het exit-ticket | Op slide 9 elke toekenning beginnen met "Bestaat de sleutel al?" | Slide 9, klik 1 en 2: "Bestaat de sleutel al?" | Hypothese |
| Een sleutel die er niet is, heeft de waarde 0 of niets | Antwoord B bij moment 3; voorspelling op slide 11 | Eerst laten voorspellen (slide 11, klik 0) | Slide 11, klik 2: Python stopt met een `KeyError` | Hypothese |
| Opzoeken maakt een sleutel aan, net als toekennen | Voorspelt een nieuw laatje op slide 11 | Het verschil tussen toekennen en opzoeken hardop zeggen | Het verschil nog eens zeggen: toekennen mag, opzoeken niet | Hypothese |
| `in` kijkt ook naar de waarden | Antwoord "ja" bij opdracht 2d | Bij `in` steeds zeggen dat het om sleutels gaat | `in` vraagt: is dit een sleutel? Laatjes: je leest de labels, je kijkt niet in elk laatje | Hypothese |
| Hoofdletters maken niet uit | `KeyError: 'belgië'` bij opdracht 2c; "Cola" bij opdracht 3 | Opdracht 2c vooraf laten voorspellen | Een sleutel moet teken voor teken gelijk zijn. Opdracht 3c | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.16` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3, 5b, 6 en 7. Opdracht 1, 2, 4 en 5a zijn op papier.
- De foutmeldingen op slide 11 en in de antwoorden zijn die van Python 3.11 en nieuwer (nagelopen met Python 3.13). De laatste regel, `KeyError: 'Finn'`, is in elke versie van Python 3 gelijk. Vanaf 3.11 staat er in de melding ook een regel met `~` en `^` onder het stuk code waar het misging; in 3.10 en ouder ontbreekt die regel. De `NameError` bij een sleutel zonder aanhalingstekens heeft vanaf 3.10 soms een suggestie erachter ("Did you mean ...?").
- Python laat tekst in een geprinte dictionary zien met enkele aanhalingstekens: `{'Sam': 6.5}`. Dat betekent hetzelfde als dubbele. Het werkblad zegt dit ook.
- Slide 3 gebruikt het eigen onderdeel `TweeLijsten` (twee lijsten die verschuiven), slide 7, 9 en 11 het eigen onderdeel `Ladekast` (een dictionary als rij laatjes, met de code van de stap, de uitvoer en de hardop-denkzin). Beide hangen alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. Doel van de hulpmiddelen: `TweeLijsten` laat zien waarom een naam en zijn cijfer bij elkaar moeten horen (de ontdekking vóór doel 1); `Ladekast` dient doel 1 (slide 7), doel 2 (slide 9) en doel 3 (slide 11).
