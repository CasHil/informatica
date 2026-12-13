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

Vandaag draait elk tweetal de toets op alle drie de scenario's, verbetert één fout, vult de eindbalans in en laat het systeem zien in een demo. De uitwerkingen van M2.5 halen alle eisen op alle scenario's. Het beoordelingsmodel (acht onderdelen, niveaus 0 tot en met 3, het cijfer) staat in de [antwoorden](antwoorden.md); het werkblad toont de korte versie. Wie mijlpaal 4 in M2.5 niet haalde, doet die als eerste. Kon een tweetal bij het exit-ticket van M2.5 geen pijl aanwijzen, begin dan bij hen. M2.7 en M2.8 zijn alleen voor vwo en staan los van het practicum.

| Les | Mijlpaal | Wie tekent af |
| --- | --- | --- |
| M2.4 | 1 en 2 | jij |
| M2.5 | 3 en 4 | buurtweetal, jij |
| M2.6 | 5: de toets gedaan en verbeterd, de eindbalans ingevuld. 6: ingeleverd en gedemonstreerd | jij |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de besturing **testen** op een andere dag en bij een storing, en **uitleggen** waarom één goede dag niet genoeg is (toepassen en begrijpen). Je laat het zien bij stap 1 en exit-ticket vraag 2.
2. een fout **verbeteren** door één ding te veranderen, en in de eindbalans eerlijk **opschrijven** welke eis fout ging, in welk scenario en met welk getal (toepassen). Je laat het zien bij stap 2 en 3, moment 1 en 3 en exit-ticket vraag 1.
3. het systeem **laten zien** met een proef: voorspellen, draaien en vergelijken met de toets (toepassen). Je laat het zien in de demoronde, bij moment 2 en exit-ticket vraag 3.

De doelen komen pas op slide 5: de klas ziet eerst dat dezelfde besturing op de ene dag slaagt en op de andere niet.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een storing, een mondelinge vraag over het zoekgebied | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Dezelfde slagboom op twee dagen, geeft de naam robuust | Voorspelt per dag ja of nee |
| 0:09 | Leerdoelen en route | 5 en 6 | Noemt de doelen, mijlpaal 5 en 6 | Luistert |
| 0:11 | Beoordeling | 7 en 8 | De acht onderdelen met weging | Luistert, stelt vragen |
| 0:13 | Controle van begrip | 9 | Moment 1 | Schrijft op |
| 0:14 | Voordoen | 10 | Verbetert de slagboom met één verandering | Zegt de volgende stap |
| 0:17 | Controle van begrip | 11 en 12 | Moment 2 en 3 | Schrijft op |
| 0:19 | Practicum | 13 | Loopt langs, tekent mijlpaal 4 en 5 af | Stap 1 tot en met 4 |
| 0:36 | Demoronde | 14 | Luistert mee | Laat de proef zien, geeft top en tip |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket, inleveren | Vult alleen een briefje in |

Het langste stuk uitleg achter elkaar zijn de doelen, de route en de beoordeling (slide 5 tot en met 8): 4 minuten. Daarna volgt meteen moment 1.

> **Loopt de les uit?** Doe de beoordeling (slide 7 en 8) in één minuut en verwijs naar het werkblad. Doe moment 2 en 3 samen in één minuut. Geef in de demoronde drie minuten per tweetal. Sla moment 1, mijlpaal 5, de voorspelling in de demo en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welk geval is een storing voor een thermostaat? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (de sensor geeft opeens 0).
- A: een verstoring van buiten; dat is een andere dag, geen storing.
- B: een invoer die gewoon mag. D: een instelling.

Vraag daarna: "Wat doet jullie besturing dan?" Naar de toestand `fout`. En: "Een programma werkte net nog en nu niet meer. Waar zoek je de fout?" In wat er sinds de laatste keer veranderd is: het zoekgebied. Dat heb je straks nodig bij het verbeteren.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Een besturing die op één dag goed is, is dat niet op elke dag: robuust | Nieuwe code |
| 1 | 9 en 10 | Een fout verbeter je met de eis die fout ging, het zoekgebied en één verandering | Optimaliseren |
| 2 | 11 | Een demo is een proef: voorspel, draai, vergelijk | Code voorlezen |
| 3 | 12 | Een eerlijke eindbalans noemt eis, scenario en getal | Een mooier verhaal |

Vandaag bouwt niemand iets nieuws: wie dat doet, zet de demo op het spel.

**Slides 3 en 4, 6 minuten.** Een slagboom met `sleep(2000)`, dag 1 met drie auto's en dag 2 met vijf. De deadline is 3,5 seconde.

1. Vraag vóór klik 1: "Haalt hij dag 1? En dag 2?" Twee keer ja of nee op het wisbordje.
2. Klik 1: dag 1 gaat goed (3,0, 2,0 en 2,5 s). Klik 2: op dag 2 wacht de laatste auto 3,9 s. Vraag: "Waarom ging dag 1 wel goed?" De auto's kwamen toevallig niet vlak na een blik.
3. Klik 3: met `sleep(1500)` halen beide dagen het. Vraag: "Welke som uit M2.3 zegt dat dit geen toeval is?" 3500 min 2000.
4. Een leerling zegt in eigen woorden wat een besturing nodig heeft om elke dag te werken. Dan slide 4: robuust.

**Slides 7 en 8, 2 minuten.** Laat zien welke onderdelen samen tellen (70 procent) en welke alleen (30 procent). Zeg erbij: "Een eerlijke eindbalans met een bekend gebrek telt meer dan een balans waarin alles goed is zonder bewijs."

**Verbinding:** op slide 3 (klik 3) en slide 10 gebruik je de som deadline min actuator uit M2.3. Op slide 11 koppel je de proef aan het voorspellen op slide 3.

## Voordoen (hardop denken)

**Slide 10, 3 minuten.** Je verbetert de slagboom van slide 3. Laat de klas vóór klik 1 voorspellen of S2 beter wordt. Haakt iemand af, vraag dan welke eis fout ging en laat het getal aanwijzen.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "S2 gaat fout: 3900 ms, en hoogstens 3500 mag. Wat bepaalt de wachttijd? De ronde en de boom. De boom kan ik niet veranderen, dus het zoekgebied is `RONDE`." |
| 1 | "De som zegt 3500 min 2000 is 1500. Ik verander één ding: `RONDE` wordt 1500. Nu is S2 2400. Alles goed." |
| 2 | "In de eindbalans schrijf ik wat fout ging, wat ik veranderde en wat de toets daarna zei. Dat is geen schande, dat hoort erbij." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | De toets zegt fout op dag 2. Wat doe je eerst? | B (eis en zoekgebied bepalen) | 2 | Samen de slagboom van slide 3: welke eis, welk getal? |
| 2 | 11 | Wat hoort in een demo? | D (voorspel, draai, vergelijk) | 3 | Terug naar slide 3: eerst voorspellen, dan klikken |
| 3 | 12 | De toets zegt K1 fout na je verbetering. Wat schrijf je op? | A (eis, scenario en getal) | 2 | Op het bord: "K1, scenario 2, 3 graden te laag, ronde 1000 geprobeerd" |

Wat een fout antwoord betekent:

- Moment 1, A: gooit weg wat deels werkt. C: past de toets aan. D: past de eis aan; dat mag alleen met een reden.
- Moment 2, A: leest voor. B: slaat de besturing over. C: bouwt iets nieuws in de demo.
- Moment 3, B: laat het gebrek weg. C: vaag ("bijna goed"). D: geeft de toets de schuld zonder bewijs.

Mijlpaal 5 teken je af tijdens het practicum: de toets is op alle scenario's gedraaid, één fout is verbeterd (of het gebrek staat in de eindbalans) en de eindbalans is ingevuld. Doe eerst mijlpaal 4 bij wie die nog mist: een regelvraag aan elke leerling (de lijst staat in de antwoorden).

## Zelfstandig werken

**Slide 13, 17 minuten.** Begin pas als moment 1 tot en met 3 goed gingen. Anders doe je eerst een voorbeeld samen en wordt de demoronde korter.

De tweetallen doen stap 1 tot en met 4 met hun eigen besturing. De eerste twee minuten werkt iedereen zonder hulp; daarna eerst het buurtweetal, dan jij. Wie moment 1 tot en met 3 fout had, begint met jou aan stap 1 en de eis die fout ging.

| Stap | Soort | Inhoud | Minuten |
| --- | --- | --- | --- |
| 1 | vastzetting | De toets op scenario 0, 1 en 2 | 2 |
| 2 | verdieping | Eén fout verbeteren | 6 |
| 3 | synthese | De eindbalans | 4 |
| 4 | synthese | De proef voor de demo | 2 |
| 5 (vwo) | verdieping | Een eigen scenario | thuis |

Bewaak de tijd:

- 0:25: elk tweetal heeft de toets gedraaid.
- 0:31: elk tweetal werkt aan de eindbalans.
- 0:34: "Bedenk je proef en zeg je voorspelling hardop tegen je partner."

Wat je vaak ziet, en wat je dan vraagt:

- Meerdere dingen tegelijk veranderd: "Welke verandering deed wat?"
- De toets aangepast of `SCENARIO` teruggezet op 0: "Welke dag haalt hij niet?"
- Een eindbalans waarin alles goed is zonder bewijs: "Welk scenario heb je gedraaid, en welk getal zag je?"
- Een proef zonder voorspelling: "Wat verwacht je, en waarom?"
- Eén leerling doet alles: geef de ander de pen.

Lukt de verbetering niet, dan schrijft het tweetal het gebrek in de eindbalans en gaat het door.

**Slide 14, 10 minuten: de demoronde.** Steeds twee tweetallen samen, vier minuten per tweetal. Het tweetal zegt de voorspelling, draait de toets en vergelijkt; het andere tweetal schrijft een top en een tip op. Loop rond en geef per leerling een niveau voor onderdeel 8 (de criteria staan in de antwoorden).

Huiswerk: het reflectieformulier (alleen, ongeveer 15 minuten) en wat niet af is van de eindbalans. Vwo doet ook stap 5, en het onderzoek naar de ronde uit M2.5 als dat nog niet gedaan is (samen ongeveer 20 minuten). Zeg de deadline voor het dossier hardop en schrijf hem op het bord.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Iedereen schrijft een eigen briefje met naam, ook in een tweetal:

1. Wat veranderde je als laatste, en waarom? (doel 2)
2. Waarom bewijst één goede dag niets? (doel 1)
3. Welke voorspelling deed je, en klopte die? (doel 3)
4. Wat is nog onduidelijk?

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Er is geen volgende les in dit thema. Lees de briefjes vóór je het dossier beoordeelt. Is vraag 2 onder de 80%, kijk dan in de dossiers extra of scenario 1 en 2 echt gedraaid zijn, en schrijf bij de beoordeling wat robuust betekent.

**Slide 16.** Sluit het thema af: wat de klas maakte (een besturing, een toets en een eerlijke eindbalans) en wat er ingeleverd moet worden.

## Differentiatie havo/vwo

- **Havo:** de toets op de drie scenario's, één verbetering, de eindbalans en een proef.
- **Vwo:** stap 5, een eigen scenario dat de besturing moeilijk vindt, beoordeeld met de eisen van M2.4. En het onderzoek naar de ronde uit M2.5, als dat nog niet gedaan is.
- **Sneller klaar:** een tweede proef met een andere verstoring, of laat je partner de besturing uitleggen met het toestandsdiagram erbij.
- **Meer steun nodig:** help bij het zoekgebied met één vraag per stap.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Besturing die elke dag werkt | robuust | De eisen blijven gehaald op een andere dag en bij een storing | `RONDE = 1500` haalt scenario 0 en 1 | `RONDE = 2000`: scenario 0 goed, scenario 1 fout |
| Verslag van wat gehaald is | eindbalans | Per eis het scenario, het getal en het bekende gebrek | "S2, scenario 1, 3900 ms, ronde 2000" | "Het werkt bijna" |
| Demo met voorspelling | proef | Vooraf zeggen wat je verwacht, draaien en vergelijken | "Ik verwacht K3 goed; de toets zegt 0,0 s" | De code voorlezen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Goed op de oefendag is klaar | Alleen `SCENARIO = 0` gedraaid | Slide 3 eerst laten voorspellen | Scenario 1 en 2 draaien | hypothese |
| Een gebrek hoort niet in de balans | Een balans waarin alles goed is | Zeg bij de beoordeling dat een eerlijk gebrek meetelt | Een eerlijk gebrek telt meer dan goed zonder bewijs | hypothese |
| Bij een fout alles tegelijk aanpassen | Twee of drie wijzigingen na één toets; moment 1, A | Slide 10: één verandering | De toets vergelijkt ervoor en erna | hypothese |
| De toets of de eis aanpassen tot het past | Een grens zonder reden verschoven; moment 1, C of D | Zeg: een eis aanpassen mag alleen met een reden | Alleen met een reden op papier | hypothese |
| Een demo is code voorlezen | Een tweetal leest regels op; moment 2, A | De proef op slide 14 | Voorspel, draai, vergelijk | hypothese |
| Samen gemaakt betekent dat iedereen alles kan | Een leerling kan een eigen regel niet uitleggen | Iedereen weet vooraf dat er een regelvraag komt | Eerst een gesprek, nog geen cijfer | hypothese |

## Materiaal

- Het deck (`slides.md`), het [werkblad](werkblad.md) naast de werkbladen van M2.4 en M2.5, en de [antwoorden](antwoorden.md): de uitkomsten van de toets, het beoordelingsmodel met cijfer, de lijst voor de regelvragen, de criteria voor de demo en de afspraken over eigen werk en AI-hulp.
- Wisbordjes en stiften, briefjes voor het exit-ticket, je lijst voor de regelvragen.
- `materiaal/`: `sim_microbit.py` (gelijk aan dat van M1.1), `scenarios.py` (gelijk aan dat van M2.4) en `draai_scenarios.py`, dat het programma van een tweetal op scenario 0, 1 en 2 draait. Alles in dezelfde map als het programma.
- Eén computer per tweetal met Python 3.11 of nieuwer en een editor zoals Thonny.
- Beslis vooraf de deadline en hoe het dossier wordt ingeleverd. De demoronde kan ook voor de klas, maar dan duurt die langer dan 10 minuten.
- Het programma werkt zonder aanpassing op een echte micro:bit; de toets van de simulatie ontbreekt dan (bron: BBC micro:bit MicroPython docs, https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, geraadpleegd 2026-12-07).
- Slide 3 is klikgestuurd. Bedien die in het venster dat de klas ziet.
- Python 3.11 of nieuwer. De les toont geen foutmeldingen, dus oudere versies maken geen verschil.
