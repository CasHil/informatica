# Lesplan G2.4: Practicum: een moeilijk probleem aanpakken met een programma

Een laptop doet tien steden in 1,7 seconden. Hoe lang duurt het dan met elf? De klas gokt, kijkt en ziet dat elke stad erbij steeds meer keer zoveel werk geeft: 8, 9, 10 keer. Daarna kiezen de leerlingen een moeilijk probleem, de rondreis of de rugzak, en meten ze het zelf met Python. Ze rekenen door tot waar het haalbaar blijft en hoe dicht een snelle regel bij het beste antwoord komt. Alles komt op één meetkaart.

| | |
| --- | --- |
| **Code** | G2.4 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G2 Berekenbaarheid (met G1 Complexiteit als stof) |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo klassieke moeilijke problemen herkennen en omgaan met onhaalbare groei, vwo het verschil tussen exponentieel en polynomiaal uitleggen), G2 (berekeningen karakteriseren: wat is haalbaar en wat niet) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; practicumles. De les is de eerste van twee lessen waarmee thema G voor het schoolexamen wordt afgesloten (G2.4 en G2.5) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G2.3 Het stopprobleem: wat geen computer kan |
| **Volgende les** | G2.5 Eindopdracht: is dit probleem haalbaar voor een computer? |
| **Voorkennis** | per extra voorwerp wordt het werk ongeveer 2 keer zoveel, per extra stad steeds meer keer zoveel, en haalbaar is een kwestie van de tijd die je wilt wachten (G1.1, G1.2); het handelsreizigersprobleem met (n−1) × ... × 1 routes (G1.3); 2ⁿ rugzakken, kandidaat en nakijken (G1.4); de gulzige regel en de kwaliteit in procenten (G1.5); een bestand draaien, een lijst en een `for`-lus aanpassen, `time.perf_counter()` (D1.7, D1.13, D1.14, D1.21, B1.7) |

**Het practicum in het kort.** G2.3 eindigde met makkelijk, te traag en onmogelijk; deze les gaat over "te traag". Elk tweetal kiest een spoor: A de rondreis (`rondreis.py`, G1.3 en G1.5) of B de rugzak (`rugzak.py`, G1.4 en G1.5). Het tweetal meet hoe lang alles proberen duurt, rekent door naar grotere n, zoekt de grens van een minuut en meet de kwaliteit van de gulzige regel op drie kaarten. Elke leerling vult een **meetkaart** in: het bewijs voor de eindopdracht in G2.5. Havoleerlingen die G1.6 hebben overgeslagen, missen niets: P en NP komen niet voor.

| Les | Inhoud | Mijlpaal | Wie tekent af |
| --- | --- | --- | --- |
| G2.4 | Meten, voorspellen, grens, kwaliteit | 1: de voorspelling klopt | buurtweetal |
| | | 2: de kwaliteit is gemeten | docent, met een regelvraag per tweetal |
| | | 3: de meetkaart is af | buurtweetal |
| G2.5 | De eindopdracht: een advies schrijven | 4: het advies heeft cijfers | docent, met een regelvraag |
| | | 5: het advies is ingeleverd | docent |

Het beoordelingsmodel van beide lessen hoort bij G2.5. De meetkaart en het werkblad (mijlpaal 1 en 2 afgetekend) gaan mee naar huis. Je neemt ze in aan het eind van G2.5, samen met het advies.

**Nieuwe woorden.** **Meetkaart**: de samenvatting van wat je gemeten en berekend hebt. **Factor**: hoeveel keer zoveel tijd één stap erbij kost. **Grens**: de grootste n waarvoor alles proberen binnen een minuut klaar is. **Doorrekenen**: met de factor een tijd voorspellen die je niet afwacht. **Kwaliteit**, **kandidaat** en **alles proberen** kennen ze uit G1.4 en G1.5.

Niet in deze les: slimme exacte methoden, nieuwe heuristieken, het bewijzen van een grens, P en NP en het schrijven van het advies (G2.5). Er komt geen nieuwe Python bij: de leerlingen draaien een bestand, passen een getal in een lus aan en lezen de uitvoer.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. met de gemeten factor de tijd van alles proberen voor grotere n **doorrekenen** en daaruit de grens van een minuut bepalen (toepassen). Je laat het zien met de factor, de grens en een voorspelde tijd op je meetkaart.
2. de kwaliteit van de gulzige regel op drie kaarten of sets **uitrekenen** (toepassen). Je laat het zien met drie percentages op je meetkaart en door te zeggen waarom één kaart niet genoeg is.
3. de uitkomsten **samenvatten** in een meetkaart waaruit een ander kan aflezen wat het probleem kost (begrijpen). Je laat het zien met een meetkaart die je buurtweetal aftekent.

De doelen komen op slide 5, na het voorspellen voor 11 steden: de klas heeft dan zelf gezien dat je een grote tijd kunt doorrekenen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: procent langer | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Tijden voor 8, 9 en 10 steden; de klas voorspelt 11 | Schat, ziet de factor, rekent mee |
| 0:09 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:10 | Voordoen | 6 | Meten en doorrekenen bij de rugzak, één klik per denkstap | Rekent mee |
| 0:14 | Controle 1 | 7 | Wisbordvraag: hoe lang duren 20 voorwerpen? | Schrijft een letter op |
| 0:15 | Uitleg: de grens | 8 | De grens van een minuut | Wijst de grens aan |
| 0:17 | Controle 2 | 9 | Wisbordvraag: grens bij de rondreis | Schrijft een letter op |
| 0:18 | Uitleg: kwaliteit | 10 | De kwaliteit op meer dan één kaart | Rekent kaart B mee |
| 0:20 | Controle 3 en 4 | 11 en 12 | Procent langer; is één kaart genoeg? | Schrijft een letter op |
| 0:23 | Opzet practicum | 13 | De vier stappen en de mijlpalen | Kiest een spoor, opent het bestand |
| 0:25 | Zelfstandig werken | 14 | Loopt rond, tekent mijlpaal 2 af | Meet, voorspelt, vult de meetkaart in |
| 0:45 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het zelfstandig werken duurt 20 minuten, langer dan in een gewone les: de uitleg is opgeknipt in korte stappen met telkens een controle. Het langste stuk uitleg is het voordoen op slide 6, 4 minuten.

> **Loopt de les uit?** Sla slide 12 over en zeg: "Meet altijd op meer dan één kaart." Ligt de klas achter, dan maakt iedereen stap 2c thuis. Sla controle 1 en 3 en het exit-ticket nooit over: daar zitten de doelen.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit G1.5: een route is 26 lang, de beste is 20. Hoeveel procent langer?

- Goed: C (30%). Het verschil is 6, en 6 gedeeld door de beste (20) is 0,3.
- A (6%): geeft het verschil. B (23%): deelt door de lange route. D (77%): rekent 20 : 26.

Vraag daarna mondeling: "Welke getallen krijgt i in `for i in range(5, 9)`?" (5, 6, 7 en 8, uit D1.8 over de `for`-lus). Dat hebben ze nodig bij het aanpassen van de lus in stap 1. De brug naar G2.3: vorige les was het onmogelijk, vandaag is er wel een programma, maar het is te traag.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee |
| --- | --- | --- |
| Ontdekken | 3 en 4 | Meet klein, reken door naar groot. Bij elke stad erbij weet je hoeveel keer zoveel werk het wordt: 8, 9, 10 keer. Zo voorspel je een tijd die je nooit hoeft af te wachten |
| Voordoen | 6 | De factor uit de laatste twee metingen, daarmee doorrekenen en controleren |
| Grens | 8 | De grootste n die binnen een minuut klaar is |
| Kwaliteit | 10 en 12 | De kwaliteit meet je op meer dan één kaart |

**Slide 3, 5 minuten.** De tijden van `rondreis.py` voor 8, 9 en 10 steden staan op de slide. Zeg: "Mijn laptop deed 10 steden in 1,7 seconden. Schrijf op hoe lang 11 steden duurt." Zet twee of drie schattingen op het bord, zeg nog niets over een factor.

1. Klik 1: de kolom "keer zoveel routes" (8 en 9). Vraag: "Wat wordt de volgende?" (10).
2. Klik 2: voorspeld ongeveer 17 seconden. Vergelijk met de schattingen.
3. Klik 3: gemeten 21 seconden. Een route nakijken kost bij meer steden ook meer werk, maar de orde van grootte klopt.
4. Klik 4: 12 steden 3 minuten, 13 steden 37 minuten, 15 steden bijna vijf dagen, zonder te draaien.

**Slide 4, 1 minuut.** "Meet klein. Reken door naar groot." Een leerling zegt de regel in eigen woorden.

**Slide 8, 2 minuten.** Haalbaar is geen gevoel maar een getal. Wijs de blauwe lijn aan: 24 voorwerpen, 52 seconden; 25 voorwerpen is 104 seconden, te veel. Laat ook de controle zien: 20 voorwerpen duurde echt 2,9 seconden, voorspeld was 2,7.

**Slide 10, 2 minuten.** Doe kaart B samen op het wisbordje, met hulp als vraag ("Wat is het verschil, en waardoor deel je?"): 10 meer dan de beste, 10 : 50 = 20%. Bij de rondreis wil je een laag percentage (procent langer), bij de rugzak een hoog (procent van het beste). Dit zijn voorbeeldgetallen, niet die van de bestanden.

## Voordoen (hardop denken)

**Slide 6, 4 minuten.** De rugzak, gemeten op 14, 16 en 18 voorwerpen. Stel bij elke klik dezelfde drie vragen: "Wat heb ik gemeten? Hoeveel keer zoveel wordt het? Wat volgt daaruit?" De zinnen per klik staan in de notities.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Controle | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | 14 voorwerpen 0,04 s, 16 voorwerpen 0,16 s: hoe lang duren 20? | B (2,6 s) | 1 | Slide 6, klik 1 en 2: twee stappen van × 4 |
| 2 | 9 | 11 steden 17 s, 12 steden 3 min: de grens? | D (11 steden) | 1 | Rugzak: 25 voorwerpen is 104 s, dus de grens is 24 |
| 3 | 11 | Beste 60, gulzig 72: procent langer? | A (20%) | 2 | Kaart B van slide 10 samen uitrekenen |
| 4 | 12 | Op één kaart is gulzig de beste: genoeg? | C (meet nog een paar kaarten) | 2 | Kaart A en B van slide 10 naast elkaar: 0% en 20% |

Foute antwoorden:

- Controle 1: A deelt in plaats van te vermenigvuldigen, C rekent één stap, D rekent te veel stappen. Geef bij twijfel hulp als vraag: "Wat is de factor per twee voorwerpen? Hoeveel stappen zijn het van 16 naar 20?"
- Controle 2: A neemt een veilig getal, B neemt de eerste tijd boven een minuut, C heeft de tijden niet bekeken.
- Controle 3: B geeft het verschil, C rekent 60 : 72, D rekent 72 : 60 zonder er 100 af te halen.
- Controle 4: A en B concluderen uit één meting, D ook, de andere kant op.

## Zelfstandig werken

**Slide 13, 2 minuten.** Begin pas als controle 1 tot en met 4 goed gingen; anders doe je stap 1 klassikaal en maken de tweetallen stap 3 en 4. Vertel:

- Wat: de vier stappen van het werkblad, in het gekozen spoor. Het practicum telt mee voor het cijfer van thema G.
- Hoe: in een tweetal, elk met een eigen meetkaart. De eerste twee minuten loop je alleen rond.
- Hulp: eerst de buur, dan de docent.
- Klaar: opdracht 4b. Vwo maakt eerst 2d, als de meetkaart af is.
- AI: beslis vooraf of een AI-hulp mag en zeg dat hier. In het logboek op het werkblad schrijft de leerling welke hulp er was.

Deel nu pas het werkblad uit: de tabellen verklappen wat de klas op slide 3 ontdekt.

**Slide 14, 20 minuten.** Zet de klok op 20 minuten. Loop eerst langs wie bij controle 1 of 2 twijfelde. Vraag onderweg op aanpakniveau: "Hoe controleer je dat?"

| Stap | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Meten, voorspellen voor de volgende n, controleren | in de les | in de les | 6 |
| 2a en 2b | vastzetting | De grens van een minuut | in de les | in de les | 3 |
| 2c | verdieping | Hoe lang duren 15 steden of 40 voorwerpen? | in de les of thuis | in de les | 1 |
| 3a tot en met 3d | vastzetting | De gulzige regel op drie kaarten, een oordeel | in de les | in de les | 6 |
| 4a | synthese | De meetkaart invullen | in de les | in de les | 4 |
| 4b (extra) | verdieping | Zelf een geval bedenken waarop de gulzige regel slecht is | als je klaar bent | als je klaar bent | 10 |
| 2d tot en met 2f (vwo) | verdieping | De grens van een dag met een `while`-lus | niet | 2d als de meetkaart af is; 2e en 2f thuis | 8 |
| 3e en 3f (vwo) | verdieping | Stappen van de gulzige regel tegenover alles proberen | niet | thuis | 5 |

Het bestand draait in een paar seconden (`rondreis.py` met 10 steden ongeveer 2 seconden, `rugzak.py` met 20 voorwerpen ongeveer 3 seconden). Laat de computer draaien terwijl het tweetal rekent.

Tijdbewaking: 0:30 "Heb je voorspeld voordat je mat?" 0:36 "Wie is bij stap 3?" 0:41 "Nog vier minuten. Vul je meetkaart in, ook als niet alles af is."

**Mijlpaal 2.** Teken af tijdens het rondlopen. Stel één regelvraag per tweetal en wijs aan wie antwoordt: "Wat betekent het percentage bij deze kaart of set?", "Waarom meet je op drie kaarten?" of "Wat verandert er als je computer twee keer zo snel is?" (de grens schuift hoogstens één op). Noteer het antwoord op je aftekenlijst.

**Huiswerk.** Havo: stap 2c als die niet af is en de meetkaart, ongeveer 10 minuten. Vwo: 2d tot en met 2f, 3e en 3f en de meetkaart, ongeveer 20 minuten. Geen computer thuis? Dan doet de leerling 2d tot en met 2f op school in een tussenuur.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Drie vragen op een briefje met naam:

1. 13 steden duren 40 minuten. Hoe lang duren 14 steden? (doel 1: 13 × 40 = 520 minuten, bijna 9 uur)
2. Beste 40, gulzig 46: hoeveel procent langer? (doel 2: 15%)
3. Schrijf je grens van een minuut op, met n en tijd. (doel 3)

Wie bij vraag 1 41, 53 of 80 minuten schrijft, telt op of verdubbelt in plaats van te vermenigvuldigen met 13. Die leerlingen krijgen aan het begin van G2.5 één extra voorspelling. De meetkaart en het werkblad gaan mee naar huis; je neemt ze in aan het eind van G2.5, samen met het advies.

**Slide 16, 1 minuut.** "Haalbaar, te traag of onmogelijk?" In G2.5 adviseren de leerlingen over drie problemen, met hun meetkaart als bewijs.

## Differentiatie havo/vwo

- **Havo:** stap 1 tot en met 4. Een rekenmachine mag.
- **Vwo:** daarnaast de grens van een dag met Python (2d tot en met 2f) en het aantal stappen van de gulzige regel tegenover alles proberen (3e en 3f): n × n tegenover (n − 1)! of 2ⁿ, het verband met G1.1.
- **Sneller klaar:** opdracht 4b, daarna het andere spoor.
- **Meer steun nodig:** leg de tabel van slide 6 ernaast en doe de stappen één voor één mee. Een meetkaart met "niet gemeten" bij de rest is in G2.5 nog bruikbaar.

## Misconcepties

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Dubbel zoveel steden is dubbel zoveel tijd | Schat bij slide 3 voor 11 steden 3 seconden | Slide 3: de klas schrijft eerst een schatting voor 11 steden op | De kolom "keer zoveel": elke stad erbij is veel meer dan twee keer zoveel | [Wagenaar en Sagaria (1975)](https://doi.org/10.3758/BF03204114), samenvatting (exponentiële groei wordt sterk onderschat) |
| Eén kaart bewijst dat de regel goed is | A of B bij controle 4 | Controle 4 (slide 12) vraagt of één kaart genoeg is | Slide 10: kaart A 0%, kaart B 20% | [Herman e.a. (2008)](https://doi.org/10.1145/1404520.1404527), §4.7 (bewijs door onvolledig opsommen) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling, met de meetkaart erbij. Deel het uit bij slide 13.
- [`rondreis.py`](rondreis.py) (spoor A) en [`rugzak.py`](rugzak.py) (spoor B), vooraf op de computers of in de leeromgeving. Python 3.8 of nieuwer.
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines. Computers aan voor de les begint.
- De tijden op slide 3 en 6 zijn gemeten op een laptop. Een schoolcomputer is vaak twee tot drie keer trager; de factoren blijven gelijk.
- De klok op slide 14 bedien je in het venster dat de klas ziet, niet in de presentatorweergave.
