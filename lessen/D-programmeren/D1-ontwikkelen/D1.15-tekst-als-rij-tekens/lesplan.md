# Lesplan D1.15: Tekst als rij tekens

| | |
| --- | --- |
| **Code** | D1.15 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: tekst teken voor teken verwerken), C3 (gegevens representeren: een tekst is een rij tekens met een index) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.14 Door een lijst lopen |
| **Volgende les** | D1.16 Dictionaries: opzoeken op naam |
| **Voorkennis** | tekst tussen aanhalingstekens, het type `str`, tekst aan tekst plakken met `+`, `int()` (D1.1, D1.3); een lijst met een index vanaf 0, `len()`, de laatste index is `len - 1`, een element veranderen, de `IndexError` (D1.13); `append()` aanroepen met een punt achter de lijst (D1.13); door een lijst lopen met `for`, tellen met een `if` in de lus, een vakje vóór de lus klaarzetten (D1.14); een totaal opbouwen met `totaal = totaal + i` (D1.8); `if`, `elif`, `else` (D1.5, D1.6); een `TypeError` lezen (D1.3) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een teken uit een tekst met een index **opvragen** en de lengte bepalen met `len()` (toepassen). Je laat het zien door `stad[1]` en `len(stad)` te noemen (exit-ticket vraag 1);
2. met een lus over een tekst tekens tellen en teken voor teken een nieuwe tekst **opbouwen** (toepassen). Je laat het zien door de `for`-lus met de hand uit te voeren in een spoortabel (opdracht 1) en de uitvoer van een opbouwprogramma te noemen (moment 2, exit-ticket vraag 2);
3. **uitleggen** dat je een tekst wel kunt lezen en niet kunt veranderen, wat de `TypeError` zegt en hoe het wel moet: een nieuwe tekst maken, door hem zelf op te bouwen of met een methode als `.lower()` of `.upper()`, waarvan je de uitkomst bewaart (begrijpen). Je laat het zien door op te schrijven wat `woord[0] = "b"` doet en hoe je van kaas baas maakt (exit-ticket vraag 3).

Waarom dit ertoe doet: bijna alles wat een gebruiker intypt, is tekst. Een naam, een wachtwoord, een zoekopdracht, een bericht. Wil je controleren of een wachtwoord een cijfer bevat, een woord omdraaien of bij galgje streepjes tonen, dan moet je bij de losse tekens kunnen. En wie weet dat een tekst een rij tekens is, snapt later waarom een tekst in het geheugen een rij getallen is (C4.4).

De doelen komen op slide 5, na het spel. Dat is een bewuste keuze: de leerlingen zien eerst zelf dat een woord een rij vakjes met een nummer is, net als een lijst. Daarna krijgt dat een naam. De slide toont per doel het werkwoord en het criterium.

Woorden in deze les: **tekst** (zoals sinds D1.1; het Engelse woord string noem ik één keer, bij het type `str`), **teken** (één letter, cijfer, leesteken of spatie), **index** en **lengte** zoals in D1.13, **lege tekst** (`""`), **opbouwen** voor het teken voor teken maken van een nieuwe tekst, en **methode** voor iets wat je met een punt achter een waarde aanroept (`naam.lower()`). Het meervoud is methoden, zoals in D1.16 en D1.18. Bij `append` in D1.13 is dat woord nog niet gevallen; ik zeg er hier bij dat `append` er ook een is.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over tellen in een lijst, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4 | Speelt galgje met de klas, laat zien hoe de computer zoekt, vraagt wat ze herkennen | Raadt letters, voorspelt hoeveel vakjes de computer bekijkt, zegt de regel |
| 0:10 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 6 | Laat vier expressies voorspellen | Schrijft elke voorspelling op het wisbordje |
| 0:14 | Controle 1 | 7 | Wisbordvraag | Schrijft, steekt op |
| 0:16 | Uitleg stap 2 en voordoen | 8 | Speelt de computer: tekens tellen | Zegt mee: "Is dat een a?" |
| 0:20 | Uitleg stap 3 | 9 | Laat voorspellen, toont de `TypeError` | Voorspelt, leest de melding mee |
| 0:22 | Uitleg stap 4 en voordoen | 10 | Speelt de computer: een nieuwe tekst opbouwen | Zegt mee wat erachter geplakt wordt |
| 0:26 | Controle 2 | 11 | Wisbordvraag | Schrijft, steekt op |
| 0:28 | Uitleg stap 5 | 12 | Laat voorspellen wat `upper()` en `lower()` geven en wat er daarna in `naam` zit | Schrijft elke voorspelling op het wisbordje |
| 0:30 | Controle 3 | 13 | Wisbordvraag | Schrijft, steekt op |
| 0:32 | Begeleide inoefening en controle 4 | 14 | 1a op het bord, daarna loslaten | Werkblad opdracht 1: spoortabellen |
| 0:37 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, deels op de computer |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 7 + 1 + 3 + 2 + 4 + 2 + 4 + 2 + 2 + 2 + 5 + 9 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 8 of slide 10: 4 minuten, waarin de klas meezegt.

Dit is een volle les: vijf stappen in zeventien minuten. Het past doordat stap 1 en 2 overdracht zijn (de rechte haken, `len` en de `for`-lus werken op een tekst zoals op een lijst) en doordat stap 5 klein is: twee methoden, één regel om te onthouden.

Loopt de les uit: eerst kort ik het spel in tot één ronde (ik zet "Toon hoe de computer zoekt" dan halverwege de eerste ronde aan; dat scheelt twee minuten). Is dat niet genoeg, dan vervalt opdracht 1b uit de begeleide inoefening (scheelt twee minuten; vwo maakt hem thuis voor opdracht 4b). Stap 3 tot en met 5 (slide 9, 10 en 12), controle 2 en 3 en het exit-ticket sla ik nooit over: het opbouwen van een nieuwe tekst is de kern van de les, en D1.16 en D1.18 rekenen erop dat de leerlingen weten dat een methode een nieuwe tekst teruggeeft.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.14: een lus over `[6, 3, 8, 5]` die telt hoeveel cijfers kleiner zijn dan 6. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (2). Alleen de 3 en de 5; de 6 zelf is niet kleiner dan 6.
- Wie B (3) kiest, telt de 6 mee.
- Wie C (8) kiest, telt de elementen op (3 + 5) in plaats van steeds 1: tellen en optellen door elkaar.
- Wie D (4) kiest, telt alle rondes en leest de `if` niet.

Bij veel fouten, of als het exit-ticket van D1.14 op vraag 1 tegenviel: ik speel het programma regel voor regel na op het bord, met een spoortabel (kolommen `cijfer`, telt mee? en `aantal`).

Tweede vraag, mondeling, uit S.1: "In S.1 schreef je de toestand van de puzzel als tekst, zoals `WK | BG`. Hoeveel tekens telt die tekst, de spaties en het streepje meegeteld?" Zeven. Wie vijf zegt, telt alleen de letters: ik vraag of een spatie ook een teken is. Dat komt vandaag terug bij `len`.

Ik haal dit op omdat stap 2 en stap 4 hetzelfde recept gebruiken: één keer langs, met een vakje om te onthouden. Mijn brugzin: "Dit recept gebruik je vandaag opnieuw. Op iets wat geen lijst is."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een woord is een rij vakjes met in elk vakje één teken, en de computer vindt een letter door alle vakjes langs te gaan (zelf ontdekt) | Nog geen code |
| 1 | 6 | De rechte haken en `len()` van een lijst werken ook op een tekst; een spatie is ook een teken | Geen stukken uit een tekst (vwo, opdracht 5), geen negatieve indexen |
| 2 | 8 | Een `for`-lus loopt door een tekst: de lusvariabele krijgt elke ronde het volgende teken | Hoofdletters en kleine letters gelijktrekken komt pas in stap 5; geen `.count()` |
| 3 | 9 | Een tekst kun je lezen en niet veranderen: `woord[0] = "b"` geeft een `TypeError` | Het woord "immutable" niet; geen uitleg waarom Python dit zo doet |
| 4 | 10 | Een nieuwe tekst opbouwen: begin met een lege tekst en plak er elke ronde iets achter | Nog geen methoden |
| 5 | 12 | Een tekst heeft methoden: je roept ze aan met een punt, en ze geven een nieuwe tekst terug (`upper()` en `lower()`) | Geen `.replace()`, `.strip()`, `.split()`, `.count()` of `.join()` |

**Verbinding:** op slide 4 en 6 koppel ik de tekst aan de lijst van D1.13 (dezelfde rechte haken, dezelfde index, dezelfde `len`), en op slide 10 koppel ik `beeld = beeld + teken` aan `totaal = totaal + i` uit D1.8.

Bewust niet in deze les: de andere methoden van tekst (`replace`, `strip`, `split`, `count`). Die nemen het werk van vandaag over, en wie eerst het recept kent, snapt later wat ze doen. Ik laat alleen `upper()` en `lower()` zien, na het zelf opbouwen, zodat de leerlingen weten hoe een methode werkt: een punt, en er komt een nieuwe tekst terug. D1.16 gebruikt `.lower()` en D1.18 bouwt hierop verder met `strip()`. Ook niet: hoe een teken in het geheugen staat (C4.4), en het woord `in` om te vragen of een teken in een tekst zit. Dat laatste staat alleen in de extra opdracht 7, met uitleg erbij.

**Ontdekken (slide 3 en 4, 7 minuten).**

1. Slide 3, ronde 1 (3 minuten). Galgje met het woord banaan. Leerlingen noemen om de beurt een letter, ik klik hem aan. Zodra de a valt en op drie plekken verschijnt, stop ik.
2. Iedereen voorspelt op het wisbordje: "Het woord heeft zes vakjes. Iemand raadt de a. Hoeveel vakjes moet de computer bekijken om alle a's te vinden?" Ik verwacht 3 en 6. Ik zeg nog niet wat goed is. We raden het woord af.
3. Ronde 2 (2 minuten, twee of drie letters is genoeg). Ik klik "Nieuw woord" en zet "Toon hoe de computer zoekt" aan. Bij elke letter loopt er nu een wijzer langs alle vakjes, en onder de vakjes staan nummers. De klas let op de wijzer en de teller, en een leerling verklaart hoeveel vakjes de computer bekijkt. Ik vraag: "Wat doet de computer bij elk vakje?" (vergelijken) "Slaat hij vakjes over?" (nee, ook niet na een treffer: er kan er nog een komen). De teller "Vakjes bekeken" beantwoordt de vraag van het wisbordje: bij elke letter alle vakjes.
4. De vragen waar het om gaat (1 minuut): "Hoe wijst de computer een vakje aan?" Met het nummer eronder. "Waar begint dat nummer?" Bij 0. "Waar heb je dit eerder gezien?" Bij een lijst. Een leerling zegt het in één zin.
5. Slide 4 (1 minuut). De zin van de klas: een tekst is een rij tekens, en elk teken heeft een index. Nu de namen: teken, en het Engelse woord string bij het type `str`.

Ik zeg tot slide 4 niets over indexen of lijsten; de nummers onder de vakjes moeten de leerlingen zelf herkennen.

## Voordoen (hardop denken)

Bij alle code in deze les loop ik de code regel voor regel na en zeg ik de waarden hardop: welk teken aan de beurt is en wat er in het vakje zit. Haakt een leerling af (hij kan niet zeggen wat er in `teken` zit), dan ga ik terug naar de vakjes met de index eronder op slide 8 en laat ik hem bij de volgende klik het teken voorzeggen.

**Slide 6, 3 minuten.** Geen voordoen: de klas doet het. Vier expressies voor `woord = "banaan"`. Per rij schrijft iedereen de voorspelling op het wisbordje, bordjes omhoog, dan de klik. Wat ik erbij zeg:

- `woord[0]`: "Nul stappen vanaf het begin: b."
- `woord[3]`: "b is 0, a is 1, n is 2, a is 3."
- `len(woord)`: "Zes tekens."
- `woord[len(woord) - 1]`: "De lengte is 6, min 1 is 5. Het laatste teken: n. En `woord[6]`? Een IndexError, net als bij een lijst."

**Slide 8, 4 minuten.** De tekst als rij vakjes, met de index eronder. Ik speel de computer, per teken één klik. Mijn vaste vraag: "Is dat een a?"

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "Een tekst van zes tekens. Ik teken hem zoals een lijst: een rij vakjes, de index eronder." |
| 2 | 2 | "Mijn wisbordje: `aantal` begint op 0." |
| 3 | 4 | "`for teken in woord`: voor elk teken in het woord. Het eerste teken is b. In het vakje `teken` zit nu een tekst van één teken lang. Is dat een a? Nee." |
| 4 | 5 | "Het volgende teken: a. Is dat een a? Ja. `aantal` wordt 1." |
| 5 | 4 | "n. Is dat een a? Nee." |
| 6 | 5 | "a. Ja. `aantal` wordt 2." |
| 7 | 5 | "a. Ja. `aantal` wordt 3." |
| 8 | 4 | "n. Nee. Dit was het laatste teken." |
| 9 | 6 | "De tekens zijn op. Drie a's. En kijk: de computer heeft alle zes de vakjes bekeken. Dat was de vraag van het spel." |

Vanaf klik 5 zegt de klas de vraag en het antwoord mee. Na klik 9 wijs ik op regel 4: "`teken == "a"`, met aanhalingstekens. Zonder zoekt Python een variabele die a heet, en krijg je een NameError." Daarna één vraag aan een leerling met een beurt: "En bij de tekst kop of munt, hoeveel rondes maakt de lus?" Elf, want de twee spaties zijn ook tekens.

**Slide 9, 2 minuten.** Eerst voorspellen, hardop: "Bij een lijst mocht dit. Wat print dit programma?" De meesten zeggen baas. De klas let op de melding, en een leerling verklaart wat er niet kan. Klik. Mijn zinnen: "Een TypeError op regel 2. Ik lees van achter naar voren. Item assignment: een toekenning aan één vakje. Does not support: dat kan niet. 'str' object: bij een tekst. Een tekst kun je lezen, niet veranderen." Dan het onderscheid: "`naam = "Sam"` en daarna `naam = "Noor"` mag wel. Dan krijgt het vakje `naam` een heel nieuwe tekst. Wat niet kan, is in een bestaande tekst één teken vervangen." En de brug: "Hoe maak je dan baas van kaas? Je bouwt een nieuwe tekst."

**Slide 10, 4 minuten.** Zo maakt galgje het rijtje met streepjes. Ik speel de computer, per teken één klik. Mijn twee vaste vragen: "Is dat de geraden letter?" en "Wat plak ik erachter?"

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "Het geheime woord." |
| 2 | 2 | "De letter die geraden is." |
| 3 | 3 | "Twee aanhalingstekens met niets ertussen: een lege tekst. Dit is voor tekst wat 0 is voor een totaal. Hier bouw ik de nieuwe tekst in op." |
| 4 | 8 | "Het eerste teken: k. Is dat de geraden letter? Nee. Wat plak ik erachter? Een streepje. Eerst rechts: de lege tekst plus een streepje. Dan links: dat gaat in `beeld`." |
| 5 | 6 | "a. Is dat de geraden letter? Ja. Wat plak ik erachter? Het teken zelf. Eerst rechts: streepje plus a. In `beeld` zit nu streepje a." |
| 6 | 6 | "a. Ja. Het teken erachter." |
| 7 | 8 | "s. Nee. Een streepje erachter." |
| 8 | 9 | "De tekens zijn op. In `beeld` zit een nieuwe tekst van vier tekens. En kijk naar `woord`: daar staat nog steeds kaas. Ik heb niets veranderd, ik heb iets nieuws gemaakt." |

Vanaf klik 5 zegt de klas mee. Na klik 8 de link met D1.8: "`beeld = beeld + teken` is `totaal = totaal + i` met tekst. Eerst rechts plakken, dan links bewaren."

**Slide 12, 2 minuten.** Geen voordoen: de klas voorspelt, per rij op het wisbordje, voor `naam = "Sam"`. Wat ik erbij zeg:

- Vooraf: "Bij een lijst schreef je `scores.append(12)`: eerst de lijst, dan een punt, dan wat hij moet doen. Zoiets heet een methode. Een tekst heeft ze ook."
- `naam.upper()`: "Upper is Engels voor hoofdletter. SAM."
- `naam.lower()`: "Lower: kleine letters. sam."
- `naam`: "Ik heb net upper en lower aangeroepen. Wat zit er nu in `naam`?" Klik: Sam. "Een tekst kun je niet veranderen. Een methode kan dat ook niet. Hij doet wat jullie net zelf deden: door de tekst lopen en een nieuwe opbouwen. Die nieuwe tekst geeft hij terug."
- "Wil ik de nieuwe tekst houden, dan bewaar ik hem: `klein = naam.lower()`. Of ik stop hem in hetzelfde vakje: `naam = naam.lower()`. Dat mag, want dan krijgt het vakje een heel nieuwe tekst."
- Het verschil met `append`, alleen als iemand ernaar vraagt of als de klas het aankan: `append` verandert de lijst en geeft niets terug; een methode van een tekst verandert niets en geeft iets terug.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje; een tweede leerling herhaalt een goed antwoord in eigen woorden. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken. De voorspelling bij galgje (slide 3) telt niet mee: die komt vóór de uitleg. De voorspellingen op slide 6 en 12 zijn de uitleg van stap 1 en stap 5 zelf; de controle daarvan is moment 1 en moment 3.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | `naam = "Noor Bakker"`: wat print `len(naam)`? | B (11) | 1 | De naam op het bord in vakjes schrijven, met de indexen eronder |
| 2 | 11 | `nieuw = nieuw + teken + "!"` voor elk teken van `"hoi"`: wat wordt er geprint? | A (h!o!i!) | 1, 2 | Spoortabel op het bord met de kolommen `teken` en `nieuw` |
| 3 | 13 | `naam = "Sam"`, dan `naam.upper()` op een eigen regel: wat print `print(naam)`? | B (Sam) | 3 | Terug naar slide 12, rij 3; op het bord het vakje `naam` met Sam, en los daarnaast de nieuwe tekst SAM die nergens in gaat |
| 4 | 14 | Werkblad 1c: de uitvoer | `_pp__` | 2 | 1c samen op het bord, zelfstandig werken inkorten |

Doel 3 (een tekst kun je niet veranderen, je maakt een nieuwe) komt in stap 3 en stap 5 aan bod. Moment 3 controleert het voor de methoden, vraag 3 van het exit-ticket voor de `TypeError`. Tijdens het zelfstandig werken zie ik het ook bij opdracht 3b: wie daar `naam[i] = "_"` probeert, loopt tegen de `TypeError` aan. Het tellen uit stap 2 heeft geen eigen wisbordvraag: het is het recept van de ophaalvraag, de klas zegt het op slide 8 hardop mee en opdracht 3a oefent het.

**Begeleide inoefening (slide 14, 5 minuten), werkblad opdracht 1.** Drie spoortabellen, per ronde één regel.

- 1a: ik vul de tabel op het bord in, de klas zegt voor (ik doe, jullie helpen). Na elk teken een streepje.
- 1b: in tweetallen (wij doen). Het teken komt nu vóór wat er al was; het woord komt er achterstevoren uit.
- 1c: alleen (jij doet). Galgje met appel en de letter p. Daarna op het wisbordje de uitvoer.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (10): de spatie is niet meegeteld. Dit is de fout die deze vraag moet vangen. Antwoord C (2): de leerling telt woorden. Antwoord D (12): te ver geteld, of de aanhalingstekens deels meegerekend.
- Moment 2, antwoord B (hoi!): het uitroepteken één keer geplakt, alsof het na de lus staat. Antwoord C (i!): de leerling denkt dat `nieuw` elke ronde opnieuw begint. Antwoord D (!!!): het teken zelf vergeten.
- Moment 3, antwoord A (SAM): de leerling denkt dat de methode de tekst zelf verandert, zoals `append` een lijst verandert. Dit is de fout die deze vraag moet vangen. Antwoord C (sam): dezelfde fout, en `upper` en `lower` verwisseld. Antwoord D (een TypeError): de leerling heeft onthouden dat veranderen niet mag en denkt dat de methode daarom een fout geeft.
- Moment 4, `_p___`: gestopt na de eerste treffer. `pp`: de `else` vergeten. `appel`: de leerling denkt dat het woord zelf geprint wordt. `__pp_` of iets dergelijks: verteld bij de index.

## Zelfstandig werken

**Slide 15, 9 minuten.** Begin pas als moment 4 goed ging. Anders doe ik 1c samen op het bord en maakt iedereen daarna opdracht 2; opdracht 3 wordt dan huiswerk.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3a; vwo opdracht 3, daarna 4a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Acht keer voorspellen: index, `len`, de spatie, een `IndexError`. Op papier | in de les | overslaan |
| 3a | vastzetting | Tellen hoe vaak een letter in een zin voorkomt | in de les | in de les |
| 3b | verdieping | Spaties vervangen door een laag streepje | huiswerk | in de les |
| 3c | verdieping | Het tellen van 3a verbeteren met `.lower()` | huiswerk | in de les |
| 4a | verdieping | De cijfers van een getal optellen | huiswerk | in de les als opdracht 3 af is, anders huiswerk |
| 4b | verdieping | Een woord omkeren en testen of het een palindroom is | extra | huiswerk |
| 5 | verdieping | Een stuk uit een tekst: `woord[0:3]` | extra | huiswerk |
| 6 | synthese | Geheimtaal: letters vervangen door cijfers | huiswerk | huiswerk |
| 7 | synthese | Galgje, het hele spel | extra | extra |

Wat de leerling in negen minuten doet: havo acht korte voorspellingen op papier (4 minuten) en opdracht 3a op de computer: twee regels overtypen en het telrecept van slide 8 eronder schrijven (5 minuten). Vwo: opdracht 3a en 3b (6 minuten) en 3c (2 tot 3 minuten: twee regels erbij in het programma van 3a); wie dan nog tijd heeft, begint aan 4a.

Huiswerk havo: opdracht 3b, 3c, 4a en 6, ongeveer 30 minuten (op de computer). Huiswerk vwo: opdracht 4b, 5 en 6, en 4a als die niet af is, ongeveer 30 minuten. Wat van de eigen route in de les niet af is, komt erbij.

Wie bij moment 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 2 en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3a vraag ik "Hoe controleer je dat?", bij 3b en 4 "Wat is je volgende stap?". Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: de lege tekst in de lus zetten (dan blijft alleen het laatste teken over), `teken == a` zonder aanhalingstekens (een `NameError`), bij 3b een teken proberen te veranderen in plaats van een nieuwe tekst op te bouwen, en bij 3c `zin.lower()` op een eigen regel zetten zonder de uitkomst te bewaren. Bij de derde vraag ik: "Welke melding kreeg je? Wat zei slide 9?" Bij de vierde: "Waar is de nieuwe tekst gebleven?"

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. `stad = "Zwolle"`. Wat is `stad[1]`? En `len(stad)`? (doel 1; antwoord: w en 6)
2. Wat print het programma op de slide? Voor elk teken van `"pen"`: `uit = uit + teken + teken`. (doel 2; antwoord: ppeenn)
3. Yara typt `woord[0] = "b"` om van kaas baas te maken. Wat gebeurt er? Hoe moet het wel? (doel 3; antwoord: een `TypeError`, want een tekst kun je niet veranderen; je maakt een nieuwe tekst, bijvoorbeeld door hem op te bouwen)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: w en 6 … %, anders … %. Vraag 2: `ppeenn` … %, `pen` … %, `nn` … %, anders … %. Vraag 3: `TypeError` met een nieuwe tekst … %, alleen `TypeError` … %, anders … %. Is minder dan 80% goed bij vraag 2, dan heeft die groep het opbouwen nog niet. Aan het begin van D1.16 doe ik daar niets extra's voor, want ik reken niet op tijd daar. Die leerlingen krijgen opdracht 1 van het werkblad opnieuw mee, met een lege spoortabel, en ik kijk bij het huiswerk eerst naar hun opdracht 6.

Slide 17 is de vooruitblik: in een lijst en in een tekst vind je iets met een nummer. Wat als je wilt zoeken op naam?

## Differentiatie havo/vwo

- **Havo:** tekens opvragen, tellen met een lus en een nieuwe tekst opbouwen naar het voorbeeld van slide 10 (opdracht 2 en 3a, vastzetting). Opdracht 2 (voorspellen op papier) hoort bij de basis. Het opbouwen wordt thuis geoefend in 3b en 6, `.lower()` in 3c.
- **Vwo:** slaat de voorspelopdracht over en doet het opbouwen en `.lower()` al in de les. In het huiswerk komt erbij: een woord omkeren en vergelijken met het origineel (4b), en in opdracht 5 (verdieping) zelf de regel vinden voor een stuk uit een tekst (`woord[3:7]`), met de link naar `range`: ook hier doet de stop niet mee.
- **Sneller klaar (beide):** opdracht 7, het hele spel galgje. Daar komen deze les (het beeld opbouwen), D1.13 (een lijst met geraden letters) en D1.7 (doorgaan tot het woord geraden is) samen.
- **Meer steun nodig:** bij opdracht 2 het woord eerst in vakjes schrijven met de indexen eronder. Bij opdracht 3 het programma van slide 8 (staat op het werkblad) ernaast leggen en alleen aanpassen wat anders moet.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Eén letter, cijfer, leesteken of spatie | teken | Eén plek in een tekst, met een eigen index | de `a` in `"banaan"`, of een spatie | het hele woord |
| Een tekst zonder tekens | lege tekst | Een tekst van lengte 0, het beginpunt bij het opbouwen | `""` | een spatie `" "` |
| Teken voor teken een nieuwe tekst maken | opbouwen | Beginnen met een lege tekst en er elke ronde iets achter plakken | `beeld = beeld + teken` | `woord[0] = "b"` |
| Iets wat je met een punt achter een waarde aanroept | methode | Een functie die bij een waarde hoort en een nieuwe tekst teruggeeft | `naam.lower()` | `len(naam)` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een spatie telt niet mee | Antwoord A bij moment 1 | Bij slide 6 de spatie als eigen vakje tekenen | De tekst in vakjes schrijven: de spatie krijgt een eigen vakje met een eigen index | Hypothese |
| Een tekst kun je veranderen zoals een lijst | Voorspelt "baas" op slide 9; `naam[i] = "_"` bij opdracht 3b | Slide 9 eerst laten voorspellen | Slide 9: de `TypeError`. Een tekst lees je, een nieuwe bouw je op | Hypothese |
| Een variabele met tekst kan nooit een andere waarde krijgen | Leerling durft `beeld = beeld + teken` niet te schrijven na slide 9 | Bij slide 9 het onderscheid zeggen tussen een nieuwe tekst in het vakje en een teken vervangen | Het onderscheid van slide 9: het vakje krijgt een nieuwe tekst, de oude tekst wordt niet aangepast | Hypothese |
| De lege tekst hoort in de lus | Uitvoer is alleen het laatste teken; antwoord C bij moment 2 | Bij slide 10 de lege tekst als de 0 van een totaal benoemen | Slide 10, klik 3: de lege tekst is de 0 van een totaal, één keer, vóór de lus | Hypothese |
| Een methode verandert de tekst zelf | Antwoord A bij moment 3; `zin.lower()` op een eigen regel bij opdracht 3c | Bij slide 12 eerst laten voorspellen wat er in `naam` zit | Slide 12, rij 3: in `naam` zit nog steeds Sam. De nieuwe tekst moet je bewaren of meteen gebruiken | Hypothese |
| `teken == a` vergelijkt met de letter a | `NameError: name 'a' is not defined` | Bij slide 8 zeggen dat de letter aanhalingstekens heeft | Zonder aanhalingstekens is `a` een naam van een variabele (D1.2) | Hypothese |
| Het cijfer `"2"` is het getal 2 | `TypeError` bij opdracht 4a, of de uitkomst `2025` | Bij opdracht 4a vragen wat het type van een teken is | D1.3: tekst en getal zijn verschillende types. `int(teken)` maakt van één teken een getal | Hypothese |
| De computer weet meteen waar een letter staat | Schrijft 3 bij de voorspelling van galgje | Eerst laten voorspellen bij slide 3 | Slide 3 met "Toon hoe de computer zoekt": de wijzer gaat langs elk vakje | Hypothese |

Deze misconcepties worden getoetst bij moment 1 tot en met 3 en in het exit-ticket (misconceptie 3 en 6 komen bij het zelfstandig werken terug).

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.15` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Doel: iedereen antwoordt tegelijk bij elk controlemoment (doel 1 tot en met 3).
- Naamstokjes voor de willekeurige beurt.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3 tot en met 7. Opdracht 1 en 2 zijn op papier.
- De foutmelding op slide 9 (`TypeError: 'str' object does not support item assignment`) is in elke versie van Python 3 gelijk; dat geldt ook voor `IndexError: string index out of range` en de `NameError` in de antwoorden. Vanaf Python 3.11 staat er in het venster boven de melding een extra regel met tekens (`~` en `^`) onder het stuk code waar het misging; in 3.10 en ouder ontbreekt die regel. De `TypeError` van opdracht 4a (`unsupported operand type(s) for +: 'int' and 'str'`) is ook in elke versie gelijk. Nagelopen met Python 3.13.
- Slide 3 gebruikt het onderdeel `Galgje` uit `components/` (doel: de klas ontdekt dat een woord een rij vakjes met een index is, de basis voor doel 1). Het is interactief en hangt niet aan het kliknummer: bedien het in het venster dat de klas ziet, niet in de presentatorweergave. De woorden zijn banaan, sleutel, programma en kikker, in die volgorde; "Nieuw woord" gaat naar het volgende. Wie de slide verlaat en terugkomt, begint weer bij banaan.
- Slide 8 en 10 gebruiken `LijstSpoor` (dezelfde als in D1.13 en D1.14), nu met een tekst als rij vakjes. Slide 6 en 12 gebruiken het gedeelde onderdeel `Voorspel`. Bij deze vier hangt het beeld alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
