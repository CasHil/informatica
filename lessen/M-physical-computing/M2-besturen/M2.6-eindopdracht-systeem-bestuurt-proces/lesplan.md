# Lesplan M2.6: Eindopdracht besturing 3: toets en demo

Dezelfde slagboom werkt op dag één perfect en laat op dag twee een auto te lang wachten. Is hij dan goed? De klas ontdekt waarom één geslaagde dag niets bewijst. In deze les laten de tweetallen hun eigen besturing los op andere dagen, met een storing erbij. Ze verbeteren één ding, laten hun systeem zien aan de klas en schrijven eerlijk op wat er nog niet lukt.

| | |
| --- | --- |
| **Code** | M2.6 |
| **Domein** | M Physical computing, subdomein M2 Besturen |
| **Eindtermen** | M2 (een systeem bouwen dat een proces bewaakt en bestuurt, met het oog op realtime besturing), M1 (fysieke systemen met sensoren en actuatoren), A1 (testen en ontwikkelen), A3 (samenwerken), D1 (programmacomponenten ontwikkelen in een imperatieve taal) |
| **Niveau** | havo en vwo, met een eigen extra opdracht voor vwo |
| **Duur** | 50 minuten; les 3 van een practicum van drie lessen (M2.4 tot en met M2.6) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.5 Eindopdracht besturing 2: programmeren en testen |
| **Volgende les** | havo: geen; vwo: M2.7 Soepel regelen |
| **Voorkennis** | het programma en de testtabel uit M2.5 (toestand, `if`/`elif`, gewoon, rand en ongeldig geval); de som deadline min actuator en de ronde (M2.3); de eisen en de ijking uit M2.4; een fout inperken (D2.2) |

Vandaag draait elk tweetal de toets op alle drie de scenario's, verbetert één fout, vult de eindbalans in en laat het systeem zien in een demo. De uitwerkingen van M2.5 halen alle eisen op alle scenario's. Het beoordelingsmodel (acht onderdelen, niveaus 0 tot en met 3, het cijfer) staat in het lesplan onder Beoordeling; het werkblad toont de korte versie. Wie mijlpaal 4 in M2.5 niet haalde, doet die als eerste. Kon een tweetal bij het exit-ticket van M2.5 geen pijl aanwijzen, begin dan bij hen. M2.7 en M2.8 zijn alleen voor vwo en staan los van het practicum.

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
| 0:03 | Ontdekken | 3 en 4 | Dezelfde slagboom op twee dagen, geeft de naam robuust, moment 0 | Voorspelt per dag ja of nee |
| 0:09 | Leerdoelen en route | 5 en 6 | Noemt de doelen, mijlpaal 5 en 6 | Luistert |
| 0:11 | Beoordeling | 7 en 8 | De acht onderdelen met weging | Luistert, stelt vragen |
| 0:13 | Controle van begrip | 9 | Moment 1 | Schrijft op |
| 0:14 | Voordoen | 10 | Verbetert de slagboom met één verandering | Zegt de volgende stap |
| 0:17 | Controle van begrip | 11 en 12 | Moment 2 en 3 | Schrijft op |
| 0:19 | Practicum | 13 | Doet één rij samen, loopt langs, stelt regelvragen | Stap 1 tot en met 4 |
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
4. Een leerling zegt in eigen woorden wat een besturing nodig heeft om elke dag te werken. Dan slide 4: robuust. Vraag meteen: "Is de slagboom met `RONDE = 2000` robuust?" Nee, want dag 2 faalt.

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
| 0 | 4 | Mondeling: de slagboom met `RONDE = 2000` haalt dag 1 en mist dag 2. Is die robuust? | Nee: hij mist een andere dag | 1 | Terug naar slide 3: op welke dag viel de eis, en wat zegt dat? |
| 1 | 9 | De toets zegt fout op dag 2. Wat doe je eerst? | B (eis en zoekgebied bepalen) | 2 | Samen de slagboom van slide 3: welke eis, welk getal? |
| 2 | 11 | Wat hoort in een demo? | D (voorspel, draai, vergelijk) | 3 | Terug naar slide 3: eerst voorspellen, dan klikken |
| 3 | 12 | De toets zegt K1 fout na je verbetering. Wat schrijf je op? | A (eis, scenario en getal) | 2 | Op het bord: "K1, scenario 1, 16,8 s buiten 19 tot 21 graden, ronde 6000 geprobeerd" |

Wat een fout antwoord betekent:

- Moment 0, ja: vindt één goede dag genoeg; wijs op de 3,9 s van dag 2.
- Moment 1, A: gooit weg wat deels werkt. C: past de toets aan. D: past de eis aan; dat mag alleen met een reden.
- Moment 2, A: leest voor. B: slaat de besturing over. C: bouwt iets nieuws in de demo.
- Moment 3, B: laat het gebrek weg. C: vaag ("bijna goed"). D: geeft de toets de schuld zonder bewijs.

Mijlpaal 5 teken je na de les af uit het dossier: de toets is op alle scenario's gedraaid, één fout is verbeterd (of het gebrek staat in de eindbalans) en de eindbalans is ingevuld. Tijdens het practicum stel je één regelvraag per tweetal, aan de leerling die in M2.5 nog geen vraag kreeg (de vragen staan onder Beoordeling). Kreeg een tweetal in M2.5 geen vraag, vraag dan allebei.

## Zelfstandig werken

**Slide 13, 17 minuten.** Begin pas als moment 1 tot en met 3 goed gingen. Anders doe je eerst een voorbeeld samen en wordt de demoronde korter.

Vóór de timer start doe je één rij van de eindbalans samen, voor de slagboom: S2, scenario 1, 3900 ms, ronde 2000 naar 1500, daarna 2400 ms. Vraag: "Welke kolom vul je nu in, en waarom met een getal?" Help met vragen, niet met antwoorden. De tweetallen doen stap 1 tot en met 4 met hun eigen besturing; bij stap 1 voorspellen ze eerst welk scenario hun besturing niet haalt. De eerste twee minuten werkt iedereen zonder hulp; daarna eerst een hint achteraan het werkblad, dan het buurtweetal, dan jij. Wie moment 1 tot en met 3 fout had, begint met jou aan stap 1 en de eis die fout ging.

| Stap | Soort | Inhoud | Minuten |
| --- | --- | --- | --- |
| 1 | vastzetting | Voorspellen welk scenario fout gaat, dan de toets op scenario 0, 1 en 2 | 2 |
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

**Slide 14, 10 minuten: de demoronde.** Steeds twee tweetallen samen, vier minuten per tweetal. Het tweetal zegt de voorspelling, draait de toets en vergelijkt; het andere tweetal schrijft een top en een tip op. Bij een oneven aantal maak je één groep van drie tweetallen, met drie minuten per tweetal. Wie luistert, schrijft op een briefje de voorspelling, de uitkomst van de toets en wie er aan het woord was. Beoordeel onderdeel 8 met dat briefje en het reflectieformulier. Luister zelf bij twee of drie tweetallen mee. De criteria staan onder Beoordeling.

Huiswerk: het reflectieformulier (alleen, ongeveer 15 minuten) en wat niet af is van de eindbalans. Vwo doet ook stap 5, en het onderzoek naar de ronde uit M2.5 als dat nog niet gedaan is (samen ongeveer 20 minuten). Wie thuis geen computer heeft, bedenkt bij stap 5 het scenario en een voorspelling en draait het op school. Zeg de deadline voor het dossier hardop en schrijf hem op het bord.

### Beoordeling

Het practicum levert één cijfer per leerling op. Hoe zwaar het meetelt, staat in het PTA van de school. Er zijn acht onderdelen met een niveau van 0 tot en met 3; niveau 2 verwacht je van iedereen. Onderdeel 1 tot en met 5 (70 punten) telt voor het tweetal samen, onderdeel 6 tot en met 8 (30 punten) voor elke leerling apart.

| # | Onderdeel | Weging | Samen of alleen | Waar je het ziet |
| --- | --- | --- | --- | --- |
| 1 | Eisen en model | 15 | samen | werkblad M2.4, mijlpaal 1 |
| 2 | Opstelling en ijking | 10 | samen | werkblad M2.4, mijlpaal 2, het programma |
| 3 | Werking | 20 | samen | het programma, de toets op scenario 0, mijlpaal 3 |
| 4 | Realtime: de ronde | 10 | samen | de som op werkblad M2.4, `RONDE` in het programma, de testtabel |
| 5 | Testen en de storing | 15 | samen | testtabel van M2.5, de toets op scenario 1 en 2, de eindbalans |
| 6 | Samenwerken en proces | 10 | alleen | de logboeken, de mijlpalen, de tops en tips |
| 7 | De eigen besturing uitleggen | 15 | alleen | de regelvraag van M2.5 of M2.6, reflectievraag 2 |
| 8 | Demo en terugblik | 5 | alleen | de demoronde, het reflectieformulier |

| Onderdeel | 0 Nog niet | 1 Begin | 2 Op niveau | 3 Sterk |
| --- | --- | --- | --- | --- |
| **1 Eisen en model** | Geen eisen of alleen wensen; geen diagram | Eisen deels meetbaar, diagram zonder voorwaarden op alle pijlen, of regelkring onvolledig | Minstens drie eisen met getal, grens en moment, één met een deadline. Voorwaarde op elke pijl; bij kamer en plantenbak ook `fout`. Regelkring volledig, met een verstoring | Als 2, en het diagram is bijgewerkt toen het programma veranderde |
| **2 Opstelling en ijking** | Geen aansluiting en geen ijking | Aansluiting beschreven, maar ijking ontbreekt, zit er ver naast (kamer buiten 18 tot 22, plantenbak buiten 9 tot 11) of de actuatortijd is niet gemeten | Aansluiting beschreven; ijkfactor binnen de marge, met het gemiddelde van meerdere metingen; de omzetting staat in het programma (slagboom: actuatortijd 2000 ms in de ronde) | Als 2, en de leerling legt uit wat ruis met de ijking doet en wat er bij echte hardware anders moet (transistor of relais) |
| **3 Werking** | Het programma start niet, of geen enkele eis van scenario 0 is goed | Minstens de helft van de eisen van scenario 0 is goed, of de sensorfout wordt niet afgevangen | Alle eisen van scenario 0 goed; de code volgt het diagram (toestand, `if`/`elif`, actie) | Als 2, en de code is leesbaar: constanten met namen, commentaar waar nodig, geen herhaling |
| **4 Realtime** | De ronde is willekeurig | De ronde is berekend, maar de som komt niet overeen met `RONDE`; of de reactie-eis ontbreekt | De ronde volgt uit deadline min actuator, staat in het programma, en de reactie-eis (S2, K3 of B4) is gehaald | Als 2, en de testtabel laat zien dat een te lange ronde faalt (2000 bij de slagboom, 6000 bij de kamer) |
| **5 Testen en de storing** | Geen testtabel, of scenario 1 en 2 niet gedraaid | Alleen gewone gevallen, of verwachtingen achteraf; scenario 1 of 2 gedraaid maar niet verwerkt | Minstens zes tests met soort en verwachting vooraf; scenario 1 en 2 gedraaid; een fout verbeterd met één verandering; eindbalans ingevuld | Als 2, en de eindbalans noemt gebreken eerlijk en precies (eis, scenario, getal, poging) |
| **6 Samenwerken en proces** | Het logboek is leeg; mijlpalen gemist zonder afspraak | Logboek deels ingevuld; geen afspraken bijgesteld | Logboek elke les ingevuld, met wat de partner deed en de hulp. Mijlpalen gehaald of afgesproken. Minstens één stuk besturing zelf getypt. Bruikbare tops en tips | Als 2, en een concreet moment waarop de planning is aangepast |
| **7 De eigen besturing uitleggen** | Kan aangewezen regels niet uitleggen | Zegt wat er staat, maar niet waarvoor het dient | Legt in eigen woorden uit wat een regel doet en waarom, ook in code die de partner typte | Als 2, en voorspelt wat er gebeurt als de regel, de ronde of de grens verandert |
| **8 Demo en terugblik** | Geen demo en geen reflectieformulier | Leest voor, of het formulier heeft alleen algemene zinnen | Een voorbereide proef met een voorspelling vooraf. Het formulier zegt wat werkt, wat niet en een verbeterpunt | Als 2, en de terugblik noemt een concreet moment en wat de leerling daardoor anders gaat doen |

**Havo en vwo.** Het model is hetzelfde. Havo: één ronde bepaald en de som uitgelegd; het onderzoek naar de ronde is geen eis. Vwo: een onderzoek met drie waarden, en bij onderdeel 5 een eigen scenario (stap 5) om op niveau 3 uit te komen. Een havoleerling die die extra's doet, mag niveau 3 halen.

**Onderdeel 7:** de regelvraag van M2.5 of M2.6 en reflectievraag 2, samen gemiddeld. Geef ook reflectievraag 2 een niveau van 0 tot en met 3. Een half niveau mag.

**Het cijfer.** Punten per onderdeel = weging × niveau : 3. Cijfer = 1 + 9 × (totaal aantal punten : 100), op één decimaal. Alles op niveau 1 geeft 33,3 punten (4,0), alles op niveau 2 geeft 66,7 (7,0), alles op niveau 3 geeft 100 (10,0). Een 5,5 ligt bij 50 punten.

Voorbeeld van één tweetal met twee cijfers: het product krijgt voor onderdeel 1 tot en met 5 de niveaus 2, 2, 3, 1 en 2, dus 10 + 6,7 + 20 + 3,3 + 10 = 50,0 punten voor beiden. Leerling A haalt niveau 3, 2 en 2 op onderdeel 6, 7 en 8 (10 + 10 + 3,3 = 23,3 punten): totaal 73,3, cijfer 7,6. Leerling B haalt niveau 1, 1 en 2 (3,3 + 5 + 3,3 = 11,7 punten): totaal 61,7, cijfer 6,6. Zelfde systeem, maar B hield het logboek half bij en kon de regels voorlezen en niet uitleggen.

Voorwaarden:

- **Wie de eigen besturing niet kan uitleggen, krijgt nog geen cijfer.** Staat onderdeel 7 na de regelvraag en reflectievraag 2 op niveau 0, dan volgt eerst een gesprek van vijf minuten met het eigen programma open (de partner niet erbij): rondleiding, een regel, wat-als en een kleine verandering. Wat de leerling daarna nog niet kan uitleggen, telt voor die leerling niet mee bij onderdeel 3, 4 en 5. Hulpmiddelen die beweren te herkennen of een tekst door een AI is geschreven, gelden niet als bewijs.
- **Niet op tijd ingeleverd:** de laatste versie die er wel is (M2.5 of M2.6) wordt beoordeeld. Voor te laat gelden de regels van de school.
- **Een partner valt uit:** de ander werkt door en wordt niet benadeeld. De afwezige doet de regelvraag en het reflectieformulier later.
- **Wie alleen werkte,** wordt met hetzelfde model beoordeeld. Bij onderdeel 6 vervalt "wat de partner deed".

**Individueel beoordelen in een tweetal.** Eén leerling kan het werk doen en de ander het cijfer krijgen. Dat vang je op met de regelvragen, het logboek (twee logboeken die elkaar tegenspreken zijn een reden voor een vraag), de exit-tickets en reflectievraag 2 en 3. Houd per leerling een lijst bij: tweetal, mijlpaal 1 tot en met 6, regelvraag (0 tot 3) en of een gesprek nodig is.

Voorbeelden van regelvragen, per soort: rondleiding ("Laat de storing zien en wijs de regels aan die hem opvangen"), een regel ("Waarom staat de test op `fout` bovenaan?"), wat-als ("Wat gebeurt er met K1 als de ronde 6000 wordt? Voorspel, dan draaien"), een kleine verandering ("Laat de verwarming ook uitgaan boven 25 graden"; "Laat de pomp nooit langer dan 8 s achter elkaar draaien").

Signalen dat het eigen werk niet klopt (elk is een reden voor een vraag, geen bewijs): code met dingen die we niet hebben gehad (klassen, `try` en `except`, `asyncio`), toestanden die niet in het diagram staan, een ronde die niet uit de som van M2.4 komt, twee tweetallen met dezelfde besturing en dezelfde fouten, en een sprong tussen M2.5 en M2.6 zonder bijgewerkte testtabel. Hulp vragen om iets te begrijpen mag; code van een ander of een AI-hulp neem je niet over.

**Bij de demo** geef je per leerling een niveau voor onderdeel 8: een voorspelling vooraf met een getal (anders niveau 1); draaien en vergelijken met de toets, en bij een verschil een verklaring (niveau 2); beide partners aan het woord en een proef die een eis of scenario raakt dat ze zelf verbeterden (niveau 3 kan). Een goede top: "Jullie proef liet zien dat de kamer bij een sensorfout meteen uitgaat." Een goede tip: "Bij de storing duurde het even; ik had een kortere ronde verwacht." Niet bruikbaar: "leuk gedaan", "kan beter".

### Wat de toets laat zien

De uitwerkingen van M2.5 halen alle eisen op alle drie de scenario's. Bij een ander programma zie je vaak:

| Programma | Uitkomst | Wat het zegt |
| --- | --- | --- |
| Kamer, ronde 6000 | K1 valt in scenario 0 (2,8 s) en 1 (16,8 s) | De ronde is te lang voor de regeling; de bovengrens van M2.4 (5000) is niet de beste keuze |
| Kamer, ronde 3000 | alles goed | Past |
| Kamer, `ONDER = BOVEN = 20` | K2 valt in scenario 0 (115) | Geen marge: de verwarming wisselt steeds |
| Kamer, 19,9 en 20,1 | K2 valt in scenario 0 (95) | Een marge van 0,2 graad is te krap voor de ruis |
| Kamer zonder `fout`-tak | K3 valt in scenario 2 (150,0 s aan) | De sensorfout wordt gezien als "te koud" |
| Plantenbak, ronde 8000 | B2 valt in scenario 1 (16,0 s) | De pomp draait te lang door voor de volgende blik |
| Plantenbak, ronde 10000 | B1 en B2 vallen in scenario 1 | De ronde is te lang bij warm weer |
| Plantenbak, `ONDER = BOVEN = 40` | B3 valt (174 en 300) | Geen marge |
| Plantenbak, 30 en 60 | B1 en B2 vallen in scenario 0 en 1 | De marge is zo groot dat de grenzen van de eis worden geraakt |
| Slagboom, ronde 2000 | S2 valt in scenario 1 (3900 ms) | Op de oefendag ging het goed (3000); een andere dag laat het zien |
| Slagboom, ronde 1500 | alles goed | Past: 3500 min 2000 |
| Slagboom, boom vaste tijd open | S1 en S3 vallen (botsingen) | De boom sluit terwijl een auto doorrijdt |

Een goede eindbalans voor de kamer: K1 (scenario 0 en 1: 0,0 s en 0,0 s, gehaald), K2 (scenario 0 en 1: 21 en 7 omschakelingen, gehaald) en K3 (scenario 2: 0,0 s, gehaald, met als bekend gebrek: de verwarming blijft uit tot de sensor weer bruikbaar is en een echte opstelling meldt dat nog niet). Ook als alles gehaald is, kan de leerling zeggen wat het systeem niet doet; dat is wat "eerlijk" betekent. Haalt het proces een eis echt niet (een eigen scenario met `buiten=0` waarin de verwarming te zwak is), dan is dat een goed gebrek om op te schrijven: de eis en het proces passen niet bij elkaar.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Iedereen schrijft een eigen briefje met naam, ook in een tweetal:

1. Wat veranderde je als laatste, en waarom? (doel 2)
2. Waarom bewijst één goede dag niets? (doel 1)
3. Welke voorspelling deed je, en klopte die? (doel 3)
4. Wat is nog onduidelijk?

Goed: 1. één verandering met de eis die viel en het getal erna, bijvoorbeeld "RONDE van 2000 naar 1500: S2 ging van 3900 naar 2400". Fout: twee veranderingen, of geen getal ("het werkt nu"). 2. Een andere dag kan andere aankomsten, een andere buitentemperatuur of een storing hebben, waardoor een eis alsnog valt. Fout: "het was toeval" zonder te zeggen wat er anders was. 3. Een voorspelling met een getal en wat de toets zei. Fout: een voorspelling zonder getal, of achteraf opgeschreven.

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Havo heeft hierna geen les in dit thema; vwo gaat door met M2.7 Soepel regelen. Lees de briefjes vóór je het dossier beoordeelt. Is vraag 2 onder de 80%, kijk dan in de dossiers extra of scenario 1 en 2 echt gedraaid zijn, en schrijf bij de beoordeling wat robuust betekent.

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
| Als het in één scenario klopt, is het klaar | Alleen `SCENARIO = 0` gedraaid | Slide 3 eerst laten voorspellen | Scenario 1 en 2 draaien | [Bijlsma e.a. (2021)](https://doi.org/10.1109/ICSE-SEET52601.2021.00029), §II (happy path testing) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), naast de werkbladen van M2.4 en M2.5. Deel het werkblad uit bij slide 6, na de ontdekking. De uitkomsten van de toets, het beoordelingsmodel met cijfer, de regelvragen, de criteria voor de demo en de afspraken over eigen werk staan in dit lesplan onder Beoordeling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, je lijst voor de regelvragen.
- `materiaal/`: `sim_microbit.py` (gelijk aan dat van M1.1), `scenarios.py` (gelijk aan dat van M2.4) en `draai_scenarios.py`, dat het programma van een tweetal op scenario 0, 1 en 2 draait. Alles in dezelfde map als het programma.
- Eén computer per tweetal met Python 3.11 of nieuwer en een editor zoals Thonny.
- Beslis vooraf de deadline en hoe het dossier wordt ingeleverd. De demoronde kan ook voor de klas, maar dan duurt die langer dan 10 minuten.
- Het programma werkt zonder aanpassing op een echte micro:bit; de toets van de simulatie ontbreekt dan (bron: BBC micro:bit MicroPython docs, https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, geraadpleegd 2026-12-07).
- Slide 3 is klikgestuurd. Bedien die in het venster dat de klas ziet.
- Python 3.11 of nieuwer. De les toont geen foutmeldingen, dus oudere versies maken geen verschil.
