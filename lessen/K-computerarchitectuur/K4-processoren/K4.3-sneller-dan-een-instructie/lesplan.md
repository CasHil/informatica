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

**Aanname over de buren.** K4.1 ("Van telefoon tot supercomputer: waarom chips verschillen") heeft het woord kern ingevoerd (een processor op de chip) en laat pijplijnen met opzet voor deze les liggen; slide 11 herhaalt "kern" in één zin voor wie K4.1 even kwijt is. K4.1 rekent bij `MAAL` met "TEL kost één klokslag": dat is het tempo van een volle pijplijn, zoals deze les het laat zien (zonder overlap kost een instructie hier drie klokslagen). Zeg dat hardop bij slide 7. K4.2 (eindopdracht) staat los van deze les. Deze les verklaart één bron van variatie: waarom een processor sneller wordt door instructies te overlappen of door meerdere kernen te gebruiken, en waar dat ophoudt. Het tijdmodel is eenvoudig: drie stappen van één klokslag elk, geen cache, geen klokfrequentie. Dat is dezelfde machine als in K3.1 tot en met K3.3. Er is geen volgende les in thema K; K4.2 is voor alle leerlingen en staat los van deze verdieping. Deze les belooft niets aan een andere les.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met een tijdschema van een pijplijn van drie stappen **uitrekenen** dat n instructies n + 2 klokslagen kosten, tegenover 3n zonder overlap (toepassen). Je laat het zien door bij een programma zonder sprongen het aantal klokslagen op te schrijven;
2. **uitleggen** waarom een genomen sprong de pijplijn twee klokslagen kost (begrijpen), en daarmee het aantal klokslagen van een programma met sprongen uitrekenen (instructies + 2 + 2 per genomen sprong). Je laat het zien door in één zin op te schrijven waarom de twee instructies achter de sprong wegvallen;
3. bij een groep rekentaken **bepalen** welke tegelijk kunnen en hoeveel tijdvakken twee kernen nodig hebben (toepassen), en uitleggen waarom meer kernen niet altijd sneller is. Je laat het zien door bij vijf taken de tijdvakken voor één en voor twee kernen op te schrijven.

Waarom dit ertoe doet: bijna elke chip gebruikt deze trucs. Ze verklaren waarom een telefoon en een supercomputer er zo anders uitzien (K4): hoe sneller je instructies laat overlappen en verdelen, hoe meer een programma met sprongen en afhankelijkheden tegenwerkt. Wie dit snapt, ziet waarom een lus met veel sprongen duurder is dan hij lijkt.

De doelen komen op slide 6, na het wasserette-probleem: de leerlingen hebben dan zelf het idee van overlappen gevonden. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over stappen, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: de vraag | 3 | Stelt het wasserette-probleem | Leest mee |
| 0:04 | Ontdekken: zelf plannen | 4 | Legt de regels uit, loopt rond | Plant in tweetallen vier ladingen (werkblad opdracht 1a) |
| 0:08 | Ontdekken: het beste schema | 5 | Klikt uur voor uur | Vergelijkt met eigen schema |
| 0:10 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7 | Zet het schema om naar een processor, geeft het woord pijplijn | Zegt wat in elke klokslag gebeurt |
| 0:14 | Controle 1 | 8 | Wisbordvraag klokslagen | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 en voordoen | 9 | Laat een sprong door de pijplijn lopen, denkt hardop | Voorspelt wat er in klokslag 4 en 5 gebeurt |
| 0:21 | Controle 2 | 10 | Wisbordvraag kosten van een sprong | Schrijft, steekt op |
| 0:22 | Uitleg stap 3 | 11 | Vijf taken met afhankelijkheden, één kern of twee | Wijst aan wat tegelijk kan |
| 0:25 | Controle 3 | 12 | Wisbordvraag tijdvakken | Schrijft, steekt op |
| 0:26 | Begeleide inoefening | 13 | Rekent 4 keer 2 uit K3.3 door, laat 7 keer 3 zelf doen | Werkblad opdracht 2 |
| 0:32 | Controle 4 | 14 | Wisbordvraag uitkomst | Schrijft, steekt op |
| 0:33 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 16 | Exit-ticket | Vult briefje in |
| 0:49 | Afronding thema | 17 | Eén slotvraag | Luistert |

De tijden tellen op tot 50 minuten: 3 + 1 + 4 + 2 + 1 + 3 + 1 + 6 + 1 + 3 + 1 + 6 + 1 + 12 + 4 + 1 = 50.

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 6 minuten, met een voorspelling van de klas bij klik 3 en 4.

**Loopt de les uit:** knip eerst het zelfstandig werken in tot opdracht 3 (basis) of 5 (verdieping), laat slide 11 (kernen) in het voordoen korter (alleen klik 1 en 2) en laat de slotvraag op slide 17 weg. Controle 2, controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit E1.3: een instructie kost drie stappen (ophalen, decoderen, uitvoeren). Hoeveel stappen kosten 4 instructies achter elkaar? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (12).
- Wie A (4) kiest, telt instructies en vergeet de stappen.
- Wie C (7) kiest, rekent 4 + 3: dat is het antwoord als de instructies overlappen, maar ze staan hier achter elkaar. Bewaar die gedachte, ze komt in de ontdekking terug.
- Wie D (16) kiest, rekent 4 × 4.
- Mondeling uit een eerdere unit (K3.3): "Het programma voor 4 keer 2 voerde 19 instructies uit. Hoeveel stappen is dat?" (57). Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord in eigen woorden herhalen. "Wat vinden jullie daarvan?" Dat gevoel van "dat kan sneller" is het begin van de ontdekking.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Stappen van verschillende instructies kunnen overlappen (zelf ontdekt) | Nog geen processor, geen naam |
| 1 | 7 | Pijplijn: n instructies kosten n + 2 klokslagen | Meer dan drie stappen, klokfrequentie |
| 2 | 9 | Een genomen sprong gooit twee instructies weg en kost twee klokslagen | Gokken of voorspellen (alleen verdieping opdracht 5) |
| 3 | 11 | Onafhankelijke taken kunnen tegelijk op meer kernen; de langste keten bepaalt het minimum | Hoe kernen data delen |

**Ontdekken: de wasserette (slide 3 tot en met 5, 7 minuten).**

1. Slide 3 (1 minuut). "Vier ladingen was. Elke lading moet wassen, drogen en opvouwen. Elke stap duurt een uur."
2. Slide 4 (4 minuten). Ik leg de regels uit: één wasmachine, één droger, één persoon die opvouwt. Elk apparaat kan maar één lading tegelijk. Je mag een lading pas drogen als hij gewassen is, en pas opvouwen als hij droog is. Tweetallen vullen op het werkblad (opdracht 1a) een tabel met uren in en schrijven op hoe lang het duurt. Ik loop rond en kijk wie achter elkaar plant (12 uur) en wie overlapt (6 uur). Ik zeg niet welke goed is. Vraag aan wie 12 heeft: "Wat doet de wasmachine in uur 4?" (Niets.)
3. Slide 5 (2 minuten). Ik klik uur voor uur. In uur 3 is de klas stil: drie ladingen tegelijk. "Wat doet de wasmachine in uur 5? Niets, er is geen nieuwe lading meer." Een leerling zegt in eigen woorden wat er gebeurde. Dan pas de slide met de doelen.

**Verbinding:** op slide 7 zeg ik dat de wasserette van slide 4 en 5 dezelfde band is, met instructies in plaats van ladingen (van de leefwereld naar de stof), en op slide 13 gaat het programma voor 4 keer 2 uit K3.3 terug naar de pijplijn: dezelfde lus, nu in klokslagen (van de vorige les naar deze).

## Voordoen (hardop denken)

**Slide 9, 6 minuten.** Een fragment met een sprong: cel 0 LAAD 13, cel 1 SPRING 4, cel 2 AFTREK 14, cel 3 BEWAAR 13, cel 4 TEL 15, cel 5 BEWAAR 12, cel 6 STOP. De machine voert uit: cel 0, 1, 4, 5, 6 (vijf instructies). Eén klik per klokslag (9). Ik zeg bij elke klik dezelfde vraag: "Welke cel haalt hij nu op, en weet hij al wat er gebeurt?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Klokslag 1: cel 0 wordt opgehaald. De teller wordt 1." |
| 2 | "Klokslag 2: cel 0 wordt gedecodeerd, en tegelijk haalt hij cel 1 op: SPRING 4." |
| 3 | "Klokslag 3: SPRING 4 wordt gedecodeerd. Maar de machine heeft nog niets uitgevoerd, de teller staat op 2. Dus haalt hij cel 2 op. Dat is gokken: hij hoopt dat het geen sprong is." |
| 4 | "Klokslag 4: SPRING 4 wordt uitgevoerd. De teller wordt 4. Maar cel 2 zit al in de decodeerstap en cel 3 is al opgehaald. Ze zijn fout: ze moeten weg. Dat zijn de twee gele vakjes." |
| 5 | "Klokslag 5: nu pas haalt hij cel 4 op. Zonder sprong had hij dat in klokslag 3 gedaan. We zijn twee klokslagen kwijt." |
| 6 tot 9 | "Daarna loopt de band weer vol: TEL, BEWAAR, STOP. In klokslag 9 klaar. Vijf instructies, 9 klokslagen: vijf plus twee om de band te vullen, plus twee voor de sprong." |

De klas voorspelt bij klik 3 en 4 welke cel de machine ophaalt en let op de teller en de gele vakjes; na klik 5 verklaart een leerling waarom cel 2 en 3 weg moeten. Ik loop de cellen regel voor regel na en noem de waarde van de teller hardop. Haakt een leerling af, dan doe ik klokslag 3 en 4 nog eens en vraag ik: "Welke cel haalt hij nu op, en weet hij al wat er gebeurt?"

Daarna op het bord: **klokslagen = instructies + 2 + 2 × genomen sprongen**. Ik zeg erbij: "In ons model. Een echte processor weet vaak eerder dat hij moet springen en probeert te gokken welke kant het op gaat; daar komen we in opdracht 5 op terug." Sprongen die niet genomen worden (SPRING0 met A niet nul) kosten niets: de machine had goed gegokt.

**Slide 7 (2 minuten).** Ik zeg bij klik 3: "Kijk naar de kolom van klokslag 3. Drie instructies tegelijk, elk in een andere stap. Welke?" Dan: "Dit heet een pijplijn, een lopende band. Eén instructie is niet sneller. Maar per klokslag komt er één opdracht klaar, zodra de band vol is." Daarna de formule op het bord: n instructies kosten n + 2 klokslagen, want de eerste opdracht doet er drie klokslagen over, en daarna komt er elke klokslag één bij.

**Slide 11 (3 minuten).** "Een kern is één complete processor. Een chip kan er meer hebben." Vijf taken staan klaar. Klik 1: één kern doet ze achter elkaar, 5 tijdvakken. Voor klik 2: "Wie ziet welke taken tegelijk kunnen?" (A en B, en ook D). Na klik 2: "Waarom staat C pas in het tweede vak?" (C heeft A en B nodig.) Klik 3: de keten A, C, E. "Hoeveel kernen je ook hebt: minder dan 3 vakken kan niet, want E wacht op C en C wacht op A."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Hoeveel klokslagen kosten 6 instructies met een pijplijn? | D (8) | 1 | Slide 7 opnieuw: de eerste instructie kost 3, elke volgende 1 erbij: 3 + 5 |
| 2 | 10 | Hoeveel klokslagen verlies je door één genomen sprong? | A (2) | 2 | Slide 9 klik 4 en 5: tel de gele vakjes |
| 3 | 12 | Vijf taken (A tot en met E), vier kernen: hoeveel tijdvakken? | C (3) | 3 | Slide 11 klik 3: de keten A, C, E |
| 4 | 14 | 7 keer 3 uit K3.3: hoeveel klokslagen? | B (37) | 1 en 2 | Opdracht 2b samen nalopen: 27 instructies, 4 sprongen |

Wat de foute antwoorden betekenen:

- Moment 1: A (18): de leerling rekent 3 × 6 en ziet de overlap niet. B (6): de leerling telt alleen de instructies en vergeet het vullen van de band. C (9): 3 + 6, het vullen telt dan 3 in plaats van 2.
- Moment 2: B (0): de leerling denkt dat de machine de sprong meteen weet. C (1): de leerling telt één instructie die wegvalt. D (3): de leerling telt het ophalen, decoderen en uitvoeren van de sprong zelf mee.
- Moment 3: A (1): de leerling denkt dat meer kernen alles tegelijk doen. B (2): de leerling telt alleen de taken die tegelijk kunnen en vergeet dat E op C en D wacht. D (5): de leerling denkt dat meer kernen niets uitmaken.
- Moment 4: A (27): de leerling vergeet vullen en sprongen. C (35): de leerling telt de vier sprongen niet dubbel. D (81): de leerling rekent zonder pijplijn.

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 2.** Het programma voor 4 keer 2 uit K3.3.

- Ik doe (2 minuten): "Het programma voert 19 instructies uit. Hoeveel sprongen worden genomen? SPRING 0 aan het eind van elke ronde: twee keer. En SPRING0 bij de laatste test: één keer. Samen drie. Dus 19 + 2 + 3 × 2 = 27 klokslagen. Zonder pijplijn waren het 57 stappen." Ik schrijf de som op het bord en laat de klas de getallen noemen.
- Wij doen (2 minuten): 2a, de klas rekent mee en zegt de getallen voor. Dan 2b samen aanzetten: aantal 3, getal 7: 27 instructies, ronde 1, 2, 3 elk een SPRING 0.
- Jij doet (2 minuten): 2b alleen afmaken, dan controle 4.

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als controle 3 en 4 goed gingen. Anders eerst opdracht 2b klassikaal afmaken en het zelfstandig werken inkorten tot opdracht 3 (basis) of 5 (verdieping). Op papier; geen computer in de les.

De instructie staat ook op de slide en zegt zes dingen:

- Wat: basis opdracht 3 en 4; verdieping opdracht 3, 4d en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Basis (vwo) | Verdieping (vwo) | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | Het tijdschema van het sprongfragment zelf tekenen | in de les | in de les | 6 basis, 5 verdieping |
| 4 | vastzetting (4d verdieping) | Vijf taken met afhankelijkheden: één kern, twee kernen, honderd kernen | in de les (a tot en met d) | alleen d | 5 basis, 2 verdieping |
| 5 | verdieping | Gokken: wat wint een processor als hij een sprong goed voorspelt? | huiswerk (extra) | in de les, begin | 5 in de les, rest huiswerk |
| 6 | synthese | Python: klokslagen uitrekenen uit een lijst van uitgevoerde cellen | huiswerk | huiswerk | 15 |

Basis: opdracht 3 (6) en 4 (5), één minuut ruimte. Verdieping: opdracht 3 (5), 4d (2) en 5 (5, het begin; de rest is huiswerk). Wie klaar is, begint aan opdracht 6.

**Huiswerk:** opdracht 6, ongeveer 15 minuten inclusief opstarten van de computer en Thonny, voor beide routes. Basis: daarnaast opdracht 5 als extra (hoogstens 10 minuten). Verdieping: wat van opdracht 5 niet af is (hoogstens 5 minuten). De code gebruikt een `for`-lus en indexen (D1.8 en D1.13); het stramien staat op het werkblad.

Wie bij controle 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 3, de makkelijkste, en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 en 4 vraag ik "Welke cel haalt hij nu op?" en bij 5 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Een programma voert 8 instructies uit, zonder sprongen. Hoeveel klokslagen met een pijplijn van drie stappen? (doel 1; 10)
2. Waarom kost een genomen sprong twee klokslagen extra? (doel 2; de twee instructies erachter zijn al in de band, maar fout, en moeten weg)
3. A en B kunnen tegelijk, C heeft A en B nodig. Hoeveel tijdvakken met twee kernen? (doel 3; 2)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Wie bij vraag 2 "de sprong is langzaam" schrijft, heeft de pijplijn niet gezien. Is minder dan 80% goed bij vraag 2, dan begin ik de volgende les met de vraag van controle 2 (slide 10) en zet ik slide 9 nog eens klik voor klik op het bord. Is minder dan 80% goed bij vraag 1 of 3, dan doe ik de som of het schema van controle 1 of 3 nog eens op het bord.

**Slide 17, 1 minuut.** Slotvraag: "Waarom gebruiken een telefoon en een supercomputer dezelfde trucs, maar met andere aantallen kernen?" Dit is geen controle; het sluit het thema af en wijst terug naar K4.1 (variatie). Ik beloof niets aan een les.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over. De eindterm K4 wordt voor havo gedekt door K4.1 en de eindopdracht K4.2; deze les is een verdieping voor vwo.
- **Vwo, basis:** het tijdschema lezen en tekenen (opdracht 3), klokslagen uitrekenen met de formule (opdracht 2) en bij afhankelijke taken tijdvakken tellen (opdracht 4).
- **Vwo, verdieping:** wat een processor wint als hij een sprong goed voorspelt, en dat een lus bijna altijd terugspringt (opdracht 5), plus de Python-opdracht met de lijst van uitgevoerde cellen (opdracht 6).
- **Sneller klaar (beide):** opdracht 6a op papier: welke cellen komen in de lijst bij 7 keer 3?
- **Meer steun nodig:** opdracht 3 met het tijdschema voor een deel al getekend; of opdracht 4 met alleen de kolom "één kern".

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Pijplijn | pijplijn | De stappen van opeenvolgende instructies overlappen, zodat er per klokslag één instructie klaar komt | Zes instructies in acht klokslagen | Zes instructies na elkaar in achttien klokslagen |
| Klokslag | klokslag | De tijd van één stap van een instructie | Ophalen is één klokslag | Een hele instructie |
| Kern | kern | Een volledige processor; een chip kan er meer hebben | Een chip met twee kernen | Een stukje van een programma |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een pijplijn maakt één opdracht sneller | "Een opdracht duurt nu een klokslag" | Op slide 7 bij klik 3 vragen welke instructies tegelijk bezig zijn | Slide 7: opdracht 1 doet er nog steeds drie klokslagen over; per klokslag komt er één opdracht klaar | Hypothese |
| Overlappen is gratis | Antwoord B of D bij controle 1 | De wasserette: in uur 5 staat de wasmachine stil | Het vullen kost 2 klokslagen, formule n + 2 | Hypothese |
| De machine weet direct dat hij springt | Antwoord B bij controle 2 | Bij klik 3 en 4 van slide 9 eerst laten voorspellen | Slide 9 klik 3: pas bij uitvoeren is de teller bekend | Hypothese |
| Meer kernen is altijd sneller | Antwoord A of D bij controle 3 | Voor klik 2 van slide 11 laten voorspellen wat tegelijk kan | Slide 11 klik 3: de keten A, C, E; opdracht 4d | Hypothese |
| Elke sprong kost twee klokslagen | De leerling telt ook niet-genomen SPRING0 | Op slide 9 zeggen dat een sprong die niet wordt genomen niets kost | Slide 9: bij A niet nul gaat de machine gewoon verder, goed gegokt | Hypothese |
| Een kern is een soort instructie | "Een kern van het programma" | Op slide 11 eerst de zin "een kern is één complete processor" | Eén zin: een kern is een volledige processor; een chip kan er meer hebben | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- K4.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 6 (mag huiswerk zijn). Het stramien staat op het werkblad; er zijn geen foutmeldingen op de slides, dus er is geen versieverschil om te noemen.
- Component `Band.vue` (in `components/`; dient doel 1 en 2): `scenario="was"` voor slide 4 en 5, `scenario="band"` voor slide 7, `scenario="sprong"` voor slide 9. `Kernen.vue` voor slide 11 (dient doel 3). De wasserette op slide 4 en 5 dient doel 1: de klas ontdekt het overlappen. Alle toestanden hangen aan het kliknummer, dus terugklikken en direct springen werken. Als een tweede les een tijdschema nodig heeft, verhuis `Band.vue` naar `addon/components/`.
- Het model is vereenvoudigd en verzonnen, zoals de machine van E1.3: elke stap kost precies één klokslag, de sprong kost twee klokslagen omdat de teller pas in de uitvoerstap verandert. Echte processors hebben meer stappen, meer gokken en slimmere trucs. Over een bepaalde chip doe ik geen uitspraken, dus er is niets nakijken.
