# Lesplan R2.3: Klopt het model? Vergelijken met metingen

| | |
| --- | --- |
| **Code** | R2.3 |
| **Domein** | R Computational science, subdomein R2 Simuleren |
| **Eindtermen** | R2 (modellen en simulaties gebruiken om een verschijnsel te onderzoeken: een model toetsen aan metingen), R1 (modelleren: een instelling van een model afstellen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R2.2 Eenvoudige regels, ingewikkeld gedrag |
| **Volgende les** | R2.4 Proeven doen met een simulatie |
| **Voorkennis** | de woorden toestand, modelregel, instelling en factor, en `temp = temp - factor * (temp - kamer)` (R1.2); een model dat per stap een toestand verandert, in een lus (R1.2, R1.3); rekenen met expressies (D1.4); een lus met een totaal en `for i in range(...)` (D1.8); lijsten en indexen, en `for i in range(len(lijst))` (D1.13, D1.14); functies met een parameter en `return` (D1.10, D1.11) |

**Overdracht.** Van R1.2 komen de woorden *toestand*, *modelregel*, *instelling* en *factor*, en de regel `temp = temp - factor * (temp - kamer)`. In R1.2 was de tijdstap 5 minuten en de factor ongeveer 0,1. Van R1.3 komt het woord *tijdstap*: hier is de tijdstap 1 minuut, daarom is de factor ongeveer 0,03 (in R1.3 zag de klas dat een kleinere stap een andere uitkomst geeft; de metingen zijn wel elke 5 minuten). De les opent met een ophaalvraag uit R1.2. R1.2 beloofde dat de vraag "is een afwijking van een paar graden goed genoeg?" later in het thema terugkomt: dat is deze les. Het woord *parameter* vermijd ik, zoals R1.1 doet, omdat het in D1.11 iets anders betekent (een naam in een functie). Van R1.4 en R2.1 gebruik ik niets: de thee heeft geen toeval. Van R2.2 komt alleen de brug (slide 19 van R2.2: klopt een model met de werkelijkheid?); verder is R2.2 niet nodig.

**Nieuw in deze les.** `abs` en de woorden *afwijking*, *gemiddelde afwijking* en *afstellen* (nergens eerder gegeven; `abs` staat in geen enkele les van D). Een lus over twee lijsten met één index `i` is D1.14. De leerlingen hebben nog geen model met metingen vergeleken en kennen `abs` niet.

**Overdracht naar R2.4.** R2.4 draait de epidemie van R2.1 vaak en neemt het gemiddelde; het gemiddelde nemen kennen ze al uit R1.4. De vooruitblik van deze les (toeval, elke run iets anders) is de opening van R2.4.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de afwijking van een model ten opzichte van metingen **berekenen**, per meetpunt en gemiddeld (toepassen). Je laat het zien door de gemiddelde afwijking van twee modellen uit te rekenen en te zeggen welk van de twee beter past (controle 1, 2 en 4, opdracht 1);
2. een instelling van het model (hier de factor) **afstellen** door een paar waarden te proberen (toepassen). Je laat het zien door uit een tabel de factor met de kleinste gemiddelde afwijking te kiezen en een nieuwe waarde te noemen die je probeert (opdracht 2, exit-ticket vraag 2);
3. **uitleggen** waarom een afgesteld model nog getoetst moet worden op nieuwe metingen (begrijpen). Je laat het zien door op te schrijven waarom een kleine afwijking op de eerste metingen niet genoeg is (controle 3, opdracht 3, exit-ticket vraag 3).

Waarom dit ertoe doet: een simulatie die er mooi uitziet, is nog geen antwoord. Wetenschappers vertrouwen een model pas als het getoetst is aan metingen die het model niet kende. Daar zit het verschil tussen een plaatje en een bewering.

De doelen komen op slide 5, na de ontdekking dat je met je ogen niet kunt zeggen welk model beter is. Dat is een bewuste keuze: de leerlingen voelen zelf dat ze een getal nodig hebben, en daarna krijgt dat getal een naam. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de afkoelregel, wisbordjes, en een traceervraag uit D1.14 | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4 | Laat metingen en twee modellen zien, vraagt "welke past beter?" | Kiest A of B, zoekt met een buur een manier om één getal te maken |
| 0:10 | Leerdoelen | 5 | Benoemt de doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 en 2 | 6, 7 | Afwijking, daarna gemiddelde afwijking met `abs` | Zegt het teken van een afwijking |
| 0:14 | Controle van begrip 1 | 8 | Wisbordvraag over plus en min | Schrijft, steekt op |
| 0:15 | Voordoen | 9 | Denkt hardop bij de berekening in code | Kijkt, zegt vanaf ronde 2 de afwijking voor |
| 0:20 | Controle van begrip 2 | 10 | Wisbordvraag: rekenen | Schrijft, steekt op |
| 0:22 | Uitleg stap 3 | 11, 12 | Probeert factoren, laat de lus zien | Voorspelt hoger of lager |
| 0:26 | Uitleg stap 4 | 13 | Stelt af op de eerste metingen, toetst op de rest | Zegt welk getal hij meer vertrouwt |
| 0:28 | Controle van begrip 3 | 14 | Wisbordvraag: wanneer vertrouw je het model | Schrijft, steekt op |
| 0:29 | Uitleg stap 4, vervolg | 15 | Dezelfde factor, een ander glas | Voorspelt: past het ook hier? |
| 0:31 | Begeleide inoefening en controle 4 | 16 | Ik doe, wij doen, jij doet; controle op het wisbordje | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het afstellen en toetsen op slide 11 tot en met 13: 6 minuten, waarin de klas steeds voorspelt en op slide 14 een controlemoment volgt.

Optelling: 3 + 7 + 1 + 3 + 1 + 5 + 2 + 4 + 2 + 1 + 2 + 6 + 9 + 3 + 1 = 50 minuten. Het exit-ticket duurt 3 minuten, de vooruitblik 1 minuut.

Loopt de les uit: sla slide 12 (de lus) over en sla slide 15 (het glas) over; de glasopdracht (opdracht 4) is dan huiswerk. Sla controle 3, controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag: een kop thee van 90 graden, een kamer van 20 graden. Wat is `temp` na `temp = temp - 0.03 * (temp - 20)`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (87,9), want 90 min 0,03 keer 70.
- Wie A (90) kiest, ziet niet dat de regel de waarde verandert.
- Wie C (2,1) kiest, geeft alleen de daling. Vraag: "En wat is temp zelf?"
- Wie D (70) kiest, geeft het verschil met de kamer. Vraag: "Waar komt 0,03 in je antwoord voor?"
- Vervolgvraag, mondeling: "Wat is het getal 0,03? Hoe noemden we dat in R1.2?" De factor, een instelling van het model. In deze les kiezen we hem niet, we zoeken hem.

- Tweede vraag, mondeling, een traceervraag uit D1.14 (een eerdere unit): `getallen = [4, 7, 1]`, `totaal = 0`, dan `for i in range(len(getallen)): totaal = totaal + getallen[i]`. "Wat is `totaal` aan het eind?" Twaalf. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 3 zegt, geeft `len(getallen)`; wie 1 zegt, pakt alleen het laatste element. Wie hier fout zit, loopt de lus op slide 9 straks niet goed na: ik loop dan eerst deze drie rondes op het bord.
- Staat in het exit-ticket van R2.2 dat meer dan 20% de rij en kolom of de index verwarde, dan laat ik hier eerst op het bord zien dat een index bij 0 begint, met `model[0]` als eerste getal.

Mijn brugzin: "Dit is een model van afkoelende thee. Maar klopt het ook? Daar gaat deze les over."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Met je ogen kun je twee modellen niet vergelijken: je hebt één getal nodig (zelf ontdekt) | Nog geen namen |
| 1 | 6 | De afwijking van één meetpunt: model min meting, met teken | Nog niet gemiddeld |
| 2 | 7 | De gemiddelde afwijking: afstanden zonder teken, opgeteld en gedeeld door het aantal | Geen kwadraten (vwo, opdracht 6) |
| 3 | 11, 12 | Afstellen: probeer waarden voor de factor, kies de kleinste gemiddelde afwijking | Geen slimme zoekmethode, alleen proberen |
| 4 | 13, 14, 15 | Toetsen: een model dat past op de metingen van het afstellen is nog niet bewezen; nieuwe metingen zeggen meer | Geen statistiek, geen betrouwbaarheid in procenten |

**Verbinding:** op slide 9 wijst de klas bij elke klik het streepje en het getal van slide 4 aan waar dezelfde afwijking stond (van weergave naar weergave: de grafiek en de code), en slide 2 koppelt de afkoelregel uit R1.2 aan de vraag of het model klopt (de vorige les).

**Demo's (slide 3, 11 en 15).** Bij elke demo voorspelt de klas eerst. Op slide 3 let de klas op of de lijn boven of onder de punten loopt en een leerling verklaart zijn keuze. Op slide 11 let de klas op het getal onder de grafiek en een leerling verklaart waarom de afwijking daalt en dan weer stijgt. Op slide 15 let de klas op de richting van de afwijkingen en een leerling verklaart waarom het glas anders is dan de mok.

Bewust niet in deze les: de vraag of dit model de natuurkunde van afkoeling correct beschrijft, en meerdere instellingen tegelijk afstellen.

**Ontdekken (slide 3 en 4, 7 minuten).**

1. Slide 3. "Dit zijn metingen van een kop thee, elke vijf minuten. Ze zijn verzonnen, maar gemaakt zoals echte metingen. Hier is model A. En hier model B. Welk model past beter?" Klik 1 en 2 laten model A en B zien. Iedereen schrijft A of B op het wisbordje, op mijn teken tegelijk omhoog. Ik tel hardop en vraag per kamp "waarom?". De klas is meestal verdeeld: A zit steeds erboven, B zit eronder en aan het begin dichter bij de punten.
2. Slide 4. Klik 1: de afstand van model A tot elke meting, met het verschil erbij (model min meting). Klik 2: hetzelfde voor model B. "Je hebt nu twaalf getallen per model. Hoe maak je er één getal van, zodat je kunt kiezen?" Tweetallen, 30 seconden. Twee of drie ideeën horen. "Optellen" komt zeker; ik laat het liggen en zeg: "dat probeert een lijst plus en min, zo meteen kijken we daarnaar."
3. Klik 3: de gemiddelde afwijking van beide modellen. A: 6,1 graden. B: 5,1 graden. "B wint, met één graad. Kon je dat zien?" Nee. Dat is de ontdekking: bij een nipt verschil heb je een getal nodig.

Vragen die helpen: "Waarom dat model?", "Wat zou je liever willen weten: of het model steeds te hoog zit, of hoeveel het er gemiddeld naast zit?"

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** De berekening van de gemiddelde afwijking, in code. Het model is hier afgerond op hele graden, zodat de sommen kloppen op papier. Eén klik per denkstap. Ik zeg bij elke ronde dezelfde zin: "Eerst het verschil van dit punt, dan abs, dan erbij."

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Dit is wat het model zegt op minuut 10, 20, 30 en 40. Afgerond op hele graden, anders rekent het niet fijn." |
| 2 | "Dit is wat we maten, op dezelfde minuten. Let op: dezelfde volgorde, dus plek 0 hoort bij plek 0." |
| 3 | "Ik begin met totaal 0, net als bij het optellen van een lijst." |
| 4 | "Punt 0. Model 72 min meting 72 is 0. Geen verschil." |
| 5 | "abs van 0 is 0, dus het totaal blijft 0." |
| 6 | "Punt 1. 58 min 60 is min 2. Het model zit te laag." |
| 7 | "abs haalt het min weg: 2. Totaal is nu 2." |
| 8 | "Punt 2. 48 min 51 is min 3." |
| 9 | "abs: 3. Totaal 2 plus 3 is 5." |
| 10 | "Punt 3. 41 min 43,5 is min 2,5." |
| 11 | "abs: 2,5. Totaal 7,5." |
| 12 | "Nu delen door het aantal punten, 4. 7,5 gedeeld door 4 is 1,875. Gemiddeld zit dit model 1,9 graden ernaast." |

Ik loop de code regel voor regel na en zeg de waarden van `i`, `verschil` en `totaal` hardop. Haakt een leerling af, dan stop ik bij die ronde en laat ik de klas het verschil van dat punt zelf zeggen met de twee lijsten naast elkaar, voordat ik klik. Vanaf klik 6 laat ik de klas het verschil zelf zeggen voor ik klik. Ik benoem expliciet dat de lus dezelfde vorm heeft als het totaal in D1.8 en dat `i` hier de plek in beide lijsten is (D1.14). In het echte programma op het werkblad (opdracht 5) zijn de lijsten langer en wordt het model door een functie uitgerekend.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Na een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, voordat het zelfstandig werken begint.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Afwijkingen +3, −3, +3, −3: past dit model goed? | C: nee, het zit steeds 3 ernaast | 1 | Slide 7 nog eens: abs haalt het teken weg. Voorbeeld +2 en −2 op het bord |
| 2 | 10 | Afwijkingen −2, +1, −1, +4, +2: gemiddelde afwijking? | A: 2 | 1 | De som stap voor stap op het bord, met abs per getal |
| 3 | 14 | Wanneer vertrouw je een afgesteld model? | D: als het ook klein is op nieuwe metingen | 3 | Slide 13 afspelen en vragen: "Welk getal vertrouw je meer, 0,5 of 1,3?" |
| 4 | 16 | Gemiddelde afwijking van factor = 0,030 in de tabel (werkblad opdracht 1) | 2,2 | 1, 2 | Opdracht 1 nog een keer samen, op het bord |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A of B: de leerling laat plus en min elkaar opheffen. Antwoord D: de leerling maakt van een afwijking een snelheid. Vraag welk getal hij bedoelt.
- Moment 2, antwoord B (0,8): plus en min zijn tegen elkaar weggestreept, 4 gedeeld door 5. Antwoord C (10): vergeten te delen door het aantal. Antwoord D (4): de grootste afwijking gepakt.
- Moment 3, antwoord B en C: de leerling vertrouwt op wat het model al kende. Antwoord A: "het draait" is niet "het klopt".
- Moment 4, antwoord 0,0 of een klein getal: rekent met plus en min. Antwoord 11,2: vergat te delen. Antwoord 3,2: pakte de grootste afwijking.

**Begeleide inoefening (slide 16, 6 minuten), werkblad opdracht 1.** Vijf meetpunten, twee modellen (factor = 0,025 en factor = 0,030).

- Ik doe: de afwijking van minuut 10 bij factor = 0,025 (74,3 min 72,0 is +2,3). Ik zeg: "Model min meting, en dan zonder teken."
- Wij doen: de rest van factor = 0,025 en het gemiddelde. De klas zegt voor, ik schrijf op het bord (2,3 + 2,2 + 1,8 + 1,9 + 1,2 = 9,4, gedeeld door 5 is 1,9).
- Jij doet: factor = 0,030, alleen. Na ongeveer drie minuten: controle 4, het gemiddelde op het wisbordje op één decimaal. Daarna klik: 2,2.
- Als de klas 1,9 en 2,2 heeft, vraag ik: "Welk model past beter op deze vijf punten?" Dat is factor = 0,025. "En wat is de beste factor van alle?" Dat kunnen ze nog niet weten; dat is de stap van straks.

## Zelfstandig werken

**Slide 17, 9 minuten.** Begin pas als controle 3 en 4 goed gingen. Gingen ze niet goed, maak dan eerst opdracht 1 samen af en kort het zelfstandig werken in.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3, vwo opdracht 2, 3 en 4a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 4 of 5d.

| Opdracht | Soort | Inhoud | Richttijd | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Een factor kiezen uit een tabel met afwijkingen | 3 minuten | in de les | in de les |
| 3 | verdieping | Toetsen op nieuwe metingen: drie vragen | 4 minuten | in de les | in de les |
| 4a | verdieping | Het glas: wat valt op aan de tekens? | 2 minuten | huiswerk | in de les |
| 4b, 4c | verdieping | Het glas: wat betekent dat, en welke kant de factor op moet? | 6 minuten | huiswerk | huiswerk |
| 5 | synthese | Python: het programma uit de les zelf draaien en aanpassen (computer) | 20 minuten met opstarten | huiswerk | huiswerk |
| 6 | synthese | Kwadraten in plaats van afstanden (vwo, redeneren) | 7 minuten | extra | huiswerk |

Havo werkt 7 minuten aan opdracht 2 en 3 en heeft 2 minuten over voor opdracht 4a als het sneller gaat. Vwo werkt 9 minuten aan opdracht 2, 3 en 4a. Ik loop eerst langs de leerlingen die bij controle 2 of 4 twijfelden en laat ze samen opdracht 2a uitrekenen: dat is de makkelijkste opdracht. Wie bij controle 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan die opdracht en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Hoe controleer je dat?", bij opdracht 4 "Wat is je volgende stap?".

**Huiswerk:** havo ongeveer 30 minuten (opdracht 4 en 5, waarvan 5 minuten opstarten van de computer). Vwo ongeveer 35 minuten (opdracht 4b en 4c, 5 en 6). Opdracht 5 heeft een computer nodig; wie die thuis niet heeft, doet opdracht 5a en 5b op papier (voorspellen van de uitvoer) en krijgt de rest in een volgende les.

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten (0:46 tot 0:49).** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Afwijkingen: 1, −3, 2, 0. Wat is de gemiddelde afwijking? (doel 1, antwoord 1,5)
2. Je probeert drie waarden voor de factor: 0,025 geeft 1,7; 0,030 geeft 2,0; 0,035 geeft 5,1. Wat probeer je nu? (doel 2, goed is een waarde tussen 0,025 en 0,030, of kleiner dan 0,030)
3. Waarom meet je ook opnieuw voor je een model vertrouwt? (doel 3, goed is: een model dat is afgesteld past op de metingen die het kende; nieuwe metingen laten zien of het ook klopt)

Na de les noteer ik per antwoord het percentage. Vraag 1: 1,5 … %, 0 … %, anders … %. Vraag 2: een waarde tussen 0,025 en 0,030 … %, anders … %. Vraag 3: nieuwe metingen toetsen … %, anders … %. Antwoord 0 bij vraag 1 betekent: plus en min opgeheven. Heeft minder dan 80% vraag 1 goed, dan begin ik de volgende les (R2.4) met één extra rekenvoorbeeld met plus, min en `abs`, voordat de vooruitblik aan bod komt. Heeft minder dan 80% vraag 3 goed, dan laat ik aan het begin van R2.4 de laatste klik van slide 13 van deze les nog eens zien (0,5 op de eerste metingen en 1,3 op de nieuwe).

**Vooruitblik (halve minuut):** "Vandaag klopte de uitkomst van het model elke keer weer. Volgende les zit er toeval in het model, en geeft elke run iets anders. Hoe doe je dan een proef?" Dat is de opening van R2.4.

## Differentiatie havo/vwo

- **Havo:** opdracht 2 en 3 in de les. Het getal dat telt is de gemiddelde afwijking; de redenering waarom nieuwe metingen nodig zijn, blijft bij het voorbeeld van Noor en Daan (opdracht 3). Opdracht 4 is huiswerk, 6 vervalt.
- **Vwo:** opdracht 4a erbij in de les, en opdracht 4b en 4c: aan het teken van de afwijkingen zie je wat het model mist (steeds te hoog betekent: de thee koelt sneller af dan het model denkt). Opdracht 6: waarom je soms kwadraten gebruikt in plaats van afstanden (twee modellen met dezelfde gemiddelde afwijking, waarvan één een grote uitschieter heeft).
- **Sneller klaar (beide):** opdracht 5d, de beste factor voor het glas zoeken.
- **Meer steun nodig:** opdracht 1 nog een keer, met factor = 0,020 en 0,035 uit de tabel van slide 4.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Afwijking | afwijking | Het verschil tussen model en meting in één punt, met een teken | +6,7 voor model A in minuut 20 | De gemiddelde afwijking van het hele model |
| Gemiddelde afwijking | gemiddelde afwijking | Het gemiddelde van de afwijkingen zonder teken | 1,9 graden bij factor = 0,025 | De som van de afwijkingen met plus en min |
| Afstellen | afstellen | De instelling zo kiezen dat de gemiddelde afwijking het kleinst is | Factor = 0,027 kiezen uit de tabel | Een nieuwe meting doen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Plus en min heffen elkaar op, dus de som van de afwijkingen is een goed getal | Antwoord A of B bij moment 1, of 0,8 bij moment 2 | Bij slide 6 steeds zeggen dat het teken de richting geeft, niet de grootte | Slide 8: "het zit steeds 3 ernaast". abs haalt het teken weg | Hypothese |
| Het model dat het mooist door de punten gaat, is het beste | Kiest op het oog bij de ontdekking | Eerst laten kiezen met een wisbordje en pas daarna het getal tonen | Slide 4: B lijkt slechter, maar 5,1 is minder dan 6,1 | Hypothese |
| Een kleine afwijking bewijst dat het model klopt | "0,5 is klein, dus klaar" (opdracht 3c) | Op slide 13 de eerste metingen en de nieuwe metingen apart tonen | Slide 13: nieuwe metingen geven 1,3 | Hypothese |
| De beste factor geldt voor elke beker | Zegt bij slide 15 dat factor = 0,028 "toch gewoon klopt" | Eerst laten voorspellen of dezelfde factor past (slide 15) | Slide 15: voor het glas past 0,039 | Hypothese |
| Een model dat past, bewijst de natuurkunde erachter | "Dus de thee koelt zo af" | Zeggen dat een model bij deze metingen past in deze situatie | Zeg: dit model past bij deze metingen in deze situatie; meer niet | Hypothese |
| Afstellen is vals spelen | "Je kiest de factor zo dat het goed lijkt" | Bij slide 13 zeggen dat afstellen mag als je daarna toetst | Afstellen mag, als je daarna toetst op metingen die je niet gebruikte | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- R2.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Voor opdracht 5 (huiswerk): computers met Python. Het programma staat op het werkblad; Thonny is een voorbeeld van een editor.
- **De metingen zijn verzonnen.** De mok-metingen zijn gemaakt met een computerprogramma: een afkoelende kop thee met een kleine extra afwijking in het begin, afgerond op een halve graad, gemaakt voor deze les (2026). De glas-metingen zijn op dezelfde manier gemaakt, met een sneller afkoelend glas. Ze zijn niet gemeten. Wie echte metingen wil: laat de leerlingen thuis (met een kookthermometer, voorzichtig met heet water) een kop thee een uur lang elke vijf minuten meten en daarmee opdracht 5 doen. Geen bron nodig, dus ook niets om na te kijken.
- Het model is de afkoelwet van Newton in stapjes van één minuut. Ik heb de uitkomsten met Python 3.13 uitgerekend en nagerekend op de getallen in slides en antwoorden.
- Slide 3, 4, 11, 13 en 15 gebruiken het eigen onderdeel `Afkoeling` (in `components/`; het dient doel 1 en 3: de afwijking zien en nieuwe metingen toetsen), slide 9 het gedeelde `CodeSpoor`, de controlevragen `Keuze`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. `Afkoeling` kan later naar de gedeelde addon als een tweede les een metinggrafiek nodig heeft.
- Deze les toont geen foutmeldingen.
