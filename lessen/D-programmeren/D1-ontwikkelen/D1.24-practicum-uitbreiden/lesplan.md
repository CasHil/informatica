# Lesplan D1.24: Practicum eigen programma, uitbreiden en opknappen

| | |
| --- | --- |
| **Code** | D1.24 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: een werkend programma uitbreiden en zo structureren dat anderen het kunnen begrijpen), A1 (ontwerpen en ontwikkelen: in stappen bouwen, testen en het resultaat verbeteren), A3 (samenwerken: het werk van een ander tweetal testen en bruikbare feedback geven) |
| **Niveau** | havo en vwo, met eigen basiseisen voor het programma |
| **Duur** | 50 minuten; les 3 van een practicum van vier lessen (D1.22 tot en met D1.25) |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.23 Practicum eigen programma: de kern bouwen en testen |
| **Volgende les** | D1.25 Practicum eigen programma: afronden, presenteren en terugkijken |
| **Voorkennis** | de eigen kern met tests (D1.23); de eigen lijst met uitbreidingen (D1.22); tests vooraf opschrijven, randgeval, zoekgebied (D1.23); de vijf vragen voor leesbare code en opknappen zonder dat de uitvoer verandert (D1.20); `.lower()` geeft een nieuwe tekst terug (D1.15, D1.16) |

De opzet van het practicum (mijlpalen, tweetallen, beoordeling) staat in het [lesplan van D1.22](../D1.22-practicum-idee-en-ontwerp/lesplan.md).

**Voor de les.** Koppel de tweetallen voor de testronde: tweetal 1 test 2, 2 test 3, en de laatste test 1. Zo test niemand het programma van wie het zijne test. Zet de koppeling op het bord.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een uitbreiding **toevoegen** in vaste stappen (een kopie bewaren, de eis en de test opschrijven, bouwen, alle tests opnieuw doen) en uitleggen waarom ook de oude tests opnieuw moeten (toepassen). Je laat het zien door de vier stappen in de goede volgorde te zetten en de reden te geven.
2. het eigen programma **opknappen** met de vijf vragen van D1.20, zonder dat de uitvoer verandert (toepassen). Je laat het zien door één verandering te noemen en te zeggen hoe je weet dat het programma nog hetzelfde doet.
3. het programma van een ander tweetal testen en een fout zo **melden** dat de makers er iets mee kunnen (toepassen). Je laat het zien door een melding te schrijven met drie delen: wat ik deed, wat ik verwachtte, wat er gebeurde.

De doelen komen op slide 5, nadat de klas heeft gezien dat een test uit les 2 stukgaat door een uitbreiding die zelf goed werkt.

Dit is een practicumles: er komt geen nieuwe Python bij. De uitleg is in twee stukken geknipt: 13 minuten aan het begin en 2 minuten vlak voor de testronde. De rest, 29 minuten, is bouwen, testen, verwerken en opknappen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over opknappen | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Voert na een uitbreiding de tests opnieuw uit | Schrijft op welke tests nog moeten |
| 0:07 | Leerdoelen en route | 5 en 6 | Noemt de doelen, wijst les 3 aan | Luistert |
| 0:08 | Voordoen | 7 | Loopt de vier stappen van een uitbreiding langs | Zegt wat de volgende stap is |
| 0:11 | Controle van begrip | 8 | Wisbordvraag | Schrijft een letter op |
| 0:13 | Practicum, deel 1 | 9 | Tekent mijlpaal 3 af waar nodig, dan mijlpaal 4 | Werkblad stap 1 tot en met 4 |
| 0:27 | Uitleg en controle | 10 | Legt een bruikbare melding uit, wisbordvraag | Handen van het toetsenbord |
| 0:29 | Testronde | 11 | Bewaakt de tijd, luistert mee | Werkblad stap 5 |
| 0:37 | Controle van begrip | 12 | Wisbordvraag over opknappen | Schrijft een letter op |
| 0:39 | Practicum, deel 2 | 13 | Tekent mijlpaal 4 af met een regelvraag | Werkblad stap 6 en 7 |
| 0:46 | Afsluiting | 14 en 15 | Exit-ticket, vooruitblik | Bewaart, stuurt door, vult het briefje in |

Het langste stuk uitleg achter elkaar is 3 minuten (slide 7); daarna volgt controle 2.

> **Loopt de les uit?** Sla controle 4 (slide 12) over: opknappen komt terug in het exit-ticket en het huiswerk. Is dat niet genoeg, maak deel 2 dan korter en laat het opknappen thuis doen. Kort de testronde en het exit-ticket nooit in: de testronde is het enige moment waarop een ander het programma gebruikt.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Je knapt je programma op. Wat moet daarna gelijk zijn?" Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: D (de uitvoer). Vraag 5 van de vijf vragen.
- A of C (de namen, het commentaar): dat is juist wat je verandert.
- B (het aantal regels): denkt dat opknappen inkorten is. Commentaar en constanten maken het programma juist langer.

Vraag daarna mondeling:

1. "Hoe weet je dat de uitvoer gelijk is gebleven?" Door je tests opnieuw te doen.
2. "In S.2 voerde je het stappenplan van je buur letterlijk uit. Wat zag jij wat de maker niet zag?" Een onduidelijke stap of een fout. Dat heb je straks nodig bij de testronde.

Brugzin: "Bij een uitbreiding wil je dat er iets bij komt en dat de rest hetzelfde blijft. Kijk of dat lukt."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Een uitbreiding kan iets breken wat al werkte: doe alle tests opnieuw | Automatische tests, het woord regressie (D2) |
| 1 | 7 | Een uitbreiding in vier stappen: kopie, eis en test, bouwen, alle tests | Versiebeheer (P.4) |
| 2 | 10 | Een melding heeft drie delen: wat ik deed, verwachtte, zag | Code beoordelen (D2.6) |

Opknappen leg je niet opnieuw uit: dat is D1.20, en de vijf vragen staan op het werkblad. `try` en `except` heeft de klas niet gehad; wie foute invoer wil weigeren, doet dat met een `if` of een `while`.

**Slides 3 en 4, 4 minuten.**

1. "Mijn kern werkte: vier tests, alle vier goed. Mijn eerste uitbreiding: hoofdletters maken niet uit. Ik veranderde één regel in `tel_spullen`. Test 5 is nieuw, en hij is goed."
2. "Welke tests voer ik nu nog uit? Schrijf de nummers op, of: geen." Wisbordje, alleen, één minuut.
3. Klik 1: alle vijf opnieuw. Test 2 is fout: `Noor` geeft nu 0. "Die was goed. Ik heb hem stukgemaakt."
4. Vraag: "Waarom gaat `noor` goed en `Noor` fout?" Een leerling legt uit. Klik 2: links staat altijd kleine letters, rechts wat de gebruiker typte. Klik 3: beide kanten in kleine letters, en alle vijf opnieuw.
5. Een leerling zegt wat de les is. Dan slide 4: iets nieuws kan iets ouds breken.

Helpende vragen: "Welke tests gebruiken de functie die ik veranderde?" (2, 3 en 5) en "Waarom dan toch ook 1 en 4?" (je weet niet altijd wat een verandering raakt, en ze kosten een halve minuut).

**Slide 10, 1 minuut, vóór controle 3.** "Vind je straks iets wat niet klopt, schrijf dan drie dingen op: wat je typte, wat je verwachtte en wat er gebeurde. Zo kunnen de makers het nadoen. Je kijkt niet in de code en je zegt niet waar de fout zit. En je schrijft ook op wat goed werkt."

**Verbinding:** de tests van D1.23 gaan op slide 3 stuk; bij de testronde gebruiken de testers de eisenlijst van D1.22.

## Voordoen (hardop denken)

**Slide 7, 3 minuten: een uitbreiding in vier stappen.** Vertel hoe je de uitbreiding van slide 3 had moeten bouwen en wijs per stap de regel aan. Laat de klas bij elke stap voorspellen wat de volgende is. Haakt een tweetal af, laat dan een leerling de vier stappen voorlezen met een voorbeeld uit het eigen programma.

| Stap | Wat je zegt |
| --- | --- |
| 1 Kopie | "Mijn kern werkt. Voor ik iets verander, bewaar ik een kopie: `uitleenlijst_les2.py` blijft zoals hij is, ik werk verder in `uitleenlijst_les3.py`." |
| 2 Eis en test | "Het programma telt ook goed als ik de naam zonder hoofdletter typ. Test: `p`, `noor`, verwacht 2. Nog geen code." |
| 3 Bouwen | "Ik verander één regel in `tel_spullen`, dus daar zit mijn zoekgebied. `noor` wordt `noor`, `Noor` wordt ook `noor`: gelijk. Bij een grote uitbreiding maak ik eerst een functiekaart en een voorlopige versie." |
| 4 Alle tests | "Niet alleen de nieuwe test: alle tests, van boven naar beneden. Pas als alles goed is, kruis ik de uitbreiding aan en bewaar ik." |

Slotzin: "Vier stappen, en dan opnieuw voor de volgende uitbreiding. Eén tegelijk."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga bij moment 2 tot en met 4 pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Welke tests voer je nu nog uit? | Alle vijf | 1 | Niets: het antwoord komt met klik 1 |
| 2 | 8 | Je begint aan een uitbreiding. Wat doe je eerst? | A (een kopie bewaren) | 1 | Slide 7; een leerling zegt bij elke stap waarom |
| 3 | 10 | Welke melding helpt de makers het meest? | C (ik typte noor, verwachtte 2, kreeg 0) | 3 | Per optie: "Kunnen de makers dit nadoen?" |
| 4 | 12 | Welke verandering is opknappen? | B (een functie een betere naam geven) | 2 | De vijf vragen hardop; per optie: "Verandert de uitvoer?" |

Wat een fout antwoord betekent:

- Moment 1, "geen" of alleen 5: denkt dat wat getest is, goed blijft; daar draait de les om. "2, 3 en 5" is sterk geredeneerd; zeg erbij dat je dat bij een groot programma niet altijd overziet.
- Moment 2, B (meteen typen): dan is er niets om op terug te vallen. C en D: nuttig, maar niet eerst. Opknappen en uitbreiden door elkaar maakt een fout moeilijk te vinden.
- Moment 3, A: de makers weten niet wat er getypt is. B: aardig, maar je kunt er niets mee. D: de tester raadt naar de oorzaak.
- Moment 4, A en D: uitbreidingen. C: een fout herstellen verandert de uitvoer, en dat hoort zo. Alleen bij opknappen blijft de uitvoer gelijk.

**Mijlpaal 3 inhalen.** Teken aan het begin van deel 1 mijlpaal 3 af bij wie hem nog niet heeft, in de volgorde van de exit-tickets van D1.23. Wie de kern nog niet af heeft, maakt die eerst af.

**Mijlpaal 4: één uitbreiding werkt.** Het tweetal steekt de hand op.

1. Kijk naar de eis en de test van de uitbreiding, en naar de kolom "opnieuw getest" bij de oude tests.
2. Laat de nieuwe test uitvoeren en één oude test die jij aanwijst.
3. Stel elke leerling een regelvraag over de nieuwe code en noteer de score (0 tot en met 3).

Wat je vandaag niet haalt, teken je af in D1.25.

**Slide 11, 8 minuten: de testronde.** Wie alleen werkt, test ook alleen.

1. 5 minuten testen. De testers zitten achter de computer van het andere tweetal, met diens eisenlijst (werkblad D1.22, stap 2) ernaast. De makers zijn er niet bij. Getest wordt het laatste programma dat werkt; is de uitbreiding halverwege, dan de kopie van les 2.
2. Om 0:34: "Eén van jullie blijft zitten en leest de meldingen voor aan een van de makers. De ander gaat terug naar het eigen programma en hoort wat jullie testers vonden." 3 minuten.
3. Terug op de eigen plek praten de partners elkaar bij en kiezen bij elke melding: herstellen, uitbreiding of laten.

Luister mee. Testers die gaan uitleggen hoe het moet: "Schrijf op wat je typte en wat je zag. De rest is aan hen."

## Zelfstandig werken

**Slide 9, 11 en 13, samen 29 minuten**: deel 1 (14 minuten), de testronde (8 minuten) en deel 2 (7 minuten). Begin pas als moment 2 goed ging. De eerste twee minuten van deel 1 en deel 2 werkt iedereen zonder hulp. Wie klaar is, begint aan de volgende uitbreiding, weer in vier stappen.

| Stap op het werkblad | Inhoud | Tijd | Deel |
| --- | --- | --- | --- |
| 1 | Een kopie bewaren, verder in de nieuwe | 1 minuut | 1 |
| 2 | De eis en de test van de eerste uitbreiding | 2 minuten | 1 |
| 3 | Bouwen | 7 minuten | 1 |
| 4 | Alle tests opnieuw, mijlpaal 4 | 4 minuten | 1 |
| 5 | Het programma van een ander tweetal testen | 8 minuten | testronde |
| 6 | De meldingen verwerken | 3 minuten | 2 |
| 7 | Opknappen met de vijf vragen | 4 minuten, de rest thuis | 2 |

Wie de kern nog moest afmaken, bouwt de uitbreiding in deel 2 en thuis. Wie bij moment 2 fout had, begint met jou aan stap 1 en 2. In vier minuten opknappen lukken de namen en het commentaar boven de functies; de rest is huiswerk.

Houd de tijd in de gaten:

- 0:14: kijk bij elk tweetal of er een bestand met `les3` in de naam open is.
- 0:27: handen van het toetsenbord, slide 10.
- 0:44: "Bewaar. Stuur het programma naar je partner. Schrijf je logboek."

Wat je vaak ziet, en wat je dan vraagt:

- Twee uitbreidingen tegelijk: "Welke test je eerst? Zet de andere terug."
- Alleen de nieuwe test gedaan: "Wat staat er bij test 1 tot en met 4 in de kolom opnieuw getest?"
- Een `KeyError` na een nieuwe sleutel in de dictionary: "Hebben je proefgegevens die sleutel ook?"
- Opknappen en uitbreiden door elkaar: "Wat verwacht je van de uitvoer: gelijk, of anders?"

**Huiswerk:** de meldingen verwerken, opknappen met de vijf vragen (na elke verandering alle tests) en het logboek. Controleer met de basiseisen van D1.22 of alles erin zit. Havo ongeveer 20 minuten; vwo ongeveer 35 minuten, met de tweede uitbreiding.

## Afsluiting (exit-ticket)

**Slide 14, 4 minuten.** Eerst bewaren en doorsturen. Dan vier vragen op een briefje, alleen, met naam:

1. Zet in de goede volgorde: bouwen, een kopie bewaren, alle tests opnieuw, de eis en de test opschrijven. Waarom moeten ook de oude tests opnieuw? (doel 1)
2. Noem één ding dat je opknapt. Hoe weet je daarna dat het programma nog hetzelfde doet? (doel 2)
3. Schrijf één melding op die je vandaag gaf: wat deed je, wat verwachtte je, wat gebeurde er? (doel 3)
4. Wat moet er nog gebeuren voor je kunt inleveren?

Na de les: vraag 1 met reden … %. Vraag 2 met controle … %. Vraag 3 met drie delen … %. Heeft minder dan 80% vraag 3 goed, laat dan aan het begin van D1.25 een melding met drie delen zien. Spreek wie bij vraag 4 schrijft dat de kern nog niet werkt vóór D1.25 aan: dat tweetal levert de kern in, zonder uitbreiding, en besteedt het afronden aan de tests. Een melding met drie delen telt als niveau 2 voor "samenwerken".

**Slide 15.** Vooruitblik: volgende les lever je in en laat je in twee minuten zien wat je programma kan.

## Differentiatie havo/vwo

- **Havo:** één uitbreiding in vier stappen, minstens twee meldingen, en opknappen met de vijf vragen. Met de uitbreiding erbij voldoet het programma aan de basiseisen van havo.
- **Vwo:** twee uitbreidingen, de tweede thuis. Minstens één leest of schrijft een tekstbestand, en het programma heeft daarna minstens vier functies. Bij het testen ook randgevallen en minstens drie meldingen. Het werkblad laat zien hoe je een lijst van dictionaries bewaart (met `split`, D1.18 opdracht 6).
- **Sneller klaar:** de volgende uitbreiding, één tegelijk.
- **Meer steun nodig:** kies een uitbreiding die één bestaande functie verandert, zoals hoofdletters negeren. Wie de kern niet af heeft, krijgt in deel 1 jouw hulp bij de laatste functie.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Uitbreiding | uitbreiding | Iets wat erbij komt nadat de kern werkt | Hoofdletters negeren in `tel_spullen` | De kern afmaken |
| Opknappen | opknappen | De code netter maken zonder dat de uitvoer verandert | `x` hernoemen naar `nummer` | Een fout herstellen |
| Melding | melding | Wat ik deed, wat ik verwachtte en wat er gebeurde | "Ik typte `noor`, verwachtte 2, kreeg 0" | "Het werkt niet" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Wat getest is, blijft goed | Moment 1: "geen" of alleen 5 | Stel moment 1 vóór klik 1 | Slide 3, klik 1 | hypothese |
| Alleen het veranderde stuk opnieuw testen | Voert één test uit | Slide 7, stap 4 | "Weet je zeker wat je verandering raakt?" | hypothese |
| Een kopie is overbodig | Werkt verder in het bestand van les 2 | Slide 7, stap 1 | "Wat lever je in als het misgaat?" | hypothese |
| Meer uitbreidingen tegelijk gaat sneller | Drie halve uitbreidingen | Slide 7, slotzin | Eén tegelijk; zet de rest terug | hypothese |
| Opknappen is verbeteren | Herstelt fouten "bij het opknappen" | Slide 2 | Moment 4 | hypothese |
| Een tester zegt waar de fout zit | Moment 3, D; leest de code | Slide 10 | De drie delen van een melding | hypothese |
| Een melding is kritiek op mij | Makers gaan in discussie | Zeg dat ook wat goed werkt gemeld wordt | Meldingen tellen voor de tester, niet tegen de maker | hypothese |
| `.lower()` verandert de tekst zelf | `wie.lower()` op een losse regel | Haal D1.15 op | Je krijgt een nieuwe tekst terug | hypothese |

## Materiaal

- Het deck (`slides.md`), het [werkblad](werkblad.md) (één per leerling) en de [antwoorden](antwoorden.md) met de uitleenlijst met twee uitbreidingen, de fout van slide 3, een voorbeeld van opknappen, de criteria voor mijlpaal 4 en voorbeelden van meldingen.
- Een computer met Python per tweetal. De werkbladen van D1.22 en D1.23.
- De koppeling van de tweetallen voor de testronde.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket, je lijst voor de regelvragen.
- In de antwoorden staan een `KeyError`, een `IndexError` en een `ValueError`. Python 3.11 en nieuwer wijst met `~~~~^^^^^` aan waar het misging; oudere versies niet.
