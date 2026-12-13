# Lesplan D1.23: Practicum eigen programma, de kern bouwen en testen

| | |
| --- | --- |
| **Code** | D1.23 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: de kern van een eigen programma bouwen uit functies), A1 (ontwerpen en ontwikkelen: in stappen bouwen en testen volgens het eigen ontwerp), A3 (samenwerken: als typer en meelezer aan één programma werken) |
| **Niveau** | havo en vwo, met eigen basiseisen voor het programma |
| **Duur** | 50 minuten; les 2 van een practicum van vier lessen (D1.22 tot en met D1.25) |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.22 Practicum eigen programma: idee, eisen en ontwerp |
| **Volgende les** | D1.24 Practicum eigen programma: uitbreiden en opknappen |
| **Voorkennis** | het eigen ontwerp uit D1.22: kern-eisen met tests, de gegevens, functiekaarten, de planning; eerst het hoofdprogramma, voor elke functie een voorlopige versie, één functie afmaken en los testen (D1.19); `print` tegenover `return`, en `None` (D1.11); een test heeft een invoer en een verwachte uitkomst (D1.9); een lijst van dictionaries doorlopen (D1.17) |

De opzet van het practicum (mijlpalen, tweetallen, beoordeling) staat in het [lesplan van D1.22](../D1.22-practicum-idee-en-ontwerp/lesplan.md). Jouw voorbeeld is alle vier de lessen de uitleenlijst.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. het geraamte van het eigen programma **laten draaien** (toepassen): het hoofdprogramma, voor elke functie een voorlopige versie die past bij de functiekaart, en proefgegevens. Je laat het zien door het programma zonder foutmelding uit te voeren en de voorlopige versie van één functie te schrijven.
2. een functie **afmaken** en los **testen** met tests die vooraf zijn opgeschreven: een gewoon geval en een randgeval (toepassen). Je laat het zien door voor één functie twee tests met een verwachting op te schrijven en de functie daarna af te maken.
3. bij een fout het zoekgebied **aanwijzen** (analyseren): wat er veranderd is sinds het programma voor het laatst werkte. Je laat het zien door te zeggen waar je als eerste zoekt en waarom.

De doelen komen op slide 4, nadat de klas heeft gezien bij wie de fout het snelst gevonden is. Het woord zoekgebied valt pas daarna.

Dit is een practicumles: er komt geen nieuwe Python bij. De instructie duurt 17 minuten en de tweetallen bouwen 27 minuten.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een voorlopige versie | Schrijft een letter op |
| 0:03 | Ontdekken | 3 | Toont twee leerlingen met dezelfde fout | Schrijft op hoeveel regels elk moet nalezen |
| 0:07 | Leerdoelen en route | 4 en 5 | Noemt de doelen, wijst les 2 aan | Luistert |
| 0:08 | Voordoen | 6 en 7 | Zet proefgegevens erin, maakt één functie af met tests vooraf | Voorspelt de uitkomsten |
| 0:14 | Controle van begrip | 8 en 9 | Twee wisbordvragen | Schrijft een letter op |
| 0:17 | Practicum, deel 1 | 10 | Tekent resterende ontwerpen af, loopt rond | Werkblad stap 1 tot en met 3 |
| 0:30 | Controle van begrip | 11 | Wisbordvraag over de volgorde | Handen van het toetsenbord |
| 0:32 | Practicum, deel 2 | 12 | Tekent mijlpaal 3 af met een regelvraag | Werkblad stap 4 en 5 |
| 0:46 | Afsluiting | 13 en 14 | Exit-ticket, vooruitblik | Bewaart, stuurt door, vult het briefje in |

Het langste stuk uitleg achter elkaar is 6 minuten (slide 6 en 7), met voorspellingen bij klik 1 en 3 van slide 7.

> **Loopt de les uit?** Noem de proefgegevens (slide 6) in één zin tijdens slide 7. Is dat niet genoeg, sla dan controle 5 (slide 9) over: het zoekgebied komt terug in het exit-ticket. Sla controle 6, het bewaren om 0:44 en het exit-ticket nooit over. Kort het practicum niet in.

## Voorkennis activeren

**Slide 2, 3 minuten.** De functiekaart zegt: `tel_spullen`, erin de lijst en een naam, eruit een getal. Welke voorlopige versie klopt? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`return 0`). Een voorlopige versie geeft iets terug van de soort die de kaart belooft.
- A (`print(0)`): `print` en `return` door elkaar (D1.11). Het hoofdprogramma zegt dan "Noor heeft None spullen".
- C (een kale `return`): geeft ook `None`.
- D (`return "nog niet af"`): de regel van D1.19 onthouden, maar de kaart niet gelezen. Met een tekst kan het hoofdprogramma niet rekenen.

Vraag daarna mondeling:

1. "En een functie waar niets uit komt, zoals `toon_lijst`?" Die print dat hij nog niet af is.
2. "In S.2 voerde je het foute stappenplan van Sam uit. Hoe vond je de foute regel?" Door regel voor regel uit te voeren tot het misging.

Brugzin: "Vandaag doe je dit voor je eigen functiekaarten. Over tien minuten draait je programma."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 | De fout zit in wat nieuw is sinds het laatst werkte: het zoekgebied | Een debugger |
| 1 | 6 | Proefgegevens: vaste gegevens, zodat je niet steeds typt | Gegevens uit een bestand |
| 2 | 7 | Schrijf de tests op vóór je uitvoert: gewoon geval en randgeval | `assert`, testprogramma's (D2) |

Het geraamte doe je niet opnieuw voor: dat is D1.19, en de stappen staan op het werkblad. Foute invoer opvangen (een `ValueError` bij letters) hoort niet in de kern; het is een goede uitbreiding voor les 3. Uitbreidingen komen pas na mijlpaal 3.

**Slide 3, 4 minuten.**

1. "Finn en Yara bouwen allebei mijn uitleenlijst. Noor heeft twee spullen, maar bij allebei staat er: Noor heeft 1 spullen. Finn typte alles en voerde één keer uit. Yara voerde na elke functie uit; alles werkte, tot ze `tel_spullen` typte."
2. "Hoeveel regels moet Finn nalezen? En Yara? Schrijf twee getallen op." Wisbordje, alleen, één minuut.
3. Klik 1: bij Finn is alles geel, 31 regels. Klik 2: bij Yara alleen `tel_spullen`, 6 regels.
4. Een leerling zegt waarom Yara minder hoeft te lezen. Dan klik 3: het zoekgebied.

Helpende vragen: "Kan de fout bij Yara in `toon_lijst` zitten?" en "Wat moet Finn doen om zijn zoekgebied kleiner te maken?"

**Verbinding:** het geraamte en de voorlopige versies komen uit D1.19; de `None` op slide 7 is `print` tegenover `return` uit D1.11.

## Voordoen (hardop denken)

**Slide 6, anderhalve minuut: proefgegevens.** Laat eerst in de editor je geraamte zien: het menu en drie voorlopige versies. Voer het uit en kies `l` en `p`. "Het draait. Het doet nog niets nuttigs." Dan de slide: "Moet ik bij elke test alle spullen opnieuw intypen? Nee: ik zet een vaste lijst in mijn programma. Noor heeft twee spullen, Daan één, en Sam staat er niet in. Zo kan ik drie dingen testen zonder iets te typen." Vraag een leerling: "Welke proefgegevens zijn handig bij een cijferoverzicht?" (bijvoorbeeld een voldoende en een onvoldoende). Controleer daarna met twee korte wisbordvragen (moment 2 en 3).

**Slide 7, 4,5 minuten: één functie afmaken.** Zeg de waarden hardop ("de lus pakt het eerste spul, de teller is 1, en dan staat er `return`"). Haakt een tweetal af, ga dan een klik terug en loop één test met de hand na.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik heb `tel_spullen` getypt. Ik voer nog niet uit: eerst schrijf ik op wat ik verwacht." |
| 1 | "Noor heeft er twee: ik verwacht 2. Sam heeft niets: wat verwacht ik?" De klas zegt 0. "En een lege lijst: ook 0. Zo'n test op de rand heet een randgeval." |
| 2 | "Nu uitvoeren. Noor: 1, fout. Sam: 0, klopt. De lege lijst: `None`, ook fout. Zonder randgeval had ik één fout gezien." |
| 3 | Vraag eerst: "Waar zoek ik?" Klik. "In deze zes regels. `None` betekent: de functie kwam niet bij een `return`. Bij een lege lijst doet de lus niets, dus mijn `return` staat ín de lus. Eén oorzaak, twee fouten." |
| 4 | "Ik zet de `return` onder de lus en doe alle drie de tests opnieuw: 2, 0, 0. Deze functie is af. Ik kruis hem aan en bewaar." |

Slotzin: "Eerst de tests opschrijven, dan uitvoeren. Dat doe je vandaag bij elke functie."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga bij moment 2 tot en met 6 pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Hoeveel regels moet Finn nalezen, en Yara? | 31 en 6 | 3 | Niets: dit is het begin |
| 2 | 6 | Zijn in een geraamte alle functies al af, ja of nee? | Nee | 1 | Wijs de voorlopige versies in de editor aan: het draait, maar doet nog niets nuttigs |
| 3 | 6 | Zijn proefgegevens voor de gebruiker of voor het testen? | Testen | 1 | Laat op slide 6 zien dat de vaste lijst alleen dient om snel te testen |
| 4 | 8 | Welke test is een randgeval voor `gemiddelde(cijfers)`? | C (`gemiddelde([])`) | 2 | Slide 7, klik 1: "Wat is de gekste lijst?" |
| 5 | 9 | Na functie vier klopt de uitvoer niet. Waar zoek je? | A (in de vierde functie) | 3 | Slide 3, klik 2 |
| 6 | 11 | Welke functie maak je als eerste af? | B (een die je los kunt testen) | 2 | D1.19: `geef_oordeel` kon los getest worden |

Wat een fout antwoord betekent:

- Moment 2, Ja: de leerling denkt dat een geraamte al het complete programma is.
- Moment 3, gebruiker: de leerling denkt dat proefgegevens invoer van de gebruiker zijn of vals spelen.
- Moment 4, A, B of D: ziet een randgeval als "een andere invoer"; het zijn allemaal gewone lijsten. Vraag: "Wat gebeurt er bij `gemiddelde([])`?" Delen door 0: een `ZeroDivisionError`.
- Moment 5, B (hoofdprogramma) of C (eerste functie): zoekt waar de fout zichtbaar is of waar het programma begint, niet waar iets veranderd is. D (van boven naar beneden): dat is Finn.
- Moment 6, A (de moeilijkste): zit dan lang zonder iets wat werkt. C of D: de volgorde maakt wel uit.

**Mijlpaal 2: het geraamte draait.** Een buurtweetal met een draaiend geraamte tekent af met de drie punten op het werkblad. Jij gebruikt die minuten voor:

- de ontwerpen die in D1.22 nog niet waren goedgekeurd;
- de tweetallen van wie de exit-tickets van D1.22 niet overeenkwamen;
- wie daar bij "eruit" `print` schreef. Vraag: "Wat geeft je voorlopige versie terug?"

**Mijlpaal 3: de kern werkt.** Het tweetal steekt de hand op.

1. Kijk of bij elke kern-eis een test met uitkomst op het werkblad staat.
2. Laat twee tests uitvoeren die jij aanwijst; bij vwo is één daarvan een randgeval.
3. Stel elke leerling een regelvraag over een regel die de ánder typte (bijvoorbeeld: "Wat doet deze regel?", "Waar komt deze waarde vandaan?" of "Wat gebeurt er bij een lege lijst?"). Noteer de score (0 tot en met 3) op je lijst; die telt voor "je eigen code uitleggen".

Wie mijlpaal 3 vandaag niet haalt, laat hem aftekenen in D1.24, practicum deel 1.

## Zelfstandig werken

**Slide 10 en 12, samen 27 minuten**, met de wisbordvraag van slide 11 ertussen. Begin pas als moment 4 goed ging. De eerste twee minuten van elk deel werkt iedereen zonder hulp. Typer en meelezer wisselen na elke functie.

| Stap op het werkblad | Inhoud | Tijd | Deel |
| --- | --- | --- | --- |
| 1 | Het hoofdprogramma, alsof de functies bestaan | 5 minuten | 1 |
| 2 | Voor elke functie een voorlopige versie | 3 minuten | 1 |
| 3 | Proefgegevens, uitvoeren, mijlpaal 2 | 5 minuten | 1 |
| 4 | Per functie: tests opschrijven, afmaken, los testen | 5 tot 7 minuten per functie | 2 |
| 5 | Alle tests van de kern-eisen, mijlpaal 3 | 4 minuten | 2 of thuis |

In deel 2 komen meestal twee functies af; de derde en de laatste tests zijn huiswerk. Wie bij moment 4 fout had, begint met jou aan stap 2. Wie mijlpaal 3 heeft, schrijft de eis en de test van de eerste uitbreiding.

Houd de tijd in de gaten:

- 0:24: help eerst wie nog geen draaiend hoofdprogramma heeft. Meestal ontbreekt een voorlopige versie (`NameError`).
- 0:30: wisbordvraag van slide 11.
- 0:44: "Bewaar een kopie met de naam van vandaag erin. Stuur het programma naar je partner. Schrijf je logboek."

Wat je vaak ziet, en wat je dan vraagt:

- Meteen een functie helemaal uitschrijven: "Draait je hoofdprogramma al?"
- Een voorlopige versie die `None` geeft: "Wat zegt je kaart bij eruit?"
- Testen door het menu door te klikken: "Welke uitkomst had je vooraf opgeschreven?"
- Een fout na twintig nieuwe regels: "Wanneer werkte het voor het laatst?" Zet zo nodig de nieuwe functies terug op hun voorlopige versie en voeg ze één voor één toe.
- De typer doet alles: laat wisselen; de regelvraag gaat over wat de ander typte.

Geef geen code. Wijs naar de functiekaart of naar de test.

**Huiswerk:** de kern afmaken en de tests van stap 5 invullen, ongeveer 25 minuten. Wie thuis iets verandert, stuurt het programma vóór de volgende les naar de partner. Nog geen uitbreiding.

## Afsluiting (exit-ticket)

**Slide 13, 4 minuten.** Eerst bewaren en doorsturen. Dan vier vragen op een briefje, alleen, met naam:

1. Schrijf de voorlopige versie op van één functie uit jullie programma. (doel 1)
2. Schrijf voor één functie twee tests op, een gewoon geval en een randgeval, met wat je verwacht. (doel 2)
3. Je programma werkte. Je typt een nieuwe functie en nu klopt de uitvoer niet. Waar zoek je het eerst, en waarom? (doel 3)
4. Welke functies zijn af en getest? Waar liep je vast?

Na de les: vraag 1 goed … %, `print` of de verkeerde soort … %. Vraag 2 met randgeval en verwachting … %. Vraag 3 "de nieuwe functie" … %. Bezoek in D1.24 eerst de tweetallen die bij vraag 4 nog geen functie af hebben. Wie bij vraag 2 twee gewone gevallen opschreef, krijgt bij mijlpaal 3 de vraag: "Wat doet deze functie met een lege lijst?" Heeft minder dan 80% vraag 3 goed, begin D1.24 dan met de vraag "Wanneer werkte het voor het laatst, en wat kwam er sindsdien bij?"

**Slide 14.** Vooruitblik: de kern werkt, volgende les komt er iets bij. En iets nieuws kan iets ouds breken.

## Differentiatie havo/vwo

- **Havo:** bij elke functie minstens één gewoon geval, bij minstens één functie ook een randgeval. De kern heeft drie functies.
- **Vwo:** bij minstens twee functies een randgeval, en bij mijlpaal 3 uitleggen waarom dat geval op de rand zit. De kern heeft drie of vier functies.
- **Sneller klaar:** na mijlpaal 3 de eis en de test van de eerste uitbreiding opschrijven, en bedenken welke functie daarvoor verandert. Typen begint in D1.24.
- **Meer steun nodig:** leg het werkblad van D1.19 (opdracht 2, een uitgeschreven geraamte) ernaast. Wie vastloopt op het menu, kijkt naar het menu op het werkblad.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Geraamte | geraamte | Het hoofdprogramma met voorlopige versies, dat draait maar nog niets nuttigs doet | De uitleenlijst met drie voorlopige versies | Een programma met alle functies af |
| Proefgegevens | proefgegevens | Vaste gegevens in je programma, zodat je niet steeds typt | Noor met twee spullen, Daan met één | Wat de gebruiker typt |
| Randgeval | randgeval | Een test op de rand van wat kan | `tel_spullen([], "Noor")` | `tel_spullen(spullen, "Noor")` |
| Zoekgebied | zoekgebied | De code die nieuw is sinds het laatst werkte | De zes regels van `tel_spullen` | Het hele programma |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Eerst alles typen gaat sneller | Twintig regels zonder uitvoeren | Slide 3: 31 regels tegenover 6 | "Wanneer werkte het voor het laatst?" | hypothese |
| Testen is kijken of het goed voelt | Klikt het menu door zonder verwachting | Slide 7, klik 0 | "Welke uitkomst had je opgeschreven?" | hypothese |
| Werkt het gewone geval, dan werkt het | Moment 4, A, B of D | Slide 7, klik 1 | Slide 7, klik 2: het randgeval vond een tweede fout | hypothese |
| De fout zit waar ik hem zie | Moment 5, B of C | Slide 3 | Zoek waar iets veranderd is | hypothese |
| Een voorlopige versie mag alles teruggeven | Slide 2, D | Slide 2: de kaart bepaalt de soort | Pak de functiekaart erbij | hypothese |
| Proefgegevens zijn vals spelen | Moment 3; "De gebruiker moet het toch typen?" | Slide 6 | Het toevoegen test je apart | hypothese |
| Na een reparatie alleen de mislukte test opnieuw | Voert één test uit | Slide 7, klik 4 | Laat alle tests opnieuw uitvoeren | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling; ze hebben ook dat van D1.22 bij zich).
- Een computer met Python per tweetal (bijvoorbeeld Thonny). Regel vooraf hoe leerlingen een bestand naar elkaar sturen.
- Het geraamte van de uitleenlijst klaar in de editor op het grote scherm, voor slide 6.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket, je lijst voor de regelvragen (score 0 tot en met 3 per leerling).
- De `NameError` en de `ZeroDivisionError` zijn in elke versie van Python 3 gelijk.
