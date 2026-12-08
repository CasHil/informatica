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

De opzet van het hele practicum (mijlpalen, tweetallen, beoordeling) staat in het [lesplan van D1.22](../D1.22-practicum-idee-en-ontwerp/lesplan.md). Het voorbeeld van de docent is alle vier de lessen de uitleenlijst.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. het geraamte van het eigen programma **laten draaien** (toepassen): het hoofdprogramma, voor elke functie een voorlopige versie die past bij de functiekaart, en proefgegevens. Je laat het zien door het programma zonder foutmelding uit te voeren en de voorlopige versie van één functie te schrijven;
2. een functie **afmaken** en los **testen** met tests die vooraf zijn opgeschreven: een gewoon geval en een randgeval (toepassen). Je laat het zien door voor één functie twee tests met een verwachting op te schrijven en de functie daarna af te maken;
3. bij een fout het zoekgebied **aanwijzen** (analyseren): wat er veranderd is sinds het programma voor het laatst werkte. Je laat het zien door te zeggen waar je als eerste zoekt en waarom.

Waarom dit ertoe doet: een eigen programma is groter dan alles wat de leerlingen tot nu toe hebben gebouwd, en er is geen antwoordblad. Wie alles typt en dan pas uitvoert, zoekt een fout in dertig regels. Wie na elke functie test, zoekt in zes. Dat verschil bepaalt of de kern vandaag af komt.

De doelen komen op slide 4, nadat de klas zelf heeft gezien bij wie de fout het snelst gevonden is. Het woord "zoekgebied" valt pas daarna. De slide toont per doel het werkwoord en het criterium.

**Dit is een practicumles, en de tijdsverdeling wijkt af van het lesmodel.** Er komt geen nieuwe Python bij. De werkwijze is die van D1.19; nieuw zijn drie kleine ideeën die het bouwen van een eigen programma makkelijker maken (zoekgebied, proefgegevens, een randgeval als test). De instructie duurt 17 minuten, er is geen aparte begeleide inoefening op papier, en de tweetallen bouwen 27 minuten. De controle van begrip zit in drie wisbordvragen, waarvan één halverwege het bouwen, en in het aftekenen van mijlpaal 2 en 3.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over een voorlopige versie, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3 | Laat twee leerlingen met dezelfde fout zien, onthult het zoekgebied | Schrijft twee getallen: hoeveel regels moet elk nalezen? |
| 0:07 | Leerdoelen en de route | 4, 5 | Benoemt de doelen, wijst les 2 aan | Luistert |
| 0:08 | Voordoen | 6, 7 | Zet proefgegevens in het geraamte, maakt één functie af met tests vooraf | Voorspelt de uitkomsten, wijst de regel met de fout aan |
| 0:14 | Controle van begrip | 8, 9 | Twee wisbordvragen | Schrijft, steekt op |
| 0:17 | Practicum, deel 1 | 10 | Tekent resterende ontwerpen af (mijlpaal 1), loopt rond | Typt het geraamte; een buurtweetal tekent mijlpaal 2 af |
| 0:30 | Controle van begrip | 11 | Wisbordvraag over de volgorde | Handen van het toetsenbord, schrijft, steekt op |
| 0:32 | Practicum, deel 2 | 12 | Loopt rond, tekent mijlpaal 3 af met een regelvraag | Maakt de functies één voor één af en test ze |
| 0:46 | Afsluiting | 13, 14 | Exit-ticket, huiswerk, vooruitblik | Bewaart, stuurt het programma naar de partner, vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6 en 7: 6 minuten, met een voorspelling van de klas bij klik 1 en klik 3 van slide 7.

Optelling: 3 + 4 + 1 + 6 + 3 + 13 + 2 + 14 + 4 = 50 minuten.

Loopt de les uit: slide 6 (proefgegevens) doe ik dan in één zin tijdens slide 7, waar de proefgegevens ook in beeld staan; dat scheelt anderhalve minuut. Scheelt dat te weinig, dan vervalt controle 3 (slide 9): het zoekgebied komt terug in het exit-ticket (vraag 3). Controle 4, het bewaren en doorsturen om 0:44 en het exit-ticket sla ik nooit over. Het practicum zelf kort ik niet in.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.19. De functiekaart zegt: `tel_spullen`, erin de lijst en een naam, eruit een getal. Welke voorlopige versie klopt?

- A `print(0)`
- B `return 0`
- C `return`
- D `return "nog niet af"`

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B. Een voorlopige versie geeft iets terug van de soort die de kaart belooft: hier een getal.
- Wie A kiest, haalt `print` en `return` door elkaar (D1.11). De functie geeft dan `None` terug, en het hoofdprogramma zegt "Noor heeft None spullen".
- Wie C kiest: een kale `return` geeft ook `None`.
- Wie D kiest, heeft de regel van D1.19 onthouden maar niet de kaart gelezen: er moet een getal uit komen. Met een tekst loopt het hoofdprogramma vast zodra het met de uitkomst wil rekenen.
- Vervolgvraag, mondeling: "En een functie waar niets uit komt, zoals `toon_lijst`?" Die print in zijn voorlopige versie dat hij nog niet af is: `print("toon_lijst: nog niet af")`.

- Ophaalvraag uit een eerdere unit (S.2), mondeling: "In S.2 voerde je het foute stappenplan van Sam uit. Hoe vond je de foute regel?" Door het plan regel voor regel uit te voeren tot het misging. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie dat niet weet, heeft nog geen manier om een fout te zoeken; dat heb ik straks nodig bij het zoekgebied.

Mijn brugzin: "Vandaag doe je dit voor je eigen functiekaarten. Over tien minuten draait je programma."

## Uitleg in kleine stappen

Er komt geen nieuwe Python bij. Elke stap is één klein idee over de werkwijze.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 | Een fout zit in wat nieuw is sinds de laatste keer dat het werkte (zelf ontdekt). Dat stuk heet het zoekgebied | Geen debugger, geen stap-voor-stap-knop |
| 1 | 6 | Proefgegevens: vaste gegevens in je programma, zodat je bij elke test niet alles opnieuw typt | Geen gegevens uit een bestand: dat is een uitbreiding |
| 2 | 7 | Schrijf de tests op vóór je uitvoert: een gewoon geval en een randgeval | Geen `assert`, geen testprogramma's (D2) |

Bewust niet in deze les:

- **Het geraamte voordoen.** Dat is D1.19, en de leerlingen hebben het daar zelf gedaan. Ik haal het op met slide 2 en laat mijn geraamte kort in de editor zien. De stappen staan op het werkblad.
- **Foute invoer opvangen.** Wie letters typt waar een getal moet, krijgt een `ValueError`. Dat mag in de kern. Het is een goede uitbreiding voor les 3.
- **Uitbreidingen.** Wie de kern af heeft, laat eerst mijlpaal 3 aftekenen. Daarna pas iets nieuws.

**Ontdekken (slide 3, 4 minuten).**

1. "Finn en Yara bouwen allebei mijn uitleenlijst. In de proefgegevens heeft Noor twee spullen. Bij allebei zegt het scherm: Noor heeft 1 spullen. Finn heeft alles getypt en toen één keer uitgevoerd. Yara heeft na elke functie uitgevoerd; alles werkte, tot ze `tel_spullen` typte." De blokken zijn stukken van het programma, met het aantal regels erbij.
2. "Hoeveel regels moet Finn nalezen om de fout te vinden? En Yara? Schrijf twee getallen op." Wisbordje, alleen, één minuut. Bordjes omhoog.
3. Klik 1: bij Finn is alles geel, 31 regels. "Finn weet van geen enkel stuk of het werkt." Klik 2: bij Yara alleen `tel_spullen`, 6 regels.
4. Een leerling zegt in eigen woorden waarom Yara minder hoeft te lezen. Dan klik 3 en de naam: het zoekgebied is wat nieuw is sinds de laatste keer dat het werkte.

De klas let op welke blokken geel zijn (nog niet getest) en een leerling verklaart waarom Yara minder hoeft te lezen.

**Verbinding:** op slide 6 en 7 koppel ik het geraamte en de voorlopige versies aan D1.19, en bij klik 3 van slide 7 de `None` aan `print` tegenover `return` uit D1.11.

Vragen die helpen: "Kan de fout bij Yara in `toon_lijst` zitten?" (bijna zeker niet: die werkte, en ze heeft hem niet veranderd), "Wat moet Finn doen om zijn zoekgebied kleiner te maken?"

## Voordoen (hardop denken)

**Slide 6, anderhalve minuut. Proefgegevens.** Ik laat eerst in de editor mijn geraamte zien: het hoofdprogramma met het menu en drie voorlopige versies. Ik voer het uit en kies `l` en `p`. "Het draait. Het doet nog niets nuttigs." Dan de slide.

"Voor ik een functie afmaak, bedenk ik hoe ik hem ga testen. Voor `toon_lijst` heb ik spullen in de lijst nodig. Moet ik die bij elke test opnieuw intypen? Daar heb ik geen zin in. Ik zet een vaste lijst in mijn programma: proefgegevens. Ik kies ze slim. Noor heeft twee spullen, Daan één, en Sam staat er niet in. Dan kan ik straks drie dingen testen zonder iets te typen."

**Slide 7, vier en een halve minuut. Eén functie afmaken.**

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik heb `tel_spullen` getypt. Voer ik nu het hele programma uit en kijk ik of het goed voelt? Nee. Ik schrijf eerst op wat ik verwacht." |
| 1 | "Een gewoon geval: Noor. In de proefgegevens heeft zij er twee, dus ik verwacht 2. Dan zoek ik de randen op. Iemand die niets heeft: Sam. Wat verwacht ik?" De klas zegt 0. "En de gekste lijst die ik kan bedenken: een lege. Ook 0. Zo'n test op de rand heet een randgeval." |
| 2 | "Nu pas uitvoeren. Ik zet drie regels met `print` onder mijn proefgegevens. Noor: 1. Dat is fout. Sam: 0, klopt. De lege lijst: `None`. Ook fout. Zonder de randgevallen had ik één fout gezien, nu zie ik er twee." |
| 3 | Eerst vragen: "Waar zoek ik?" Dan klikken. "De rest werkte al, dus in deze zes regels. `None` ken ik uit D1.11: de functie is geëindigd zonder bij een `return` te komen. Bij een lege lijst doet de lus niets. Mijn `return` staat dus ín de lus. En bij Noor gaat hij na het eerste spul al terug. Eén oorzaak, twee fouten: regel 6 staat één stap te ver naar rechts." |
| 4 | "Ik zet de `return` onder de lus. En dan niet alleen de test van Noor: alle drie opnieuw. 2, 0, 0. Nu is deze functie af en getest. Ik kruis hem aan op mijn werkblad, voer het hele programma nog één keer uit en bewaar." |

Ik loop de code regel voor regel na en zeg de waarden hardop ("Noor: de lus pakt het eerste spul, de teller is 1, en dan staat er `return`"). De klas voorspelt bij klik 1 wat de tests moeten geven en bij klik 3 waar ik zoek, en een leerling verklaart waarom de `return` te ver naar rechts staat. Haakt een tweetal af, dan ga ik een klik terug en laat ik één test met de hand nalopen.

Slotzin: "Eerst de tests opschrijven, dan uitvoeren. Dat is het hele werk van vandaag, voor elke functie opnieuw."

## Begeleide inoefening en controle van begrip

Vier controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2. Bij moment 2 tot en met 4 ga ik pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaan de tweetallen aan het werk.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Hoeveel regels moet Finn nalezen, en Yara? | 31 en 6 (of: alles, en alleen `tel_spullen`) | 3 | Niets: de getallen zijn het begin van het idee |
| 2 | 8 | Welke test is een randgeval voor `gemiddelde(cijfers)`? | C (`gemiddelde([])`) | 2 | Terug naar slide 7, klik 1: "Wat is de gekste lijst die je kunt bedenken?" |
| 3 | 9 | Na functie vier klopt de uitvoer niet. Waar zoek je? | A (in de vierde functie) | 3 | Slide 3 terug, klik 2 |
| 4 | 11 | Welke functie maak je als eerste af? | B (een die je los kunt testen) | 2 | D1.19 ophalen: `geef_oordeel` kon je testen zonder de rest |
| Aftekenen | 10 | Mijlpaal 2: het geraamte draait (door een buurtweetal) | Zie hieronder | 1 | Niet aftekenen; eerst laten draaien |
| Aftekenen | 12 | Mijlpaal 3: de kern werkt (door mij, met een regelvraag) | Zie hieronder | 2, 3 | Niet aftekenen; het tweetal komt terug |

**Ik doe, wij doen, jij doet in dit practicum.** Eén functie afmaken doe ik voor (slide 7). Het geraamte is het "wij"-deel: de werkwijze is bekend uit D1.19, de stappen staan op het werkblad en een buurtweetal controleert. De functies van de kern maakt elk tweetal daarna zelf af.

Wat de foute antwoorden betekenen:

- Moment 2, antwoord A, B of D: de leerling ziet een randgeval als "een andere invoer". Alle drie zijn gewone gevallen: een lijst met een paar cijfers. Een randgeval zit op de rand van wat kan: niets, één, het grootste, precies op de grens. Vervolgvraag: "Wat gebeurt er bij `gemiddelde([])`?" Delen door 0: een `ZeroDivisionError`.
- Moment 3, antwoord B (in het hoofdprogramma) of C (in de eerste functie): de leerling zoekt waar hij de fout ziet of waar het programma begint, niet waar iets veranderd is. Antwoord D (van boven naar beneden): dat is Finn.
- Moment 4, antwoord A (de moeilijkste): dan zit je lang zonder iets wat werkt. Antwoord C of D: de volgorde maakt uit. Een functie die je los kunt testen, geeft meteen zekerheid, en vaak heeft een andere functie hem nodig.

**Mijlpaal 2: het geraamte draait.** Een buurtweetal dat zelf een draaiend geraamte heeft, tekent af. Het kijkt naar drie dingen, die op het werkblad staan: het programma start zonder foutmelding, elke functie van de functiekaarten bestaat en heeft de goede parameters, en bij elke keuze in het programma gebeurt iets (al is het "nog niet af"). Ik teken mijlpaal 2 niet zelf af: ik gebruik deze minuten voor de ontwerpen die in D1.22 nog niet waren goedgekeurd, voor de tweetallen van wie de exit-tickets van D1.22 niet overeenkwamen, en voor de leerlingen die daar bij een functie "eruit: print" schreven. Hun vraag ik wat hun voorlopige versie teruggeeft.

**Mijlpaal 3: de kern werkt.** Het tweetal steekt de hand op. Ik doe drie dingen:

1. Ik kijk of bij elke kern-eis een test op het werkblad staat, met de uitkomst erbij.
2. Het tweetal voert twee tests uit die ik aanwijs. Vwo: één daarvan is een randgeval.
3. Ik stel elke leerling één **regelvraag**: ik wijs een regel aan in een functie die de ánder heeft getypt. De vragen staan in de antwoorden. Het antwoord noteer ik op mijn lijst (0 tot en met 3); het telt mee voor het onderdeel "je eigen code uitleggen".

Wie mijlpaal 3 in deze les niet haalt, laat hem aftekenen in D1.24 tijdens practicum deel 1. Daar is tijd voor gemaakt.

## Zelfstandig werken

**Slide 10 en 12, samen 27 minuten**, met de wisbordvraag van slide 11 ertussen. Begin pas als moment 2 goed ging. Ging het niet goed, dan neem ik eerst moment 2 nog eens door met een tweede voorbeeld.

De instructie telt mee in de 27 minuten en staat ook op slide 10 en 12:

- Wat: deel 1 stap 1 tot en met 3 van het werkblad, deel 2 stap 4 en 5. Havo en vwo hebben eigen basiseisen (zie Differentiatie).
- Hoe: in het tweetal, typer en meelezer, na elke functie wisselen. De eerste twee minuten van elk deel werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: deel 1 dertien minuten, deel 2 veertien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan een ander tweetal, dan ik.
- Het werk: een buurtweetal tekent mijlpaal 2 af, ik teken mijlpaal 3 af. Wat niet af is, is huiswerk.
- Klaar: de eis en de test van de eerste uitbreiding uitschrijven.

| Stap op het werkblad | Soort | Inhoud | Richttijd | Deel |
| --- | --- | --- | --- | --- |
| 1 | synthese | Het hoofdprogramma typen, alsof de functies bestaan | 5 minuten | 1 |
| 2 | synthese | Voor elke functie een voorlopige versie | 3 minuten | 1 |
| 3 | synthese | Proefgegevens erin, uitvoeren, mijlpaal 2 | 5 minuten | 1 |
| 4 | synthese | Per functie: tests opschrijven, afmaken, los testen, hele programma uitvoeren | 5 tot 7 minuten per functie | 2 |
| 5 | vastzetting | Alle tests van de kern-eisen; mijlpaal 3 | 4 minuten | 2 of thuis |

Alle stappen zijn het eigen programma van het tweetal; mijn voorbeeld van de uitleenlijst op slide 7 is de demo. Wie bij moment 2 fout had, werkt de eerste minuten met mij aan stap 2, de makkelijkste stap, en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij stap 1 tot en met 3 vraag ik "Wat is jullie volgende stap?", bij stap 4 en 5 "Welke uitkomst had je vooraf opgeschreven, en hoe controleer je dat?".

Haalbaarheid: het geraamte van de uitleenlijst is 22 regels. Een tweetal typt dat in 13 minuten als het ontwerp klaarligt. In deel 2 (14 minuten) komen twee functies af. De derde functie en de laatste tests zijn voor de meeste tweetallen huiswerk. Dat is zo gepland: mijlpaal 3 kan tot in D1.24.

Tijdbewaking:

- 0:24: wie nog geen draaiend hoofdprogramma heeft, help ik eerst. Meestal ontbreekt er een voorlopige versie (`NameError`).
- 0:30: wisbordvraag van slide 11.
- 0:44: "Bewaar je programma als kopie met de naam van vandaag erin. Stuur het naar je partner. Schrijf je logboek."

Wat ik veel zie, en wat ik dan vraag:

- Een tweetal dat meteen de eerste functie helemaal uitschrijft: "Draait je hoofdprogramma al?"
- Een voorlopige versie die `None` geeft: "Wat zegt je kaart bij eruit?"
- Testen door het menu door te klikken: "Welke uitkomst had je vooraf opgeschreven?"
- Een fout na twintig nieuwe regels: "Wanneer werkte het voor het laatst? Wat is er sindsdien bij gekomen?" Zo nodig: zet de nieuwe functies terug op hun voorlopige versie en voeg ze één voor één weer toe.
- De typer doet alles: ik laat ze wisselen, en de regelvraag gaat straks over wat de ander typte.

Ik geef geen code. Ik wijs naar de functiekaart of naar de test.

**Huiswerk:** de kern afmaken en alle tests van stap 5 invullen. Havo en vwo ongeveer 25 minuten; wie mijlpaal 3 al heeft, is klaar. Vwo zorgt dat bij minstens twee functies een randgeval is getest. De partners spreken af wie wat doet, en wie thuis iets verandert, stuurt het programma vóór de volgende les naar de ander. Een uitbreiding bouwen mag nog niet: eerst mijlpaal 3.

## Afsluiting (exit-ticket)

**Slide 13, 4 minuten.** Eerst bewaren en doorsturen. Dan vier vragen op een briefje, alleen, naam erop, inleveren bij de deur:

1. Schrijf de voorlopige versie op van één functie uit jullie programma. (doel 1, laten draaien)
2. Schrijf voor één functie twee tests op: een gewoon geval en een randgeval, met wat je verwacht. (doel 2, testen)
3. Je programma werkte. Je typt een nieuwe functie en nu klopt de uitvoer niet. Waar zoek je het eerst, en waarom? (doel 3, aanwijzen)
4. Welke functies zijn af en getest? Waar liep je vast?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, `print` of een tekst waar een getal moet … %, anders … %. Vraag 2: gewoon geval en randgeval met verwachting … %, twee gewone gevallen of geen verwachting … %, anders … %. Vraag 3: de nieuwe functie … %, in het hoofdprogramma of overal … %, anders … %. Is minder dan 80% goed bij vraag 3, dan begin ik de volgende les met de vraag "Wanneer werkte het voor het laatst, en wat is er sindsdien bij gekomen?" bij een fout in een eigen programma. Is minder dan 80% goed bij vraag 2, dan vraag ik aan het begin van de volgende les bij een functie naar het randgeval.

Na de les sorteer ik de briefjes op vraag 4. De tweetallen die nog geen functie af hebben, bezoek ik in D1.24 het eerst. Wie bij vraag 2 twee gewone gevallen opschrijft, krijgt bij mijlpaal 3 de vraag: "Wat doet deze functie met een lege lijst?"

Slide 14 is de vooruitblik: de kern werkt, volgende les komt er iets bij. En dan blijkt dat iets nieuws iets ouds kan breken.

## Differentiatie havo/vwo

- **Havo:** bij elke functie minstens één test met een gewoon geval; bij minstens één functie ook een randgeval. De kern heeft drie functies.
- **Vwo:** bij minstens twee functies een randgeval, en het tweetal legt bij mijlpaal 3 uit waarom juist dat geval op de rand zit. De kern heeft drie of vier functies; de vierde mag ook bij een uitbreiding komen.
- **Sneller klaar (beide):** na mijlpaal 3 de eis en de test van de eerste uitbreiding uitschrijven in het logboek of op de achterkant van dit werkblad (het werkblad van D1.24 krijgen ze volgende les en heeft er een tabel voor), en bedenken welke functie daarvoor verandert. Typen aan de uitbreiding begint in D1.24.
- **Meer steun nodig:** het werkblad van D1.19 (opdracht 2) ernaast: daar staat een geraamte uitgeschreven. Wie vastloopt op het hoofdprogramma met een menu, kijkt naar het menu van de uitleenlijst op het werkblad.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Geraamte | geraamte | Het hoofdprogramma met voor elke functie een voorlopige versie, dat draait maar nog niets nuttigs doet | De uitleenlijst met drie voorlopige versies | Een programma met alle functies af |
| Proefgegevens | proefgegevens | Vaste gegevens in je programma, zodat je bij een test niet alles opnieuw typt | Noor met twee spullen, Daan met één | Gegevens die de gebruiker typt |
| Randgeval | randgeval | Een test op de rand van wat kan | `tel_spullen([], "Noor")` | `tel_spullen(spullen, "Noor")` met een gewone lijst |
| Zoekgebied | zoekgebied | Het stuk code dat nieuw is sinds de laatste keer dat het werkte | De zes regels van `tel_spullen` | Het hele programma |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Eerst alles typen, dan testen gaat sneller | Twintig nieuwe regels zonder één keer uitvoeren | Slide 3: 31 regels tegenover 6 | "Wanneer werkte het voor het laatst?" | Hypothese |
| Testen is kijken of het goed voelt | Klikt het menu door zonder verwachting | Slide 7, stand 0: eerst opschrijven wat je verwacht | Vraag: "Welke uitkomst had je vooraf opgeschreven?" | Hypothese |
| Als het gewone geval werkt, werkt het | Alleen tests met "gewone" invoer; antwoord A, B of D bij moment 2 | Slide 7, klik 1: ook de rand testen | Slide 7, klik 2: het randgeval liet een tweede fout zien | Hypothese |
| De fout zit waar ik hem zie | Zoekt in het hoofdprogramma omdat daar de uitvoer verschijnt; antwoord B of C bij moment 3 | Slide 3: wie zoekt in alles, leest 31 regels | Moment 3: zoek waar iets veranderd is | Hypothese |
| Een voorlopige versie mag alles teruggeven | `return "nog niet af"` voor een functie die een getal belooft; antwoord D bij de ophaalvraag | Slide 2: de kaart bepaalt de soort | De functiekaart erbij pakken | Hypothese |
| Proefgegevens zijn vals spelen | "Maar de gebruiker moet het toch zelf typen?" | Slide 6: proefgegevens zijn er om niet steeds te typen | Het toevoegen test je met een eigen test | Hypothese |
| Na een reparatie alleen de mislukte test opnieuw doen | Voert één test uit na het herstellen | Slide 7, klik 4: alle drie opnieuw | Alle tests opnieuw laten uitvoeren | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.23` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling: de bouwstappen, de afteklijst voor mijlpaal 2, de testtabellen en het logboek. De leerlingen hebben ook het werkblad van D1.22 bij zich.
- [Antwoorden](antwoorden.md): het geraamte en de kern van de uitleenlijst met testuitvoer, een kern bij elk idee uit het menu, de regelvragen en de criteria voor mijlpaal 2 en 3.
- Een computer met Python per tweetal (bijvoorbeeld Thonny). Controleer vooraf hoe leerlingen een bestand naar elkaar sturen of in een gedeelde map zetten.
- Het geraamte van de uitleenlijst klaar in de editor op het grote scherm, voor slide 6.
- Wisbordjes en stiften, briefjes voor het exit-ticket, mijn lijst voor de regelvragen (in de antwoorden van D1.25).
- Het onderdeel `Zoekgebied` (slide 3) dient doel 3, het onderdeel `FunctieTest` (slide 7) dient doel 2 en de proefgegevens op slide 6 dienen doel 1.
- Slide 3 gebruikt het eigen onderdeel `Zoekgebied`, slide 7 het eigen onderdeel `FunctieTest`, slide 5 het gedeelde onderdeel `Route` (in `addon/components/`). Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Deze les toont geen foutmelding op een slide. In de antwoorden staan een `NameError` en een `ZeroDivisionError`; de laatste regel daarvan is in elke versie van Python 3 gelijk. De uitvoer in de antwoorden is gemaakt met Python 3.13.
