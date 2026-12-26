# Lesplan G2.5: Eindopdracht: is dit probleem haalbaar voor een computer?

Drie mensen vragen je leerlingen om raad. Yara wil iets wat makkelijk kan, Sam iets wat veel te lang duurt en Noor iets wat geen enkele computer kan. Maar wie is wie? De klas oefent eerst met vijf andere situaties. Daarna schrijft elke leerling drie korte adviezen, met getallen uit de eigen metingen en een eerlijke zin over wat nog onzeker is.

| | |
| --- | --- |
| **Code** | G2.5 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G2 Berekenbaarheid (met G1 Complexiteit als stof) |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo klassieke moeilijke problemen herkennen en omgaan met onhaalbare groei, vwo het verschil tussen exponentieel en polynomiaal uitleggen), G2 (berekeningen karakteriseren op verschillende abstractieniveaus; klassieke onberekenbare problemen herkennen) |
| **Niveau** | havo en vwo, met eigen eisen per onderdeel in het beoordelingsmodel |
| **Duur** | 50 minuten; eindopdracht. De les sluit G1 en G2 voor het schoolexamen af, samen met het practicum G2.4 |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G2.4 Practicum: een moeilijk probleem aanpakken met een programma |
| **Volgende les** | G3.1 Logica: precies opschrijven wat een programma doet (staat los van G1 en G2) |
| **Voorkennis** | het stopprobleem (G2.3); de Turingmachine en de abstractieniveaus Python, machinetaal en Turingmachine (G2.1, G2.2); haalbaar als "binnen de tijd die je wilt wachten", 10⁹ stappen per seconde, polynomiaal en exponentieel (G1.1, G1.2); alle routes en het aantal routes (G1.3); rugzak, kleuren, kandidaat en nakijken (G1.4); de gulzige regel en de kwaliteit in procenten (G1.5); de meetkaart, de factor en de grens van een minuut (G2.4) |

**De eindopdracht in het kort.** Elke leerling schrijft een advies aan drie mensen: Yara (haalbaar), Sam (te traag) en Noor (onmogelijk). Bij Sam gebruikt de leerling de eigen meetkaart uit G2.4. Het advies telt samen met het practicum voor het cijfer van thema G; het beoordelingsmodel staat in de antwoorden, een korte versie op het werkblad.

**Wat G2.4 beloofde.** De meetkaart is het bewijs bij casus 2. Wie bij het exit-ticket van G2.4 vraag 1 fout had, krijgt een extra voorspelling (bij Voorkennis activeren). Wie geen meetkaart heeft, gebruikt de reserve-meetkaart uit de antwoorden.

**Nieuwe woorden.** **Advies**: vier zinnen met de soort, de cijfers, het advies en wat je niet zeker weet. **Haalbaar**, **te traag** en **onmogelijk** als de drie soorten antwoord op "kan dat?"; onmogelijk betekent hier **onberekenbaar**. De rest kennen ze uit G1, G2.3 en G2.4.

Deel het werkblad uit bij slide 10: het kader met de drie soorten verklapt wat de klas op slide 3 ontdekt.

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
2. De beste rondreis langs 25 steden: B (24! : 2 rondreizen, ongeveer 10 miljoen jaar).
3. Stopt elk programma? C, hoeveel jaar je ook wacht.
4. Twee gelijke scores in 100 000, alle paren: klinkt als B, maar is A (ongeveer 5 seconden).
5. De beste rugzak met 60 voorwerpen: B (2⁶⁰, ongeveer 37 jaar).

Vraag daarna: "Wat is het verschil tussen B en C?" Bij B kan het in principe wel, bij C nooit.

**Slide 4, 1 minuut.** De namen: haalbaar, te traag, onmogelijk (onberekenbaar). Haalbaar is: binnen de tijd die je wilt wachten. In G2.4, het practicum, kozen we daarvoor een minuut; bij een andere taak ligt die grens anders. G2.3 liet zien dat onmogelijk niet afhangt van de snelheid van de computer.

## Voordoen (hardop denken)

**Slide 6, 4 minuten.** Een advies voor Daan, die een toetsrooster met 40 vakken wil. Zeg per klik eerst de vraag, dan de zin. De zinnen staan in de notities. Zeg erbij: bij een onmogelijk probleem adviseer je in zin 3 wat wél kan.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Controle | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | 50 pakketten wegen: past het in de bakfiets? | A (haalbaar: 50 keer optellen) | 1 | Vraag: moet je kiezen of alleen optellen? |
| 2 | 8 | 5 × 10⁹ stappen, 10⁹ per seconde: hoe lang? | C (5 s) | 2 | Op het bord: 5 000 000 000 : 1 000 000 000 |
| 3 | 9 | Welke slotzin hoort bij een eerlijk advies? | B (getest op drie kleine scholen, bij een grote weet ik het niet) | 3 | Slide 6, klik 4: "Wat moet Daan nog weten?" |

Foute antwoorden:

- Controle 1: B denkt aan het rugzakprobleem, maar hier hoef je niet te kiezen. C ziet het niet als rekenprobleem. D weet niet dat je dit uit de aard van het probleem kunt zeggen.
- Controle 2: A deelt andersom, B rekent met 10⁶ per seconde, D rekent niet.
- Controle 3: A en C doen alsof drie metingen een bewijs zijn (G2.4, controle 4). D denkt dat een snellere computer het oplost.

## Zelfstandig werken

**Slide 10 en 11, 3 minuten.** Begin pas als controle 1 tot en met 3 goed gingen; anders doe je casus 1 klassikaal. Vertel:

- Wat: de drie casussen op het werkblad, in het eigen spoor.
- Hoe: alleen, met je eigen meetkaart. De eerste twee minuten loop je alleen rond.
- Hulp: eerst de buur, dan de docent. Zeg hier of AI-hulp mag (de afspraken staan onder Eigen werk, plagiaat en AI-hulp).
- Het werk: het advies telt mee voor het cijfer. Slide 11 toont waarop je beoordeelt; de niveaus staan op het werkblad.
- Klaar: de inleverlijst nalopen.

**Slide 12, 25 minuten.** Zet de klok op 25 minuten. Loop eerst langs wie geen meetkaart heeft (reserve-meetkaart) en wie bij controle 1 of 2 twijfelde.

| Casus | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1 Yara | 200 000 scores, alle paren: haalbaar | a tot en met c | ook d en e (2 miljoen scores) | 4 |
| 2 Sam | 20 adressen of 50 pakketten, met de eigen meetkaart | a tot en met d | ook e (1000 keer sneller); f, g en h extra | 10 |
| 3 Noor | Een app die zegt of een programma stopt: onmogelijk | a tot en met d | ook e (het bewijs) | 7 |
| Nalopen | De inleverlijst | in de les | in de les | 3 |

Vraag 3f (de programmeertaal) is extra, voor wie tijd over heeft. Wie casus 2 na 0:34 nog niet af heeft, schrijft casus 3 korter (vraag a en b).

Tijdbewaking: 0:24 "Wie is aan casus 2 begonnen?" 0:30 "Staat er in casus 2 een getal met een eenheid?" 0:36 "Noor: wat kan er wél?" 0:41 "Inleverlijst." 0:44 "Inleveren."

**Mijlpaal 4 en 5.** Teken mijlpaal 4 af bij casus 2 en mijlpaal 5 bij het inleveren. Stel elke leerling één regelvraag, vanaf casus 2. Wie je niet haalt, krijgt de vraag tijdens het zelfstandig werken van G3.1, met het eigen advies erbij. Vraag bijvoorbeeld: "Hoe kom je aan dit getal?", "Wat gebeurt er als je computer twee keer zo snel is?", "Waarom de gulzige regel en niet alles proberen?" of "Waar komt dit percentage vandaan?" Noteer het niveau (0 tot 3) op de lijst voor de regelvragen (antwoorden). Geef verder alleen opmerkingen over de aanpak, geen cijfer.

**Huiswerk.** Wie om 0:44 niet klaar was, maakt het advies af (hoogstens 15 minuten, geen computer nodig). Inleveren de volgende schooldag; wat niet binnenkomt, krijgt bij die onderdelen niveau 0.

### Nakijken

De uitkomsten van de casussen, het beoordelingsmodel, de lijst voor de regelvragen en de reserve-meetkaart staan in de [antwoorden](antwoorden.md).

### Eigen werk, plagiaat en AI-hulp

Dezelfde afspraken als bij het eigen programma, korter.

1. Hulp vragen om iets te begrijpen mag altijd: aan mij, aan een klasgenoot, in je aantekeningen. Of daar ook een AI-hulp bij mag, beslis je vooraf en zeg je bij de opzet (slide 10). Advies: alleen als uitleg, met een regel in het logboek, niet om het advies te laten schrijven.
2. Je advies is je eigen tekst. Een getal uit je meetkaart noem je als zodanig; een zin van iemand anders neem je niet over.
3. Je moet elk getal en elke keuze in je advies kunnen uitleggen. Wat je niet kunt uitleggen, telt niet mee.

**Wat de opzet al voorkomt.** De getallen verschillen per computer en per spoor: een advies met precies deze getallen valt op. De zin over wat niet zeker is, moet over de eigen meting gaan; algemene zinnen ("misschien is het anders") zijn niveau 1. En mijlpaal 4 is een vraag in de les.

**Signalen (reden voor een vraag, geen bewijs).** Het advies gebruikt woorden en bewijzen die in de lessen niet voorkwamen; de getallen kloppen niet met de meetkaart; de zin "niet zeker" is algemeen en geen enkele keer over de eigen kaart; twee adviezen zijn gelijk tot de komma.

**Het gesprek.** Wanneer: onderdeel 7 op niveau 0, of een of meer signalen. Hoe: vijf minuten, met één leerling, het eigen advies en de meetkaart open. Vragen: (1) "Laat zien waar dit getal vandaan komt." (2) "Wat zou er veranderen als ...?" (3) "Schrijf het getal voor n = 25 op." Het niveau dat het gesprek oplevert, vervangt het niveau van onderdeel 7.

## Afsluiting (exit-ticket)

**Slide 13, 4 minuten.** Na het inleveren van het advies, op een briefje met naam. Lees vraag 1 en 2 voluit voor:

1. Een app moet van elk programma zeggen of het stopt. Haalbaar, te traag of onmogelijk? (doel 1: onmogelijk)
2. Bij n = 30 duurt het 3 uur, en elke stap erbij kost twee keer zoveel. Hoe lang bij n = 33? (doel 2: 24 uur)
3. Schrijf de slotzin van een advies over een probleem dat je niet helemaal hebt gemeten. (doel 3)

Het briefje telt niet mee voor het cijfer. Wie bij vraag 1 "te traag" schrijft, krijgt bij het gesprek over casus 3 een extra vraag. Neem de adviezen, de meetkaarten en de werkbladen van G2.4 in: ze horen bij het cijfer.

**Slide 14, 1 minuut.** G1 en G2 zijn af: "Wat kan, wat kan niet, wat kost het?" G3.1 (logica) volgt nog en staat los hiervan.

## Differentiatie havo/vwo

- **Havo:** casus 1 tot en met 3, vraag a tot en met c of d. Een rekenmachine mag.
- **Vwo:** daarnaast 2 miljoen scores tegenover de rugzak (1d en 1e), een snellere computer (2e) en de bewijsgedachte (3e). Extra: 2f tot en met 2h.
- **Sneller klaar:** vraag 3f, of bij casus 2 een verbetering uit G1.5 (kruisingen weghalen) noemen en zeggen wat je daarvan nog niet weet.
- **Meer steun nodig:** het schrijfframe bij casus 2. Met de reserve-meetkaart haal je bij casus 2 hoogstens niveau 2.

## Misconcepties

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Drie metingen bewijzen dat de regel goed is | A of C bij controle 3 | Controle 3 (slide 9) komt vóór de casussen | G2.4, controle 4: een meting is geen garantie | [Herman e.a. (2008)](https://doi.org/10.1145/1404520.1404527), §4.7 (bewijs door onvolledig opsommen) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- De vragenlijst voor mijlpaal 4 en een paar reserve-meetkaarten (zie de antwoorden).
- De meetkaart van G2.4 bij elke leerling.
- Wisbordjes en stiften, rekenmachines, briefjes voor het exit-ticket. Computers zijn niet nodig.
- De klok op slide 12 bedien je in het venster dat de klas ziet, niet in de presentatorweergave.
- Het jaartal 1936 (Turing) staat alleen in de sprekersnotities; de precieze publicatiedatum is nog niet nagekeken.
