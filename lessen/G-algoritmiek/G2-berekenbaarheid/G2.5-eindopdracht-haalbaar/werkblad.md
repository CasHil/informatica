# Werkblad G2.5: Eindopdracht: is dit probleem haalbaar voor een computer?

Naam: ______________________  Klas: __________  Spoor van mijn meetkaart: A rondreis / B rugzak

**Dit leer je.** Je geeft advies: kan een computer dit, hoe lang duurt het, en wat weet je niet?

Je schrijft een advies aan drie mensen: Yara, Sam en Noor. Schrijf je antwoorden op dit werkblad; je levert het aan het eind in. Je meetkaart van het practicum heb je erbij, en een rekenmachine mag. Je schrijft je **eigen** advies, ook als je het practicum samen deed.

| Mijlpaal | Wat | Wie tekent | Handtekening |
| --- | --- | --- | --- |
| 4 | Het advies heeft cijfers (casus 2) | docent, met een vraag | |
| 5 | Het advies is ingeleverd | docent | |

Je hebt 25 minuten. Begin na 4 minuten aan casus 2, na 14 minuten aan casus 3 en na 21 minuten aan het nalopen.

> **Zo schrijf je een advies.** Een advies heeft vier zinnen: de soort, de cijfers, je advies en wat je niet zeker weet. Dit is het advies voor Daan uit de les, die een toetsrooster voor 40 vakken wil:
>
> 1. **Soort.** Te traag: dit is een kleurprobleem en alles proberen duurt jaren.
> 2. **Cijfers.** 5⁴⁰ roosters, ongeveer 9 × 10²⁷. Bij 10⁹ per seconde ongeveer 3 × 10¹¹ jaar.
> 3. **Advies.** Gebruik een gulzige regel: elk vak het eerste tijdstip dat nog vrij is.
> 4. **Niet zeker.** Ik heb niet gemeten hoe goed die regel is.

> **Zo deel je een probleem in.** Er zijn drie soorten antwoord op "kan dat?".
>
> - **Haalbaar:** het lukt binnen de tijd die je wilt wachten.
> - **Te traag:** het kan wel, maar alles proberen duurt jaren. Je zoekt een goede, snelle regel (een heuristiek) en meet hoe goed die is.
> - **Onmogelijk (onberekenbaar):** er bestaat geen programma voor, hoe snel de computer ook is.

## Hulpgetallen

| | |
| --- | --- |
| Een jaar | ongeveer 31 500 000 seconden (3 × 10⁷) |
| Stappen per seconde | 10⁹ (zoveel stappen per seconde nemen we aan, zoals in de lessen over haalbaar) |
| 9! = 9 × 8 × ... × 1 | 362 880 |
| 19! | ongeveer 1,2 × 10¹⁷ (121 645 100 408 832 000) |
| 2¹⁰ | 1 024 |
| 2³⁰ | 1 073 741 824 (ongeveer 1,1 × 10⁹) |

## Casus 1: Yara (4 minuten)

Yara heeft 200 000 scores en wil weten of er twee dezelfde in zitten. Ze wil elk paar scores vergelijken. Het aantal paren is ongeveer n × n gedeeld door 2.

**a.** Reken uit hoeveel paren dat ongeveer zijn. ............................

**b.** Reken uit hoeveel seconden dat duurt bij 10⁹ vergelijkingen per seconde. ............................

**c.** Schrijf je advies aan Yara in vier zinnen. Begin zo: "Dit is haalbaar / te traag / onmogelijk, want ..."

............................................................................................

............................................................................................

### Twee miljoen scores (vwo)

Yara krijgt later 2 miljoen scores.

**d.** Reken uit hoeveel keer zoveel paren dat zijn, en hoeveel seconden het vergelijken dan duurt.

............................................................................................

**e.** Vergelijk dat met de rugzak: daar is tien voorwerpen erbij 1024 keer zoveel werk. Wat is het verschil in groei?

............................................................................................

## Casus 2: Sam (10 minuten)

Sam rijdt als fietskoerier en wil iedere ochtend het beste antwoord op één vraag, met zekerheid. Sam wil daarvoor alle mogelijkheden proberen.

- **Spoor A:** de kortste ronde langs **20 adressen**.
- **Spoor B:** de beste lading, met zoveel mogelijk punten, uit **50 pakketten**.

Je vier antwoorden hieronder samen zijn je advies aan Sam.

**a.** Kies: haalbaar, te traag of onmogelijk. Welk bekend probleem is het?

............................................................................................

**b.** Reken met je meetkaart uit hoe lang alles proberen duurt.

- Spoor A: tijd bij 20 adressen = jouw tijd bij je grootste n × (19! gedeeld door (n − 1)! van je grootste n). Gebruik de hulpgetallen. Het programma telt elke ronde twee keer, heen en terug. Daarom 19! en niet 19! : 2.
- Spoor B: tijd bij 50 pakketten = jouw tijd bij je grootste n × 2 voor elk voorwerp erbij. Van 20 naar 50 voorwerpen is dat 2³⁰ keer zoveel.

Mijn rekensom: ......................................................................................

Uitkomst, in jaren: ............................

**c.** Schrijf op welke aanpak je Sam adviseert, en hoe goed die is volgens regel 5 en 6 van je meetkaart.

............................................................................................

**d.** Schrijf één zin over wat je **niet** gemeten of gecontroleerd hebt. Die zin moet over jouw meting gaan.

............................................................................................

**Schrijfframe (mag je gebruiken).** Dit is haalbaar / te traag / onmogelijk, want ... Alles proberen duurt bij ... zo'n ... jaar. Ik adviseer ... Op mijn kaarten of sets was dat gemiddeld ... %. Ik weet niet ... .

Mijlpaal 4: de docent stelt je een vraag. Schrijf de vraag op: ......................................

### Een snellere computer (vwo)

**e.** Sam krijgt een computer die 1000 keer zo snel is. Hoeveel adressen of pakketten kan hij dan extra aan in dezelfde tijd? Gebruik je antwoord van G2.4, 2f.

............................................................................................

**f.** (extra) Leg uit waarom die snellere computer Sam toch niet echt helpt.

............................................................................................

**g.** (extra) De gulzige regel doet ongeveer n × n stappen, alles proberen (n − 1)! of 2ⁿ. Schrijf voor jouw n (20 of 50) beide getallen op.

............................................................................................

**h.** (extra) Reken uit hoeveel keer zoveel stappen alles proberen doet. ............................

## Casus 3: Noor (7 minuten)

Noor beheert de computers op school en wil een app die van elk programma dat een leerling inlevert, vooraf zegt of het ooit stopt. "Dan hoef ik nooit meer te wachten op een programma dat blijft hangen."

Je antwoorden a tot en met d zijn samen je advies aan Noor. Antwoord d zegt wat je oplossing niet kan: dat is je zin over wat niet zeker is.

**a.** Kies: is zo'n app haalbaar, te traag of onmogelijk?

............................................................................................

**b.** Leg uit waarom, zodat Noor het begrijpt. Gebruik de woorden stopprobleem en onberekenbaar.

............................................................................................

............................................................................................

**c.** Noem iets wat Noor **wel** kan doen.

............................................................................................

**d.** Schrijf op wat dat niet kan.

............................................................................................

### Het bewijs (vwo)

**e.** Leg in vier of vijf zinnen de gedachte van het bewijs uit. Hulp: stel dat de app bestaat. Maak een programma (bij het stopprobleem heette dat `dwars`) dat de app op zichzelf laat kijken en dan het tegenovergestelde doet. Zegt de app dat het stopt, dan blijft het eeuwig doorgaan; zegt de app dat het blijft doorgaan, dan stopt het. Wat gaat er mis?

............................................................................................

............................................................................................

### Een andere taal (extra)

**f.** Hangt dit af van de programmeertaal? Zou het anders zijn voor een programma in machinetaal of voor een Turingmachine? Leg uit waarom wel of niet.

............................................................................................

## Nalopen: de inleverlijst (3 minuten)

| Klopt? | |
| --- | --- |
| Bij elke casus staat een soort: haalbaar, te traag of onmogelijk | |
| Bij casus 1 en 2 staat een rekensom met eenheden | |
| In casus 2 komt een getal uit mijn meetkaart | |
| Bij elke casus staat een zin over wat ik niet zeker weet | |
| Ik kan elk getal en elke keuze uitleggen | |
| Mijn logboek hieronder is ingevuld | |

## Logboek en eigen werk

Wat deed ik zelf? ...................................................................................

Hulp of bronnen (wie, wat, waarvoor): ...............................................................

Afspraak, net als bij het practicum: ik kan elke regel van mijn advies uitleggen, en ik zeg erbij waar een getal vandaan komt. Wat ik niet kan uitleggen, telt niet mee.

## Hoe wordt dit beoordeeld?

Je cijfer voor thema G komt uit het practicum (je meetkaart, samen met je partner) en dit advies (alleen). Elk onderdeel krijgt een niveau van 0 tot en met 3. Niveau 2 is wat van iedereen verwacht wordt.

| Onderdeel | Op niveau 2 | Weging |
| --- | --- | --- |
| Meten en voorspellen (meetkaart) | metingen met eenheid, factor, voorspelling gecontroleerd, grens van een minuut uit je eigen tabel | 15 |
| Kwaliteit meten (meetkaart) | drie kaarten of sets, procenten kloppen, oordeel met een getal | 15 |
| Casus 1 | haalbaar, met de rekensom en eenheid | 10 |
| Casus 2 | de tijd uit je eigen meetkaart, een aanpak, de kwaliteit uit je meetkaart, en wat je niet gemeten hebt | 20 |
| Casus 3 | onmogelijk, bewezen, ook niet met snellere computers, en wat wél kan | 20 |
| Advies | vier zinnen per casus, eerlijk over wat niet zeker is | 10 |
| Uitleggen | je legt uit waar een getal vandaan komt | 10 |

Niveau 3 haal je door verder te denken dan de vraag: een gevolg, een verband of een eerlijke beperking.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Casus 1, hint 1.** Vul voor n het aantal scores in: n × n, gedeeld door 2.
- **Casus 1, hint 2.** Seconden zijn het aantal paren gedeeld door 10⁹.
- **Casus 2, hint 1.** Kijk op je meetkaart bij regel 1: welke n en welke tijd heb je gemeten?
- **Casus 2, hint 2.** Bereken eerst hoeveel keer zoveel werk het is. Vermenigvuldig dat met je tijd.
- **Casus 2, hint 3.** Seconden naar jaren: deel door 31 500 000.
- **Casus 3, hint 1.** Welk probleem uit de les over `dwars` lijkt op de vraag van Noor?
- **Casus 3, hint 2.** Bij c: wat kun je doen als je niet oneindig wilt wachten?
