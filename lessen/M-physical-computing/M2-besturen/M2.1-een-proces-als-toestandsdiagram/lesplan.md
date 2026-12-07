# Lesplan M2.1: Een proces als toestandsdiagram

| | |
| --- | --- |
| **Code** | M2.1 |
| **Domein** | M Physical computing, subdomein M2 Ontwikkeling |
| **Eindtermen** | M2 (fysieke systemen en processen modelleren met het oog op realtime besturing en daarmee een systeem bouwen), M1 (sensoren en actuatoren functioneel beschrijven: de knop als sensor, de lichten als actuator) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M1.4 Meten is niet weten: ruis en ijken |
| **Volgende les** | M2.2 Meten, beslissen, bijsturen: de regelkring |
| **Voorkennis** | toestand, overgang en overgangstabel (B3.1, B3.2); een automaat omzetten in een programma (B3.4); `if`, `elif` en `while True` (D1.5, D1.6, D1.7); een knop en het display op de micro:bit, `sleep` (M1.1); een actuator aansturen (M1.3, alleen opdracht 4 met echte lampjes) |

**Overdracht uit de lessen ervoor (nagelopen in hun lesplannen).**

- M1.1: de nagebootste micro:bit `sim_microbit.py` (de kopie hier is gelijk aan die van M1.1), `sleep`, `display.show` en `while True`. Let op: M1.1 laat `is_pressed` voor iedereen zien, maar `was_pressed` alleen in opdracht 5, en die is voor het vwo (havo slaat hem over). Ik leg `was_pressed()` daarom bij slide 9 voor iedereen uit. M1.1 toont `display.show(Image.HAPPY)`; hier toont `display.show("G")` één letter, wat ik hardop zeg.
- M1.3: een actuator aansturen met een pin. In deze les staan de lichten als letter op de display (G, O of V); met echte ledlampjes vervang je `display.show("G")` door pinopdrachten zoals in M1.3.
- M1.4: deze les gebruikt niets uit M1.4 (ruis, ijken). De vooruitblik van M1.4 (een voetgangerslicht reageert niet altijd hetzelfde op dezelfde knop) is precies de ontdekking van slide 3. Een toestandsdiagram met een meting erin volgt in M2.2.
- B3: B3.4 laat een automaat met een overgangstabel zien en zegt dat een ontbrekende pijl "afgewezen" betekent. In deze les betekent een ontbrekende pijl "blijf waar je bent", omdat een besturing geen woord accepteert of afwijst. Ik zeg dat hardop bij slide 6 (klik 5).
- Door M2.1 aan M2.2: M2.2 gaat ervan uit dat de leerling toestand, gebeurtenis en actie kent, en zegt zelf dat een regelaar geen variabele `toestand` nodig heeft. Door M2.1 aan M2.3: M2.3 (slide 10 en 11) beantwoordt de vraag uit opdracht 1 van deze les, hoe je het trappenhuislicht programmeert zonder een lange `sleep`: je kijkt op de klok met `running_time()`. Ik zeg dat bij het slot van opdracht 1 alleen als vraag, zonder het antwoord.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in de beschrijving van een proces de toestanden, gebeurtenissen en acties aanwijzen en er een toestandsdiagram (of de bijbehorende tabel) van maken met hoogstens vijf toestanden;
2. met een toestandsdiagram voorspellen in welke toestand het systeem eindigt na een rij gebeurtenissen;
3. een toestandsdiagram omzetten in MicroPython: een variabele `toestand`, een `elif` per toestand, en per pijl een `if` (knop) of een `sleep` (tijd).

Waarom dit ertoe doet: een systeem dat een proces bestuurt, moet weten waar het in het proces zit. Met een diagram bedenk je dat voordat je code schrijft, en kun je het met een klasgenoot of opdrachtgever controleren. Het is de eerste stap naar het practicum (M2.4 en M2.5).

De doelen komen op slide 5, na de ontdekking. Dat is een bewuste keuze: de leerlingen voelen eerst het probleem (dezelfde lichten, een ander antwoord), daarna geef ik het een naam en zeg ik wat ze ermee gaan kunnen.

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 4 | Voorkennis activeren | 2 | Ophaalvraag over het draaihek, wisbordjes | Schrijft een letter, steekt op |
| 0:04 | 9 | Ontdekken | 3, 4 | Speelt het voetgangerslicht af, vraagt bij elke gebeurtenis om een voorspelling, geeft de naam toestand | Voorspelt, zegt waarom de knop soms niets doet |
| 0:13 | 1 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | 5 | Uitleg stap 1 (diagram) | 6, 7 | Bouwt het diagram in vijf lagen op, controle 1 | Zegt voor wat in de cirkel en op de pijl staat |
| 0:19 | 2 | Uitleg stap 2 (volgen) | 8 | Controle 2: een reeks gebeurtenissen volgen | Schrijft, steekt op |
| 0:21 | 7 | Uitleg stap 3 (code) en voordoen | 9, 10 | Zet het diagram om in code, denkt hardop | Zegt mee wat elke regel doet |
| 0:28 | 2 | Controle 3 en 4 | 11, 12 | Wisbordvragen over de code | Schrijft, steekt op |
| 0:30 | 5 | Begeleide inoefening | 13 | Trappenhuislicht: ik doe, wij doen, jij doet | Werkblad opdracht 1 |
| 0:35 | 11 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad opdracht 2 en 3 |
| 0:46 | 4 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 4 + 9 + 1 + 5 + 2 + 7 + 2 + 5 + 11 + 4 = 50 minuten.

Loopt de les uit: sla controle 2 (slide 8) over en kort het zelfstandig werken in tot opdracht 2 (opdracht 3 wordt huiswerk). Controle 1, 3, 4 en 5 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit B3.1: het draaihek is dicht, munt, duw, munt. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (open). Dicht, munt: open. Open, duw: dicht. Dicht, munt: open.
- B (dicht): de leerling rekent niet door of vergeet de laatste munt.
- C (eerst open, dan dicht): de leerling noemt de toestanden die hij onderweg tegenkwam in plaats van de toestand na de laatste invoer.
- D (dat weet je niet): de leerling ziet niet dat het hek zijn toestand onthoudt.
- Brugzin: "Een draaihek is een machine met een toestand. Vandaag bouwen we er zelf een voor een straat."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Dezelfde lichten, een ander antwoord: het systeem onthoudt een toestand (zelf ontdekt) | Geen tekenen, geen code |
| 1 | 6 | Acties horen bij een toestand, gebeurtenissen (knop, sensor, tijd) staan op de pijl | Geen acties op een pijl, geen twee sensoren tegelijk |
| 2 | 8 | Het diagram volgen: een ontbrekende pijl betekent dat er niets gebeurt | Nog geen code |
| 3 | 9, 10 | Elke cirkel is een `elif`, elke pijl een `if` of `sleep` | Geen dictionary (vwo, opdracht 5), geen wachten zonder `sleep` |

**Ontdekken (slide 3 en 4, 9 minuten).** Het voetgangerslicht met één knop speelt in acht stappen af. Voor elke klik zeg ik: "Wat gebeurt er? Schrijf het op het wisbordje."

1. Klik 1 (3 s, knop): oranje. Klik 2 (2 seconden voorbij): auto rood, voetganger groen. Dat voorspellen ze meestal goed.
2. Klik 3 (7 s, knop tijdens het oversteken): voorspellen. Niets. Ik vraag: "Waarom niet?" Verwacht: "dan staat het al op voetganger".
3. Klik 4 (10 s, 5 s voorbij): auto groen. Klik 5 (11 s, knop): voorspellen. Niets, terwijl het licht groen is.
4. Klik 6 (14 s, 4 s voorbij): er verandert niets te zien. Klik 7 (15 s, knop): oranje. "Bij 11 s en 15 s stond het licht hetzelfde. Waarom reageert de knop anders?"
5. Slide 4: het antwoord is een toestand die je niet ziet. Ik geef het woord, ze kennen het uit B3.1.

Ik zeg tot slide 4 niets over toestanden. Vragen die helpen: "Wat weet het systeem wat jij niet ziet?", "Wat moet het onthouden?"

## Voordoen (hardop denken)

**Slide 9, 4 minuten.** De code van de eerste twee cirkels. Eén klik per denkstap.

| Klik | Wat ik zeg |
| --- | --- |
| 1 (regel 1 en 2) | "Het systeem onthoudt een toestand. Dat wordt een variabele, `toestand`, en die begint op groen. De lus blijft eeuwig draaien: een systeem dat een proces bewaakt, stopt niet." |
| 2 (regel 3 tot en met 6) | "Ben ik in groen? Dan laat ik G zien: dat is de actie van de cirkel. En dan kijk ik naar de pijl: is de knop ingedrukt? Dan wordt de toestand oranje. De pijl is een `if`." |
| 3 (regel 7 tot en met 10) | "Oranje: actie O. De pijl is nu geen knop maar tijd: twee seconden wachten, dan naar oversteken. Een pijl met tijd is een `sleep`." |

Ik zeg erbij dat `sleep` een vereenvoudiging is: tijdens `sleep` luistert het programma niet naar de knop, en dat is hier precies goed, want de knop doet in oranje niets. Ik zeg ook dat `was_pressed()` True geeft als de knop is ingedrukt sinds de vorige keer dat je het vroeg.

**Slide 10, 3 minuten (wij doen).** De klas zegt voor wat elke regel doet voor ik het zeg.

- Klik 1 (regel 11 tot en met 14): "Oversteken, hetzelfde patroon: actie V, vijf seconden wachten, dan herstel."
- Klik 2 (regel 15 tot en met 19): "Herstel: actie G, vier seconden wachten. Regel 18 is nieuw: als iemand tijdens het wachten op de knop drukt, onthoudt de micro:bit dat. Zonder regel 18 zou de knop van seconde 11 in groen meteen oranje maken. Regel 18 gooit die oude druk weg."
- Klik 3 (regel 20): een korte pauze per ronde, zodat de lus niet voluit draait.

Dit is het ene lastige punt van de les. Het hoort bij de omzetting: "de knop doet in deze toestand niets" betekent in code dat je de knop leeg moet lezen.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Wat staat in een cirkel en wat op een pijl? | B (pijl: gebeurtenis, cirkel: toestand met acties) | 1 | Slide 6 klik 3 nog eens, wijs per onderdeel aan |
| 2 | 8 | Begin in groen: knop, knop, 2 s, 5 s. Waar eindig je? | C (herstel) | 2 | Nog een reeks op het bord: knop, 2 s, knop, 5 s, 4 s, knop (antwoord: oranje) |
| 3 | 11 | Je voegt "knipperen" toe tussen oversteken en herstel. Wat verander je? | A (een elif-tak, en na oversteken ga je naar knipperen) | 3 | Samen op het bord de nieuwe tak schrijven |
| 4 | 12 | Regel 18 staat er niet. Wat gaat er mis? | B (na herstel wordt het meteen weer oranje) | 3 | Klik 2 van slide 10 nog eens, nu met het moment van de druk (11 s) erbij |
| 5 | 13 | In knipperen komt een knop: naar welke toestand? | aan | 1 en 2 | Werkblad opdracht 1 nog eens samen |

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling draait het om. D: hij ziet tijd als iets wat in de cirkel hoort; "na 2 s" is een gebeurtenis, dus een pijl.
- Moment 2, A: de leerling telt de tweede knop als stap vooruit; bij oranje staat geen pijl voor de knop. B: hij vergeet de 5 s. D: hij springt al terug (dat kost nog 4 s).
- Moment 3, B: de leerling vergeet dat de oude pijl (regel 14) moet veranderen; dan komt knipperen nooit aan de beurt. C: hij denkt dat elke toestand een eigen lus nodig heeft. D: hij ziet code als iets na het tekenen.
- Moment 4, A: de leerling ziet niet dat `was_pressed` een geheugen heeft. C en D: hij denkt dat elke codefout een ramp is.
- Moment 5: het antwoord "uit" betekent dat de leerling denkt dat de knop de lamp uitzet; lees de beschrijving nog eens.

**Begeleide inoefening (slide 13, 5 minuten), werkblad opdracht 1.** Het trappenhuislicht: lamp uit, knop geeft 25 seconden aan, daarna 5 seconden knipperen, dan uit; een knop terwijl het knippert geeft weer 25 seconden aan.

- Ik doe: rij 1 (uit, lamp uit, knop, aan) hardop: "Begin: de lamp is uit. Daar is een knop. Dan wordt het aan."
- Wij doen: rij 2 (aan, 25 s, knipperen). De klas zegt voor, ik schrijf, klik 1 toont het antwoord.
- Jij doet: controle 5 op het wisbordje: "Je zit in knipperen en de knop wordt ingedrukt. Naar welke toestand?" Daarna klik 2 en 3 voor de laatste twee rijen.

Bewust niet erbij: hoe je dit diagram met `sleep` programmeert. Een `sleep` van 25 seconden maakt het programma doof voor de knop. Ik zeg: "Dit diagram klopt, maar met `sleep` lukt de code niet. Waarom? Houd die vraag vast."

## Zelfstandig werken

**Slide 14, 11 minuten.** Alleen starten als controle 3 tot en met 5 goed gingen. Anders eerst opdracht 1 nog eens klassikaal en de tijd inkorten.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2a, 2b | De slagboom: toestanden en pijlen in een tabel | 6 | in de les | in de les |
| 2c, 2d | De slagboom veilig maken met twee extra pijlen | 3 | extra | in de les |
| 3a | Van code naar diagram: het alarm | 5 | in de les | huiswerk (samen met 3b) |
| 4 | `oversteek.py` draaien, voorspellen en aanpassen | 15, met computer | huiswerk (klaar? in de les) | huiswerk |
| 5 | Een toestand "knipperen" toevoegen | 15, met computer | extra | huiswerk |

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Computers gaan pas aan bij wie klaar is met opdracht 2 en 3: opstarten kost al snel twee minuten.

**Huiswerk.** Havo: opdracht 4, ongeveer 15 minuten (computer nodig). Vwo: opdracht 3a en 3b (ongeveer 8 minuten), 4 en 5 (ongeveer 30 minuten, computer nodig), samen ongeveer 40 minuten. Havo in de les: 2a, 2b en 3a is 6 plus 5 is 11 minuten; vwo in de les: 2a, 2b, 2c en 2d is 9 minuten, met 2 minuten speling voor opstarten.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat is het verschil tussen een toestand en een gebeurtenis? (doel 1)
2. Een systeem zit in "oversteken". Er komt een knop. Wat gebeurt er? (doel 2; antwoord: niets, er staat geen pijl)
3. Hoe wordt een toestand in code een tak? (doel 3; antwoord: `elif toestand == "naam"`, met de actie, en daarin een `if` of `sleep` per pijl die `toestand` verandert)

Na de les sorteer ik de briefjes op vraag 3. Slide 16 is de vooruitblik: het voetgangerslicht beslist op een knop en op tijd, maar een verwarming moet beslissen op een meting die steeds verandert. Dat is M2.2.

## Differentiatie havo/vwo

- **Havo:** opdracht 2a en 2b en 3a in de les, met de tabel (toestand, actie, gebeurtenis, volgende). Tekenen mag, de tabel is verplicht. Code lezen en aanpassen (opdracht 4) als huiswerk.
- **Vwo:** 3a gaat naar huiswerk om tijd te maken voor opdracht 2c en 2d: de slagboom moet veilig zijn (hij sluit niet op een auto), dus er komen pijlen bij vanuit de wachttoestand en vanuit sluiten. Opdracht 5: een toestand toevoegen, met `for` voor het knipperen. Wie klaar is, schrijft het voetgangerslicht om naar een dictionary met een overgangstabel zoals in B3.4 (extra, niet beschreven op het werkblad).
- **Sneller klaar (beide):** opdracht 4 of 5 in de les, op de micro:bit als er een staat.
- **Meer steun nodig:** opdracht 1, met de slide 6 op het bord naast het werkblad.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een toestand is wat je ziet (de lichten) | Antwoord "het licht is dezelfde, dus dezelfde reactie" bij slide 3 | Slide 3, klik 5 en 7: dezelfde lichten, een ander antwoord |
| Een ontbrekende pijl betekent een fout | Leerling tekent een pijl "knop, niets" op zichzelf | Slide 6, klik 5: geen pijl betekent dat het systeem blijft waar het is |
| De actie hoort bij de pijl | Leerling schrijft "lamp aan" op de pijl | Slide 6, klik 2: de actie hoort bij de cirkel, zolang je erin zit |
| Tijd is geen gebeurtenis | Antwoord D bij controle 1 | "Na 2 s" staat op een pijl: er verandert iets en het systeem gaat verder |
| `was_pressed()` kijkt alleen naar nu | Antwoord A bij controle 4 | Het logboek van `oversteek.py` zonder regel 18 (zie antwoorden, opdracht 4b) |
| Elke toestand heeft zijn eigen lus | Antwoord C bij controle 3 | Slide 9: één lus, één variabele, een tak per toestand |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- M2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- `materiaal/`: `sim_microbit.py` (kopie van M1.1, de nagebootste micro:bit) en `oversteek.py` (het voetgangerslicht, opdracht 4 en 5). Zet beide in één map; `python3 oversteek.py` werkt op elke computer met Python 3.11 of nieuwer, ook in Thonny. De nagebootste knop wordt na 3, 7, 11 en 15 seconden ingedrukt. Elke run geeft dezelfde regels (de tijden wijken een paar milliseconden af van de hele seconden door de pauze van 20 ms in de lus). Op een echte micro:bit kopieer je het programma vanaf `toestand = "groen"`, en drukt de leerling zelf op knop A.
- Er staan geen foutmeldingen op de slides, dus er is geen verschil met oudere Python-versies.
- nakijken: `display.show("G")` met één teken toont dat teken direct en blokkeert niet; bij een tekst van meer tekens toont de micro:bit ze achter elkaar met een pauze. Daarom gebruik ik één letter (microbit-micropython.readthedocs.io, pagina "Display").
- nakijken: `button_a.was_pressed()` geeft True als de knop is ingedrukt sinds het starten of sinds de vorige aanroep, en zet daarna terug op False (zelfde documentatie, pagina "Buttons"). Het gedrag in `sim_microbit.py` is hetzelfde nagebouwd.
- De tijden (2, 5 en 4 seconden, 25 en 5 seconden) zijn kort gekozen zodat de les doorgaat; een echt voetgangerslicht heeft langere tijden. Dat zeg ik hardop bij slide 3.
- Slide 3 en 6 zijn click-driven (het beeld hangt van het kliknummer af); bedien ze in het venster dat de klas ziet.
