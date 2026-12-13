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

**Aansluiting op de buurlessen.** Gebruik de woorden uit I2.2 tot en met I2.4, I2.7 en I3.1: model, knoppen, fout, trainen, kleine stapjes, leersnelheid. De leerlingen kennen `fout(a, b)` uit I2.2; slide 14 laat die functie weg. Slide 2 haalt de stap uit I2.7 op, zoals daar beloofd.

Vwo-leerlingen kennen een rechte lijn en een parabool uit de wiskunde, maar nog niet de afgeleide. Meet de helling daarom; noem het woord afgeleide alleen voor wie het al kent.

Woorden in deze les: **helling** (fout bij a plus 0,01 min fout bij a, gedeeld door 0,01), **stapgrootte** (het getal waarmee je de helling vermenigvuldigt; in I3.1 heette dat leersnelheid) en **gradiënt** (alle hellingen samen, één per knop). Kettingregel en terugrekenen (backpropagation) komen aan het eind alleen als naam voor.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de helling van de fout bij één knop **bepalen** met twee fouten (toepassen). Je laat het zien door de helling uit te rekenen en te zeggen naar welke kant de knop moet (controle 1, exit-ticket vraag 1).
2. een stap tegen de helling in **uitrekenen**: nieuwe a is oude a min stapgrootte maal helling (toepassen). Je laat het zien met de nieuwe a (controle 2 en 3, exit-ticket vraag 2) en met wat er misgaat bij een te grote stapgrootte (controle 4, exit-ticket vraag 3).
3. in de Python-code de regels **aanwijzen** waar de hellingen van a en b worden gemeten en gebruikt (begrijpen). Je laat het zien met de regel die de helling van b meet (controle 6) en het aantal aanroepen van `fout()` bij een miljoen knoppen (controle 7).

De doelen komen op slide 5, nadat de klas zelf heeft ontdekt dat een grote helling een grote stap vraagt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over I2.7 | Schrijft een letter op |
| 0:04 | Ontdekken | 3 en 4 | Meet in de mist; de klas kiest steeds de volgende a | Rekent met de helling, kiest een a, noteert |
| 0:13 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: de helling | 6 en 7 | De helling met twee fouten, wisbordvraag | Rekent mee, schrijft een letter op |
| 0:17 | Voordoen | 8 en 9 | Vier stappen tegen de helling in, wisbordvraag | Voorspelt, rekent mee |
| 0:23 | Begeleide inoefening | 10 en 11 | Doet rij 1 voor, laat dan los | Werkblad opdracht 2 |
| 0:28 | Uitleg: de stapgrootte | 12 en 13 | Drie stapgroottes naast elkaar, wisbordvraag | Voorspelt, kijkt |
| 0:32 | Uitleg: de code | 14 tot 16 | Twee knoppen in Python, een miljoen knoppen | Leest mee, schrijft een letter op |
| 0:38 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, afsluiting van het thema | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 4 minuten, met een voorspelling vooraf en een wisbordvraag erna.

> **Loopt de les uit?** Sla slide 12 en 13 over en zeg alleen: "Een te grote stap springt over het dal." Opdracht 3 vervalt dan; dat scheelt 4 minuten. Of laat controle 7 (slide 16) vallen en vertel de uitleg in twee zinnen. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Ophaalvraag uit I2.7: schatting 0,60, beloning 1, stapgrootte 0,2. Wat is de nieuwe schatting? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (0,68). De verrassing is 0,40, een vijfde daarvan is 0,08.
- A (0,80): telt de stapgrootte erbij zonder de verrassing.
- B (0,72): rekent met een verkeerde verrassing.
- D (1,00): zet de schatting op de beloning; dat is geen stapje.

Vraag daarna mondeling (D1.8): "Hoe vaak loopt `for ronde in range(1000):`, en welke waarde heeft `ronde` de laatste keer?" Goed: 1000 keer, en de laatste waarde is 999. Wie 1000 zegt, vergeet dat `range` bij 0 begint; je hebt dit straks nodig op slide 14.

Brugzin: "In I2.7 wisten we hoe ver we ernaast zaten: de verrassing. Vandaag kunnen we alleen de fout van een lijn meten. Hoe weet je dan welke kant op en hoe ver?"

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Hoe steiler, hoe groter de stap, tegen de helling in (zelf ontdekt) | Nog geen getal voor de helling, geen formule |
| 1 | 6 en 7 | De helling als getal: het verschil van twee fouten gedeeld door het stapje | Het woord afgeleide; geen limiet |
| 2 | 8 en 9 | Het recept: nieuwe a is oude a min stapgrootte maal helling | Het kiezen van de stapgrootte |
| 3 | 10 en 11 | Oefenen met drie stappen | Geen nieuw idee |
| 4 | 12 en 13 | Te klein is traag, te groot springt over het dal | Geen regel voor de beste stapgrootte |
| 5 | 14 tot 16 | Twee knoppen, twee hellingen: de gradiënt; bij miljoenen knoppen kost meten te veel | Het terugrekenen zelf; alleen de naam |

**Slide 3, 8 minuten.** De fout hangt af van knop *a*; *b* staat vast op 2,7. De klas ziet de kromme niet. Het doel is een fout onder 2,5 in zo weinig mogelijk metingen.

Begin bij *a* = 0 en toon de eerste meting: helling −286. Iedereen schrijft daarna de volgende *a* op het wisbordje en op het werkblad (opdracht 1a). Neem de meest gekozen *a*, meet en laat twee of drie leerlingen uitleggen waarom.

De eerste keuze is meestal heel ver of heel klein; na de tweede meting koppelt de klas de stap aan de helling. Vraag steeds: "Hoe ver stap je, en hoe weet je dat?" Zet aan het eind "Toon het landschap" aan: de klas had X metingen nodig, alles proberen kost er 201.

**Slide 4, 1 minuut.** Een leerling zegt de ontdekking in eigen woorden: hoe steiler, hoe groter de stap. Dan de naam: de helling. Wie alleen op het teken let, zoekt door te halveren zoals in B1.3 en heeft 6 metingen nodig; de helling zegt ook hoe ver.

**Slides 6 tot 7, 3 minuten.** De helling als getal: fout bij a plus 0,01 min fout bij a, gedeeld door 0,01. Zeg dat 0,01 een gekozen stapje is. Controle 1 op slide 7.

**Slide 12, 3 minuten.** Drie bollen vanaf *a* = 0, met stapgrootte 0,0005, 0,002 en 0,006. Laat eerst voorspellen welke het eerst beneden is. Na klik 1 tot 3 kruipt de linker, is de middelste beneden en springt de rechter over het dal (naar 1,72); daarna springt de rechter steeds verder weg.

Laat een leerling uitleggen waarom de rechter wegspringt. Zeg: "Te klein is traag. Te groot springt over de bodem, en aan de overkant is het steiler, dus de volgende stap is nog groter." Controle 4 op slide 13.

**Slides 14 tot 16, 6 minuten.** Slide 14 toont de code met twee knoppen; laat bij elke klik een leerling de regel aanwijzen die bij een kolom van opdracht 2 hoort. Op slide 16 zeg je dat het recept van I3.1 (gewicht min leersnelheid maal fout maal invoer) hetzelfde recept is, met de helling uit een formule in plaats van gemeten.

## Voordoen (hardop denken)

**Slide 8, 4 minuten.** Het recept met stapgrootte 0,002, vanaf *a* = 0, één klik per stap. Vraag eerst: "Helling min 286, stapgrootte 0,002. Hoe ver en welke kant?" Zeg bij elke stap dezelfde drie zinnen: wat is de helling hier, de stap is min de stapgrootte maal de helling, de nieuwe a is de oude a plus die stap.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "We staan op a is nul. De fout is 103,52. Ik meet de helling." |
| 1 | "Helling min 286. Min 0,002 maal min 286 is plus 0,572. a wordt 0,57. De fout is 5,87: van 103 naar 6 in één stap." |
| 2 | "De helling is nu min 53, veel vlakker. De stap is plus 0,106. a wordt 0,68." |
| 3 | "Helling min 8. Een heel klein stapje: a wordt 0,70." |
| 4 | "De helling is nul, dus de stap is nul. We staan op de bodem: de fout is 2,16." |

Benadruk dat de stap vanzelf kleiner wordt als de helling afneemt. Reken zoals op het werkblad: de helling op een geheel getal, a op twee decimalen.

**Slide 14, 3 minuten.** Loop de code regel voor regel na en noem de waarden: "a is 0, b is 0, h is 0,001. Ronde 1: f is 299,00. helling_a is min 480, helling_b is min 94. a wordt 0,96, b wordt 0,19." Stel daarna moment 5 op het wisbordje: "Een model heeft drie knoppen. Hoeveel getallen zitten er in de gradiënt?" (3: één helling per knop.) Haakt de klas af, ga dan terug naar rij 1 van opdracht 2 en laat zien dat dezelfde drie stappen in de code staan.

## Begeleide inoefening en controle van begrip

**Slides 10 tot 11, 5 minuten.** Werkblad opdracht 2, stapgrootte 0,002.

- Ik doe: rij 1 staat al ingevuld. Zeg hardop: "134,38 min 131,12 is 3,26. Gedeeld door 0,01 is 326. Positief, dus omlaag: min 0,002 maal 326 is min 0,652. 1,50 min 0,652 is 0,85."
- Wij doen: rij 2 samen op wisbordjes. Help met een vraag ("Is de helling positief of negatief, dus welke kant gaat a op?"), niet met het antwoord. (Verschil 0,61, helling 61, stap −0,122, nieuwe a 0,73.)
- Jij doet: rij 3 alleen, in 1 minuut. Daarna controle 3.

Iedereen antwoordt op het wisbordje. Wacht drie seconden en kies de beurt met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Fout 19,92 bij a = 1 en 21,14 bij 1,01. Wat nu? | B (helling +122, a omlaag) | 1 | Slide 6, klik 3 en 4 nog eens, met een schets van een helling omhoog |
| 2 | 9 | Helling −53, stapgrootte 0,002, a = 0,57. Nieuwe a? | D (0,68) | 2 | Klik 2 van slide 8 nog eens, met de drie zinnen |
| 3 | 11 | Rij 3 van opdracht 2: nieuwe a? | A (0,70) | 2 | Rij 3 samen op het bord |
| 4 | 13 | Stapgrootte 0,006: wat zie je? | B (de bol springt heen en weer en de fout groeit) | 2 | Slide 12 nog eens, let op het rechter paneel |
| 5 | 14 | Een model heeft drie knoppen. Hoeveel getallen zitten er in de gradiënt? | 3 | 3 | Slide 14, klik 1: elke knop heeft zijn eigen helling |
| 6 | 15 | Wat berekent `helling_b = (fout(a, b + h) - f) / h`? | C (hoe de fout verandert als b een beetje groter wordt) | 3 | Lees de regel in drie stukken |
| 7 | 16 | Een miljoen knoppen: hoe vaak `fout()` per stap? | D (1 000 001) | 3 | De code nog eens: één keer f, en één keer extra per knop |

- Moment 1, A: rekent goed, maar gaat met de helling mee. C: verkeerd teken. D: vergeet te delen door 0,01.
- Moment 2, A (0,46): trekt de stap af in plaats van op te tellen. B (0,11): alleen de stap. C (0,57): niets uitgerekend.
- Moment 3, B (0,76): verkeerd teken. C (0,73): de stap niet toegepast of de helling niet gedeeld. D (0,47): gedeeld door 0,001.
- Moment 4, A: denkt dat een grotere stap altijd sneller is. C: beschrijft de kleine stapgrootte. D: ziet de beweging buiten beeld niet.
- Moment 5, 1: de leerling denkt aan één enkele helling in plaats van alle hellingen samen.
- Moment 6, A: verwart de helling met de stap. B: leest `b + h` als `b = h`. D: denkt dat de helling de afstand tot de bodem is.
- Moment 7, A of B: telt alleen de knoppen van vandaag. C: vergeet dat elke knop een eigen meting nodig heeft.

## Zelfstandig werken

**Slide 17, 8 minuten.** Begin pas als moment 3 en 6 goed gingen; doe anders eerst opdracht 2 nog eens klassikaal. Zeg de zes punten:

1. Wat: basis opdracht 3 en 4, verdieping opdracht 4 en 5a, 5b.
2. Hoe: alleen; de eerste twee minuten zonder hulp.
3. Hoe lang: acht minuten, met de timer.
4. Hulp: eerst je buur, dan jij.
5. Het werk: jij kijkt mee. Wat niet af komt en opdracht 6 zijn huiswerk.
6. Klaar: begin aan opdracht 6.

| Opdracht | Soort | Inhoud | Basis | Verdieping |
| --- | --- | --- | --- | --- |
| 3 | vastzetting | Stapgrootte 0,002 en 0,01 vanaf a = 0,20 | in de les, 4 minuten | niet |
| 4 | verdieping | Twee knoppen: de eerste stap vanaf (0, 0) | in de les, 4 minuten | in de les, 4 minuten |
| 5a, 5b | verdieping | De helling uit een formule voor één voorbeeld | niet | in de les, 4 minuten |
| 5c, 5d | verdieping | Hetzelfde voor b, en de koppeling met I3.1 | niet | huiswerk, 5 minuten |
| 6a tot en met 6c | synthese | Het programma uitvoeren en aanpassen | huiswerk, 20 minuten | huiswerk, 20 minuten |
| 6d tot en met 6f | verdieping | Aanroepen tellen bij meer knoppen | niet | huiswerk, 15 minuten |

Opdracht 1 tot en met 5 kunnen op papier; opdracht 6 heeft een computer met Python nodig. Begin bij wie twijfelde bij moment 3 of 6: werk de eerste minuten samen aan opdracht 3. Vraag bij opdracht 3 en 4: "Hoe controleer je dat je stap de goede kant op gaat?"

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje, met naam, inleveren bij de deur:

1. Fout 344,32 bij a = 2 en 349,62 bij 2,01. Wat is de helling, en welke kant moet a op? Goed: 530, omlaag. (doel 1)
2. Helling 530, stapgrootte 0,002, a = 2,00. Nieuwe a? Goed: 0,94. (doel 2)
3. Wat gaat er mis bij een te grote stapgrootte? Goed: de stap springt over het dal en de fout groeit. (doel 2)

Sorteer de briefjes op vraag 1: wie 5,30 schrijft, deelt niet door 0,01; wie "omhoog" schrijft, volgt de helling. Er is geen volgende les in dit thema. Is minder dan 80% goed bij vraag 1 of 2, bespreek die fout dan bij het teruggeven van het werkblad.

**Slide 19, 1 minuut.** Sluit het thema af: elk model dat leert, meet hoe de fout verandert als een knop beweegt en stapt een stukje omlaag. Wat in I2.2 een lijn was, is in een taalmodel hetzelfde recept met miljarden knoppen.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over. De eindtermen van thema I zijn voor havo gedekt in I1.1 tot en met I3.2.
- **Vwo, basis:** opdracht 3 en 4 in de les, thuis 6a tot en met 6c.
- **Vwo, verdieping:** opdracht 4 en 5 (de helling uit een formule en de koppeling met I3.1), thuis ook 6d tot en met 6f.
- **Meer steun:** opdracht 2 nog eens, met de drie zinnen uit het voordoen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Hoeveel de fout verandert als een knop een stukje groter wordt | helling | Fout bij a plus 0,01 min fout bij a, gedeeld door 0,01 | Min 286 bij a = 0 | De afstand tot de bodem |
| Het getal waarmee je de helling vermenigvuldigt | stapgrootte | Bepaalt hoe ver je per stap gaat | 0,002 | De helling zelf |
| Alle hellingen samen, één per knop | gradiënt | Het paar hellingen van a en b | Min 480 en min 94 | Eén helling bij één knop |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Je volgt de helling (bergop) | Moment 1, A; moment 3, B | Slide 8: steeds "min de stapgrootte maal de helling" | De fout moet kleiner, dus tegen de helling in; schets een helling omhoog | Hypothese |
| De helling is de afstand tot de bodem | Moment 6, D | Slide 4: "hoe steiler", niet "hoe verder" | Slide 8, klik 3 en 4: helling −8 en 0 vlak bij de bodem | Hypothese |
| Een grotere stap is altijd sneller | Moment 4, A | Slide 12: eerst voorspellen | Slide 12: de rechter bol springt weg | Hypothese |
| Een kleiner stapje h is altijd beter | Vraagt waarom h niet nul is | Slide 6: 0,01 is een gekozen stapje | Opdracht 5b: 0,01 geeft 6,09, 0,001 geeft 6,009. Op papier rekent 0,01 prettiger, Python gebruikt 0,001 | Hypothese |
| Gradiënt is iets nieuws en moeilijks | Moment 5, 1; "Dat snap ik niet" bij slide 14 | Slide 14: eerst de twee hellingen, dan de naam | De gradiënt is hier gewoon het paar hellingen | Hypothese |
| Meer knoppen kosten niet meer rekenwerk | Moment 7, A, B of C | Laat moment 7 eerst voorspellen | Slide 14: elke knop heeft een eigen meting nodig | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, rekenmachines (opdracht 2 tot en met 5), briefjes voor het exit-ticket.
- Een computer met Python voor opdracht 6 (thuis mag ook). Er zijn geen extra bibliotheken nodig.
- Slide 3 is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. De kromme blijft verborgen tot "Toon het landschap".
- De getallen op slide 6, 8 en 12 zijn met Python berekend, afgerond zoals de klas rekent. De getallen van opdracht 6 komen uit het programma op het werkblad.
- De uren en cijfers zijn dezelfde als in I2.2.
