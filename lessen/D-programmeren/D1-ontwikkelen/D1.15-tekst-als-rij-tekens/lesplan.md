# Lesplan D1.15: Tekst doorlopen, teken voor teken

Galgje met de klas: iemand raadt de a, en die staat op drie plekken in banaan. Hoeveel vakjes moet de computer daarvoor bekijken? Alle zes, want een woord is voor Python een rij tekens. Alles wat de leerlingen met lijsten konden, proberen ze nu op tekst uit. Eén ding lukt niet, een letter veranderen, en dus leren ze een nieuwe tekst op te bouwen.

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

Aan het eind van de les kan de leerling:

1. een teken uit een tekst met een index **opvragen** en de lengte bepalen met `len()` (toepassen). Je laat het zien door `stad[1]` en `len(stad)` te noemen.
2. met een lus over een tekst tekens tellen en teken voor teken een nieuwe tekst **opbouwen** (toepassen). Je laat het zien in een spoortabel en door de uitvoer van een opbouwprogramma te noemen.
3. **uitleggen** dat je een tekst kunt lezen maar niet veranderen, en dat je daarom een nieuwe tekst maakt: zelf opgebouwd, of met een methode als `.lower()` waarvan je de uitkomst bewaart (begrijpen). Je laat het zien door op te schrijven wat `woord[0] = "b"` doet en hoe je van kaas baas maakt.

De doelen komen op slide 5, na het spel: de klas ziet eerst zelf dat een woord een rij vakjes met een nummer is, net als een lijst.

Vaste woorden: **tekst** (het Engelse string noem je één keer, bij `str`), **teken**, **index**, **lengte**, **lege tekst** (`""`), **opbouwen** en **methode** (iets wat je met een punt achter een waarde aanroept). Zeg erbij dat `append` uit D1.13 ook een methode is.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over tellen in een lijst | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Speelt galgje, laat zien hoe de computer zoekt | Raadt letters, voorspelt, zegt de regel |
| 0:10 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: index en lengte | 6 | Laat vier expressies voorspellen | Schrijft elke voorspelling op |
| 0:14 | Controle 1 | 7 | Wisbordvraag | Schrijft een letter op |
| 0:16 | Voordoen: tellen | 8 | Speelt de computer | Zegt mee: "Is dat een a?" |
| 0:20 | Uitleg: niet veranderen | 9 | Laat voorspellen, toont de `TypeError` | Voorspelt, leest de melding mee |
| 0:22 | Voordoen: opbouwen | 10 | Speelt de computer | Zegt mee wat erachter komt |
| 0:26 | Controle 3 | 11 | Wisbordvraag | Schrijft een letter op |
| 0:28 | Uitleg: methoden | 12 | Laat `upper()` en `lower()` voorspellen | Schrijft elke voorspelling op |
| 0:30 | Controle 5 | 13 | Wisbordvraag | Schrijft een letter op |
| 0:32 | Begeleide inoefening | 14 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8 of 10: 4 minuten, en de klas zegt mee.

> **Loopt de les uit?** Speel op slide 3 maar één ronde en zet **Toon hoe de computer zoekt** halverwege aan. Is dat niet genoeg, laat dan opdracht 1b vallen. Sla slide 9, 10 en 12, controle 3 en 5 en het exit-ticket nooit over: D1.16 en D1.18 rekenen erop.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een lus over `[6, 3, 8, 5]` telt hoeveel cijfers kleiner zijn dan 6. Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (2). De 6 zelf is niet kleiner dan 6.
- B (3): de leerling telt de 6 mee.
- C (8): de leerling telt de elementen op in plaats van steeds 1.
- D (4): de leerling telt alle rondes en leest de `if` niet.

Bij veel fouten speel je het programma na op het bord, met de kolommen `cijfer`, telt mee? en `aantal`.

Daarna mondeling, uit S.1: "Hoeveel tekens telt de tekst `WK | BG`, de spaties en het streepje meegeteld?" Zeven. Wie vijf zegt, telt alleen de letters: vraag of een spatie ook een teken is.

Brugzin: "Dit recept gebruik je vandaag opnieuw. Op iets wat geen lijst is."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Een woord is een rij vakjes, en de computer bekijkt ze allemaal | Code |
| 1 | 6 | Rechte haken en `len()` werken ook op een tekst; een spatie is een teken | Stukken uit een tekst, negatieve indexen |
| 2 | 8 | `for` loopt door een tekst, teken voor teken | Hoofdletters gelijktrekken, `.count()` |
| 3 | 9 | Een tekst kun je lezen, niet veranderen: een `TypeError` | Het woord immutable |
| 4 | 10 | Een nieuwe tekst opbouwen: begin leeg, plak er elke ronde iets achter | Methoden |
| 5 | 12 | Een methode roep je aan met een punt en geeft een nieuwe tekst terug | `replace`, `strip`, `split`, `count` |

**Slides 3 en 4, 7 minuten.** Zeg tot slide 4 niets over indexen of lijsten.

1. Ronde 1: galgje met banaan. Leerlingen noemen om de beurt een letter, jij klikt. Stop zodra de a op drie plekken verschijnt.
2. Wisbordje: "Het woord heeft zes vakjes. Hoeveel vakjes moet de computer bekijken om alle a's te vinden?" Je verwacht 3 en 6. Zeg nog niet wat goed is, en raad het woord af.
3. Ronde 2: klik **Nieuw woord** en zet **Toon hoe de computer zoekt** aan. Twee of drie letters is genoeg. Vraag: "Slaat de computer vakjes over?" Nee, ook niet na een treffer, want er kan er nog een komen.
4. Vraag: "Hoe wijst de computer een vakje aan? Waar begint dat nummer? Waar heb je dit eerder gezien?" Een leerling zegt het in één zin.
5. Slide 4: een tekst is een rij tekens, en elk teken heeft een index.

**Verbinding:** op slide 4 en 6 leg je de tekst naast de lijst van D1.13. Op slide 10 leg je `beeld = beeld + teken` naast `totaal = totaal + i` uit D1.8.

## Voordoen (hardop denken)

Zeg bij alle code de waarden hardop: welk teken aan de beurt is en wat er in het vakje zit. Kan een leerling niet zeggen wat er in `teken` zit, ga dan terug naar de vakjes op slide 8 en laat de leerling bij de volgende klik het teken voorzeggen.

**Slide 6, 3 minuten.** De klas voorspelt vier expressies voor `woord = "banaan"`, elk op het wisbordje, daarna klik je.

- `woord[0]`: "Nul stappen vanaf het begin: b."
- `woord[3]`: "b is 0, a is 1, n is 2, a is 3."
- `len(woord)`: "Zes tekens."
- `woord[len(woord) - 1]`: "Zes min één is vijf: n. En `woord[6]`? Een IndexError, net als bij een lijst."

**Slide 8, 4 minuten.** Je speelt de computer, één klik per teken. Je vaste vraag: "Is dat een a?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Een tekst van zes tekens: een rij vakjes, met de index eronder." |
| 2 | "`aantal` begint op 0." |
| 3 | "Het eerste teken is b. In `teken` zit nu een tekst van één teken. Is dat een a? Nee." |
| 4 | "a. Is dat een a? Ja. `aantal` wordt 1." |
| 5 tot 8 | "n: nee. a: ja, 2. a: ja, 3. n: nee, en dit was het laatste teken." |
| 9 | "Drie a's. En de computer heeft alle zes de vakjes bekeken." |

Vanaf klik 5 zegt de klas mee. Wijs daarna op `teken == "a"`: "Zonder aanhalingstekens zoekt Python een variabele die a heet, en krijg je een NameError." Vraag een leerling: "Hoeveel rondes maakt de lus bij `kop of munt`?" Elf, want spaties zijn ook tekens.

**Slide 9, 2 minuten.**

1. Vraag: "Bij een lijst mocht dit. Wat print dit programma?" De meesten zeggen baas.
2. Klik. "Een TypeError op regel 2. Item assignment: een toekenning aan één vakje. Dat kan niet bij een tekst."
3. "`naam = "Noor"` mag wel. Dan krijgt het vakje een heel nieuwe tekst. Eén teken vervangen kan niet."
4. Wisbordje: "Bij `naam = "Sam"`: mag `naam[0] = "K"`? (Nee, TypeError.) En mag `naam = "Kam"`? (Ja, dan krijgt `naam` een nieuwe tekst.)"
5. "Hoe maak je dan baas van kaas? Je bouwt een nieuwe tekst."

**Slide 10, 4 minuten.** Zo maakt galgje de streepjes. Je vaste vragen: "Is dat de geraden letter?" en "Wat plak ik erachter?"

| Klik | Wat je zegt |
| --- | --- |
| 1 en 2 | "Het geheime woord, en de letter die geraden is." |
| 3 | "Een lege tekst. Dit is voor tekst wat 0 is voor een totaal." |
| 4 | "k. Is dat de geraden letter? Nee. Dus een streepje erachter. Eerst rechts plakken, dan links bewaren." |
| 5 | "a. Ja. Het teken zelf erachter. In `beeld` zit nu streepje a." |
| 6 en 7 | "a: het teken erachter. s: een streepje." |
| 8 | "In `beeld` zit een nieuwe tekst. En `woord` is nog steeds kaas: ik heb iets nieuws gemaakt." |

Vanaf klik 5 zegt de klas mee.

**Slide 12, 2 minuten.** De klas voorspelt per rij voor `naam = "Sam"`.

- Vooraf: "Bij een lijst schreef je `scores.append(12)`: de lijst, een punt en wat hij moet doen. Dat heet een methode. Een tekst heeft ze ook."
- `naam.upper()` en `naam.lower()`: SAM en sam.
- `naam`: "Wat zit er nu in `naam`?" Nog steeds Sam. "Een methode kan een tekst ook niet veranderen. Hij bouwt een nieuwe en geeft die terug."
- "Wil je die houden, bewaar hem dan: `naam = naam.lower()`."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | `len("Noor Bakker")` | B (11) | 1 | Schrijf de naam in vakjes op het bord |
| 2 | 10 | Is `" "` een lege tekst, ja of nee? | Nee | 2 | Zet `" "` (1 vakje) naast `""` (0 vakjes) op het bord |
| 3 | 11 | `nieuw = nieuw + teken + "!"` over `"hoi"` | A (h!o!i!) | 2 | Spoortabel op het bord: `teken` en `nieuw` |
| 4 | 12 | Is `len(naam)` een methode, ja of nee? | Nee | 3 | Zet `len(naam)` naast `naam.lower()` en `scores.append(12)` |
| 5 | 13 | `naam.upper()` op een eigen regel, dan `print(naam)` | B (Sam) | 3 | Terug naar slide 12, rij 3 |
| 6 | 14 | Werkblad 1c: de uitvoer | `_pp__` | 2 | Doe 1c samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, A (10): de spatie niet meegeteld. C (2): woorden geteld. D (12): te ver geteld.
- Moment 2, Ja: de leerling ziet een spatie niet als teken. `" "` heeft lengte 1; alleen `""` is een lege tekst.
- Moment 3, B (hoi!): het uitroepteken maar één keer geplakt. C (i!): `nieuw` begint elke ronde opnieuw. D (!!!): het teken vergeten.
- Moment 4, Ja: de leerling ziet het verschil niet tussen een functie en een methode met een punt achter een waarde.
- Moment 5, A (SAM): de methode verandert de tekst zelf, zoals `append` een lijst. C (sam): dezelfde fout. D (TypeError): "veranderen mag niet" te ver doorgetrokken.
- Moment 6, `_p___`: gestopt na de eerste treffer. `pp`: de `else` vergeten. `appel`: denkt dat het woord zelf geprint wordt.

**Slide 14, 5 minuten: werkblad opdracht 1.**

- 1a vul jij op het bord in; de klas zegt voor.
- 1b in tweetallen. Het teken komt nu vóór wat er al was. Help met een vraag ("Wat staat er eerst rechts van de `=`?"), niet met het antwoord.
- 1c alleen. Daarna moment 6 op het wisbordje.

## Zelfstandig werken

**Slide 15, 9 minuten.** Begin pas als moment 6 goed ging. Anders doe je 1c samen op het bord, maakt iedereen opdracht 2 en wordt opdracht 3 huiswerk.

De slide zegt het al: havo maakt opdracht 2 en 3a, vwo opdracht 3 en daarna 4a. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Spoortabellen: een nieuwe tekst opbouwen | samen | samen |
| 2 | vastzetting | Index, `len`, de spatie, een `IndexError` (op papier) | in de les | overslaan |
| 3a | vastzetting | Telprogramma uitvoeren en aanpassen voor een gekozen letter | in de les | in de les |
| 3b | vastzetting | Het telprogramma aanpassen met `.lower()` | huiswerk | in de les |
| 3c | verdieping | Spaties vervangen door `_` | huiswerk | in de les |
| 4a en 4b | verdieping | De cijfers van een getal optellen | huiswerk | in de les of huiswerk |
| 4c | verdieping | Palindroom | overslaan | huiswerk |
| 5 | verdieping | Een stuk uit een tekst: `woord[0:3]` | overslaan | huiswerk |
| 6 | verdieping | Geheimtaal | huiswerk | huiswerk |
| 7 | synthese | Het hele spel galgje | extra | extra |

Het huiswerk kost ongeveer 30 minuten op de computer. Wie bij moment 5 of 6 fout had, maakt eerst met jou opdracht 2.

Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 2 en 3a) of "Wat is je volgende stap?" (3b, 3c en 4). Wat je vaak ziet:

- De lege tekst staat in de lus: dan blijft alleen het laatste teken over.
- `teken == a` zonder aanhalingstekens: een `NameError`.
- Bij 3b `zin.lower()` op een eigen regel. Vraag: "Waar is de nieuwe tekst gebleven?"
- Bij 3c een teken vervangen met `naam[3] = "_"`. Vraag: "Welke melding kreeg je? Wat zei slide 9?"

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. `stad = "Zwolle"`. Wat is `stad[1]`? En `len(stad)`? (doel 1, antwoord w en 6)
2. Wat print het programma? Voor elk teken van `"pen"`: `uit = uit + teken + teken`. (doel 2, antwoord ppeenn)
3. Yara typt `woord[0] = "b"` om van kaas baas te maken. Wat gebeurt er? Hoe moet het wel? (doel 3: een `TypeError`; bouw een nieuwe tekst op)
4. Wat snap je nog niet?

Na de les: vraag 1 goed … %. Vraag 2: `ppeenn` … %, `pen` … %, `nn` … %, anders … %. Vraag 3 met een nieuwe tekst … %, alleen `TypeError` … %. Wie vraag 2 fout heeft, krijgt opdracht 1 opnieuw mee met een lege spoortabel.

**Slide 17.** Vooruitblik: in een lijst en een tekst vind je iets met een nummer. Wat als je wilt zoeken op naam?

## Differentiatie havo/vwo

- **Havo:** tekens opvragen, tellen en een nieuwe tekst opbouwen naar het voorbeeld van slide 10. Opdracht 2 hoort bij de basis.
- **Vwo:** slaat opdracht 2 over en doet het opbouwen en `.lower()` al in de les. Thuis komen het palindroom (4c) en een stuk uit een tekst (5) erbij; bij opdracht 5 leg je de link met `range`: de stop doet niet mee.
- **Sneller klaar:** opdracht 7, het hele spel galgje.
- **Meer steun nodig:** schrijf bij opdracht 2 het woord eerst in vakjes met de indexen eronder. Leg bij opdracht 3 de code bovenaan het werkblad ernaast.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Eén letter, cijfer, leesteken of spatie | teken | Eén plek in een tekst, met een eigen index | de `a` in `"banaan"`, een spatie | het hele woord |
| Een tekst zonder tekens | lege tekst | Een tekst van lengte 0, het begin van het opbouwen | `""` | een spatie `" "` |
| Teken voor teken een nieuwe tekst maken | opbouwen | Begin leeg en plak er elke ronde iets achter | `beeld = beeld + teken` | `woord[0] = "b"` |
| Iets wat je met een punt aanroept | methode | Hoort bij een waarde en geeft een nieuwe tekst terug | `naam.lower()` | `len(naam)` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De lege tekst hoort in de lus | Alleen het laatste teken; moment 3, C | Noem de lege tekst de 0 van een totaal | Slide 10, klik 3: één keer, vóór de lus | [McCauley e.a. (2008)](https://doi.org/10.1080/08993400802114581), uittreksel, ‘What types of bugs occur?’ |
| Een methode verandert de tekst zelf, de uitkomst hoef je niet te bewaren | Moment 5, A; `zin.lower()` los bij 3b | Laat slide 12 rij 3 voorspellen | Bewaar de nieuwe tekst | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 50; [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 38 |
| `teken == a` vergelijkt met de letter a | `NameError` | Wijs op slide 8 de aanhalingstekens aan | Zonder aanhalingstekens is `a` een variabele | [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §6.1.1, fout H (missing or extra quotation marks) |
| Het teken `"2"` is het getal 2 | `TypeError` of `2025` bij 4a | Vraag bij 4a naar het type van een teken | `int(teken)` maakt er een getal van | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 160 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3 tot en met 7. Opdracht 1 en 2 zijn op papier.
- Slide 3 (het spel galgje) is interactief: bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. De woorden zijn banaan, sleutel, programma en kikker; wie de slide verlaat, begint weer bij banaan.
- De foutmeldingen in deze les zijn in elke versie van Python 3 gelijk. Vanaf 3.11 staat er een extra regel met `~` en `^` onder het stuk code waar het misging.
