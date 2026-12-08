# Lesplan I3.3: Onder de motorkap, gradiënten volgen

| | |
| --- | --- |
| **Code** | I3.3 |
| **Domein** | I Cognitive computing, subdomein I3 Toepassen |
| **Eindtermen** | I2 (de kenmerken van cognitive-computingsystemen uitleggen: hoe een model leert door de fout te verkleinen), I3 (een eenvoudige toepassing realiseren: de trainingslus zelf lezen en instellen), D1 (een functie met parameters en een lus lezen en aanpassen) |
| **Niveau** | alleen vwo (verdiepingsles; havo slaat deze les over), met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I2.7 Leren door belonen |
| **Volgende les** | geen: dit is de laatste vwo-verdiepingsles van het thema Cognitive computing |
| **Voorkennis** | het model met knoppen, de fout als som van kwadraten en de functie `fout(a, b)` (I2.2); het getal 7 tot de macht 9 knopstanden bij negen knoppen (I2.3, I2.4); de trainingslus met kleine stapjes (I2.4); de schatting die met een stap van een vijfde van de verrassing opschuift (I2.7); `for`, functies met `return` (D1.8, D1.11); het recept "gewicht min leersnelheid maal fout maal invoer" (I3.1, alleen in de laatste opdracht) |

**Aanname** over de buurlessen. I2.2 tot en met I2.4, I2.7 en I3.1 heb ik gelezen en gebruik hun termen: model, knoppen, fout, trainen, kleine stapjes, leersnelheid. Ik neem aan dat leerlingen de functie `fout(a, b)` kennen uit I2.2 (zoekcode) en ik laat hem op slide 14 ongezien weg. In I2.7 beloofde ik dat deze les de stap uit I2.7 ophaalt: slide 2 doet dat. Ik neem aan dat vwo-leerlingen een rechte lijn en een parabool kennen uit wiskunde, maar niet de afgeleide: ik meet de helling en gebruik het woord afgeleide alleen om te zeggen dat wie het kent hetzelfde ziet. Over andere lessen beloof ik niets.

Woorden in deze les: **helling** (hoeveel de fout verandert als een knop een stukje groter wordt: fout bij a plus 0,01 min fout bij a, gedeeld door 0,01), **stapgrootte** (het getal waarmee je de helling vermenigvuldigt; in I3.1 heette dat leersnelheid), **gradiënt** (alle hellingen samen, één per knop). De woorden "afgeleide" (alleen om te zeggen dat het hetzelfde is), "kettingregel" en "terugrekenen (backpropagation)" komen alleen als naam voor, zonder uitleg, op het eind.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de helling van de fout bij één knop **bepalen** met twee fouten (fout bij a + 0,01 min fout bij a, gedeeld door 0,01) (toepassen). Je laat het zien door de helling uit te rekenen en te zeggen naar welke kant de knop moet (controle 1 en exit-ticket vraag 1);
2. een stap tegen de helling in **uitrekenen** (nieuwe a is oude a min stapgrootte maal helling) (toepassen). Je laat het zien door de nieuwe a te berekenen (controle 2 en 3, exit-ticket vraag 2) en te zeggen wat er misgaat bij een te grote stapgrootte (controle 4, exit-ticket vraag 3);
3. in de Python-code de regels **aanwijzen** waar de hellingen van a en b worden gemeten en gebruikt (begrijpen). Je laat het zien door de regel te kiezen die de helling van b meet (controle 5) en het aantal aanroepen van `fout()` per stap voor een miljoen knoppen te noemen (controle 6).

Waarom dit ertoe doet: elk groot model, ook een taalmodel, leert door steeds de helling te meten en een stukje omlaag te stappen. Wie dit snapt, weet wat "trainen" echt is en waarom een te grote stapgrootte een model laat ontsporen.

De doelen komen op slide 5, na het spel. De klas heeft dan zelf ontdekt dat een grote helling een grote stap vraagt. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over I2.7, wisbordjes | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4 | De mist: de klas kiest steeds de volgende a | Rekent met de helling, roept a, noteert |
| 0:13 | Leerdoelen | 5 | Noemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 | 6, 7 | De helling meten met twee fouten. Controle 1 | Rekent mee, wisbordje |
| 0:17 | Uitleg stap 2 en voordoen | 8, 9 | Stap tegen de helling in, vier stappen. Controle 2 | Voorspelt, rekent mee, wisbordje |
| 0:23 | Begeleide inoefening | 10, 11 | Ik doe, wij doen, jij doet. Controle 3 | Werkblad opdracht 2, wisbordje |
| 0:28 | Uitleg stap 3 | 12, 13 | De stapgrootte: te klein, goed, te groot. Controle 4 | Voorspelt, kijkt, wisbordje |
| 0:32 | Uitleg stap 4 | 14, 15, 16 | De code met twee knoppen en de miljoen knoppen. Controle 5 en 6 | Leest de code, wisbordje |
| 0:38 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, afsluiting van het thema | Vult briefje in |

Samen: 4 + 9 + 1 + 3 + 6 + 5 + 4 + 6 + 8 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 4 minuten, waarin de klas eerst voorspelt en daarna controle 2 beantwoordt.

**Loopt de les uit?** Sla slide 12 en 13 over (de stapgrootte wordt een korte mondelinge opmerking: "te groot springt over het dal") en laat opdracht 3 vervallen: dat levert 4 minuten op. Of laat controle 6 (slide 16) vervallen en vertel de uitleg in twee zinnen. Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit I2.7: een schatting van 0,60, beloning 1, stapgrootte 0,2. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (0,68). Verrassing 0,40, een vijfde is 0,08.
- Wie A (0,80) kiest, telt de stapgrootte erbij zonder met de verrassing te vermenigvuldigen.
- Wie B (0,72) kiest, rekent met een verkeerde verrassing.
- Wie D (1,00) kiest, zet de schatting op de beloning: dat is geen stapje.

Mondelinge ophaalvraag uit een eerdere unit (D1.8), op de slide van de ophaalvraag: "Wat doet `for ronde in range(1000):`? Hoe vaak wordt de lus uitgevoerd, en welke waarde heeft `ronde` de laatste keer?" Antwoord: 1000 keer, en de laatste waarde is 999. Ik wacht minstens drie seconden en kies de beurt met een naamstokje. Wie 1000 antwoordt voor de laatste waarde, vergeet dat `range` bij 0 begint; ik zet de eerste en laatste waarde op het bord. Dit heb ik straks nodig op slide 14.

Brugzin: "In I2.7 wisten we hoe ver we ernaast zaten, dat was de verrassing. Vandaag weten we dat niet. We kunnen alleen de fout van een lijn meten. Hoe weet je dan welke kant op en hoe ver?"

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Hoe steiler, hoe groter de stap, tegen de helling in (zelf ontdekt) | Nog geen getal voor de helling, geen formule |
| 1 | 6, 7 | De helling als getal: verschil van twee fouten gedeeld door het stapje | Het woord afgeleide; geen limiet |
| 2 | 8, 9 | Het recept: nieuwe a is oude a min stapgrootte maal helling | De stapgrootte kiezen; die komt in stap 3 |
| 3 | 10, 11 | Oefenen met drie stappen | Geen nieuw idee |
| 4 | 12, 13 | De stapgrootte: te klein is traag, te groot springt over het dal | Geen regel voor de beste stapgrootte; uitproberen |
| 5 | 14, 15, 16 | Twee knoppen, twee hellingen: de gradiënt; meten per knop kost bij miljoenen knoppen te veel | Het terugrekenen zelf; alleen de naam |

**Ontdekken (slide 3 en 4, 9 minuten).**

1. Slide 3, 8 minuten. De fout hangt af van knop *a* (*b* staat vast op 2,7). De klas ziet de kromme niet. Elke meting geeft de fout bij *a* en bij *a* + 0,01 en daaruit de helling. Doel: een fout onder 2,5 in zo weinig mogelijk metingen. Ik start bij *a* = 0 en toon de eerste regel: helling −286. Voor elke volgende meting vraagt iedereen op het wisbordje (en schrijft op werkblad 1a) welke *a* hij kiest; ik turf, kies de meest gekozen en meet. Twee tot drie leerlingen leggen uit waarom. Wat ik verwacht: de eerste keuze is ver (0,5 tot 1) of klein (0,1); na de tweede meting begint de klas de stap aan de helling te koppelen. Alle volgende keuzes lenen zich voor één vraag: "Hoe ver gaat je stap en hoe weet je dat?" Aan het eind zet ik "Toon het landschap" aan en we vergelijken: wij gebruikten X metingen, alle waarden van 0 tot 2 in stapjes van 0,01 zouden er 201 kosten.
2. Slide 4, 1 minuut. Een leerling zegt de ontdekking in eigen woorden: hoe steiler, hoe groter de stap. Dan de naam: dat is de helling.

**Verbinding:** op slide 16 zeg ik hardop dat het recept van I3.1 (gewicht min leersnelheid maal fout maal invoer) dit recept is, met de helling uit een formule in plaats van gemeten (van een andere les naar deze). Op slide 14 wijst een leerling bij elke klik de regel aan die bij de kolom van de tabel van opdracht 2 hoort (van tabel naar code).

Ik zeg tot slide 4 niets over een formule. Waarop de klas let: de helling in de eerste regel en hoe ver de stap daarna is. Een leerling verklaart bij elke gekozen a waarom die a past bij de helling. Een leerling die alleen op het teken let (links of rechts van de bodem) doet binair zoeken uit B1.3: dat kost 6 metingen. De helling geeft meer: het zegt ook hoe ver.

## Voordoen (hardop denken)

**Slide 8, 4 minuten, met controle 2 erachter.** Het recept met stapgrootte 0,002, vanaf *a* = 0. Eén klik per stap. Voor de eerste klik vraag ik: "Helling min 286, stapgrootte 0,002. Hoe ver en welke kant?" Elke stap zeg ik dezelfde drie zinnen: "Wat is de helling hier?" "Stap is min de stapgrootte maal de helling." "Nieuwe a is de oude a plus die stap."

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "We staan op a is nul. De fout is 103,52. Ik meet de helling." |
| 1 | "Helling min 286. Min 0,002 maal min 286 is plus 0,572. a wordt 0,57. De fout is 5,87: van 103 naar 6 in één stap." |
| 2 | "Nu is de helling min 53, veel vlakker. De stap is plus 0,106. a wordt 0,68." |
| 3 | "Helling min 8. Een heel klein stapje: a wordt 0,70." |
| 4 | "De helling is nul. De stap is nul. We staan op de bodem: de fout is 2,16." |

Ik benadruk: de stap wordt vanzelf kleiner naarmate de helling afneemt. Niemand zegt wanneer te stoppen: als de helling bijna 0 is, gebeurt er bijna niets meer. We rekenen met een helling op gehele getallen en a op twee decimalen, zoals op het werkblad.

**Slide 12, 3 minuten.** Drie keer hetzelfde met stapgrootte 0,0005, 0,002 en 0,006, allemaal vanaf *a* = 0. Eerst voorspellen op het wisbordje: welke komt het eerst beneden? Klik 1 tot 3: de linker kruipt, de middelste is al beneden, de rechter springt over het dal (1,72). Klik 4 tot 8: de rechter springt steeds verder weg, de fout groeit. Waarop de klas let: waar elke bol na een klik landt ten opzichte van de bodem. Een leerling (naamstokje) verklaart waarom de rechter wegspringt. Ik zeg: "Te klein is traag. Te groot springt over de bodem, en aan de overkant is het steiler, dus de volgende stap is nog groter." In I3.1 heette de stapgrootte leersnelheid.

**Slide 14, de code (3 minuten).** Ik loop de code regel voor regel na en noem de waarden hardop: "a is 0, b is 0, h is 0,001. Ronde 1: f is 299,00. helling_a is min 480 en helling_b is min 94. a wordt 0 min 0,002 maal min 480, dus 0,96. b wordt 0,19." Haken leerlingen af (ze kunnen de waarden niet meezeggen), dan ga ik terug naar rij 1 van opdracht 2 op het werkblad en laat ik zien dat dezelfde drie stappen in de code staan.

## Begeleide inoefening en controle van begrip

Zes controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, ik wacht minstens drie seconden en geef de beurt willekeurig met naamstokjes, en ik ga pas verder als ongeveer 80% het goed heeft. "Zijn er vragen?" is geen controlemoment. Heeft minder dan 80% het goed, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Fout bij a = 1 is 19,92, bij 1,01 is 21,14. Wat nu? | B (helling +122, a omlaag) | 1 | Slide 6, klik 3 en 4 nog eens, en een schets van een helling omhoog |
| 2 | 9 | Helling −53, stapgrootte 0,002, a = 0,57: nieuwe a? | D (0,68) | 2 | Klik 2 van slide 8 nog eens met de drie zinnen |
| 3 | 11 | Rij 3 van opdracht 2: nieuwe a? | A (0,70) | 2 | Rij 3 samen op het bord |
| 4 | 13 | Stapgrootte 0,006: wat zie je? | B (de bol springt heen en weer en de fout groeit) | 2 | Slide 12, klik 2 en 5 van het rechter paneel |
| 5 | 15 | Wat berekent `helling_b = (fout(a, b + h) - f) / h`? | C (hoe de fout verandert als b een beetje groter wordt) | 3 | De regel in drie stukken lezen |
| 6 | 16 | Een netwerk met een miljoen knoppen: hoeveel keer `fout()` per stap? | D (1 000 001) | 3 | De code nog eens: één keer f, en één keer extra per knop |

De goede letters zijn C (ophaalvraag), B, D, A, B, C, D: opeenvolgende vragen hebben nooit dezelfde letter.

**Begeleide inoefening (slide 10, 3 minuten), werkblad opdracht 2.** Drie rijen, stapgrootte 0,002.

- Ik doe: rij 1 staat al in de tabel. Ik zeg hardop: "134,38 min 131,12 is 3,26. Gedeeld door 0,01 is 326. De helling is positief, dus omlaag: min 0,002 maal 326 is min 0,652. 1,50 min 0,652 is 0,85."
- Wij doen: rij 2. De klas zegt voor (verschil 0,61, helling 61, stap −0,122), ik klik: 0,73.
- Jij doet: rij 3 alleen (1 minuut). Dan controle 3 op het wisbordje.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (helling +122, a omhoog): de leerling rekent goed maar gaat met de helling mee in plaats van er tegenin. Antwoord C (−122): teken verkeerd. Antwoord D (+1,22): vergeet te delen door 0,01.
- Moment 2, antwoord A (0,46): de stap aftrekken in plaats van optellen. Antwoord B (0,11): alleen de stap, de oude a vergeten. Antwoord C (0,57): niets uitgerekend.
- Moment 3, antwoord B (0,76): de stap erbij opgeteld in plaats van afgetrokken (het teken). Antwoord C (0,73): de stap niet toegepast, of de helling niet gedeeld door 0,01. Antwoord D (0,47): gedeeld door 0,001 in plaats van 0,01.
- Moment 4, antwoord A: denkt dat een grotere stap altijd sneller is. Antwoord C: beschrijft de kleine stapgrootte. Antwoord D: ziet de beweging buiten beeld niet.
- Moment 5, antwoord A (de nieuwe waarde van b): verwart de helling met de stap die erna komt. Antwoord B (fout bij b = h): leest `b + h` als `b = h`. Antwoord D (hoeveel b nog moet veranderen): denkt dat de helling de afstand tot de bodem is.
- Moment 6, antwoord A (2): telt alleen f en één helling. Antwoord B (3): denkt aan onze twee knoppen. Antwoord C (1000): vergeet dat elke knop een eigen meting nodig heeft.

## Zelfstandig werken

**Slide 17, 8 minuten.** Begin pas als moment 3 en 5 goed gingen (ongeveer 80%). Anders eerst opdracht 2 nog eens klassikaal en de tijd inkorten.

De instructie telt mee in de acht minuten en staat in vier korte punten op de slide. Ik zeg de zes punten:

1. Wat: basis opdracht 3 en 4; verdieping opdracht 4 en 5a, 5b.
2. Hoe: alleen, en de eerste twee minuten werkt iedereen zonder hulp.
3. Hoe lang: acht minuten, met de timer op de slide.
4. Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
5. Het werk: ik kijk tijdens het rondlopen mee. Wat niet af komt en opdracht 6 zijn huiswerk.
6. Klaar: begin aan opdracht 6 met Python.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | De stapgrootte: 0,002 en 0,01 vanaf a = 0,20 | in de les | niet | 4 |
| 4 | verdieping | Twee knoppen: de eerste stap vanaf (0, 0) | in de les | in de les | 4 |
| 5a, 5b | verdieping | De helling uit een formule voor één voorbeeld | niet | in de les | 4 |
| 5c, 5d | verdieping | Hetzelfde voor b en de koppeling met I3.1 | niet | huiswerk | 5 |
| 6 | synthese | Python: het programma uitvoeren en aanpassen | huiswerk | huiswerk | 20 voor 6a tot en met 6c, 15 extra voor 6d en 6e, met opstarten van de computer |

Basis: 4 + 4 = 8 minuten in de les. Verdieping: 4 + 4 = 8 minuten in de les.

**Huiswerk.** Basis: opdracht 6a tot en met 6c (ongeveer 20 minuten, inclusief opstarten van de computer). Verdieping: opdracht 5c en 5d (ongeveer 5 minuten) en opdracht 6 helemaal (ongeveer 35 minuten, inclusief opstarten).

Opdracht 1 tot en met 5 kunnen op papier; opdracht 6 heeft een computer met Python nodig (Python 3.11 of nieuwer; de code gebruikt alleen gewone functies). Wie bij moment 3 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 3, de makkelijkste opdracht, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 en 4 vraag ik "Hoe controleer je dat je stap de goede kant op gaat?". Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten, en slide 19 (afsluiting van het thema), 1 minuut.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Fout bij a = 2 is 344,32, bij 2,01 is 349,62. Wat is de helling, en welke kant moet a op? Antwoord: 530, omlaag. (doel 1)
2. Helling 530, stapgrootte 0,002, a = 2,00. Nieuwe a? Antwoord: 0,94. (doel 2)
3. Wat gaat mis bij een te grote stapgrootte? Antwoord: de stap springt over het dal heen en de fout groeit in plaats van te dalen. (doel 2)

Doel 3 is gecontroleerd met moment 5 en 6 en komt terug in opdracht 6. Na de les noteer ik per vraag het percentage: vraag 1 goed (530, omlaag) … %, 5,30 … %, omhoog … %; vraag 2 goed (0,94) … %, 3,06 … % of 1,06 … %; vraag 3 goed … %. Er is geen volgende les in dit thema: is minder dan 80% goed bij vraag 1 of 2, dan loop ik de rijen van opdracht 2 en de antwoorden van die leerlingen na bij het nakijken van het werkblad.

Na de les sorteer ik de briefjes op vraag 1: wie 5,30 antwoordt, mist het delen door 0,01; wie "omhoog" zegt, volgt de helling in plaats van er tegenin te gaan. Slide 19 sluit het thema af: elk model dat leert, meet hoe de fout verandert als een knop beweegt en stapt een stukje omlaag. Wat in I2.2 een lijn was, is in een taalmodel hetzelfde recept met miljarden knoppen.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over. De eindtermen van thema I zijn voor havo gedekt door I1.1 tot en met I3.2.
- **Vwo, basisroute:** de stapgrootte uitrekenen (opdracht 3, vastzetting), een eerste stap met twee knoppen (opdracht 4, verdieping) en thuis het programma draaien (6a tot en met 6c).
- **Vwo, verdieping:** opdracht 5 (verdieping): de helling uit een formule voor één voorbeeld (2 maal fout maal invoer), en de koppeling met het recept uit I3.1. Thuis ook 6d en 6e: tellen hoeveel aanroepen de methode kost, naast alles proberen en naast toeval.
- **Sneller klaar (beide):** opdracht 6 (synthese), of opdracht 5 (basis, verdieping).
- **Meer steun nodig:** opdracht 2 nog eens, met de drie zinnen uit het voordoen. De rest is herhalen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Hoeveel de fout verandert als een knop een stukje groter wordt | helling | Fout bij a plus 0,01 min fout bij a, gedeeld door 0,01 | Min 286 bij a = 0 | De afstand tot de bodem |
| Het getal waarmee je de helling vermenigvuldigt | stapgrootte | Bepaalt hoe ver je gaat per stap | 0,002 | De helling zelf |
| Alle hellingen samen, één per knop | gradiënt | Het paar hellingen van a en b | Min 480 en min 94 | Eén helling bij één knop |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Je volgt de helling (bergop) | Moment 1, antwoord A; moment 3, antwoord B | Slide 8: de drie zinnen, steeds "min de stapgrootte maal de helling" | Slide 8: de fout moet kleiner, dus tegen de helling in; een schets van een helling omhoog | Hypothese |
| De helling is de afstand tot de bodem | Moment 5, antwoord D | Slide 4: "hoe steiler, hoe groter de stap", niet "hoe verder" | Slide 8, klik 3 en 4: helling −8 en 0 bij a = 0,68 en 0,70, terwijl de bodem dichtbij is. De helling zegt hoe steil, niet hoe ver | Hypothese |
| Een grotere stap is altijd sneller | Moment 4, antwoord A | Slide 12: eerst voorspellen welke stapgrootte het eerst beneden is | Slide 12: de rechter springt weg | Hypothese |
| Een kleiner stapje h is altijd beter | Vraagt waarom h niet nul is | Slide 6: ik zeg dat 0,01 een gekozen stapje is | Opdracht 5b: 0,01 geeft 6,09, 0,001 geeft 6,009: kleiner is nauwkeuriger. Op papier rekent 0,01 prettiger, in Python gebruiken we 0,001 | Hypothese |
| Gradiënt is een moeilijk woord voor iets nieuws | Zegt "dat snap ik niet" bij slide 14 | Slide 14: eerst de twee hellingen, dan pas de naam | De gradiënt is hier gewoon het paar hellingen (een per knop). Elke knop gaat met zijn eigen helling | Hypothese |
| Meer knoppen kosten niet meer rekenwerk | Moment 6, antwoord A, B of C | Moment 6 eerst laten voorspellen | Slide 14: elke knop heeft een eigen meting nodig | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- I3.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (de zes controlemomenten, alle doelen), rekenmachines (opdracht 2 tot en met 5, doel 1 en 2), briefjes voor het exit-ticket.
- Computers met Python voor opdracht 6 (dient doel 3; mag huiswerk zijn). Alles werkt met gewoon Python, zonder extra bibliotheken.
- Slide 3 (dient doel 1), slide 6 (doel 1), slide 8 en 12 (doel 2) en slide 14 (doel 3) dragen het idee. Slide 3 is interactief en hangt niet aan het kliknummer. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. De kromme blijft verborgen tot "Toon het landschap". Het onderdeel heeft ook een eigenschap `voor` om een tussenstand te tonen (bijvoorbeeld voor een screenshot); in het deck staat die niet, zodat de tabel leeg begint.
- De getallen op slide 6, 8 en 12 zijn met Python berekend, met een helling afgerond op een geheel getal en a afgerond op twee decimalen, zoals de klas rekent. De getallen van opdracht 6 komen uit het programma op het werkblad.
- Alle gegevens (uren en cijfers) zijn verzonnen; ze zijn dezelfde als in I2.2.
