# Lesplan G2.5: Eindopdracht: is dit probleem haalbaar?

| | |
| --- | --- |
| **Code** | G2.5 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G2 Berekenbaarheid (met G1 Complexiteit als stof) |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo klassieke moeilijke problemen herkennen en omgaan met onhaalbare groei, vwo het verschil tussen exponentieel en polynomiaal uitleggen), G2 (berekeningen karakteriseren op verschillende abstractieniveaus; klassieke onberekenbare problemen herkennen) |
| **Niveau** | havo en vwo, met eigen eisen per onderdeel in het beoordelingsmodel |
| **Duur** | 50 minuten; eindopdracht. De les sluit thema G voor het schoolexamen af, samen met het practicum G2.4 |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G2.4 Practicum: een moeilijk probleem aanpakken |
| **Volgende les** | geen les meer in thema G voor het schoolexamen (vwo volgt G1.6 en G3.1 apart) |
| **Voorkennis** | het stopprobleem (G2.3); de Turingmachine en de abstractieniveaus Python, machinetaal en Turingmachine (G2.1, G2.2); haalbaar als "binnen de tijd die je wilt wachten", 10⁹ stappen per seconde, polynomiaal en exponentieel (G1.1, G1.2); alle routes en het aantal routes (G1.3); rugzak, kleuren, kandidaat en nakijken (G1.4); de gulzige regel en de kwaliteit in procenten (G1.5); de meetkaart, de factor en de grens van een minuut (G2.4) |

**De eindopdracht in het kort.** Elke leerling schrijft een advies aan drie mensen: Yara (haalbaar), Sam (te traag) en Noor (onmogelijk). Bij Sam gebruikt de leerling de eigen meetkaart uit G2.4. Het advies telt samen met het practicum voor het cijfer van thema G; het beoordelingsmodel staat onder Zelfstandig werken, een korte versie op het werkblad.

**Wat G2.4 beloofde.** De meetkaart is het bewijs bij casus 2. Wie bij het exit-ticket van G2.4 vraag 1 fout had, krijgt een extra voorspelling (bij Voorkennis activeren). Wie geen meetkaart heeft, gebruikt de reserve-meetkaart onder Zelfstandig werken.

**Nieuwe woorden.** **Advies**: vier zinnen met de soort, de cijfers, het advies en wat je niet zeker weet. **Haalbaar**, **te traag** en **onmogelijk** als de drie soorten antwoord op "kan dat?"; onmogelijk betekent hier **onberekenbaar**. De rest kennen ze uit G1, G2.3 en G2.4.

Niet in deze les: nieuwe stof. Alles is eerder geleerd, op werkbladvraag 3f na: dat onberekenbaar niet van de programmeertaal afhangt (een extra vraag voor niveau 3).

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een probleem **indelen** als haalbaar, te traag of onmogelijk, met één reden (begrijpen). Je laat het zien bij drie problemen.
2. met de eigen meetkaart of 10⁹ stappen per seconde **uitrekenen** of een probleem haalbaar is, en een aanpak kiezen (toepassen). Je laat het zien met een tijd met eenheid bij casus 2.
3. een advies **schrijven** dat zegt wat je gemeten hebt, wat je adviseert en wat je niet zeker weet (creëren). Je laat het zien met een advies van vier zinnen per casus.

De doelen komen op slide 5, nadat de klas de drie soorten zelf heeft gevonden.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het stopprobleem | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Vijf situaties: kan een computer dat? | Kiest A, B of C, zegt waarom |
| 0:09 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:10 | Voordoen | 6 | Een advies in vier zinnen, één klik per zin | Zegt bij elke zin de vraag |
| 0:14 | Controle 1 tot en met 3 | 7 tot 9 | Drie wisbordvragen | Schrijft een letter op |
| 0:17 | Opzet | 10 en 11 | De drie casussen en de beoordeling | Pakt meetkaart en werkblad |
| 0:20 | Eindopdracht | 12 | Zet de klok, tekent mijlpaal 4 af | Schrijft het advies |
| 0:45 | Afsluiting | 13 en 14 | Exit-ticket, afronding van thema G | Levert in, vult het briefje in |

Het schrijven duurt 25 minuten, langer dan in een gewone les: dit is een eindopdracht die meetelt. Het langste stuk uitleg is het voordoen op slide 6, 4 minuten.

> **Loopt de les uit?** Laat situatie 5 op slide 3 weg en neem slide 10 en 11 samen in twee minuten. Sla controle 1 tot en met 3 en het exit-ticket nooit over. Wie om 0:44 niet klaar is, levert in wat er staat en maakt de rest thuis af (hoogstens 15 minuten, inleveren de volgende schooldag).

## Voorkennis activeren

**Slide 2, 3 minuten.** Kan één programma van elk programma zeggen of het stopt?

- Goed: B (nee, dat is bewezen onmogelijk).
- A (ja, met genoeg geheugen): denkt dat het om geheugen gaat. C (ja, maar het duurt jaren): verwart onmogelijk met te traag, het onderwerp van vandaag. D (dat weet nog niemand): weet niet dat het bewezen is.

Vraag daarna: "Wat is het verschil met een probleem dat veertig jaar duurt?" Laat de vraag hangen. Vraag ook: "Een rugzak met 20 voorwerpen: hoeveel rugzakken zijn er?" (2²⁰, ongeveer een miljoen; nodig bij casus 2).

Geef intussen wie bij het exit-ticket van G2.4 vraag 1 fout had een briefje: "Een rondreis met 12 steden duurt 3 minuten. Hoe lang duren 13 steden?" (36 minuten). Loop er in de eerste twee minuten langs.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee |
| --- | --- | --- |
| Ontdekken | 3 en 4 | "Kan dat?" heeft drie soorten antwoord: haalbaar, te traag, onmogelijk |
| Voordoen | 6 | Een advies in vier zinnen: soort, cijfers, advies, wat je niet zeker weet |

**Slide 3, 5 minuten.** Vijf situaties, één per klik. Iedereen schrijft eerst A, B of C op; is de klas verdeeld, dan zeggen een leerling met A en een leerling met B hun reden. Zeg tot slide 4 niets over de namen.

1. Het hoogste getal in een lijst van een miljoen: A (een miljoen stappen).
2. De beste rondreis langs 25 steden: B (24! routes, ongeveer 20 miljoen jaar).
3. Stopt elk programma? C, hoeveel jaar je ook wacht.
4. Twee gelijke scores in 100 000, alle paren: klinkt als B, maar is A (ongeveer 5 seconden).
5. De beste rugzak met 60 voorwerpen: B (2⁶⁰, ongeveer 36 jaar).

Vraag daarna: "Wat is het verschil tussen B en C?" Bij B kan het in principe wel, bij C nooit.

**Slide 4, 1 minuut.** De namen: haalbaar, te traag, onmogelijk (onberekenbaar). De grens van een minuut uit G2.4 scheidt haalbaar van te traag; G2.3 liet zien dat onmogelijk niet afhangt van de snelheid van de computer.

## Voordoen (hardop denken)

**Slide 6, 4 minuten.** Een advies voor Daan, die een toetsrooster met 40 vakken wil. Zeg per klik eerst de vraag, dan de zin.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Wat voor probleem is dit? Vakken met dezelfde leerlingen mogen niet tegelijk: het kleurprobleem uit G1.4. Alles proberen is te traag." |
| 2 | "Wat kost het? Vijf tijdstippen, veertig vakken: 5⁴⁰, ongeveer 9 × 10²⁷ roosters. Bij 10⁹ per seconde ongeveer 3 × 10¹¹ jaar." |
| 3 | "Wat adviseer ik? Een gulzige regel: elk vak het eerste tijdstip dat nog vrij is." |
| 4 | "Wat weet ik niet? Ik heb niet gemeten hoe goed die regel is. Dat schrijf ik op, want Daan beslist erop." |

Zeg erbij: bij een onmogelijk probleem adviseer je in zin 3 wat wél kan.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Controle | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | 50 pakketten wegen: past het in de bakfiets? | A (haalbaar: 50 keer optellen) | 1 | Vraag: moet je kiezen of alleen optellen? |
| 2 | 8 | 5 × 10⁹ stappen, 10⁹ per seconde: hoe lang? | C (5 s) | 2 | Op het bord: 5 000 000 000 : 1 000 000 000 |
| 3 | 9 | Welke slotzin hoort bij een eerlijk advies? | B (gemeten op drie kaarten, bij 20 adressen weet ik het niet) | 3 | Slide 6, klik 4: "Wat moet Daan nog weten?" |

Foute antwoorden:

- Controle 1: B denkt aan het rugzakprobleem, maar hier hoef je niet te kiezen. C ziet het niet als rekenprobleem. D weet niet dat je dit uit de aard van het probleem kunt zeggen.
- Controle 2: A deelt andersom, B rekent met 10⁶ per seconde, D rekent niet.
- Controle 3: A en C doen alsof drie metingen een bewijs zijn (G2.4, controle 4). D denkt dat een snellere computer het oplost.

## Zelfstandig werken

**Slide 10 en 11, 3 minuten.** Begin pas als controle 1 en 2 goed gingen; anders doe je casus 1 klassikaal. Vertel:

- Wat: de drie casussen op het werkblad, in het eigen spoor.
- Hoe: alleen, met je eigen meetkaart. De eerste twee minuten loop je alleen rond.
- Hulp: eerst de buur, dan de docent. Zeg hier of AI-hulp mag (de afspraken staan onder Eigen werk, plagiaat en AI-hulp).
- Het werk: het advies telt mee voor het cijfer. Slide 11 toont waarop je beoordeelt; de niveaus staan op het werkblad.
- Klaar: de inleverlijst nalopen.

**Slide 12, 25 minuten.** Zet de klok op 25 minuten. Loop eerst langs wie geen meetkaart heeft (reserve-meetkaart) en wie bij controle 1 of 2 twijfelde.

| Casus | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1 Yara | 100 000 scores, alle paren: haalbaar | a tot en met c | ook d en e (1 miljoen scores) | 4 |
| 2 Sam | 20 adressen of 50 pakketten, met de eigen meetkaart | a tot en met d | ook e en f (1000 keer sneller); g en h thuis | 10 |
| 3 Noor | Een app die zegt of een programma stopt: onmogelijk | a tot en met d | ook e (het bewijs) | 7 |
| Nalopen | De inleverlijst | in de les | in de les | 3 |

Vraag 3f (de programmeertaal) is extra, voor wie tijd over heeft. Wie casus 2 na 0:34 nog niet af heeft, schrijft casus 3 korter (vraag a en b).

Tijdbewaking: 0:24 "Wie is aan casus 2 begonnen?" 0:30 "Staat er in casus 2 een getal met een eenheid?" 0:36 "Noor: wat kan er wél?" 0:41 "Inleverlijst." 0:44 "Inleveren."

**Mijlpaal 4.** Teken af bij casus 2, met één vraag per leerling: "Hoe kom je aan dit getal?", "Wat gebeurt er als je computer twee keer zo snel is?", "Waarom de gulzige regel en niet alles proberen?" of "Waar komt dit percentage vandaan?" Noteer het niveau (0 tot 3) op de lijst voor de regelvragen (onder Zelfstandig werken). Geef verder alleen opmerkingen over de aanpak, geen cijfer.

**Huiswerk.** Wie om 0:44 niet klaar was, maakt het advies af. Vwo maakt ook 2g en 2h (ongeveer 5 minuten). Inleveren de volgende schooldag; wat niet binnenkomt, krijgt bij die onderdelen niveau 0.

### Uitkomsten van de casussen

De getallen komen uit de voorbeeldmeetkaart in de reserve-meetkaart hieronder. De tijden op de kaart van een leerling verschillen per computer; geef de ruimte die bij elke uitkomst staat.

#### Casus 1: Yara (haalbaar)

**1a.** Ongeveer 100 000 × 100 000 : 2 = 5 × 10⁹ paren (precies 4 999 950 000). **1b.** 5 × 10⁹ : 10⁹ = 5 seconden.

**Advies, model (1c).** (1) Dit is een zoekprobleem dat haalbaar is. (2) Er zijn ongeveer 5 × 10⁹ paren; bij 10⁹ vergelijkingen per seconde duurt dat ongeveer 5 seconden. (3) Ik adviseer elk paar te vergelijken; slimmer is niet nodig. (4) Ik weet niet hoe snel jouw computer is; op een trage computer duurt het misschien tien keer langer, en dan is het nog steeds haalbaar.

**Vwo (1d en 1e).** 1 miljoen scores: 499 999 500 000 paren, ongeveer 5 × 10¹¹, dat is honderd keer zoveel als bij 100 000 (tien keer zoveel scores, 10 × 10 keer zoveel paren): ongeveer 500 seconden, dus ruim 8 minuten. Nog haalbaar. Bij de rugzak is tien voorwerpen erbij 1024 keer zoveel werk. Het verschil: bij Yara groeit het werk met n × n (kwadratisch, polynomiaal) en wordt tien keer zoveel scores honderd keer zoveel werk; bij de rugzak groeit het met 2ⁿ (exponentieel) en wordt tien erbij 1024 keer zoveel werk. Een goede leerling zegt: bij polynomiaal kun je met een tien keer zo grote n nog werken, bij exponentieel niet.

**Niveau.** Haalbaar met rekensom en eenheid is niveau 2. Niveau 3: noemt 1 miljoen scores (500 s) en dat het kwadratisch groeit (havo), of het contrast met 2ⁿ (vwo).

#### Casus 2: Sam (te traag)

**2a.** Te traag.

**Spoor A, 20 adressen (2b).** Met de voorbeeldkaart (n = 10, 1,7 s): 20 adressen hebben 19! ≈ 1,2 × 10¹⁷ routes, 10 steden hebben 9! = 362 880 routes. Verhouding 19! : 9! = 335 221 286 400 (3,35 × 10¹¹). Tijd: 1,7 × 3,35 × 10¹¹ ≈ 5,7 × 10¹¹ seconden = ongeveer 18 000 jaar (18 071). De leerling met een andere meetkaart komt op een ander getal; goed is: dezelfde methode, en een uitkomst in jaren die binnen een factor 10 van het getal ligt (1 800 tot 180 000 jaar). Wie met de gemeten factor (meer dan 10, oplopend) rekent, komt hoger uit: ook goed.

**Spoor B, 50 pakketten (2b).** Met de voorbeeldkaart (n = 20, 2,9 s): van 20 naar 50 voorwerpen is 2³⁰ = 1 073 741 824 keer zoveel (factor 2 per voorwerp). Tijd: 2,9 × 1,07 × 10⁹ ≈ 3,1 × 10⁹ seconden = ongeveer 99 jaar. Met de gemeten factor 4,4 per twee voorwerpen komt er ongeveer 400 jaar uit (4,4¹⁵ ≈ 4,5 × 10⁹, × 2,9 s ≈ 1,3 × 10¹⁰ s). Goed is: een uitkomst van 80 tot 500 jaar, met de methode erbij.

**Advies, model, spoor A (2a tot en met 2d).**
1. Soort: het handelsreizigersprobleem; alles proberen is te traag.
2. Cijfers: met de voorbeeldkaart duurt alles proberen bij 20 adressen ongeveer 18 000 jaar (10 steden: 1,7 s, × 3,35 × 10¹¹).
3. Advies: de gulzige regel (steeds naar het dichtstbijzijnde adres). Hij doet ongeveer 20 × 20 = 400 stappen, dus direct klaar. Op drie kaarten met 9 steden was de route gemiddeld 14% langer dan de beste (3% tot 23%). Eventueel verbeteren door kruisingen weg te halen (G1.5).
4. Niet zeker: ik mat alleen op 9 steden en drie kaarten; bij 20 adressen kan het slechter of beter zijn, en ik heb de tijd van de gulzige regel niet gemeten.

**Advies, model, spoor B (2a tot en met 2d).**
1. Soort: het rugzakprobleem; alles proberen is te traag.
2. Cijfers: met de voorbeeldkaart (20 voorwerpen in 2,9 s) duurt alles proberen bij 50 pakketten 2,9 × 2³⁰ ≈ 3,1 × 10⁹ s, ongeveer 99 jaar.
3. Advies: de gulzige regel (meeste punten per kilo dat nog past). Op drie sets van 16 voorwerpen haalde hij gemiddeld 97% van het beste (95% tot 100%). Dat is voor een dagelijkse lading goed genoeg.
4. Niet zeker: ik mat alleen op 16 voorwerpen en drie sets; met 50 pakketten (en andere gewichten) kan de regel slechter zijn.

**Vwo, 2e en 2f.** Een computer 1000 keer zo snel is ongeveer 2¹⁰ keer zo snel: spoor B krijgt 10 pakketten extra (in dezelfde tijd 60 pakketten in plaats van 50), spoor A twee adressen extra. Voor Sam: 99 jaar wordt 36 dagen (98,7 jaar × 365 : 1000), nog te lang voor een ochtendronde; 18 000 jaar wordt ongeveer 18 jaar. Het punt: bij exponentiële of faculteitsgroei lost hardware het niet op. **2g en 2h.** Spoor A, n = 20: gulzig 20 × 20 = 400 stappen, alles proberen 19! ≈ 1,2 × 10¹⁷; dat is ongeveer 3 × 10¹⁴ keer zoveel. Spoor B, n = 50: gulzig 2 500 stappen, alles proberen 2⁵⁰ ≈ 1,1 × 10¹⁵; ongeveer 4,5 × 10¹¹ keer zoveel.

**Niveau.** Zie het beoordelingsmodel (onderdeel 4).

#### Casus 3: Noor (onmogelijk)

**3a.** Onmogelijk (onberekenbaar).

**3b, model.** Het stopprobleem is bewezen onmogelijk: er bestaat geen programma dat van elk programma en elke invoer vooraf zegt of het stopt. Dat komt niet doordat computers te traag zijn of te weinig geheugen hebben; ook de snelste computer van de toekomst kan het niet.

**3e (vwo), de gedachte van het bewijs.** Stel dat Noors app `stopt(programma, invoer)` bestaat en altijd het goede antwoord geeft. Maak dan een programma `dwars` (G2.3) dat de app vraagt of `dwars(dwars)` stopt, en dan het omgekeerde doet: zegt de app "stopt", dan gaat `dwars(dwars)` eeuwig door; zegt de app "stopt niet", dan stopt `dwars(dwars)` direct. Dat is een tegenspraak. Wat de app ook zegt, het is fout. Dus de app kan niet bestaan.

**3c en 3d.** Wat wél kan: een tijdslimiet instellen (na 10 seconden afbreken met de melding "duurt te lang"), of controleren op bekende patronen (een `while True` zonder `break`), of alleen programma's van een bepaald soort toelaten (alleen `for`-lussen met een vaste bovengrens). Wat dat niet kan: voor elk willekeurig programma het goede antwoord geven; een tijdslimiet kan een programma dat daarna wel gestopt zou zijn toch afbreken.

**3f (extra).** Nee, het hangt niet van de taal af. Wat in Python niet kan, kan ook niet in machinetaal of op een Turingmachine: G2.1 liet dezelfde som op die drie niveaus zien, en ze kunnen dezelfde berekeningen doen, dus ook hetzelfde niet. Dit is geen leerstof van G2.3: het is een extra vraag voor niveau 3, en een goed redenerende leerling mag het zeggen zonder het te weten. Een leerling die het verband met de Turingmachine kent, haalt hier niveau 3 bij onderdeel 5.

**Niveau.** Zie het beoordelingsmodel (onderdeel 5).

### Het beoordelingsmodel

Thema G levert één cijfer per leerling op uit het practicum (G2.4) en de eindopdracht (G2.5). Hoe zwaar dat cijfer meetelt, staat in het PTA van de school en niet hier.

Er zijn zeven onderdelen. Elk onderdeel krijgt een niveau van 0 tot en met 3. Niveau 2 is wat je van elke leerling verwacht.

| # | Onderdeel | Eindterm | Weging | Samen of alleen | Waar je het ziet |
| --- | --- | --- | --- | --- | --- |
| 1 | Meten en voorspellen | G1 | 15 | samen | meetkaart regel 1 tot en met 4, mijlpaal 1 en 3 van G2.4 |
| 2 | Kwaliteit meten | G1 | 15 | samen | meetkaart regel 5 tot en met 8, mijlpaal 2 en 3 van G2.4 |
| 3 | Casus 1: haalbaar | G1 | 10 | alleen | het advies bij Yara |
| 4 | Casus 2: te traag, met eigen cijfers | G1 | 20 | alleen | het advies bij Sam, mijlpaal 4 |
| 5 | Casus 3: onmogelijk | G2 | 20 | alleen | het advies bij Noor |
| 6 | Een eerlijk en duidelijk advies | G1, G2 | 10 | alleen | alle drie de adviezen, vooral zin 4 |
| 7 | Het eigen werk uitleggen | G1, G2 | 10 | alleen | de regelvraag bij mijlpaal 4, het gesprek |
| | **Totaal** | | **100** | 30 samen, 70 alleen | |

##### De niveaus

| Onderdeel | 0 Nog niet | 1 Begin | 2 Op niveau | 3 Sterk |
| --- | --- | --- | --- | --- |
| **1 Meten en voorspellen** (15) | Geen metingen, of getallen zonder eenheid die niet bij het bestand passen | Metingen staan er, maar de factor of de voorspelling ontbreekt of is niet gecontroleerd; de grens is geraden | Metingen met eenheid, de factor uit de laatste twee metingen, een voorspelling die met een meting is vergeleken (minder dan een factor 2 verschil), de grens van een minuut volgt uit de eigen tabel | Als 2, en zegt waarom de voorspelling iets te laag uitvalt, of wat de grens met de computer te maken heeft (andere computer, andere grens, zelfde groei). Vwo: de grens van een dag of de gevolgen van 1000 keer sneller kloppen |
| **2 Kwaliteit meten** (15) | Niets gemeten | Eén kaart of set, of de procenten zijn verkeerd uitgerekend (door de lange route gedeeld, het verschil niet gedeeld) | Drie kaarten of sets, procenten kloppen (hooguit 1 procentpunt verschil), gemiddelde en slechtste genoemd, een oordeel met een getal | Als 2, en regel 8 zegt eerlijk wat niet gemeten is (alleen 9 steden of 16 voorwerpen, geen garantie). Vwo: n × n tegenover (n − 1)! of 2ⁿ |
| **3 Casus 1** (10) | Geen indeling, of een indeling zonder reden | Haalbaar, maar zonder rekensom, of de rekensom klopt niet (5 × 10⁹ stappen als 5000 s) | Haalbaar, met 5 × 10⁹ paren en 5 seconden bij 10⁹ per seconde, en eenheden erbij | Als 2, en noemt de groei: bij 1 miljoen scores honderd keer zoveel (ongeveer 500 s). Vwo: zet dit tegenover 2ⁿ (tien erbij is 1024 keer zoveel) |
| **4 Casus 2** (20) | Geen cijfers, geen aanpak | Zegt te traag, maar het getal komt niet uit de eigen meetkaart of is onbegrijpelijk; de aanpak is "snellere computer" | De tijd voor alles proberen uit de eigen meetkaart (methode klopt, uitkomst binnen een factor 10 van de verwachting), de gulzige regel als aanpak, de gemeten kwaliteit uit de meetkaart, en een zin over wat niet gemeten is | Als 2, en legt uit waarom een snellere computer niet helpt (1000 keer sneller is tien voorwerpen of twee steden erbij), of noemt een verbetering en wat die oplevert. Vwo: het verschil in groei tussen de gulzige regel en alles proberen |
| **5 Casus 3** (20) | Zegt dat het kan, of dat het alleen te traag is en met snellere computers lukt | Zegt dat het niet kan, zonder reden of met een verkeerde reden ("het is te moeilijk") | Onmogelijk, bewezen, niet door snelheid of geheugen, en zegt wat wél kan (tijdslimiet, beperkte soorten programma's). Vwo: geeft de bewijsgedachte in eigen woorden | Als 2, en zegt dat het niet van de taal afhangt (Python, machinetaal, Turingmachine) of onderscheidt onmogelijk en te traag precies aan de hand van de drie casussen |
| **6 Advies** (10) | Geen advies, of geen zin 4 | Een advies, maar niet in de vier delen, of stellig zonder grond ("dit werkt altijd") | Per casus soort, cijfers, advies en wat niet zeker; korte gewone zinnen; eenheden erbij | Als 2, en Sam of Noor kan er zonder uitleg mee beslissen; de zin over wat niet zeker is, is concreet en raakt iets wat echt niet gemeten is |
| **7 Uitleggen** (10) | Kan geen getal in het advies toelichten | Zegt wat er staat, maar niet waarvoor of waar het vandaan komt | Legt in eigen woorden uit waar een getal of keuze vandaan komt, ook bij een getal dat de partner mat | Als 2, en voorspelt wat er verandert als een getal anders is (computer twee keer zo snel, een kaart erbij, n = 25) |

**Havo en vwo.** Het model is hetzelfde. Het verschil zit in wat bij niveau 2 en 3 hoort: voor vwo is de bewijsgedachte (onderdeel 5) onderdeel van niveau 2, en zijn de grens van een dag (1), polynomiaal tegenover exponentieel of faculteit (2, 3 en 4) onderdeel van niveau 3. Een havoleerling haalt niveau 3 zonder die vwo-toevoegingen, via de punten die in de kolom staan (bijvoorbeeld bij onderdeel 3 het getal voor 1 miljoen scores, bij onderdeel 5 de onafhankelijkheid van de taal).

**Onderdeel 7** bepaal je zo: het gemiddelde van de regelvraag bij mijlpaal 4 en de vraag bij het inleveren (of in het gesprek), naar beneden afgerond. Een goed antwoord op het exit-ticket telt niet.

##### Het cijfer berekenen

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

##### Voorwaarden

- **Wie de eigen getallen niet kan uitleggen, krijgt nog geen cijfer.** Staat onderdeel 7 op niveau 0, dan volgt eerst het gesprek hieronder. Wat de leerling daarna nog niet kan uitleggen, telt voor die leerling niet mee bij onderdeel 3, 4 en 5.
- **Geen meetkaart, of niet af:** de reserve-meetkaart (zie hieronder) mag worden gebruikt voor casus 2, maar dan krijgt onderdeel 4 hoogstens niveau 2, en onderdeel 1 en 2 krijgen het niveau dat uit het werkblad van G2.4 blijkt (zonder werkblad: 0). Een inhaalmoment bij G2.4 kan dat herstellen: de leerling meet alsnog en laat de meetkaart aftekenen.
- **Een partner valt uit** (ziek): de ander werkt door en wordt niet benadeeld. De afwezige leerling doet het advies op een later moment en krijgt voor onderdeel 1 en 2 het niveau van het eigen werkblad en de kaart.
- **Niet op tijd ingeleverd:** beoordeeld wordt wat er om 0:44 is. Voor te laat inleveren zonder geldige reden gelden de regels van de school.
- **Wie alleen werkte,** wordt met hetzelfde model beoordeeld.

### Individueel beoordelen

Het risico van een tweetal bij het practicum is dat één leerling het meeste doet. Het model vangt dat op: onderdeel 3 tot en met 7 zijn individueel (70 van de 100 punten), en de meetkaart (onderdeel 1 en 2) is per leerling ingevuld en per leerling afgetekend. Een meetkaart die precies gelijk is aan die van de partner, mag; een advies dat precies gelijk is aan dat van een ander, is een reden voor een vraag.

##### De lijst voor de regelvragen

Eén regel per leerling, in te vullen bij mijlpaal 4 en bij het inleveren.

| Leerling | Spoor | Mijlpaal 4 (tijd) | Regelvraag 1 | Niveau | Vraag 2 (inleveren) | Niveau | Gesprek nodig? |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

| Vraag | Een antwoord op niveau 2 |
| --- | --- |
| "Hoe kom je aan dit getal?" | Wijst de rekensom aan: "De tijd bij 10 steden, keer 19! gedeeld door 9!." |
| "Waarom de gulzige regel en niet alles proberen?" | "Alles proberen duurt 18 000 jaar; de gulzige regel is in een tel klaar, op mijn kaarten gemiddeld 14% langer." |
| "Wat verandert er als je computer twee keer zo snel is?" | "Spoor B: één voorwerp meer; spoor A: de tijd wordt de helft, dus 9000 jaar. Het blijft te traag." |
| "Waarom is dit onmogelijk en niet te traag?" | "Bij te traag kan het in principe wel; hier is bewezen dat er geen programma voor bestaat." |
| "Waar komt dit percentage vandaan?" | Wijst een regel van de meetkaart aan en zegt op welke drie kaarten of sets het gemeten is. |

### De reserve-meetkaart

Voor wie de eigen meetkaart mist. De kaart bevat het getallen; de leerling mag ze gebruiken voor casus 2.

**Spoor A (rondreis).** Regel 1: n = 10, tijd 1,7 s. Regel 2: de factor van 10 naar 11 steden is 10, van 11 naar 12 is 11, enzovoort (n voor de stap van n naar n + 1). Regel 3: grens van een minuut: 11 steden. Regel 4: 12 steden ongeveer 3 minuten. Regel 5: 16%, 3%, 23% (9 steden, zaad 2, 6 en 7). Regel 6: gemiddeld 14%, slechtste 23%. Regel 7: goed genoeg voor bezorgen. Regel 8: alleen 9 steden en drie kaarten gemeten.

**Spoor B (rugzak).** Regel 1: n = 20, tijd 2,9 s. Regel 2: factor 2 per voorwerp (gemeten ongeveer 4,4 per twee). Regel 3: grens van een minuut: 24 voorwerpen. Regel 4: 22 voorwerpen 15 s, 24 voorwerpen ongeveer 1 minuut. Regel 5: 100%, 96%, 95% (16 voorwerpen, zaad 1, 3 en 15). Regel 6: gemiddeld 97%, slechtste 95%. Regel 7: goed genoeg. Regel 8: alleen 16 voorwerpen en drie sets gemeten.

### Eigen werk, plagiaat en AI-hulp

Dezelfde afspraken als bij het eigen programma, korter.

1. Hulp vragen om iets te begrijpen mag altijd: aan mij, aan een klasgenoot, in je aantekeningen. Of daar ook een AI-hulp bij mag, beslis je vooraf en zeg je bij de opzet (slide 10). Advies: alleen als uitleg, met een regel in het logboek, niet om het advies te laten schrijven.
2. Je advies is je eigen tekst. Een getal uit je meetkaart noem je als zodanig; een zin van iemand anders neem je niet over.
3. Je moet elk getal en elke keuze in je advies kunnen uitleggen. Wat je niet kunt uitleggen, telt niet mee.

**Wat de opzet al voorkomt.** De getallen verschillen per computer en per spoor: een advies met precies het getallen valt op. De zin over wat niet zeker is, moet over de eigen meting gaan; algemene zinnen ("misschien is het anders") zijn niveau 1. En mijlpaal 4 is een vraag in de les.

**Signalen (reden voor een vraag, geen bewijs).** Het advies gebruikt woorden en bewijzen die in de lessen niet voorkwamen; de getallen kloppen niet met de meetkaart; de zin "niet zeker" is algemeen en geen enkele keer over de eigen kaart; twee adviezen zijn gelijk tot de komma.

**Het gesprek.** Wanneer: onderdeel 7 op niveau 0, of een of meer signalen. Hoe: vijf minuten, met één leerling, het eigen advies en de meetkaart open. Vragen: (1) "Laat zien waar dit getal vandaan komt." (2) "Wat zou er veranderen als ...?" (3) "Schrijf het getal voor n = 25 op." Het niveau dat het gesprek oplevert, vervangt het niveau van onderdeel 7.

## Afsluiting (exit-ticket)

**Slide 13, 4 minuten.** Na het inleveren van het advies, op een briefje met naam. Lees vraag 1 en 2 voluit voor:

1. Een app moet van elk programma zeggen of het stopt. Haalbaar, te traag of onmogelijk? (doel 1: onmogelijk)
2. Bij n = 30 duurt het 3 uur, en elke stap erbij kost twee keer zoveel. Hoe lang bij n = 33? (doel 2: 24 uur)
3. Schrijf de slotzin van een advies over een probleem dat je niet helemaal hebt gemeten. (doel 3)

Het briefje telt niet mee voor het cijfer. Wie bij vraag 1 "te traag" schrijft, krijgt bij het gesprek over casus 3 een extra vraag. Neem de adviezen en de meetkaarten in: ze horen bij het cijfer.

**Slide 14, 1 minuut.** Thema G is af: "Wat kan, wat kan niet, wat kost het?" Vwo volgt G1.6 en G3.1 later apart.

## Differentiatie havo/vwo

- **Havo:** casus 1 tot en met 3, vraag a tot en met c of d. Een rekenmachine mag.
- **Vwo:** daarnaast 1 miljoen scores tegenover de rugzak (1d en 1e), een snellere computer (2e en 2f), n × n tegenover (n − 1)! of 2ⁿ (2g en 2h, thuis) en de bewijsgedachte (3e).
- **Sneller klaar:** vraag 3f, of bij casus 2 een verbetering uit G1.5 (kruisingen weghalen) noemen en zeggen wat je daarvan nog niet weet.
- **Meer steun nodig:** het schrijfframe bij casus 2. Met de reserve-meetkaart haal je bij casus 2 hoogstens niveau 2.

## Misconcepties

| Misconceptie | Herkennen | Herstellen |
| --- | --- | --- |
| Onmogelijk is hetzelfde als te traag | C bij de ophaalvraag, "te traag" bij exit-vraag 1 | Slide 3: situatie 2 en 3 naast elkaar. Een snellere computer schuift B een paar stappen op, C verandert niet |
| Veel stappen is altijd te traag | Noemt Yara "te traag" | Situatie 4: veel paren, maar n × n groeit nog haalbaar |
| Controleren is net zo moeilijk als het beste vinden | B bij controle 1 | G1.4: één kandidaat nakijken is makkelijk, de beste kiezen niet |
| Drie metingen bewijzen dat de regel goed is | A of C bij controle 3 | G2.4, controle 4: een meting is geen garantie |
| Een heuristiek is geen oplossing | "Dan is het dus niet opgelost" | Een heuristiek lost het op voor gebruik, alleen niet met de garantie dat het de beste is |
| Het stopprobleem komt door een slecht programma | "Dat moet je beter schrijven" (casus 3) | Bewezen is dat geen enkel programma het kan |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- De meetkaart van G2.4 bij elke leerling.
- Wisbordjes en stiften, rekenmachines, briefjes voor het exit-ticket. Computers zijn niet nodig.
- De klok op slide 12 bedien je in het venster dat de klas ziet, niet in de presentatorweergave.
- Het jaartal 1936 (Turing) staat alleen in de sprekersnotities; de precieze publicatiedatum is nog niet nagekeken.
