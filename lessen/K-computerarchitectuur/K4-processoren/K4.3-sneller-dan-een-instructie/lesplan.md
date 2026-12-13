# Lesplan K4.3: Sneller dan één instructie tegelijk

| | |
| --- | --- |
| **Code** | K4.3 |
| **Domein** | K Computerarchitectuur, subdomein K4 Variatie in computerarchitectuur |
| **Eindtermen** | K4 (variatie in computerarchitectuur verklaren uit technologische ontwikkelingen en toepassingsdomeinen) |
| **Niveau** | alleen vwo (havo slaat deze les over) |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K3.3 Sprongen, lussen en het geheugen in machinetaal (vwo) |
| **Volgende les** | geen (laatste vwo-les van thema K) |
| **Voorkennis** | ophalen, decoderen, uitvoeren en de programmateller (E1.3, [lesplan](../../../E-architectuur/E1-decompositie/E1.3-ophalen-en-uitvoeren/lesplan.md)); SPRING (500) en SPRING0 (1008) en de lus met 19 instructies voor 4 keer 2 (K3.3, [lesplan](../../K3-machinetaal/K3.3-sprongen-lussen-en-geheugen/lesplan.md)), op de machine van K3.1 (twintig cellen, instructies als getallen); het woord kern en dat een chip meer kernen kan hebben (K4.1, [lesplan](../K4.1-waarom-chips-verschillen/lesplan.md)); een `for`-lus met indexen voor het huiswerk (D1.8 en D1.13) |

**Aansluiting.** Deze les gebruikt de machine van K3.1 tot en met K3.3 en het programma voor 4 keer 2 uit K3.3 (19 instructies). Het woord kern komt uit K4.1; slide 11 herhaalt het in één zin. K4.1 rekent bij `MAAL` met "TEL kost één klokslag": dat is het tempo van een volle pijplijn. Zeg dat bij slide 7. Het tijdmodel is eenvoudig: drie stappen van één klokslag, geen cache, geen klokfrequentie. Havo slaat deze les over.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. met een tijdschema van een pijplijn van drie stappen **uitrekenen** dat n instructies n + 2 klokslagen kosten, tegenover 3n zonder overlap (toepassen). Je laat het zien door bij een programma zonder sprongen het aantal klokslagen op te schrijven.
2. **uitleggen** waarom een genomen sprong de pijplijn twee klokslagen kost, en daarmee de klokslagen van een programma met sprongen uitrekenen (begrijpen). Je laat het zien door in één zin op te schrijven waarom de twee instructies achter de sprong wegvallen.
3. bij een groep rekentaken **bepalen** welke tegelijk kunnen en hoeveel tijdvakken twee kernen nodig hebben, en uitleggen waarom meer kernen niet altijd sneller is (toepassen). Je laat het zien door bij vijf taken de tijdvakken voor één en voor twee kernen op te schrijven.

Waarom dit ertoe doet: bijna elke chip gebruikt deze trucs, en ze verklaren mee waarom een telefoon en een supercomputer zo verschillen (K4). De doelen komen pas op slide 6: de klas vindt eerst zelf het idee van overlappen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: hoeveel stappen? | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Stelt het wasserette-probleem, klikt het beste schema door | Werkblad opdracht 1 in tweetallen |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: pijplijn | 7 en 8 | Zet de wasserette om naar instructies, wisbordvraag | Zegt wat in elke klokslag gebeurt |
| 0:15 | Voordoen | 9 en 10 | Laat een sprong door de pijplijn lopen, wisbordvraag | Voorspelt klokslag 3 en 4 |
| 0:22 | Uitleg: kernen | 11 en 12 | Vijf taken op één of twee kernen, wisbordvraag | Wijst aan wat tegelijk kan |
| 0:26 | Begeleide inoefening | 13 en 14 | Rekent 4 keer 2 voor, wisbordvraag over 7 keer 3 | Werkblad opdracht 2 |
| 0:33 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:45 | Afsluiting | 16 en 17 | Exit-ticket, slotvraag | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 6 minuten, en de klas voorspelt bij klik 3 en 4.

> **Loopt de les uit?** Laat op slide 11 alleen klik 1 en 2 zien en sla de slotvraag op slide 17 over. Kort het zelfstandig werken in tot opdracht 3 (basis) of 3 en 5 (verdieping). Sla controle 2, controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een instructie kost drie stappen: ophalen, decoderen, uitvoeren (E1.3). Hoeveel stappen kosten 4 instructies achter elkaar? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (12).
- A (4): telt instructies en vergeet de stappen.
- C (7): rekent 4 + 3. Dat klopt als de instructies overlappen; bewaar die gedachte voor de ontdekking.
- D (16): rekent 4 × 4.

Vraag daarna mondeling: "Het programma voor 4 keer 2 uit K3.3 voerde 19 instructies uit. Hoeveel stappen is dat?" (57) Laat een tweede leerling het antwoord in eigen woorden herhalen en vraag: "Kan dat sneller?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Stappen van verschillende ladingen kunnen overlappen | Nog geen processor, geen naam |
| 1 | 7 | Pijplijn: n instructies kosten n + 2 klokslagen | Meer dan drie stappen, klokfrequentie |
| 2 | 9 | Een genomen sprong gooit twee instructies weg en kost twee klokslagen | Gokken (alleen opdracht 5, verdieping) |
| 3 | 11 | Taken die niet op elkaar wachten kunnen tegelijk; de langste keten bepaalt het minimum | Hoe kernen gegevens delen |

**Slides 3 tot 5, 7 minuten.** Zeg niet welke planning goed is.

1. Slide 3: "Vier ladingen was. Elke lading wordt gewassen, gedroogd en opgevouwen. Elke stap duurt een uur."
2. Slide 4: leg de regels uit. Eén wasmachine, één droger, één persoon die opvouwt; elk doet één lading tegelijk. Tweetallen maken werkblad opdracht 1a tot en met 1c.
3. Loop rond. Vraag aan wie 12 uur heeft: "Wat doet de wasmachine in uur 4?" (Niets.)
4. Slide 5: klik uur voor uur. In uur 3 zijn drie ladingen tegelijk bezig. Vraag: "Wat doet de wasmachine in uur 5?" (Niets, er is geen lading meer.) Een leerling zegt in eigen woorden wat er gebeurde.

**Slide 7, 3 minuten.** "Dit is dezelfde wasserette, met instructies in plaats van ladingen."

1. Vraag bij klik 3: "Kijk naar klokslag 3. Welke drie instructies zijn bezig, en in welke stap?"
2. Geef de naam: "Dit heet een pijplijn. Eén instructie wordt niet sneller, maar als de pijplijn vol is, komt er elke klokslag één klaar."
3. Zet op het bord: n instructies kosten n + 2 klokslagen. De eerste doet er drie over, daarna komt er elke klokslag één bij.
4. Zeg: "In K4.1 kostte TEL één klokslag. Dat is het tempo van een volle pijplijn."

**Slide 11, 3 minuten.** "Een kern is één complete processor. Een chip kan er meer hebben."

1. Klik 1: één kern doet de vijf taken achter elkaar, 5 tijdvakken.
2. Vraag vóór klik 2: "Welke taken kunnen tegelijk?" (A, B en D.) Na klik 2: "Waarom staat C pas in vak 2?" (C heeft A en B nodig.)
3. Klik 3: de keten A, C, E. "Hoeveel kernen je ook hebt: minder dan 3 vakken kan niet. E wacht op C, en C wacht op A."

**Verbinding:** slide 7 maakt van de wasserette een processor, en slide 13 rekent de lus uit K3.3 om naar klokslagen.

## Voordoen (hardop denken)

**Slide 9, 6 minuten.** Het stukje programma: cel 0 `LAAD 13`, cel 1 `SPRING 4`, cel 2 `AFTREK 14`, cel 3 `BEWAAR 13`, cel 4 `TEL 15`, cel 5 `BEWAAR 12`, cel 6 `STOP`. De machine voert cel 0, 1, 4, 5 en 6 uit. Eén klik per klokslag, 9 klikken. Vraag bij elke klik: "Welke cel haalt hij nu op, en weet hij al wat er gebeurt?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Klokslag 1: cel 0 wordt opgehaald. De teller wordt 1." |
| 2 | "Klokslag 2: cel 0 wordt gedecodeerd. Tegelijk haalt hij cel 1 op: `SPRING 4`." |
| 3 | "Klokslag 3: `SPRING 4` wordt gedecodeerd, maar nog niet uitgevoerd. De teller staat op 2, dus hij haalt cel 2 op. Hij gaat ervan uit dat er geen sprong komt." |
| 4 | "Klokslag 4: `SPRING 4` wordt uitgevoerd en de teller wordt 4. Maar cel 2 wordt al gedecodeerd en cel 3 is al opgehaald. Die zijn fout en moeten weg: de twee gele vakjes." |
| 5 | "Klokslag 5: nu pas haalt hij cel 4 op. Zonder sprong was dat in klokslag 3 gebeurd. We zijn twee klokslagen kwijt." |
| 6 tot 9 | "Daarna loopt de pijplijn weer vol: TEL, BEWAAR, STOP. Klaar in klokslag 9. Vijf instructies, plus twee om te vullen, plus twee voor de sprong." |

Laat de klas bij klik 3 en 4 voorspellen welke cel de machine ophaalt. Laat na klik 5 een leerling uitleggen waarom cel 2 en 3 weg moeten. Haakt iemand af, doe dan klik 3 en 4 opnieuw.

Zet daarna op het bord: **klokslagen = instructies + 2 + 2 × genomen sprongen**. Zeg erbij:

- Dit geldt in ons model. Een echte processor gokt vaak welke kant een sprong op gaat (opdracht 5).
- Een sprong die niet wordt genomen, zoals `SPRING0` als A niet nul is, kost niets extra.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Hoeveel klokslagen kosten 6 instructies met een pijplijn? | D (8) | 1 | Slide 7 opnieuw: de eerste kost 3, elke volgende 1 erbij: 3 + 5 |
| 1b | 8 | Is één klokslag hetzelfde als een hele instructie? (ja of nee) | Nee, één klokslag is één stap van een instructie | 1 | Slide 7, klik 3: instructie 1 doet er drie klokslagen over |
| 2 | 10 | Hoeveel klokslagen kost één genomen sprong extra? | A (2) | 2 | Slide 9, klik 4 en 5: tel de gele vakjes |
| 3 | 12 | Vijf taken, vier kernen: hoeveel tijdvakken? | C (3) | 3 | Slide 11, klik 3: de keten A, C, E |
| 4 | 14 | 7 keer 3 uit K3.3: hoeveel klokslagen? | B (37) | 1 en 2 | Loop opdracht 2d en 2e samen na: 27 instructies, 4 sprongen |

Wat een fout antwoord betekent:

- Moment 1, A (18): rekent 3 × 6 en ziet de overlap niet. B (6): vergeet het vullen. C (9): telt 3 + 6.
- Moment 1b, ja: de leerling denkt dat een klokslag een hele instructie is en telt dan n in plaats van n + 2.
- Moment 2, B (0): denkt dat de machine de sprong meteen weet. C (1): telt één instructie die wegvalt. D (3): telt de drie stappen van de sprong zelf.
- Moment 3, A (1): denkt dat meer kernen alles tegelijk doen. B (2): vergeet dat E op C wacht. D (5): denkt dat meer kernen niets uitmaken.
- Moment 4, A (27): vergeet vullen en sprongen. C (35): telt elke sprong één keer in plaats van twee. D (81): rekent zonder pijplijn.

**Slides 13 en 14, 7 minuten: werkblad opdracht 2.**

1. Jij doet (2 minuten): "19 instructies. `SPRING 0` aan het eind van ronde 1 en 2: twee keer. `SPRING0 8` bij de laatste test: één keer. Dus 19 + 2 + 3 × 2 = 27. Zonder pijplijn 57." Laat de klas bij klik 1 en 2 de sprongen noemen.
2. Samen (2 minuten): de klas schrijft 2a tot en met 2c op. Zet 2d samen aan: aantal 3, getal 7, 27 instructies, drie rondes. Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
3. Alleen (2 minuten): iedereen maakt 2d en 2e af. Daarna moment 4 op slide 14.

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als controle 3 en 4 goed gingen. Anders maak je eerst opdracht 2 samen af en kort je in tot opdracht 3. In de les is geen computer nodig.

De route staat op de slide: basis maakt opdracht 3 en 4, verdieping opdracht 3, 4d, 4e en 5. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 6.

| Opdracht | Soort | Inhoud | Basis | Verdieping |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | De wasserette plannen | samen | samen |
| 2 | vastzetting | Klokslagen van de lus uit K3.3 | samen | samen |
| 3 | vastzetting | Het tijdschema van een sprong tekenen | in de les (6 min) | in de les (5 min) |
| 4 | vastzetting | Vijf taken over één, twee en honderd kernen | in de les (5 min) | alleen 4d en 4e (2 min) |
| 5 | verdieping | Een processor die gokt | huiswerk, extra | in de les (5 min), rest huiswerk |
| 6 | synthese | Python: klokslagen uit een lijst van cellen | huiswerk | huiswerk |

Huiswerk: opdracht 6 (computer met Python, ongeveer 15 minuten). Basis maakt ook opdracht 5 (hoogstens 10 minuten), verdieping maakt opdracht 5 af. Opdracht 6 gebruikt een `for`-lus met indexen (D1.8 en D1.13); het begin van de functie staat op het werkblad.

Wie bij controle 3 of 4 fout had, maakt de eerste minuten met jou opdracht 3. Vraag tijdens het rondlopen: "Welke cel haalt hij nu op?" (opdracht 3), "Waar wacht deze taak op?" (opdracht 4) of "Hoe controleer je dat?" (opdracht 5).

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Een programma voert 8 instructies uit, zonder sprongen. Hoeveel klokslagen kost het met een pijplijn van drie stappen? (doel 1, antwoord 10)
2. Waarom kost een genomen sprong twee klokslagen extra? (doel 2: de twee instructies erachter zitten al in de pijplijn, maar zijn fout en moeten weg)
3. A en B kunnen tegelijk, C heeft A en B nodig. Hoeveel tijdvakken met twee kernen? (doel 3, antwoord 2)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Wie bij vraag 2 "de sprong is langzaam" schrijft, heeft de pijplijn niet gezien. Heeft minder dan 80% vraag 2 goed, begin de volgende les met controle 2 en klik slide 9 nog eens door. Is vraag 1 of 3 onder de 80%, doe dan de som van controle 1 of 3 nog eens op het bord.

**Slide 17, 1 minuut.** Slotvraag: "Waarom gebruiken een telefoon en een supercomputer dezelfde trucs, maar met andere aantallen kernen?" Dit is geen controle; het sluit thema K af met een verwijzing naar K4.1.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over. K4.1 en de eindopdracht K4.2 dekken de eindterm K4.
- **Vwo, basis:** klokslagen uitrekenen met de formule (opdracht 2), het tijdschema tekenen (3) en tijdvakken tellen (4).
- **Vwo, verdieping:** een processor die gokt, en waarom die gok bij lussen bijna altijd klopt (opdracht 5). Daarna de Python-opdracht (6).
- **Sneller klaar:** opdracht 6a op papier: maak de functie af.
- **Meer steun nodig:** opdracht 3 met een deel van het tijdschema al ingevuld, of opdracht 4 met alleen één kern.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Pijplijn | pijplijn | De stappen van instructies na elkaar overlappen, zodat er per klokslag één instructie klaar komt | Zes instructies in acht klokslagen | Zes instructies na elkaar in achttien klokslagen |
| Klokslag | klokslag | De tijd van één stap van een instructie | Ophalen is één klokslag | Een hele instructie |
| Kern | kern | Een volledige processor; een chip kan er meer hebben | Een chip met twee kernen | Een stukje van een programma |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een pijplijn maakt één instructie sneller | "Een instructie duurt nu een klokslag" | Vraag op slide 7 bij klik 3 welke instructies tegelijk bezig zijn | Slide 7: instructie 1 doet er nog steeds drie klokslagen over | hypothese |
| Overlappen is gratis | Moment 1, B of C | De wasserette: in uur 5 staat de wasmachine stil | Het vullen kost 2 klokslagen: n + 2 | hypothese |
| De machine weet meteen dat hij springt | Moment 2, B | Laat bij slide 9, klik 3 en 4 eerst voorspellen | Slide 9, klik 3: de teller verandert pas bij het uitvoeren | hypothese |
| Meer kernen is altijd sneller | Moment 3, A of D | Laat vóór klik 2 van slide 11 voorspellen wat tegelijk kan | Slide 11, klik 3: de keten A, C, E; opdracht 4e | hypothese |
| Elke sprong kost twee klokslagen | Telt ook `SPRING0` mee als die niet springt | Zeg bij slide 9 dat een sprong die niet wordt genomen niets kost | Bij A niet nul gaat de machine gewoon door: niets weg te gooien | hypothese |
| Een kern is een deel van een programma | "Een kern van het programma" | Begin slide 11 met "een kern is één complete processor" | Een kern is een volledige processor; een chip kan er meer hebben | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python voor opdracht 6 (thuis).
- Slide 4, 5, 7, 9 en 11 zijn interactief en werken met klikken. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Het model is vereenvoudigd, net als de machine van E1.3: elke stap kost precies één klokslag, en een sprong kost twee klokslagen omdat de teller pas bij het uitvoeren verandert. Echte processors hebben meer stappen en slimmere manieren om te gokken. De les zegt niets over een bepaalde chip.
