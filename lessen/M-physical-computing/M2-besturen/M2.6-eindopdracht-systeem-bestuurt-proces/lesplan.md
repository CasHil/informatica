# Lesplan M2.6: Eindopdracht, een systeem dat een proces bestuurt

| | |
| --- | --- |
| **Code** | M2.6 |
| **Domein** | M Physical computing, subdomein M2 Besturen |
| **Eindtermen** | M2 (een systeem bouwen dat een proces bewaakt en bestuurt, met het oog op realtime besturing), M1 (fysieke systemen met sensoren en actuatoren), A1 (testen en ontwikkelen), A3 (samenwerken), D1 (programmacomponenten ontwikkelen in een imperatieve taal) |
| **Niveau** | havo en vwo, met een eigen extra opdracht voor vwo |
| **Duur** | 50 minuten; les 3 van een practicum van drie lessen (M2.4 tot en met M2.6) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.5 Practicum: de besturing programmeren en testen |
| **Volgende les** | geen (sluit keuzethema M af) |
| **Voorkennis** | het programma en de testtabel uit M2.5 (toestand, `if`/`elif`, gewoon, rand en ongeldig geval); de som deadline min actuator en de ronde (M2.3); de eisen en de ijking uit M2.4; een fout inperken (D2.2) |

**Overdracht van de lessen ervoor.** M2.4 gaf de eisen (met de tabel van de toets: K1 tot en met K3, B1 tot en met B4, S1 tot en met S3), het model, de ronde en de ijking, en zette de beoordeling (acht onderdelen, weging 70 samen en 30 alleen) op het werkblad; de korte versie daar is gelijk aan die van vandaag. M2.5 gaf het programma per proces, de testtabel met zes tests, de regelvraag (mijlpaal 4) en het inperken van een fout met één verandering tegelijk; de oplossingen in `materiaal/` van M2.5 halen alle eisen op alle drie de scenario's (zie de antwoorden). Wat in M2.5 niet af kwam (mijlpaal 4) is het eerste blok van deze les, zoals M2.5 beloofde. De exit-tickets van M2.5 beloven ook: schrijven twee partners een andere regel op, dan begin ik hier bij dat tweetal. M2.3 gaf de som deadline min actuator, die slide 3 en 10 gebruiken. D2.2 en D2.3 gaven de termen "zoekgebied", "inperken", "gewoon geval", "randgeval" en "ongeldig". Er is geen volgende les: M2.7 en M2.8 zijn alleen voor vwo en staan los van het practicum; slide 16 hoeft ze niet te noemen.

**De nagebootste micro:bit.** `sim_microbit.py` is de versie van M1.1 (het standaardbestand van thema M) en `scenarios.py` is gelijk aan die van M2.3 en M2.4 (met de werelden `Kamer`, `Plantenbak` en `Slagboom` en de toets). Deze les voegt `draai_scenarios.py` toe, dat een leerlingprogramma draait op scenario 0, 1 en 2.

**Eindopdracht en beoordeling.** Het practicum in het kort: M2.4 gaf model en opstelling, M2.5 het programma en de eerste toets, vandaag de toets op alle scenario's, één verbetering, de eindbalans en de demo. De acht onderdelen met niveaus 0 tot 3 en de omrekening naar een cijfer (1 + 9 × punten / 100) staan in de [antwoorden](antwoorden.md). Het werkblad toont de niveaus voor de leerling.

| Les | Inhoud | Mijlpaal | Wie tekent af |
| --- | --- | --- | --- |
| M2.4 | Eisen, model en opstelling | 1 en 2 | ik |
| M2.5 | Programmeren en testen | 3 en 4 | buurtweetal, ik |
| M2.6 | Toets, verbeteren, laten zien | 5: de toets is gedaan en verbeterd, de eindbalans is ingevuld; 6: ingeleverd en gedemonstreerd | ik |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de besturing **testen** op een andere dag en een storing, en **uitleggen** waarom één goede dag niet genoeg is (robuust) (toepassen en begrijpen). Je laat het zien door de uitkomst van scenario 0, 1 en 2 per eis te noteren (stap 1) en in één zin te zeggen waarom één goede dag niets bewijst (controle 1, exit-ticket vraag 2);
2. een fout **verbeteren** door één ding te veranderen, en in de eindbalans eerlijk **opschrijven** welke eis viel, welk scenario en welk getal (toepassen). Je laat het zien door stap 2 en 3 in te vullen en in het exit-ticket de verandering met het getal erna te noemen (controle 3, exit-ticket vraag 1);
3. het systeem **laten zien** met een proef: voorspellen, draaien, vergelijken met de toets (toepassen). Je laat het zien door in de demoronde je voorspelling met een getal te zeggen en de uitkomst ermee te vergelijken (controle 2, exit-ticket vraag 3).

Waarom dit ertoe doet: een besturing die op de oefendag werkt, zegt weinig. Een bedrijf levert pas op als ook de moeilijke dag lukt en het gebrek eerlijk in de balans staat.

De doelen komen op slide 5, na de ontdekking: de klas ziet zelf dat dezelfde besturing op de ene dag slaagt en op de andere niet. De slide toont per doel het werkwoord en het criterium.

**Dit is een practicumles, en de tijdsverdeling wijkt af van het lesmodel.** De uitleg duurt 19 minuten en bevat drie controlemomenten naast de ophaalvraag; de leerlingen werken 17 minuten aan toets, verbetering en eindbalans, daarna volgt een demoronde van 10 minuten. Het exit-ticket sluit de les en het thema af.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over een storing, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4 | Laat dezelfde slagboom op twee dagen zien, vraagt te voorspellen, geeft de naam robuust | Voorspelt ja of nee per dag, ziet dag 2 vallen |
| 0:09 | Leerdoelen | 5 | Benoemt de doelen | Luistert |
| 0:10 | Route | 6 | Toont mijlpaal 5 en 6 | Luistert |
| 0:11 | Beoordeling | 7, 8 | Toont de acht onderdelen met weging | Luistert, stelt vragen |
| 0:13 | Controle van begrip 1 | 9 | Wisbordvraag: wat doe je eerst als de toets fout zegt? | Schrijft, steekt op |
| 0:14 | Voordoen | 10 | Verbetert de slagboom met één verandering, hardop | Zegt de volgende stap mee |
| 0:17 | Controle van begrip 2 | 11 | Wisbordvraag over de demo | Schrijft, steekt op |
| 0:18 | Controle van begrip 3 | 12 | Wisbordvraag over de eindbalans | Schrijft, steekt op |
| 0:19 | Practicum | 13 | Loopt langs, tekent mijlpaal 4 en 5 af | Stap 1 tot en met 4 van het werkblad |
| 0:36 | Demoronde | 14 | Luistert mee, let op de criteria | Laat de proef zien, geeft top en tip |
| 0:46 | Afsluiting | 15, 16 | Exit-ticket, inleveren en deadline | Vult briefje in, alleen |

Optelling: 3 + 6 + 1 + 1 + 2 + 1 + 3 + 1 + 1 + 17 + 10 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar zijn de doelen, de route en de beoordeling (slide 5 tot en met 8): 4 minuten, daarna volgt controle 1.

Loopt de les uit: de beoordeling (slide 7 en 8) doe ik in één minuut door te verwijzen naar het werkblad; controle 2 en 3 doe ik samen in één minuut; de demoronde gaat van vier naar drie minuten per tweetal. Nooit overslaan: controle 1 (slide 9), het aftekenen van mijlpaal 5, de proef met voorspelling in de demo en het exit-ticket.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welk geval is een storing voor een thermostaat? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (de sensor geeft opeens 0).
- Wie A kiest, noemt een verstoring van buiten: dat is een andere dag, geen storing.
- Wie B kiest, noemt een andere invoer die toegestaan is.
- Wie D kiest, noemt een instelling.
- Vervolgvraag, mondeling: "Wat doet jullie besturing in dat geval?" Het antwoord is de toestand fout.
- Tweede vraag, mondeling, uit D1.23: "Een programma werkte net nog en nu niet meer. Waar zoek je de fout?" In wat nieuw is sinds het programma voor het laatst werkte (het zoekgebied). Dat heb ik straks nodig bij het verbeteren. Ik kies de leerling met een naamstokje en wacht minstens drie seconden.

Brugzin: "Vandaag draait jullie besturing een andere dag en een storing."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een besturing die op één dag goed is, hoeft niet op elke dag goed te zijn: robuust (zelf ontdekt) | Geen nieuwe code |
| 1 | 9, 10 | Een fout verbeter je met de eis die viel, het zoekgebied en één verandering | Geen optimalisatie, alleen eisen halen |
| 2 | 11 | Een demo is een proef: voorspel, draai, vergelijk | Geen code voorlezen |
| 3 | 12 | Een eerlijke eindbalans noemt eis, scenario en getal | Geen mooier plaatje van de uitkomst |

Bewust niet in deze les:

- **Nieuwe functies.** Wie nu iets nieuws bouwt, riskeert de demo.
- **Meer sensoren of actuatoren.** Elk proces houdt één van elk.
- **Nieuw programmeren.** Alles wat de leerlingen vandaag typen kennen ze uit M2.5.

**Ontdekken (slide 3 en 4, 6 minuten).**

1. Slide 3 (`TweeDagen`). "Een slagboom met `sleep(2000)`, dag 1 met drie auto's, dag 2 met vijf. De deadline is 3,5 seconde." Voor klik 1 vraag ik: "Haalt hij dag 1? Dag 2?" Twee keer ja of nee op het wisbordje.
2. Klik 1: dag 1 gaat goed (3,0, 2,0 en 2,5 s). Klik 2: dag 2 valt, de laatste auto wacht 3,9 s. "Waarom ging dag 1 wel goed?" De auto's kwamen toevallig niet vlak na een blik.
3. Klik 3: met `sleep(1500)` slagen beide dagen. "Welke som uit M2.3 vertelt dat dit niet toeval is?" 3500 min 2000.
4. Een leerling zegt in eigen woorden wat er anders is aan een besturing die op elke dag werkt. Dan slide 4: de naam. Robuust.

**Wat de klas voorspelt, waarop ze let en wie verklaart (slide 3).** De klas voorspelt per dag ja of nee. Ze let op de wachttijd van de laatste auto op dag 2. Een leerling verklaart waarom dag 1 wel goed ging en waarom `sleep(1500)` beide dagen haalt.

**Verbinding:** op slide 3 (klik 3) en slide 10 koppel ik de som deadline min actuator uit M2.3 aan de verbetering van `RONDE` van vandaag (van de vorige les naar deze), en op slide 11 de proef van de demo aan het voorspellen op slide 3.

## Voordoen (hardop denken)

**Slide 10, 3 minuten.** Ik verbeter de slagboom van slide 3 met `Vangnet` en zeg elke stap hardop. Ik lees de code regel voor regel en noem de waarden (`RONDE` is 2000, S2 is 3900). Haken leerlingen af, dan vraag ik bij de som welke eis viel en laat ik een leerling het getal uit de tabel aanwijzen, voordat ik klik. Voor klik 1 voorspelt de klas of S2 beter wordt. Ze let op het getal bij S2, en een leerling verklaart waarom één verandering genoeg was.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "S2 valt: 3900 ms, hoogstens 3500. Welke eis valt? S2. Wat bepaalt de wachttijd? De ronde en de boom. De boom kan ik niet veranderen: het zoekgebied is RONDE." |
| 1 | "Wat zegt de som? 3500 min 2000 is 1500. Ik verander één ding: RONDE wordt 1500. Alles goed, S2 is nu 2400." |
| 2 | "Ik schrijf in de eindbalans wat viel, wat ik veranderde en wat de toets daarna zei. Dat is geen schande, dat is de balans." |

## Begeleide inoefening en controle van begrip

Drie controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag. Ik ga verder als ongeveer 80% het goed heeft. Iedereen schrijft een antwoord op het wisbordje. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Heeft de klas minder dan 80% goed, dan volgt de actie uit de laatste kolom en een extra opgave van hetzelfde soort; pas daarna gaan de tweetallen aan het werk.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | De toets zegt fout op dag 2. Wat doe je eerst? | B (de eis en het zoekgebied bepalen) | 2 | Samen de slagboom van slide 3: welke eis valt, welk getal bepaalt dat? |
| 2 | 11 | Wat hoort in een demo? | D (een proef: voorspel, draai, vergelijk) | 3 | Terug naar slide 3: eerst voorspellen, dan klikken |
| 3 | 12 | De toets zegt K1 fout na je verbetering. Wat schrijf je op? | A (het gebrek, met eis, scenario en getal) | 2 | Voorbeeld op het bord: "K1, scenario 2, 3 graden te laag, ronde 1000 geprobeerd" |

De goede letters zijn C (ophaalvraag), B, D en A: nooit twee dezelfde na elkaar.

**Ik doe, wij doen, jij doet.** De verbetering doe ik voor (slide 10). De klas voorspelt op slide 3 wat er gebeurt. Daarna werken de tweetallen op hun eigen besturing.

Wat de foute antwoorden betekenen:

- Moment 1, A: gooit weg wat voor een deel werkt. C: past de toets aan in plaats van het systeem. D: past de eis aan; dat mag alleen met een reden.
- Moment 2, A: leest voor in plaats van te laten zien. B: slaat de besturing over. C: bouwt iets nieuws in de demo.
- Moment 3, B: laat het gebrek weg. C: vaag ("bijna goed"). D: zoekt de fout bij de toets zonder bewijs.

**Het aftekenen van mijlpaal 5** gaat tijdens het practicum, per tweetal: de toets is op alle scenario's gedraaid, één fout is verbeterd (of het gebrek staat in de eindbalans), de eindbalans is ingevuld. Mijlpaal 4 uit M2.5, voor wie hem nog niet heeft, gaat eerst: een regelvraag aan elke leerling (zie de lijst in de antwoorden).

## Zelfstandig werken

**Slide 13, 17 minuten.** Alleen starten als controle 1 tot en met 3 goed gingen. Zo niet, doe eerst één voorbeeld klassikaal en kort de demoronde in.

De instructie telt mee in de 17 minuten en staat ook op de slide (vier punten):

- Wat: stap 1 tot en met 4 van het werkblad, met je eigen besturing.
- Hoe: in het tweetal, met de rollen van M2.4. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond. De tweetallen zijn die van M2.4.
- Hoe lang: 17 minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan het buurtweetal, dan ik.
- Het werk: ik teken mijlpaal 5 af en het werkblad gaat in het dossier. Wat niet af is, is huiswerk.
- Klaar: het logboek, daarna een tweede proef of het vwo-scenario.

| Stap op het werkblad | Soort | Inhoud | Richttijd | Opmerking |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Toets op scenario 0, 1 en 2 met `draai_scenarios.py` | 2 minuten | Uitkomsten noteren in de tabel |
| 2 | verdieping | Eén fout verbeteren, één verandering tegelijk | 6 minuten | Toets opnieuw draaien |
| 3 | synthese | Eindbalans invullen | 4 minuten | Eerlijk, met getallen |
| 4 | synthese | De proef voor de demo | 2 minuten | Voorspelling hardop aan de partner |
| Mijlpaal 4 en 5 | n.v.t. | Regelvragen en afteken | tussendoor | Ik loop langs |

Feedback tijdens het werk gaat over de aanpak, niet over de persoon, en er komt geen cijfer bij. Bij stap 2 vraag ik: "Hoe weet je dat deze verandering de fout verhielp?" Bij stap 3: "Hoe controleer je dat dit getal klopt?" Een tweetal dat bij controle 1 tot en met 3 onder de 80% zat, werkt de eerste minuten met mij aan de makkelijkste opdracht: stap 1 en dan de eis die viel.

Dit is een practicumles: de werkbladopdrachten zijn geen losse programmeeropdrachten met letters, dus het traceren, uitleggen of schrijven per opdracht vervalt hier.

Haalbaarheid: 14 minuten werk voor 17 minuten, met 3 minuten ruimte voor computers die niet opstarten of een tweetal dat hulp nodig heeft. Het is ruim genoeg, tenzij de verbetering niet lukt: dan zet het tweetal het gebrek in de eindbalans en gaat het door.

Tijdbewaking:

- 0:25: elk tweetal heeft de toets gedraaid.
- 0:31: de eindbalans is bezig.
- 0:34: "Bedenk je proef en zeg de voorspelling hardop aan je partner."

Wat ik veel zie, en wat ik dan vraag:

- Meerdere dingen tegelijk veranderen na een fout: "Welke verandering deed wat?"
- De toets aanpassen of `SCENARIO` terugzetten naar 0: "Welke dag haalt hij niet?"
- Een eindbalans waarin alles groen is zonder bewijs: "Welk scenario heb je gedraaid, en welk getal zag je?"
- Een proef zonder voorspelling vooraf: "Wat verwachtte je, en waarom?"
- Eén leerling doet alles: de ander krijgt de pen.

**Huiswerk:** het reflectieformulier (alleen, ongeveer 15 minuten, thuis) en wat niet af is van de eindbalans. Wie klaar is, doet alleen het formulier. Vwo doet daarnaast het eigen scenario (ongeveer 20 minuten extra, zie Differentiatie). Het dossier gaat in voor de deadline die ik aan het eind van de les hardop zeg en op het bord schrijf.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Drie vragen en een open vraag op een briefje, alleen, naam erop; ook wie in een tweetal werkt, schrijft een eigen briefje.

1. Wat veranderde je als laatste, en waarom? (doel 2)
2. Waarom bewijst één goede dag niets? (doel 1)
3. Welke voorspelling deed je en klopte die? (doel 3)
4. Wat is nog onduidelijk?

Na de les noteer ik per vraag het percentage: vraag 1 goed … %, fout … % (twee dingen veranderd, of geen getal erbij); vraag 2 goed … %, fout … % ("het ging toevallig goed" zonder andere omstandigheden); vraag 3 goed … %, fout … % (voorspelling zonder getal). Er is geen volgende les in dit thema. Is minder dan 80% goed bij een vraag, dan weeg ik dat mee bij het beoordelen van het dossier: bij vraag 2 let ik extra op of scenario 1 en 2 echt zijn gedraaid, en schrijf ik bij de uitleg een opmerking over wat robuust betekent.

Slide 16 sluit het thema: wat de leerlingen maakten (een besturing, een toets en een eerlijke balans) en wat ze inleveren. Er is geen volgende les. Leerlingen die op vraag 2 "het kan op een andere dag anders zijn" zeggen, hebben de kern. De briefjes lees ik vóór het beoordelen van het dossier.

## Differentiatie havo/vwo

- **Havo:** de toets op de drie scenario's, één verbetering, de eindbalans en een proef met één verstoring.
- **Vwo:** het eigen scenario (werkblad, "Voor vwo"): een wereld die de besturing moeilijk vindt, met een beoordeling aan de hand van de eisen van M2.4. Daarnaast het ronde-onderzoek uit M2.5, als dat nog niet gedaan is.
- **Sneller klaar (beide):** een tweede proef met een andere verstoring, of de partner de besturing laten uitleggen aan de hand van het toestandsdiagram.
- **Meer steun nodig:** kies de slagboom (twee toestanden, geen ijking); ik help bij het zoekgebied met één vraag per stap.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een besturing die elke dag werkt | robuust | De eisen blijven gehaald op een andere dag en bij een storing | `RONDE = 1500` haalt scenario 0 en 1 | `RONDE = 2000`: goed op scenario 0, fout op scenario 1 |
| Het verslag van wat gehaald is | eindbalans | Per eis het scenario, het getal en het bekende gebrek | "S2, scenario 1, 3900 ms, ronde 2000" | "Het werkt bijna" |
| Een demo met voorspelling | proef | Je zegt vooraf wat je verwacht, draait en vergelijkt met de toets | "Ik verwacht K3 goed; de toets zegt 0,0 s" | De code voorlezen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Als het op de oefendag goed gaat, is het klaar | Alleen `SCENARIO = 0` gedraaid | Slide 3 eerst laten voorspellen: dezelfde besturing, twee dagen | Scenario 1 en 2 draaien | Hypothese |
| Een fout is een mislukking en hoort niet in de balans | Een balans waarin alles groen is | Bij de beoordeling zeggen dat een eerlijk gebrek meetelt | Een eerlijke balans met een bekend gebrek telt meer dan groen zonder bewijs | Hypothese |
| Bij een fout alles tegelijk aanpassen | Twee of drie wijzigingen na één toets; antwoord A bij controle 1 | Slide 10 laten zien met één verandering | Eén ding tegelijk; de toets vergelijkt voor en na | Hypothese |
| De toets of de eis aanpassen tot het past | De grens is opgeschoven zonder reden; antwoord C of D bij controle 1 | De regel noemen: eis aanpassen mag alleen met een reden | Alleen met een reden op papier, niet om de toets te halen | Hypothese |
| Een demo is de code voorlezen | Een tweetal leest regels op; antwoord A bij controle 2 | De vier stappen van de proef op slide 14 | Voorspel, draai, vergelijk | Hypothese |
| Samen gemaakt betekent dat iedereen alles weet | Een leerling kan zijn eigen regel niet uitleggen | Elke leerling weet vooraf dat er een regelvraag komt | Regelvraag aan elke leerling; eerst een gesprek en nog geen cijfer | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- M2.6` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, naast de werkbladen van M2.4 en M2.5. [Antwoorden](antwoorden.md): de uitkomsten van de toets, het beoordelingsmodel met niveaus en cijfer, de lijst voor de regelvragen, criteria voor de demo en het beleid over eigen werk en AI-hulp.
- Map `materiaal/`: `sim_microbit.py` (de versie van M1.1), `scenarios.py` (gelijk aan M2.3 en M2.4) en `draai_scenarios.py`: draait het programma van het tweetal op scenario 0, 1 en 2 door de regel `SCENARIO = ...` aan te passen (doel 1). Alles in dezelfde map als het programma.
- Computers met Python 3.11 of nieuwer en een editor (bijvoorbeeld Thonny), één per tweetal. Wisbordjes en stiften, briefjes voor het exit-ticket, mijn lijst voor de regelvragen.
- De deadline voor het dossier en de manier van inleveren beslis ik vooraf; de demoronde is tweetal tegenover tweetal (alternatief: voor de klas, dan duurt de ronde langer en vervalt de les-eindtijd van 0:46).
- Het programma werkt zonder aanpassing op een echte micro:bit: de `try`-regel pakt dan de echte `microbit`-module en slaat de simulatie over. Wie een echte opstelling heeft, doet de proef daarmee; de toets van de simulatie ontbreekt dan. `sleep`, `running_time` en `pinN.read_analog()` doen op de micro:bit hetzelfde als in de simulatie (microbit-micropython.readthedocs.io) (bron: BBC micro:bit MicroPython docs (microbit en pin), https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, geraadpleegd 2026-12-07).
- Slide 3 is click-driven (`TweeDagen`), slide 10 gebruikt `Vangnet`, slide 6 `Practicumroute`; slide 2, 9, 11 en 12 gebruiken `Keuze`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. Doel per hulpmiddel: `TweeDagen` (slide 3) dient doel 1, `Vangnet` (slide 10) dient doel 2, `Practicumroute` (slide 6) de route naar mijlpaal 5 en 6 (alle doelen).
