# Werkblad G2.5: Eindopdracht: is dit probleem haalbaar?

Naam: ______________________  Klas: __________  Spoor van mijn meetkaart: A rondreis / B rugzak

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Je schrijft een advies aan drie mensen. Dit werkblad is je kladblad en je inleverblad: schrijf je antwoorden eronder. Je meetkaart van G2.4 heb je erbij, een rekenmachine mag. Je schrijft je **eigen** advies, ook als je het practicum samen deed.

| Mijlpaal | Wat | Wie tekent | Handtekening |
| --- | --- | --- | --- |
| 4 | Het advies heeft cijfers (casus 2) | docent, met een vraag | |
| 5 | Het advies is ingeleverd (om 0:44) | docent | |

Planning: 0:20 casus 1, 0:24 casus 2, 0:34 casus 3, 0:41 nalopen, 0:44 inleveren.

## Hoe een advies eruitziet

Een advies heeft vier zinnen. Dit is het advies voor Daan uit de les (toetsrooster voor 40 vakken):

1. **Soort.** Dit is een kleurprobleem. Alles proberen is te traag.
2. **Cijfers.** 5⁴⁰ roosters, ongeveer 9 × 10²⁷. Bij 10⁹ per seconde ongeveer 3 × 10¹¹ jaar.
3. **Advies.** Gebruik een gulzige regel: elk vak het eerste tijdstip dat nog vrij is.
4. **Niet zeker.** Ik heb niet gemeten hoe goed die regel is.

Er zijn drie soorten antwoord op "kan dat?":

- **Haalbaar:** het lukt binnen de tijd die je wilt wachten.
- **Te traag:** het lukt in principe wel, maar alles proberen duurt jaren. Je zoekt een goede, snelle regel (een heuristiek) en meet hoe goed hij is.
- **Onmogelijk (onberekenbaar):** er is geen programma voor, hoe snel de computer ook is.

## Hulpgetallen

| | |
| --- | --- |
| Een jaar | ongeveer 31 500 000 seconden (3 × 10⁷) |
| Stappen per seconde | 10⁹ (de afspraak uit G1) |
| 9! = 9 × 8 × ... × 1 | 362 880 |
| 19! | ongeveer 1,2 × 10¹⁷ (121 645 100 408 832 000) |
| 2¹⁰ | 1 024 |
| 2³⁰ | 1 073 741 824 (ongeveer 1,1 × 10⁹) |

## Casus 1: Yara (4 minuten)

Yara heeft 100 000 scores en wil weten of er twee dezelfde in zitten. Ze wil elk paar scores vergelijken. Het aantal paren is ongeveer n × n gedeeld door 2.

**1a.** Hoeveel paren zijn dat ongeveer? ............................

**1b.** Hoeveel seconden duurt dat bij 10⁹ vergelijkingen per seconde? ............................

**1c.** Schrijf je advies aan Yara in vier zinnen. Begin zo: "Dit is een probleem van de soort ... ."

............................................................................................

............................................................................................

**Vwo.** Yara krijgt later 1 miljoen scores. Hoeveel keer zoveel paren, en hoeveel seconden? Zet dat naast de rugzak: tien voorwerpen erbij is 1024 keer zoveel. Wat is het verschil in groei?

............................................................................................

## Casus 2: Sam (10 minuten)

Sam rijdt als fietskoerier. Hij wil iedere ochtend het beste antwoord op één vraag, met zekerheid.

- **Spoor A:** de kortste ronde langs **20 adressen**.
- **Spoor B:** de beste lading, het meeste aantal punten, uit **50 pakketten**.

Gebruik je meetkaart. Schrijf op wat je daaruit gebruikt: ............................................

**2a.** Hoe lang duurt alles proberen? Reken door met je meetkaart.

- Spoor A: tijd bij n = 20 = jouw tijd bij je grootste n × (19! gedeeld door (n − 1)! van je grootste n). Gebruik de hulpgetallen.
- Spoor B: tijd bij n = 50 = jouw tijd bij je grootste n × 2 voor elk voorwerp erbij. Van 20 naar 50 voorwerpen is dat 2³⁰ keer zoveel.

Mijn rekensom: ......................................................................................

Uitkomst, in jaren: ............................

**2b.** Welke aanpak adviseer je Sam, en hoe goed is die volgens je meetkaart? Gebruik je getallen uit regel 5 en 6 van je meetkaart.

............................................................................................

**2c.** Wat heb je **niet** gemeten of niet gecontroleerd? Schrijf één zin die echt over jouw meting gaat.

............................................................................................

**Schrijfframe (mag je gebruiken).** Dit is een probleem van de soort ... Alles proberen duurt bij ... zo'n ... jaar. Ik adviseer ... Op mijn kaarten of sets was dat gemiddeld ... %. Ik weet niet ... .

**Vwo.** 2d. Sam krijgt een computer die 1000 keer zo snel is. Hoeveel adressen of pakketten extra kan hij dan aan binnen dezelfde tijd? (Je hebt dit in het practicum gedaan: stap 2c.) En waarom helpt dat dan toch niet echt?

............................................................................................

2e (huiswerk). De gulzige regel doet ongeveer n × n stappen, alles proberen (n − 1)! of 2ⁿ. Schrijf voor jouw n beide getallen op en zeg hoeveel keer zoveel dat is.

............................................................................................

Mijlpaal 4: de docent stelt je een vraag. Wat vroeg ze? ......................................

## Casus 3: Noor (7 minuten)

Noor beheert de computers op school en wil een app die van elk programma dat een leerling inlevert, vooraf zegt of het ooit stopt. "Dan hoef ik nooit meer te wachten op een programma dat vastloopt."

**3a.** Kan zo'n app bestaan? Haalbaar, te traag of onmogelijk?

............................................................................................

**3b.** Waarom? Leg het uit zodat Noor het begrijpt. Gebruik de woorden uit G2.3 (stopprobleem, onberekenbaar, tegenspraak).

............................................................................................

............................................................................................

**3c.** Wat kan Noor **wel** doen? Noem iets wat werkt, en zeg wat het niet kan.

............................................................................................

**Vwo.** 3d. Leg in vier of vijf zinnen de gedachte van het bewijs uit. Hulp: stel dat de app bestaat. Maak een programma (in G2.3: `dwars`) dat de app op zichzelf laat kijken en dan het tegenovergestelde doet: stopt de app, dan blijft dat programma eeuwig doorlopen; zegt de app dat het blijft lopen, dan stopt het. Wat gaat er mis?

............................................................................................

............................................................................................

**3e (extra, voor niveau 3; beide niveaus).** Hangt dit af van de programmeertaal? Zou het anders zijn voor een programma in machinetaal of een Turingmachine? Waarom wel of niet?

............................................................................................

## Nalopen: de inleverlijst (4 minuten)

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

Afspraak, net als bij het practicum en bij het eigen programma: ik kan elke regel van mijn advies uitleggen, en ik zeg erbij waar een getal vandaan komt. Wat ik niet kan uitleggen, telt niet mee.

## Hoe wordt dit beoordeeld? (korte versie)

Je cijfer voor thema G is opgebouwd uit het practicum (meetkaart, samen met je partner) en dit advies (alleen). Elk onderdeel krijgt een niveau van 0 tot en met 3; niveau 2 is wat ik van iedereen verwacht.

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
