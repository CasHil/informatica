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

**Aansluiting op de buurlessen.** Gebruik de woorden van I2.2 tot en met I2.4: *model*, *knoppen* (gewichten en bias), *fout*, *trainen*, *trainingsdata*, *testdata* en *overfitten*. Twee dingen zijn nieuw; zeg ze hardop op slide 6 en 9. Het neuron geeft geen 0 of 1 (I2.3) maar een getal tussen 0 en 1, en de fout van één voorbeeld (met teken, zonder kwadraat) wijst de kant op waarin elke knop moet, in plaats van proberen zoals in I2.2 en I2.4.

I3.2 gebruikt de tekeningen en de code van deze les. De briefjes van I2.6 (vraag 2) komen kort terug in de brugzin op slide 2.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een model **trainen** op een eigen set voorbeelden, met zelf geschreven code in de functie `voorspel` (toepassen). Je laat het zien met mijlpaal 1 en 2: `leer.py` leest het bestand zonder foutmelding en `voorspel` werkt.
2. het verschil tussen de score op de eigen tekeningen (trainingsdata) en op die van een ander tweetal (testdata) **uitleggen** (begrijpen). Je laat het zien met beide scores en één zin over wat het verschil zegt.
3. een fout van het model **verklaren** met de gewichten op het raster (analyseren). Je laat het zien door bij één fout het vakje met rij en kolom te noemen en te zeggen waarom het model zich vergiste.

De doelen komen op slide 7, na de ontdekking. Doel 1 toets je met mijlpaal 1 en 2, doel 2 met controle 2 en reflectievraag 2, doel 3 met mijlpaal 3 en reflectievraag 3.

Dit is een practicumles: 12 minuten instructie, 24 minuten werken en 3 minuten controle daartussen. Het model is één neuron op een raster van 5 bij 5. Het traint in minder dan een seconde, zonder extra bibliotheken.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over testen, traceervraag, overzicht van de unit | Schrijft een letter en een getal op |
| 0:03 | Ontdekken | 4 en 5 | Laat T en L zien, laat het model leren | Kleurt de vakjes die voor T pleiten, vergelijkt |
| 0:09 | Naam, doelen, route | 6 tot 8 | Noemt het gewicht, de doelen en de vier mijlpalen | Luistert |
| 0:12 | Voordoen | 9 en 10 | Rekent één stap van het leren voor, wisbordvraag | Rekent mee, schrijft een letter op |
| 0:17 | Practicum, deel 1 | 11 | Loopt rond, tekent mijlpaal 1 en 2 af | Werkblad stap 1 tot en met 4 |
| 0:29 | Controle van begrip | 12 | Wisbordvraag over trainingsdata en testdata | Schrijft een letter op |
| 0:32 | Practicum, deel 2 | 13 | Loopt rond, tekent mijlpaal 3 af | Werkblad stap 5 tot en met 8 |
| 0:44 | Afsluiting | 14 | Reflectieformulier | Vult het formulier alleen in |
| 0:48 | Vooruitblik | 15 | Verzamelt de werkbladen | Bewaart de bestanden |

Het langste stuk uitleg achter elkaar is slide 6 tot en met 9: ongeveer 7 minuten, met daarna de wisbordvraag van slide 10.

> **Loopt de les uit?** Laat eerst controle 2 (slide 12) vallen en bespreek die vraag bij mijlpaal 3. Laat daarna drie in plaats van vier eigen tekeningen per letter maken; de rest gebeurt thuis. Sla het reflectieformulier nooit over; wie het niet af krijgt, levert het de volgende dag in.

## Voorkennis activeren

**Slides 2 tot 3, 3 minuten.** Slide 2 is de ophaalvraag uit I2.4: je test een model op dezelfde voorbeelden als waarmee je het trainde. Wat meet je dan? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (hoe goed het de trainingsdata kent).
- A: de leerling denkt dat testen altijd met nieuwe voorbeelden gaat.
- C: de leerling verwart een goede score met snelheid.
- D: er wordt wel iets gemeten, alleen niet wat je wilt weten.

Zet daarna de traceervraag op het bord (D1.8, D1.13): `gewichten = [2, 3, 1]`, `pixels = [1, 0, 1]`, `som = 0` en `for i in range(3): som = som + gewichten[i] * pixels[i]`. Welke waarde heeft `som` na de lus? Goed: 3. Wie 6 zegt, laat `pixels[i]` weg; dat is precies de fout die bij `voorspel` dreigt, dus loop de lus nog één keer hardop langs.

Brugzin: "Vandaag train je een model op je eigen tekeningen en test je het op die van een ander tweetal. Voorspel wat er gebeurt." Slide 3 toont in een halve minuut de unit: vandaag trainen (I3.1), dan bouwen en beoordelen (I3.2), en voor vwo waarom trainen werkt (I3.3).

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 en 5 | Een model leert welke vakjes tellen: elk vakje krijgt een gewicht (zelf ontdekt) | Geen formule |
| 1 | 6 | De knoppen (gewichten en bias, I2.3) worden bijgesteld, en de fout wijst de kant op | Geen verborgen lagen: hier is het één neuron |
| 2 | 9 en 10 | De fout (met teken) bepaalt hoeveel en in welke richting een gewicht verandert | Geen afgeleide; die komt in I3.3 (vwo) |
| 3 | 12 | De score op testdata zegt meer dan die op trainingsdata | Geen validatieset |

**Slide 4, 2 minuten.** Laat een T en een L zien op een raster van 5 bij 5. Vraag: "Welke vakjes pleiten voor T? Teken het raster en kleur ze." Laat een paar tekeningen zien.

**Slide 5, 4 minuten.** De gewichtenkaart toont wat een echt model leerde van zes tekeningen. Vraag voor elke klik: "Wat verwacht je nu?" Laat de klas letten op de bovenste rij, de linkerkolom en de gemiddelde fout naast het raster.

Na klik 4 (200 rondes) is de bovenste rij blauw en zijn de linkerkolom en de onderste rij geel: die pleiten voor L. Vraag een leerling (naamstokje) waarom de vakjes rechts in het midden bijna 0 zijn. Zeg tot slide 6 niets over wat een gewicht is.

**Slides 6 tot 8, 3 minuten.** Slide 6 koppelt de knoppen van I2.3 aan de gewichten van vandaag. Slide 7 noemt de doelen, slide 8 de vier mijlpalen en wat je bij elke mijlpaal wilt zien.

## Voordoen (hardop denken)

**Slide 9, 4 minuten.** Reken één stap van het leren voor. Het model krijgt een T (doel 1) en zegt 0,1. Per klik verschijnt een stuk van de code.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Het model geeft een getal tussen 0 en 1: hoe zeker het is dat het een T is. Nu zegt het 0,1. Maar het is een T." |
| 2 | "De fout is 0,1 min 1, dus min 0,9. Een grote fout, en negatief: het model zat te laag." |
| 3 | "Is een vakje wit, dan is het 0 en verandert er niets. Is het zwart, dan verandert het gewicht met min 0,1 keer min 0,9 keer 1: plus 0,09. Het gewicht gaat omhoog." |
| 4 | "De bias doet hetzelfde, voor een vakje dat altijd 1 is. Dan komt het volgende voorbeeld." |

Noem bij elke regel de waarden hardop. Haakt de klas af, zet dan één vakje op het bord en reken samen dat ene gewicht uit. Wijs bij klik 3 terug naar slide 5: het vakje dat omhoog gaat, wordt blauwer.

Slotzin: "Kijk, vergelijk met het goede antwoord, schuif een stukje op. Duizend keer."

## Begeleide inoefening en controle van begrip

**Slide 10, 1 minuut, en slide 12, 3 minuten.** Iedereen schrijft op het wisbordje. Wacht drie seconden en kies de beurt met een naamstokje; een tweede leerling herhaalt een goed antwoord in eigen woorden.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Het doel is T, het model zegt 0,1. Wat gebeurt er met het gewicht van een zwart vakje? | A (het gaat omhoog) | 3 | Terug naar slide 9, klik 3: min keer min is plus |
| 2 | 12 | 100% op de eigen tekeningen, 60% op die van een ander tweetal. Wat zegt dat? | C (overfit op de eigen tekeningen) | 2 | Terug naar slide 2: wat meet je als je test op dezelfde voorbeelden? |

- Controle 1, B (omlaag): de leerling kijkt naar het teken van de fout, niet naar de richting van de bijstelling. C: de leerling denkt dat alleen een kleine fout iets bijstelt. D: de leerling denkt dat een gewicht na een fout wordt gewist.

Doe daarna één nieuw geval samen op wisbordjes voordat het practicum begint: het doel is L (0), het model zegt 0,8, een vakje is zwart. Welke kant gaat het gewicht op? Help met een vraag ("Is de fout positief of negatief?"), niet met het antwoord. (Fout +0,8, bijstelling −0,08: het gewicht gaat omlaag.)

- Controle 2, A: de leerling leest alleen de eerste score. B: de leerling zoekt de fout in de code. D: kan kloppen, maar laat eerst zien welke tekeningen fout gaan.

**Aftekenen.** Loop één keer rond, in de volgorde waarin de handen omhoog gaan. Zet een paraaf op de mijlpalenlijst van het werkblad.

| Mijlpaal | Wat je wilt zien | Rond |
| --- | --- | --- |
| 1 Data klaar | Minstens 6 voorbeelden per letter, eigen tekeningen erbij, `leer.py` leest het bestand zonder foutmelding | 0:25 |
| 2 Model leert | `voorspel` zelf geschreven; score op de trainingsdata 100%, of het tweetal kan zeggen waarom niet | 0:29 |
| 3 Getest | `test.txt` komt van een ander tweetal; het tweetal toont de score en verklaart één fout | 0:42 |
| 4 Afgesloten | Reflectieformulier ingevuld | 0:48 |

Kom je niet rond, laat dan tweetallen elkaar aftekenen voor mijlpaal 1 en 2 en teken alleen mijlpaal 3 zelf af. Zit een tweetal vast bij `voorspel`, vraag dan: "Wat moet er bij `som` voor vakje 0? En voor vakje 1? Welke lus doet dat 25 keer?"

## Zelfstandig werken

**Slide 11, 12 minuten, en slide 13, 12 minuten.** Begin pas als controle 1 goed ging. Zeg bij slide 11 de zes punten:

1. Wat: deel 1 is werkblad stap 1 tot en met 4, deel 2 is stap 5 tot en met 8.
2. Hoe: in tweetallen; de bestuurder typt, de navigator denkt mee. De eerste twee minuten zonder hulp.
3. Hoe lang: twaalf minuten per deel, met de timer.
4. Hulp: eerst het andere tweetal, dan jij.
5. Het werk: jij tekent de mijlpalen af. Wat niet af komt, is huiswerk.
6. Klaar: vraag de paraaf en begin aan het volgende deel.

Stel de tweetallen zelf samen: een vlotte programmeur naast iemand die het nog spannend vindt. Laat ze wisselen bij het begin van deel 2 en nog eens bij stap 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| Stap 1 | vastzetting | Bestanden openen, `leer.py` één keer draaien | ja | ja |
| Stap 2 | vastzetting | Vier eigen tekeningen per letter toevoegen | ja | ja |
| Stap 3 | synthese | `voorspel` afmaken: de lus en één regel | ja | ja |
| Stap 4 | vastzetting | Draaien, score en gewichten noteren (mijlpaal 1 en 2) | ja | ja |
| Stap 5 | vastzetting | Tekeningen uitwisselen, `test.txt` opslaan | ja | ja |
| Stap 6 | vastzetting | Score op de testdata noteren | ja | ja |
| Stap 7 | verdieping | Eén fout verklaren met de gewichten (mijlpaal 3) | ja | ja |
| Stap 8 | verdieping | Eén verbetering proberen en meten | als er tijd is | ja |
| Verwarringstabel | synthese | Functie `verwarring` schrijven | nee | ja |
| Twee andere letters | verdieping | Zelfde practicum met bijvoorbeeld O en X | extra | extra |

Wie onder de 80% zat bij controle 1, werkt de eerste minuten met jou aan stap 3. Laat de leerlingen de bestanden al aan het eind van I2.6 klaarzetten; opstarten kost anders 2 tot 3 minuten. Wie alles uittypt in plaats van te kopiëren, maakt 6 tekeningen in plaats van 8.

Wat je vaak ziet:

- Een tekening met 4 of 6 regels, of andere tekens dan `#` en `.`: `leer.py` meldt dat. Vraag: "Hoeveel regels heeft elke tekening?"
- 50% op de trainingsdata: `voorspel` is nog niet af. Vraag: "Wat geeft `voorspel` terug als `som` alleen de bias is?"
- 100% op beide: "Probeer een T die een rij lager staat. Wat doet het model?"
- Een tweetal dat de gewichten niet leest: "Welk vakje heeft het hoogste gewicht? Past dat bij jullie tekeningen?"

**Huiswerk.** Wie mijlpaal 3 niet haalde, maakt stap 5 tot en met 7 af (ongeveer 15 minuten). Iedereen bewaart `voorbeelden.txt`, `test.txt`, `leer.py` en het werkblad voor I3.2.

## Afsluiting (exit-ticket)

**Slide 14, 4 minuten.** Het reflectieformulier staat onderaan het werkblad. Iedereen vult het alleen in en levert het in bij de deur.

1. Wat staat er in `voorbeelden.txt`, en waarom staan er voorbeelden van beide letters in? (doel 1)
2. Je score was 100% op je eigen tekeningen en lager op die van een ander tweetal. Wat zegt dat over het model? (doel 2)
3. Kies een fout van het model. Welk vakje of welke vakjes verklaren die? (doel 3)
4. Wat doe je de volgende keer anders?

Sorteer de formulieren na de les op vraag 2. Heeft minder dan 80% die goed, begin I3.2 dan met de ophaalvraag over trainingsdata en testdata. Wie "het model is slecht" schrijft, spreek je in I3.2 aan: het model leert uit data die mensen maakten, en dat is ook het antwoord op de briefjes van I2.6.

**Slide 15, 2 minuten.** Vooruitblik: volgende les begint de eindopdracht, waarin je een toepassing bouwt en beoordeelt.

## Differentiatie havo/vwo

- **Havo:** stap 1 tot en met 7 in de les; stap 8 als er tijd is.
- **Vwo:** ook stap 8, en daarna de verwarringstabel: een functie van ongeveer acht regels die telt hoeveel T's een L werden en andersom.
- **Extra (beide):** twee andere letters kiezen en uitleggen waarom de score hoger of lager uitvalt.
- **Meer steun:** geef `voorspel` met de lus er al in, zodat alleen de regel in de lus ontbreekt. Een tweetal dat de data niet af krijgt, start met de zes voorbeelden uit `voorbeelden.txt`.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Het getal bij een vakje | gewicht | Hoe sterk dit vakje voor T pleit | 0,84 in de bovenste rij | De score van het model |
| De tekeningen waarmee je traint | trainingsdata | De voorbeelden waarvan het model leert | Je eigen tekeningen | De tekeningen van een ander tweetal |
| De tekeningen waarmee je test | testdata | Voorbeelden die het model nog niet zag | De tekeningen van een ander tweetal | Je eigen tekeningen |
| Te precies op de trainingsdata gepast | overfitten | Goed op trainingsdata, slecht op testdata | 100% op je eigen tekeningen, 60% op die van een ander tweetal | 100% op beide |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een goede score op de trainingsdata is een goed model | Controle 2, A; "Het is 100%, dus klaar" | Slide 2: wat meet je als je test op dezelfde voorbeelden? | Stap 6: test op andermans tekeningen | Hypothese |
| Het model begrijpt wat een T is | "Het weet dat een T een balk heeft" | Zeg "het model telt zwarte vakjes", nooit "het ziet een T" | Slide 5: alleen vakjes met gewichten, geen vorm | Hypothese |
| Meer rondes is altijd beter | Zet `RONDES` op 100000 | Stap 8: één verandering tegelijk en meten | De meting: de score op de testdata verandert niet | Hypothese |
| Een fout van het model is een fout in de code | "Het programma werkt niet" | Stap 7: kijk eerst naar de gewichten | Slide 5: het model kent alleen wat het zag | Hypothese |
| Het model is zelf slecht of oneerlijk | Controle 2, B of D; reflectievraag 2: "het model is slecht" | Slide 2: het model telt wat in de trainingsdata stond | Stap 7: een L in het midden heeft het model nooit gezien | Hypothese |
| Iemand heeft de gewichten getypt | "Wie bepaalde dat dit vakje 0,84 is?" | Slide 6: niemand typte de getallen | Slide 9: ze komen uit het bijstellen | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (stappen, mijlpalenlijst, logboek, reflectieformulier en verwarringstabel), één per tweetal.
- Bestanden bij deze les: [`leer.py`](materiaal/leer.py) (met een gat in `voorspel`), `voorbeelden.txt` (zes startvoorbeelden) en `test_voorbeeld.txt` (twaalf tekeningen als reservetest). Geef de leerlingen `leer.py` en `voorbeelden.txt`; houd `test_voorbeeld.txt` achter als reserve.
- Een computer met Python 3.11 of nieuwer per tweetal, met Thonny of een andere editor. Er zijn geen extra bibliotheken nodig.
- Wisbordjes en stiften, papier met een leeg raster van 5 bij 5 (slide 4) en je eigen mijlpalenlijst.
- Een manier om bestanden uit te wisselen: schoolmail, een gedeelde map of een USB-stick. Is er niets, dan typen de tweetallen elkaars tekeningen over; dat kost twee minuten extra.
- De gewichten op slide 5 komen uit een echte run van `leer.py` met `voorbeelden.txt`.
- `leer.py` meldt zelf drie fouten in het Nederlands: een verkeerde tekening, maar één letter in het bestand, of een ontbrekend bestand.
