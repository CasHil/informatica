# Antwoorden G2.4: Practicum: een moeilijk probleem aanpakken met een programma

Alles in deze antwoorden is met Python 3 nagerekend. Wat afhangt van de computer van de leerling (tijden) staat erbij met een bereik en de manier waarop je het nakijkt. Tijden hieronder zijn gemeten op één laptop (een drukke machine, dus iets grillig); de leerlingen zien andere getallen.

## De controlemomenten

- **Slide 2 (ophaalvraag):** C (30%). **Slide 7 (controle 1):** B (2,6 s). **Slide 9 (controle 2):** D (11 steden). **Slide 11 (controle 3):** A (20%). **Slide 12 (controle 4):** C (meet nog een paar kaarten). De betekenis van de foute antwoorden staat in het lesplan.
- **Slide 3, schatting voor 11 steden:** geen goed of fout bij het schatten. Rekent de leerling met 10 keer zoveel (17 s), dan heeft de leerling het idee. Wie 2 of 3 seconden schat, denkt lineair.
- **Exit-ticket:** 1: 36 minuten (3 minuten × 12), doel 1. Veelgemaakte antwoorden: 4 of 15 minuten (een stad erbij opgeteld in plaats van vermenigvuldigd) en 6 minuten (twee keer zoveel). 2: 15% (6 : 40 = 0,15), doel 2. Veelgemaakte antwoorden: 6% (het verschil) en 87% (40 : 46). 3: n en tijd uit de eigen meetkaart; de eenheid (seconden) hoort erbij, doel 3. Veelgemaakt: een grens zonder eenheid of zonder rekensom.

## De bestanden en wat ze afdrukken

`rondreis.py` drukt eerst "steden, routes, seconden" voor 5 tot en met 9 steden. De aantallen routes zijn exact: 24, 120, 720, 5 040, 40 320. De seconden hangen van de computer af. Mijn laptop (bij een lichte belasting): 5 steden 0,0 s, 6 steden 0,001 s, 7 steden 0,002 s, 8 steden 0,017 s, 9 steden 0,16 s. 10 steden: 1,7 s en 362 880 routes; 11 steden: 21 s en 3 628 800 routes. Een schoolcomputer is vaak twee tot drie keer trager: dat is goed, de factor blijft.

`rugzak.py` drukt "voorwerpen, rugzakken, seconden" voor 10, 12, 14, 16 en 18 voorwerpen. De aantallen rugzakken zijn exact: 1 024, 4 096, 16 384, 65 536, 262 144. Mijn laptop: 14 voorwerpen 0,036 s, 16 voorwerpen 0,14 s, 18 voorwerpen 0,61 s, 20 voorwerpen 2,9 s, 22 voorwerpen 15 s.

## Stap 1: meten en voorspellen

**Factor (1a en 1b).** Tijd gedeeld door de tijd erboven. Voorbeeld spoor A (dezelfde laptop): 8 steden 0,017 s, 9 steden 0,16 s (× 9,6), 10 steden 1,7 s (× 10,1). Voorbeeld spoor B: 14 voorwerpen 0,036 s, 16 voorwerpen 0,14 s (× 3,9), 18 voorwerpen 0,61 s (× 4,4). De leerling neemt de laatste factor. In de kleine rijen (tijden onder 0,01 s) is de factor erg grillig: wie daar mee rekent, krijgt een rare factor. Dat is een goed moment voor de vraag: "Welke meting vertrouw je het meest?" (de langste: daar is de meetfout het kleinst).

**Voorspellen (1c).** Spoor A, 10 steden: laatste factor ongeveer 10, dus 10 keer de tijd van 9 steden (1,6 s op mijn laptop). Spoor B, 20 voorwerpen: laatste factor 4,4, dus 0,61 × 4,4 = 2,7 s. **Meten en vergelijken (1d en 1e):** A 1,7 s, B 2,9 s. De voorspelling is bijna altijd iets te laag (een route of rugzak nakijken kost bij grotere n ook meer werk). Mijlpaal 1 is goed als de meting minder dan een factor twee van de voorspelling afwijkt.

## Stap 2: de grens

**2a en 2b, de grens van een minuut.** De leerling rekent door tot boven 60 seconden en neemt de n daarvoor.

- Spoor A met deze getallen: 10 steden 1,7 s; 11 steden 17 s (factor 10); 12 steden 187 s (factor 11). Grens: **11 steden**. Gemeten: 11 steden 21 s, ook binnen een minuut.
- Spoor B met deze getallen (factor 2 per voorwerp, vanaf 20 voorwerpen = 2,9 s): 21 voorwerpen 5,8 s; 22: 11,6 s; 23: 23,2 s; 24: 46,4 s; 25: 92,8 s. Grens: **24 voorwerpen**. Echt gemeten loopt de tijd iets sneller op (22 voorwerpen duurde 15 s, 24 voorwerpen duurt dan ongeveer 70 s). Daarom is de grens in de praktijk 23 of 24. Nakijken: een grens die één lager of hoger uitkomt dan het getal hier is goed, als de leerling de eigen tijden gebruikte.
- Op een trage computer ligt de grens een of twee lager (spoor A: 10, spoor B: 22 of 23). Dat is het punt van de les: **de grens is van de computer, de groei niet.**

**2c, het grote getal.** Spoor A, 15 steden: 1,7 s × 10 × 11 × 12 × 13 × 14 = 408 408 s, dat is ongeveer **4,7 dagen** (reken met de factor n voor elke stap van 10 naar 15: 10, 11, 12, 13, 14). Met meer realistische factoren (de gemeten factor loopt op) wordt het 5 tot 10 dagen. Spoor B, 40 voorwerpen: 0,61 s × 2²² = 2,6 miljoen s, ongeveer **30 dagen** (met de factor 4,4 per twee voorwerpen: ongeveer 85 dagen). Goed is: "een maand tot drie maanden", met de methode erbij.

**2d tot en met 2f (vwo), de grens van een dag.** Met deze getallen: spoor A start `tijd = 1.7`, `n = 10`: de lus stopt bij n = 15 met tijd = 408 408; de grens van een dag is **14 steden** (29 172 s, ongeveer 8 uur). Spoor B met `tijd = 0.61`, `n = 18` en `tijd * 2`: de lus stopt bij n = 36 met 159 908 s; de grens is **35 voorwerpen**. Met een computer 1000 keer zo snel (2f, de tijd gedeeld door 1000): spoor A grens **16 steden** (twee steden meer), spoor B grens **45 voorwerpen** (tien meer). De les voor vwo: bij een exponentiële of faculteitsgroei levert een veel snellere computer maar een paar extra voorwerpen op. Een goede leerling zegt: 1000 is ongeveer 2¹⁰, dus tien voorwerpen.

## Stap 3: de gulzige regel

**Spoor A, procent langer = (gulzig − beste) : beste × 100.** (3a tot en met 3c) De drie kaarten zijn 9 steden met zaad 2, 6 en 7 (met `random.Random(zaad)`: elke Python 3-versie geeft dezelfde steden).

| kaart | beste | gulzig | procent langer |
| --- | --- | --- | --- |
| zaad 2 | 47,9 | 55,6 | 16% (15,9) |
| zaad 6 | 66,8 | 69,0 | 3% (3,2) |
| zaad 7 | 58,8 | 72,3 | 23% (22,9) |

Gemiddeld 14% (14,0). Slechtste: 23%. Leerlingen die van de afgeronde getallen uitgaan, rekenen 7,7 : 47,9 = 16%, 2,2 : 66,8 = 3,3% en 13,5 : 58,8 = 23,0%: ook goed (een procent verschil is goed).

**Spoor B, procent van het beste = gulzig : beste × 100.** (3a tot en met 3c) De drie sets zijn 16 voorwerpen met zaad 1, 3 en 15, en de rugzak mag 20 kilo wegen.

| set | beste | gulzig | procent van het beste |
| --- | --- | --- | --- |
| zaad 1 | 161 | 161 | 100% |
| zaad 3 | 109 | 105 | 96% (96,3) |
| zaad 15 | 58 | 55 | 95% (94,8) |

Gemiddeld 97% (97,0). Slechtste: 95%.

**3d, het oordeel.** Er is geen goed of fout; het moet kloppen met de eigen getallen en één getal bevatten. Voorbeelden op niveau:

- A: "Gemiddeld 14% langer dan de beste route, in het slechtste geval 23%: voor een bezorgroute is dat meestal goed genoeg, voor een route die elke dag wordt gereden misschien niet."
- B: "De regel haalt gemiddeld 97% van het beste en nooit minder dan 95%: dat is hier goed genoeg."

Te mager: "Het is goed." of "Het werkt." (geen getal, geen vergelijking). Een oordeel zonder voorbehoud ("de regel is altijd goed") klopt niet bij drie metingen: zie controle 4.

**3e en 3f (vwo).** Spoor A bij 9 steden: n × n = 81 stappen, (n − 1)! = 40 320 routes: ongeveer 500 keer zoveel (497,8). Spoor B bij 16 voorwerpen: n × n = 256, 2ⁿ = 65 536 rugzakken: 256 keer zoveel. Bij 20 steden of 40 voorwerpen is dat verschil astronomisch: n × n = 400 of 1 600 stappen tegenover 1,2 × 10¹⁷ routes of 1,1 × 10¹² rugzakken. De leerling zegt: de gulzige regel is polynomiaal en alles proberen is faculteit of exponentieel (G1.1).

## Stap 4: de meetkaart

Er is geen vast goed antwoord; de kaart wordt in G2.5 beoordeeld (onderdeel 1 en 2 van het beoordelingsmodel). Een kaart op niveau, spoor A, voor een laptop als de mijne:

| | Mijn uitkomst |
| --- | --- |
| 1 | n = 10, tijd = 1,7 s |
| 2 | factor 10 (van 10 naar 11 steden: ongeveer 10 keer zoveel) |
| 3 | grens van een minuut: 11 steden |
| 4 | 12 steden: 187 s, ongeveer 3 minuten |
| 5 | 16%, 3%, 23% |
| 6 | gemiddeld 14%, slechtste 23% |
| 7 | "Gemiddeld 14% langer dan de beste route: goed genoeg voor bezorgen." |
| 8 | "Alleen 9 steden en drie kaarten gemeten, en alleen deze gulzige regel; op andere kaarten kan het slechter zijn." |

Een kaart die ik zou terugsturen: de metingen zonder eenheid ("10 steden 1,7"), een grens zonder rekensom, of regel 8 leeg. Regel 8 is de belangrijkste regel voor wie de kaart gebruikt: wat niet gemeten is, mag niemand verwachten.

## De lijst voor de regelvragen

Eén regel per leerling, ingevuld bij mijlpaal 2. Niveaus en wegingen: zie het beoordelingsmodel in de antwoorden van G2.5.

| Leerling | Tweetal en spoor | Mijlpaal 1 | Mijlpaal 2 | Regelvraag (wat ik vroeg) | Niveau 0 tot 3 | Mijlpaal 3 |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |
| | | | | | | |

Goede regelvragen en wat ik verwacht:

| Vraag | Een antwoord op niveau |
| --- | --- |
| "Hoe kom je aan je voorspelling voor n = ...?" | "De factor uit mijn laatste twee metingen, keer de tijd van n min één." Noemt de factor en de rij waar hij vandaan komt |
| "Wat betekent het percentage bij deze kaart of set?" | "Bij zaad 6 was de gulzige route 3% langer dan de beste." Spoor B: "Bij zaad 3 haalde de gulzige regel 96% van de punten van de beste rugzak." Een antwoord als "het is bijna perfect" is te mager: het gaat om één kaart of set |
| "Waarom meet je op drie kaarten?" | "Op één kaart kan de regel toevallig goed zitten: bij kaart zaad 7 is hij 23% langer." |
| "Wat verandert er aan de grens als je computer twee keer zo snel is?" | "Spoor B: één voorwerp meer, spoor A: soms niets, want de factor is groter dan 2." Vwo: legt uit waarom |
| "Waar komt dit getal vandaan?" (wijs er een aan op de kaart) | Wijst de meting, de som of de regel aan; niet "dat stond er al" |

**4b (extra).** Spoor A, bijvoorbeeld thuis op 0 en steden op -3, 2, 6 en 16: gulzig gaat 0, 2, 6, -3, 16, 0, samen 50. De beste ronde is 38: 32% langer. Elke weg met meer dan 30% en een juiste som is goed.

Spoor B, bijvoorbeeld een voorwerp van 1 kilo met 2 punten en een van 20 kilo met 20 punten. Gulzig neemt eerst het lichte (2 punten per kilo), daarna past het zware niet meer: 2 punten. Het beste is 20 punten. Gulzig haalt 10%.

## Eigen werk en hulp

Dezelfde afspraak als bij het eigen programma (D1.22 tot en met D1.25): hulp vragen om iets te begrijpen mag altijd, en de leerling moet elke regel van de meetkaart kunnen uitleggen. Of een AI-hulp mag, beslis ik vooraf en zeg ik bij de opzet; in het logboek op het werkblad schrijft de leerling op welke hulp er was. Dit practicum levert getallen op die verschillen per computer en per kaart: een meetkaart met precies mijn getallen is dus verdacht, en een gesprek over "waar komt dit getal vandaan" is de controle. In G2.5 volgt dezelfde regel, met een mondelinge vraag per leerling.
