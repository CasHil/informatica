# Lesplan M2.4: Practicum, het proces modelleren en de opstelling bouwen

| | |
| --- | --- |
| **Code** | M2.4 |
| **Domein** | M Physical computing, subdomein M2 Besturen |
| **Eindtermen** | M2 (fysieke systemen en processen modelleren met het oog op realtime besturing en een systeem bouwen dat ze bewaakt en bestuurt), M1 (sensoren en actuatoren functioneel beschrijven), A1 (ontwerpen en ontwikkelen: eisen opstellen), A3 (samenwerken: taken verdelen en afspraken maken) |
| **Niveau** | havo en vwo, met eigen eisen bij het proces |
| **Duur** | 50 minuten; les 1 van een practicum van drie lessen (M2.4 tot en met M2.6) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.3 Op tijd reageren |
| **Volgende les** | M2.5 Practicum: de besturing programmeren en testen |
| **Voorkennis** | de regelkring: sensor, regelaar, actuator, proces (M2.2); een toestandsdiagram met overgangen en voorwaarden (M2.1); ijken met twee metingen en het gemiddelde tegen ruis (M1.4); deadline, reactietijd en de grootste sleep (M2.3); een sensor als getal en een actuator via een pin (M1.2, M1.3) |

**Overdracht van de lessen ervoor.** M1.4 gaf ijken met twee ijkpunten (`graden = (ruw - 140) * 40 / 128`, dus met een nulpunt van 140) en het gemiddelde tegen ruis. M2.1 gaf het toestandsdiagram met toestanden, gebeurtenissen en acties, en de code met `toestand`, `elif` en `if`. M2.2 gaf de regelkring (sensor, regelaar met doel, actuator, proces), de aan/uit-regeling en de regel `regel(temperatuur)` met 1 of 0; een verstoring is daar het koude buiten. M2.3 gaf de deadline, de reactietijd en de formule "ronde plus actuator is hoogstens de deadline"; elk tweetal past die formule hier toe bij stap 2c. De exit-tickets van M2.3 beloven: wie vraag 1 miste (de slechtste reactietijd), rekent in deze les nog eens een slechtste geval uit. Ik loop daarom bij stap 2c eerst langs de tweetallen met die fout. M2.3 liet ook `running_time()` zien; hier is dat nog niet nodig.

**Wat anders is dan in M1.4.** De nagebootste sensor van dit practicum heeft geen nulpunt (kamer: 20 per graad, plantenbak: 10 per procent, allebei vanaf 0). Daarom is delen genoeg. Stap 3c van het werkblad laat de leerling dat nagaan met een vraag naar het nulpunt, zodat de link met M1.4 (waar `- 140` bij hoorde) klopt.

**De nagebootste micro:bit.** `materiaal/sim_microbit.py` is de kopie van de versie van M1.1 (het standaardbestand van thema M, dezelfde als in M2.3). De werelden (`Kamer`, `Plantenbak`, `Slagboom`) en de proefopstellingen met de toets staan in `materiaal/scenarios.py`, dezelfde als in M2.3. De kamer in dit practicum rekent in echte seconden (1 s slapen is 1 s in de kamer); in M2.2 was dat 1 s slapen voor 1 minuut in de kamer. Zeg dat als een leerling erover struikelt.

**Het practicum in het kort.** In drie lessen bouwen de leerlingen een systeem dat een proces bestuurt en laten ze zien dat het eisen haalt. Ze kiezen één van drie processen (een kamer met een verwarming, een plantenbak met een pomp, een slagboom). Elk proces draait als nagebootste wereld, en op een echte micro:bit kan het ook.

| Les | Inhoud | Mijlpaal | Wie tekent af |
| --- | --- | --- | --- |
| M2.4 | Eisen, model en opstelling | 1: het model is goedgekeurd | ik |
| | | 2: de opstelling meet goed | ik |
| M2.5 | De besturing programmeren en testen | 3: de besturing draait en haalt de eisen van de oefenronde | buurtweetal |
| | | 4: de proefronde is getest | ik, met een regelvraag aan elke leerling |
| M2.6 | Afronden en laten zien | 5: de toets is gedaan en verbeterd | ik |
| | | 6: ingeleverd en gedemonstreerd | ik |

**Tweetallen, en waarom.** Drie redenen, zoals bij D1.22: samenwerken (A3) is een eindterm en moet te zien zijn; wie hardop zegt wat hij gaat typen, denkt beter na; en vijftien tweetallen kan ik in drie lessen aftekenen. Alleen werken kan na overleg. De typer typt en bedient de opstelling, de meelezer leest het werkblad voor en rekent na. Ik deel de tweetallen vooraf in en hang de lijst bij de deur.

**Wat elk proces moet kunnen.** Kamer: de temperatuur dicht bij 20 graden houden zonder de verwarming steeds te schakelen, en veilig uitgaan bij een sensorfout. Plantenbak: het vocht tussen 30 en 60 procent houden met een pomp die niet te lang achter elkaar draait. Slagboom: auto's op tijd doorlaten (deadline 3500 ms) en nooit een auto raken.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. voor een proces meetbare eisen opstellen: elke eis heeft een getal, een grens en een moment, en één eis is een reactie-eis met een deadline;
2. het proces modelleren met een toestandsdiagram (met voorwaarden op de pijlen) en een regelkring, en de grootste ronde uitrekenen;
3. een sensor ijken met twee metingen (of de actuatortijd opmeten) en daarmee de opstelling controleren.

Waarom dit ertoe doet: wie meteen gaat programmeren, weet pas na een uur of het werkt, en waarom niet. Met eisen, een model en een gecontroleerde opstelling begint M2.5 met een plan en niet met proberen.

De doelen komen op slide 5, na de ontdekking: de klas vindt zelf dat een wens niet te testen is en een eis wel.

**Dit is een practicumles, en de tijdsverdeling wijkt af van het lesmodel.** Er komt geen nieuwe programmeerstof bij. Nieuw is één idee (een eis is meetbaar), de rest is toepassen van M2.1 tot en met M2.3 op een eigen proces. De uitleg duurt 12 minuten, er is geen aparte begeleide inoefening op papier (de controlemomenten zijn drie wisbordvragen en het aftekenen), en de tweetallen werken 24 minuten aan hun eigen model en opstelling.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de regelkring, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4 | Laat twee thermostaten zien, onthult twee eisen, geeft de naam | Kiest, vergelijkt, zegt in eigen woorden wat een eis meetbaar maakt |
| 0:09 | Leerdoelen en route | 5, 6 | Benoemt de doelen, toont de zes mijlpalen, legt rollen, beoordeling en eigen werk uit | Luistert, leest het werkblad mee |
| 0:11 | Uitleg stap 1 | 7 | Wisbordvraag over meetbare eisen | Schrijft, steekt op (controle 1) |
| 0:13 | Voordoen | 8 | Modelleert de koelkastdeur met hardop denken | Zegt de volgende stap mee |
| 0:18 | Controle van begrip | 9 | Wisbordvraag over de voorwaarde op een pijl | Schrijft, steekt op (controle 2) |
| 0:20 | Uitleg stap 2 | 10, 11 | Ijken met twee punten, wisbordvraag | Rekent, steekt op (controle 3) |
| 0:22 | Practicum | 12 | Loopt langs elk tweetal, tekent mijlpaal 1 en 2 af | Stap 1, 2 en 3 van het werkblad |
| 0:46 | Afsluiting | 13, 14 | Exit-ticket, huiswerk, vooruitblik | Vult briefje in, alleen |

Optelling: 3 + 6 + 2 + 2 + 5 + 2 + 2 + 24 + 4 = 50 minuten.

Loopt de les uit: op slide 8 doe ik klik 3 en 4 (regelkring en verstoring) in één adem; slide 10 en 11 (ijken) lees ik samen met slide 12 en laat de leerlingen er zelf mee beginnen, en stap 3c van het werkblad (ijken) wordt huiswerk. Nooit overslaan: de controle bij slide 7, het aftekenen van mijlpaal 1 en het exit-ticket.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit M2.2: welk onderdeel van de regelkring is je programma? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (de regelaar).
- Wie A of C kiest (sensor, actuator), noemt wat het programma aanraakt in plaats van wat het is. Vraag: "Wie beslist wat de actuator doet?"
- Wie D kiest (het proces), verwart de regelaar met wat bestuurd wordt: de kamer, de plant, de deur.
- Vervolgvraag, mondeling: "Waar komt de verstoring binnen?" Bij het proces, van buiten.

Brugzin: "Vandaag kies je een proces en maak je het model. Eerst: wanneer is een besturing eigenlijk goed?"

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Alle andere stappen passen bekende ideeën toe op een nieuw voorbeeld.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een wens zegt niet welke oplossing beter is; een eis met getal, grens en moment wel (zelf ontdekt) | Geen soorten eisen (moet, wens) |
| 1 | 7 | Meetbaar maken: elke eis heeft een getal, een grens en een moment | Geen kans of gemiddelde: één meting per eis |
| 2 | 8, 9 | Het model: toestanden met voorwaarden, en de regelkring met verstoring (toepassen van M2.1 en M2.2) | Geen nieuwe notatie; geen tijdsduur in de toestand |
| 3 | 10, 11 | Ijken met twee punten (toepassen van M1.4), en de actuatortijd opmeten voor de ronde | Geen kalibratiecurves of andere lijnen dan een rechte |

Bewust niet in deze les:

- **Code.** Niemand programmeert vandaag, behalve de testregels van `opstelling_test.py` die alleen lezen. Wie zegt dat hij sneller is zonder model, krijgt: mijlpaal 1 is het model, en zonder mijlpaal 1 begint M2.5 niet.
- **Echte hardware als verplichting.** Elke stap werkt met de nagebootste micro:bit. Wie een echte micro:bit heeft, bouwt de aansluiting ook, maar de eisen en het model zijn voor iedereen hetzelfde.
- **Andere processen.** Het menu is bewust klein: de simulatie is er voor gebouwd, en elk proces heeft een eigen ijking en reactie-eis.

**Ontdekken (slide 3 en 4, 6 minuten).**

1. Slide 3, klik 0. "Twee thermostaten, dezelfde kamer, 300 seconden. De wens is: de kamer moet lekker warm zijn. Welke is beter? Wisbordje A of B, en schrijf één woord waarom." Bordjes omhoog; ik turf. Er komt geen eenstemmigheid: sommige leerlingen kiezen A om de rust, anderen B om de dichtheid bij 20.
2. Klik 1. De eis: na 60 s hoogstens 2 s buiten 19 tot 21 graden. Beide halen hem. "Wat zag onze wens niet?" Dat hij niet te meten was.
3. Klik 2. De eis: de verwarming schakelt hoogstens 40 keer in 300 s. A: 21 keer, B: 115 keer. "Waarom hoort dit bij een goede besturing?" Een relais slijt; de verwarming en de pomp ook.
4. Een leerling zegt in eigen woorden wat een eis meetbaar maakt. Dan slide 4: de naam. Een eis heeft een getal, een grens en een moment.

Vragen die helpen: "Hoe zou je dit testen?" "Wat zou je tellen?"

## Voordoen (hardop denken)

**Slide 6, 1 minuut: de route en de afspraken.** Ik zeg vier dingen: (1) drie lessen, zes mijlpalen, vandaag 1 en 2; (2) tweetallen, typer en meelezer; (3) het cijfer, de korte versie op het werkblad; (4) de drie regels over eigen werk, met mijn keuze over AI-hulp, die ik vooraf maak.

**Slide 8, 5 minuten: het model van een koelkastdeur.** Ik gebruik een proces dat niet op het werkblad staat, zodat niemand het kan kopiëren. Eén klik per denkstap. Ik zeg letterlijk:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "De sensor ziet of de deur open is: één bit. De eis: het alarm klinkt binnen 60 s na het openen. Getal 60, grens binnen, moment na het openen. Meetbaar." |
| 1 | "Eerst de toestanden. Waar kan mijn systeem zijn? De deur is dicht. De deur is open. En het alarm klinkt. Drie toestanden." |
| 2 | "Nu de overgangen. Van dicht naar open: de deur gaat open, dat ziet de sensor. Van open naar alarm: de deur staat 60 s open, dat meet ik met de klok. Van alarm naar dicht: de deur gaat dicht. Op elke pijl een voorwaarde die ik kan zien. Bij een kamer zet ik er ook een toestand `fout` bij: de sensor geeft een onmogelijke waarde." |
| 3 | "De regelkring. De sensor meldt aan mijn programma, dat is de regelaar. Het programma stuurt de zoemer aan, de actuator. De zoemer werkt op de deur, het proces. De deur geeft weer sensorwaarden: de kring is rond." |
| 4 | "Een verstoring komt van buiten en maakt dat het proces anders gaat dan ik wil: iemand laat de deur open. En ik zet de deadline bij de pijl waar hij bij hoort: 60 s." |

Slotzin: "Dit blad is mijn bouwtekening. Ik programmeer pas in de volgende les."

**Slide 10, 1 minuut: ijken.** Hardop, met getallen op het bord: "Bij 20 graden geeft mijn sensor 200 en bij 30 graden 400. Het verschil is 200 sensor bij 10 graden. 200 gedeeld door 10 is 20 per graad. Eén meting kent de lijn niet, twee wel. Ik meet een paar keer en neem het gemiddelde, want er zit ruis op."

## Begeleide inoefening en controle van begrip

Drie controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag. Bij elk moment ga ik verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke eis is meetbaar? | C (na 60 s hoogstens 2 s buiten 19 tot 21 graden) | 1 | Twee voorbeelden op het bord, steeds: wat is het getal? |
| 2 | 9 | Welke tekst hoort op de pijl van open naar alarm? | A (de deur staat 60 s open) | 2 | Samen een tweede pijl, alarm naar dicht: wat ziet de sensor? |
| 3 | 11 | Bij 15 graden 300, bij 25 graden 700: per graad? | C (40) | 3 | Twee kolommen op het bord, het verschil per kolom |

De goede letters zijn B (ophaalvraag), C, A en C: nooit twee dezelfde na elkaar.

Wat de foute antwoorden betekenen:

- Moment 1, A, B of D: de leerling noemt een wens. Vraag: "Welke test ga je doen?"
- Moment 2, B of C: een actie in plaats van een voorwaarde. Die hoort bij de toestand. D: een ding in plaats van een voorwaarde.
- Moment 3, A: 400 gedeeld door 100. B: 400 gedeeld door 5. D: één meting als factor.

Bij de oefenronde en het scenario "een andere dag" van de kamer geldt K1 vanaf 60 s respectievelijk 180 s (de kamer begint daar op 15 graden met buiten 6). Het werkblad zegt dat onderaan; vraag het niet, zeg het als een tweetal er in M2.5 mee aankomt.

**Het aftekenen van mijlpaal 1 en 2** gaat tijdens het practicum, een halve minuut per tafel. Criteria staan in de [antwoorden](antwoorden.md). Wat ik in deze les niet haal, teken ik af in M2.5 tijdens deel 1, terwijl het tweetal het geraamte begint.

## Zelfstandig werken

**Slide 12, 24 minuten.** Alleen starten als moment 2 en 3 goed gingen. Zo niet, doe eerst een voorbeeld klassikaal en kort het practicum in tot 20 minuten.

| Stap op het werkblad | Inhoud | Richttijd | Opmerking |
| --- | --- | --- | --- |
| Proces kiezen | Het proces aanvinken, de wens lezen | 1 minuut | Ik geef een proces aan wie na een minuut niet kiest |
| 1 | Drie eisen met getal, grens en moment | 5 minuten | Daarna de tabel "Zo wordt je systeem getoetst" vergelijken |
| 2a, 2b | Toestandsdiagram, regelkring | 7 minuten | Mijlpaal 1: ik loop langs |
| 2c | De ronde uitrekenen | 1 minuut | Slagboom na stap 3c. Eerst langs de tweetallen met een fout bij vraag 1 van het exit-ticket van M2.3 |
| 3a | Aansluiting opschrijven | 2 minuten | Met micro:bit: bouwen, vraag het schema |
| 3b, 3c | Computer starten, `opstelling_test.py`, ijken, het nulpunt nagaan | 8 minuten, waarvan 2 om te starten | Mijlpaal 2 |

Haalbaarheid: 24 minuten voor 24 minuten werk. Het is krap, en dat weet ik: wat niet af is, is huiswerk, en mijlpaal 2 kan tot in M2.5 worden afgetekend. Met een echte micro:bit kost het bouwen 10 minuten extra; die tweetallen doen stap 3b in M2.5.

Tijdbewaking:

- 0:28: elk tweetal heeft een proces en eisen. Wie nog twijfelt, krijgt van mij het proces dat het dichtst bij hun gesprek ligt.
- 0:36: elk tweetal werkt aan het model of aan stap 3.
- 0:44: "Leg je pen neer. Schrijf in je logboek wat af is en wat je thuis doet."

Wat ik veel zie, en wat ik dan vraag:

- Eisen als wensen ("snel", "veilig"): "Welke test doe je, en wat is het getal?"
- Een diagram zonder voorwaarden op de pijlen: "Wat ziet de sensor op het moment dat je hier naartoe gaat?"
- De regelkring met "temperatuur" bij de sensor en "verwarming" bij het proces: "De sensor is het onderdeel dat meet, het proces is wat verandert."
- Eén leerling doet alles: ik geef de ander de pen voor de volgende stap.

**Huiswerk:** wat niet af is van stap 1 tot en met 3. Havo ongeveer 15 minuten, vwo ongeveer 20 minuten: vwo schrijft bij elke eis ook welke test hij in M2.5 gaat doen en wat hij verwacht. Wie mijlpaal 1 en 2 heeft, hoeft alleen de testverwachting te doen (5 tot 10 minuten).

## Afsluiting (exit-ticket)

**Slide 13, 4 minuten.** Drie vragen en een open vraag op een briefje, alleen, naam erop. Ook wie in een tweetal werkt schrijft een eigen briefje: zo zie ik of beide leerlingen het model kennen.

1. Schrijf één eis van jullie proces op, met getal, grens en moment. (doel 1)
2. Noem de toestanden van jullie model. (doel 2)
3. Wat is het getal van het ijken (of de actuatortijd) en wat zegt het? (doel 3)
4. Wat is nog onduidelijk?

Na de les leg ik de briefjes per tweetal naast elkaar. Schrijven twee partners een andere eis of andere toestanden op, dan begin ik in M2.5 bij dat tweetal. Slide 14 is de vooruitblik: volgende les (M2.5) wordt het model een programma; het model en de eisen van vandaag zijn daar het uitgangspunt.

## Differentiatie havo/vwo

- **Havo:** drie eisen, waarvan één reactie-eis; een diagram met drie toestanden; de regelkring met voorbeeldtekst; ijken met twee regels van de tabel. Havo mag het ingevulde blad van de koelkastdeur (slide 8) naast zich leggen.
- **Vwo:** vier eisen, waarvan één bij een verstoring; bij elke eis de test die in M2.5 moet komen en de verwachte uitkomst; bij de ronde een tweede ondergrens uit een andere eis (zoals bij de plantenbak: de eis over de pompbeurt); en de vraag waarom de ijking maar één waarde per graad heeft (de lijn is recht, nakijken in M1.4: bij een echte sensor is dat niet altijd zo).
- **Sneller klaar (beide):** begin alvast met het logboek en met de testverwachting voor M2.5; of onderzoek wat de ruis doet met je ijkfactor (zet `ruis=0` in `opstelling_test.py`).
- **Meer steun nodig:** kies de slagboom (twee toestanden, geen ijking) en gebruik het ingevulde blad van de koelkastdeur als voorbeeld.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een eis is een wens | Antwoord A, B of D bij moment 1 | De toets: welke test doe je, en wat is dan het getal? |
| Een eis is een stukje code | "Het programma gebruikt een lus" | Een eis zegt wat het systeem doet in de wereld |
| Een pijl in het diagram is een actie | Antwoord B of C bij moment 2 | Een pijl zegt wanneer, een toestand zegt wat |
| Eén meting is genoeg om te ijken | Eén punt in de tabel | Twee punten leggen de lijn vast; het gemiddelde dempt de ruis |
| De sensor geeft graden | Leerling vergelijkt 400 met 20 graden | De sensor geeft een getal; ijken maakt er graden van |
| Modelleren is tijdverlies | "Mogen we al beginnen?" | Mijlpaal 1 is het model; M2.5 begint ermee |
| Eén leerling doet het werk | Eén partner typt alles | Rollen wisselen per stap; de regelvraag in M2.5 gaat over wat de ander typte |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- M2.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling: de opdracht, de beoordeling in het kort, de regels over eigen werk, de drie processen, stap 1 tot en met 3, het logboek en de eisen van de toets. De leerlingen bewaren het drie lessen.
- [Antwoorden](antwoorden.md): het ingevulde blad per proces met de uitvoer van de test, de criteria voor mijlpaal 1 en 2 en de controlemomenten.
- Map `materiaal/`: `sim_microbit.py` (de nagebootste micro:bit van M1.1), `scenarios.py` (de werelden, de proefopstellingen en de toets) en `opstelling_test.py` (de ijktest). Zet ze op een gedeelde plek en laat elk tweetal ze naast hun eigen map zetten. Python 3.11 of nieuwer, een editor zoals Thonny.
- De lijst met tweetallen, vooraf gemaakt, bij de deur. Wisbordjes en stiften, briefjes voor het exit-ticket, een pen om af te tekenen.
- **Echte hardware (niet verplicht).** Eén micro:bit per tweetal, een potentiometer (of een temperatuursensor, bijvoorbeeld een NTC met een weerstand) op pin0 met 3V en GND, en een LED met voorschakelweerstand op pin1. Een verwarming, pomp of motor schakel je nooit rechtstreeks met een pin: gebruik een transistor of een relaismodule met aparte voeding. nakijken: het schema, de maximale stroom per pin en de beschikbaarheid van de onderdelen bij de MicroPython-documentatie en de leverancier.
- micro:bit-regels in dit practicum (nakijken: elke regel in de documentatie van de micro:bit-MicroPython, microbit-micropython.readthedocs.io): `pin0.read_analog()` geeft 0 tot 1023, `pin1.write_digital(0 of 1)`, `sleep(ms)`, `running_time()`, `temperature()` (de temperatuur van de chip, niet van de kamer).
- Slide 3 en 8 zijn click-driven (`Eisen`, `Modelblad`), slide 6 gebruikt `Practicumroute`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. `Practicumroute` staat ook in de mappen van M2.5 en M2.6. De gegevens van `Eisen` zijn berekend met `Kamer` uit `scenarios.py` en de simulatie van M1.1 (een regelaar die elke seconde meet en `pin0.read_analog() / 20` gebruikt; opnieuw gedraaid, gelijk aan de gegevens in `components/eisenData.ts`: 21 en 115 omschakelingen).
- Deze les toont geen foutmeldingen. Er is dus geen verschil tussen Python-versies in de voorbeelden.
