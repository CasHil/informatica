# Lesplan L1.5: Practicum: je eigen protocol

| | |
| --- | --- |
| **Code** | L1.5 |
| **Domein** | L Netwerken (keuzethema), subdomein L1 Netwerkcommunicatie |
| **Eindtermen** | L1 (beschrijven en analyseren hoe netwerkcomponenten communiceren, schalingseffecten herkennen), D1 (programmacomponenten ontwikkelen) |
| **Niveau** | alleen vwo (verdieping van thema L); havo slaat deze les over |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L1.4 Wat gebeurt er als het druk wordt? |
| **Volgende les** | L2.1 Adressen en routes |
| **Voorkennis** | een protocol als afspraak over formaat en volgorde (L1.1), bevestigen, time-out en opnieuw sturen (L1.3), verlies door drukte en afremmen (L1.4), pakketjes met stuknummer (E1.6); Python: functies met parameters en return (D1.10, D1.11), lijsten en `for` (D1.13, D1.14), dictionaries (D1.16) |

**Waar deze les op voortbouwt.** L1.3 gaf de woorden bevestiging, time-out en opnieuw sturen. L1.4 liet zien dat een volle rij pakketjes laat wegvallen; het kanaal "druk" is die router. L1.4 zei nog "hoeveel pakketjes de afzender per ronde stuurt"; pas bij opdracht 2 krijgt dat de naam **venster**.

**Wat het practicum is.** Een verdiepend practicum van één les, geen eindopdracht (dat is L4.3). De leerling schrijft zelf beide kanten van een protocol en test het twintig keer per kanaal tegen een nagebootst slecht kanaal. Wil je het laten tellen, gebruik dan de beoordeling bij "Zelfstandig werken".

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een zender en een ontvanger in Python **schrijven** die een bericht compleet laten aankomen over een kanaal dat pakketjes en bevestigingen kwijtraakt (creëren). Je laat het zien door met `test_alles` op wisselvallig 20 van 20 te halen.
2. met de testgetallen (goed aangekomen, rondes, verstuurd) twee protocollen **vergelijken** en een keuze met getallen onderbouwen (analyseren). Je laat het zien bij controle 5 en exit-ticket vraag 2.
3. uit een mislukte test **afleiden** wat er in het protocol ontbreekt of fout is (analyseren). Je laat het zien bij controle 2 en exit-ticket vraag 1.

De doelen komen op slide 6, na het dobbelsteenspel. Zo vindt de klas eerst zelf dat je moet bevestigen en dat één keer geluk niets bewijst. TCP (L1.2) noem je alleen op slide 6.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag, controle 1 | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Legt het dobbelsteenspel uit, schrijft de regels van de klas op het bord | Bedenkt regels in tweetallen, speelt, telt de berichten |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: het startprotocol | 7, 8 | Laat zien dat één keer sturen mislukt, controle 2 | Voorspelt, schrijft een letter op |
| 0:16 | Uitleg: twee functies en een test | 9 | Laat protocol.py en de test zien | Opent protocol.py, draait de test |
| 0:18 | Voordoen | 10, 11 | Denkt hardop bij negen klikken, controle 3 | Zegt de volgende stap |
| 0:22 | Begeleide inoefening | 12 tot 15 | Doet de ontvanger voor, bouwt de zender met de klas, controle 4 en 5 | Opdracht 1 |
| 0:30 | Zelfstandig werken | 16 | Loopt rond, tekent mijlpalen af | Opdracht 2 en 3 (verdieping: 2 en 4) |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 4 minuten, met een voorspelling van de klas bij elke klik.

> **Loopt de les uit?** Vat eerst de nabespreking van het spel samen in één zin. Is dat niet genoeg, maak dan opdracht 3 huiswerk en laat alleen snelle leerlingen 2d doen. Doe slide 10 altijd met alle negen klikken en sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Schrijf eerst `d = {}`, `d[2] = "a"`, `d[2] = "b"`, `print(len(d))` op het bord en vraag wat er komt (D1.16). Goed is 1: het tweede `d[2]` overschrijft het eerste; dat heb je nodig bij de ontvanger op slide 12. Stel dan de ophaalvraag uit L1.3: er komt geen bevestiging voor pakketje 3, wat doet de zender? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C, alleen pakketje 3 opnieuw sturen.
- A (eindeloos wachten): vraag "Hoe lang dan?"
- B (alles opnieuw): werkt, maar vraag "Wat kost dat?" Dat getal telt vandaag mee.
- D (stoppen): ziet de bevestiging nog niet als hulpmiddel.

Minder dan 80% goed? Herhaal L1.3 slide 8 in één minuut voor je het spel start.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Zender en ontvanger hebben regels nodig tegen verlies, en één keer geluk bewijst niets (zelf ontdekt) | Code, venster |
| 1 | 7 | Zonder bevestiging weet de zender niet wat mist | Hoe je het oplost |
| 2 | 9 | Het protocol is twee functies; het kanaal speelt het twintig keer na | Hoe de nabootsing werkt |
| 3 | 10 | Bevestig alles wat binnenkomt, ook een tweede keer; stuur alleen opnieuw wat open staat | Venster en time-out: die komen in het zelfstandig werken |
| 4 | 15 | Kijk eerst naar goed aangekomen, dan naar het aantal berichten | Statistiek |

**Slide 3 tot en met 5, 9 minuten.** Het dobbelsteenspel in tweetallen, met een dobbelsteen en zes strookjes (0 Yara, 1 kom, 2 vanavond, 3 om, 4 zeven, 5 uur). Zeg niet welke regels nodig zijn en noem tot slide 5 geen bevestigingen, time-outs of vensters.

1. **Regels bedenken, 2 minuten.** Elk tweetal schrijft hoogstens drie regels voor zender en ontvanger. Vaste regel: de zender zegt "klaar" als hij denkt dat alles binnen is.
2. **Spelen, 4 minuten.** De zender legt per ronde hoogstens drie strookjes neer. Bij 1 of 2 op de dobbelsteen raakt een strookje of een bevestiging kwijt. Ze tellen alles wat ze neerleggen; het telt alleen als het bericht compleet is bij "klaar".
3. **Nabespreken, 3 minuten.** Schrijf op het bord wie slaagde, wie de minste strookjes had en welke regels ze hadden. Vraag: "Zou jullie protocol het ook de tweede keer halen?" Op slide 5 speelt een computer het spel twintig keer.

Helpende vragen: "Wat doet de ontvanger als hij hetzelfde strookje twee keer krijgt?" en "Waarom leg je er niet alle zes in?"

## Voordoen (hardop denken)

**Slide 7, 3 klikken.** Klik 1: de zender stuurt alle zes woorden en zwijgt dan. Klik 2: 1 en 4 zijn kwijt, de zender weet van niets. Klik 3: "Wat mist er in dit protocol?" Dan controle 2 op slide 8.

**Slide 10, 4 minuten, 9 klikken.** Vraag vooraf: "Wat ziet de zender als er in ronde 2 niets terugkomt?" Laat de klas bij elke klik voorspellen wat open blijft.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ronde 1. Alles is open, dus de zender stuurt alle zes." |
| 2 | "Binnen zijn 0, 2, 3 en 5. De ontvanger bevestigt ze alle vier. De bevestiging van 3 raakt kwijt." |
| 3 | "Ronde 2. Open blijven 1, 3 en 4, en alleen die gaan opnieuw. Dat 3 al binnen was, weet de zender niet." |
| 4 | "4 raakt kwijt. De ontvanger had 3 al, maar bevestigt toch. Nu komt die bevestiging aan." |
| 5 | "Ronde 3. Alleen 4 staat open. De zender stuurt één pakketje." |
| 6 | "4 is binnen en het bericht is compleet. Maar de bevestiging raakt kwijt, dus de zender weet het niet." |
| 7 | "Ronde 4. Voor 4 kwam niets terug. De zender weet niet wat er kwijt is en stuurt 4 nog eens." |
| 8 | "De ontvanger krijgt 4 voor de tweede keer en bevestigt gewoon opnieuw: zijn eerste bevestiging was misschien kwijt." |
| 9 | "Ronde 5. Niets staat meer open, nu zegt de zender klaar. Negentien berichten voor zes woorden." |

Vat na klik 9 samen: de ontvanger bevestigt alles wat binnenkomt, de zender stuurt alleen wat nog niet bevestigd is.

**Slide 12 en 13.** Loop de code regel voor regel na en noem bij elke regel de klik van slide 10. Bij de ontvanger: "Een tweede keer overschrijft hetzelfde nummer, dat kan geen kwaad." Bij de zender: "Eerst weghalen wat bevestigd is, met `if nummer in open`, want een bevestiging kan twee keer komen." `lijst.remove(x)` is nieuw; leg het in één zin uit.

## Begeleide inoefening en controle van begrip

Bij elke controle antwoordt iedereen tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Geen bevestiging voor pakketje 3: wat doet de zender? | C | voorkennis | L1.3 slide 8 herhalen |
| 2 | 8 | Wat ontbreekt in het startprotocol? | B (bevestigen en opnieuw sturen) | 3 | Slide 7 klik 2: wat weet de zender? |
| 3 | 11 | Pakketje 4 komt voor de tweede keer. Wat doet de ontvanger? | D (opnieuw bevestigen) | 1 | Slide 10, klik 6 tot 8 opnieuw |
| 4 | 14 | Hoeveel van de 20 komen goed aan op wisselvallig? | 20 van 20 | 1 | Kijk of de ontvanger een `return` heeft |
| 5 | 15 | Twee protocollen op "druk": welke kies je? | A (Q: even snel, zuiniger) | 2 | Vergelijk eerst goed aangekomen, dan het aantal berichten |
| 6a | 16 | Venster 3: mag de zender in één ronde vier pakketjes sturen? (ja of nee) | Nee | 1 | Zeg: venster is het grootste aantal pakketjes per ronde, hier drie |
| 6b | 16 | Time-out 3: de zender wacht één ronde zonder bevestiging. Stuurt hij nu opnieuw? (ja of nee) | Nee | 1 | Zeg: de zender wacht drie rondes, dan pas opnieuw sturen |

**Slide 12 tot en met 15, 8 minuten, opdracht 1.** Op slide 12 typ je de ontvanger voor en typt de klas mee (2 minuten). Op slide 13 zegt de klas de volgorde van de zender (weghalen, klaar-check, sturen) en typ je mee (3 minuten); los nu opstartproblemen op, zoals bestanden in verschillende mappen. Op slide 14 draait iedereen `test_alles` (controle 4), en op slide 15 volgt controle 5.

Wat foute antwoorden betekenen:

- Moment 2, A: denkt dat de nummers ontbreken, maar die staan er al. C: denkt dat sneller sturen helpt. D: vindt het kanaal te slecht, terwijl een protocol juist daartegen moet kunnen.
- Moment 3, A: negeert het dubbele pakketje, dan wacht de zender eeuwig. B: denkt dat het woord twee keer in het bericht komt. C: wil alles weggooien.
- Moment 4, 0 van 20 behalve op rustig: een functie geeft niets terug. `TypeError: 'NoneType' object is not iterable` betekent dat er een `return` mist.
- Moment 6a, ja: haalt venster en het aantal plekken in een rij door elkaar.
- Moment 6b, ja: ziet de time-out als een wachttijd van één ronde.
- Moment 5, B: denkt dat meer berichten betrouwbaarder is. C: kijkt alleen naar goed aangekomen. D: wil meer testen, maar het verschil is groot genoeg.

## Zelfstandig werken

**Slide 16, 15 minuten.** Begin pas als controle 4 en 5 goed gingen. Zo niet, doe opdracht 1c en 1d klassikaal en kort het zelfstandig werken in tot 10 minuten; opdracht 2d en 3 vervallen dan.

- Voor de timer start (1 minuut): zeg "Het aantal pakketjes per ronde heet het venster" en stel controle 6a en 6b.
- Wat: basis opdracht 2 en 3; verdieping opdracht 2 en 4. Klaar: opdracht 5.
- Hoe: in vaste tweetallen. De bestuurder typt, de navigator denkt mee; ze wisselen elke vijf minuten.
- Hulp: eerst je buur, dan de docent. De eerste twee minuten loop je alleen rond.
- Mijlpalen die je aftekent: **M1** wisselvallig 20 van 20, **M2** druk 20 van 20 met minder dan 40 berichten, **M3** ver weg 20 van 20 met minder dan 40 berichten.

| Opdracht | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- |
| 2a tot en met 2c | Venster toevoegen, tabel voor venster 1 tot en met 8 | in de les | in de les | 7 |
| 2d | Beste venster kiezen en uitleggen | in de les | in de les | 2 |
| 3 | Drie mislukte tests lezen | in de les | huiswerk | 4 |
| 4 | Time-out op "ver weg" (M3) | huiswerk | in de les | 10, thuis 12 |
| 5 | Eén instelling op alle kanalen, eigen kanaal | extra | huiswerk | 10 |

Vraag bij opdracht 2 "Wat is je volgende stap?" en bij 3 en 4 "Hoe controleer je dat?". Geef geen cijfer. **Huiswerk:** basis opdracht 4 (12 minuten); verdieping de rest van 4, opdracht 3 en 5 (20 minuten).

**Beoordeling, alleen als het practicum meetelt.** Op protocol.py en het werkblad:

| Onderdeel | Niveau 1 | Niveau 2 | Niveau 3 | Gewicht |
| --- | --- | --- | --- | --- |
| Betrouwbaar | rustig en wisselvallig 20 van 20 | ook druk 20 van 20 | alle vier de kanalen 20 van 20 | 40% |
| Zuinig | geen vergelijking met getallen | venster gekozen met de tabel | venster en time-out gekozen met getallen | 30% |
| Redeneren | benoemt geen fout | benoemt de fout uit de testregel | legt ook uit wat een te grote of te kleine instelling kost | 20% |
| Code leesbaar | namen en volgorde onduidelijk | duidelijke namen | duidelijke namen en korte opmerkingen | 10% |

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten; slide 18 sluit af.** Drie vragen op een briefje met naam:

1. Een test geeft "wisselvallig: goed aangekomen 0 van 20". Noem één ding dat in het protocol kan ontbreken. (doel 3; goed: bevestigingen, of opnieuw sturen)
2. Protocol P: 20 van 20, 51,0 berichten. Protocol Q: 20 van 20, 33,6 berichten, even snel. Welk kies je en waarom? (doel 2; goed: Q)
3. Wat snap je nog niet helemaal?

Noteer na de les per vraag het percentage goed. Antwoorden als "het kanaal is slecht" of "Python" laten zien dat iemand de testregel niet kan lezen; die leerling begint met opdracht 3.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over en gaat door naar L2.1.
- **Vwo, basis:** opdracht 2 en 3 in de les, opdracht 4 thuis.
- **Vwo, verdieping:** opdracht 2 en 4 in de les, opdracht 3 en 5 thuis. Ze ontdekken dat de beste time-out volgt uit hoe lang een pakketje en zijn bevestiging onderweg zijn.
- **Sneller klaar:** opdracht 5.
- **Meer steun nodig:** de code van opdracht 1 staat op het werkblad. Laat de leerling die overtypen en dan met 2a beginnen.

## Misconcepties

| Begrip | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- |
| Bevestiging | Bericht van de ontvanger dat een pakketje is aangekomen | `bevestigingen.append(nummer)` | Het pakketje zelf |
| Venster | Hoeveel pakketjes de zender per ronde mag sturen | Venster 4: hoogstens vier per ronde | Het aantal plekken in de rij van de router |
| Time-out | Hoeveel rondes de zender wacht voor hij opnieuw stuurt | Time-out 3 op "ver weg" | De duur van de hele test |

| Misconceptie | Herkennen | Herstellen |
| --- | --- | --- |
| Eén keer gelukt is goed | Stopt na één test | De test draait twintig keer; een protocol dat te vroeg klaar zegt, haalt 14 van 20 |
| Een dubbel pakketje kun je negeren | Controle 3, antwoord A | Slide 10, klik 6 tot 8: de eerste bevestiging was kwijt |
| Alleen nieuwe pakketjes bevestigen | 0 van 20 op wisselvallig | Opdracht 3a: de zender blijft wachten |
| Meer sturen is veiliger | Controle 5, antwoord B | Beide zijn 20 van 20, maar het kost 51 tegen 34 berichten |
| `remove` mag altijd | `ValueError: list.remove(x): x not in list` op "ver weg" | Eerst `if nummer in staat["open"]` |
| Een groter venster is altijd sneller | Kiest venster 8 | Vanaf venster 4 even snel, maar meer berichten |
| Een lange time-out is veilig | Kiest time-out 5 | Het kost rondes: 16,0 in plaats van 11,2 |

Alle misconcepties zijn hypotheses, niet gemeten in de klas.

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- In `materiaal/`: [kanaal.py](materiaal/kanaal.py) (de nabootsing, niet aanpassen) en [protocol.py](materiaal/protocol.py) (het beginbestand). Zet ze per leerling in dezelfde map. Python 3.11 of nieuwer, in elke editor.
- Per tweetal: een dobbelsteen, zes strookjes (0 Yara, 1 kom, 2 vanavond, 3 om, 4 zeven, 5 uur) en twee lege strookjes. Wisbordjes en briefjes voor het exit-ticket.
- De kanalen: **rustig** (niets kwijt), **wisselvallig** (30% van de pakketjes en bevestigingen kwijt), **druk** (20% kwijt, hoogstens vier pakketjes per ronde), **ver weg** (20% kwijt, en alles doet er een ronde langer over).
- Een test gebruikt vaste dobbelzaden 1 tot en met 20, dus hetzelfde protocol geeft dezelfde getallen. Een andere goede oplossing mag een paar tienden afwijken.
- Het model is sterk vereenvoudigd: vaste rondes, vast verlies, geen echte tijd. TCP doet hetzelfde, maar met een venster dat groeit en krimpt.
- Slide 7 en 10 zijn klikbaar; terugklikken werkt.
