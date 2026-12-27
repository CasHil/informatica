# Toetsvragen I: Cognitive computing

## I1.1-1 (T1, havo en vwo)

Vaste regels of kunstmatige intelligentie? Geef bij elk een reden.

1. Een straatlantaarn gaat aan zodra een sensor te weinig licht meet.
2. Een app herkent op foto's vogels die de makers nooit zelf hebben ingevoerd.

### Antwoord

- (1) 1: vaste regels, want iemand heeft vooraf opgeschreven wat er moet gebeuren.
- (1) 2: kunstmatige intelligentie, want de app gaat ook goed om met iets nieuws.

## I1.1-2 (I, havo en vwo)

Een klasgenoot zegt: "Een automatische schuifdeur werkt helemaal zelfstandig, dus dat is AI." Beoordeel dat. Bedenk een proef waarmee je bij een ander apparaat kunt nagaan of het intelligent gedrag heeft.

### Antwoord

- (1) Niet waar: de deur volgt één vaste regel. Zelfstandig werken is niet hetzelfde als goed omgaan met iets nieuws.
- (1) Een proef met een situatie die niemand vooraf heeft bedacht, en dan kijken of het apparaat iets zinnigs doet.

## I1.1-3 (R, havo en vwo)

Wat is cognitive computing?

- A. Een computer die sneller rekent dan een mens.
- B. Een AI-systeem dat waarneemt, leert van gegevens en redeneert.
- C. Een robot die eruitziet als een mens.

### Antwoord

- (1) B

## I1.2-1 (T1, havo en vwo)

Een stofzuigerrobot rijdt door een kamer. Bij welk proces hoort elke zin? Kies uit waarnemen, leren, redeneren en handelen.

1. De sensor meet dat er iets voor de robot staat.
2. De robot draait naar links.
3. De robot leidt af dat het beter is om eromheen te gaan.

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: 1 waarnemen, 2 handelen, 3 redeneren.

## I1.2-2 (T2, havo en vwo)

Een kas geeft planten water met een systeem dat de grond meet. Er zit modder op de sensor, waardoor de grond altijd nat lijkt. Leg uit hoe deze fout doorwerkt in het redeneren en in het handelen. Wat is het gevolg voor de planten?

### Antwoord

- (1) Het redeneren gaat goed, maar met een verkeerd gegeven: de grond is nat, dus water is niet nodig.
- (1) Het handelen volgt dat besluit: er komt geen water.
- (1) De planten drogen uit, terwijl alleen het waarnemen fout ging.

## I1.2-3 (R, havo en vwo)

Wat doet een systeem bij waarnemen, en wat bij redeneren?

### Antwoord

- (1) Waarnemen: ruwe signalen omzetten in iets bruikbaars.
- (1) Redeneren: uit wat het systeem ziet en weet een besluit afleiden.

## I2.1-1 (T1, havo en vwo)

Een programma heeft deze scores geleerd uit oude berichten: `gratis` 4, `klik` 3, `morgen` -2, `les` -3. Een woord dat niet in de lijst staat, telt als 0. Een score boven 0 betekent spam. Geef deze berichten een score. Zijn ze spam?

1. `klik morgen voor de les`
2. `gratis les morgen klik`

### Antwoord

- (1) 1: 3 - 2 - 3 = -2, dus geen spam.
- (1) 2: 4 - 3 - 2 + 3 = 2, dus spam.

## I2.1-2 (T2, havo en vwo)

Een spamfilter leert van voorbeelden. Er komt een nieuw soort spam, met het woord `cryptomunt`. Wat moet er gebeuren zodat het filter dit herkent? Wat zou je doen als het filter met zelfgeschreven regels werkte? Noem een voordeel van leren.

### Antwoord

- (1) Nieuwe voorbeelden geven, met erbij of ze spam zijn, en opnieuw laten leren.
- (1) Bij zelfgeschreven regels moet een mens zelf een regel toevoegen.
- (1) Een voordeel, bijvoorbeeld: je hoeft niet zelf te bedenken welke woorden verdacht zijn.

## I2.1-3 (I, havo en vwo)

Een filter geeft het bericht "Je pakket is gratis verzonden" een hoge score voor spam. Iemand zegt: "Het filter snapt niet dat dit een gewoon bericht is." Leg uit wat het filter wel doet en waarom dat hier misgaat.

### Antwoord

- (1) Het filter telt alleen de scores van losse woorden op. De betekenis van de zin kent het niet.
- (1) `gratis` stond vaak in spam, dus dat woord krijgt een hoge score, ook in een gewone zin.

## I2.2-1 (T1, havo en vwo)

Een model voorspelt een cijfer y uit het aantal uren leren x. De punten zijn (1, 4), (2, 6) en (4, 8). Lijn P is y = x + 3 en lijn Q is y = 2x + 1. De fout is de som van de kwadraten van het verschil tussen de lijn en het punt. Bereken de fout van beide lijnen. Welke past beter?

### Antwoord

- (1) P voorspelt 4, 5 en 7. De verschillen zijn 0, -1 en -1, dus de fout is 2.
- (1) Q voorspelt 3, 5 en 9. De verschillen zijn -1, -1 en 1, dus de fout is 3.
- (1) P past beter, want de fout is kleiner.

## I2.2-2 (T1, havo en vwo)

Een getrainde lijn is y = 1,5x + 3. Welk cijfer voorspelt de lijn bij 2 uur leren? En bij 6 uur? Wat valt je op aan het tweede antwoord?

### Antwoord

- (1) 2 uur geeft 6 en 6 uur geeft 12.
- (1) Een 12 bestaat niet als cijfer: de lijn weet niet dat cijfers tot 10 gaan.

## I2.2-3 (I, havo en vwo)

Iemand zegt: "De beste lijn gaat door zo veel mogelijk punten." Beoordeel dat met een voorbeeld van een lijn die door twee punten gaat en toch slecht is.

### Antwoord

- (1) Niet waar: de beste lijn heeft de kleinste totale fout, ook als die door geen enkel punt gaat.
- (1) Een voorbeeld, zoals: een lijn gaat precies door twee punten, maar ligt heel ver van drie andere. Dan is de fout toch groot.

## I2.2-4 (R, havo en vwo)

Wat gebeurt er als een model leert?

- A. Het zet de knoppen zo dat de fout zo klein mogelijk wordt.
- B. Het zoekt het goede antwoord op in een lijst.
- C. Het begrijpt waarom de gegevens bij elkaar horen.

### Antwoord

- (1) A

## I2.3-1 (T1, havo en vwo)

Een neuron geeft 1 als w1 · x1 + w2 · x2 + b groter is dan 0, en anders 0. Hier is w1 = 2, w2 = -1 en b = -1. Bereken de uitvoer voor (1, 0) en voor (1, 1).

### Antwoord

- (1) (1, 0): de som is 2 + 0 - 1 = 1, dus de uitvoer is 1.
- (1) (1, 1): de som is 2 - 1 - 1 = 0, en dat is niet groter dan 0. De uitvoer is 0.

## I2.3-2 (T2, havo en vwo)

Een neuron geeft 1 als w1 · x1 + w2 · x2 + b groter is dan 0, en anders 0. Een alarm moet afgaan als het raam (x1) of de deur (x2) open is, of allebei. Open is 1 en dicht is 0. Kies w1, w2 en b. Laat zien dat het klopt voor (0, 0) en (0, 1).

### Antwoord

- (1) Een goede keuze, bijvoorbeeld w1 = 1, w2 = 1 en b = -0,5.
- (1) (0, 0): de som is -0,5, dus 0: geen alarm.
- (1) (0, 1): de som is 0,5, dus 1: alarm.

## I2.3-3 (I, havo en vwo)

XOR is 1 als precies één van de twee invoeren 1 is. Leg uit waarom één neuron XOR niet kan. Gebruik het vierkant met de vier invoeren. Wat heb je dan nodig?

### Antwoord

- (1) Eén neuron verdeelt het vierkant met één rechte lijn in twee delen.
- (1) De enen van XOR staan op tegenover elkaar liggende hoeken. Er is geen rechte lijn die ze samen van de nullen scheidt.
- (1) Een netwerk met een verborgen laag.

## I2.3-4 (T1, havo en vwo)

Een neuron geeft 1 als de som groter is dan 0, en anders 0. In een netwerk geldt: h1 heeft de som x1 + x2 - 0,5 en h2 heeft de som x1 + x2 - 1,5. De uitvoer heeft de som h1 - h2 - 0,5. Bereken h1, h2 en de uitvoer voor (0, 1) en voor (1, 1).

### Antwoord

- (1) (0, 1): h1 is 1 en h2 is 0. De som is 0,5, dus de uitvoer is 1.
- (1) (1, 1): h1 is 1 en h2 is 1. De som is -0,5, dus de uitvoer is 0.

## I2.4-1 (T1, havo en vwo)

Drie modellen herkennen paddenstoelen. De tabel geeft de fout.

| model | op trainingsdata | op testdata |
| --- | --- | --- |
| A | 25 procent | 27 procent |
| B | 1 procent | 30 procent |
| C | 7 procent | 9 procent |

Welk model kies je? Welk model is overfit? Leg uit hoe je dat ziet.

### Antwoord

- (1) C, want dat heeft de kleinste fout op de testdata.
- (1) B: bijna geen fout op de trainingsdata, maar veel op nieuwe voorbeelden.

## I2.4-2 (T2, havo en vwo)

Een model dat blaadjes herkent, scoort 99 procent op de trainingsfoto's en 62 procent op nieuwe foto's. Alle trainingsfoto's zijn bij zon gemaakt. Wat is er aan de hand? Noem twee dingen die kunnen helpen.

### Antwoord

- (1) Het model is overfit: het past te precies op de trainingsfoto's.
- (1) Meer verschillende voorbeelden, bijvoorbeeld ook foto's bij bewolking.
- (1) Een tweede, bijvoorbeeld een eenvoudiger model of eerder stoppen met trainen.

## I2.4-3 (R, havo en vwo)

Wat is testdata, en waarom gebruik je die niet om te trainen?

### Antwoord

- (1) Voorbeelden die het model tijdens het leren niet heeft gezien.
- (1) Anders meet je niet of het model ook met iets nieuws goed omgaat.

## I2.5-1 (T1, havo en vwo)

Een taalmodel leert van deze tekst: `de kok bakt de vis . de kok snijdt de ui . de vis zwemt .` Welke woorden volgen op `de`, en hoe vaak? Hoe groot is de kans op `kok` na `de`?

### Antwoord

- (1) `kok` 2 keer, `vis` 2 keer en `ui` 1 keer.
- (1) 2 van 5.

## I2.5-2 (T2, havo en vwo)

Een taalmodel kiest altijd het woord dat het vaakst volgt. In de trainingstekst volgt op `ik` meestal `denk`, op `denk` meestal `dat` en op `dat` meestal `ik`. Het model begint met `ik`. Wat schrijft het? Wat is het probleem, en hoe los je dat op?

### Antwoord

- (1) `ik denk dat ik denk dat ik ...`
- (1) Het model komt in een kringetje en schrijft steeds hetzelfde.
- (1) Bijvoorbeeld soms een ander woord kiezen, met de kansen uit de tabel. Of naar meer vorige woorden kijken.

## I2.5-3 (I, havo en vwo)

Een chatbot geeft een citaat van een schrijver, met een paginanummer. Het citaat blijkt niet te bestaan. Iemand zegt: "De chatbot liegt." Beoordeel dat en leg uit hoe zo'n antwoord ontstaat.

### Antwoord

- (1) Liegen is het niet: de chatbot weet niet wat waar is.
- (1) Een taalmodel kiest steeds een waarschijnlijk volgend woord. Een zin die op een echt citaat lijkt, is waarschijnlijk, ook als het citaat niet bestaat.

## I2.6-1 (T1, havo en vwo)

Kies bij elk probleem: vaste regels, een model of een mens die beslist. Geef bij elk een reden.

1. Uitrekenen hoeveel graden Celsius een temperatuur in Fahrenheit is.
2. In miljoenen geluidsopnamen horen welke vogel er zingt.
3. Bepalen of een kind uit huis geplaatst wordt.

### Antwoord

- (1) 1: vaste regels, want je kunt de regel precies opschrijven.
- (1) 2: een model, want de regel is niet op te schrijven en er zijn veel voorbeelden.
- (1) 3: een mens, want een verkeerde uitkomst heeft heel grote gevolgen.

## I2.6-2 (I, havo en vwo)

Een bedrijf traint een model op oude keuzes voor nieuwe medewerkers. Vroeger werden bijna alleen mannen aangenomen. Het bedrijf haalt de kolom "geslacht" weg. In de gegevens staat nog wel bij welke sportclub iemand zit. Is het model nu eerlijk? Leg uit.

### Antwoord

- (1) Nee: de oude keuzes waren al oneerlijk, en het model leert die na.
- (1) De sportclub kan het geslacht verraden, bijvoorbeeld bij een damesteam. Zo komt het vooroordeel toch terug.

## I2.6-3 (R, havo en vwo)

Wat is een proxy in een tabel met gegevens?

### Antwoord

- (1) Een kolom die een andere kolom verraadt.

## I2.6-4 (T1, havo en vwo)

Je wilt weten of AI bij een probleem past. Welke drie vragen stel je? Beantwoord ze voor een app die handgeschreven cijfers leest op cheques.

### Antwoord

- (1) Kun je de regel opschrijven? Nee, iedereen schrijft cijfers anders.
- (1) Zijn er veel goede voorbeelden? Ja, oude cheques waarvan het bedrag bekend is.
- (1) Wat kost een verkeerde uitkomst? Veel: een verkeerd bedrag wordt afgeschreven, dus een mens kijkt mee bij twijfel.

## I2.7-1 (T1, vwo)

Een systeem past een schatting aan met: nieuwe schatting = oude schatting + 0,2 · (beloning - oude schatting). De schatting is 0,40. Eerst komt er een beloning van 1, daarna een van 0. Bereken de twee nieuwe schattingen.

### Antwoord

- (1) 0,40 + 0,2 · 0,60 = 0,52
- (1) 0,52 + 0,2 · (0 - 0,52) = 0,416, ongeveer 0,42.

## I2.7-2 (I, vwo)

Een app die leert door beloning, kiest altijd de knopkleur met de hoogste schatting. De eerste knop is blauw en krijgt meteen een klik. Leg uit waarom de app nu misschien nooit de beste kleur vindt en hoe je dat oplost.

### Antwoord

- (1) Blauw heeft na één klik de hoogste schatting, dus de app probeert de andere kleuren niet meer.
- (1) De app weet dan niet dat een andere kleur beter is.
- (1) Verkennen: af en toe een andere kleur laten zien, ook als die er minder goed uitziet.

## I3.1-1 (T2, havo en vwo)

Twee leerlingen trainen een model dat een L van een T onderscheidt, op een raster. Al hun tekeningen van een T staan bovenaan. Een T onderaan wordt een L genoemd. Leg uit hoe dat komt. Gebruik het woord gewicht. Hoe maak je het model beter?

### Antwoord

- (1) De vakjes bovenaan kregen gewichten die voor T pleiten, want daar stonden de streepjes van de T.
- (1) Een T onderaan raakt die vakjes niet, dus de som wordt te laag voor een T.
- (1) Ook tekeningen op andere plekken in de trainingsdata zetten.

## I3.1-2 (I, havo en vwo)

Een tweetal heeft een score van 100 procent op de eigen tekeningen. Een ander tweetal heeft 85 procent op tekeningen van klasgenoten. Weet je nu wie het beste model heeft? Leg uit, en zeg hoe je het eerlijk kunt vergelijken.

### Antwoord

- (1) Dat kun je zo niet zeggen: het eerste tweetal heeft alleen op de trainingsdata gemeten, het tweede op nieuwe voorbeelden.
- (1) Test beide modellen op dezelfde nieuwe tekeningen en vergelijk dan.

## I3.1-3 (T1, havo en vwo)

Een neuron kijkt naar drie vakjes met de gewichten 2, -1 en 1. Een zwart vakje is 1 en een wit vakje is 0. Is de som groter dan 0, dan zegt het neuron "T", anders "L". Wat zegt het neuron bij alleen het tweede vakje zwart? En bij alle drie zwart?

### Antwoord

- (1) Alleen het tweede: de som is -1, dus "L".
- (1) Alle drie: de som is 2, dus "T".

## I3.2-1 (T2, havo en vwo)

Een groep schrijft: "Ons model herkent of een banaan rijp is. Het werkt goed." Noem drie dingen die in een eerlijk verslag nog moeten staan en geef bij elk een voorbeeld voor dit model.

### Antwoord

- (1) Een eerlijke test, bijvoorbeeld: "Op 40 foto's van andere mensen was 34 goed."
- (1) De herkomst van de gegevens, bijvoorbeeld: "Alle foto's zijn in onze keuken gemaakt."
- (1) Een grens of een verklaarde fout, bijvoorbeeld: "Bij weinig licht noemt het model rijpe bananen bruin."

## I3.2-2 (T1, havo en vwo)

Een app zegt bij twijfel: "Ik weet het niet zeker." Wat moet er daarna gebeuren? Leg uit waarom dat beter is dan altijd een antwoord geven.

### Antwoord

- (1) Een mens kijkt ernaar en beslist.
- (1) Een fout antwoord dat zeker klinkt, wordt gewoon geloofd. Bij "ik weet het niet" kijkt iemand het na.

## I3.2-3 (I, havo en vwo)

Een groep wil een eigen model bouwen dat voorspelt welke leerling blijft zitten. Ze hebben gegevens van twintig leerlingen. Beoordeel dit idee met twee redenen.

### Antwoord

- (1) Twintig voorbeelden is veel te weinig om van te leren en ook nog te testen.
- (1) Een verkeerde uitkomst heeft grote gevolgen voor een leerling. Dat past niet bij een model dat je zelf in een paar lessen maakt. Een andere goede reden telt ook, zoals: het zijn gevoelige gegevens, of het model leert oude oneerlijke besluiten na.

## I3.3-1 (T1, vwo)

Een model heeft één knop a. Bij a = 2,00 is de fout 10,00 en bij a = 2,01 is de fout 10,03. Bereken de helling. Moet a omhoog of omlaag? Bereken de nieuwe a met stapgrootte 0,1.

### Antwoord

- (1) (10,03 - 10,00) / 0,01 = 3
- (1) Omlaag, want de fout stijgt als a groter wordt.
- (1) 2,00 - 0,1 · 3 = 1,70
