# Lesplan D1.25: Practicum eigen programma, afronden, presenteren en terugkijken

| | |
| --- | --- |
| **Code** | D1.25 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: een werkend, leesbaar programma opleveren), A1 (ontwerpen en ontwikkelen: het resultaat toetsen aan de eisen en terugkijken op het proces), A3 (samenwerken: het eigen werk aan anderen presenteren, feedback geven en terugkijken op de samenwerking) |
| **Niveau** | havo en vwo, met eigen basiseisen voor het programma |
| **Duur** | 50 minuten; les 4 van een practicum van vier lessen (D1.22 tot en met D1.25) |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.24 Practicum eigen programma: uitbreiden en opknappen |
| **Volgende les** | Vwo: D1.26 Klassen en objecten. Havo gaat verder met D2.1 Code lezen: voorspel de uitvoer |
| **Voorkennis** | het eigen programma met kern, uitbreiding en tests (D1.23, D1.24); de eigen eisenlijst (D1.22); alle tests opnieuw na een verandering, en een melding in drie delen (D1.24); de functiekaart: naam, erin, eruit (D1.19) |

De opzet van het practicum staat in het [lesplan van D1.22](../D1.22-practicum-idee-en-ontwerp/lesplan.md). Het beoordelingsmodel, de handleiding voor eigen werk en AI-hulp en de lijst voor de regelvragen staan in de [antwoorden](antwoorden.md) van deze les.

**Voor de les.**

1. Zet de inleverplek klaar (de elektronische leeromgeving of een gedeelde map) en spreek af welke bestanden erin moeten: het eindprogramma, de kopieën per les en eventueel het tekstbestand.
2. Maak groepen van drie tweetallen voor de demoronde, liefst met drie verschillende programma's.
3. Zet het eindprogramma van de uitleenlijst (antwoorden) klaar in de editor, voor slide 9.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een eindbalans **opmaken** (toepassen): bij elke eis laten zien met welke test hij bewezen is, en eerlijk opschrijven wat niet (helemaal) werkt. Je laat het zien door de tabel van stap 1 in te vullen en wat niet werkt te melden (reflectievraag 1).
2. het eigen programma in twee minuten **demonstreren** (toepassen): voor wie het is en wat het kan, een voorbereide proef laten zien, en één functie uitleggen. Je laat het zien in de demoronde en door één functie van je partner uit te leggen (reflectievraag 2).
3. **terugkijken** op de vier lessen (evalueren): wat ging goed en wat doe ik bij een volgend programma anders. Je laat het zien door een concreet moment te noemen en wat je daarna anders doet (reflectievraag 3 en 4).

De doelen komen op slide 5, nadat de klas heeft gezien dat een programma met alleen goede tests bij gewoon gebruik toch een eis niet haalt.

Dit is een practicumles: er komt geen nieuwe Python bij. De uitleg is in twee stukken geknipt: 10 minuten aan het begin en 5 minuten voor de demo's. Daarna 12 minuten afronden, 15 minuten demo's in groepen en 6 minuten terugkijken; dat laatste is het exit-ticket.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een laatste verandering | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Gebruikt de uitleenlijst één keer echt | Schrijft op wat er moet staan en wat er staat |
| 0:07 | Leerdoelen en route | 5 en 6 | Noemt de doelen, wijst les 4 aan | Luistert |
| 0:08 | Controle van begrip | 7 | Wisbordvraag over een late fout | Schrijft een letter op |
| 0:10 | Practicum: afronden | 8 | Tekent mijlpaal 4 af, stelt regelvragen | Werkblad stap 1 tot en met 5, levert in |
| 0:22 | Voordoen | 9 | Geeft zelf een demo van anderhalve minuut | Benoemt de vier onderdelen |
| 0:25 | Controle van begrip | 10 | Wisbordvraag over het begin van een demo | Schrijft een letter op |
| 0:27 | Demoronde | 11 | Bewaakt de tijd, kijkt bij elke groep | Geeft een demo, schrijft tops en tips |
| 0:42 | Terugkijken | 12 | Loopt rond | Vult alleen het reflectieformulier in |
| 0:48 | Afsluiting | 13 | Neemt de werkbladen in | Levert alle werkbladen in |

Het langste stuk uitleg achter elkaar is 3 minuten (slide 9): je demo en daarna de vraag wat je achter elkaar deed.

> **Loopt de les uit?** Lees op slide 9 alleen de vier onderdelen voor in plaats van zelf een demo te geven. Is dat niet genoeg, schrap dan de vragenminuut na elke demo: drie rondes van vier minuten. Sla het inleveren om 0:22, de demo's en het reflectieformulier nooit over; wie het formulier niet af krijgt, levert het de volgende schooldag in.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Vlak vóór het inleveren verander je nog één regel. Wat doe je daarna?" Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (alle tests opnieuw). Ook één regel kan iets ouds breken.
- A (meteen inleveren): weet niet of het programma nog werkt.
- B (alleen die regel testen): de fout van slide 3 in D1.24.
- D (je partner laten kijken): goed idee, maar kijken is geen test.

Vraag daarna mondeling:

1. "Waar staan je tests?" Op het werkblad van D1.24, stap 4.
2. "In S.2 hoorde je: een computer doet wat er staat, niet wat je bedoelt. Wat betekent dat voor een programma waarvan alle tests goed zijn?" Wat je niet getest hebt, kan nog fout zijn.

Brugzin: "Vandaag lever je in. Hoe weet je zeker dat je programma doet wat je beloofde? Kijk mee met het mijne."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Af is: elke eis bewezen, of eerlijk gemeld. Dat is de eindbalans | Testen met echte gebruikers (P.10) |
| 1 | 9 | Een demo laat het programma werken met een voorbereide proef | Dia's, presentatietechniek (P.11) |

Vandaag komt er niets nieuws in de programma's: herstellen mag alleen wat de eindbalans laat zien, en alleen met alle tests opnieuw. De demo's gaan in groepen, niet voor de hele klas. Je geeft vandaag geen cijfer en geen oordeel; dat volgt na het nakijken.

**Slides 3 en 4, 4 minuten.**

1. "Dit is mijn uitleenlijst na les 3. Bij elke eis staat de test die hem bewijst. Alles is goed. Is hij af?" Laat de vraag even hangen.
2. "Ik gebruik hem één keer echt. Noor brengt mijn rekenmachine terug: `a`, `1`. Hoeveel heeft Noor nog? `p`, `Noor`. Schrijf op wat er moet staan, en wat jij denkt dat er staat." Wisbordje, alleen, één minuut.
3. Klik 1: het scherm zegt 2. "Noor heeft er nog maar één."
4. Vraag: "Alle tests waren goed. Hoe kan dit?" Een leerling legt uit. Klik 2: geen test vinkte eerst af en telde daarna.
5. Klik 3: "Ik heb twee eerlijke keuzes. Met tijd herstel ik het, schrijf ik de test erbij en doe ik alle tests opnieuw. Zonder tijd schrijf ik het op als bekend gebrek. Laten staan en hopen dat niemand afvinkt, doe ik niet."
6. Slide 4: dit lijstje heet de eindbalans.

Helpende vragen: "Welke twee eisen raken elkaar hier?" (K3 en U2) en "Welke test had dit gevonden?" (`a`, `1`, `p`, `Noor`, verwacht 1).

**Verbinding:** de eindbalans zet de eisen van D1.22 naast de tests van D1.24; bij de demo komt de functiekaart van D1.19 terug.

## Voordoen (hardop denken)

**Slide 3, klik 3.** Denk hardop na over de eis die niet gehaald is: "Ik heb nog tien minuten. Herstellen is één regel: `tel_spullen` telt alleen wat nog niet terug is. Dan schrijf ik test 7 erbij en doe ik alle zeven tests opnieuw. Had ik twee minuten, dan zette ik het op mijn lijst als bekend gebrek. Dat kost minder punten dan een fout die ik verzwijg."

**Slide 9, 3 minuten: de demo.** Geef zelf een demo van anderhalve minuut, met het programma op het grote scherm.

| Onderdeel | Wat je zegt en doet |
| --- | --- |
| 1 Voor wie, en wat kan het | "Ik leen vaak spullen uit en weet dan niet meer aan wie. Dit programma houdt bij wie wat heeft, telt per persoon en vinkt af wat terug is." |
| 2 Laten zien | Typ wat je hebt voorbereid: `l`, dan `a`, `1`, weer `l`, dan `p`, `noor`. "De rekenmachine is terug, en Noor heeft er nog één." |
| 3 Eén functie uitleggen | Laat `tel_spullen` zien. "Erin gaan de lijst en een naam, eruit komt een getal. Hij telt er één bij als de naam klopt en het spul niet terug is." |
| 4 Wat nog niet werkt | "Typ je een letter waar een nummer moet, dan stopt het programma. En de lijst wordt nog niet bewaard." |

Vraag daarna: "Wat deed ik achter elkaar?" De klas noemt de vier onderdelen. "En wat deed ik niet?" De code voorlezen, en ter plekke bedenken wat ik zou typen.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga bij moment 2 en 3 pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Wat moet er staan, en wat denk je dat er staat? | Moet: 1. Staat: 2 | 1 | Niets: klik 1 geeft het antwoord |
| 2 | 7 | Vijf minuten vóór het inleveren vind je een fout. Wat nu? | B (opschrijven als bekend gebrek) | 1 | Slide 3, klik 3: de twee eerlijke keuzes |
| 3 | 10 | Waarmee begin je je demo? | D (voor wie het is en wat het kan) | 2 | De vier onderdelen van slide 9 nog eens |
| 4 | 11 | Bij elke demo: één top en één tip op je werkblad | Over het programma of de uitleg | 2 | Lees na ronde 1 een goede tip voor |

Wat een fout antwoord betekent:

- Moment 1, "staat 1": vertrouwt erop dat goede tests een goed programma betekenen. Wie 2 voorspelt, zag dat `tel_spullen` niets weet van afvinken.
- Moment 2, A (snel herstellen): herstellen én alle tests haal je niet in vijf minuten. C (de eis schrappen): dan klopt de balans niet meer met de afspraak. D (niets zeggen): telt zwaarder als je het bij het nakijken vindt.
- Moment 3, A (de code voorlezen): de kijker weet nog niet wat het programma doet. B en C horen later in de demo.
- Moment 4: "leuk gedaan" is geen top, "kan beter" geen tip. Een goede tip is een melding zoals in D1.24.

**Mijlpaal 4 inhalen.** Teken tijdens het afronden mijlpaal 4 af bij wie hem nog mist, met een regelvraag aan beide leerlingen. Bevraag ook wie op je lijst nog een regelvraag mist of op niveau 0 staat.

**Mijlpaal 5: ingeleverd en gedemonstreerd.** Om 0:22 is het programma ingeleverd; in de demo laat je zien wat je inleverde. Zet mijlpaal 5 op je lijst als het programma binnen is en je het tweetal bij de demoronde bezig zag.

**Slide 11, 15 minuten: de demoronde.** Elke groep zit om één computer, of loopt per ronde naar de computer van de makers. Drie rondes van vijf minuten:

1. 2 minuten demo. Beide leerlingen doen iets: de een laat het programma zien, de ander legt de functie uit.
2. 1 minuut: de kijkers stellen één vraag.
3. 2 minuten: de kijkers schrijven een top en een tip; het volgende tweetal zet het programma klaar.

Je ziet van elk tweetal ongeveer een minuut. Gebruik voor het onderdeel "demo" daarom ook de voorbereiding op het werkblad en de tops en tips. Wie alleen werkt, geeft de demo alleen.

## Zelfstandig werken

**Slide 8, 12 minuten: afronden en inleveren.** Begin pas als moment 2 goed ging; neem anders slide 3, klik 3 nog eens door. De eerste twee minuten werkt iedereen zonder hulp. Wie klaar is, oefent de demo met een klok en verandert niets meer aan het programma.

| Stap op het werkblad | Inhoud | Tijd |
| --- | --- | --- |
| 1 | De eindbalans: bij elke eis de test en de stand | 3 minuten |
| 2 | Het programma één keer echt gebruiken | 2 minuten |
| 3 | Herstellen met alle tests, of melden als bekend gebrek | 3 minuten |
| 4 | De inleverlijst nalopen en inleveren | 2 minuten |
| 5 | De demo voorbereiden | 2 minuten |

Wie nog moet opknappen, doet stap 1, 2 en 4 en meldt de rest als bekend gebrek. Wie bij moment 2 fout had, begint met jou aan stap 1.

Houd de tijd in de gaten:

- 0:15: "Je hebt je programma één keer echt gebruikt. Staat alles wat niet klopt op je lijst?"
- 0:20: "Nog twee minuten. Niets meer veranderen. Inleveren, en je demo voorbereiden."
- 0:22: handen van het toetsenbord.

Wat je vaak ziet, en wat je dan vraagt:

- Nog snel een uitbreiding: "Welke test heb je daarvoor? En zijn de andere opnieuw gedaan?"
- Overal "goed" zonder test: "Laat me de test van deze eis zien."
- Geen bekende gebreken: "Wat gebeurt er als ik hier een letter typ?"
- Eén leerling wil de hele demo doen: beiden doen een onderdeel, en de uitgelegde functie is liefst door de ander getypt.

**Huiswerk:** geen. Alleen wie het reflectieformulier niet af kreeg, levert het de volgende schooldag in.

## Afsluiting (exit-ticket)

**Slide 12, 6 minuten.** Het reflectieformulier op het werkblad, alleen en in stilte. Ook in een tweetal schrijft ieder een eigen formulier.

1. Wat werkt in jullie programma, en wat niet (helemaal)? Hoe weet je dat? (doel 1)
2. Leg één functie uit die je partner typte: erin, eruit, wat doet hij? (doel 2)
3. Samenwerken: wat deed jij, wat deed je partner, wat spreek je volgende keer anders af? (doel 3)
4. Wat doe je bij je volgende programma anders? Noem het moment waarop je dat leerde. (doel 3)

Daaronder tekent de leerling de verklaring: "Dit programma hebben wij zelf gemaakt. Wat we van anderen of van een AI-hulp hebben gebruikt, staat in mijn logboek. Ik kan elke regel van het programma uitleggen."

Lees na de les:

- vraag 1: klopt het met de eindbalans en met wat je zelf ziet als je het programma uitvoert?
- vraag 2: klopt de uitleg met de code?
- vraag 3: geven beide partners hetzelfde beeld?
- vraag 4: staat er een echt moment ("toen de test van Noor ineens 0 gaf") en geen algemene zin ("beter plannen")?

Noteer per vraag hoeveel formulieren op niveau zijn. Gebruik dat bij het nakijken en om te kiezen wie nog een regelvraag of een gesprek krijgt. De niveaus staan in het beoordelingsmodel.

**Slide 13, 2 minuten.** De leerlingen leveren per tweetal alle werkbladen in, D1.22 tot en met D1.25. Sluit af: "Vier lessen geleden hadden jullie een idee. Nu is er een programma dat werkt, met tests die het bewijzen. Kern, tests, één ding tegelijk: zo doe je het bij elk volgend programma weer."

## Differentiatie havo/vwo

- **Havo:** de eindbalans voor de kern en één uitbreiding; in de demo een proef met een gewoon geval; de functie uitleggen met de functiekaart erbij.
- **Vwo:** de eindbalans voor de kern en twee uitbreidingen, bij elk bekend gebrek hoe je het zou oplossen; in de demo een proef met een randgeval; bij de functie ook waarom hij zo is opgedeeld. Bij reflectievraag 4 verwacht je een verband met de werkwijze ("omdat ik de tests niet had opgeschreven, wist ik niet wat er stuk was").
- **Sneller klaar:** de demo oefenen met een klok. Niet meer aan het programma werken.
- **Meer steun nodig:** wie de uitbreiding niet af heeft, levert de kopie van les 2 of 3 in die werkt en demonstreert die.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Eindbalans | eindbalans | Per eis de test die hem bewijst en de stand, met eerlijk wat niet werkt | De tabel van stap 1 | "Alles goed" zonder tests |
| Bekend gebrek | bekend gebrek | Iets wat niet (helemaal) werkt en dat je zelf meldt | "Een letter waar een nummer moet, stopt het programma" | Een fout die je verzwijgt |
| Demo | demo | Twee minuten laten zien voor wie het is en wat het kan, met een proef en één functie | Slide 9 | De code voorlezen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Alle tests goed betekent af | Moment 1: "staat 1" | Slide 3: eerst voorspellen | Tests bewijzen alleen wat je getest hebt | hypothese |
| Een gebrek melden kost punten | Geen bekende gebreken; moment 2, D | Slide 3, klik 3 | Een gemeld gebrek telt voor je, een verzwegen fout tegen je | hypothese |
| Er kan op het eind nog iets bij | Typt door na 0:20 | Zeg om 0:20: niets meer veranderen | "Welke test heb je daarvoor?" | hypothese |
| Een demo is de code voorlezen | Moment 3, A; scrolt door het bestand | Slide 9: de vier onderdelen | Eerst wat het doet, dan één functie | hypothese |
| Je laat alleen zien wat goed ging | Slaat onderdeel 4 over | Noem in je eigen demo wat niet werkt | Dat laat zien dat je je programma kent | hypothese |
| Terugkijken is zeggen dat het leuk was | "Volgende keer beter plannen" | Reflectievraag 4 vraagt een moment | Wat gebeurde er, wat deed je, wat doe je nu anders? | hypothese |
| Mijn partner snapt dat stuk, dus ik niet | Kan de functie van de partner niet uitleggen | De afspraak van les 1 | Zo nodig het gesprek uit de antwoorden | hypothese |

## Materiaal

- Het deck (`slides.md`), het [werkblad](werkblad.md) (één per leerling) en de [antwoorden](antwoorden.md) met de eindbalans en het eindprogramma van de uitleenlijst, het beoordelingsmodel, de lijst voor de regelvragen en de handleiding voor eigen werk en AI-hulp.
- Een computer met Python per tweetal; alle werkbladen van D1.22 tot en met D1.24.
- De inleverplek en de groepsindeling voor de demoronde.
- Het eindprogramma van de uitleenlijst in de editor, voor slide 9.
- Wisbordjes en stiften, naamstokjes, je lijst voor de regelvragen.
- Slide 3 gebruikt het onderdeel `Eindbalans`, slide 6 het gedeelde onderdeel `Route`. Het beeld hangt alleen aan het kliknummer.
- In je demo noem je de `ValueError` bij een letter waar een nummer moet: `ValueError: invalid literal for int() with base 10: 'x'`, in elke versie van Python 3 gelijk.
