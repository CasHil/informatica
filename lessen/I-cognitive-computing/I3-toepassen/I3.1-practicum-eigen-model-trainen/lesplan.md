# Lesplan I3.1: Practicum, een eigen model trainen

| | |
| --- | --- |
| **Code** | I3.1 |
| **Domein** | I Cognitive computing, subdomein I3 Toepassen |
| **Eindtermen** | I3 (een eenvoudige toepassing realiseren), I2 (kenmerken van cognitive-computingsystemen: leren uit voorbeelden, trainen en testen), A1 (ontwerpen en ontwikkelen: in stappen bouwen, testen en terugkijken) |
| **Niveau** | havo en vwo, met een eigen route in het practicum |
| **Duur** | 50 minuten; practicumles die voorbereidt op de eindopdracht I3.2 |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I2.6 Past dit probleem bij AI? Vooroordelen en grenzen |
| **Volgende les** | I3.2 Eindopdracht: een toepassing bouwen en beoordelen |
| **Voorkennis** | een model leert uit voorbeelden en heeft knoppen: gewichten en een bias (I2.2, I2.3); trainingsdata, testdata en overfitten (I2.4); een model neemt de data over (I2.6); bestanden lezen, lijsten, `for`-lussen en functies met `return` (D1.8, D1.13, D1.18, D1.10, D1.11) |

**Aansluiting op de buurlessen.** Ik gebruik de woorden van I2.2 tot en met I2.4: *model*, *knoppen* (gewichten en bias samen, zoals in I2.3), *fout*, *trainen*, *trainingsdata*, *testdata* en *overfitten*. Hier is het model één neuron op een raster. Twee dingen zijn anders dan in de buurlessen en ik zeg ze hardop op slide 6 en 9: (1) het neuron geeft geen 0 of 1 (I2.3) maar een zacht getal tussen 0 en 1; die regel staat al in `leer.py`; (2) in I2.2 en I2.4 zocht je de knoppen door te proberen en een proef te houden als de fout kleiner werd; hier laat de fout van één voorbeeld (met teken, zonder kwadraat) zien welke kant elke knop op moet. Slide 9 legt die ene stap uit, zodat de les ook zonder die twee lessen blijft staan. De volgende les, I3.2, bouw ik zelf en geef het slot "tekeningen en code van deze les terugbrengen" (slide 2 daar). De briefjes van I2.6 (vraag 2) komen kort terug in de brugzin op slide 2.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een model **trainen** op een eigen set voorbeelden in het juiste bestandsformaat, met een zelfgeschreven stuk code in de functie `voorspel` (toepassen). Je laat het zien door mijlpaal 1 en 2: `leer.py` leest je bestand zonder foutmelding en `voorspel` werkt;
2. het verschil tussen de score op de eigen tekeningen (trainingsdata) en op de tekeningen van een ander tweetal (testdata) **uitleggen** (begrijpen). Je laat het zien door beide scores te noteren en in één zin te zeggen wat het verschil zegt;
3. een fout van het model **verklaren** met het raster met gewichten (analyseren). Je laat het zien door bij één fout het vakje met rij en kolom te noemen en te zeggen waarom het model zich vergiste.

Waarom dit ertoe doet: wie een model zelf heeft getraind, ziet dat het geen magie is maar getallen die uit voorbeelden worden bijgesteld. Dat is de basis voor de eindopdracht en voor het beoordelen van elk AI-systeem.

De doelen komen op slide 7, na de ontdekking: de klas heeft dan zelf voorspeld welke vakjes tellen en gezien hoe het model dat leert. De slide toont per doel het werkwoord en het criterium. Doel 1 toets ik met mijlpaal 1 en 2, doel 2 met controle 2 en het reflectieformulier (vraag 2), doel 3 met mijlpaal 3 en het reflectieformulier (vraag 3), op hetzelfde niveau als het doel.

**Dit is een practicumles en de tijdsverdeling wijkt af van het lesmodel.** De instructie is kort (12 minuten), de rest is werken: 12 minuten voor de data en het model, 3 minuten voor een controle waarbij iedereen antwoordt, 12 minuten voor testen en verbeteren. Het model is een enkel neuron op een raster van 5 bij 5; het traint in minder dan een seconde, zonder bibliotheken (alleen `math` en `random`).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Ophaalvraag over testen, een traceervraag en het overzicht van de unit | Schrijft een letter, antwoordt op de traceervraag, luistert |
| 0:03 | Ontdekken | 4, 5 | Laat T en L zien, vraagt welke vakjes tellen, laat het model leren | Tekent op papier welke vakjes hij verwacht, kijkt en vergelijkt |
| 0:09 | Naam, doelen, route | 6, 7, 8 | Noemt het gewicht, de doelen en de vier mijlpalen | Luistert |
| 0:12 | Voordoen | 9, 10 | Denkt hardop bij één stap van het leren, wisbordvraag (controle 1) | Zegt voor, schrijft, steekt op |
| 0:17 | Practicum, deel 1 | 11 | Loopt rond, tekent mijlpaal 1 en 2 af | Tekent voorbeelden, schrijft `voorspel`, draait `leer.py` |
| 0:29 | Controle van begrip | 12 | Wisbordvraag over de score op eigen en andere tekeningen (controle 2) | Schrijft, steekt op |
| 0:32 | Practicum, deel 2 | 13 | Loopt rond, tekent mijlpaal 3 af, kijkt naar de fouten | Test op andermans tekeningen, verklaart een fout, verbetert |
| 0:44 | Afsluiting (exit-ticket) | 14 | Deelt niets meer uit | Vult het reflectieformulier in |
| 0:48 | Afsluiting | 15 | Verzamelt de werkbladen, vooruitblik | Bewaart de bestanden |

Optelling: 3 + 6 + 3 + 5 + 12 + 3 + 12 + 4 + 2 = 50 minuten.

Het langste stuk uitleg achter elkaar is de naam, de doelen, de mijlpalen en het voordoen (slide 6 tot en met 9): ongeveer 7 minuten, en daarna antwoordt de klas bij controle 1.

Loopt de les uit: controle 2 (slide 12) vervalt als eerste en gaat in de uitleg van mijlpaal 3 op. Daarna krijgen leerlingen 3 in plaats van 4 eigen tekeningen per letter in de les (de rest thuis). Het reflectieformulier sla ik nooit over; wie het niet af krijgt, levert het de volgende dag in.

## Voorkennis activeren

**Slide 2 en 3, 3 minuten.** Slide 2 is de ophaalvraag uit I2.4: je test een model op dezelfde voorbeelden als waarmee je het trainde. Wat meet je dan? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (hoe goed het de trainingsdata kent; dat zegt niets over nieuwe voorbeelden).
- Wie A kiest (hoe goed het nieuwe voorbeelden aankan), denkt dat testen altijd nieuw materiaal betekent: dat klopt, maar hier is het materiaal niet nieuw.
- Wie C kiest (hoe snel het is), verwart testen op nauwkeurigheid met snelheid.
- Wie D kiest (niets), ziet niet dat er wel degelijk iets gemeten wordt, maar niet wat je wilt weten.
- Traceervraag, mondeling, uit D1.8 en D1.13 (een eerdere unit). Ik zet op het bord: `gewichten = [2, 3, 1]`, `pixels = [1, 0, 1]`, `som = 0`, en een lus `for i in range(3): som = som + gewichten[i] * pixels[i]`. "Welke waarde heeft `som` na de lus?" Iedereen schrijft het getal op het wisbordje, ik wacht minstens drie seconden en kies de beurt met een naamstokje. Goed antwoord: 3 (2 keer 1 plus 3 keer 0 plus 1 keer 1). Wie 6 antwoordt, telt alle gewichten op en laat `pixels[i]` weg: dat is precies de fout die bij `voorspel` dreigt, dus ik loop de lus nog één keer langs met de waarden hardop. Een klas die dit niet kan nalopen, is nog niet klaar om `voorspel` te schrijven.
- Brugzin: "Vandaag train je een model op je eigen tekeningen, en test je het op de tekeningen van de buren. Voorspel wat er gebeurt."

**Overzicht van de unit (slide 3, ongeveer een halve minuut, binnen deze drie minuten).** De unit Toepassen heeft drie lessen. Vandaag train je een model (I3.1), daarna bouw je een toepassing en beoordeel je die (I3.2), en vwo kijkt ook onder de motorkap hoe een model zichzelf bijstelt (I3.3). Elke les bouwt voort op de vorige: eerst train je, dan bouw en beoordeel je, dan zie je waarom trainen werkt.
## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5 | Een model leert welke vakjes tellen: elk vakje krijgt een gewicht (zelf ontdekt) | Geen formule, geen woord gradiënt |
| 1 | 6 | Terugblik: de knoppen (gewichten en bias, I2.3) worden bijgesteld. Nieuw: de fout wijst de kant op, anders dan het proberen uit I2.2 en I2.4 | Geen verborgen lagen (I2.3 had een netwerk, hier is het één neuron) |
| 2 | 9, 10 | Bijstellen: de fout (met teken, zonder kwadraat) bepaalt hoeveel en in welke richting het gewicht verandert | Geen afgeleide of kettingregel; die komt in I3.3 (vwo) |
| 3 | 12 | Score op de trainingsdata zegt weinig; de score op de testdata (andermans tekeningen) wel | Geen kruisvalidatie of aparte validatieset |

**Ontdekken (slide 4 en 5, 6 minuten).**

1. Slide 4, 2 minuten: ik toon een T en een L op een raster van 5 bij 5 (de T bovenaan een balk en in het midden een stam, de L links een stam en onderaan een balk). Vraag: "Een model moet T van L onderscheiden. Welke vakjes tellen voor T? Teken op je blaadje het raster en kleur de vakjes die voor T pleiten." Iedereen tekent, dan laat ik een paar tekeningen zien.
2. Slide 5, 4 minuten: de component toont wat een echt model leerde van zes voorbeelden. Voor elke klik vraag ik: "Wat verwacht je dat er nu gebeurt?" Klik 1: na één ronde zijn de gewichten klein; de bovenste rij en het midden worden groen. Klik 2 en 3: de patronen worden sterker. Klik 4: na 200 rondes zijn alle voorbeelden goed. Ik vraag: "Komt het overeen met jouw tekening? Wat valt je op?" (de linkerkolom en onderste rij zijn geel: die pleiten voor L). Bij elke klik zeg ik waar de klas op let: de kleur van de bovenste rij en van de linkerkolom, en de gemiddelde fout naast het raster. Na klik 4 verklaart een leerling, gekozen met een naamstokje, waarom de vakjes rechts in het midden bijna nul zijn.

**Verbinding:** op slide 9 (klik 3) wijs ik terug op de gewichtenkaart van slide 5: het zwarte vakje waarvan het gewicht omhoog gaat, is het vakje dat groener wordt (van code naar beeld). Op slide 6 koppel ik de knoppen van I2.3 aan het gewicht van vandaag (de vorige les en deze).

Ik zeg tot slide 6 niets over wat een gewicht is. Vragen die helpen: "Waarom is dit vakje geel?", "Welk vakje doet er niet toe?"

## Voordoen (hardop denken)

**Slide 9, 4 minuten. Eén stap van het leren.** Ik werk één voorbeeld langs: het model krijgt een T (doel 1) en zegt 0,1 (p). De code staat op de slide, per klik een stuk van de code (regel 1, regel 2, regels 3 en 4, regel 5).

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Het model kijkt naar een tekening en geeft een getal tussen 0 en 1: hoe zeker het is dat het een T is. Nu zegt het 0,1. Maar het is een T, dus het had 1 moeten zeggen." |
| 2 | "De fout is het getal van het model min het doel: 0,1 min 1 is min 0,9. Een grote fout, en negatief: het model zat te laag." |
| 3 | "Nu stellen we elk gewicht bij. Is een vakje wit, dan is het 0 en doe ik niets. Is het zwart, dan is het 1: het gewicht verandert met min de leersnelheid keer de fout keer het vakje. Min 0,1 keer min 0,9 keer 1 is plus 0,09. Het gewicht gaat omhoog. De volgende keer pleit dit zwarte vakje sterker voor T." |
| 4 | "De bias doet hetzelfde, maar dan voor een vakje dat altijd 1 is. En dan komt het volgende voorbeeld." |

Slotzin: "Zo leert het model: kijk, vergelijk met het goede antwoord, schuif een stukje op. Duizend keer."

Ik loop de code regel voor regel na en noem bij elke regel de waarden hardop: `p` is 0,1, `fout` is min 0,9, en het gewicht van een zwart vakje gaat van 0,00 naar 0,09. Haken leerlingen af (ze kijken weg of zeggen de waarden niet mee), dan ga ik niet verder maar zet ik één vakje op het bord: wit is 0, zwart is 1, en we rekenen samen de nieuwe waarde van dat ene gewicht uit.

**Slide 10, controle 1.** Wisbordje: de leerling schrijft wat er gebeurt met het gewicht van een zwart vakje.

## Begeleide inoefening en controle van begrip

Drie controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag. Daarna het practicum. Bij elk moment schrijft iedereen op een wisbordje, ik wacht minstens drie seconden na de vraag, ik geef de beurt willekeurig met naamstokjes en een tweede leerling herhaalt een goed antwoord in eigen woorden. "Zijn er vragen?" is geen controlemoment. Heeft minder dan 80% het goed, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna begint het practicum.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Het doel is T (1), het model zegt 0,1. Wat gebeurt er met het gewicht van een zwart vakje? | A (het gaat omhoog) | 3 | Terug naar slide 9, klik 3: min keer min is plus |
| 2 | 12 | 100% goed op je eigen tekeningen (trainingsdata), 60% op die van de buren (testdata). Wat zegt dat? | C (het model is overfit op je eigen tekeningen) | 2 | Terug naar slide 2: wat meet je als je op dezelfde voorbeelden test? |
| 3 | 14 | Exit-ticket vraag 1 en 2 (zie Afsluiting) | zie Afsluiting | 1, 2, 3 | Zie Afsluiting |
| Aftekenen | 11, 13 | Mijlpaal 1 tot en met 4 | zie hieronder | 1, 2, 3 | Niet aftekenen; het tweetal komt terug |

De goede letters zijn B (voorkennis), A, C: opeenvolgende vragen hebben nooit dezelfde letter.

Wat de foute antwoorden betekenen:

- Controle 1, antwoord B (omlaag): de leerling kijkt naar de richting van de fout in plaats van de richting van de bijstelling; het model zat te laag, dus het gewicht moet omhoog. Antwoord C (blijft gelijk): de leerling denkt dat een bijstelling alleen bij een kleine fout hoort. Antwoord D (wordt nul): de leerling denkt dat een gewicht na een fout wordt gewist.
- Controle 2, antwoord A (het model is perfect): de leerling leest alleen de eerste score. Antwoord B (het model rekent fout): de leerling zoekt de fout in de code. Antwoord D (de buren tekenen slecht): soms waar, maar dat is een uitleg die je met data moet laten zien: kijk eerst welke tekeningen fout gaan.

**Aftekenen (de vier mijlpalen).** Elk tweetal heeft een mijlpalenlijst op het werkblad. Ik teken af met een paraaf; ik loop in de les één keer rond, in de volgorde van wie het eerst de hand opsteekt.

| Mijlpaal | Wat ik zie | Moment |
| --- | --- | --- |
| 1 Data klaar | `voorbeelden.txt` heeft minstens 6 voorbeelden van elke letter, de eigen tekeningen zijn erbij, en `leer.py` leest het bestand zonder foutmelding | rond 0:25 |
| 2 Model leert | de functie `voorspel` is zelf geschreven; de score op de trainingsdata is 100%, of het tweetal kan zeggen waarom niet | rond 0:29 |
| 3 Getest op andermans tekeningen | `test.txt` is van een ander tweetal; het tweetal toont de score en één fout, en zegt waarom het model zich vergiste | rond 0:42 |
| 4 Afgesloten | reflectieformulier ingevuld | 0:48 |

Als er te weinig tijd is voor alle tweetallen: mijlpaal 1 en 2 teken ik door de tweetallen elkaar te laten aftekenen (de buren lezen mijn lijst van vier punten voor), en ik teken zelf alleen mijlpaal 3 af. Een tweetal dat mijlpaal 2 mist, kijkt in mijn `leer_compleet.py` pas na vijf minuten zelf proberen; zie de hulpvraag.

**Hulpvraag bij `voorspel`.** Een leerling die vastzit: "Wat moet er bij `som` komen voor vakje 0? En voor vakje 1? Wat is het patroon?" Dan: "Hoeveel vakjes zijn er? Welke lus herhaalt dit 25 keer?" De oplossing is drie regels: `for i in range(AANTAL):` en `som = som + gewichten[i] * pixels[i]`.

## Zelfstandig werken

**Slide 11 en 13, samen 24 minuten**: practicum deel 1 (12 minuten) en deel 2 (12 minuten). Begin pas als controle 1 goed ging. Kost een deel meer tijd dan gepland, dan krijgt deel 2 dat extra.

De instructie telt mee in de minuten van het practicum en staat in vier korte punten op slide 11 en 13 (de stappen zelf staan op het werkblad). Ik zeg de zes punten:

1. Wat: deel 1 is werkblad stap 1 tot en met 4, deel 2 is stap 5 tot en met 8. Havo doet stap 8 als er tijd is; vwo doet ook stap 8 en daarna de verwarringstabel.
2. Hoe: in het tweetal, bestuurder en navigator (zie hieronder). De eerste twee minuten werkt iedereen zonder hulp.
3. Hoe lang: twaalf minuten per deel, met de timer op de slide.
4. Hulp: eerst de hulpkaart op het werkblad, dan het andere tweetal, dan ik.
5. Het werk: ik teken mijlpalen af en kijk tijdens het rondlopen mee. Wat in de les niet af komt, is huiswerk.
6. Klaar: vraag je paraaf en begin aan het volgende deel of aan "Sneller klaar" op het werkblad.

**Tweetallen.** Ik stel de tweetallen zelf samen: een leerling die al vlot code schrijft zit naast een leerling die dat nog spannend vindt, zodat de navigator echt meedenkt. De bestuurder typt en zegt hardop wat hij doet, de navigator denkt mee en let op fouten. Ze wisselen bij het begin van deel 2 (ongeveer na twaalf minuten) en nog eens bij stap 7.

| Stap | Soort | Inhoud | Richttijd | Deel |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Bestanden openen, `leer.py` en `voorbeelden.txt` naast elkaar in Thonny of een andere editor | 2 minuten | 1 |
| 2 | vastzetting | Vier eigen tekeningen per letter erbij typen (kopieer een blok en verander vakjes) | 4 minuten | 1 |
| 3 | synthese | `voorspel` schrijven (drie regels) | 3 minuten | 1 |
| 4 | vastzetting | Draaien, score en gewichten bekijken; mijlpaal 1 en 2 | 3 minuten | 1 |
| 5 | vastzetting | Het bestand met je tekeningen naar een ander tweetal sturen, hun bestand opslaan als `test.txt` | 2 minuten | 2 |
| 6 | vastzetting | Draaien, de score op andermans tekeningen noteren, de fouten bekijken | 3 minuten | 2 |
| 7 | verdieping | Een fout verklaren met het gewichtenraster; mijlpaal 3 | 3 minuten | 2 |
| 8 | verdieping | Eén verbetering proberen en het effect meten (meer tekeningen, andere leersnelheid, meer rondes) | 4 minuten | 2 |

Er is geen aparte opdracht voor traceren op het werkblad: de traceervraag staat in de opener (slide 2 en 3, voorkennis) en bij het voordoen (slide 9). Op het werkblad volgt daarna uitleggen (stap 7) en schrijven (stap 3 en de vwo-opdracht).

Een leerling die onder de balk zat bij controle 1 of 2, werkt de eerste minuten met mij aan stap 3 (`voorspel` met de lus erbij), de makkelijkste opdracht, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij stap 3 en 4 vraag ik "Hoe controleer je dat je `voorspel` klopt?", bij stap 7 "Hoe weet je dat dit vakje de fout verklaart?".

Havo: stap 1 tot en met 7 in de les, stap 8 als er tijd is. Vwo: ook stap 8, met een tweede meting, en daarna de vwo-opdracht (een verwarringstabel). Wie `test.txt` niet snel krijgt, gebruikt `test_voorbeeld.txt` uit de map `materiaal`.

Haalbaarheid: computer opstarten en bestanden vinden kost 2 tot 3 minuten; ik laat de leerlingen de bestanden al op de slide van de vorige les (I2.6) vooruit klaarzetten. Het typen van 8 tekeningen kost 4 minuten als leerlingen blokken kopiëren; wie alles uittypt, krijgt 6 in plaats van 8 (zes is genoeg voor mijlpaal 1).

Wat ik veel zie, en wat ik dan vraag:

- Een tekening met 4 of 6 regels, of met een ander teken dan `#` en `.`: "Hoeveel regels per tekening? Wat staat er in je bestand?" (`leer.py` meldt dit met een duidelijke foutmelding).
- Het model scoort 50% op de trainingsdata: bijna altijd `voorspel` nog niet geschreven. "Wat geeft `voorspel` terug als `som` alleen de bias is?"
- Alle tekeningen van één letter: "Hoeveel verschillende letters staan er in je bestand?" (het programma stopt met een melding).
- Het model scoort 100% op eigen en 100% op andermans: "Probeer nu een lastige tekening: een T die een rij lager staat. Wat doet het model?"
- Een tweetal dat de gewichten niet leest: "Welk vakje heeft het hoogste gewicht? Past dat bij jouw tekeningen?"

**Huiswerk:** wie mijlpaal 3 niet haalde, maakt stap 5 tot en met 7 af (ongeveer 15 minuten). Voor iedereen: bewaar `voorbeelden.txt`, `test.txt`, `leer.py` en het werkblad; I3.2 gebruikt ze. Havo ongeveer 15 minuten, vwo ongeveer 25 minuten (met de verwarringstabel).

## Afsluiting (exit-ticket)

**Slide 14, 4 minuten.** Het reflectieformulier staat op het werkblad. Naam erop, alleen invullen, inleveren bij de deur.

1. Wat staat er in `voorbeelden.txt`, en waarom moeten er voorbeelden van beide letters in staan? (doel 1)
2. Je score was 100% op je eigen tekeningen en lager op die van een ander tweetal. Wat zegt dat over het model? (doel 2)
3. Kies een fout die het model maakte. Welk vakje of welke vakjes verklaren die? (doel 3)
4. Noem één ding dat je de volgende keer anders doet.

Na de les noteer ik per vraag: vraag 1 goed … %, fout … %; vraag 2 goed (overfit) … %, "het model is slecht" … %, anders … %; vraag 3 goed (vakje met rij en kolom) … %, fout … %. Is minder dan 80% goed bij vraag 2, dan begin ik I3.2 met de ophaalvraag van slide 2 daar (de score op trainingsdata en testdata) en laat ik een leerling uitleggen waarom beide scores in een verslag horen.

Na de les sorteer ik de formulieren op vraag 2: wie "het model is slecht" schrijft, spreek ik aan in I3.2; het model is overfit op wat het zag en gaat fout waar de trainingsdata iets niet lieten zien. Dit is ook het antwoord op de briefjes van I2.6 ("het model discrimineert zelf"): het model leert uit data die mensen maakten.

Slide 15 is de vooruitblik: volgende les begint de eindopdracht. Je bouwt zelf een toepassing en beoordeelt hem.

## Differentiatie havo/vwo

- **Havo:** het model trainen op T en L, tekeningen toevoegen (vastzetting), `voorspel` schrijven (synthese), testen op andermans tekeningen (vastzetting), één fout verklaren (verdieping). Stap 8 is een extra.
- **Vwo:** ook de verbetering met meting (stap 8, verdieping), en daarna de vwo-opdracht (synthese): een verwarringstabel (hoeveel T's werden L, hoeveel L's werden T) voor `test.txt`. De tabel staat op het werkblad met de gedeeltelijke code; de uitwerking is een functie van ongeveer acht regels.
- **Sneller klaar (beide):** twee andere letters kiezen (bijvoorbeeld O en X) en kijken of de score hoger wordt, en waarom (verdieping).
- **Meer steun nodig:** de functie `voorspel` voor de helft ingevuld (de lus staat er, alleen de regel binnen de lus ontbreekt), en een tweetal dat de data niet af krijgt, start met de zes voorbeelden uit `voorbeelden.txt`.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Het getal bij een vakje | gewicht | Hoe sterk dit vakje voor T pleit | 0,84 in de bovenste rij | De score van het model |
| De tekeningen waarmee je traint | trainingsdata | De voorbeelden waar het model van leert | Je eigen tekeningen | De tekeningen van de buren |
| De tekeningen waarmee je test | testdata | Voorbeelden die het model nog niet zag | De tekeningen van het andere tweetal | Je eigen tekeningen |
| Te precies op de trainingsdata gepast | overfitten | Het model scoort goed op trainingsdata en slecht op testdata | 100% op je eigen tekeningen, 60% op die van de buren | 100% op beide |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een goede score op de trainingsdata is een goed model | Controle 2, antwoord A; "Het is 100%, dus klaar" | Slide 2: wat meet je als je test op dezelfde voorbeelden? | Controle 2 en stap 6: test op andermans tekeningen | Hypothese |
| Het model begrijpt wat een T is | "Het weet dat een T een balk heeft" | Ik zeg "het model telt zwarte vakjes", nooit "het ziet een T" | Slide 5: het telt zwarte vakjes met gewichten, het ziet geen vorm | Hypothese |
| Meer rondes is altijd beter | Zet `RONDES` op 100000 | Stap 8: één verandering tegelijk en meten | Meting in stap 8: de score op andermans tekeningen verandert niet of wordt slechter | Hypothese |
| Een fout van het model is een fout in de code | "Het programma werkt niet" | Stap 7: eerst naar het gewichtenraster kijken | Slide 5: het gewichtenraster en de fout; het model heeft wat het zag | Hypothese |
| Het model leert zelf de data bijeen | Verwacht dat `leer.py` zelf tekeningen vindt | Stap 2: de leerling typt de voorbeelden zelf | De voorbeelden maken jullie, dat is het werk | Hypothese |
| Het model is zelf slecht of oneerlijk | Controle 2, antwoord B of D; reflectieformulier, vraag 2: "het model is slecht" | Slide 2 en 3: het model telt wat in de trainingsdata stond | Slide 5 en de fout bij stap 7: een L die in het midden staat, kent het model niet | Hypothese |
| Een gewicht is een regel die iemand schreef | "Wie bepaalde dat dit vakje 0,84 is?" | Slide 6: de getallen heeft niemand getypt | Slide 9: de getallen komen uit het bijstellen | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- I3.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) en [antwoorden](antwoorden.md): stappenplan, mijlpalenlijst, logboek, reflectieformulier en de vwo-opdracht.
- Map [`materiaal/`](materiaal/leer.py): `leer.py` (de leerlingversie met een gat in `voorspel`), `leer_compleet.py` (mijn oplossing), `voorbeelden.txt` (zes startvoorbeelden) en `test_voorbeeld.txt` (twaalf tekeningen als reservetest). Geef de leerlingen `leer.py` en `voorbeelden.txt`; houd `leer_compleet.py` achter. `leer.py` en `voorbeelden.txt` dienen doel 1; `test_voorbeeld.txt` dient doel 2 als reservetest.
- Computers met Python 3.11 of nieuwer per tweetal, Thonny (of een andere editor); ze dienen doel 1 en 3. Er worden geen extra bibliotheken gebruikt (alleen `math`, `random` en `sys`).
- Wisbordjes en stiften (de controlemomenten, alle doelen), papier met leeg raster van 5 bij 5 (ontdekken, slide 4; dient doel 3), mijn lijst met mijlpalen (dient doel 1, 2 en 3).
- Een manier om bestanden uit te wisselen (school-mail, een gedeelde map, of een USB-stick). Is er niets, dan lopen de tweetallen langs elkaars scherm en typen hun buren over; dat kost twee minuten extra, zie "loopt de les uit".
- Slide 5 gebruikt het eigen onderdeel `Gewichtenkaart` (dient doel 3). Het beeld hangt alleen aan het kliknummer: vooruit, terug en springen geven hetzelfde beeld. De getallen komen uit een echte run van `leer.py` met `voorbeelden.txt` (gemeten op 7 december 2026 met Python 3.13).
- Geen foutmelding op een slide. Wel meldt `leer.py` zelf drie fouten in het Nederlands (verkeerde tekening, ongelijk aantal letters, bestand ontbreekt); die tekst is niet afhankelijk van de Python-versie, behalve dat Python 3.11 en nieuwer bij een crash een extra aanwijzing (`^^^^`) toont.
- Wat niet te controleren was: hoe de leerlingen in de klas bestanden uitwisselen. Dat hangt van de school af.
