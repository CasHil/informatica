# Lesplan M2.5: Practicum, de besturing programmeren en testen

| | |
| --- | --- |
| **Code** | M2.5 |
| **Domein** | M Physical computing, subdomein M2 Besturen |
| **Eindtermen** | M2 (een systeem bouwen dat een proces bewaakt en bestuurt, met het oog op realtime besturing), D1 (programmacomponenten ontwikkelen in een imperatieve taal), A1 (testen en ontwikkelen), A3 (samenwerken) |
| **Niveau** | havo en vwo, met een eigen extra opdracht voor vwo |
| **Duur** | 50 minuten; les 2 van een practicum van drie lessen (M2.4 tot en met M2.6) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.4 Practicum: het proces modelleren en de opstelling bouwen |
| **Volgende les** | M2.6 Eindopdracht: een systeem dat een proces bestuurt |
| **Voorkennis** | het model van M2.4 (eisen, toestandsdiagram, regelkring, ronde, ijkfactor); de ronde en `running_time()` (M2.3); `if`, `elif`, `while` en variabelen (D1.5 tot en met D1.7); testen met een gewoon geval, een randgeval en een ongeldig geval (D2.3); een fout inperken (D2.2) |

**Overdracht van de lessen ervoor.** M2.4 leverde per tweetal: drie eisen met getal, grens en moment, een toestandsdiagram met voorwaarden op de pijlen (kamer en plantenbak met `fout`), de regelkring, de grootste ronde (deadline min actuator), de ijkfactor (kamer ongeveer 20 per graad, plantenbak ongeveer 10 per procent, geen nulpunt) en mijlpaal 1 en 2. Wat in M2.4 niet af kwam (mijlpaal 2, de ijking) teken ik hier af terwijl het tweetal het sjabloon invult. De exit-tickets van M2.4 beloven: schrijven twee partners iets anders op, dan begin ik in deze les bij dat tweetal. M2.1 gaf het toestandsdiagram en de omzetting naar `toestand`, `elif` en `if`; M2.2 gaf de regelkring en de aan/uit-regeling. M2.3 gaf `running_time()` en de deadline; de exit-tickets van M2.3 beloven: wie vraag 3 miste (de regel voor elke 2000 ms met `running_time()`), krijgt in deze les een extra voorbeeld bij het uitwerken van de lus: dat is slide 7, klik 5 en 8, waar ik die leerlingen de regel `running_time() - start >= 3000` laat uitleggen. D2.2 en D2.3 gaven de termen "zoekgebied", "inperken", "gewoon geval", "randgeval" en "ongeldig".

**De nagebootste micro:bit.** `sim_microbit.py` is de versie van M1.1 en `scenarios.py` is die van M2.4 (map `materiaal/` aldaar); deze les voegt de sjablonen en de uitwerkingen toe. In de sjablonen koppelt `sim.zet_wereld(scenarios.wereld(...))` de wereld. Die zet ook de stoptijd en laat aan het eind de samenvatting en de toets zien. Bij kamer en plantenbak print de simulatie geen regel per schakeling; bij de slagboom wel (regels als `pin1: digitaal 1`).

**Het practicum in het kort.** Les 1 maakte het model en de opstelling. Vandaag wordt het diagram een programma en wordt het getest tegen de eisen met de nagebootste wereld. Elk proces heeft een toets: na afloop meldt de simulatie per eis goed of fout. Wat de leerlingen vandaag draaien: scenario 0 (de oefenronde) en scenario 2 (de storing). Scenario 1 (een andere dag) bewaar ik voor M2.6.

| Les | Inhoud | Mijlpaal | Wie tekent af |
| --- | --- | --- | --- |
| M2.4 | Eisen, model en opstelling | 1: het model is goedgekeurd; 2: de opstelling meet goed | ik |
| M2.5 | Programmeren en testen | 3: de besturing draait en haalt de eisen van de oefenronde | buurtweetal |
| | | 4: de proefronde is getest | ik, met een regelvraag aan elke leerling |
| M2.6 | Afronden en laten zien | 5: de toets is gedaan en verbeterd; 6: ingeleverd en gedemonstreerd | ik |

De rollen en de regels over eigen werk staan op het werkblad van M2.4 en gelden nog. De typer en de meelezer wisselen bij elke stap.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een toestandsdiagram **omzetten** naar een programma met een variabele `toestand`, per pijl een `if` of `elif`, en per toestand een actie op een pin (toepassen). Je laat het zien door in tabel 1b bij elke pijl de regel aan te wijzen en het programma te draaien (mijlpaal 3);
2. de besturing **testen** met een testtabel: bij elke eis een gewoon geval, een randgeval en een ongeldig geval, met de verwachting opgeschreven vóór het uitvoeren (toepassen). Je laat het zien door zes tests in te vullen, met de verwachting vóór de uitkomst;
3. een fout **inperken** door één ding tegelijk te veranderen en de uitkomst van de toets te vergelijken (toepassen). Je laat het zien door op te schrijven wat je veranderde en wat het getal van de toets deed.

Waarom dit ertoe doet: een besturing die "werkt" kan toch te vaak schakelen, te laat reageren of bij een kapotte sensor schade doen. De toets maakt het een getal, en een fout kun je alleen vinden als je weet welke verandering iets deed.

De doelen komen op slide 5, na de ontdekking: de klas vindt zelf dat een besturing een geheugen nodig heeft. De slide toont per doel het werkwoord en het criterium.

**Dit is een practicumles, en de tijdsverdeling wijkt af van het lesmodel.** De uitleg duurt 27 minuten en bevat veel controlemomenten; de leerlingen werken 19 minuten aan hun eigen besturing, met het sjabloon als hulp. Alleen het typen van de lus en het invullen van de testtabel zijn nieuw werk.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de ijkfactor, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4 | Laat zeven metingen zien, vraagt te voorspellen, geeft de naam | Voorspelt aan of uit, ziet dezelfde meting met twee antwoorden |
| 0:09 | Leerdoelen en route | 5, 6 | Benoemt de doelen, toont de route | Luistert |
| 0:11 | Voordoen | 7 | Zet het diagram van de koelkastdeur om in code | Zegt de volgende stap mee |
| 0:17 | Controle van begrip | 8 | Wisbordvraag over de toestand na een ronde | Schrijft, steekt op (controle 1) |
| 0:19 | Uitleg stap 2 | 9, 10 | Testsoorten met voorspellen, wisbordvraag | Voorspelt, steekt op (controle 2) |
| 0:23 | Uitleg stap 3 | 11, 12 | Een fout inperken met de toets, wisbordvraag | Voorspelt, steekt op (controle 3) |
| 0:27 | Practicum | 13 | Loopt langs elk tweetal, tekent mijlpaal 4 af | Stap 1, 2 en 3 van het werkblad |
| 0:46 | Afsluiting | 14, 15 | Exit-ticket, huiswerk, vooruitblik | Vult briefje in, alleen |

Optelling: 3 + 6 + 2 + 6 + 2 + 4 + 4 + 19 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 6 minuten, waarin de klas de volgende stap meezegt.

Loopt de les uit: op slide 7 doe ik klik 7 tot en met 9 samen (het alarm) en klik 10 tot en met 13 in twee zinnen; slide 9 gaat in twee minuten (alleen de eerste en de derde rij); en stap 3 van het werkblad wordt huiswerk. Nooit overslaan: controle 1 (slide 8) en 2 (slide 10), het aftekenen van mijlpaal 3 en het exit-ticket.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit M2.4: de sensor geeft 430, de regel is `graden = pin0.read_analog() / 20`. Hoeveel graden? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (21,5).
- Wie B kiest (8600), vermenigvuldigt in plaats van deelt.
- Wie C kiest (430), laat de omrekening weg: de sensorwaarde is geen graden.
- Wie D kiest (20), neemt de ijkfactor als antwoord.
- Vervolgvraag, mondeling: "Waar staat zo'n regel in jullie programma?" Bovenaan de lus, met de factor in een constante.
- Tweede vraag, mondeling, uit D1.6: "Je hebt drie losse `if`'s onder elkaar en meer dan één voorwaarde is waar. Hoeveel blokken draaien er? En bij `if`, `elif`, `else`?" Meer dan één, en bij een keten hoogstens één. Wie dat nog niet weet, kiest straks `if` waar `elif` hoort (zie Misconcepties). Ik kies de leerling met een naamstokje en wacht minstens drie seconden.

Brugzin: "In jullie programma staat zo'n regel bovenaan de lus. Vandaag komt de rest."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een besturing heeft een geheugen nodig: dezelfde meting kan twee antwoorden hebben. Dat geheugen is de toestand (zelf ontdekt) | Nog geen code |
| 1 | 7 | Van diagram naar programma: bol is een waarde van `toestand`, pijl is een `if` of `elif`, actie staat onderaan | Geen functies, geen klassen (kan later) |
| 2 | 9, 10 | Elke eis krijgt een gewoon geval, een randgeval en een ongeldig geval, met de verwachting vooraf | Geen automatische tests (assert): D2.3 had er al over, hier telt de toets van de simulatie |
| 3 | 11, 12 | Bij een fout verander je één ding tegelijk | Geen debugger; de toets is de debugger |

Bewust niet in deze les:

- **Meer dan één sensor of actuator.** Elk proces heeft één van elk.
- **Meer taken tegelijk.** Een besturing die ook scherm en radio bedient, is een volgend probleem.
- **Nieuw programmeren.** De lus, `if`, `elif` en `running_time()` zijn bekend. Wie iets nieuws gebruikt, legt het regel voor regel uit.

**Ontdekken (slide 3 en 4, 6 minuten).**

1. Slide 3. "Zeven metingen na elkaar, een kamer die opwarmt en weer afkoelt. Links een besturing die alleen naar de meting kijkt: aan onder 20 graden. Rechts de besturing van het diagram uit M2.4: aan onder 19,5, uit boven 20,5." De klas voorspelt rij voor rij.
2. Voor klik 3 vraag ik: "Meting 3 is 20,2. Aan of uit?" Wisbordje A of B. Links uit, rechts nog steeds aan. Dan klik ik.
3. Voor klik 6 vraag ik opnieuw: "19,8: aan of uit?" Eerder aan, nu uit.
4. Klik 8: de gele rijen. "Dezelfde meting, twee antwoorden." Een leerling zegt in eigen woorden wat de rechter besturing weet wat de linker niet weet. Dan slide 4: de naam. Een toestand is het geheugen van de besturing.

Vragen die helpen: "Wat staat er in jullie diagram dat dit mogelijk maakt?" (de toestanden) "Wat gebeurt er als je het geheugen weghaalt?" (de verwarming wisselt bij elke meting rond 20: 115 omschakelingen in plaats van 21).

**Wat de klas voorspelt, waarop ze let en wie verklaart (slide 3).** De klas voorspelt per meting aan of uit. Ze let op de gele rijen: dezelfde meting met twee antwoorden. Een leerling verklaart wat de rechter besturing weet wat de linker niet weet. Dezelfde opbouw geldt voor slide 9 (per rij voorspellen, een leerling verklaart waarom die rij bij die soort hoort) en slide 11 (voorspellen of het getal beter of slechter wordt, een leerling verklaart waarom één verandering tegelijk iets laat zien).

**Verbinding:** op slide 7 koppel ik elke bol en pijl uit het toestandsdiagram van M2.4 aan een waarde van `toestand` en een `if` of `elif` in de code (van weergave naar weergave), en op slide 3 koppel ik het geheugen aan de toestanden uit dat diagram.

## Voordoen (hardop denken)

**Slide 7, 6 minuten.** Ik zet het diagram van de koelkastdeur uit M2.4 om in code (dicht, open, alarm). Het is een ander proces dan de drie van het werkblad, zodat niemand het kan kopiëren. Ik zeg eerst de regel: "Elke bol is een waarde van de variabele `toestand`. Elke pijl is een `if` of `elif`. De actie staat onderaan, voor de sleep." Eén klik per denkstap:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Het geheugen begint in dicht." |
| 2 | "Eerste ronde: de sensor zegt dat de deur open is." |
| 3 | "Eerst: is de deur dicht? Nee, dus de eerste voorwaarde geldt niet. Dan: toestand dicht én deur open. Dat is de pijl van dicht naar open." |
| 4 | "De toestand wordt open." |
| 5 | "Ik onthoud wanneer de deur openging, met `running_time()` uit M2.3." |
| 6 | "Actie van open: het alarm blijft uit." |
| 7 | "Een paar rondes later, op 3500 ms. De deur is nog open." |
| 8 | "3500 min 500 is 3000. Dat is genoeg: de pijl van open naar alarm." |
| 9 | "De toestand wordt alarm." |
| 10 | "Actie van alarm: de zoemer aan." |
| 11 | "Later gaat de deur dicht." |
| 12 | "De eerste voorwaarde: geen deur, dus dicht, uit welke toestand dan ook." |
| 13 | "Actie van dicht: het alarm uit." |

Ik zeg erbij: ik test met 3000 ms, in een echt programma staat dat getal als constante bovenaan. En: ik sla de rondes tussen twee klikken over; regel 3 en regel 11 gelden in elke ronde.

Ik loop de code regel voor regel na en noem de waarden hardop: "toestand is dicht, deur is 1, start is 500." Vóór elke klik zegt de klas de volgende stap. Haken leerlingen af, bijvoorbeeld omdat ze de volgorde van de `if`'s kwijt zijn, dan ga ik terug naar de pijl in het diagram en laat ik een leerling zeggen welke pijl bij deze regel hoort, voordat ik verder klik.

## Begeleide inoefening en controle van begrip

Drie controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag. Bij elk moment ga ik verder als ongeveer 80% het goed heeft. Iedereen schrijft een antwoord op het wisbordje. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Heeft de klas minder dan 80% goed, dan volgt de actie uit de laatste kolom en een extra opgave van hetzelfde soort; pas daarna gaan de tweetallen aan het werk.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Toestand open, start 500, tijd 2500, deur open: toestand na deze ronde? | C (open) | 1 | Terug naar slide 7, klik 7 en 8, en de ronde op het bord doen |
| 2 | 10 | Welke test is een randgeval bij een alarm na 3000 ms? | B (precies 3000 ms) | 2 | Per optie vragen: waar zit dit tegenover de grens? |
| 3 | 12 | De toets zegt fout en je past twee dingen tegelijk aan. Wat is het probleem? | D (je weet niet welke aanpassing hielp) | 3 | Slide 11 nog eens, vragen wat bij klik 2 gemist was |

De goede letters zijn A (ophaalvraag), C, B en D: nooit twee dezelfde na elkaar.

**Ik doe, wij doen, jij doet.** De omzetting van het diagram doe ik voor (slide 7). Het testen en inperken doen we samen op slide 9 en 11, per rij of stand eerst voorspellen. Daarna maken de tweetallen hun eigen besturing: het sjabloon, de pijlen uit hun diagram, de testtabel van hun proces.

Wat de foute antwoorden betekenen:

- Moment 1, B: de leerling vergelijkt 2500 met 3000 zonder `start` af te trekken. A: leest `if not deur` verkeerd. D: verwart de besturing met die van de kamer.
- Moment 2, A of D: een gewoon geval. C: een ongeldig geval: de waarde is niet toegestaan.
- Moment 3, A: ziet snelheid als winst. B of C: zoekt de fout buiten de eigen aanpassing.

**Het aftekenen van mijlpaal 3 en 4** gaat tijdens het practicum.

1. **Mijlpaal 3 (buurtweetal).** Het buurtweetal bekijkt de uitvoer van `SCENARIO = 0` en de tabel van stap 1b en zet een paraaf. Ik controleer dit steekproefsgewijs.
2. **Mijlpaal 4 (ik).** Per tweetal een halve minuut: de testtabel (zes tests, soorten, verwachting vóór uitkomst), `SCENARIO = 2` gedraaid, en een regelvraag aan elke leerling. De vier soorten vragen staan in de [antwoorden](antwoorden.md). Wat ik vandaag niet haal, teken ik af aan het begin van M2.6: dat is het eerste blok van die les.

## Zelfstandig werken

**Slide 13, 19 minuten.** Alleen starten als moment 2 en 3 goed gingen. Zo niet, doe eerst één voorbeeld klassikaal en kort het practicum in tot 15 minuten.

De instructie telt mee in de 19 minuten en staat ook op de slide (vier punten):

- Wat: stap 1, 2 en 3 van het werkblad, met het sjabloon van jullie eigen proces.
- Hoe: in het tweetal, met de rollen van M2.4 (typer en meelezer, wisselen na 1b). De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond. De tweetallen zijn die van M2.4.
- Hoe lang: 19 minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan het buurtweetal, dan ik.
- Het werk: het buurtweetal tekent mijlpaal 3 af, ik teken mijlpaal 4 af met een regelvraag, en wat niet af is, is huiswerk.
- Klaar: het logboek, daarna een van de sneller-klaar-opdrachten uit Differentiatie.

| Stap op het werkblad | Soort | Inhoud | Richttijd | Opmerking |
| --- | --- | --- | --- | --- |
| Voorbereiden | n.v.t. | Map met de drie bestanden, sjabloon openen | 2 minuten | Computer starten telt mee; zonder map begint niemand |
| 1a, 1b, 1c | vastzetting | Instellingen, pijlen naar regels, acties (dezelfde omzetting als op slide 7, nu voor het eigen proces) | 6 minuten | Typer en meelezer wisselen na 1b |
| Mijlpaal 3 | vastzetting | Uitvoeren met `SCENARIO = 0`, uitkomst noteren | 2 minuten | Buurtweetal tekent af |
| 2 | synthese | Testtabel met zes tests | 5 minuten | Verwachting vóór uitvoeren |
| 3 | verdieping | Eén fout inperken | 3 minuten | Als alles goed is: oefening met opzet gemaakte fout |
| Mijlpaal 4 | n.v.t. | Regelvraag aan elke leerling | tussendoor | Ik loop langs |

Feedback tijdens het werk gaat over de aanpak, niet over de persoon of een cijfer. Bij stap 1 vraag ik: "Hoe weet je dat deze regel bij die pijl hoort?" Bij stap 2 en 3: "Hoe controleer je dat?" Een tweetal dat bij controle 2 of 3 onder de 80% zat, werkt de eerste minuten met mij aan de makkelijkste opdracht: stap 1b, pijl voor pijl, met mijn eerste regel als start.

Haalbaarheid: 18 minuten voor 19 minuten werk, met de regelvraag als spelingsruimte. Het is krap: een tweetal dat bij 1b vastloopt, haalt stap 3 niet. Wat niet af is, is huiswerk, en mijlpaal 4 kan tot in M2.6 worden afgetekend.

Tijdbewaking:

- 0:34: elk tweetal draait het programma (`SCENARIO = 0`). Wie dat nog niet haalt, krijgt hulp bij stap 1b: welke pijl is nog niet terug te vinden?
- 0:40: elk tweetal begint aan de testtabel.
- 0:44: "Leg je pen neer. Schrijf in je logboek wat af is en wat je thuis doet."

Wat ik veel zie, en wat ik dan vraag:

- Tweetal met twee verschillende exit-ticket-antwoorden van M2.4: begin daar met de vraag "welke pijl hoort bij deze regel?"
- Alle voorwaarden achter `if` in plaats van `elif`: "Kan de toestand twee keer veranderen in één ronde?"
- `toestand = "uit"` binnen de lus: "Waar onthoudt het programma de vorige ronde?"
- De sensorfout als laatste voorwaarde: "Wat gebeurt er als de sensor 0 geeft, welke tak krijgt hij dan?" (het kost 150 s verwarming, zie de antwoorden)
- Tests zonder verwachting vooraf: "Wat verwachtte je, en waarom?"
- Eén leerling typt alles: de ander krijgt de pen voor 1b.

**Huiswerk:** wat niet af is. Havo ongeveer 15 minuten (testtabel afmaken met minstens zes tests). Vwo ongeveer 20 minuten: vwo doet ook het ronde-onderzoek (zie Differentiatie). Wie mijlpaal 4 heeft, doet alleen het logboek (5 minuten).

## Afsluiting (exit-ticket)

**Slide 14, 4 minuten.** Drie vragen en een open vraag op een briefje, alleen, naam erop. Ook wie in een tweetal werkt, schrijft een eigen briefje.

1. Schrijf één regel code op die een pijl uit jullie diagram is. (doel 1)
2. Beschrijf één test: soort, wat je kiest, verwachting, uitkomst. (doel 2)
3. Wat veranderde je, en wat deed dat met een getal van de toets? (doel 3)
4. Wat is nog onduidelijk?

Na de les leg ik de briefjes per tweetal naast elkaar en noteer ik het percentage per vraag. Vraag 1: goed … %, fout … % (een regel zonder toestand, of een `if` waar `elif` hoort). Vraag 2: goed … %, fout … % (een test zonder verwachting vooraf). Vraag 3: goed … %, fout … % (twee dingen tegelijk veranderd). Schrijven twee partners een andere regel op, of kunnen ze geen pijl aanwijzen, dan begin ik in M2.6 bij dat tweetal: in het eerste blok loop ik eerst langs hen, voordat ik andere tweetallen afteken. Is minder dan 80% goed bij een vraag, dan begin ik M2.6 met één extra voorbeeld bij dat doel op het bord. Slide 15 is de vooruitblik: volgende les (M2.6) draait de toets met een andere dag en een storing, verbeteren de leerlingen wat fout is, en laten ze het zien. Het eerste blok van M2.6 is het afmaken van mijlpaal 4.

## Differentiatie havo/vwo

- **Havo:** het sjabloon met drie of vier pijlen; de testtabel met zes tests; het ronde-onderzoek is geen opdracht.
- **Vwo:** het ronde-onderzoek (werkblad, "Voor vwo"): draai de oefenronde met drie waarden van `RONDE` en bepaal welke eis als eerste valt. Daarnaast bij elke eis een randgeval dat de grens van de eis zelf raakt.
- **Sneller klaar (beide):** laat het display de toestand tonen met één letter (`display.show("A")`; op de echte micro:bit duurt dat even, de nagebootste micro:bit van M1.1 rekent er geen tijd voor; nakijken in de micro:bit-documentatie; bij kamer en plantenbak zet `scenarios.wereld` de uitvoer stil, dus zet daarvoor `sim.stil = False` onder de `try`-regels), of vraag de partner een regel uit te leggen.
- **Meer steun nodig:** kies de slagboom (twee toestanden, geen ijking), en zet de pijlen uit het diagram één voor één om; ik geef de eerste regel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Het geheugen van de besturing | toestand | Een variabele die onthoudt in welke bol van het diagram de besturing zit | `toestand = "open"` | De meting van de sensor |
| De grens van een eis | randgeval | Een test precies op de grens van een eis | de deur precies 3000 ms open | De deur 10 s open (gewoon geval) |
| Een fout kleiner maken | inperken | Eén ding veranderen en met het getal van de toets vergelijken | alleen `BOVEN` veranderen | `BOVEN` en `ONDER` tegelijk veranderen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De besturing hoeft niets te onthouden | Alleen `if graden < 20: aan else: uit` | Slide 3 eerst laten voorspellen: dezelfde meting, twee antwoorden | 115 omschakelingen tegenover 21 laten zien | Hypothese |
| Elke pijl is een `if`, ook achter elkaar | Meerdere `if` in één ronde, toestand verspringt; ook het antwoord op de ophaalvraag over losse `if`'s | De ophaalvraag uit D1.6 vooraf stellen | `elif`: één pijl per ronde | Hypothese |
| De toestand hoort binnen de lus | `toestand = "uit"` als eerste regel van de lus | Bij slide 7 zeggen: de toestand begint vóór de lus | Eén keer vóór de lus; de lus is de tijd | Hypothese |
| Een test is een poging die lukt | Verwachting wordt achteraf opgeschreven | Op de tabel de kolom "verwachting" vóór "uitkomst" laten invullen | Een afwijking tussen verwachting en uitkomst is een gevonden fout | Hypothese |
| Als het in één run goed gaat, klopt het | "Het werkt, de eis is goed" | De rij met `SCENARIO = 2` verplicht stellen in de testtabel | Scenario 1 in M2.6; slagboom met ronde 2000 (3000 goed, 3900 fout) | Hypothese |
| Veel dingen tegelijk veranderen gaat sneller | Twee wijzigingen na één fout; antwoord A, B of C bij moment 3 | Slide 11 eerst laten voorspellen | Slide 11 en 12: één ding tegelijk | Hypothese |
| De sensorfout is zeldzaam, dus onbelangrijk | De `fout`-tak ontbreekt | Het ongeldige geval als eigen rij in de testtabel | 150 s verwarming zonder een sensor; wat doet de kamer dan? | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- M2.5` vanuit `tooling/projects/informatica`). `style.css` maakt de code op slide 7 iets kleiner; zonder dat bestand past hij niet naast het geheugen.
- [Werkblad](werkblad.md), één per leerling, naast het werkblad van M2.4. [Antwoorden](antwoorden.md): de uitwerkingen, de uitkomsten van de toets, de veelgemaakte fouten en de regelvragen.
- Map `materiaal/`: `sjabloon_kamer.py`, `sjabloon_plantenbak.py`, `sjabloon_slagboom.py` voor de leerlingen en `oplossing_kamer.py`, `oplossing_plantenbak.py`, `oplossing_slagboom.py` voor mij. Daarnaast hebben de leerlingen `sim_microbit.py` (de versie van M1.1) en `scenarios.py` uit `materiaal/` van M2.4 nodig, in dezelfde map als het programma.
- Computers met Python 3.11 of nieuwer en een editor (bijvoorbeeld Thonny), één per tweetal. Wisbordjes en stiften, briefjes voor het exit-ticket, mijn lijst voor de regelvragen.
- Het programma werkt zonder aanpassing op een echte micro:bit: de `try`-regel pakt dan de echte `microbit`-module en slaat de simulatie over. Wie een echte opstelling heeft, test daarmee ook; de toets van de simulatie ontbreekt dan, dus de testtabel doen ze met eigen metingen. `sleep`, `running_time` en `pinN.read_analog()` doen op de micro:bit hetzelfde als in de simulatie (microbit-micropython.readthedocs.io) (bron: BBC micro:bit MicroPython docs (microbit en pin), https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, geraadpleegd 2026-12-07).
- Slide 3 is click-driven (`Geheugen`), slide 7 gebruikt de gedeelde `CodeSpoor`, slide 9 `Voorspel`, slide 11 `Vangnet`, slide 6 `Practicumroute`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. Doel per hulpmiddel: `Geheugen` (slide 3) en `CodeSpoor` (slide 7) dienen doel 1, `Voorspel` (slide 9) en de toets van `sim_microbit.py` en `scenarios.py` dienen doel 2, `Vangnet` (slide 11) dient doel 3.
- Deze les toont geen foutmeldingen. Er is dus geen verschil tussen Python-versies in de voorbeelden.
