# Antwoorden G2.5: Eindopdracht: is dit probleem haalbaar voor een computer?

Alle getallen zijn met Python 3 nagerekend. De tijden uit de meetkaart verschillen per computer; hieronder staan de getallen uit de antwoorden van G2.4 en de ruimte die ik toesta.

## De controlemomenten

- **Slide 2 (ophaalvraag):** B. **Slide 7 (controle 1):** A. **Slide 8 (controle 2):** C. **Slide 9 (controle 3):** B. De betekenis van de foute antwoorden staat in het lesplan.
- **Slide 3, de vijf situaties:** 1 hoogste getal van 1 miljoen: A (een miljoen stappen is 0,001 seconde). 2 beste rondreis langs 25 steden: B (24! : 2 rondreizen, ongeveer 3 × 10²³, bij 10⁹ per seconde ongeveer 10 miljoen jaar). 3 stopt elk programma: C. 4 twee gelijke scores in 100 000, alle paren: A (4 999 950 000 paren, ongeveer 5 seconden). 5 beste rugzak met 60 voorwerpen: B (2⁶⁰ ongeveer 1,15 × 10¹⁸ rugzakken, ongeveer 37 jaar).
- **Exit-ticket:** 1: onmogelijk, doel 1. Veelgemaakte antwoorden: te traag (onmogelijk en te traag verward) en haalbaar. 2: 24 uur (drie stappen erbij, elk twee keer zoveel: 8 keer 3 uur), doel 2. Veelgemaakte antwoorden: 9 uur (3 × 3, drie stappen erbij opgeteld) en 6 uur (maar één keer verdubbeld). 3: een slotzin die zegt wat niet gemeten is, doel 3. Veelgemaakt: een slotzin zonder voorbehoud ("dit werkt altijd"). Een goede slotzin is bijvoorbeeld "Ik heb het op drie sets van 16 voorwerpen gemeten; voor 50 pakketten weet ik niet of de regel even goed is."

## Casus 1: Yara (haalbaar)

**1a.** Ongeveer 200 000 × 200 000 : 2 = 2 × 10¹⁰ paren (precies 19 999 900 000). **1b.** 2 × 10¹⁰ : 10⁹ = 20 seconden.

**Advies, model (1c).** (1) Dit is haalbaar, want alle paren vergelijken is zo klaar. (2) Er zijn ongeveer 2 × 10¹⁰ paren; bij 10⁹ vergelijkingen per seconde duurt dat ongeveer 20 seconden. (3) Ik adviseer elk paar te vergelijken; slimmer is niet nodig. (4) Ik weet niet hoe snel jouw computer is; op een trage computer duurt het misschien tien keer langer, en dan is het nog steeds haalbaar.

**Vwo (1d en 1e).** 2 miljoen scores: 1 999 999 000 000 paren, ongeveer 2 × 10¹², dat is honderd keer zoveel als bij 200 000 (tien keer zoveel scores, 10 × 10 keer zoveel paren): ongeveer 2000 seconden, dus ruim een half uur. Nog haalbaar. Bij de rugzak is tien voorwerpen erbij 1024 keer zoveel werk. Het verschil: bij Yara groeit het werk met n × n (kwadratisch, polynomiaal) en wordt tien keer zoveel scores honderd keer zoveel werk; bij de rugzak groeit het met 2ⁿ (exponentieel) en wordt tien erbij 1024 keer zoveel werk. Een goede leerling zegt: bij polynomiaal kun je met een tien keer zo grote n nog werken, bij exponentieel niet.

**Niveau.** Haalbaar met rekensom en eenheid is niveau 2. Niveau 3: noemt 2 miljoen scores (2000 s) en dat het kwadratisch groeit (havo), of het contrast met 2ⁿ (vwo).

## Casus 2: Sam (te traag)

**2a.** Te traag. Spoor A is het handelsreizigersprobleem, spoor B het rugzakprobleem.

**Spoor A, 20 adressen (2b).** Met mijn meetkaart (n = 10, 1,7 s): 20 adressen hebben 19! ≈ 1,2 × 10¹⁷ routes, 10 steden hebben 9! = 362 880 routes. Verhouding 19! : 9! = 335 221 286 400 (3,35 × 10¹¹). Tijd: 1,7 × 3,35 × 10¹¹ ≈ 5,7 × 10¹¹ seconden = ongeveer 18 000 jaar (18 071). De leerling met een andere meetkaart komt op een ander getal; goed is: dezelfde methode, en een uitkomst in jaren die binnen een factor 10 van mijn getal ligt (1 800 tot 180 000 jaar). Wie met de gemeten factor (meer dan 10, oplopend) rekent, komt hoger uit: ook goed.

**Spoor B, 50 pakketten (2b).** Met mijn meetkaart (n = 20, 2,9 s): van 20 naar 50 voorwerpen is 2³⁰ = 1 073 741 824 keer zoveel (factor 2 per voorwerp). Tijd: 2,9 × 1,07 × 10⁹ ≈ 3,1 × 10⁹ seconden = ongeveer 99 jaar. Met de gemeten factor 4,4 per twee voorwerpen komt er ongeveer 400 jaar uit (4,4¹⁵ ≈ 4,5 × 10⁹, × 2,9 s ≈ 1,3 × 10¹⁰ s). Goed is: de methode klopt. Een snellere of tragere computer geeft 10 tot 1000 jaar.

**Advies, model, spoor A (2a tot en met 2d).**
1. Soort: te traag, want dit is het handelsreizigersprobleem en alles proberen duurt jaren.
2. Cijfers: met mijn meetkaart duurt alles proberen bij 20 adressen ongeveer 18 000 jaar (10 steden: 1,7 s, × 3,35 × 10¹¹).
3. Advies: de gulzige regel (steeds naar het dichtstbijzijnde adres). Hij doet ongeveer 20 × 20 = 400 stappen, dus direct klaar. Op mijn drie kaarten met 9 steden was de route gemiddeld 14% langer dan de beste (3% tot 23%). Eventueel verbeteren door kruisingen weg te halen (G1.5).
4. Niet zeker: ik mat alleen op 9 steden en drie kaarten; bij 20 adressen kan het slechter of beter zijn, en ik heb de tijd van de gulzige regel niet gemeten.

**Advies, model, spoor B (2a tot en met 2d).**
1. Soort: te traag, want dit is het rugzakprobleem en alles proberen duurt jaren.
2. Cijfers: met mijn meetkaart (20 voorwerpen in 2,9 s) duurt alles proberen bij 50 pakketten 2,9 × 2³⁰ ≈ 3,1 × 10⁹ s, ongeveer 99 jaar.
3. Advies: de gulzige regel (meeste punten per kilo dat nog past). Op mijn drie sets van 16 voorwerpen haalde hij gemiddeld 97% van het beste (95% tot 100%). Dat is voor een dagelijkse lading goed genoeg.
4. Niet zeker: ik mat alleen op 16 voorwerpen en drie sets; met 50 pakketten (en andere gewichten) kan de regel slechter zijn.

**Vwo, 2e en 2f.** Een computer 1000 keer zo snel is ongeveer 2¹⁰ keer zo snel: spoor B krijgt 10 pakketten extra (in dezelfde tijd 60 pakketten in plaats van 50), spoor A twee adressen extra. Voor Sam: 99 jaar wordt 36 dagen (98,7 jaar × 365 : 1000), nog te lang voor een ochtendronde; 18 000 jaar wordt ongeveer 18 jaar. Het punt: bij exponentiële of faculteitsgroei lost hardware het niet op. **2g en 2h.** Spoor A, n = 20: gulzig 20 × 20 = 400 stappen, alles proberen 19! ≈ 1,2 × 10¹⁷; dat is ongeveer 3 × 10¹⁴ keer zoveel. Spoor B, n = 50: gulzig 2 500 stappen, alles proberen 2⁵⁰ ≈ 1,1 × 10¹⁵; ongeveer 4,5 × 10¹¹ keer zoveel.

**Niveau.** Zie het beoordelingsmodel (onderdeel 4).

## Casus 3: Noor (onmogelijk)

**3a.** Onmogelijk (onberekenbaar).

**3b, model.** Het stopprobleem is onberekenbaar, dat is bewezen: er bestaat geen programma dat van elk programma en elke invoer vooraf zegt of het stopt. Dat komt niet doordat computers te traag zijn of te weinig geheugen hebben; ook de snelste computer van de toekomst kan het niet.

**3e (vwo), de gedachte van het bewijs.** Stel dat Noors app `stopt(programma, invoer)` bestaat en altijd het goede antwoord geeft. Maak dan een programma `dwars` (G2.3) dat de app vraagt of `dwars(dwars)` stopt, en dan het omgekeerde doet: zegt de app "stopt", dan gaat `dwars(dwars)` eeuwig door; zegt de app "stopt niet", dan stopt `dwars(dwars)` direct. Dat is een tegenspraak. Wat de app ook zegt, het is fout. Dus de app kan niet bestaan.

**3c en 3d.** Wat wél kan: een tijdslimiet instellen (na 10 seconden afbreken met de melding "duurt te lang"), of controleren op bekende patronen (een `while True` zonder `break`), of alleen programma's van een bepaald soort toelaten (alleen `for`-lussen met een vaste bovengrens). Wat dat niet kan: voor elk willekeurig programma het goede antwoord geven; een tijdslimiet kan een programma dat daarna wel gestopt zou zijn toch afbreken.

**3f (extra).** Nee, het hangt niet van de taal af. Wat in Python niet kan, kan ook niet in machinetaal of op een Turingmachine: G2.1 liet dezelfde som op die drie niveaus zien, en ze kunnen dezelfde berekeningen doen, dus ook hetzelfde niet. Dit is geen leerstof van G2.3: het is een extra vraag voor niveau 3, en een goed redenerende leerling mag het zeggen zonder het te weten. Een leerling die het verband met de Turingmachine kent, haalt hier niveau 3 bij onderdeel 5.

**Niveau.** Zie het beoordelingsmodel (onderdeel 5).

## Het beoordelingsmodel

Thema G levert één cijfer per leerling op uit het practicum (G2.4) en de eindopdracht (G2.5). Hoe zwaar dat cijfer meetelt, staat in het PTA van de school en niet hier.

Er zijn zeven onderdelen. Elk onderdeel krijgt een niveau van 0 tot en met 3. Niveau 2 is wat ik van elke leerling verwacht.

| # | Onderdeel | Eindterm | Weging | Samen of alleen | Waar ik het zie |
| --- | --- | --- | --- | --- | --- |
| 1 | Meten en voorspellen | G1 | 15 | samen | meetkaart regel 1 tot en met 4, mijlpaal 1 en 3 van G2.4 |
| 2 | Kwaliteit meten | G1 | 15 | samen | meetkaart regel 5 tot en met 8, mijlpaal 2 en 3 van G2.4 |
| 3 | Casus 1: haalbaar | G1 | 10 | alleen | het advies bij Yara |
| 4 | Casus 2: te traag, met eigen cijfers | G1 | 20 | alleen | het advies bij Sam, mijlpaal 4 |
| 5 | Casus 3: onmogelijk | G2 | 20 | alleen | het advies bij Noor |
| 6 | Een eerlijk en duidelijk advies | G1, G2 | 10 | alleen | alle drie de adviezen, vooral zin 4 |
| 7 | Het eigen werk uitleggen | G1, G2 | 10 | alleen | de regelvraag, of het gesprek |
| | **Totaal** | | **100** | 30 samen, 70 alleen | |

### De niveaus

| Onderdeel | 0 Nog niet | 1 Begin | 2 Op niveau | 3 Sterk |
| --- | --- | --- | --- | --- |
| **1 Meten en voorspellen** (15) | Geen metingen, of getallen zonder eenheid die niet bij het bestand passen | Metingen staan er, maar de factor of de voorspelling ontbreekt of is niet gecontroleerd; de grens is geraden | Metingen met eenheid, de factor uit de laatste twee metingen, een voorspelling die met een meting is vergeleken (minder dan een factor 2 verschil), de grens van een minuut volgt uit de eigen tabel | Als 2, en zegt waarom de voorspelling iets te laag uitvalt, of wat de grens met de computer te maken heeft (andere computer, andere grens, zelfde groei). Vwo: de grens van een dag of de gevolgen van 1000 keer sneller kloppen |
| **2 Kwaliteit meten** (15) | Niets gemeten | Eén kaart of set, of de procenten zijn verkeerd uitgerekend (door de lange route gedeeld, het verschil niet gedeeld) | Drie kaarten of sets, procenten kloppen (hooguit 1 procentpunt verschil), gemiddelde en slechtste genoemd, een oordeel met een getal | Als 2, en regel 8 zegt eerlijk wat niet gemeten is (alleen 9 steden of 16 voorwerpen, geen garantie). Vwo: n × n tegenover (n − 1)! of 2ⁿ |
| **3 Casus 1** (10) | Geen indeling, of een indeling zonder reden | Haalbaar, maar zonder rekensom, of de rekensom klopt niet (2 × 10¹⁰ stappen als 20 000 s) | Haalbaar, met 2 × 10¹⁰ paren en 20 seconden bij 10⁹ per seconde, en eenheden erbij | Als 2, en noemt de groei: bij 2 miljoen scores honderd keer zoveel (ongeveer 2000 s). Vwo: zet dit tegenover 2ⁿ (tien erbij is 1024 keer zoveel) |
| **4 Casus 2** (20) | Geen cijfers, geen aanpak | Zegt te traag, maar het getal komt niet uit de eigen meetkaart of is onbegrijpelijk; de aanpak is "snellere computer" | De tijd voor alles proberen uit de eigen meetkaart (methode klopt, uitkomst binnen een factor 10 van de verwachting), de gulzige regel als aanpak, de gemeten kwaliteit uit de meetkaart, en een zin over wat niet gemeten is | Als 2, en legt uit waarom een snellere computer niet helpt (1000 keer sneller is tien voorwerpen of twee steden erbij), of noemt een verbetering en wat die oplevert. Vwo: het verschil in groei tussen de gulzige regel en alles proberen |
| **5 Casus 3** (20) | Zegt dat het kan, of dat het alleen te traag is en met snellere computers lukt | Zegt dat het niet kan, zonder reden of met een verkeerde reden ("het is te moeilijk") | Onmogelijk, bewezen, niet door snelheid of geheugen, en zegt wat wél kan (tijdslimiet, beperkte soorten programma's). Vwo: geeft de bewijsgedachte in eigen woorden | Als 2, en zegt dat het niet van de taal afhangt (Python, machinetaal, Turingmachine) of onderscheidt onmogelijk en te traag precies aan de hand van de drie casussen |
| **6 Advies** (10) | Geen advies, of geen zin 4 | Een advies, maar niet in de vier delen, of stellig zonder grond ("dit werkt altijd") | Per casus soort, cijfers, advies en wat niet zeker; korte gewone zinnen; eenheden erbij | Als 2, en Sam of Noor kan er zonder uitleg mee beslissen; de zin over wat niet zeker is, is concreet en raakt iets wat echt niet gemeten is |
| **7 Uitleggen** (10) | Kan geen getal in het advies toelichten | Zegt wat er staat, maar niet waarvoor of waar het vandaan komt | Legt in eigen woorden uit waar een getal of keuze vandaan komt, ook bij een getal dat de partner mat | Als 2, en voorspelt wat er verandert als een getal anders is (computer twee keer zo snel, een kaart erbij, n = 25) |

**Havo en vwo.** Het model is hetzelfde. Het verschil zit in wat bij niveau 2 en 3 hoort: voor vwo is de bewijsgedachte (onderdeel 5) onderdeel van niveau 2, en zijn de grens van een dag (1), polynomiaal tegenover exponentieel of faculteit (2, 3 en 4) onderdeel van niveau 3. Een havoleerling haalt niveau 3 zonder die vwo-toevoegingen, via de punten die in de kolom staan (bijvoorbeeld bij onderdeel 3 het getal voor 2 miljoen scores, bij onderdeel 5 de onafhankelijkheid van de taal).

**Onderdeel 7** is het niveau van de regelvraag, of van het gesprek als dat er was. Een goed antwoord op de vraag bij het exit-ticket telt niet.

### Het cijfer berekenen

Punten per onderdeel = weging × niveau : 3. Het cijfer = 1 + 9 × (totaal aantal punten : 100), afgerond op één decimaal (een half naar boven).

| Alles op niveau | Punten | Cijfer |
| --- | --- | --- |
| 1 | 33,3 | 4,0 |
| 2 | 66,7 | 7,0 |
| 3 | 100 | 10,0 |

De grens voor een 5,5 ligt bij 50 punten.

**Voorbeeld: één tweetal, twee cijfers.** Het tweetal heeft voor onderdeel 1 en 2 niveau 2 en 2 gehaald (de meetkaart): 10 + 10 = 20 punten voor beiden.

| | Onderdeel 3 | Onderdeel 4 | Onderdeel 5 | Onderdeel 6 | Onderdeel 7 | Individuele punten | Totaal | Cijfer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Leerling A | 3 (10) | 2 (13,3) | 2 (13,3) | 2 (6,7) | 2 (6,7) | 50,0 | 70,0 | 7,3 |
| Leerling B | 2 (6,7) | 3 (20) | 1 (6,7) | 2 (6,7) | 1 (3,3) | 43,3 | 63,3 | 6,7 |

Leerling B heeft dezelfde meetkaart ingeleverd, maar casus 3 klopte niet (geen reden bij "onmogelijk") en kon de eigen casus 2 niet uitleggen. Dat scheelt ruim een half punt in het cijfer. (Controle met de formule: A 210 : 300 × 9 + 1 = 7,3; B 190 : 300 × 9 + 1 = 6,7.)

### Voorwaarden

- **Wie de eigen getallen niet kan uitleggen, krijgt nog geen cijfer.** Staat onderdeel 7 op niveau 0, dan volgt eerst het gesprek hieronder. Wat de leerling daarna nog niet kan uitleggen, telt voor die leerling niet mee bij onderdeel 3, 4 en 5.
- **Geen meetkaart, of niet af:** de reserve-meetkaart (zie hieronder) mag worden gebruikt voor casus 2, maar dan krijgt onderdeel 4 hoogstens niveau 2, en onderdeel 1 en 2 krijgen het niveau dat uit het werkblad van G2.4 blijkt (zonder werkblad: 0). Een inhaalmoment bij G2.4 kan dat herstellen: de leerling meet alsnog en laat de meetkaart aftekenen.
- **Een partner valt uit** (ziek): de ander werkt door en wordt niet benadeeld. De afwezige leerling doet het advies op een later moment en krijgt voor onderdeel 1 en 2 het niveau van het eigen werkblad en de kaart.
- **Niet op tijd ingeleverd:** beoordeeld wordt wat er uiterlijk de volgende schooldag ligt. Voor te laat inleveren zonder geldige reden gelden de regels van de school.
- **Wie alleen werkte,** wordt met hetzelfde model beoordeeld.

## Individueel beoordelen

Het risico van een tweetal bij het practicum is dat één leerling het meeste doet. Het model vangt dat op: onderdeel 3 tot en met 7 zijn individueel (70 van de 100 punten), en de meetkaart (onderdeel 1 en 2) is per leerling ingevuld en per leerling afgetekend. Een meetkaart die precies gelijk is aan die van de partner, mag; een advies dat precies gelijk is aan dat van een ander, is een reden voor een vraag.

### De lijst voor de regelvragen

Eén regel per leerling, ingevuld bij de regelvraag.

| Leerling | Spoor | Mijlpaal 4 (tijd) | Regelvraag | Niveau | Gesprek nodig? |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |

| Vraag | Een antwoord op niveau 2 |
| --- | --- |
| "Hoe kom je aan dit getal?" | Wijst de rekensom aan: "Mijn tijd bij 10 steden, keer 19! gedeeld door 9!." |
| "Waarom de gulzige regel en niet alles proberen?" | "Alles proberen duurt 18 000 jaar; de gulzige regel is in een tel klaar, op mijn kaarten gemiddeld 14% langer." |
| "Wat verandert er als je computer twee keer zo snel is?" | "Spoor B: één voorwerp meer; spoor A: de tijd wordt de helft, dus 9000 jaar. Het blijft te traag." |
| "Waarom is dit onmogelijk en niet te traag?" | "Bij te traag kan het in principe wel; hier is bewezen dat er geen programma voor bestaat." |
| "Waar komt dit percentage vandaan?" | Wijst een regel van de meetkaart aan en zegt op welke drie kaarten of sets het gemeten is. |

## De reserve-meetkaart

Voor wie de eigen meetkaart mist. De kaart bevat de getallen uit G2.4; de leerling mag ze gebruiken voor casus 2.

**Spoor A (rondreis).** Regel 1: n = 10, tijd 1,7 s. Regel 2: de factor van 10 naar 11 steden is 10, van 11 naar 12 is 11, enzovoort (n voor de stap van n naar n + 1). Regel 3: grens van een minuut: 11 steden. Regel 4: 12 steden ongeveer 3 minuten. Regel 5: 16%, 3%, 23% (9 steden, zaad 2, 6 en 7). Regel 6: gemiddeld 14%, slechtste 23%. Regel 7: goed genoeg voor bezorgen. Regel 8: alleen 9 steden en drie kaarten gemeten.

**Spoor B (rugzak).** Regel 1: n = 20, tijd 2,9 s. Regel 2: factor 2 per voorwerp (gemeten ongeveer 4,4 per twee). Regel 3: grens van een minuut: 24 voorwerpen. Regel 4: 22 voorwerpen 15 s, 24 voorwerpen ongeveer 1 minuut. Regel 5: 100%, 96%, 95% (16 voorwerpen, zaad 1, 3 en 15). Regel 6: gemiddeld 97%, slechtste 95%. Regel 7: goed genoeg. Regel 8: alleen 16 voorwerpen en drie sets gemeten.

## Eigen werk, plagiaat en AI-hulp

Dezelfde afspraken als bij het eigen programma (D1.22 tot en met D1.25), korter.

1. Hulp vragen om iets te begrijpen mag altijd: aan mij, aan een klasgenoot, in je aantekeningen. Of daar ook een AI-hulp bij mag, beslis ik vooraf en zeg ik bij de opzet (slide 10). Mijn advies, net als bij D1: alleen als uitleg, met een regel in het logboek, niet om het advies te laten schrijven.
2. Je advies is je eigen tekst. Een getal uit je meetkaart noem je als zodanig; een zin van iemand anders neem je niet over.
3. Je moet elk getal en elke keuze in je advies kunnen uitleggen. Wat je niet kunt uitleggen, telt niet mee.

**Wat de opzet al voorkomt.** De getallen verschillen per computer en per spoor: een advies met precies de getallen uit deze antwoorden valt op. De zin over wat niet zeker is, moet over de eigen meting gaan; algemene zinnen ("misschien is het anders") zijn niveau 1. En mijlpaal 4 is een vraag in de les.

**Signalen (reden voor een vraag, geen bewijs).** Het advies gebruikt woorden en bewijzen die we niet hebben gehad; de getallen kloppen niet met de meetkaart; de zin "niet zeker" is algemeen en geen enkele keer over de eigen kaart; twee adviezen zijn gelijk tot de komma.

**Het gesprek.** Wanneer: onderdeel 7 op niveau 0, of een of meer signalen. Hoe: vijf minuten, met één leerling, het eigen advies en de meetkaart open. Vragen: (1) "Laat zien waar dit getal vandaan komt." (2) "Wat zou er veranderen als ...?" (3) "Schrijf het getal voor n = 25 op." Het niveau dat het gesprek oplevert, vervangt het niveau van onderdeel 7.
