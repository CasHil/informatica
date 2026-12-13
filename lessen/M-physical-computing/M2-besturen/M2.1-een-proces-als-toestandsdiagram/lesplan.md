# Lesplan M2.1: Een proces als toestandsdiagram

| | |
| --- | --- |
| **Code** | M2.1 |
| **Domein** | M Physical computing, subdomein M2 Besturen |
| **Eindtermen** | M2 (een proces beschrijven als toestandsdiagram en daaruit een besturing maken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M1.4 Meten is niet weten: ruis en ijken |
| **Volgende les** | M2.2 De regelkring |
| **Voorkennis** | toestanden en een overgangstabel (B3.1, B3.4); `while True`, `if`, `elif`, `sleep` en `display.show` (M1.1); `for` (D1.8) voor opdracht 5 |

M1.1 liet `was_pressed()` alleen aan vwo zien: leg het op slide 10 voor iedereen uit. In B3.4 betekent een ontbrekende pijl "afgewezen", hier "blijf waar je bent"; zeg dat bij slide 7. M2.3 beantwoordt de vraag hoe je het trappenhuislicht zonder lange `sleep` programmeert: stel die vraag na opdracht 1, zonder het antwoord.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. in de beschrijving van een proces de toestanden, gebeurtenissen en acties **aanwijzen** en er een toestandsdiagram of tabel van maken met hoogstens vijf toestanden (toepassen). Je laat het zien met de tabellen van opdracht 1 en 2.
2. met een toestandsdiagram **voorspellen** in welke toestand het systeem eindigt na een reeks gebeurtenissen (toepassen). Je laat het zien op het wisbordje bij moment 3.
3. een toestandsdiagram **omzetten** in MicroPython: een variabele `toestand`, een `elif` per toestand, en per pijl een `if` (knop) of een `sleep` (tijd) (toepassen). Je laat het zien door aan te wijzen welke regels bij een cirkel en welke bij een pijl horen.

De doelen komen pas op slide 6: de klas ziet eerst dat dezelfde lichten een ander antwoord op de knop geven.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het draaihek, een mondelinge vraag over `sleep` | Schrijft een letter op |
| 0:03 | Overzicht | 3 | Wat de unit oplevert | Luistert |
| 0:04 | Ontdekken | 4 en 5 | Speelt het voetgangerslicht af, laat elke stap voorspellen | Voorspelt, legt uit waarom de knop soms niets doet |
| 0:13 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: het diagram | 7 en 8 | Bouwt het diagram op, twee wisbordvragen | Zegt voor wat in de cirkel en op de pijl staat |
| 0:19 | Uitleg: volgen | 9 | Wisbordvraag: een reeks volgen | Schrijft op |
| 0:21 | Voordoen: de code | 10 en 11 | Zet het diagram om in code, denkt hardop | Zegt mee wat elke regel doet |
| 0:28 | Controle | 12 en 13 | Twee wisbordvragen over de code | Schrijft op |
| 0:30 | Begeleide inoefening | 14 | Trappenhuislicht: ik doe, wij doen, jij doet | Werkblad opdracht 1 |
| 0:35 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is de code op slide 10 en 11: 7 minuten, en de laatste 3 zegt de klas zelf voor.

> **Loopt de les uit?** Sla slide 9 over. Opdracht 3 wordt dan huiswerk. Sla moment 1, 4, 5 en 6 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Het draaihek uit B3.1 is dicht. Munt, duw, munt: hoe staat het hek? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (open).
- B (dicht): de leerling rekent niet door of vergeet de laatste munt.
- C: de leerling noemt de toestanden onderweg, niet de laatste.
- D (dat weet je niet): de leerling ziet niet dat het hek zijn toestand onthoudt.

Daarna mondeling: "Wat doet `sleep(2000)`?" Twee seconden wachten. Wie "twee milliseconden" zegt, kent de eenheid nog niet; dat speelt bij de tijden in de code.

**Slide 3, 1 minuut.** Lees de lessen van de unit voor: toestanden, de regelkring, op tijd reageren, het practicum en de eindopdracht. Vwo heeft daarna nog soepel regelen en meer dingen tegelijk.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 en 5 | Dezelfde lichten, een ander antwoord: het systeem onthoudt een toestand | Tekenen, code |
| 1 | 7 | De actie hoort bij de toestand, de gebeurtenis (knop, sensor, tijd) bij de pijl | Twee sensoren tegelijk |
| 2 | 9 | Het diagram volgen: geen pijl betekent dat er niets gebeurt | Code |
| 3 | 10 en 11 | Elke cirkel is een `elif`, elke pijl een `if` of een `sleep` | Een dictionary, wachten zonder `sleep` |

**Slides 4 en 5, 9 minuten.** Zeg tot slide 5 niets over toestanden. Vraag vóór elke klik: "Wat gebeurt er? Schrijf het op."

1. Klik 1 en 2 (knop na 3 s, 2 s later): oranje, daarna voetganger groen. Dat voorspellen ze meestal goed.
2. Klik 3 (knop na 7 s, tijdens het oversteken): er gebeurt niets. Vraag: "Waarom niet?"
3. Klik 4 en 5 (auto groen na 10 s, knop na 11 s): weer niets, terwijl het licht groen is.
4. Klik 6 en 7 (na 14 s niets te zien, knop na 15 s): nu wel oranje. Vraag: "Bij 11 en 15 seconden stonden de lichten hetzelfde. Waarom reageert de knop anders?"
5. Slide 5: het antwoord is een toestand die je niet ziet.

Zeg erbij dat een echt voetgangerslicht langere tijden heeft. Helpende vragen: "Wat weet het systeem wat jij niet ziet?" en "Wat moet het onthouden?"

**Slide 7, 3 minuten.** Bouw het diagram in vijf klikken op: de toestanden, de acties, de pijlen, het beginpijltje en de knop die alleen bij groen een pijl heeft. Zeg bij klik 5: "Geen pijl betekent hier: blijf waar je bent. In B3.4 betekende het: afgewezen."

**Verbinding:** op slide 10 en 11 wijst een leerling bij elke regel code de cirkel of pijl van slide 7 aan.

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** De code van de eerste twee toestanden, één klik per denkstap. Haakt een leerling af, ga dan terug naar slide 7 en laat de cirkel of pijl aanwijzen.

| Klik | Wat je zegt |
| --- | --- |
| 1 (regel 1 en 2) | "Het systeem onthoudt een toestand. Dat wordt een variabele, `toestand`, en die begint op groen. De lus stopt nooit." |
| 2 (regel 3 tot en met 6) | "Ben ik in groen? Dan laat ik G zien: de actie. Dan de pijl: is de knop ingedrukt? Dan wordt de toestand oranje. Een pijl met een knop is een `if`." |
| 3 (regel 7 tot en met 10) | "Oranje: actie O. Deze pijl is tijd: twee seconden wachten, dan oversteken. Een pijl met tijd is een `sleep`." |

Zeg erbij: "`was_pressed()` is waar als de knop is ingedrukt sinds de vorige keer dat je het vroeg." En: "Tijdens `sleep` luistert het programma niet naar de knop. Hier is dat goed, want de knop doet in oranje niets."

**Slide 11, 3 minuten.** De klas zegt voor wat elke regel doet, vóór jij het zegt.

1. Klik 1 (regel 11 tot en met 14): oversteken, hetzelfde patroon. Actie V, vijf seconden wachten, dan herstel.
2. Klik 2 (regel 15 tot en met 19): herstel. Actie G, vier seconden wachten. Zeg bij regel 18: "Drukt iemand tijdens die vier seconden op de knop, dan onthoudt de micro:bit dat. Regel 18 gooit die druk weg, want in herstel doet de knop niets."
3. Klik 3 (regel 20): een korte pauze per ronde.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Wat staat in een cirkel, en wat op een pijl? | B | 1 | Slide 7, klik 3: wijs elk onderdeel aan |
| 2 | 8 | Mondeling: het autolicht staat op groen. Weet je dan zeker in welke toestand het systeem zit, ja of nee? | Nee | 1 | "Het kan groen of herstel zijn: het licht is de actie, niet de toestand" |
| 3 | 9 | Begin in groen: knop, knop, 2 s, 5 s. Waar eindig je? | C (herstel) | 2 | Nog een reeks: knop, 2 s, knop, 5 s, 4 s, knop (oranje) |
| 4 | 12 | Je voegt knipperen toe. Wat verander je? | A | 3 | Schrijf de nieuwe tak samen op het bord |
| 5 | 13 | Regel 18 staat er niet. Wat gaat er mis? | B | 3 | Slide 11, klik 2, met de druk na 11 s erbij |
| 6 | 14 | In knipperen druk je op de knop. Welke toestand volgt? | aan | 1, 2 | Opdracht 1 nog eens samen |

Wat een fout antwoord betekent:

- Moment 1, A: omgedraaid. D: de leerling denkt dat tijd in de cirkel hoort; "na 2 s" is een gebeurtenis.
- Moment 2, Ja: de leerling denkt dat de toestand hetzelfde is als het licht dat je ziet.
- Moment 3, A: de tweede knop telt als stap, maar bij oranje staat geen pijl voor de knop. B: de 5 s vergeten. D: al terug naar groen (dat kost nog 4 s).
- Moment 4, B: de oude pijl niet aangepast, dus knipperen komt nooit aan de beurt. C: een eigen lus per toestand.
- Moment 5, A: de leerling ziet niet dat `was_pressed()` onthoudt.
- Moment 6, "uit": de leerling denkt dat de knop de lamp uitzet. Lees de beschrijving nog eens.

**Slide 14, 5 minuten: werkblad opdracht 1.**

1. Jij doet rij 1 hardop: "De lamp is uit. Er komt een knop. Dan wordt het aan."
2. Wij doen rij 2: de klas zegt voor, jij schrijft; klik 1 toont het antwoord. Vraag bij aarzeling: "Wat laat de lamp van toestand veranderen?"
3. Moment 6 op het wisbordje. Daarna tonen klik 2 en 3 de laatste twee rijen.

Zeg daarna: "Dit diagram klopt, maar met `sleep(25000)` lukt de code niet. Waarom niet? Onthoud die vraag." Het antwoord komt in M2.3.

## Zelfstandig werken

**Slide 15, 11 minuten.** Begin pas als moment 4 tot en met 6 goed gingen. Anders doe je opdracht 1 eerst nog eens samen.

Havo maakt opdracht 2a, 2b en 3a, vwo opdracht 2a tot en met 2d. Wie opdracht 1 lastig vond, begint met jou. De eerste twee minuten werkt iedereen zonder hulp. Wie klaar is, begint aan opdracht 4; laat de computer pas dan opstarten.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Het trappenhuislicht | 5 | samen | samen |
| 2a, 2b | vastzetting | De slagboom in een tabel | 6 | in de les | in de les |
| 2c, 2d | verdieping | De slagboom veilig maken | 3 | extra | in de les |
| 3 | verdieping | Van code naar diagram (b: vwo) | 5 | in de les | huiswerk |
| 4 | verdieping | `oversteek.py` starten en aanpassen | 15 | huiswerk | huiswerk |
| 5 | synthese | Een toestand knipperen toevoegen | 15 | extra | huiswerk |

Huiswerk: havo opdracht 4 (ongeveer 15 minuten, computer nodig); vwo opdracht 3, 4 en 5 (ongeveer 40 minuten). Vraag tijdens het rondlopen "Hoe controleer je dat?" (loop je tabel na met een reeks gebeurtenissen) of "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Wat is het verschil tussen een toestand en een gebeurtenis? (doel 1)
2. Het systeem zit in "oversteken" en iemand drukt op de knop. Wat gebeurt er? (doel 2; niets, er staat geen pijl)
3. Hoe wordt een toestand in code een tak? (doel 3; `elif toestand == "naam":` met de actie, en per pijl een `if` of `sleep`)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Is vraag 3 onder de 80%, laat dan aan het begin van M2.2 op het bord zien welke regel bij één cirkel en één pijl hoort. Is vraag 1 of 2 onder de 80%, laat een leerling in M2.2 eerst een nieuwe reeks gebeurtenissen volgen.

**Slide 17.** Vooruitblik: het voetgangerslicht beslist op een knop en op tijd. Een verwarming moet beslissen op een meting die steeds verandert. Dat is M2.2.

## Differentiatie havo/vwo

- **Havo:** opdracht 2a, 2b en 3a in de les. Tekenen mag, de tabel is genoeg. Code lezen en aanpassen (opdracht 4) is huiswerk.
- **Vwo:** opdracht 2c en 2d in de les: de slagboom mag niet op een auto sluiten, dus er komen pijlen bij vanuit "wachten" en "sluiten". Opdracht 3 en 5 thuis. Wie klaar is, schrijft het voetgangerslicht om naar een dictionary met een overgangstabel, zoals in B3.4.
- **Sneller klaar:** opdracht 4 of 5 in de les, op een micro:bit als die er is.
- **Meer steun nodig:** opdracht 1 nog eens, met slide 7 op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Toestand | toestand | Waar het systeem zit, met de actie die het daar doet | "Herstel": licht groen, de knop doet niets | Het licht dat je ziet |
| Gebeurtenis | gebeurtenis | Wat het systeem naar een andere toestand brengt | Een knop, of "na 2 s" | De lamp die aangaat |
| Actie | actie | Wat het systeem doet zolang het in een toestand zit | `display.show("G")` in groen | De pijl naar de volgende toestand |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een toestand is wat je ziet | Moment 2, Ja | Eerst voorspellen, pas daarna het woord toestand | Slide 4, klik 5 en 7: dezelfde lichten, een ander antwoord | hypothese |
| Een ontbrekende pijl is een fout | De leerling tekent een pijl "knop, niets" | Zeg bij slide 7 dat het anders is dan in B3.4 | Geen pijl: het systeem blijft waar het is | hypothese |
| De actie hoort bij de pijl | "Lamp aan" op een pijl | Zeg steeds: actie in de cirkel, gebeurtenis op de pijl | Slide 7, klik 2 | hypothese |
| Tijd is geen gebeurtenis | Moment 1, D | Noem "na 2 s" als voorbeeld van een pijl | Na 2 s verandert er iets, dus het is een pijl | hypothese |
| `was_pressed()` kijkt alleen naar nu | Moment 5, A | Leg `was_pressed()` uit op slide 10 | Opdracht 4c: zonder regel 18 wordt het te vroeg oranje | hypothese |
| Elke toestand heeft een eigen lus | Moment 4, C | Slide 10: één lus, één variabele | Een tak per toestand, in één lus | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Bestanden bij deze les: `sim_microbit.py` (gelijk aan dat van M1.1) en `oversteek.py` (het voetgangerslicht, opdracht 4 en 5). Zet ze in één map; ze werken met Python 3.11 of nieuwer, ook in Thonny. De knop wordt in de simulatie na 3, 7, 11 en 15 seconden ingedrukt. Op een echte micro:bit kopieer je het programma vanaf `toestand = "groen"` en druk je zelf op knop A.
- Slide 4 en 7 zijn klikgestuurd. Bedien ze in het venster dat de klas ziet.
- `display.show` met één teken toont dat teken meteen; daarom één letter per licht (bron: BBC micro:bit MicroPython docs, Display, https://microbit-micropython.readthedocs.io/en/v2-docs/display.html, geraadpleegd 2026-12-07). `button_a.was_pressed()` is waar als de knop is ingedrukt sinds de vorige aanroep, en zet zich daarna terug (bron: BBC micro:bit MicroPython docs, Buttons, https://microbit-micropython.readthedocs.io/en/v2-docs/button.html, geraadpleegd 2026-12-07). De simulatie doet hetzelfde.
- Computers met Python (voor opdracht 4 en 5).
