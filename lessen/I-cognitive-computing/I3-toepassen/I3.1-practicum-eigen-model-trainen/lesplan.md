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

**Aansluiting op de buurlessen.** Ik gebruik de woorden van I2.2 tot en met I2.4: *model*, *knoppen* (gewichten en bias samen, zoals in I2.3), *fout*, *trainen*, *trainingsdata*, *testdata* en *overfitten*. Hier is het model één neuron op een raster. Twee dingen zijn anders dan in de buurlessen en ik zeg ze hardop op slide 5 en 8: (1) het neuron geeft geen 0 of 1 (I2.3) maar een zacht getal tussen 0 en 1; die regel staat al in `leer.py`; (2) in I2.2 en I2.4 zocht je de knoppen door te proberen en een proef te houden als de fout kleiner werd; hier laat de fout van één voorbeeld (met teken, zonder kwadraat) zien welke kant elke knop op moet. Slide 8 legt die ene stap uit, zodat de les ook zonder die twee lessen blijft staan. De volgende les, I3.2, bouw ik zelf en geef het slot "tekeningen en code van deze les terugbrengen" (slide 2 daar). De briefjes van I2.6 (vraag 2) komen kort terug in de brugzin op slide 2.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een eigen set voorbeelden in het juiste bestandsformaat maken en daarmee een model laten trainen, met een zelfgeschreven stuk code in de functie `voorspel`;
2. het verschil laten zien tussen de score op de eigen tekeningen (trainingsdata) en op de tekeningen van een ander tweetal (testdata), en uitleggen wat dat verschil zegt;
3. uit het raster met gewichten aflezen waar het model op let, en een fout van het model daarmee verklaren.

Waarom dit ertoe doet: wie een model zelf heeft getraind, ziet dat het geen magie is maar getallen die uit voorbeelden worden bijgesteld. Dat is de basis voor de eindopdracht en voor het beoordelen van elk AI-systeem.

De doelen komen op slide 6, na de ontdekking: de klas heeft dan zelf voorspeld welke vakjes tellen en gezien hoe het model dat leert.

**Dit is een practicumles en de tijdsverdeling wijkt af van het lesmodel.** De instructie is kort (12 minuten), de rest is werken: 12 minuten voor de data en het model, 3 minuten voor een controle waarbij iedereen antwoordt, 12 minuten voor testen en verbeteren. Het model is een enkel neuron op een raster van 5 bij 5; het traint in minder dan een seconde, zonder bibliotheken (alleen `math` en `random`).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over testen, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Laat T en L zien, vraagt welke vakjes tellen, laat het model leren | Tekent op papier welke vakjes hij verwacht, kijkt en vergelijkt |
| 0:09 | Naam, doelen, route | 5, 6, 7 | Noemt het gewicht, de doelen en de vier mijlpalen | Luistert |
| 0:12 | Voordoen | 8, 9 | Denkt hardop bij één stap van het leren, wisbordvraag (controle 1) | Zegt voor, schrijft, steekt op |
| 0:17 | Practicum, deel 1 | 10 | Loopt rond, tekent mijlpaal 1 en 2 af | Tekent voorbeelden, schrijft `voorspel`, draait `leer.py` |
| 0:29 | Controle van begrip | 11 | Wisbordvraag over de score op eigen en andere tekeningen (controle 2) | Schrijft, steekt op |
| 0:32 | Practicum, deel 2 | 12 | Loopt rond, tekent mijlpaal 3 af, kijkt naar de fouten | Test op andermans tekeningen, verklaart een fout, verbetert |
| 0:44 | Afsluiting (exit-ticket) | 13 | Deelt niets meer uit | Vult het reflectieformulier in |
| 0:48 | Afsluiting | 14 | Verzamelt de werkbladen, vooruitblik | Bewaart de bestanden |

Optelling: 3 + 6 + 3 + 5 + 12 + 3 + 12 + 4 + 2 = 50 minuten.

Loopt de les uit: controle 2 (slide 11) vervalt als eerste en gaat in de uitleg van mijlpaal 3 op. Daarna krijgen leerlingen 3 in plaats van 4 eigen tekeningen per letter in de les (de rest thuis). Het reflectieformulier sla ik nooit over; wie het niet af krijgt, levert het de volgende dag in.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit I2.4: je test een model op dezelfde voorbeelden als waarmee je het trainde. Wat meet je dan? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (hoe goed het de trainingsdata kent; dat zegt niets over nieuwe voorbeelden).
- Wie A kiest (hoe goed het nieuwe voorbeelden aankan), denkt dat testen altijd nieuw materiaal betekent: dat klopt, maar hier is het materiaal niet nieuw.
- Wie C kiest (hoe snel het is), verwart testen op nauwkeurigheid met snelheid.
- Wie D kiest (niets), ziet niet dat er wel degelijk iets gemeten wordt, maar niet wat je wilt weten.
- Brugzin: "Vandaag train je een model op je eigen tekeningen, en test je het op de tekeningen van de buren. Voorspel wat er gebeurt."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een model leert welke vakjes tellen: elk vakje krijgt een gewicht (zelf ontdekt) | Geen formule, geen woord gradiënt |
| 1 | 5 | Terugblik: de knoppen (gewichten en bias, I2.3) worden bijgesteld. Nieuw: de fout wijst de kant op, anders dan het proberen uit I2.2 en I2.4 | Geen verborgen lagen (I2.3 had een netwerk, hier is het één neuron) |
| 2 | 8, 9 | Bijstellen: de fout (met teken, zonder kwadraat) bepaalt hoeveel en in welke richting het gewicht verandert | Geen afgeleide of kettingregel; die komt in I3.3 (vwo) |
| 3 | 11 | Score op de trainingsdata zegt weinig; de score op de testdata (andermans tekeningen) wel | Geen kruisvalidatie of aparte validatieset |

**Ontdekken (slide 3 en 4, 6 minuten).**

1. Slide 3, 2 minuten: ik toon een T en een L op een raster van 5 bij 5 (de T bovenaan een balk en in het midden een stam, de L links een stam en onderaan een balk). Vraag: "Een model moet T van L onderscheiden. Welke vakjes tellen voor T? Teken op je blaadje het raster en kleur de vakjes die voor T pleiten." Iedereen tekent, dan laat ik een paar tekeningen zien.
2. Slide 4, 4 minuten: de component toont wat een echt model leerde van zes voorbeelden. Voor elke klik vraag ik: "Wat verwacht je dat er nu gebeurt?" Klik 1: na één ronde zijn de gewichten klein; de bovenste rij en het midden worden groen. Klik 2 en 3: de patronen worden sterker. Klik 4: na 200 rondes zijn alle voorbeelden goed. Ik vraag: "Komt het overeen met jouw tekening? Wat valt je op?" (de linkerkolom en onderste rij zijn geel: die pleiten voor L).

Ik zeg tot slide 5 niets over wat een gewicht is. Vragen die helpen: "Waarom is dit vakje geel?", "Welk vakje doet er niet toe?"

## Voordoen (hardop denken)

**Slide 8, 4 minuten. Eén stap van het leren.** Ik werk één voorbeeld langs: het model krijgt een T (doel 1) en zegt 0,1 (p). De code staat op de slide, per klik een stuk van de code (regel 1, regel 2, regels 3 en 4, regel 5).

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Het model kijkt naar een tekening en geeft een getal tussen 0 en 1: hoe zeker het is dat het een T is. Nu zegt het 0,1. Maar het is een T, dus het had 1 moeten zeggen." |
| 2 | "De fout is het getal van het model min het doel: 0,1 min 1 is min 0,9. Een grote fout, en negatief: het model zat te laag." |
| 3 | "Nu stellen we elk gewicht bij. Is een vakje wit, dan is het 0 en doe ik niets. Is het zwart, dan is het 1: het gewicht verandert met min de leersnelheid keer de fout keer het vakje. Min 0,1 keer min 0,9 keer 1 is plus 0,09. Het gewicht gaat omhoog. De volgende keer pleit dit zwarte vakje sterker voor T." |
| 4 | "De bias doet hetzelfde, maar dan voor een vakje dat altijd 1 is. En dan komt het volgende voorbeeld." |

Slotzin: "Zo leert het model: kijk, vergelijk met het goede antwoord, schuif een stukje op. Duizend keer."

**Slide 9, controle 1.** Wisbordje: de leerling schrijft wat er gebeurt met het gewicht van een zwart vakje.

## Begeleide inoefening en controle van begrip

Drie controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag. Daarna het practicum.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Het doel is T (1), het model zegt 0,1. Wat gebeurt er met het gewicht van een zwart vakje? | A (het gaat omhoog) | 3 | Terug naar slide 8, klik 3: min keer min is plus |
| 2 | 11 | 100% goed op je eigen tekeningen (trainingsdata), 60% op die van de buren (testdata). Wat zegt dat? | C (het model is overfit op je eigen tekeningen) | 2 | Terug naar slide 2: wat meet je als je op dezelfde voorbeelden test? |
| 3 | 13 | Exit-ticket vraag 1 en 2 (zie Afsluiting) | zie Afsluiting | 1, 2, 3 | Zie Afsluiting |
| Aftekenen | 10, 12 | Mijlpaal 1 tot en met 4 | zie hieronder | 1, 2, 3 | Niet aftekenen; het tweetal komt terug |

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

**Slide 10 en 12, samen 24 minuten**: practicum deel 1 (12 minuten) en deel 2 (12 minuten). Alleen starten als controle 1 goed ging. Kost een deel meer tijd dan gepland, dan krijgt deel 2 dat extra.

| Stap | Inhoud | Richttijd | Deel |
| --- | --- | --- | --- |
| 1 | Bestanden openen, `leer.py` en `voorbeelden.txt` naast elkaar in Thonny of een andere editor | 2 minuten | 1 |
| 2 | Vier eigen tekeningen per letter erbij typen (kopieer een blok en verander vakjes) | 4 minuten | 1 |
| 3 | `voorspel` schrijven (drie regels) | 3 minuten | 1 |
| 4 | Draaien, score en gewichten bekijken; mijlpaal 1 en 2 | 3 minuten | 1 |
| 5 | Het bestand met je tekeningen naar een ander tweetal sturen, hun bestand opslaan als `test.txt` | 2 minuten | 2 |
| 6 | Draaien, de score op andermans tekeningen noteren, de fouten bekijken | 3 minuten | 2 |
| 7 | Een fout verklaren met het gewichtenraster; mijlpaal 3 | 3 minuten | 2 |
| 8 | Eén verbetering proberen en het effect meten (meer tekeningen, andere leersnelheid, meer rondes) | 4 minuten | 2 |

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

**Slide 13, 4 minuten.** Het reflectieformulier staat op het werkblad. Naam erop, alleen invullen, inleveren bij de deur.

1. Wat staat er in `voorbeelden.txt`, en waarom moeten er voorbeelden van beide letters in staan? (doel 1)
2. Je score was 100% op je eigen tekeningen en lager op die van een ander tweetal. Wat zegt dat over het model? (doel 2)
3. Kies een fout die het model maakte. Welk vakje of welke vakjes verklaren die? (doel 3)
4. Noem één ding dat je de volgende keer anders doet.

Na de les sorteer ik de formulieren op vraag 2: wie "het model is slecht" schrijft, spreek ik aan in I3.2; het model is overfit op wat het zag en gaat fout waar de trainingsdata iets niet lieten zien. Dit is ook het antwoord op de briefjes van I2.6 ("het model discrimineert zelf"): het model leert uit data die mensen maakten.

Slide 14 is de vooruitblik: volgende les begint de eindopdracht. Je bouwt zelf een toepassing en beoordeelt hem.

## Differentiatie havo/vwo

- **Havo:** het model trainen op T en L, tekeningen toevoegen, `voorspel` schrijven, testen op andermans tekeningen, één fout verklaren. Stap 8 is een extra.
- **Vwo:** ook de verbetering met meting (stap 8), en daarna de vwo-opdracht: een verwarringstabel (hoeveel T's werden L, hoeveel L's werden T) voor `test.txt`. De tabel staat op het werkblad met de gedeeltelijke code; de uitwerking is een functie van ongeveer acht regels.
- **Sneller klaar (beide):** twee andere letters kiezen (bijvoorbeeld O en X) en kijken of de score hoger wordt, en waarom.
- **Meer steun nodig:** de functie `voorspel` voor de helft ingevuld (de lus staat er, alleen de regel binnen de lus ontbreekt), en een tweetal dat de data niet af krijgt, start met de zes voorbeelden uit `voorbeelden.txt`.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een goede score op de trainingsdata is een goed model | "Het is 100%, dus klaar" | Controle 2: test op andermans tekeningen |
| Het model begrijpt wat een T is | "Het weet dat een T een balk heeft" | Slide 4: het telt zwarte vakjes met gewichten, het ziet geen vorm |
| Meer rondes is altijd beter | Zet `RONDES` op 100000 | Meting in stap 8: de score op andermans tekeningen verandert niet of wordt slechter |
| Een fout van het model is een fout in de code | "Het programma werkt niet" | Slide 4: het gewichtenraster en de fout: het model heeft wat het zag |
| Het model leert zelf de data bijeen | Verwacht dat `leer.py` zelf tekeningen vindt | De voorbeelden maken jullie, dat is het werk |
| Het model is zelf slecht of oneerlijk | "Het model discrimineert", "het model is slecht" | Slide 4 en de fout bij stap 7: het model telt wat in de trainingsdata stond. Een L die in het midden staat, kent het niet |
| Een gewicht is een regel die iemand schreef | "Wie bepaalde dat dit vakje 0,84 is?" | Slide 8: de getallen komen uit het bijstellen, niemand typte ze |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- I3.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) en [antwoorden](antwoorden.md): stappenplan, mijlpalenlijst, logboek, reflectieformulier en de vwo-opdracht.
- Map [`materiaal/`](materiaal/leer.py): `leer.py` (de leerlingversie met een gat in `voorspel`), `leer_compleet.py` (mijn oplossing), `voorbeelden.txt` (zes startvoorbeelden) en `test_voorbeeld.txt` (twaalf tekeningen als reservetest). Geef de leerlingen `leer.py` en `voorbeelden.txt`; houd `leer_compleet.py` achter.
- Computers met Python 3.11 of nieuwer per tweetal, Thonny (of een andere editor). Er worden geen extra bibliotheken gebruikt (alleen `math`, `random` en `sys`).
- Wisbordjes en stiften, papier met leeg raster van 5 bij 5 (ontdekken, slide 3), mijn lijst met mijlpalen.
- Een manier om bestanden uit te wisselen (school-mail, een gedeelde map, of een USB-stick). Is er niets, dan lopen de tweetallen langs elkaars scherm en typen hun buren over; dat kost twee minuten extra, zie "loopt de les uit".
- Slide 4 gebruikt het eigen onderdeel `Gewichtenkaart`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en springen geven hetzelfde beeld. De getallen komen uit een echte run van `leer.py` met `voorbeelden.txt` (gemeten op 7 december 2026 met Python 3.13).
- Geen foutmelding op een slide. Wel meldt `leer.py` zelf drie fouten in het Nederlands (verkeerde tekening, ongelijk aantal letters, bestand ontbreekt); die tekst is niet afhankelijk van de Python-versie, behalve dat Python 3.11 en nieuwer bij een crash een extra aanwijzing (`^^^^`) toont.
- Wat niet te controleren was: hoe de leerlingen in de klas bestanden uitwisselen. Dat hangt van de school af.
