# Antwoorden I3.2: Eindopdracht: een AI-toepassing bouwen en beoordelen

Inhoud:

1. [Het beoordelingsmodel](#het-beoordelingsmodel): acht onderdelen met niveaus en weging, en hoe het cijfer wordt berekend
2. [Individueel beoordelen: het gesprek](#individueel-beoordelen-het-gesprek), met de lijst voor de regelvragen
3. [Een voorbeeldverslag](#een-voorbeeldverslag) (route B) met de gemeten cijfers
4. [Eigen werk, plagiaat en hulp van een chatbot](#eigen-werk-plagiaat-en-hulp-van-een-chatbot)
5. [Stap 6: zeker en toch fout](#stap-6-zeker-en-toch-fout)
6. [Wisbordvragen en exit-ticket](#wisbordvragen-en-exit-ticket)

Het planblad en het sjabloon staan op het [werkblad](werkblad.md). Alle getallen in het voorbeeldverslag zijn gemeten met Python en de bestanden van de opdracht. Hoe zwaar het cijfer meetelt voor het schoolexamen, staat in het PTA van de school.

## Het beoordelingsmodel

De eindopdracht levert één cijfer per leerling op. Er zijn acht onderdelen. Elk onderdeel krijgt een niveau van 0 tot en met 3. Niveau 2 is wat je van elke leerling verwacht.

| # | Onderdeel | Eindterm | Weging | Samen of alleen | Waar je het ziet |
| --- | --- | --- | --- | --- | --- |
| 1 | Probleem en keuze | I2 | 10 | samen | het planblad, verslag kop 1 |
| 2 | Data | I3 | 15 | samen | het databestand, verslag kop 2 |
| 3 | Werking van de toepassing | I3 | 20 | samen | het programma, mijlpaal 2 |
| 4 | Testen | I3, A1 | 15 | samen | verslag kop 4, mijlpaal 3 |
| 5 | Fouten verklaren en verbeteren | I2, A1 | 10 | samen | verslag kop 5 |
| 6 | Vooroordelen en grenzen | I2, F2 | 15 | samen | verslag kop 6 |
| 7 | Proces en logboek | A1 | 5 | alleen | het logboek, de mijlpalen, de planning |
| 8 | De eigen code uitleggen | I3 | 10 | alleen | het gesprek (zie hieronder) |
| | **Totaal** | | **100** | 85 samen, 15 alleen (5 logboek, 10 gesprek) | |

Zo hoort het bij de vier groepen op slide 11: probleem en data (25), werking en test (35), fouten en grenzen (25), proces en uitleg (15).

### De niveaus

| Onderdeel | 0 Nog niet | 1 Begin | 2 Op niveau | 3 Sterk |
| --- | --- | --- | --- | --- |
| **1 Probleem en keuze** (10) | Geen probleem, of een probleem waarvoor een regel volstaat zonder dat dat is gezien | Een probleem, maar de drie vragen zijn niet of niet goed beantwoord | De drie vragen zijn beantwoord en de keuze voor een model (of een mens met hulp van een model) is onderbouwd | Als 2, en het verslag noemt een alternatief (een regel of een mens) en waarom dat minder past |
| **2 Data** (15) | Geen eigen data, of data die het tweetal niet zelf maakte zonder vermelding | Te weinig voorbeelden (havo: minder dan 8 per soort, vwo: minder dan 12), of de herkomst staat er niet bij | Havo: minstens 8 per soort, vwo: minstens 12; eigen werk; de herkomst staat erbij; er staat wat ontbreekt | Als 2, en de data bevat bewust moeilijke gevallen, en het verslag zegt hoe de data de uitkomst kleurt |
| **3 Werking van de toepassing** (20) | Het programma start niet of geeft geen antwoord | Het programma geeft een antwoord, maar zonder zekerheid of "weet ik niet zeker", of met een foutmelding bij gewone invoer | Het programma vraagt invoer, geeft een antwoord met zekerheid, en zegt "weet ik niet zeker" bij twijfel. De code is leesbaar (namen, een zin boven elke functie). Vwo: ook onderzocht wat er bij een andere drempel gebeurt | Als 2, en ongeldige invoer wordt netjes opgevangen. Havo: ook de drempel is onderzocht |
| **4 Testen** (15) | Geen test, of alleen op de trainingsdata | De score op eigen en andermans data staat er, maar de uitleg van het verschil ontbreekt, of de testdata zijn van het eigen tweetal | De score op eigen en andermans data staat er (de testdata zijn van een ander tweetal) en wat het verschil zegt. Vwo: ook een verwarringstabel | Als 2, en er is een tweede test die iets anders meet (bijvoorbeeld de score per groep of bij een lastige invoer) |
| **5 Fouten verklaren en verbeteren** (10) | Geen fout onderzocht | Een fout genoemd, maar niet verklaard | Minstens één fout is verklaard met een gewicht of kenmerk. Vwo: één verbetering met een meting vóór en na | Als 2, en de verbetering is eerlijk gemeten op data die het model niet zag, en het verslag noemt wat de verbetering niet oplost |
| **6 Vooroordelen en grenzen** (15) | Het verslag zegt dat het model neutraal of foutloos is | Een grens of vooroordeel genoemd, zonder bewijs of reden | Eén groep of soort invoer die het model kan benadelen, met bewijs of een onderbouwde verwachting; waarvoor je het model niet gebruikt; wie moet kunnen nakijken en herstellen | Als 2, met cijfers (score per groep), en een voorstel voor toezicht (wie, wanneer, wat mag het model niet zelf besluiten) |
| **7 Proces en logboek** (5, alleen) | Het logboek is leeg, mijlpalen gemist zonder afspraak | Het logboek is voor een deel ingevuld, de planning is niet bijgehouden | Het logboek is bijgehouden en noemt de hulp (ook van een chatbot); de planning is bijgehouden; mijlpalen zijn op tijd | Als 2, en bij een plan dat niet klopte zijn afspraken aangepast en staat dat erbij |
| **8 De eigen code uitleggen** (10, alleen) | Kan aangewezen regels niet uitleggen | Zegt wat er staat, niet waarvoor het dient | Legt in eigen woorden uit wat een regel doet en waarom hij er staat, ook in code die de partner of een chatbot schreef | Als 2, en voorspelt wat er gebeurt als de regel verandert of als de invoer op de rand zit |

**Havo en vwo.** Het model is hetzelfde; het verschil zit in de eisen die in onderdeel 2, 3, 4, 5 en 6 staan: havo zoals in de kolom "havo" op het werkblad, vwo zoals in de kolom "vwo".

**Onderdeel 8** bepaal je zo: het gemiddelde van de twee regelvragen in het gesprek. Komt dat op een half uit, dan geeft de uitleg in het verslag (kop 5) de doorslag of je naar boven of naar beneden afrondt.

### Het cijfer berekenen

Punten per onderdeel = weging × niveau : 3. Het cijfer = 1 + 9 × (totaal aantal punten : 100), afgerond op één decimaal.

| Alles op niveau | Punten | Cijfer |
| --- | --- | --- |
| 1 | 33,3 | 4,0 |
| 2 | 66,7 | 7,0 |
| 3 | 100 | 10,0 |

De grens voor een 5,5 ligt bij 50 punten.

Een voorbeeld met verschillende niveaus: onderdeel 1 op 2 (10 × 2 : 3 = 6,7), 2 op 2 (10,0), 3 op 3 (20,0), 4 op 2 (10,0), 5 op 1 (3,3), 6 op 2 (10,0), 7 op 2 (3,3), 8 op 2 (6,7). Totaal 70,0 punten; cijfer 1 + 9 × 0,70 = 7,3.

**Een onderdeel dat ontbreekt.** Een onderdeel zonder bewijs krijgt niveau 0. Bespreek het met de leerling, want soms ligt het bewijs ergens anders (bijvoorbeeld in het logboek).

**Wat telt het zwaarst?** Onderdeel 3 (werking) is 20 punten, maar op niveau 2 komt een leerling alleen als het programma ook "weet ik niet zeker" kan zeggen. Wie alleen "het werkt" laat zien, haalt niet meer dan niveau 1: dat past bij het leerdoel van de les.

## Individueel beoordelen: het gesprek

Voer het gesprek per tweetal: 6 minuten (zie het lesplan voor de planning). Elke leerling legt twee regels uit. Kies per leerling twee regels uit het programma van het tweetal: één die de leerling volgens het logboek zelf typte en één die de partner of een chatbot schreef. Vraag in deze volgorde:

1. "Wat doet deze regel?"
2. "Waarom staat hij er?"
3. "Wat gebeurt er als ik hem verander in …?" (een kleine verandering: een andere drempel, `range(24)` in plaats van `range(25)`, `p > 0.5` in plaats van `p > 0.3`)

Niveau per regel: 0 zegt niets, 1 zegt wat er staat, 2 legt uit wat de regel doet en waarom, 3 voorspelt ook wat er gebeurt bij een verandering. Het gemiddelde van de twee regels bepaalt onderdeel 8.

Regels die geschikt zijn, met wat je hoort bij niveau 2:

| Regel | Niveau 2 |
| --- | --- |
| `som = som + gewichten[i] * pixels[i]` | "Elk zwart vakje telt mee met zijn gewicht; witte vakjes tellen niet, want die zijn 0." |
| `return 1 / (1 + math.exp(-som))` | "Dat maakt van de som een getal tussen 0 en 1: hoe zeker het model is." |
| `if 0.3 < p < 0.7:` | "Als het model niet zeker is, zegt het programma weet ik niet, en kijkt een mens." |
| `kies_woorden(oefen, 40)` | "Het model gebruikt de 40 woorden die het vaakst in de berichten voorkomen." |
| `fout = voorspel(...) - doel` | "Het verschil met het goede antwoord; hoe groter, hoe meer het gewicht verandert." |

## Een voorbeeldverslag

Dit is een voorbeeld van niveau 2 tot 3 voor route B (berichten sorteren op sport en school). Het is een model voor jou als docent, niet voor de klas.

**1. Probleem en keuze.** De klassenchat bevat berichten over sport en school. We willen ze automatisch sorteren. Kunnen we de regel opschrijven? Nee: "training" wijst op sport, maar "de les" kan ook over gym gaan. Zijn er veel voorbeelden? Ja, we kunnen er zelf maken. Wat kost een verkeerde uitkomst? Weinig, een bericht komt in de verkeerde map. Dus een model past. Een regel met trefwoorden zou het ook kunnen, maar alle woorden zelf opschrijven kost meer werk en mist woordcombinaties.

**2. De data.** 12 berichten per onderwerp, door ons tweetal geschreven (`berichten_voorbeeld.txt`), en 6 sport- en 6 schoolberichten van een ander tweetal voor de test (`berichten_test.txt`). We schreven alle berichten zelf, in de stijl van onze eigen klas: ze zijn kort en bevatten geen schooltaal van andere klassen. Wat ontbreekt: berichten met typefouten, in een andere taal, of die over beide onderwerpen gaan.

**3. De toepassing.** Het programma kiest de 40 woorden die het vaakst voorkomen, zet elk bericht om in 40 nullen en enen (1 als het woord erin staat), en laat het model de zekerheid uitrekenen. Is de zekerheid tussen 0,3 en 0,7, dan zegt het "weet ik niet zeker".

**4. De test.**

| | goed | totaal | score |
| --- | --- | --- | --- |
| trainingsdata (eigen berichten) | 24 | 24 | 100% |
| testdata (berichten van het andere tweetal) | 11 | 12 | 92% |

Op onze trainingsdata scoort het model 100%, maar dat zegt weinig. Op de testdata van het andere tweetal ging 1 van de 12 fout; het verschil is klein, dus overfitten is hier nauwelijks te zien. Dat is een kleine test: één fout is 8%. Verwarringstabel (vwo): sport als sport 6, school als school 5, school als sport 1, sport als school 0.

**5. Fouten.** Het bericht "ik ben het huiswerk vergeten" (school) kreeg zekerheid 0,81 voor sport. De woorden "ben", "het" en "vergeten" hebben een positief gewicht voor sport (0,85, 0,53 en 0,85): ze staan ook in ons sportbericht "ik ben mijn sportschoenen vergeten voor de training". Het woord "ik" trekt naar school (-0,83), maar dat weegt niet op tegen de andere drie. Het woord "huiswerk" zat niet in de 40 gekozen woorden, dus het model kon niet zien dat het bij school hoort. Verbetering (vwo): met 40 woorden is de testscore 11 van 12; met 10 woorden 9 van 12, met 20 woorden 9 van 12, met 80 woorden 10 van 12. Meer woorden helpt niet altijd: bij 80 woorden werd de score niet beter dan bij 40. Eerlijk: de test heeft maar 12 berichten, dus het verschil tussen 10 en 12 goed is klein.

**6. Vooroordelen en grenzen.** Het model leert van onze berichten. Berichten met woorden die we niet gebruikten krijgen daardoor een willekeurige uitkomst (bijvoorbeeld "hallo": zekerheid 0,51, het programma zegt "weet ik niet zeker"). Het model zou berichten van leerlingen die anders schrijven (een andere taal, veel afkortingen) vaker verkeerd sorteren. Wij hebben dat niet gemeten, want we hadden geen berichten van deze groep. Gebruik het model niet om berichten te verwijderen of iemand aan te spreken: een fout in het sorteren is niet erg, een fout in zo'n besluit wel. Een mens (de klasbeheerder) kijkt bij "weet ik niet zeker" en kan een verkeerd gesorteerd bericht verplaatsen.

**7. Terugblik.** Het model werkte sneller dan we dachten; het verzamelen van data kostte de meeste tijd. De volgende keer maken we eerst een lastige testset. Een chatbot hielp ons met de foutmelding bij `lees_berichten` (een regel zonder `|`); we hebben de oplossing zelf uitgelegd en getest.

**Wat een beoordelaar hier ziet.** Onderdeel 1: 2 tot 3 (alternatief genoemd). 2: 2 (herkomst en wat ontbreekt staan er; de data bevat niet bewust moeilijke gevallen). 3: 2 (zekerheid en weet ik niet; de drempel is niet onderzocht). 4: 2 (eerlijke test, kleine set). 5: 2 tot 3 (verklaring met gewichten, meting met kleine set). 6: 2 (groep en grens genoemd; bewijs ontbreekt, dus niet 3). 7 en 8: volgens logboek en gesprek.

De cijfers in dit voorbeeld zijn gemeten met `herken_bericht.py` en `model.py` (de score bij 10, 20, 40 en 80 woorden: 9, 9, 11 en 10 van 12).

## Eigen werk, plagiaat en hulp van een chatbot

Leerlingen mogen een chatbot gebruiken om iets uitgelegd te krijgen of een foutmelding te begrijpen. De regels staan ook op het werkblad:

1. **Alles wat je inlevert, kun je uitleggen.** In het gesprek (onderdeel 8) wijst de docent regels in je programma aan. Kun je ze niet uitleggen, dan krijg je daarvoor niveau 0 en bespreken we hoe de regel erin kwam.
2. **Hulp noem je.** In het logboek en in kop 7 van het verslag schrijf je welke hulp je kreeg en waarvoor (bijvoorbeeld "een chatbot legde de foutmelding uit; we losten het zelf op").
3. **Data maak je zelf.** De berichten of tekeningen zijn van het tweetal, of van een ander tweetal als dat erbij staat. Data die een chatbot genereert, zijn geen eigen data: dan is de test niet eerlijk, want de chatbot en het model delen een stijl. Zo'n bestand mag alleen met een zin in het verslag en leidt bij onderdeel 2 niet tot niveau 3.
4. **Het verslag schrijf je zelf.** Een chatbot mag zinnen nakijken, niet het verslag schrijven. Een verslag zonder eigen cijfers en fouten is te herkennen: "het model scoort goed" zonder getal.

Bij twijfel volgt een extra gesprek van tien minuten over de code en het verslag. Dit is een afspraak met de leerling, geen beschuldiging. De regels van de school over hulp van AI (het examenreglement of het PTA) gaan voor.

## Stap 6: zeker en toch fout

- **a.** (T2) Elke invoer met een zekerheid boven 0,7 voor het verkeerde label. Voorbeeld bij de voorbeeldbestanden: "ik ben het huiswerk vergeten" (school) krijgt 0,81 voor sport.
- **b.** (I) De leerling noemt de woorden of vakjes met grote gewichten voor de verkeerde kant. In het voorbeeld: "ben" en "vergeten" (0,85) en "het" (0,53). "huiswerk" kent het model niet.
- **c.** (I) Nee. "Weet ik niet zeker" werkt alleen als het model twijfelt. Hier twijfelt het niet. Een ruimere drempel vangt meer fouten, maar een mens moet dan ook vaker kijken, en zeer zekere fouten blijven.

## Wisbordvragen en exit-ticket

- Voorkennis (T1): B (beide scores, met wat het verschil zegt); veelgemaakt: A (alleen de mooiste score), C (alleen de testscore) of D (het gemiddelde). Controle 1 (T1): C (berichten sorteren op onderwerp); veelgemaakt: A of D (een regel is te schrijven) of B (grote gevolgen, een mens beslist). Controle 2 (T1): "weet ik niet zeker" (zodat een mens kijkt); veelgemaakt: een vast antwoord geven. Controle 3 (T2): A (de score per groep apart); veelgemaakt: B (een computer is neutraal), C (de totaalscore) of D (het aantal rondes).
- Exit-ticket 1 (T2, doel 1): een plan in drie zinnen dat de drie vragen doorliep, met data van een ander tweetal voor de test en een grens. Veelgemaakt: "het model beslist" bij een probleem met grote gevolgen, of een plan zonder test op andermans data. 2 (R, doel 2): bijvoorbeeld de verklaarde fouten, de herkomst van de data, wie het model benadeelt, de grens waar een mens kijkt. Veelgemaakt: alleen "de score" noemen, of "dat het werkt". 3 (T1, doel 3): een eerlijke schatting met een dag; havo ongeveer 3 uur, vwo ongeveer 4 uur.
